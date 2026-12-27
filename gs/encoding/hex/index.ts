// Package hex implements hexadecimal encoding and decoding, like the Go
// package encoding/hex. Compiled from Go, each digit was looked up in a table
// that was made again for every byte.

import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import * as slices from '@goscript/slices/index.js'

// digits holds the character codes of the hexadecimal digits.
const digits = $.stringToBytes('0123456789abcdef')

// pairs holds the two digits of each byte.
const pairs = Array.from({ length: 256 }, (_, i) =>
  i.toString(16).padStart(2, '0'),
)

// values maps a character code to the value of the digit, or to notDigit.
const notDigit = 0xff
const values = new Uint8Array(256).fill(notDigit)
for (let i = 0; i < 16; i++) {
  values[digits[i]] = i
  values[pairs[i].toUpperCase().charCodeAt(1)] = i
}

export let ErrLength: $.GoError = errors.New(
  'encoding/hex: odd length hex string',
)

export function __goscript_set_ErrLength(value: $.GoError): void {
  ErrLength = value
}

// InvalidByteError values describe errors resulting from an invalid byte in a
// hex string.
export type InvalidByteError = number

export function InvalidByteError_Error(e: InvalidByteError): string {
  // The byte is formatted as by %#U, which quotes a printable character.
  const code = 'U+' + e.toString(16).toUpperCase().padStart(4, '0')
  const printable = (e >= 0x20 && e <= 0x7e) || (e > 0xa0 && e !== 0xad)
  const quoted = printable ? " '" + $.runeToString(e) + "'" : ''
  return 'encoding/hex: invalid byte: ' + code + quoted
}

function invalidByte(b: number): $.GoError {
  return $.namedValueInterfaceValue<$.GoError>(
    b,
    'hex.InvalidByteError',
    { Error: InvalidByteError_Error },
    {
      kind: $.TypeKind.Basic,
      name: 'uint8',
      typeName: 'hex.InvalidByteError',
    },
  )
}

// EncodedLen returns the length of an encoding of n source bytes.
export function EncodedLen(n: number): number {
  return n * 2
}

// DecodedLen returns the length of a decoding of x source bytes.
export function DecodedLen(x: number): number {
  return Math.trunc(x / 2)
}

// Encode writes the digits of src to dst and returns their number. It panics
// if dst is shorter.
export function Encode(dst: $.Slice<number>, src: $.Slice<number>): number {
  const bytes = $.readBytes(src)
  const { backing, offset, length } = $.sliceRange(dst)
  const out = backing as number[]
  if (length < bytes.length * 2) $.sliceSlot(dst, length)
  for (let i = 0, at = offset; i < bytes.length; i++) {
    const b = bytes[i]
    out[at++] = digits[b >> 4]
    out[at++] = digits[b & 15]
  }
  return bytes.length * 2
}

// Decode writes the bytes that the digits in src stand for to dst and returns
// their number. At the first character that is no digit, it returns the number
// of bytes before it and an error.
export function Decode(
  dst: $.Slice<number>,
  src: $.Slice<number>,
): [number, $.GoError] {
  const bytes = $.readBytes(src)
  const { backing, offset, length } = $.sliceRange(dst)
  const out = backing as number[]
  const n = bytes.length >> 1
  for (let i = 0; i < n; i++) {
    const high = values[bytes[i * 2]]
    const low = values[bytes[i * 2 + 1]]
    if ((high | low) === notDigit) {
      return [i, invalidByte(bytes[high === notDigit ? i * 2 : i * 2 + 1])]
    }
    if (i >= length) $.sliceSlot(dst, i)
    out[offset + i] = (high << 4) | low
  }
  if (bytes.length % 2 === 1) {
    const last = bytes[bytes.length - 1]
    return [n, values[last] === notDigit ? invalidByte(last) : ErrLength]
  }
  return [n, null]
}

// AppendEncode appends the digits of src to dst.
export function AppendEncode(
  dst: $.Slice<number>,
  src: $.Slice<number>,
): $.Slice<number> {
  const length = $.len(dst)
  const n = EncodedLen($.len(src))
  dst = slices.Grow(dst, n)
  Encode($.goSlice(dst, length, length + n), src)
  return $.goSlice(dst, undefined, length + n)
}

