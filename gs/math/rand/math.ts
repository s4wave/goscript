// Copyright 2009 The Go Authors. All rights reserved.
// Use of this source code is governed by a BSD-style
// license that can be found in the LICENSE file.

// The ports of the portable Go implementations of math.Log (log.go) and
// math.Exp (exp.go) that NormFloat64 and ExpFloat64 use, for the values of
// Go: the JavaScript Math.log and Math.exp, behind GoScript's math package,
// differ from them in the last bit for some arguments, which changes the
// tails of the distributions.

// Shared float64/uint32 scratch buffer for fast bit-level frexp and ldexp.
const wordBuf = new ArrayBuffer(8)
const wordF64 = new Float64Array(wordBuf)
const wordU32 = new Uint32Array(wordBuf)
wordF64[0] = 1.0
const hiIdx = wordU32[1] === 0x3ff00000 ? 1 : 0
const loIdx = 1 - hiIdx

const sqrt2Half = Math.SQRT2 / 2
const subnormalScale = 2 ** 52
const expTiny = 2 ** -28
const log2e = 1.442695040888963387

// log returns the natural logarithm of x.
export function log(x: number): number {
  // NaN, +Inf, negative values and 0 have special results.
  if (x !== x || x === Infinity) {
    return x
  }
  if (x < 0) {
    return NaN
  }
  if (x === 0) {
    return -Infinity
  }

  // Inline frexp: reduce x to f1 * 2**ki with f1 in [sqrt(2)/2, sqrt(2)).
  let shift = 0
  if (x < 2.2250738585072014e-308) {
    x *= subnormalScale
    shift = -52
  }
  wordF64[0] = x
  const hi = wordU32[hiIdx]
  let ki = ((hi >>> 20) & 0x7ff) - 1022 + shift
  wordU32[hiIdx] = (hi & 0x800fffff) | (1022 << 20)
  let f1 = wordF64[0]
  if (f1 < sqrt2Half) {
    f1 *= 2
    ki--
  }
  const f = f1 - 1
  const k = ki

  // log(1+f) by the polynomial of log.go.
  const s = f / (2 + f)
  const s2 = s * s
  const s4 = s2 * s2
  const t1 =
    s2 *
    (6.66666666666673513e-1 +
      s4 *
        (2.857142874366239149e-1 +
          s4 * (1.818357216161805012e-1 + s4 * 1.479819860511658591e-1)))
  const t2 =
    s4 *
    (3.999999999940941908e-1 +
      s4 * (2.222219843214978396e-1 + s4 * 1.531383769920937332e-1))

  // Combine with k*ln(2) in two parts.
  const R = t1 + t2
  const hfsq = 0.5 * f * f
  return (
    k * 6.9314718036912381649e-1 -
    (hfsq - (s * (hfsq + R) + k * 1.90821492927058770002e-10) - f)
  )
}

// exp returns e**x.
export function exp(x: number): number {
  // NaN, overflow, underflow and values near zero have special results.
  if (x !== x) {
    return x
  }
  if (x > 7.09782712893383973096e2) {
    return Infinity
  }
  if (x < -7.4513321910194110842e2) {
    return 0
  }
  if (-expTiny < x && x < expTiny) {
    return 1 + x
  }

  // Reduce x to hi - lo + k*ln(2), rounding k to the nearest integer.
  const k = x < 0 ? Math.trunc(log2e * x - 0.5) : Math.trunc(log2e * x + 0.5)
  const hi = x - k * 6.9314718036912381649e-1
  const lo = k * 1.90821492927058770002e-10

  // exp(hi - lo) by the polynomial of exp.go, scaled by 2**k.
  const r = hi - lo
  const t = r * r
  const c =
    r -
    t *
      (1.66666666666666657415e-1 +
        t *
          (-2.77777777770155933842e-3 +
            t *
              (6.61375632143793436117e-5 +
                t *
                  (-1.6533902205465251539e-6 + t * 4.13813679705723846039e-8))))
  const y = 1 - (lo - (r * c) / (2 - c) - hi)
  return ldexp(y, k)
}

// ldexp returns y * 2**k, in two steps when 2**k alone would overflow or
// underflow.
function ldexp(y: number, k: number): number {
  if (k <= 1023 && k >= -1022) {
    wordU32[loIdx] = 0
    wordU32[hiIdx] = (k + 1023) << 20
    return y * wordF64[0]
  }
  // Scale in two halves when 2**k is not a normal float64.
  const half = Math.trunc(k / 2)
  wordU32[loIdx] = 0
  wordU32[hiIdx] = (half + 1023) << 20
  const scale1 = wordF64[0]
  wordU32[hiIdx] = (k - half + 1023) << 20
  return y * scale1 * wordF64[0]
}
