// Remainder returns the IEEE 754 floating-point remainder of x/y.
//
// Special cases are:
//
//	Remainder(±Inf, y) = NaN
//	Remainder(NaN, y) = NaN
//	Remainder(x, 0) = NaN
//	Remainder(x, ±Inf) = x
//	Remainder(x, NaN) = NaN.
export function Remainder(x: number, y: number): number {
	if (!Number.isFinite(x) || !y) {
		return NaN
	}
	if (Math.abs(y) === Infinity) {
		return x
	}

	// Reduce |x| below 2|y|, and then to at most half of |y|. The comparisons
	// with half of y avoid the overflow of a large y and the underflow of a
	// small one.
	const half = Math.abs(y) / 2
	y = Math.abs(y)
	let r = Math.abs(x)
	if (y <= Number.MAX_VALUE / 2) {
		r %= y + y
	}
	if (y < 2 ** -1021) {
		if (r + r > y) {
			r -= y
			if (r + r >= y) {
				r -= y
			}
		}
	} else if (r > half) {
		r -= y
		if (r >= half) {
			r -= y
		}
	}
	return x < 0 || Object.is(x, -0) ? -r : r
}
