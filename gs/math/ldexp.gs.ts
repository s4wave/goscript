import { Frexp } from "./frexp.gs.js"

// Ldexp is the inverse of [Frexp].
// It returns frac × 2**exp.
//
// Special cases are:
//
//	Ldexp(±0, exp) = ±0
//	Ldexp(±Inf, exp) = ±Inf
//	Ldexp(NaN, exp) = NaN.
export function Ldexp(frac: number, exp: number): number {
	if (frac === 0 || !Number.isFinite(frac)) {
		return frac
	}

	// A subnormal result must round only once, so the first of its two factors
	// leaves the fraction exact.
	const [f, e] = Frexp(frac)
	exp += e
	if (exp > 1024) {
		return f * Infinity
	}
	if (exp > -1021) {
		return f * 2 * 2 ** (exp - 1)
	}
	return f * 2 ** -100 * 2 ** Math.max(exp + 100, -1020)
}
