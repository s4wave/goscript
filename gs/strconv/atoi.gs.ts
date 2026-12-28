import * as $ from "@goscript/builtin/index.js";

export let ErrRange: $.GoError = $.newError("value out of range");
export let ErrSyntax: $.GoError = $.newError("invalid syntax");

export class NumError {
	// the failing function (ParseBool, ParseInt, ParseUint, ParseFloat, ParseComplex)
	public declare Func: string;

	// the input
	public declare Num: string;

	// the reason the conversion failed (e.g. ErrRange, ErrSyntax, etc.)
	public declare Err: $.GoError;

	constructor(init?: Partial<{Err?: $.GoError, Func?: string, Num?: string}>) {
		this.Func = init?.Func ?? "";
		this.Num = init?.Num ?? "";
		this.Err = init?.Err ?? null;
	}

	public clone(): NumError {
		const cloned = new NumError();
		cloned.Func = this.Func;
		cloned.Num = this.Num;
		cloned.Err = this.Err;
		return cloned;
	}

	public Error(): string | PromiseLike<string> {
		const e = this;
		const inner = e.Err!.Error();
		if (typeof inner === "string") {
			return "strconv." + e.Func + ": " + "parsing " + quoteInput(e.Num) + ": " + inner;
		}
		return Promise.resolve(inner).then((text) => "strconv." + e.Func + ": " + "parsing " + quoteInput(e.Num) + ": " + text);
	}

	public Unwrap(): $.GoError {
		const e = this;
		return e.Err;
	}
}

$.registerErrorType(
	"strconv.NumError",
	NumError,
	[
		$.structField("Func", $.basicType("string"), [0], 0, true),
		$.structField("Num", $.basicType("string"), [1], 16, true),
		$.structField("Err", "error", [2], 32, true),
	],
	[$.methodSignature("Unwrap", [], ["error"], true)],
);

