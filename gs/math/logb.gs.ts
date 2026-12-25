import { Frexp } from "./frexp.gs.js"

// Logb returns the binary exponent of x.
//
// Special cases are:
//
//	Logb(±Inf) = +Inf
//	Logb(0) = -Inf
//	Logb(NaN) = NaN.
export function Logb(x: number): number {
	if (x === 0) {
		return -Infinity
	}
	return Number.isFinite(x) ? Frexp(x)[1] - 1 : x * x
}

// Ilogb returns the binary exponent of x as an integer.
//
// Special cases are:
//
//	Ilogb(±Inf) = MaxInt32
//	Ilogb(0) = MinInt32
//	Ilogb(NaN) = MaxInt32.
export function Ilogb(x: number): number {
	if (x === 0) {
		return -2147483648
	}
	return Number.isFinite(x) ? Frexp(x)[1] - 1 : 2147483647
}
