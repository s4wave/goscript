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

// hexFloatInfo is the IEEE 754 shape of one float size: the mantissa bits,
// the exponent bits, and the bias Go adds to an unbiased exponent.
interface HexFloatInfo {
	mantBits: number;
	expBits: number;
	bias: number;
}

const hexFloat32Info: HexFloatInfo = {mantBits: 23, expBits: 8, bias: -127};
const hexFloat64Info: HexFloatInfo = {mantBits: 52, expBits: 11, bias: -1023};

// hexBitsView reads the bits of a float assembled by atofHex.
const hexBitsView = new DataView(new ArrayBuffer(8));

// hexBitsValue returns the float of the shape flt whose IEEE 754 bits are bits.
function hexBitsValue(bits: bigint, flt: HexFloatInfo): number {
	if (flt.expBits === 8) {
		hexBitsView.setUint32(0, Number(bits & 0xffffffffn));
		return hexBitsView.getFloat32(0);
	}
	hexBitsView.setUint32(0, Number((bits >> 32n) & 0xffffffffn));
	hexBitsView.setUint32(4, Number(bits & 0xffffffffn));
	return hexBitsView.getFloat64(0);
}

// atofHex rounds the hexadecimal float that parseHexFloat read to the shape
// flt describes, returning the value and whether it overflowed to an
// infinity. It is a port of Go's strconv.atofHex: the mantissa is held
// exactly in a bigint, with a sticky bit for the digits that were dropped,
// normalized so its leading one sits mantBits bits up, denormalized when the
// exponent is too small to represent, and then rounded half to even once.
function atofHex(
	mantissa: bigint,
	exp: number,
	neg: boolean,
	trunc: boolean,
	flt: HexFloatInfo,
): [number, boolean] {
	const maxExp = (1 << flt.expBits) + flt.bias - 2;
	const minExp = flt.bias + 1;
	// The mantissa is now implicitly divided by 2^mantBits.
	exp += flt.mantBits;

	// Shift the mantissa and exponent into the float range. The leading one
	// ends up mantBits+2 bits up, which leaves two bottom bits for rounding,
	// the lowest of which stands for every bit dropped below it.
	const top = BigInt(flt.mantBits + 2);
	while (mantissa !== 0n && mantissa >> top === 0n) {
		mantissa <<= 1n;
		exp--;
	}
	if (trunc) {
		mantissa |= 1n;
	}
	const folded = BigInt(1 + flt.mantBits + 2);
	while (mantissa >> folded !== 0n) {
		mantissa = (mantissa >> 1n) | (mantissa & 1n);
		exp++;
	}

	// A denormal exponent may still be representable: denormalize in hopes of
	// keeping the value. The -2 is for the rounding bits.
	while (mantissa > 1n && exp < minExp - 2) {
		mantissa = (mantissa >> 1n) | (mantissa & 1n);
		exp++;
	}

	// Round with the two bottom bits, to even when the rest is exactly half.
	let round = Number(mantissa & 3n);
	mantissa >>= 2n;
	round |= Number(mantissa & 1n);
	exp += 2;
	if (round === 3) {
		mantissa++;
		if (mantissa === 1n << BigInt(1 + flt.mantBits)) {
			mantissa >>= 1n;
			exp++;
		}
	}

	if (mantissa >> BigInt(flt.mantBits) === 0n) {
		// Denormal or zero.
		exp = flt.bias;
	}
	let overflow = false;
	if (exp > maxExp) {
		// Infinity and a range error.
		mantissa = 1n << BigInt(flt.mantBits);
		exp = maxExp + 1;
		overflow = true;
	}

	// The fraction, the exponent field and the sign make up the bits.
	let bits = mantissa & ((1n << BigInt(flt.mantBits)) - 1n);
	bits |= BigInt((exp - flt.bias) & ((1 << flt.expBits) - 1)) << BigInt(flt.mantBits);
	if (neg) {
		bits |= 1n << BigInt(flt.mantBits + flt.expBits);
	}
	return [hexBitsValue(bits, flt), overflow];
}

