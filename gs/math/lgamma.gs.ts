// Compiled by GoScript from math/lgamma.go, with its constants rounded to float64.

import * as $ from "@goscript/builtin/index.js"
import { Abs } from "./abs.gs.js"
import { Inf, IsInf, IsNaN } from "./bits.gs.js"
import { Floor } from "./floor.gs.js"
import { Log } from "./log.gs.js"
import { Mod } from "./mod.gs.js"
import { Cos, Sin } from "./sin.gs.js"
const lgammaBuf = new ArrayBuffer(8)
const lgammaF64 = new Float64Array(lgammaBuf)
const lgammaU32 = new Uint32Array(lgammaBuf)
lgammaF64[0] = 1.0
const lgammaLoIdx = lgammaU32[1] === 0x3ff00000 ? 0 : 1

const _lgamA: readonly number[] = [7.72156649015328655494e-02, 3.22467033424113591611e-01, 6.73523010531292681824e-02, 2.05808084325167332806e-02, 7.38555086081402883957e-03, 2.89051383673415629091e-03, 1.19270763183362067845e-03, 5.10069792153511336608e-04, 2.20862790713908385557e-04, 1.08011567247583939954e-04, 2.52144565451257326939e-05, 4.48640949618915160150e-05]

const _lgamR: readonly number[] = [1.0, 1.39200533467621045958e+00, 7.21935547567138069525e-01, 1.71933865632803078993e-01, 1.86459191715652901344e-02, 7.77942496381893596434e-04, 7.32668430744625636189e-06]

const _lgamS: readonly number[] = [-7.72156649015328655494e-02, 2.14982415960608852501e-01, 3.25778796408930981787e-01, 1.46350472652464452805e-01, 2.66422703033638609560e-02, 1.84028451407337715652e-03, 3.19475326584100867617e-05]

const _lgamT: readonly number[] = [4.83836122723810047042e-01, -1.47587722994593911752e-01, 6.46249402391333854778e-02, -3.27885410759859649565e-02, 1.79706750811820387126e-02, -1.03142241298341437450e-02, 6.10053870246291332635e-03, -3.68452016781138256760e-03, 2.25964780900612472250e-03, -1.40346469989232843813e-03, 8.81081882437654011382e-04, -5.38595305356740546715e-04, 3.15632070903625950361e-04, -3.12754168375120860518e-04, 3.35529192635519073543e-04]

const _lgamU: readonly number[] = [-7.72156649015328655494e-02, 6.32827064025093366517e-01, 1.45492250137234768737e+00, 9.77717527963372745603e-01, 2.28963728064692451092e-01, 1.33810918536787660377e-02]

const _lgamV: readonly number[] = [1.0, 2.45597793713041134822e+00, 2.12848976379893395361e+00, 7.69285150456672783825e-01, 1.04222645593369134254e-01, 3.21709242282423911810e-03]

const _lgamW: readonly number[] = [4.18938533204672725052e-01, 8.33333333333329678849e-02, -2.77777777728775536470e-03, 7.93650558643019558500e-04, -5.95187557450339963135e-04, 8.36339918996282139126e-04, -1.63092934096575273989e-03]

