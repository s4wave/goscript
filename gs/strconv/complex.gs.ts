import * as $ from '@goscript/builtin/index.js'
import { FormatFloat } from './ftoa.gs.js'
import { ParseFloat } from './atof.gs.js'
import { ErrRange, NumError, rangeError, syntaxError } from './atoi.gs.js'

export function FormatComplex(
  c: $.Complex,
  fmt: number,
  prec: number,
  bitSize: number,
): string {
  // Go formats each part at half the bit size and reads the sign of the
  // imaginary part from its text, so a format that adds no sign gets a plus.
  if (bitSize !== 64 && bitSize !== 128) {
    $.panic('invalid bitSize')
  }
  const real = FormatFloat($.real(c), fmt, prec, bitSize / 2)
  const imagText = FormatFloat($.imag(c), fmt, prec, bitSize / 2)
  const sign = imagText[0] === '+' || imagText[0] === '-' ? '' : '+'
  return `(${real}${sign}${imagText}i)`
}

// ParseComplex converts the string s to a complex number whose parts have half
// of bitSize. A part out of range is an infinity and gives ErrRange.
export function ParseComplex(
  s: string,
  bitSize: number,
): [$.Complex, $.GoError] {
  const size = bitSize === 64 ? 32 : 64
  const failed: [$.Complex, $.GoError] = [
    $.complex(0, 0),
    syntaxError('ParseComplex', s),
  ]
  let text = s
  if (text.length >= 2 && text.startsWith('(') && text.endsWith(')')) {
    text = text.slice(1, -1)
  }

  // The first number is the real part, or the imaginary part of an "i" alone.
  const first = parseFloatPrefix(text, size)
  if (first === null) {
    return failed
  }
  const [real, realInRange, rest] = first
  const pending = realInRange ? null : rangeError('ParseComplex', s)
  if (rest === '') {
    return [$.complex(real, 0), pending]
  }
  if (rest === 'i') {
    return [$.complex(0, real), pending]
  }
  if (rest[0] !== '+' && rest[0] !== '-') {
    return failed
  }

  // The second one has its own sign. A plus sign before that sign is allowed,
  // as in "1+-2i", but not a second plus sign.
  const second = parseFloatPrefix(
    rest[0] === '+' && rest[1] !== '+' ? rest.slice(1) : rest,
    size,
  )
  if (second === null || second[2] !== 'i') {
    return failed
  }
  const [imag, imagInRange] = second
  return [
    $.complex(real, imag),
    imagInRange ? pending : rangeError('ParseComplex', s),
  ]
}

// floatPrefix matches the text at the start of a string that may be a number.
const floatPrefix =
  /^(?:nan|[+-]?(?:inf(?:inity)?|0x[\da-f_]*\.?[\da-f_]*(?:p[+-]?\d[\d_]*)?|[\d_]*\.?[\d_]*(?:e[+-]?\d[\d_]*)?))/i

// parseFloatPrefix parses the number at the start of s. It returns its value,
// whether that is in range, and the rest of s, or null if there is none.
function parseFloatPrefix(
  s: string,
  bitSize: number,
): [number, boolean, string] | null {
  const text = floatPrefix.exec(s)?.[0] ?? ''
  const [value, err] = ParseFloat(text, bitSize)
  if (err instanceof NumError && err.Err !== ErrRange) {
    return null
  }
  return [value, err === null, s.slice(text.length)]
}