// AppendDecode appends the bytes that the digits in src stand for to dst, up to
// the first error, which it returns.
export function AppendDecode(
  dst: $.Slice<number>,
  src: $.Slice<number>,
): [$.Slice<number>, $.GoError] {
  const length = $.len(dst)
  const size = DecodedLen($.len(src))
  dst = slices.Grow(dst, size)
  const [n, err] = Decode($.goSlice(dst, length, length + size), src)
  return [$.goSlice(dst, undefined, length + n), err]
}

// EncodeToString returns the hexadecimal encoding of src.
export function EncodeToString(src: $.Slice<number>): string {
  const bytes = $.readBytes(src)
  if (bytes.length > 64) {
    const out = new Uint8Array(bytes.length * 2)
    Encode(out, bytes)
    return $.bytesToString(out)
  }
  let s = ''
  for (let i = 0; i < bytes.length; i++) s += pairs[bytes[i]]
  return s
}

// DecodeString returns the bytes that the digits in s stand for, up to the
// first error, which it returns.
export function DecodeString(s: string): [$.Slice<number>, $.GoError] {
  const dst = new Uint8Array(DecodedLen(s.length))
  let i = 0
  for (; i < dst.length; i++) {
    const high = values[s.charCodeAt(i * 2)]
    const low = values[s.charCodeAt(i * 2 + 1)]
    if ((high | low) === notDigit) break
    dst[i] = (high << 4) | low
  }
  if (i * 2 === s.length) return [dst, null]

  // Decode finds the error.
  const [n, err] = Decode(dst, $.stringToBytes(s))
  return [$.goSlice(dst, undefined, n), err]
}

// Dump returns a hex dump of data in the format of hexdump -C.
export function Dump(data: $.Slice<number>): string {
  const bytes = $.readBytes(data)
  let s = ''
  for (let at = 0; at < bytes.length; at += 16) {
    let right = ''
    s += (at % 2 ** 32).toString(16).padStart(8, '0') + ' '
    for (let i = 0; i < 16; i++) {
      if (i === 8) s += ' '
      if (at + i < bytes.length) {
        s += ' ' + pairs[bytes[at + i]]
        right += String.fromCharCode(visible(bytes[at + i]))
      } else {
        s += '   '
      }
    }
    s += '  |' + right + '|\n'
  }
  return s
}

// visible returns b if it is a printable ASCII character, and a dot otherwise.
function visible(b: number): number {
  return b < 32 || b > 126 ? 46 : b
}

// bufferSize is the number of digits held by encoder and decoder.
const bufferSize = 1024

// encoder writes the digits of what is written to it to w.
class encoder {
  private err: $.GoError = null
  private out = new Uint8Array(bufferSize)

  constructor(private w: io.Writer | null = null) {}

  public async Write(p: $.Slice<number>): Promise<[number, $.GoError]> {
    let n = 0
    const length = $.len(p)
    for (let at = 0; at < length && this.err === null; ) {
      const end = Math.min(at + bufferSize / 2, length)
      const encoded = Encode(this.out, $.goSlice(p, at, end))
      const [written, err] = await $.pointerValue<io.Writer>(this.w).Write(
        $.goSlice(this.out, undefined, encoded),
      )
      this.err = err
      n += Math.trunc(written / 2)
      at = end
    }
    return [n, this.err]
  }

  static __typeInfo = $.registerStructType(
    'hex.encoder',
    () => new encoder(),
    [writeSignature()],
    encoder,
  )
}

// decoder reads the bytes that the digits it reads from r stand for.
class decoder {
  private err: $.GoError = null
  private arr = new Uint8Array(bufferSize)

  // The digits read but not decoded are arr[start:end].
  private start = 0
  private end = 0

  constructor(private r: io.Reader | null = null) {}

  public async Read(p: $.Slice<number>): Promise<[number, $.GoError]> {
    // Fill the buffer with enough digits to decode.
    if (this.end - this.start < 2 && this.err === null) {
      this.arr.copyWithin(0, this.start, this.end)
      this.end -= this.start
      this.start = 0
      const [n, err] = await $.pointerValue<io.Reader>(this.r).Read(
        $.goSlice(this.arr, this.end),
      )
      this.end += n
      this.err = err
      if (err === io.EOF && this.end % 2 !== 0) {
        const last = this.arr[this.end - 1]
        this.err =
          values[last] === notDigit ? invalidByte(last) : io.ErrUnexpectedEOF
      }
    }

    // Decode as much of it as fits in p.
    const n = Math.min($.len(p), (this.end - this.start) >> 1)
    const [decoded, err] = Decode(
      $.goSlice(p, undefined, n),
      this.arr.subarray(this.start, this.start + n * 2),
    )
    this.start += decoded * 2
    if (err !== null) {
      this.start = this.end
      this.err = err
    }
    return [decoded, this.end - this.start < 2 ? this.err : null]
  }

