import * as $ from '@goscript/builtin/index.js'
import { QuoteRune } from '@goscript/strconv/index.js'

import { SyntaxError } from './errors.js'

// The input is a Go string, which has a character for each byte, so its
// indexes are the byte offsets that errors report.

// maxDepth is how deep arrays and objects may nest.
const maxDepth = 10000

function syntaxError(offset: number, msg: string): never {
  throw new SyntaxError({ Offset: BigInt(offset), msg })
}

// truncated reports input that ends at offset, before its value does.
function truncated(offset: number): never {
  throw new SyntaxError({
    Offset: BigInt(offset),
    msg: 'unexpected end of JSON input',
    truncated: true,
  })
}

// invalidCharacter reports the character at i, or the end of the input.
export function invalidCharacter(
  text: string,
  i: number,
  context: string,
): never {
  if (i >= text.length) {
    truncated(text.length)
  }
  const c = text[i]
  let quoted: string
  let size = 1
  if (c < '\x80') {
    quoted = QuoteRune(c.charCodeAt(0))
  } else {
    const rune = $.stringToRunes(text.slice(i, i + 4))[0]
    size = rune === 0xfffd ? 1 : $.runeToString(rune).length
    quoted =
      rune === 0xfffd ? `'\\x${c.charCodeAt(0).toString(16)}'` : QuoteRune(rune)
  }
  return syntaxError(i + size, `invalid character ${quoted} ${context}`)
}

export function skipSpace(text: string, i: number): number {
  for (; i < text.length; i++) {
    const c = text.charCodeAt(i)
    if (c !== 0x20 && c !== 0x0a && c !== 0x0d && c !== 0x09) {
      break
    }
  }
  return i
}

// scanString returns the end of the string literal that starts at start.
export function scanString(text: string, start: number): number {
  let i = start + 1
  while (i < text.length) {
    const c = text.charCodeAt(i)
    if (c === 0x22) {
      return i + 1
    }
    if (c < 0x20) {
      invalidCharacter(text, i, 'in string')
    }
    if (c !== 0x5c) {
      i++
      continue
    }

    // An escape is two characters, or six for \u.
    const size = text[i + 1] === 'u' ? 6 : 2
    const escape = text.slice(i, i + size)
    if (/^\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4})$/.test(escape)) {
      i += size
    } else if (/^\\(?:u[0-9a-fA-F]{0,3})?$/.test(escape)) {
      truncated(i)
    } else {
      syntaxError(
        i + escape.length,
        `invalid escape sequence \`${escape}\` in string`,
      )
    }
  }
  return truncated(text.length)
}

// scanDigits returns the end of the digits at i, of which the number literal
// that starts at start needs one or more.
function scanDigits(text: string, start: number, i: number): number {
  let end = i
  while (end < text.length) {
    const c = text.charCodeAt(end)
    if (c < 0x30 || c > 0x39) {
      break
    }
    end++
  }
  if (end === i) {
    if (i >= text.length) {
      truncated(start)
    }
    invalidCharacter(text, i, 'in numeric literal')
  }
  return end
}

// scanNumber returns the end of the number literal that starts at start.
function scanNumber(text: string, start: number): number {
  let i = text.charCodeAt(start) === 0x2d ? start + 1 : start
  i = text.charCodeAt(i) === 0x30 ? i + 1 : scanDigits(text, start, i)
  if (text.charCodeAt(i) === 0x2e) {
    i = scanDigits(text, start, i + 1)
  }
  if ((text.charCodeAt(i) | 0x20) === 0x65) {
    const sign = text.charCodeAt(++i)
    i = scanDigits(text, start, sign === 0x2b || sign === 0x2d ? i + 1 : i)
  }
  return i
}

function scanLiteral(text: string, start: number, literal: string): number {
  for (let j = 1; j < literal.length; j++) {
    if (text[start + j] !== literal[j]) {
      invalidCharacter(
        text,
        start + j,
        `in literal ${literal} (expecting '${literal[j]}')`,
      )
    }
  }
  return start + literal.length
}

