import * as $ from '@goscript/builtin/index.js'
import * as base64 from '@goscript/encoding/base64/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import { Quote } from '@goscript/strconv/index.js'
import { DecodeRuneInString } from '@goscript/unicode/utf8/index.js'

export type WordEncoder = number

export const BEncoding: WordEncoder = 0x62
export const QEncoding: WordEncoder = 0x71

export const ErrInvalidMediaParameter = errors.New(
  'mime: invalid media parameter',
)

const errDuplicateParamName = errors.New('mime: duplicate parameter name')
const errInvalidWord = errors.New('mime: invalid RFC 2047 encoded-word')

// The strings here are Go strings, with one character for each byte.

// builtinTypes lists the extensions of each media type in the table of Go. The
// types that Go adds from the files of a system are left out.
const builtinTypes: Record<string, string> = {
  'application/postscript': '.ai .eps .ps',
  'application/vnd.android.package-archive': '.apk',
  'image/apng': '.apng',
  'image/avif': '.avif',
  'application/octet-stream': '.bin .com .exe',
  'image/bmp': '.bmp',
  'text/css; charset=utf-8': '.css',
  'text/csv; charset=utf-8': '.csv',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    '.docx',
  'text/html; charset=utf-8': '.ehtml .htm .html .shtml',
  'message/rfc822': '.eml',
  'audio/flac': '.flac',
  'image/gif': '.gif',
  'application/gzip': '.gz',
  'image/vnd.microsoft.icon': '.ico',
  'text/calendar; charset=utf-8': '.ics',
  'image/jpeg': '.jfif .jpeg .jpg .pjp .pjpeg',
  'text/javascript; charset=utf-8': '.js .mjs',
  'application/json': '.json',
  'audio/mp4': '.m4a',
  'audio/mpeg': '.mp3',
  'video/mp4': '.mp4',
  'audio/ogg': '.oga .ogg .opus',
  'video/ogg': '.ogv',
  'application/pdf': '.pdf',
  'image/png': '.png',
  'application/vnd.ms-powerpoint': '.ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation':
    '.pptx',
  'application/rdf+xml': '.rdf',
  'application/rtf': '.rtf',
  'image/svg+xml': '.svg',
  'text/plain; charset=utf-8': '.text .txt',
  'image/tiff': '.tif .tiff',
  'text/vtt; charset=utf-8': '.vtt',
  'application/wasm': '.wasm',
  'audio/wav': '.wav',
  'audio/webm': '.weba',
  'video/webm': '.webm',
  'image/webp': '.webp',
  'text/xml; charset=utf-8': '.xbl .xml .xsl',
  'image/x-xbitmap': '.xbm',
  'application/xhtml+xml': '.xht .xhtml',
  'application/vnd.ms-excel': '.xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
  'application/zip': '.zip',
}

// extensionTypes holds the type of each extension as it was added, and
// lowerExtensionTypes that of each in lower case.
const extensionTypes = new Map<string, string>()
const lowerExtensionTypes = new Map<string, string>()

// typeExtensions holds the extensions of each media type without parameters.
const typeExtensions = new Map<string, Set<string>>()

for (const [type, extensions] of Object.entries(builtinTypes)) {
  for (const ext of extensions.split(' ')) {
    addExtension(ext, type, type.split(';')[0])
  }
}

function addExtension(ext: string, type: string, justType: string): void {
  const lower = ext.toLowerCase()
  extensionTypes.set(ext, type)
  lowerExtensionTypes.set(lower, type)
  const extensions = typeExtensions.get(justType) ?? new Set()
  typeExtensions.set(justType, extensions.add(lower))
}

