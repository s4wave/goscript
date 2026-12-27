// Package base64 implements base64 encoding as specified by RFC 4648, like the
// Go package encoding/base64. Compiled from Go, it assembled each group of
// digits in 64-bit integers, which are BigInt values.

import * as $ from '@goscript/builtin/index.js'
import * as io from '@goscript/io/index.js'
import * as slices from '@goscript/slices/index.js'

export const StdPadding = 61
export const NoPadding = -1

// invalid is the value of a character that is no digit in a decode map.
const invalid = 0xff

const newline = 10
const carriageReturn = 13

// CorruptInputError is the offset of the first invalid byte of an input.
export type CorruptInputError = bigint

export function CorruptInputError_Error(e: CorruptInputError): string {
  return 'illegal base64 data at input byte ' + e.toString()
}

function corruptInput(offset: number): $.GoError {
  return $.namedValueInterfaceValue<$.GoError>(
    BigInt(offset),
    'base64.CorruptInputError',
    { Error: CorruptInputError_Error },
    {
      kind: $.TypeKind.Basic,
      name: 'int64',
      typeName: 'base64.CorruptInputError',
    },
  )
}

// An Encoding is a radix 64 encoding or decoding scheme, defined by a
// 64-character alphabet.
export class Encoding {
  public encode = new Uint8Array(64)
  public decodeMap = new Uint8Array(256)
  public padChar = 0
  public strict = false

  public clone(): Encoding {
    const cloned = new Encoding()
    cloned.encode = this.encode.slice()
    cloned.decodeMap = this.decodeMap.slice()
    cloned.padChar = this.padChar
    cloned.strict = this.strict
    return $.markAsStructValue(cloned)
  }

  // WithPadding returns an encoding like this one with the given padding
  // character, or NoPadding. The character must not be a newline, a digit of
  // the encoding or greater than 0xff.
  public WithPadding(padding: number): Encoding {
    if (
      padding < NoPadding ||
      padding === carriageReturn ||
      padding === newline ||
      padding > 0xff
    ) {
      $.panic('invalid padding')
    }
    if (padding !== NoPadding && this.decodeMap[padding] !== invalid) {
      $.panic('padding contained in alphabet')
    }
    const enc = this.clone()
    enc.padChar = padding
    return enc
  }

  // Strict returns an encoding like this one that requires the unused bits of
  // the last digit to be zero.
  public Strict(): Encoding {
    const enc = this.clone()
    enc.strict = true
    return enc
  }

  // EncodedLen returns the length of the encoding of n bytes.
  public EncodedLen(n: number): number {
    if (this.padChar === NoPadding) {
      return Math.trunc(n / 3) * 4 + Math.trunc(((n % 3) * 8 + 5) / 6)
    }
    return Math.trunc((n + 2) / 3) * 4
  }

  // DecodedLen returns the greatest length of the data that n digits encode.
  public DecodedLen(n: number): number {
    return decodedLen(n, this.padChar)
  }

  // Encode writes the encoding of src to dst, padded to a multiple of 4 bytes.
  // It panics if dst is shorter than that.
  public Encode(dst: $.Slice<number>, src: $.Slice<number>): void {
    const bytes = $.readBytes(src)
    const { backing, offset, length } = $.sliceRange(dst)
    const out = backing as number[]
    const encode = this.encode
    if (length < this.EncodedLen(bytes.length)) {
      // Go panics at the first group that does not fit, of which it stores a
      // last one of fewer than three bytes digit by digit.
      const fit = Math.trunc(length / 4)
      const whole = bytes.length - fit * 3 >= 3
      $.sliceSlot($.goSlice(dst, fit * 4), whole ? 3 : length % 4)
    }

    // Encode groups of three bytes.
    const whole = bytes.length - (bytes.length % 3)
    let at = offset
    let i = 0
    for (; i < whole; i += 3) {
      const v = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2]
      out[at] = encode[v >> 18]
      out[at + 1] = encode[(v >> 12) & 63]
      out[at + 2] = encode[(v >> 6) & 63]
      out[at + 3] = encode[v & 63]
      at += 4
    }

