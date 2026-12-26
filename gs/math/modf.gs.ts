// Modf returns integer and fractional floating-point numbers
// that sum to f. Both values have the same sign as f.
//
// Special cases are:
//
//	Modf(±Inf) = ±Inf, NaN
//	Modf(NaN) = NaN, NaN.
export function Modf(f: number): [number, number] {
	if (f === Infinity || f === -Infinity) {
		return [f, NaN]
	}
	const int = Math.trunc(f)
	if (int === f) {
		return [int, f < 0 || (f === 0 && 1 / f < 0) ? -0 : 0]
	}
	return [int, f - int]
}
