import { Float64bits, Float64frombits } from "./unsafe.gs.js"

// Frexp breaks f into a normalized fraction
// and an integral power of two.
// It returns frac and exp satisfying f == frac × 2**exp,
// with the absolute value of frac in the interval [½, 1).
//
// Special cases are:
//
//	Frexp(±0) = ±0, 0
//	Frexp(±Inf) = ±Inf, 0
//	Frexp(NaN) = NaN, 0.
export function Frexp(f: number): [number, number] {
	if (f === 0 || !Number.isFinite(f)) {
		return [f, 0]
	}

	// A subnormal number is scaled to a normal one, whose exponent bits then
	// give the power.
	let exp = -1022
	if (Math.abs(f) < 2 ** -1022) {
		f *= 2 ** 52
		exp -= 52
	}
	const bits = Float64bits(f)
	exp += Number((bits >> 52n) & 0x7ffn)
	return [Float64frombits((bits & ~(0x7ffn << 52n)) | (1022n << 52n)), exp]
}