    // Encode the one or two bytes left, and pad them.
    const left = bytes.length - whole
    if (left === 0) return
    const v = (bytes[i] << 16) | (left === 2 ? bytes[i + 1] << 8 : 0)
    out[at++] = encode[v >> 18]
    out[at++] = encode[(v >> 12) & 63]
    if (left === 2) out[at++] = encode[(v >> 6) & 63]
    if (this.padChar === NoPadding) return
    out[at++] = this.padChar
    if (left === 1) out[at] = this.padChar
  }

  // AppendEncode appends the encoding of src to dst.
  public AppendEncode(
    dst: $.Slice<number>,
    src: $.Slice<number>,
  ): $.Slice<number> {
    const length = $.len(dst)
    const n = this.EncodedLen($.len(src))
    dst = slices.Grow(dst, n)
    this.Encode($.goSlice(dst, length, length + n), src)
    return $.goSlice(dst, undefined, length + n)
  }

  // EncodeToString returns the encoding of src.
  public EncodeToString(src: $.Slice<number>): string {
    const out = new Uint8Array(this.EncodedLen($.len(src)))
    this.Encode(out, src)
    return $.bytesToString(out)
  }

  // Decode writes the data that src encodes to dst and returns its length.
  // Newlines are ignored. At the first invalid byte of src it returns the
  // length of the data before it and a CorruptInputError.
  public Decode(
    dst: $.Slice<number>,
    src: $.Slice<number>,
  ): [number, $.GoError] {
    const bytes = $.readBytes(src)
    return this.decodeBytes(dst, bytes, bytes.length)
  }

  // decodeBytes is Decode for the first count elements of bytes.
  private decodeBytes(
    dst: $.Slice<number>,
    bytes: Uint8Array,
    count: number,
  ): [number, $.GoError] {
    const { backing, offset, length } = $.sliceRange(dst)
    const out = backing as number[]
    const map = this.decodeMap
    let si = 0
    let n = 0
    while (si < count) {
      // Decode one or two groups of four digits while there is a byte or two
      // more room than they need, which Go sets to zero.
      const room = Math.min(count - si, length - n)
      if (room >= 4) {
        const first = fourDigits(map, bytes, si)
        const second = room >= 8 ? fourDigits(map, bytes, si + 4) : 0
        if (first >= 0 && second >= 0) {
          const at = offset + n
          out[at] = first >> 16
          out[at + 1] = (first >> 8) & 255
          out[at + 2] = first & 255
          out[at + 3] = second >> 16
          n += 3
          si += 4
          if (room < 8) continue
          out[at + 4] = (second >> 8) & 255
          out[at + 5] = second & 255
          out[at + 6] = 0
          out[at + 7] = 0
          n += 3
          si += 4
          continue
        }
      }

      // Decode the last group, or one with newlines, padding or an error.
      const err = this.decodeGroup(bytes, count, si, group)
      for (let i = group.last; i >= group.first; i--) {
        if (n + i >= length) $.sliceSlot($.goSlice(dst, n), i)
        out[offset + n + i] = group.bytes[i]
      }
      n += group.length
      si = group.end
      if (err !== null) return [n, err]
    }
    return [n, null]
  }

  // decodeGroup decodes up to four digits from index si of the first length
  // bytes of src on. It sets the
  // fields of to and returns an error if the group or the byte after it is
  // invalid.
  private decodeGroup(
    src: Uint8Array,
    length: number,
    si: number,
    to: Group,
  ): $.GoError {
    to.first = 0
    to.last = -1
    to.length = 0
    const values = [0, 0, 0, 0]
    let count = 0
    let err: $.GoError = null
    for (; count < 4; ) {
      if (si === length) {
        // The input ends within the group, which is fine without padding if
        // the digits hold a byte.
        to.end = si
        if (count === 0) return null
        if (count === 1 || this.padChar !== NoPadding) {
          return corruptInput(si - count)
        }
        break
      }

      const c = src[si++]
      const value = this.decodeMap[c]
      if (value !== invalid) {
        values[count++] = value
        continue
      }
      if (c === newline || c === carriageReturn) continue

      // Only padding is left, of which two characters follow two digits.
      to.end = si
      if (c !== this.padChar || count < 2) return corruptInput(si - 1)
      if (count === 2) {
        si = skipNewlines(src, length, si)
        to.end = si
        if (si === length) return corruptInput(si)
        if (src[si] !== this.padChar) return corruptInput(si - 1)
        si++
      }

      // Nothing but newlines may follow the padding.
      si = skipNewlines(src, length, si)
      if (si < length) err = corruptInput(si)
      break
    }
    to.end = si

    // The bits past the last whole byte must be zero in a strict encoding.
    const v =
      (values[0] << 18) | (values[1] << 12) | (values[2] << 6) | values[3]
    to.bytes[0] = v >> 16
    to.bytes[1] = (v >> 8) & 255
    to.bytes[2] = v & 255
    to.last = count - 2
    if (this.strict && count < 4 && to.bytes[count - 1] !== 0) {
      // Go writes the bytes backwards and finds the error before the first.
      if (count === 3) to.first = 1
      return corruptInput(si - (count === 3 ? 1 : 2))
    }
    to.length = count - 1
    return err
  }

  // DecodeString returns the data that s encodes, up to the first error.
  public DecodeString(s: string): [$.Slice<number>, $.GoError] {
    const out = new Uint8Array(this.DecodedLen(s.length))
    let bytes = scratch
    if (s.length <= scratch.length) {
      for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i)
    } else {
      bytes = $.stringToBytes(s)
    }
    const [n, err] = this.decodeBytes(out, bytes, s.length)
    return [$.goSlice(out, undefined, n), err]
  }

  // AppendDecode appends the data that src encodes to dst, up to the first
  // error.
  public AppendDecode(
    dst: $.Slice<number>,
    src: $.Slice<number>,
  ): [$.Slice<number>, $.GoError] {
    // The length without padding tells how much room the data takes.
    const bytes = $.readBytes(src)
    let digits = bytes.length
    while (digits > 0 && bytes[digits - 1] === this.padChar) digits--
    const size = decodedLen(digits, NoPadding)

    const length = $.len(dst)
    dst = slices.Grow(dst, size)
    const [n, err] = this.Decode($.goSlice(dst, length, length + size), src)
    return [$.goSlice(dst, undefined, length + n), err]
  }

  static __typeInfo = $.registerStructType(
    'base64.Encoding',
    () => new Encoding(),
    encodingMethods(),
    Encoding,
    encodingFields(),
  )
}