// scanValue checks the value that starts at i, after any space, and returns
// its end. It throws a SyntaxError if it is malformed. The functions of Go
// word the error for what follows an element of an array in two ways.
export function scanValue(
  text: string,
  i: number,
  depth = 0,
  afterElement = 'after array element',
): number {
  i = skipSpace(text, i)
  const c = text[i]
  switch (c) {
    case '"':
      return scanString(text, i)
    case 't':
      return scanLiteral(text, i, 'true')
    case 'f':
      return scanLiteral(text, i, 'false')
    case 'n':
      return scanLiteral(text, i, 'null')
    case '{':
    case '[':
      break
    default:
      if (c === '-' || (c >= '0' && c <= '9')) {
        return scanNumber(text, i)
      }
      invalidCharacter(text, i, 'looking for beginning of value')
  }
  if (depth === maxDepth) {
    syntaxError(i + 1, 'exceeded max depth')
  }

  // An array or object is a list of elements, which a key precedes in an object.
  const close = c === '{' ? '}' : ']'
  i = skipSpace(text, i + 1)
  if (text[i] === close) {
    return i + 1
  }
  for (;;) {
    if (c === '{') {
      if (text[i] !== '"') {
        invalidCharacter(text, i, 'looking for beginning of object key string')
      }
      i = skipSpace(text, scanString(text, i))
      if (text[i] !== ':') {
        invalidCharacter(text, i, 'after object key')
      }
      i++
    }
    i = skipSpace(text, scanValue(text, i, depth + 1, afterElement))
    if (text[i] === close) {
      return i + 1
    }
    if (text[i] !== ',') {
      invalidCharacter(
        text,
        i,
        c === '{' ? 'after object key:value pair' : afterElement,
      )
    }
    i = skipSpace(text, i + 1)
  }
}

// checkValid throws a SyntaxError unless text is one value.
export function checkValid(text: string, afterElement?: string): void {
  const end = skipSpace(text, scanValue(text, 0, 0, afterElement))
  if (end < text.length) {
    invalidCharacter(text, end, 'after top-level value')
  }
}

// checkString throws a SyntaxError unless text is one string literal.
export function checkString(text: string): void {
  if (text !== '' && text[0] !== '"') {
    invalidCharacter(text, 0, 'looking for beginning of object key string')
  }
  const end = scanString(text, 0)
  if (end < text.length) {
    invalidCharacter(text, end, 'after string value')
  }
}

// validUTF8 returns s with each byte that is not part of valid UTF-8
// replaced by U+FFFD.
export function validUTF8(s: string): string {
  return /[\x80-\xff]/.test(s) ? $.runesToString($.stringToRunes(s)) : s
}

const escapes: Record<string, string> = {
  b: '\b',
  f: '\f',
  n: '\n',
  r: '\r',
  t: '\t',
}

// unquote returns the Go string of a valid string literal.
export function unquote(literal: string): string {
  if (!/[\\\x80-\xff]/.test(literal)) {
    return literal.slice(1, -1)
  }
  const s = validUTF8(literal.slice(1, -1))
  if (!s.includes('\\')) {
    return s
  }

  // A pair of surrogates is one rune, and any other surrogate is U+FFFD.
  return s.replace(
    /\\(?:u([dD][89abAB]..)\\u([dD][c-fC-F]..)|u(....)|(.))/g,
    (_, high?: string, low?: string, hex?: string, c?: string) => {
      if (c !== undefined) {
        return escapes[c] ?? c
      }
      if (hex !== undefined) {
        return $.runeToString(parseInt(hex, 16))
      }
      const bits = (parseInt(high!, 16) - 0xd800) << 10
      return $.runeToString(0x10000 + bits + parseInt(low!, 16) - 0xdc00)
    },
  )
}

// escapeHTML escapes the characters of JSON text that HTML or JavaScript
// would misread, which are only valid in its strings.
export function escapeHTML(text: string): string {
  return escapeSeparators(text).replace(
    /[<>&]/g,
    (c) => '\\u00' + c.charCodeAt(0).toString(16),
  )
}

// escapeSeparators escapes U+2028 and U+2029, which JavaScript strings could
// not hold.
function escapeSeparators(text: string): string {
  return text.replace(/\xe2\x80[\xa8\xa9]/g, (c) =>
    c[2] === '\xa8' ? '\\u2028' : '\\u2029',
  )
}

// quote returns the string literal of a Go string.
export function quote(s: string, html: boolean): string {
  if (/^[ !#-%'-;=?-[\]-~]*$/.test(s)) {
    return '"' + s + '"'
  }
  const literal = JSON.stringify(validUTF8(s))
  return html ? escapeHTML(literal) : escapeSeparators(literal)
}

// compact returns valid JSON text without the space between its tokens.
export function compact(text: string): string {
  return text.replace(/"(?:[^"\\]+|\\.)*"|[ \t\r\n]+/g, (token) =>
    token[0] === '"' ? token : '',
  )
}

// indent returns valid JSON text with each element on a line of its own.
export function indent(text: string, prefix: string, unit: string): string {
  let line = '\n' + prefix
  return text.replace(
    /"(?:[^"\\]+|\\.)*"|[ \t\r\n]+|[{[][ \t\r\n]*[}\]]|[{}[\],:]/g,
    (token) => {
      switch (token[0]) {
        case '"':
          return token
        case ',':
          return token + line
        case ':':
          return ': '
        case '}':
        case ']':
          line = line.slice(0, line.length - unit.length)
          return line + token
        case '{':
        case '[':
          if (token.length > 1) {
            return token[0] + token[token.length - 1]
          }
          line += unit
          return token + line
      }
      return ''
    },
  )
}