  static __typeInfo = $.registerStructType(
    'hex.decoder',
    () => new decoder(),
    [
      $.methodSignature(
        'Read',
        [['p', byteSlice()]],
        [$.basicType('int'), 'error'],
      ),
    ],
    decoder,
  )
}

// dumper writes a hex dump of what is written to it to w, byte by byte, as an
// error of w tells how many bytes were dumped.
class dumper {
  private right = new Uint8Array(18)
  private used = 0
  private n = 0
  private closed = false

  constructor(private w: io.Writer | null = null) {}

  public async Write(data: $.Slice<number>): Promise<[number, $.GoError]> {
    if (this.closed) {
      return [0, errors.New('encoding/hex: dumper closed')]
    }

    // Output lines look like:
    // 00000010  2e 2f 30 31 32 33 34 35  36 37 38 39 3a 3b 3c 3d  |./0123456789:;<=|
    // ^ offset                          ^ extra space              ^ ASCII of line.
    const bytes = $.readBytes(data)
    for (let i = 0; i < bytes.length; i++) {
      if (this.used === 0) {
        const at = (this.n % 2 ** 32).toString(16).padStart(8, '0')
        const err = await this.write(at + '  ')
        if (err !== null) return [i, err]
      }
      const space =
        this.used === 7 ? '  '
        : this.used === 15 ? '  |'
        : ' '
      const err = await this.write(pairs[bytes[i]] + space)
      if (err !== null) return [i, err]
      this.right[this.used++] = visible(bytes[i])
      this.n++
      if (this.used === 16) {
        const err = await this.writeRight()
        if (err !== null) return [i + 1, err]
        this.used = 0
      }
    }
    return [bytes.length, null]
  }

  // Close fills the line up to the ASCII column and writes that.
  public async Close(): Promise<$.GoError> {
    if (this.closed) return null
    this.closed = true
    if (this.used === 0) return null
    for (let i = this.used; i < 16; i++) {
      const err = await this.write(
        i === 7 ? '    '
        : i === 15 ? '    |'
        : '   ',
      )
      if (err !== null) return err
    }
    return await this.writeRight()
  }

  // writeRight writes the ASCII column of the bytes used.
  private async writeRight(): Promise<$.GoError> {
    this.right[this.used] = 124
    this.right[this.used + 1] = 10
    const line = $.goSlice(this.right, undefined, this.used + 2)
    return (await $.pointerValue<io.Writer>(this.w).Write(line))[1]
  }

  private async write(s: string): Promise<$.GoError> {
    const w = $.pointerValue<io.Writer>(this.w)
    return (await w.Write($.stringToBytes(s)))[1]
  }

  static __typeInfo = $.registerStructType(
    'hex.dumper',
    () => new dumper(),
    [writeSignature(), $.methodSignature('Close', [], ['error'])],
    dumper,
  )
}

function byteSlice(): $.TypeInfo {
  return { kind: $.TypeKind.Slice, elemType: $.basicType('uint8') }
}

function writeSignature(): $.MethodSignature {
  return $.methodSignature(
    'Write',
    [['p', byteSlice()]],
    [$.basicType('int'), 'error'],
  )
}

// NewEncoder returns an io.Writer that writes lowercase hexadecimal characters
// to w.
export function NewEncoder(w: io.Writer | null): io.Writer | null {
  return $.interfaceValue<io.Writer | null>(
    new encoder(w),
    '*hex.encoder',
    $.pointerType('hex.encoder'),
  )
}

// NewDecoder returns an io.Reader that decodes hexadecimal characters from r,
// which must have an even number of them.
export function NewDecoder(r: io.Reader | null): io.Reader | null {
  return $.interfaceValue<io.Reader | null>(
    new decoder(r),
    '*hex.decoder',
    $.pointerType('hex.decoder'),
  )
}

// Dumper returns a WriteCloser that writes a hex dump of all written data to w,
// in the format of hexdump -C.
export function Dumper(w: io.Writer | null): io.WriteCloser | null {
  return $.interfaceValue<io.WriteCloser | null>(
    new dumper(w),
    '*hex.dumper',
    $.pointerType('hex.dumper'),
  )
}