// Group is the result of decoding a group of digits: the bytes in it, the first
// and last one that Go writes even if it returns an error, how many are valid,
// and the index after the group in the input.
interface Group {
  bytes: number[]
  first: number
  last: number
  length: number
  end: number
}

// group is the result of the last call of decodeGroup.
const group: Group = { bytes: [0, 0, 0], first: 0, last: 0, length: 0, end: 0 }

// fourDigits returns the 24 bits of the four digits from index i of src on, or
// a negative number if one of them is invalid, as all its bits are set then.
function fourDigits(map: Uint8Array, src: Uint8Array, i: number): number {
  const a = map[src[i]]
  const b = map[src[i + 1]]
  const c = map[src[i + 2]]
  const d = map[src[i + 3]]
  if ((a | b | c | d) === invalid) return -1
  return (a << 18) | (b << 12) | (c << 6) | d
}

// scratch holds the bytes of a short string while DecodeString decodes it, as
// making a typed array for them takes longer than decoding them.
const scratch: Uint8Array = new Uint8Array(256)

function skipNewlines(src: Uint8Array, length: number, i: number): number {
  while (i < length && (src[i] === newline || src[i] === carriageReturn)) i++
  return i
}

function decodedLen(n: number, padChar: number): number {
  const whole = Math.trunc(n / 4) * 3
  // Data without padding may end with 2 or 3 digits.
  return padChar === NoPadding ? whole + Math.trunc(((n % 4) * 6) / 8) : whole
}

// NewEncoding returns a padded encoding with the given alphabet, which must
// hold 64 different bytes and no newline.
export function NewEncoding(encoder: string): Encoding {
  if (encoder.length !== 64) {
    $.panic('encoding alphabet is not 64-bytes long')
  }
  const enc = new Encoding()
  enc.padChar = StdPadding
  enc.decodeMap.fill(invalid)
  for (let i = 0; i < 64; i++) {
    const c = encoder.charCodeAt(i)
    if (c === newline || c === carriageReturn) {
      $.panic('encoding alphabet contains newline character')
    }
    if (enc.decodeMap[c] !== invalid) {
      $.panic('encoding alphabet includes duplicate symbols')
    }
    enc.encode[i] = c
    enc.decodeMap[c] = i
  }
  return enc
}

const alphanumeric =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

type EncodingPointer = Encoding | $.VarRef<Encoding> | null

// StdEncoding is the standard base64 encoding, as defined in RFC 4648.
export let StdEncoding: EncodingPointer = NewEncoding(alphanumeric + '+/')

// URLEncoding is the alternate base64 encoding of RFC 4648 for URLs and file
// names.
export let URLEncoding: EncodingPointer = NewEncoding(alphanumeric + '-_')

// RawStdEncoding is StdEncoding without padding.
export let RawStdEncoding: EncodingPointer =
  $.pointerValue<Encoding>(StdEncoding).WithPadding(NoPadding)

// RawURLEncoding is URLEncoding without padding.
export let RawURLEncoding: EncodingPointer =
  $.pointerValue<Encoding>(URLEncoding).WithPadding(NoPadding)

