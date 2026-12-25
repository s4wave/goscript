import { Copysign } from "./copysign.gs.js"

// Modf returns integer and fractional floating-point numbers
// that sum to f. Both values have the same sign as f.
//
// Special cases are:
//
//	Modf(±Inf) = ±Inf, NaN
//	Modf(NaN) = NaN, NaN.
export function Modf(f: number): [number, number] {
	const int = Math.trunc(f)
	return [int, int === f ? Copysign(f - int, f) : f - int]
}
