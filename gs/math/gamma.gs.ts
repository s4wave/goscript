// Compiled by GoScript from math/gamma.go, with its constants rounded to float64.

import * as $ from "@goscript/builtin/index.js"
import { Abs } from "./abs.gs.js"
import { Inf, IsInf, IsNaN, NaN } from "./bits.gs.js"
import { Exp } from "./exp.gs.js"
import { Floor } from "./floor.gs.js"
import { Modf } from "./modf.gs.js"
import { Pow } from "./pow.gs.js"
import { Signbit } from "./signbit.gs.js"
import { Sin } from "./sin.gs.js"

const _gamP: readonly number[] = [1.60119522476751861407e-04, 1.19135147006586384913e-03, 1.04213797561761569935e-02, 4.76367800457137231464e-02, 2.07448227648435975150e-01, 4.94214826801497100753e-01, 9.99999999999999996796e-01]

const _gamQ: readonly number[] = [-2.31581873324120129819e-05, 5.39605580493303397842e-04, -4.45641913851797240494e-03, 1.18139785222060435552e-02, 3.58236398605498653373e-02, -2.34591795718243348568e-01, 7.14304917030273074085e-02, 1.00000000000000000320e+00]

const _gamS: readonly number[] = [7.87311395793093628397e-04, -2.29549961613378126380e-04, -2.68132617805781232825e-03, 3.47222221605458667310e-03, 8.33333333333482257126e-02]

// stirling Gamma function computed by Stirling's formula.
// The pair of results must be multiplied together to get the actual answer.
// The multiplication is left to the caller so that, if careful, the caller can avoid
// infinity for 172 <= x <= 180.
// The polynomial is valid for 33 <= x <= 172; larger values are only used
// in reciprocal and produce denormalized floats. The lower precision there
// masks any imprecision in the polynomial.
function stirling(x: number): [number, number] {
	if (x > 200) {
		return [Inf(1), 1]
	}
	let w = 1 / x
	w = 1 + (w * ((((((((_gamS[0] * w) + _gamS[1]) * w) + _gamS[2]) * w) + _gamS[3]) * w) + _gamS[4]))
	let y1 = Exp(x)
	let y2 = 1.0
	if (x > 143.01608) {
		let v = Pow(x, (0.5 * x) - 0.25)
		let __goscriptAssign0_0: number = v
		let __goscriptAssign0_1: number = v / y1
		y1 = __goscriptAssign0_0
		y2 = __goscriptAssign0_1
	} else {
		y1 = Pow(x, x - 0.5) / y1
	}
	return [y1, (2.5066282746310007 * w) * y2]
}

// Gamma returns the Gamma function of x.
//
// Special cases are:
//
//	Gamma(+Inf) = +Inf
//	Gamma(+0) = +Inf
//	Gamma(-0) = -Inf
//	Gamma(x) = NaN for integer x < 0
//	Gamma(-Inf) = NaN
//	Gamma(NaN) = NaN.
export function Gamma(x: number): number {
	// special cases
	switch (true) {
		case (isNegInt(x) || IsInf(x, -1)) || IsNaN(x):
		{
			return NaN()
		}
		case IsInf(x, 1):
		{
			return Inf(1)
		}
		case x == 0:
		{
			if (Signbit(x)) {
				return Inf(-1)
			}
			return Inf(1)
		}
	}
	let q = Abs(x)
	let p = Floor(q)
	if (q > 33) {
		if (x >= 0) {
			let [y1, y2] = stirling(x)
			return y1 * y2
		}
		// Note: x is negative but (checked above) not a negative integer,
		// so x must be small enough to be in range for conversion to int64.
		// If |x| were >= 2⁶³ it would have to be an integer.
		let signgam = 1
		{
			let ip = $.int64(p)
			if (($.int64And(ip, 1n)) == 0n) {
				signgam = -1
			}
		}
		let z = q - p
		if (z > 0.5) {
			p = p + 1
			z = q - p
		}
		z = q * Sin(3.141592653589793 * z)
		if (z == 0) {
			return Inf(signgam)
		}
		let [sq1, sq2] = stirling(q)
		let absz: number = Abs(z)
		let d = (absz * sq1) * sq2
		if (IsInf(d, 0)) {
			z = ((3.141592653589793 / absz) / sq1) / sq2
		} else {
			z = 3.141592653589793 / d
		}
		return signgam * z
	}

	// Reduce argument
	let z = 1.0
	while (x >= 3) {
		x = x - 1
		z = z * x
	}
	small: {
		while (x < 0) {
			if (x > -1e-09) {
				break small
			}
			z = z / x
			x = x + 1
		}
		while (x < 2) {
			if (x < 1e-09) {
				break small
			}
			z = z / x
			x = x + 1
		}

		if (x == 2) {
			return z
		}

		x = x - 2
		p = (((((((((((x * _gamP[0]) + _gamP[1]) * x) + _gamP[2]) * x) + _gamP[3]) * x) + _gamP[4]) * x) + _gamP[5]) * x) + _gamP[6]
		q = (((((((((((((x * _gamQ[0]) + _gamQ[1]) * x) + _gamQ[2]) * x) + _gamQ[3]) * x) + _gamQ[4]) * x) + _gamQ[5]) * x) + _gamQ[6]) * x) + _gamQ[7]
		return (z * p) / q
	}
	if (x == 0) {
		return Inf(1)
	}
	return z / ((1 + (0.5772156649015329 * x)) * x)
}

function isNegInt(x: number): boolean {
	if (x < 0) {
		let [, xf] = Modf(x)
		return xf == 0
	}
	return false
}