export function __goscript_set_StdEncoding(value: EncodingPointer): void {
  StdEncoding = value
}

export function __goscript_set_URLEncoding(value: EncodingPointer): void {
  URLEncoding = value
}

export function __goscript_set_RawStdEncoding(value: EncodingPointer): void {
  RawStdEncoding = value
}

export function __goscript_set_RawURLEncoding(value: EncodingPointer): void {
  RawURLEncoding = value
}

// encoder writes the encoding of what is written to it to w.
class encoder {
  private err: $.GoError = null

  // buf holds up to two bytes that wait for the rest of their group.
  private buf = new Uint8Array(3)
  private nbuf = 0
  private out = new Uint8Array(1024)

  constructor(
    private enc: EncodingPointer = null,
    private w: io.Writer | null = null,
  ) {}

  public async Write(p: $.Slice<number>): Promise<[number, $.GoError]> {
    if (this.err !== null) return [0, this.err]
    const bytes = $.readBytes(p)
    let n = 0

    // Fill the group that the last call began.
    if (this.nbuf > 0) {
      while (n < bytes.length && this.nbuf < 3) {
        this.buf[this.nbuf++] = bytes[n++]
      }
      if (this.nbuf < 3) return [n, null]
      if ((await this.flush(this.buf)) !== null) return [n, this.err]
      this.nbuf = 0
    }

    // Encode as many whole groups at a time as fit in out.
    while (bytes.length - n >= 3) {
      const left = bytes.length - n
      const size = Math.min((this.out.length / 4) * 3, left - (left % 3))
      if ((await this.flush(bytes.subarray(n, n + size))) !== null) {
        return [n, this.err]
      }
      n += size
    }

    // Keep the bytes left for the next call.
    this.nbuf = bytes.length - n
    this.buf.set(bytes.subarray(n))
    return [bytes.length, null]
  }

  // Close writes the last group, padded if the encoding has padding.
  public async Close(): Promise<$.GoError> {
    if (this.err === null && this.nbuf > 0) {
      await this.flush(this.buf.subarray(0, this.nbuf))
      this.nbuf = 0
    }
    return this.err
  }

  // flush writes the encoding of bytes to w, and keeps and returns its error.
  private async flush(bytes: Uint8Array): Promise<$.GoError> {
    const enc = $.pointerValue<Encoding>(this.enc)
    enc.Encode(this.out, bytes)
    const encoded = $.goSlice(this.out, 0, enc.EncodedLen(bytes.length))
    this.err = (await $.pointerValue<io.Writer>(this.w).Write(encoded))[1]
    return this.err
  }

  static __typeInfo = $.registerStructType(
    'base64.encoder',
    () => new encoder(),
    [ioSignature('Write'), $.methodSignature('Close', [], ['error'])],
    encoder,
  )
}

// decoder reads the data that the digits it reads from r encode.
class decoder {
  private err: $.GoError = null
  private readErr: $.GoError = null
  private buf = new Uint8Array(1024)
  private nbuf = 0

  // outbuf[outStart:outEnd] is decoded and not yet read.
  private outbuf = new Uint8Array(768)
  private outStart = 0
  private outEnd = 0

  constructor(
    private enc: EncodingPointer = null,
    private r: io.Reader | null = null,
  ) {}

  public async Read(p: $.Slice<number>): Promise<[number, $.GoError]> {
    // Use what the last call left.
    if (this.outEnd > this.outStart) return [this.takeOut(p), null]
    if (this.err !== null) return [0, this.err]

    // Read at least a group, and no more than p has room for otherwise.
    const enc = $.pointerValue<Encoding>(this.enc)
    const length = $.len(p)
    const wanted = Math.min(
      Math.max(Math.trunc(length / 3) * 4, 4),
      this.buf.length,
    )
    while (this.nbuf < 4 && this.readErr === null) {
      const [n, err] = await this.readDigits(
        $.goSlice(this.buf, this.nbuf, wanted),
      )
      this.nbuf += n
      this.readErr = err
    }

    if (this.nbuf < 4) {
      // The input ended. Without padding, a group may be short.
      if (enc.padChar === NoPadding && this.nbuf > 0) {
        this.decodeOut(enc, this.nbuf)
        this.nbuf = 0
        const n = this.takeOut(p)
        if (n > 0 || (length === 0 && this.outEnd > this.outStart)) {
          return [n, null]
        }
        if (this.err !== null) return [0, this.err]
      }
      this.err = this.readErr
      if (this.err === io.EOF && this.nbuf > 0) this.err = io.ErrUnexpectedEOF
      return [0, this.err]
    }

    // Decode the whole groups into p, or through outbuf if p is too short.
    const groups = Math.trunc(this.nbuf / 4)
    let n: number
    if (groups * 3 > length) {
      this.decodeOut(enc, groups * 4)
      n = this.takeOut(p)
    } else {
      ;[n, this.err] = enc.Decode(p, this.buf.subarray(0, groups * 4))
    }
    this.buf.copyWithin(0, groups * 4, this.nbuf)
    this.nbuf -= groups * 4
    return [n, this.err]
  }

