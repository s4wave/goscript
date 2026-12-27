import * as $ from '@goscript/builtin/index.js'

import { bitLen, trailingZeroBits } from './nat.js'
import type { Float } from './float.js'

const formZero = 0
const formFinite = 1
const formInf = 2

// quoteByte formats a byte as a Go character literal, as %q does.
export function quoteByte(ch: number): string {
  switch (ch) {
    case 7:
      return "'\\a'"
    case 8:
      return "'\\b'"
    case 9:
      return "'\\t'"
    case 10:
      return "'\\n'"
    case 11:
      return "'\\v'"
    case 12:
      return "'\\f'"
    case 13:
      return "'\\r'"
    case 39:
      return "'\\''"
    case 92:
      return "'\\\\'"
  }
  if (ch < 32 || ch === 127) {
    return "'\\x" + ch.toString(16).padStart(2, '0') + "'"
  }
  if ((ch >= 128 && ch <= 160) || ch === 173) {
    return "'\\u" + ch.toString(16).padStart(4, '0') + "'"
  }
  return "'" + $.runeToString(ch) + "'"
}

// A decimal represents an unsigned floating-point number in decimal
// representation. The value of a non-zero decimal d is d.mant × 10**(d.exp -
// len(d.mant)), where mant holds the decimal digits without trailing zeros. A
// zero decimal has an empty mant.
class Decimal {
  public mant = ''
  public exp = 0

  // at returns the digit at index i, or '0' beyond the digits.
  public at(i: number): string {
    return i >= 0 && i < this.mant.length ? this.mant[i] : '0'
  }

  // init initializes x to the decimal representation of m × 2**shift.
  public init(m: bigint, shift: number): void {
    // Zero has no digits.
    if (m === 0n) {
      this.mant = ''
      this.exp = 0
      return
    }

    // Remove the trailing zero bits that a negative shift would need decimal
    // digits for.
    if (shift < 0) {
      const s = Math.min(-shift, trailingZeroBits(m))
      m >>= BigInt(s)
      shift += s
    }

    // m × 2**shift is the integer m << shift, or the fraction
    // m × 5**-shift / 10**-shift.
    let digits: string
    if (shift >= 0) {
      digits = (m << BigInt(shift)).toString()
      this.exp = digits.length
    } else {
      digits = (m * 5n ** BigInt(-shift)).toString()
      this.exp = digits.length + shift
    }
    this.mant = digits.replace(/0+$/, '')
  }

  // shouldRoundUp reports if x should be rounded up if shortened to n digits.
  // n must be a valid index for x.mant.
  private shouldRoundUp(n: number): boolean {
    if (this.mant[n] === '5' && n + 1 === this.mant.length) {
      // exactly halfway - round to even
      return n > 0 && (Number(this.mant[n - 1]) & 1) !== 0
    }
    // not halfway - digit tells all (x.mant has no trailing zeros)
    return this.mant[n] >= '5'
  }

  // round sets x to (at most) n mantissa digits by rounding it to the nearest
  // even value with n (or fewer) mantissa digits. If n < 0 or x remains
  // unchanged, round does nothing.
  public round(n: number): void {
    if (n < 0 || n >= this.mant.length) {
      return // nothing to do
    }

    if (this.shouldRoundUp(n)) {
      this.roundUp(n)
    } else {
      this.roundDown(n)
    }
  }

  // roundUp sets x to (at most) n mantissa digits by rounding it up.
  public roundUp(n: number): void {
    if (n < 0 || n >= this.mant.length) {
      return // nothing to do
    }
    // 0 <= n < len(x.mant)

    // find first digit < '9'
    while (n > 0 && this.mant[n - 1] >= '9') {
      n--
    }

    if (n === 0) {
      // all digits are '9's => round up to '1' and update exponent
      this.mant = '1'
      this.exp++
      return
    }

    // n > 0 && x.mant[n-1] < '9'
    this.mant =
      this.mant.slice(0, n - 1) +
      String.fromCharCode(this.mant.charCodeAt(n - 1) + 1)
  }

  // roundDown sets x to (at most) n mantissa digits by rounding it down.
  public roundDown(n: number): void {
    if (n < 0 || n >= this.mant.length) {
      return // nothing to do
    }
    this.mant = this.mant.slice(0, n).replace(/0+$/, '')
    if (this.mant === '') {
      this.exp = 0
    }
  }
}

