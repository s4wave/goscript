// Compiled by GoScript from math/j0.go, with its constants rounded to float64.

import { Abs } from "./abs.gs.js"
import { Inf, IsInf, IsNaN, NaN } from "./bits.gs.js"
import { Log } from "./log.gs.js"
import { Cos } from "./sin.gs.js"
import { Sqrt } from "./sqrt.gs.js"

// J0 returns the order-zero Bessel function of the first kind.
//
// Special cases are:
//
//	J0(±Inf) = 0
//	J0(0) = 1
//	J0(NaN) = NaN.
export function J0(x: number): number {
	const TwoM27: number = 7.450580596923828e-09
	const Two129: number = 680564733841876926926749214863536422912
	// special cases
	switch (true) {
		case IsNaN(x):
		{
			return x
		}
		case IsInf(x, 0):
		{
			return 0
		}
		case x == 0:
		{
			return 1
		}
	}

	x = Abs(x)
	if (x >= 2) {
		const s = Math.sin(x); const c = Math.cos(x)
		let ss = s - c
		let cc = s + c

		// make sure x+x does not overflow
		if (x < (8.988465674311579e+307)) {
			let z = -Cos(x + x)
			if ((s * c) < 0) {
				cc = z / ss
			} else {
				ss = z / cc
			}
		}

		// j0(x) = 1/sqrt(pi) * (P(0,x)*cc - Q(0,x)*ss) / sqrt(x)
		// y0(x) = 1/sqrt(pi) * (P(0,x)*ss + Q(0,x)*cc) / sqrt(x)

		let z = 0
		if (x > 680564733841876926926749214863536422912) {
			z = ((0.5641895835477563) * cc) / Sqrt(x)
		} else {
			let u = pzero(x)
			let v = qzero(x)
			z = ((0.5641895835477563) * ((u * cc) - (v * ss))) / Sqrt(x)
		}
		return z
	}
	if (x < 0.0001220703125) {
		if (x < 7.450580596923828e-09) {
			return 1
		}
		return 1 - ((0.25 * x) * x)
	}
	let z = x * x
	let r = z * (0.015624999999999995 + (z * (-0.00018997929423885472 + (z * (1.8295404953270067e-06 + (z * -4.618326885321032e-09))))))
	let s = 1 + (z * (0.015619102946489001 + (z * (0.00011692678466333745 + (z * (5.135465502073181e-07 + (z * 1.1661400333379e-09)))))))
	if (x < 1) {
		return 1 + (z * (-0.25 + (r / s)))
	}
	let u = 0.5 * x
	return ((1 + u) * (1 - u)) + (z * (r / s))
}

// Y0 returns the order-zero Bessel function of the second kind.
//
// Special cases are:
//
//	Y0(+Inf) = 0
//	Y0(0) = -Inf
//	Y0(x < 0) = NaN
//	Y0(NaN) = NaN.
export function Y0(x: number): number {
	const TwoM27: number = 7.450580596923828e-09
	const Two129: number = 680564733841876926926749214863536422912
	// special cases
	switch (true) {
		case (x < 0) || IsNaN(x):
		{
			return NaN()
		}
		case IsInf(x, 1):
		{
			return 0
		}
		case x == 0:
		{
			return Inf(-1)
		}
	}

	if (x >= 2) {

		// y0(x) = sqrt(2/(pi*x))*(p0(x)*sin(x0)+q0(x)*cos(x0))
		//     where x0 = x-pi/4
		// Better formula:
		//     cos(x0) = cos(x)cos(pi/4)+sin(x)sin(pi/4)
		//             =  1/sqrt(2) * (sin(x) + cos(x))
		//     sin(x0) = sin(x)cos(3pi/4)-cos(x)sin(3pi/4)
		//             =  1/sqrt(2) * (sin(x) - cos(x))
		// To avoid cancellation, use
		//     sin(x) +- cos(x) = -cos(2x)/(sin(x) -+ cos(x))
		// to compute the worse one.

		const s = Math.sin(x); const c = Math.cos(x)
		let ss = s - c
		let cc = s + c

		// j0(x) = 1/sqrt(pi) * (P(0,x)*cc - Q(0,x)*ss) / sqrt(x)
		// y0(x) = 1/sqrt(pi) * (P(0,x)*ss + Q(0,x)*cc) / sqrt(x)

		// make sure x+x does not overflow
		if (x < (8.988465674311579e+307)) {
			let z = -Cos(x + x)
			if ((s * c) < 0) {
				cc = z / ss
			} else {
				ss = z / cc
			}
		}
		let z = 0
		if (x > 680564733841876926926749214863536422912) {
			z = ((0.5641895835477563) * ss) / Sqrt(x)
		} else {
			let u = pzero(x)
			let v = qzero(x)
			z = ((0.5641895835477563) * ((u * ss) + (v * cc))) / Sqrt(x)
		}
		return z
	}
	if (x <= 7.450580596923828e-09) {
		return -0.07380429510868723 + ((0.6366197723675814) * Log(x))
	}
	let z = x * x
	let u = -0.07380429510868723 + (z * (0.17666645250918112 + (z * (-0.01381856719455969 + (z * (0.00034745343209368365 + (z * (-3.8140705372436416e-06 + (z * (1.9559013703502292e-08 + (z * -3.982051941321034e-11)))))))))))
	let v = 1 + (z * (0.01273048348341237 + (z * (7.600686273503533e-05 + (z * (2.591508518404578e-07 + (z * 4.4111031133267547e-10)))))))
	return (u / v) + (((0.6366197723675814) * J0(x)) * Log(x))
}