  // decodeOut decodes the first n digits into outbuf.
  private decodeOut(enc: Encoding, n: number): void {
    ;[this.outEnd, this.err] = enc.Decode(this.outbuf, this.buf.subarray(0, n))
    this.outStart = 0
  }

  // takeOut moves bytes from outbuf to p and returns their number.
  private takeOut(p: $.Slice<number>): number {
    const n = $.copy(p, this.outbuf.subarray(this.outStart, this.outEnd))
    this.outStart += n
    return n
  }

  // readDigits reads from r without the newlines, and reads again if there was
  // nothing else.
  private async readDigits(p: $.Slice<number>): Promise<[number, $.GoError]> {
    const r = $.pointerValue<io.Reader>(this.r)
    const bytes = $.readBytes(p)
    while (true) {
      const [n, err] = await r.Read(p)
      let kept = 0
      for (let i = 0; i < n; i++) {
        const c = bytes[i]
        if (c !== newline && c !== carriageReturn) bytes[kept++] = c
      }
      if (kept > 0 || n <= 0) return [kept || n, err]
    }
  }

  static __typeInfo = $.registerStructType(
    'base64.decoder',
    () => new decoder(),
    [ioSignature('Read')],
    decoder,
  )
}

// NewEncoder returns a stream encoder that writes to w. The caller must close
// it to write a last group of fewer than three bytes.
export function NewEncoder(
  enc: EncodingPointer,
  w: io.Writer | null,
): io.WriteCloser | null {
  return $.interfaceValue<io.WriteCloser | null>(
    new encoder(enc, w),
    '*base64.encoder',
    $.pointerType('base64.encoder'),
  )
}

// NewDecoder returns a stream decoder that reads from r.
export function NewDecoder(
  enc: EncodingPointer,
  r: io.Reader | null,
): io.Reader | null {
  return $.interfaceValue<io.Reader | null>(
    new decoder(enc, r),
    '*base64.decoder',
    $.pointerType('base64.decoder'),
  )
}

function byteSlice(): $.TypeInfo {
  return { kind: $.TypeKind.Slice, elemType: $.basicType('uint8') }
}

// encodingFields describes the fields of Encoding.
function encodingFields(): $.StructFieldInfo[] {
  const bytes = (length: number): $.TypeInfo => ({
    kind: $.TypeKind.Array,
    elemType: $.basicType('uint8'),
    length,
  })
  const fields: [string, $.TypeInfo, number][] = [
    ['encode', bytes(64), 0],
    ['decodeMap', bytes(256), 64],
    ['padChar', $.basicType('int32'), 320],
    ['strict', $.basicType('bool'), 324],
  ]
  return fields.map(([name, type, offset], i) => ({
    name,
    key: name,
    type,
    pkgPath: 'encoding/base64',
    index: [i],
    offset,
    exported: false,
  }))
}

// encodingMethods describes the exported methods of Encoding.
function encodingMethods(): $.MethodSignature[] {
  const bytes = byteSlice()
  const int = $.basicType('int')
  const string = $.basicType('string')
  const encoding = $.pointerType('base64.Encoding')
  return [
    $.methodSignature('AppendDecode', [bytes, bytes], [bytes, 'error'], true),
    $.methodSignature('AppendEncode', [bytes, bytes], [bytes], true),
    $.methodSignature('Decode', [bytes, bytes], [int, 'error'], true),
    $.methodSignature('DecodeString', [string], [bytes, 'error'], true),
    $.methodSignature('DecodedLen', [int], [int], true),
    $.methodSignature('Encode', [bytes, bytes], [], true),
    $.methodSignature('EncodeToString', [bytes], [string], true),
    $.methodSignature('EncodedLen', [int], [int], true),
    $.methodSignature('Strict', [], [encoding]),
    $.methodSignature('WithPadding', [$.basicType('int32')], [encoding]),
  ]
}

// ioSignature describes the Read or Write method of a stream.
function ioSignature(name: string): $.MethodSignature {
  return $.methodSignature(
    name,
    [['p', byteSlice()]],
    [$.basicType('int'), 'error'],
  )
}
