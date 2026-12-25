import { Frexp } from "./frexp.gs.js"
import { Ldexp } from "./ldexp.gs.js"

// FMA returns x * y + z, computed with only one rounding.
// (That is, FMA returns the fused multiply-add of x, y, and z.).
export function FMA(x: number, y: number, z: number): number {
	// At most one rounding occurs with a zero, infinity or NaN.
	if (!x || !y || !z || !Number.isFinite(x) || !Number.isFinite(y)) {
		return x * y + z
	}
	if (!Number.isFinite(z)) {
		return z
	}

	// Add the exact product and z as integers of the same exponent.
	const [mx, ex] = split(x)
	const [my, ey] = split(y)
	const [mz, ez] = split(z)
	let exp = Math.min(ex + ey, ez)
	const sum =
		((mx * my) << BigInt(ex + ey - exp)) + (mz << BigInt(ez - exp))
	const negative = sum < 0n
	let mant = negative ? -sum : sum

	// Round the sum to the 53 bits of a float64, or to fewer for a subnormal
	// one, with ties to even.
	const drop = Math.max(mant.toString(2).length - 53, -1074 - exp)
	if (drop > 0) {
		const n = BigInt(drop)
		const rest = mant & ((1n << n) - 1n)
		const half = 1n << (n - 1n)
		mant >>= n
		if (rest > half || (rest === half && (mant & 1n) === 1n)) {
			mant++
		}
		exp += drop
	}
	const result = Ldexp(Number(mant), exp)
	return negative ? -result : result
}

// split returns the integer mantissa and the exponent of the finite number x.
function split(x: number): [bigint, number] {
	const [frac, exp] = Frexp(x)
	return [BigInt(frac * 2 ** 53), exp - 53]
}