const token = /^[!#$%&'*+\-.^_`{|}~0-9A-Za-z]+/

function isToken(s: string): boolean {
  return token.exec(s)?.[0] === s
}

// lowerASCII returns s with its ASCII letters in lower case.
function lowerASCII(s: string): string {
  return s.replace(/[A-Z]+/g, (letters) => letters.toLowerCase())
}

// hex returns the two upper case digits of the character c.
function hex(c: string): string {
  return c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')
}

// FormatMediaType returns a media type with its parameters, sorted by name, or
// an empty string if any part of it is not valid.
export function FormatMediaType(
  t: string,
  param: Map<string, string> | null,
): string {
  const [major, ...rest] = t.split('/')
  const sub = rest.join('/')
  if (!isToken(major) || (rest.length > 0 && !isToken(sub))) {
    return ''
  }
  let out = lowerASCII(t)
  const names = [...(param?.keys() ?? [])].sort()
  for (const name of names) {
    if (!isToken(name)) {
      return ''
    }
    out += '; ' + lowerASCII(name)
    const value = param!.get(name)!
    if (needsEncoding(value)) {
      const encoded = value.replace(
        /[^!#$&+\-.^_`{|}~0-9A-Za-z]/g,
        (c) => '%' + hex(c),
      )
      out += `*=utf-8''${encoded}`
    } else if (isToken(value)) {
      out += '=' + value
    } else {
      out += `="${value.replace(/["\\]/g, '\\$&')}"`
    }
  }
  return out
}

// checkMediaType returns the error of a media type in lower case.
function checkMediaType(s: string): $.GoError {
  const type = token.exec(s)?.[0] ?? ''
  if (type === '') {
    return errors.New('mime: no media type')
  }
  if (type === s) {
    return null
  }
  if (s[type.length] !== '/') {
    return errors.New('mime: expected slash after first token')
  }
  const rest = s.slice(type.length + 1)
  const sub = token.exec(rest)?.[0] ?? ''
  if (sub === '') {
    return errors.New('mime: expected token after slash')
  }
  return sub === rest ? null : (
      errors.New('mime: unexpected content after media subtype')
    )
}

// mediaParam matches a parameter up to its value: its name is in group 1.
const mediaParam =
  /^[\s\x85]*;[\s\x85]*([!#$%&'*+\-.^_`{|}~0-9A-Za-z]+)[\s\x85]*=[\s\x85]*/

// ParseMediaType parses a media type and its parameters, per RFC 1521 and with
// the continuations and encodings of RFC 2231.
export function ParseMediaType(
  v: string,
): [string, Map<string, string> | null, $.GoError] {
  const end = v.indexOf(';')
  const base = end < 0 ? v : v.slice(0, end)
  const mediaType = $.goString($.jsString(base).toLowerCase().trim())
  const err = checkMediaType(mediaType)
  if (err !== null) {
    return ['', null, err]
  }

  // A name with a star is a piece of the parameter named before the star.
  const params = new Map<string, string>()
  const pieces = new Map<string, Map<string, string>>()
  let rest = v.slice(base.length)
  while (/[^\s\x85]/.test(rest)) {
    const match = mediaParam.exec(rest)
    const value = match && consumeValue(rest.slice(match[0].length))
    if (match === null || value === null) {
      // A semicolon at the end is ignored.
      if (/^[\s\x85]*;[\s\x85]*$/.test(rest)) {
        break
      }
      return [mediaType, null, ErrInvalidMediaParameter]
    }
    const name = lowerASCII(match[1])
    const star = name.indexOf('*')
    let target = params
    if (star >= 0) {
      const base = name.slice(0, star)
      target = pieces.get(base) ?? new Map<string, string>()
      pieces.set(base, target)
    }
    if (target.has(name) && target.get(name) !== value.text) {
      return ['', null, errDuplicateParamName]
    }
    target.set(name, value.text)
    rest = rest.slice(match[0].length + value.length)
  }

  for (const [name, parts] of pieces) {
    const text = joinPieces(name, parts)
    if (text !== null) {
      params.set(name, text)
    }
  }
  return [mediaType, params, null]
}

// joinPieces returns the value of the parameter called name, which its parts
// give, or null if they give none.
function joinPieces(name: string, parts: Map<string, string>): string | null {
  const single = parts.get(name + '*')
  if (single !== undefined) {
    return decodeExtended(single)
  }
  let text: string | null = null
  for (let n = 0; ; n++) {
    const plain = parts.get(`${name}*${n}`)
    const encoded = parts.get(`${name}*${n}*`)
    if (plain !== undefined) {
      text = (text ?? '') + plain
    } else if (encoded !== undefined) {
      const decoded = n === 0 ? decodeExtended(encoded) : percentDecode(encoded)
      text = (text ?? '') + (decoded ?? '')
    } else {
      return text
    }
  }
}

// consumeValue returns the token or quoted string that v starts with, and its
// length in v, or null if it has none.
function consumeValue(v: string): { text: string; length: number } | null {
  if (v[0] !== '"') {
    const text = token.exec(v)?.[0]
    return text === undefined ? null : { text, length: text.length }
  }
  let text = ''
  for (let i = 1; i < v.length; i++) {
    const c = v[i]
    if (c === '"') {
      return { text, length: i + 1 }
    }
    if (c === '\r' || c === '\n') {
      return null
    }
    // A backslash that escapes no special character is one of a Windows path.
    if (c === '\\' && i + 1 < v.length && isSpecial(v[i + 1])) {
      i++
    }
    text += v[i]
  }
  return null
}

function isSpecial(c: string): boolean {
  return '()<>@,;:\\"/[]?='.includes(c)
}

// decodeExtended decodes a value with its charset and language, or returns null
// if it is not valid.
function decodeExtended(value: string): string | null {
  const [, charset, text] = /^([^']*)'[^']*'([^]*)$/.exec(value) ?? []
  if (charset === undefined || !/^(?:us-ascii|utf-8)$/i.test(charset)) {
    return null
  }
  return percentDecode(text)
}

function percentDecode(s: string): string | null {
  if (/%(?![0-9A-Fa-f]{2})/.test(s)) {
    return null
  }
  return s.replace(/%(..)/g, (_, digits: string) =>
    String.fromCharCode(parseInt(digits, 16)),
  )
}

// AddExtensionType sets the media type of an extension, which starts with a
// dot. A text type without a charset is in UTF-8.
export function AddExtensionType(ext: string, typ: string): $.GoError {
  if (!ext.startsWith('.')) {
    return errors.New(`mime: extension ${Quote(ext)} missing leading dot`)
  }
  const [justType, params, err] = ParseMediaType(typ)
  if (err !== null) {
    return err
  }
  if (typ.startsWith('text/') && !params!.get('charset')) {
    params!.set('charset', 'utf-8')
    typ = FormatMediaType(justType, params)
  }
  addExtension(ext, typ, justType)
  return null
}

// ExtensionsByType returns the extensions of a media type, sorted.
export function ExtensionsByType(typ: string): [$.Slice<string>, $.GoError] {
  const [justType, , err] = ParseMediaType(typ)
  if (err !== null) {
    return [null, err]
  }
  const extensions = typeExtensions.get(justType)
  if (extensions === undefined) {
    return [null, null]
  }
  return [$.arrayToSlice([...extensions].sort()), null]
}

// TypeByExtension returns the media type of an extension, which it looks up as
// it is and then without case.
export function TypeByExtension(ext: string): string {
  return (
    extensionTypes.get(ext) ?? lowerExtensionTypes.get(ext.toLowerCase()) ?? ''
  )
}

type CharsetReader = (
  charset: string,
  input: io.Reader | null,
) => io.Awaitable<[io.Reader | null, $.GoError]>

type Text = [string, $.GoError]

// WordDecoder decodes the encoded words of RFC 2047. Its methods suspend if
// its CharsetReader does.
export class WordDecoder {
  public CharsetReader: CharsetReader | null

  constructor(init?: Partial<{ CharsetReader: CharsetReader | null }>) {
    this.CharsetReader = init?.CharsetReader ?? null
  }

  public clone(): WordDecoder {
    return new WordDecoder(this)
  }

  // Decode decodes one encoded word.
  public Decode(word: string): io.Awaitable<Text> {
    const parts = word.slice(2, -2).split('?')
    if (
      word.length < 8 ||
      !word.startsWith('=?') ||
      !word.endsWith('?=') ||
      parts.length !== 3 ||
      parts[0] === '' ||
      parts[1].length !== 1
    ) {
      return ['', errInvalidWord]
    }
    const [content, err] = decodeText(parts[1], parts[2])
    return err !== null ? ['', err] : this.convert(parts[0], content)
  }

  // DecodeHeader decodes the encoded words of a header, leaving out the space
  // between two of them.
  public DecodeHeader(header: string): io.Awaitable<Text> {
    return this.decodeWords(header, '', false)
  }

  // decodeWords decodes the rest of a header after out, which ends in a
  // decoded word if betweenWords is set.
  private decodeWords(
    header: string,
    out: string,
    betweenWords: boolean,
  ): io.Awaitable<Text> {
    for (;;) {
      const match = /=\?([^?]*)\?([^])\?([^]*?)\?=/.exec(header)
      // Go gives up at the first word that is cut short.
      if (match === null || match.index !== header.indexOf('=?')) {
        return [out + header, null]
      }
      const [word, charset, encoding, text] = match
      const before = header.slice(0, match.index)
      const end = match.index + word.length
      const [content, err] = decodeText(encoding, text)
      if (err !== null) {
        betweenWords = false
        out += header.slice(0, end)
        header = header.slice(end)
        continue
      }
      if (!betweenWords || /[^ \t\n\r]/.test(before)) {
        out += before
      }
      header = header.slice(end)
      const converted = this.convert(charset, content)
      if (io.isAsync(converted)) {
        return converted.then(
          ([text, err]): io.Awaitable<Text> =>
            err !== null ?
              ['', err]
            : this.decodeWords(header, out + text, true),
        )
      }
      if (converted[1] !== null) {
        return converted
      }
      out += converted[0]
      betweenWords = true
    }
  }

  // convert returns the UTF-8 of content, which is in charset.
  private convert(charset: string, content: string): io.Awaitable<Text> {
    const lower = charset.toLowerCase()
    switch (lower) {
      case 'utf-8':
        return [content, null]
      case 'iso-8859-1':
        return [$.goString(content), null]
      case 'us-ascii':
        return [content.replace(/[\x80-\xff]/g, '\xef\xbf\xbd'), null]
    }
    if (this.CharsetReader === null) {
      return ['', errors.New(`mime: unhandled charset ${Quote(charset)}`)]
    }
    return io.mapResult(
      this.CharsetReader(lower, new textReader(content)),
      ([reader, err]): io.Awaitable<Text> =>
        err !== null ?
          ['', err]
        : io.mapResult(
            io.ReadAll(reader!),
            ([data, err]): Text =>
              err !== null ? ['', err] : [$.bytesToString(data), null],
          ),
    )
  }
}

// textReader reads the bytes of a word, for a CharsetReader.
class textReader {
  constructor(private text: string) {}

  Read(p: $.Bytes): [number, $.GoError] {
    if (this.text === '') {
      return [0, io.EOF]
    }
    const n = $.copy(p, this.text)
    this.text = this.text.slice(n)
    return [n, null]
  }
}

// decodeText decodes the text of an encoded word.
function decodeText(encoding: string, text: string): [string, $.GoError] {
  switch (encoding) {
    case 'B':
    case 'b': {
      const [data, err] = $.pointerValue(base64.StdEncoding).DecodeString(text)
      return [$.bytesToString(data), err]
    }
    case 'Q':
    case 'q':
      return decodeQ(text)
  }
  return ['', errInvalidWord]
}

function decodeQ(text: string): [string, $.GoError] {
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '_') {
      out += ' '
    } else if (c === '=') {
      const digits = text.slice(i + 1, i + 3)
      if (digits.length < 2) {
        return ['', errInvalidWord]
      }
      const invalid = /[^0-9A-Fa-f]/.exec(digits)
      if (invalid !== null) {
        const byte = hex(invalid[0]).toLowerCase()
        return ['', errors.New('mime: invalid hex byte 0x' + byte)]
      }
      out += String.fromCharCode(parseInt(digits, 16))
      i += 2
    } else if (/[ -~\n\r\t]/.test(c)) {
      out += c
    } else {
      return ['', errInvalidWord]
    }
  }
  return [out, null]
}

// WordEncoder_Encode returns the encoded words for s, or s itself if it needs
// no encoding.
export function WordEncoder_Encode(
  e: WordEncoder,
  charset: string,
  s: string,
): string {
  if (!needsEncoding(s)) {
    return s
  }
  const isB = e === BEncoding
  const encode = isB ? encodeB : encodeQ
  const words =
    /^utf-8$/i.test(charset) ? splitWords(s, isB).map(encode) : [encode(s)]
  const open = `=?${charset}?${String.fromCharCode(e)}?`
  return words.map((word) => `${open}${word}?=`).join(' ')
}

function needsEncoding(s: string): boolean {
  return /[^ -~\t]/.test(s)
}

function encodeB(s: string): string {
  return $.pointerValue(base64.StdEncoding).EncodeToString($.stringToBytes(s))
}

function encodeQ(s: string): string {
  return s.replace(/[^!-<>@-^`-~]/g, (c) => (c === ' ' ? '_' : '=' + hex(c)))
}

// maxContentLen is how much encoded text a word of 75 characters, the most
// that RFC 2047 allows, has room for, and maxBase64Len how many bytes that is.
const maxContentLen = 63
const maxBase64Len = 45

// splitWords splits s at characters into the texts of words that are not too
// long once they are encoded.
function splitWords(s: string, isB: boolean): string[] {
  const max = isB ? maxBase64Len : maxContentLen
  const words = ['']
  let length = 0
  for (const rune of characters(s)) {
    const size =
      isB ? rune.length
      : /^[ -<>@-^`-~]$/.test(rune) ? 1
      : 3 * rune.length
    if (length + size > max) {
      words.push('')
      length = 0
    }
    words[words.length - 1] += rune
    length += size
  }
  return words
}

// characters returns the bytes of each character of s, with each byte that is
// not valid UTF-8 on its own.
function characters(s: string): string[] {
  const out: string[] = []
  for (let i = 0; i < s.length; ) {
    const [, size] = DecodeRuneInString(s.slice(i, i + 4))
    out.push(s.slice(i, i + size))
    i += size
  }
  return out
}

export * from './stubs.gs.js'