// hexDigitValue returns the value of one hexadecimal digit character code, or
// -1 when the character is not a hexadecimal digit.
function hexDigitValue(c: number): number {
	if (c >= 0x30 && c <= 0x39) {
		return c - 0x30;
	}
	const lower = c | 0x20;
	if (lower >= 0x61 && lower <= 0x66) {
		return lower - 0x61 + 10;
	}
	return -1;
}

// parseHexFloat reads Go's hexadecimal floating-point syntax (0x1.8p3) as
// strconv's readFloat does, returning the mantissa it keeps (at most 16 hex
// digits, as a bigint), the binary exponent, the sign, whether a later digit
// was dropped, and whether s was a hexadecimal float at all. The exponent
// letter p and a decimal exponent are mandatory. atofHex rounds the result.
function parseHexFloat(s: string): [bigint, number, boolean, boolean, boolean] {
	// Underscores may separate digits anywhere Go allows in a hex float, and
	// stay out of the digits and exponent the value is read from.
	if (s.includes('_')) {
		if (!underscoreOK(s)) {
			return [0n, 0, false, false, false];
		}
		s = s.replace(/_/g, '');
	}
	let i = 0;
	let neg = false;
	if (s[0] === '+' || s[0] === '-') {
		neg = s[0] === '-';
		i = 1;
	}
	if (i + 2 >= s.length || s[i] !== '0' || s[i + 1].toLowerCase() !== 'x') {
		return [0n, 0, false, false, false];
	}
	i += 2;

	// Read the digits as readFloat does: a leading zero only moves the
	// binary point, the first 16 significant hex digits fill the mantissa,
	// and any digit after them marks the value as truncated.
	let mantissa = 0n;
	let sawdot = false;
	let sawdigits = false;
	let trunc = false;
	let nd = 0;
	let ndMant = 0;
	let dp = 0;
	for (; i < s.length; i++) {
		const c = s[i];
		if (c === '.') {
			if (sawdot) {
				break;
			}
			sawdot = true;
			dp = nd;
			continue;
		}
		const d = hexDigitValue(c.charCodeAt(0));
		if (d < 0) {
			break;
		}
		sawdigits = true;
		if (d === 0 && nd === 0) {
			dp--;
			continue;
		}
		nd++;
		if (ndMant < 16) {
			mantissa = mantissa * 16n + BigInt(d);
			ndMant++;
		} else if (d !== 0) {
			// A dropped zero adds nothing, so only a non-zero digit marks
			// the value as truncated, as Go's readFloat does.
			trunc = true;
		}
	}
	if (!sawdigits) {
		return [0n, 0, false, false, false];
	}
	if (!sawdot) {
		dp = nd;
	}
	// Each hexadecimal digit is four bits of the binary mantissa.
	dp *= 4;
	ndMant *= 4;

	// The binary exponent p±ddd is required.
	if (i >= s.length || s[i].toLowerCase() !== 'p') {
		return [0n, 0, false, false, false];
	}
	i++;
	if (i >= s.length) {
		return [0n, 0, false, false, false];
	}
	let esign = 1;
	if (s[i] === '+') {
		i++;
	} else if (s[i] === '-') {
		i++;
		esign = -1;
	}
	if (i >= s.length || s[i] < '0' || s[i] > '9') {
		return [0n, 0, false, false, false];
	}
	// A very large exponent is clamped: the value is then infinite or zero,
	// and its exact size cannot change that.
	let e = 0;
	for (; i < s.length && s[i] >= '0' && s[i] <= '9'; i++) {
		if (e < 10000) {
			e = e * 10 + (s.charCodeAt(i) - 48);
		}
	}
	if (i !== s.length) {
		return [0n, 0, false, false, false];
	}
	dp += e * esign;
	return [mantissa, mantissa !== 0n ? dp - ndMant : 0, neg, trunc, true];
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

	// A hexadecimal float is rounded exactly to the requested size, which
	// decides both overflow and underflow.
	if (/^[+-]?0[xX]/.test(s)) {
		const [mant, exp, neg, trunc, ok] = parseHexFloat(s);
		if (!ok) {
			return syntax();
		}
		const [value, overflow] = atofHex(
			mant,
			exp,
			neg,
			trunc,
			bitSize === 32 ? hexFloat32Info : hexFloat64Info,
		);
		if (overflow) {
			return range(value);
		}
		return [value, null];
	}

	let value: number;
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