// quotedInInput matches what quoteInput may escape in a Go string, whose
// characters are the bytes of its text: a control character, a quote or
// backslash, a character of several bytes, or a byte that is part of none.
const quotedInInput =
	/[\x00-\x1f"\\\x7f]|[\xc2-\xdf][\x80-\xbf]|[\xe0-\xef][\x80-\xbf]{2}|[\xf0-\xf4][\x80-\xbf]{3}|[\x80-\xff]/g;

// quoteInput quotes the input of a failed conversion as Quote does, without
// the tables of package unicode: a character of several bytes is escaped only
// if it is one of the common invisible ones.
function quoteInput(s: string): string {
	return '"' + s.replace(quotedInInput, (bytes) => {
		const code = bytes.charCodeAt(0);
		if (bytes.length > 1) {
			// Decoding drops the byte order mark.
			const char = $.jsString(bytes) || "\ufeff";
			return /[\x80-\xa0\xad\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff]/.test(char) ?
				"\\u" + char.charCodeAt(0).toString(16).padStart(4, "0")
				: bytes;
		}
		if (bytes === '"' || bytes === "\\") {
			return "\\" + bytes;
		}
		return code >= 7 && code <= 13 ? "\\" + "abtnvfr"[code - 7] : "\\x" + code.toString(16).padStart(2, "0");
	}) + '"';
}

export function syntaxError(fn: string, str: string): NumError {
	return new NumError({Func: fn, Num: str, Err: ErrSyntax});
}

export function rangeError(fn: string, str: string): NumError {
	return new NumError({Func: fn, Num: str, Err: ErrRange});
}

export function baseError(fn: string, str: string, base: number): NumError {
	return new NumError({Func: fn, Num: str, Err: $.newError("invalid base " + base)});
}

export function bitSizeError(fn: string, str: string, bitSize: number): NumError {
	return new NumError({Func: fn, Num: str, Err: $.newError("invalid bit size " + bitSize)});
}

export let IntSize: number = 64;

// digitValue returns the value of the base 36 digit with the character code c,
// or 99, which is above any base, if c is not a digit, so that the caller
// rejects it with a syntax error.
function digitValue(c: number): number {
	if (c >= 48 && c <= 57) {
		return c - 48;
	}
	const lower = c | 0x20;
	return lower >= 97 && lower <= 122 ? lower - 97 + 10 : 99;
}

// shortDecimal returns the value of the decimal digits of s from start on if
// there are 1 to 15, the usual case, which are an exact number, and -1 for any
// other text.
function shortDecimal(s: string, start: number): number {
	const n = s.length - start;
	if (n < 1 || n > 15) {
		return -1;
	}
	let value = 0;
	for (let i = start; i < s.length; i++) {
		const d = s.charCodeAt(i) - 48;
		if (d < 0 || d > 9) {
			return -1;
		}
		value = value * 10 + d;
	}
	return value;
}

// maxUint64 and cutoffInt64 are the bounds of the usual bit size.
const maxUint64 = (1n << 64n) - 1n;
const cutoffInt64 = 1n << 63n;

// ParseUint is like ParseInt but for unsigned numbers.
// A sign prefix is not permitted. It returns the uint64 value as a bigint.
export function ParseUint(s: string, base: number, bitSize: number): [bigint, $.GoError] {
	// A short decimal number that fits needs no bigint arithmetic.
	if (base === 10 && (bitSize === 0 || (bitSize >= 50 && bitSize <= 64))) {
		const value = shortDecimal(s, 0);
		if (value >= 0) {
			return [BigInt(value), null];
		}
	}
	if (s === "") {
		return [0n, syntaxError("ParseUint", s)];
	}

	const base0 = base === 0;
	const s0 = s;

	// Handle base validation
	if (base < 0 || base === 1 || base > 36) {
		return [0n, baseError("ParseUint", s0, base)];
	}

	// Handle base inference
	if (base === 0) {
		base = 10;
		if (s.length >= 3) {
			if (s[0] === '0') {
				const prefix = s[1].toLowerCase();
				if (prefix === 'b') {
					base = 2;
					s = s.slice(2);
				} else if (prefix === 'o') {
					base = 8;
					s = s.slice(2);
				} else if (prefix === 'x') {
					base = 16;
					s = s.slice(2);
				} else {
					base = 8;
					s = s.slice(1);
				}
			}
		} else if (s.length >= 2 && s[0] === '0') {
			base = 8;
			s = s.slice(1);
		}
	}

	// Validate bitSize
	if (bitSize === 0) {
		bitSize = 64;
	} else if (bitSize < 0 || bitSize > 64) {
		return [0n, bitSizeError("ParseUint", s0, bitSize)];
	}

	// Underscores are permitted only when the base was auto-detected, and only
	// between digits. Validate against the original string so the base prefix
	// and hex-digit context are visible to underscoreOK.
	if (base0 && s.includes('_')) {
		if (!underscoreOK(s0)) {
			return [0n, syntaxError("ParseUint", s0)];
		}
		s = s.replace(/_/g, '');
	}

	if (s === "") {
		return [0n, syntaxError("ParseUint", s0)];
	}

	// The digits add up in a number while it is exact, and in a bigint from
	// there on.
	const smallMax = bitSize <= 53 ? 2 ** bitSize - 1 : Number.MAX_SAFE_INTEGER;
	let small = 0;
	let i = 0;
	for (; i < s.length; i++) {
		const d = digitValue(s.charCodeAt(i));
		if (d >= base) {
			return [0n, syntaxError("ParseUint", s0)];
		}
		const next = small * base + d;
		if (next > smallMax) {
			break;
		}
		small = next;
	}
	let n = BigInt(small);
	if (i === s.length) {
		return [n, null];
	}

	const baseBig = BigInt(base);
	const maxVal = bitSize === 64 ? maxUint64 : (1n << BigInt(bitSize)) - 1n;
	for (; i < s.length; i++) {
		const d = digitValue(s.charCodeAt(i));
		if (d >= base) {
			return [0n, syntaxError("ParseUint", s0)];
		}
		n = n * baseBig + BigInt(d);
		if (n > maxVal) {
			return [maxVal, rangeError("ParseUint", s0)];
		}
	}

	return [n, null];
}

// ParseInt interprets a string s in the given base (0, 2 to 36) and
// bit size (0 to 64) and returns the corresponding value i as a bigint.
export function ParseInt(s: string, base: number, bitSize: number): [bigint, $.GoError] {
	// A short decimal number that fits needs no bigint arithmetic.
	if (base === 10 && (bitSize === 0 || (bitSize > 50 && bitSize <= 64))) {
		const c0 = s.charCodeAt(0);
		const value = shortDecimal(s, c0 === 0x2b || c0 === 0x2d ? 1 : 0);
		if (value >= 0) {
			return [BigInt(c0 === 0x2d ? -value : value), null];
		}
	}
	if (s === "") {
		return [0n, syntaxError("ParseInt", s)];
	}

	const s0 = s;
	let neg = false;
	if (s[0] === '+' || s[0] === '-') {
		neg = s[0] === '-';
		s = s.slice(1);
		if (s.length < 1) {
			return [0n, syntaxError("ParseInt", s0)];
		}
	}

	// Convert to unsigned first
	const [un, err] = ParseUint(s, base, bitSize);
	if (err !== null && (err as NumError).Err !== ErrRange) {
		const numErr = err as NumError;
		return [0n, new NumError({ Func: "ParseInt", Num: s0, Err: numErr.Err })];
	}

	if (bitSize === 0) {
		bitSize = 64;
	}

	const cutoff = bitSize === 64 ? cutoffInt64 : 1n << BigInt(bitSize - 1);
	if (!neg && un >= cutoff) {
		return [cutoff - 1n, rangeError("ParseInt", s0)];
	}
	if (neg && un > cutoff) {
		return [-cutoff, rangeError("ParseInt", s0)];
	}

	return [neg ? -un : un, null];
}

// Atoi is equivalent to ParseInt(s, 10, 0), converted to type int.
export function Atoi(s: string): [number, $.GoError] {
	const c0 = s.charCodeAt(0);
	const value = shortDecimal(s, c0 === 0x2b || c0 === 0x2d ? 1 : 0);
	if (value >= 0) {
		return [c0 === 0x2d && value !== 0 ? -value : value, null];
	}

	// Longer integers and errors take the general path.
	const [i64, err] = ParseInt(s, 10, 0);
	if (err instanceof NumError) {
		err.Func = "Atoi";
	}
	return [Number(i64), err];
}

// underscoreOK reports whether the underscores in s are allowed, matching Go's
// strconv.underscoreOK: an underscore must sit directly between two digits (or
// between a base prefix and a digit), never adjacent to a sign, prefix letter,
// dot, exponent marker, or another underscore. Used by ParseUint and ParseFloat.
export function underscoreOK(s: string): boolean {
	// saw tracks the previous character class: '^' start, '0' digit or prefix,
	// '_' underscore, '!' anything else.
	let saw = '^';
	let i = 0;
	if (s.length >= 1 && (s[0] === '-' || s[0] === '+')) {
		s = s.slice(1);
	}
	let hex = false;
	if (
		s.length >= 2 &&
		s[0] === '0' &&
		(s[1].toLowerCase() === 'b' || s[1].toLowerCase() === 'o' || s[1].toLowerCase() === 'x')
	) {
		i = 2;
		saw = '0';
		hex = s[1].toLowerCase() === 'x';
	}
	for (; i < s.length; i++) {
		const c = s[i];
		const lc = c.toLowerCase();
		if ((c >= '0' && c <= '9') || (hex && lc >= 'a' && lc <= 'f')) {
			saw = '0';
			continue;
		}
		if (c === '_') {
			if (saw !== '0') {
				return false;
			}
			saw = '_';
			continue;
		}
		if (saw === '_') {
			return false;
		}
		saw = '!';
	}
	return saw !== '_';
}