// Lgamma returns the natural logarithm and sign (-1 or +1) of [Gamma](x).
//
// Special cases are:
//
//	Lgamma(+Inf) = +Inf
//	Lgamma(0) = +Inf
//	Lgamma(-integer) = +Inf
//	Lgamma(-Inf) = -Inf
//	Lgamma(NaN) = NaN.
export function Lgamma(x: number): [number, number] {
	let lgamma = 0
	let sign = 0
	const Two52: number = 4503599627370496
	const Two53: number = 9007199254740992
	// special cases
	sign = 1
	switch (true) {
		case IsNaN(x):
		{
			lgamma = x
			return [lgamma, sign]
		}
		case IsInf(x, 0):
		{
			lgamma = x
			return [lgamma, sign]
		}
		case x == 0:
		{
			lgamma = Inf(1)
			return [lgamma, sign]
		}
	}

	let neg = false
	if (x < 0) {
		x = -x
		neg = true
	}

	if (x < 8.470329472543003e-22) {
		if (neg) {
			sign = -1
		}
		lgamma = -Log(x)
		return [lgamma, sign]
	}
	let nadj = 0
	if (neg) {
		if (x >= 4503599627370496) {
			lgamma = Inf(1)
			return [lgamma, sign]
		}
		let t = sinPi(x)
		if (t == 0) {
			lgamma = Inf(1)
			return [lgamma, sign]
		}
		nadj = Log(3.141592653589793 / Abs(t * x))
		if (t < 0) {
			sign = -1
		}
	}

	switch (true) {
		case (x == 1) || (x == 2):
		{
			lgamma = 0
			return [lgamma, sign]
		}
		case x < 2:
		{
			let y = 0
			let i = 0
			if (x <= 0.9) {
				lgamma = -Log(x)
				switch (true) {
					case x >= (0.7316321449683623):
					{
						y = 1 - x
						i = 0
						break
					}
					case x >= (0.19163214496836226):
					{
						y = x - (0.46163214496836225)
						i = 1
						break
					}
					default:
					{
						y = x
						i = 2
						break
					}
				}
			} else {
				lgamma = 0
				switch (true) {
					case x >= (1.7316321449683623):
					{
						y = 2 - x
						i = 0
						break
					}
					case x >= (1.1916321449683622):
					{
						y = x - 1.4616321449683622
						i = 1
						break
					}
					default:
					{
						y = x - 1
						i = 2
						break
					}
				}
			}
			switch (i) {
				case 0:
				{
					let z = y * y
					let p1 = _lgamA[0] + (z * (_lgamA[2] + (z * (_lgamA[4] + (z * (_lgamA[6] + (z * (_lgamA[8] + (z * _lgamA[10])))))))))
					let p2 = z * (_lgamA[1] + (z * (_lgamA[3] + (z * (_lgamA[5] + (z * (_lgamA[7] + (z * (_lgamA[9] + (z * _lgamA[11]))))))))))
					let p = (y * p1) + p2
					lgamma += (p - (0.5 * y))
					break
				}
				case 1:
				{
					let z = y * y
					let w = z * y
					let p1 = _lgamT[0] + (w * (_lgamT[3] + (w * (_lgamT[6] + (w * (_lgamT[9] + (w * _lgamT[12])))))))
					let p2 = _lgamT[1] + (w * (_lgamT[4] + (w * (_lgamT[7] + (w * (_lgamT[10] + (w * _lgamT[13])))))))
					let p3 = _lgamT[2] + (w * (_lgamT[5] + (w * (_lgamT[8] + (w * (_lgamT[11] + (w * _lgamT[14])))))))
					let p = (z * p1) - (-3.638676997039505e-18 - (w * (p2 + (y * p3))))
					lgamma += (-0.12148629053584961 + p)
					break
				}
				case 2:
				{
					let p1 = y * (_lgamU[0] + (y * (_lgamU[1] + (y * (_lgamU[2] + (y * (_lgamU[3] + (y * (_lgamU[4] + (y * _lgamU[5]))))))))))
					let p2 = 1 + (y * (_lgamV[1] + (y * (_lgamV[2] + (y * (_lgamV[3] + (y * (_lgamV[4] + (y * _lgamV[5])))))))))
					lgamma += ((-0.5 * y) + (p1 / p2))
					break
				}
			}
			break
		}
		case x < 8:
		{
			let i = $.int(x)
			let y = x - i
			let p = y * (_lgamS[0] + (y * (_lgamS[1] + (y * (_lgamS[2] + (y * (_lgamS[3] + (y * (_lgamS[4] + (y * (_lgamS[5] + (y * _lgamS[6]))))))))))))
			let q = 1 + (y * (_lgamR[1] + (y * (_lgamR[2] + (y * (_lgamR[3] + (y * (_lgamR[4] + (y * (_lgamR[5] + (y * _lgamR[6])))))))))))
			lgamma = (0.5 * y) + (p / q)
			let z = 1.0
			switch (i) {
				case 7:
				{
					z *= (y + 6)
				}
				case 6:
				{
					z *= (y + 5)
				}
				case 5:
				{
					z *= (y + 4)
				}
				case 4:
				{
					z *= (y + 3)
				}
				case 3:
				{
					z *= (y + 2)
					lgamma += Log(z)
					break
				}
			}
			break
		}
		case x < 288230376151711744:
		{
			let t = Log(x)
			let z = 1 / x
			let y = z * z
			let w = _lgamW[0] + (z * (_lgamW[1] + (y * (_lgamW[2] + (y * (_lgamW[3] + (y * (_lgamW[4] + (y * (_lgamW[5] + (y * _lgamW[6])))))))))))
			lgamma = ((x - 0.5) * (t - 1)) + w
			break
		}
		default:
		{
			lgamma = x * (Log(x) - 1)
			break
		}
	}
	if (neg) {
		lgamma = nadj - lgamma
	}
	return [lgamma, sign]
}

// sinPi(x) is a helper function for negative x.
function sinPi(x: number): number {
	const Two52: number = 4503599627370496
	const Two53: number = 9007199254740992
	if (x < 0.25) {
		return -Sin(3.141592653589793 * x)
	}

	// argument reduction
	let z = Floor(x)
	let n = 0
	if (z != x) {
		x = Mod(x, 2)
		n = $.int(x * 4)
	} else {
		if (x >= 9007199254740992) {
			x = 0
			n = 0
		} else {
			if (x < 4503599627370496) {
				z = x + 4503599627370496
			}
			lgammaF64[0] = z
			n = lgammaU32[lgammaLoIdx] & 1
			x = n
			n = n << 2
		}
	}
	switch (n) {
		case 0:
		{
			x = Sin(3.141592653589793 * x)
			break
		}
		case 1:
		case 2:
		{
			x = Cos(3.141592653589793 * (0.5 - x))
			break
		}
		case 3:
		case 4:
		{
			x = Sin(3.141592653589793 * (1 - x))
			break
		}
		case 5:
		case 6:
		{
			x = -Cos(3.141592653589793 * (x - 1.5))
			break
		}
		default:
		{
			x = Sin(3.141592653589793 * (x - 2))
			break
		}
	}
	return -x
}
