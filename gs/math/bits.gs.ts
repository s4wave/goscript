// Inf returns positive infinity if sign >= 0, negative infinity if sign < 0.
export function Inf(sign: number): number {
	return sign >= 0 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY
}

// NaN returns an IEEE 754 "not-a-number" value.
export function NaN(): number {
	return Number.NaN
}

// IsNaN reports whether f is an IEEE 754 "not-a-number" value.
export function IsNaN(f: number): boolean {
	return Number.isNaN(f)
}

// IsInf reports whether f is an infinity, according to sign.
// If sign > 0, IsInf reports whether f is positive infinity.
// If sign < 0, IsInf reports whether f is negative infinity.
// If sign == 0, IsInf reports whether f is either infinity.
export function IsInf(f: number, sign: number): boolean {
	if (sign > 0) {
		return f === Number.POSITIVE_INFINITY
	} else if (sign < 0) {
		return f === Number.NEGATIVE_INFINITY
	} else {
		return !Number.isFinite(f) && !Number.isNaN(f)
	}
}