const p0R8: readonly number[] = [0.00000000000000000000e+00, -7.03124999999900357484e-02, -8.08167041275349795626e+00, -2.57063105679704847262e+02, -2.48521641009428822144e+03, -5.25304380490729545272e+03]

const p0S8: readonly number[] = [1.16534364619668181717e+02, 3.83374475364121826715e+03, 4.05978572648472545552e+04, 1.16752972564375915681e+05, 4.76277284146730962675e+04]

const p0R5: readonly number[] = [-1.14125464691894502584e-11, -7.03124940873599280078e-02, -4.15961064470587782438e+00, -6.76747652265167261021e+01, -3.31231299649172967747e+02, -3.46433388365604912451e+02]

const p0S5: readonly number[] = [6.07539382692300335975e+01, 1.05125230595704579173e+03, 5.97897094333855784498e+03, 9.62544514357774460223e+03, 2.40605815922939109441e+03]

const p0R3: readonly number[] = [-2.54704601771951915620e-09, -7.03119616381481654654e-02, -2.40903221549529611423e+00, -2.19659774734883086467e+01, -5.80791704701737572236e+01, -3.14479470594888503854e+01]

const p0S3: readonly number[] = [3.58560338055209726349e+01, 3.61513983050303863820e+02, 1.19360783792111533330e+03, 1.12799679856907414432e+03, 1.73580930813335754692e+02]

const p0R2: readonly number[] = [-8.87534333032526411254e-08, -7.03030995483624743247e-02, -1.45073846780952986357e+00, -7.63569613823527770791e+00, -1.11931668860356747786e+01, -3.23364579351335335033e+00]

const p0S2: readonly number[] = [2.22202997532088808441e+01, 1.36206794218215208048e+02, 2.70470278658083486789e+02, 1.53875394208320329881e+02, 1.46576176948256193810e+01]

function pzero(x: number): number {
	let p: readonly number[] = []
	let q: readonly number[] = []
	if (x >= 8) {
		p = p0R8
		q = p0S8
	} else {
		if (x >= 4.5454) {
			p = p0R5
			q = p0S5
		} else {
			if (x >= 2.8571) {
				p = p0R3
				q = p0S3
			} else {
				if (x >= 2) {
					p = p0R2
					q = p0S2
				}
			}
		}
	}
	let z = 1 / (x * x)
	let r = p[0] + (z * (p[1] + (z * (p[2] + (z * (p[3] + (z * (p[4] + (z * p[5])))))))))
	let s = 1 + (z * (q[0] + (z * (q[1] + (z * (q[2] + (z * (q[3] + (z * q[4])))))))))
	return 1 + (r / s)
}

const q0R8: readonly number[] = [0.00000000000000000000e+00, 7.32421874999935051953e-02, 1.17682064682252693899e+01, 5.57673380256401856059e+02, 8.85919720756468632317e+03, 3.70146267776887834771e+04]

const q0S8: readonly number[] = [1.63776026895689824414e+02, 8.09834494656449805916e+03, 1.42538291419120476348e+05, 8.03309257119514397345e+05, 8.40501579819060512818e+05, -3.43899293537866615225e+05]

const q0R5: readonly number[] = [1.84085963594515531381e-11, 7.32421766612684765896e-02, 5.83563508962056953777e+00, 1.35111577286449829671e+02, 1.02724376596164097464e+03, 1.98997785864605384631e+03]

const q0S5: readonly number[] = [8.27766102236537761883e+01, 2.07781416421392987104e+03, 1.88472887785718085070e+04, 5.67511122894947329769e+04, 3.59767538425114471465e+04, -5.35434275601944773371e+03]

const q0R3: readonly number[] = [4.37741014089738620906e-09, 7.32411180042911447163e-02, 3.34423137516170720929e+00, 4.26218440745412650017e+01, 1.70808091340565596283e+02, 1.66733948696651168575e+02]

const q0S3: readonly number[] = [4.87588729724587182091e+01, 7.09689221056606015736e+02, 3.70414822620111362994e+03, 6.46042516752568917582e+03, 2.51633368920368957333e+03, -1.49247451836156386662e+02]

const q0R2: readonly number[] = [1.50444444886983272379e-07, 7.32234265963079278272e-02, 1.99819174093815998816e+00, 1.44956029347885735348e+01, 3.16662317504781540833e+01, 1.62527075710929267416e+01]

const q0S2: readonly number[] = [3.03655848355219184498e+01, 2.69348118608049844624e+02, 8.44783757595320139444e+02, 8.82935845112488550512e+02, 2.12666388511798828631e+02, -5.31095493882666946917e+00]

function qzero(x: number): number {
	let p: readonly number[] = []
	let q: readonly number[] = []
	if (x >= 8) {
		p = q0R8
		q = q0S8
	} else {
		if (x >= 4.5454) {
			p = q0R5
			q = q0S5
		} else {
			if (x >= 2.8571) {
				p = q0R3
				q = q0S3
			} else {
				if (x >= 2) {
					p = q0R2
					q = q0S2
				}
			}
		}
	}
	let z = 1 / (x * x)
	let r = p[0] + (z * (p[1] + (z * (p[2] + (z * (p[3] + (z * (p[4] + (z * p[5])))))))))
	let s = 1 + (z * (q[0] + (z * (q[1] + (z * (q[2] + (z * (q[3] + (z * (q[4] + (z * q[5])))))))))))
	return (-0.125 + (r / s)) / x
}
