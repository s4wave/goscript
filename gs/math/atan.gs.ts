// Atan returns the arctangent, in radians, of x.
//
// Special cases are:
//
//	Atan(±0) = ±0
//	Atan(±Inf) = ±Pi/2.
export function Atan(x: number): number {
	return Math.atan(x)
}
