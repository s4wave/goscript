import * as $ from "@goscript/builtin/index.js";
import { ErrSyntax, ErrRange, NumError, underscoreOK } from "./atoi.gs.js";

// special matches Go's special-value parsing: an optional sign followed by a
// case-insensitive inf/infinity/nan, with nan rejecting a sign. It returns the
// value and whether s was a special form.
function special(s: string): [number, boolean] {
	if (s === "") {
		return [0, false];
	}
	let sign = 1;
	let nsign = 0;
	if (s[0] === '+' || s[0] === '-') {
		if (s[0] === '-') {
			sign = -1;
		}
		nsign = 1;
	}
	const body = s.slice(nsign).toLowerCase();
	if (body === "nan") {
		if (nsign === 1) {
			return [0, false]; // signed NaN is not accepted
		}
		return [NaN, true];
	}
	if (body === "inf" || body === "infinity") {
		return [sign * Infinity, true];
	}
	return [0, false];
}

// parseHexFloat parses Go's hexadecimal floating-point syntax
// (0x1.8p3) into a float64, returning [value, ok]. The exponent letter p and a
// decimal exponent are mandatory; the value is mantissa * 2^(exp - 4*fracDigits).
// The caller rounds the result to the requested bit size and reports overflow.
function parseHexFloat(s: string): [number, boolean] {
	// Underscores may separate digits anywhere Go allows in a hex float, and
	// stay out of the digits and exponent the value is read from.
	if (s.includes('_')) {
		if (!underscoreOK(s)) {
			return [0, false];
		}
		s = s.replace(/_/g, '');
	}
	let sign = 1;
	let i = 0;
	if (s[0] === '+' || s[0] === '-') {
		if (s[0] === '-') {
			sign = -1;
		}
		i = 1;
	}
	if (i + 1 >= s.length || s[i] !== '0' || s[i + 1].toLowerCase() !== 'x') {
		return [0, false];
	}
	i += 2;
	let intPart = "";
	while (i < s.length && /[0-9a-fA-F]/.test(s[i])) {
		intPart += s[i];
		i++;
	}
	let fracPart = "";
	if (i < s.length && s[i] === '.') {
		i++;
		while (i < s.length && /[0-9a-fA-F]/.test(s[i])) {
			fracPart += s[i];
			i++;
		}
	}
	if (intPart === "" && fracPart === "") {
		return [0, false];
	}
	if (i >= s.length || s[i].toLowerCase() !== 'p') {
		return [0, false]; // exponent is required for hex floats
	}
	i++;
	let expSign = 1;
	if (i < s.length && (s[i] === '+' || s[i] === '-')) {
		if (s[i] === '-') {
			expSign = -1;
		}
		i++;
	}
	if (i >= s.length) {
		return [0, false];
	}
	let expStr = "";
	while (i < s.length && s[i] >= '0' && s[i] <= '9') {
		expStr += s[i];
		i++;
	}
	if (expStr === "" || i !== s.length) {
		return [0, false];
	}
	const mant = parseInt(intPart + fracPart, 16);
	const exp = expSign * parseInt(expStr, 10) - 4 * fracPart.length;
	return [sign * mant * Math.pow(2, exp), true];
}

// decimalSyntaxOK reports whether s is a syntactically valid Go decimal float
// literal (after underscores are removed): optional sign, a mantissa with digits
// on at least one side of an optional dot, and an optional decimal exponent.
function decimalSyntaxOK(s: string): boolean {
	return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(s);
}

// ParseFloat converts the string s to a floating-point number with the precision
// specified by bitSize: 32 for float32 or 64 for float64. The result always has
// type float64; for bitSize 32 it is rounded to float32 precision. A value that
// rounds past the largest finite number of the size becomes an infinity and
// reports ErrRange, as Go does; underflow to zero is not an error. Any bitSize
// other than 32 is treated as float64.
export function ParseFloat(s: string, bitSize: number): [number, $.GoError] {
	// Decimal text without underscores, the usual case, converts at once, and
	// only a value at the limit of float64 needs the range checked below.
	if (bitSize !== 32 && decimalSyntaxOK(s)) {
		const value = Number(s);
		if (Number.isFinite(value)) {
			return [value, null];
		}
	}

	const syntax = (): [number, $.GoError] => [0, new NumError({Func: "ParseFloat", Num: s, Err: ErrSyntax})];
	const range = (v: number): [number, $.GoError] => [v, new NumError({Func: "ParseFloat", Num: s, Err: ErrRange})];

	if (s === "") {
		return syntax();
	}

	const [sv, isSpecial] = special(s);
	if (isSpecial) {
		return [sv, null];
	}

	let value: number;
	if (/^[+-]?0[xX]/.test(s)) {
		const [hv, ok] = parseHexFloat(s);
		if (!ok) {
			return syntax();
		}
		value = hv;
	} else {
		if (s.includes('_')) {
			if (!underscoreOK(s)) {
				return syntax();
			}
		}
		const clean = s.replace(/_/g, '');
		if (!decimalSyntaxOK(clean)) {
			return syntax();
		}
		value = Number(clean);
	}

	// Rounding to the target size decides overflow: a value past the largest
	// finite number of that size becomes an infinity, which Go reports as
	// ErrRange. Underflow to zero is not an error.
	if (bitSize === 32) {
		value = Math.fround(value);
	}
	if (!isFinite(value)) {
		return range(value);
	}
	return [value, null];
}