// roundShortest rounds d (= x) to the shortest number of digits that
// uniquely identifies x at the precision of x, going between the decimal
// representations of the nearest neighbors.
function roundShortest(d: Decimal, x: Float): void {
  // If used correctly, decimal rounding is only needed for finite x.
  if (d.mant.length === 0) {
    return
  }

  // 1) Compute normalized mantissa mant and exponent exp for x such that the
  // lsb of mant corresponds to 1/2 ulp for the precision of x (i.e., for mant
  // we want x.prec + 1 bits).
  let mant = x._mant
  let exp = x._exp - bitLen(mant)
  const s = bitLen(mant) - (x._prec + 1)
  if (s < 0) {
    mant <<= BigInt(-s)
  } else if (s > 0) {
    mant >>= BigInt(s)
  }
  exp += s
  // x = mant * 2**exp with lsb(mant) == 1/2 ulp of x
  // half an ulp of x is 2**(exp-1)

  // 2) Compute lower bound by subtracting 1/2 ulp.
  const lower = new Decimal()
  lower.init(mant - 1n, exp)

  // 3) Compute upper bound by adding 1/2 ulp.
  const upper = new Decimal()
  upper.init(mant + 1n, exp)

  // The upper and lower bounds are possible outputs only if the original
  // mantissa is even, so that ToNearestEven rounding would round to the
  // original mantissa. Otherwise, the bounds are excluded.
  const inclusive = (mant & 2n) === 0n // test bit 1 since original mantissa was shifted by 1

  // Now we can figure out the minimum number of digits required. Walk along
  // until d has distinguished itself from upper and lower.
  for (let i = 0; i < d.mant.length; i++) {
    const m = d.mant[i]
    const l = lower.at(i)
    const u = upper.at(i)

    // Okay to round down (truncate) if lower has a different digit or if lower
    // is inclusive and is exactly the result of rounding down (i.e., and we
    // have reached the final digit of lower).
    const okdown = l !== m || (inclusive && i + 1 === lower.mant.length)

    // Okay to round up if upper has a different digit and either upper is
    // inclusive or upper is bigger than the result of rounding up.
    const okup =
      m !== u &&
      (inclusive ||
        m.charCodeAt(0) + 1 < u.charCodeAt(0) ||
        i + 1 < upper.mant.length ||
        (i >= upper.mant.length && m < '9'))

    // If it's okay to do either, then round to the nearest one. If it's okay
    // to do only one, do it.
    if (okdown && okup) {
      d.round(i + 1)
      return
    }
    if (okdown) {
      d.roundDown(i + 1)
      return
    }
    if (okup) {
      d.roundUp(i + 1)
      return
    }
  }
}

// appendFloat formats x like (*Float).Append.
export function appendFloat(x: Float, fmt: number, prec: number): string {
  // sign
  let buf = ''
  if (x._neg) {
    buf += '-'
  }

  // Inf
  if (x._form === formInf) {
    if (!x._neg) {
      buf += '+'
    }
    return buf + 'Inf'
  }

  // pick off easy formats
  switch (fmt) {
    case 98: // 'b'
      return buf + fmtB(x)
    case 112: // 'p'
      return buf + fmtP(x)
    case 120: // 'x'
      return buf + fmtX(x, prec)
  }

  // Algorithm:
  //   1) convert Float to multiprecision decimal
  //   2) round to desired precision
  //   3) read digits out and format

  // 1) convert Float to multiprecision decimal
  const d = new Decimal() // == 0.0
  if (x._form === formFinite) {
    // x != 0
    d.init(x._mant, x._exp - bitLen(x._mant))
  }

  // 2) round to desired precision
  let shortest = false
  if (prec < 0) {
    shortest = true
    roundShortest(d, x)
    // Precision for shortest representation mode.
    switch (fmt) {
      case 101: // 'e'
      case 69: // 'E'
        prec = d.mant.length - 1
        break
      case 102: // 'f'
        prec = Math.max(d.mant.length - d.exp, 0)
        break
      case 103: // 'g'
      case 71: // 'G'
        prec = d.mant.length
        break
    }
  } else {
    // round appropriately
    switch (fmt) {
      case 101: // 'e'
      case 69: // 'E'
        // one digit before and number of digits after decimal point
        d.round(1 + prec)
        break
      case 102: // 'f'
        // number of digits before and after decimal point
        d.round(d.exp + prec)
        break
      case 103: // 'g'
      case 71: // 'G'
        if (prec === 0) {
          prec = 1
        }
        d.round(prec)
        break
    }
  }

  // 3) read digits out and format
  switch (fmt) {
    case 101: // 'e'
    case 69: // 'E'
      return buf + fmtE(fmt, prec, d)
    case 102: // 'f'
      return buf + fmtF(prec, d)
    case 103: // 'g'
    case 71: {
      // 'G'
      // trim trailing fractional zeros in %e format
      let eprec = prec
      if (eprec > d.mant.length && d.mant.length >= d.exp) {
        eprec = d.mant.length
      }
      // %e is used if the exponent from the conversion is less than -4 or
      // greater than or equal to the precision. If precision was the shortest
      // possible, use precision 6 for this decision.
      if (shortest) {
        eprec = 6
      }
      const exp = d.exp - 1
      if (exp < -4 || exp >= eprec) {
        if (prec > d.mant.length) {
          prec = d.mant.length
        }
        return buf + fmtE(fmt - 2, prec - 1, d)
      }
      if (prec > d.exp) {
        prec = d.mant.length
      }
      return buf + fmtF(Math.max(prec - d.exp, 0), d)
    }
  }

  // unknown format
  if (x._neg) {
    buf = buf.slice(0, -1) // sign was added prematurely - remove it again
  }
  return buf + '%' + String.fromCharCode(fmt)
}

