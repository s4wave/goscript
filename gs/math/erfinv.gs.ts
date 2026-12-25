// Compiled by GoScript from math/erfinv.go, with its constants rounded to float64.

import * as $ from "@goscript/builtin/index.js"
import { Inf, IsNaN, NaN } from "./bits.gs.js"
import { Log } from "./log.gs.js"
import { Sqrt } from "./sqrt.gs.js"

// Erfinv returns the inverse error function of x.
//
// Special cases are:
//
//	Erfinv(1) = +Inf
//	Erfinv(-1) = -Inf
//	Erfinv(x) = NaN if x < -1 or x > 1
//	Erfinv(NaN) = NaN.
export function Erfinv(x: number): number {
	// special cases
	if ((IsNaN(x) || (x <= -1)) || (x >= 1)) {
		if ((x == -1) || (x == 1)) {
			return Inf($.int(x))
		}
		return NaN()
	}

	let sign = false
	if (x < 0) {
		x = -x
		sign = true
	}

	let ans = 0
	if (x <= 0.85) {
		let r = 0.180625 - ((0.25 * x) * x)
		let z1 = (((((((((((((887.0940696254552 * r) + 11819.493347062295) * r) + 23782.041382114385) * r) + 16235.862515167575) * r) + 4854.886889384388) * r) + 697.062665343896) * r) + 47.07268811238398) * r) + 1.1975323115670913
		let z2 = (((((((((((((5226.495278852854 * r) + 28729.085735721943) * r) + 39307.89580009271) * r) + 21213.794301586597) * r) + 5394.196021424751) * r) + 687.1870074920579) * r) + 42.31333070160091) * r) + 1
		ans = (x * z1) / z2
	} else {
		let z1 = 0
		let z2 = 0
		let r = Sqrt(0.6931471805599453 - Log(1.0 - x))
		if (r <= 5.0) {
			r -= 1.6
			z1 = (((((((((((((0.0007745450142783414 * r) + 0.022723844989269184) * r) + 0.2417807251774506) * r) + 1.2704582524523684) * r) + 3.6478483247632045) * r) + 5.769497221460691) * r) + 4.630337846156546) * r) + 1.4234371107496835
			z2 = (((((((((((((1.4859850019840355e-09 * r) + 0.0007744145906515771) * r) + 0.021494160384252878) * r) + 0.2094506521051275) * r) + 0.9754783200178743) * r) + 2.3707661626024534) * r) + 2.9036514445419948) * r) + 1.4142135623730951
		} else {
			r -= 5.0
			z1 = (((((((((((((2.0103343992922881e-07 * r) + 2.7115555687434876e-05) * r) + 0.0012426609473880784) * r) + 0.026532189526576124) * r) + 0.29656057182850487) * r) + 1.7848265399172913) * r) + 5.463784911164114) * r) + 6.657904643501103
			z2 = (((((((((((((2.8910246058729655e-15 * r) + 2.010321207683943e-07) * r) + 2.6110884050805935e-05) * r) + 0.0011128009970788597) * r) + 0.02103693768272069) * r) + 0.19364809469506591) * r) + 0.8482908416595164) * r) + 1.4142135623730951
		}
		ans = z1 / z2
	}

	if (sign) {
		return -ans
	}
	return ans
}

// Erfcinv returns the inverse of [Erfc](x).
//
// Special cases are:
//
//	Erfcinv(0) = +Inf
//	Erfcinv(2) = -Inf
//	Erfcinv(x) = NaN if x < 0 or x > 2
//	Erfcinv(NaN) = NaN.
export function Erfcinv(x: number): number {
	return Erfinv(1 - x)
}