// fmtE formats d in %e format with prec digits after the decimal point, using
// the exponent letter fmt.
function fmtE(fmt: number, prec: number, d: Decimal): string {
  // first digit
  let buf = d.mant.length > 0 ? d.mant[0] : '0'

  // .moredigits
  if (prec > 0) {
    buf += '.'
    let i = 1
    const m = Math.min(d.mant.length, prec + 1)
    if (i < m) {
      buf += d.mant.slice(i, m)
      i = m
    }
    for (; i <= prec; i++) {
      buf += '0'
    }
  }

  // e±
  buf += String.fromCharCode(fmt)
  let exp = 0
  if (d.mant.length > 0) {
    exp = d.exp - 1 // -1 because first digit was printed before '.'
  }
  if (exp < 0) {
    buf += '-'
    exp = -exp
  } else {
    buf += '+'
  }

  // dd...d
  if (exp < 10) {
    buf += '0' // at least 2 exponent digits
  }
  return buf + exp
}

// fmtF formats d in %f format with prec digits after the decimal point.
function fmtF(prec: number, d: Decimal): string {
  // integer, padded with zeros as needed
  let buf: string
  if (d.exp > 0) {
    const m = Math.min(d.mant.length, d.exp)
    buf = d.mant.slice(0, m) + '0'.repeat(d.exp - m)
  } else {
    buf = '0'
  }

  // fraction
  if (prec > 0) {
    buf += '.'
    for (let i = 0; i < prec; i++) {
      buf += d.at(d.exp + i)
    }
  }
  return buf
}

// fmtB formats x in the "p" format with a decimal mantissa of x._prec bits.
function fmtB(x: Float): string {
  // Print zero without an exponent.
  if (x._form === formZero) {
    return '0'
  }

  // adjust mantissa to use exactly x.prec bits
  let m = x._mant
  const w = bitLen(m)
  if (w < x._prec) {
    m <<= BigInt(x._prec - w)
  } else if (w > x._prec) {
    m >>= BigInt(w - x._prec)
  }

  // Print the decimal mantissa with the binary exponent of its last bit.
  const e = x._exp - x._prec
  return m.toString() + 'p' + (e >= 0 ? '+' : '') + e
}

// fmtX formats x in the "%x" hexadecimal format with prec digits after the
// point.
function fmtX(x: Float, prec: number): string {
  // Print zero as 0x0 with the requested number of zero digits.
  if (x._form === formZero) {
    let buf = '0x0'
    if (prec > 0) {
      buf += '.' + '0'.repeat(prec)
    }
    return buf + 'p+00'
  }

  // round mantissa to n bits
  let n: number
  if (prec < 0) {
    n = 1 + Math.floor((x.MinPrec() - 1 + 3) / 4) * 4 // round MinPrec up to 1 mod 4
  } else {
    n = 1 + 4 * prec
  }

  // n%4 == 1
  const r = x.roundedCopy(n)

  // adjust mantissa to use exactly n bits
  let m = r._mant
  const w = bitLen(m)
  if (w < n) {
    m <<= BigInt(n - w)
  } else if (w > n) {
    m >>= BigInt(w - n)
  }
  let exp = r._exp - 1

  // 1.xxx hexadecimal mantissa
  const hm = m.toString(16)
  let buf = '0x1'
  if (hm.length > 1) {
    buf += '.' + hm.slice(1)
  }

  // p±
  buf += 'p'
  if (exp >= 0) {
    buf += '+'
  } else {
    exp = -exp
    buf += '-'
  }

  // dd...d
  if (exp < 10) {
    buf += '0' // at least 2 exponent digits
  }
  return buf + exp
}

// fmtP formats x in the "p" format: a hexadecimal fraction in [0.5, 1) and a
// decimal power of two.
function fmtP(x: Float): string {
  if (x._form === formZero) {
    return '0'
  }
  return (
    '0x.' +
    x.mantissaHex() +
    'p' +
    (x._exp >= 0 ? '+' : '') +
    x._exp
  )
}
