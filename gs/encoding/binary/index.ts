import * as $ from '@goscript/builtin/index.js'
import * as byteorder from '@goscript/internal/byteorder/index.js'
import * as io from '@goscript/io/index.js'

import { structPlanFor } from './structs.js'

export interface ByteOrder {
  Uint16(b: $.Slice<number>): number
  Uint32(b: $.Slice<number>): number
  Uint64(b: $.Slice<number>): bigint
  PutUint16(b: $.Slice<number>, v: number): void
  PutUint32(b: $.Slice<number>, v: number): void
  PutUint64(b: $.Slice<number>, v: number | bigint): void
  String(): string
}

export interface AppendByteOrder {
  AppendUint16(b: $.Slice<number>, v: number): $.Slice<number>
  AppendUint32(b: $.Slice<number>, v: number): $.Slice<number>
  AppendUint64(b: $.Slice<number>, v: number | bigint): $.Slice<number>
  String(): string
}

type fixedKind =
  | 'bool'
  | 'int8'
  | 'uint8'
  | 'int16'
  | 'uint16'
  | 'int32'
  | 'uint32'
  | 'int64'
  | 'uint64'
  | 'float32'
  | 'float64'
  | '[]bool'
  | '[]int8'
  | '[]uint8'
  | '[]int16'
  | '[]uint16'
  | '[]int32'
  | '[]uint32'
  | '[]int64'
  | '[]uint64'
  | '[]float32'
  | '[]float64'

type boxedValue = {
  __goType?: string
  __goTypeInfo?: $.TypeInfo | string
  __goValue?: unknown
}

// binShape recursively describes a fixed-size value for the struct and complex
// paths that the flat fixedKind union cannot express.
type binShape =
  | { tag: 'scalar'; kind: fixedKind }
  | { tag: 'complex'; elem: 'float32' | 'float64' }
  | { tag: 'array'; elem: binShape; count: number }
  | {
      tag: 'struct'
      fields: { key: string; blank: boolean; shape: binShape }[]
      // hidden is the reflect method that go panics in when it reads into the
      // first unexported field, which it cannot set.
      hidden?: string
    }

// structShape is the shape of a struct type.
type structShape = Extract<binShape, { tag: 'struct' }>

type decodedTarget = {
  kind: fixedKind | null
  shape?: binShape
  value: unknown
  settable: ((value: unknown) => void) | null
}

const errBufferTooSmall = $.newError('buffer too small')
const errOverflow = $.newError('binary: varint overflows a 64-bit integer')

export const MaxVarintLen16 = 3
export const MaxVarintLen32 = 5
export const MaxVarintLen64 = 10

// byteOrderMethods are the method signatures of [littleEndian] and
// [bigEndian] for their type info.
const byteOrderMethods = (): $.MethodSignature[] => {
  const bytes = byteSliceType()
  return [
    ...['16', '32', '64'].flatMap((bits) => {
      const uint = $.basicType('uint' + bits)
      return [
        $.methodSignature('Uint' + bits, [bytes], [uint]),
        $.methodSignature('PutUint' + bits, [bytes, uint]),
        $.methodSignature('AppendUint' + bits, [bytes, uint], [bytes]),
      ]
    }),
    $.methodSignature('String', [], [$.basicType('string')]),
    $.methodSignature('GoString', [], [$.basicType('string')]),
  ]
}

// The methods that read or store bytes also take the bounds of a slice of b, as
// the compiler passes them (see SliceBoundsFunctions in the compiler).
class littleEndian implements ByteOrder, AppendByteOrder {
  public Uint(b: $.Slice<number>): bigint {
    return this.Uint64(b)
  }

  public Uint16(b: $.Slice<number>, low?: number, high?: number): number {
    return byteorder.LEUint16(b, low, high)
  }

  public Uint32(b: $.Slice<number>, low?: number, high?: number): number {
    return byteorder.LEUint32(b, low, high)
  }

  public Uint64(b: $.Slice<number>, low?: number, high?: number): bigint {
    return byteorder.LEUint64(b, low, high)
  }

  public PutUint16(
    b: $.Slice<number>,
    v: number,
    low?: number,
    high?: number,
  ): void {
    byteorder.LEPutUint16(b, v, low, high)
  }

  public PutUint32(
    b: $.Slice<number>,
    v: number,
    low?: number,
    high?: number,
  ): void {
    byteorder.LEPutUint32(b, v, low, high)
  }

  public PutUint64(
    b: $.Slice<number>,
    v: number | bigint,
    low?: number,
    high?: number,
  ): void {
    byteorder.LEPutUint64(b, v, low, high)
  }

  public AppendUint16(b: $.Slice<number>, v: number): $.Slice<number> {
    return byteorder.LEAppendUint16(b, v)
  }

  public AppendUint32(b: $.Slice<number>, v: number): $.Slice<number> {
    return byteorder.LEAppendUint32(b, v)
  }

  public AppendUint64(b: $.Slice<number>, v: number | bigint): $.Slice<number> {
    return byteorder.LEAppendUint64(b, v)
  }

  public String(): string {
    return 'LittleEndian'
  }

  public GoString(): string {
    return 'binary.LittleEndian'
  }

  public clone(): littleEndian {
    return $.markAsStructValue(new littleEndian())
  }

  // The type info makes values of it equal, as values of an empty struct
  // are in Go (as when an interface holding it is compared with it).
  static __typeInfo = $.registerStructType(
    'binary.littleEndian',
    $.markAsStructValue(new littleEndian()),
    byteOrderMethods,
    littleEndian,
  )
}

class bigEndian implements ByteOrder, AppendByteOrder {
  public Uint(b: $.Slice<number>): bigint {
    return this.Uint64(b)
  }

  public Uint16(b: $.Slice<number>, low?: number, high?: number): number {
    return byteorder.BEUint16(b, low, high)
  }

  public Uint32(b: $.Slice<number>, low?: number, high?: number): number {
    return byteorder.BEUint32(b, low, high)
  }

  public Uint64(b: $.Slice<number>, low?: number, high?: number): bigint {
    return byteorder.BEUint64(b, low, high)
  }

  public PutUint16(
    b: $.Slice<number>,
    v: number,
    low?: number,
    high?: number,
  ): void {
    byteorder.BEPutUint16(b, v, low, high)
  }

  public PutUint32(
    b: $.Slice<number>,
    v: number,
    low?: number,
    high?: number,
  ): void {
    byteorder.BEPutUint32(b, v, low, high)
  }

  public PutUint64(
    b: $.Slice<number>,
    v: number | bigint,
    low?: number,
    high?: number,
  ): void {
    byteorder.BEPutUint64(b, v, low, high)
  }

  public AppendUint16(b: $.Slice<number>, v: number): $.Slice<number> {
    return byteorder.BEAppendUint16(b, v)
  }

  public AppendUint32(b: $.Slice<number>, v: number): $.Slice<number> {
    return byteorder.BEAppendUint32(b, v)
  }

  public AppendUint64(b: $.Slice<number>, v: number | bigint): $.Slice<number> {
    return byteorder.BEAppendUint64(b, v)
  }

  public String(): string {
    return 'BigEndian'
  }

  public GoString(): string {
    return 'binary.BigEndian'
  }

  public clone(): bigEndian {
    return $.markAsStructValue(new bigEndian())
  }

  // The type info makes values of it equal, as values of an empty struct
  // are in Go (as when an interface holding it is compared with it).
  static __typeInfo = $.registerStructType(
    'binary.bigEndian',
    $.markAsStructValue(new bigEndian()),
    byteOrderMethods,
    bigEndian,
  )
}

// nativeEndian embeds littleEndian, as Go does on every little-endian
// target including wasm. It is its own type, so an interface holding
// NativeEndian is not equal to one holding LittleEndian.
class nativeEndian extends littleEndian {
  public override clone(): nativeEndian {
    return $.markAsStructValue(new nativeEndian())
  }

  public override String(): string {
    return 'NativeEndian'
  }

  public override GoString(): string {
    return 'binary.NativeEndian'
  }

  static override __typeInfo = $.registerStructType(
    'binary.nativeEndian',
    $.markAsStructValue(new nativeEndian()),
    byteOrderMethods,
    nativeEndian,
  )
}

export const LittleEndian = $.markAsStructValue(new littleEndian())
export const BigEndian = $.markAsStructValue(new bigEndian())
export const NativeEndian = $.markAsStructValue(new nativeEndian())

$.registerInterfaceType('binary.ByteOrder', null, [
  {
    name: 'Uint16',
    args: [byteSliceArg('b')],
    returns: [numberReturn()],
  },
  {
    name: 'Uint32',
    args: [byteSliceArg('b')],
    returns: [numberReturn()],
  },
  {
    name: 'Uint64',
    args: [byteSliceArg('b')],
    returns: [{ type: { kind: $.TypeKind.Basic, name: 'uint64' } }],
  },
  {
    name: 'PutUint16',
    args: [byteSliceArg('b'), numberArg('v')],
    returns: [],
  },
  {
    name: 'PutUint32',
    args: [byteSliceArg('b'), numberArg('v')],
    returns: [],
  },
  {
    name: 'PutUint64',
    args: [
      byteSliceArg('b'),
      { name: 'v', type: { kind: $.TypeKind.Basic, name: 'uint64' } },
    ],
    returns: [],
  },
  {
    name: 'String',
    args: [],
    returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
  },
])

$.registerInterfaceType('binary.AppendByteOrder', null, [
  {
    name: 'AppendUint16',
    args: [byteSliceArg('b'), numberArg('v')],
    returns: [{ type: byteSliceType() }],
  },
  {
    name: 'AppendUint32',
    args: [byteSliceArg('b'), numberArg('v')],
    returns: [{ type: byteSliceType() }],
  },
  {
    name: 'AppendUint64',
    args: [
      byteSliceArg('b'),
      { name: 'v', type: { kind: $.TypeKind.Basic, name: 'uint64' } },
    ],
    returns: [{ type: byteSliceType() }],
  },
  {
    name: 'String',
    args: [],
    returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
  },
])

export function AppendUvarint(
  buf: $.Slice<number>,
  x: number | bigint,
): $.Slice<number> {
  const n = encodeUvarint(x)
  return $.appendSlice(buf, varintBuf.subarray(0, n), $.byteSliceHint)
}

// varintBuf holds the bytes that encodeUvarint writes.
const varintBuf = new Uint8Array(MaxVarintLen64)

// encodeUvarint writes the varint of x to varintBuf and returns its length.
function encodeUvarint(x: number | bigint): number {
  // The bits above the low 49 are zero in most values, whose other bits are
  // handled as a number.
  let i = 0
  let wide = toUint64(x)
  while (wide > 0x1ffffffffffffn) {
    varintBuf[i++] = Number(wide & 0x7fn) | 0x80
    wide >>= 7n
  }
  let value = Number(wide)
  while (value >= 0x80) {
    varintBuf[i++] = (value % 0x80) | 0x80
    value = Math.floor(value / 0x80)
  }
  varintBuf[i++] = value
  return i
}

export function PutUvarint(buf: $.Slice<number>, x: number | bigint): number {
  const n = encodeUvarint(x)
  for (let i = 0; i < n; i++) {
    setByte(buf, i, varintBuf[i])
  }
  return n
}

export function Uvarint(buf: $.Slice<number>): [bigint, number] {
  // The first seven bytes hold 49 bits, which a number holds exactly.
  const { backing, offset, length } = $.sliceRange(buf)
  let x = 0
  let scale = 1
  const fastLen = Math.min(length, 7)
  for (let i = 0; i < fastLen; i++) {
    const b = backing[offset + i]
    if (b < 0x80) {
      return [BigInt(x + b * scale), i + 1]
    }
    x += (b & 0x7f) * scale
    scale *= 0x80
  }
  if (length < 7) {
    return [uint64Result(0n), 0]
  }

  let wide = BigInt(x)
  let shift = 49n
  for (let i = 7; i < Math.min(length, MaxVarintLen64); i++) {
    const b = backing[offset + i]
    if (b < 0x80) {
      if (i === MaxVarintLen64 - 1 && b > 1) {
        return [uint64Result(0n), -(i + 1)]
      }
      return [uint64Result(wide | (BigInt(b) << shift)), i + 1]
    }
    wide |= BigInt(b & 0x7f) << shift
    shift += 7n
  }
  if (length > MaxVarintLen64) {
    return [uint64Result(0n), -(MaxVarintLen64 + 1)]
  }
  return [uint64Result(0n), 0]
}

export function AppendVarint(
  buf: $.Slice<number>,
  x: number | bigint,
): $.Slice<number> {
  return AppendUvarint(buf, encodeSignedVarint(x))
}

export function PutVarint(buf: $.Slice<number>, x: number | bigint): number {
  return PutUvarint(buf, encodeSignedVarint(x))
}

export function Varint(buf: $.Slice<number>): [bigint, number] {
  const [ux, n] = Uvarint(buf)
  return [decodeSignedVarint(ux), n]
}

export async function ReadUvarint(
  r: io.ByteReader,
): Promise<[bigint, $.GoError]> {
  let x = 0n
  let s = 0n
  for (let i = 0; i < MaxVarintLen64; i++) {
    const [b, err] = await r.ReadByte()
    if (err !== null) {
      return [uint64Result(x), i > 0 && isEOF(err) ? io.ErrUnexpectedEOF : err]
    }
    if (b < 0x80) {
      if (i === MaxVarintLen64 - 1 && b > 1) {
        return [uint64Result(x), errOverflow]
      }
      return [uint64Result(x | (BigInt(b) << s)), null]
    }
    x |= BigInt(b & 0x7f) << s
    s += 7n
  }
  return [uint64Result(x), errOverflow]
}

export async function ReadVarint(
  r: io.ByteReader,
): Promise<[bigint, $.GoError]> {
  const [ux, err] = await ReadUvarint(r)
  return [decodeSignedVarint(ux), err]
}

export async function Read(
  r: io.Reader,
  order: ByteOrder | null,
  data: unknown,
): Promise<$.GoError> {
  const byteOrder = requireByteOrder(order)
  const target = decodeTarget(data, 'decode')
  if (target === null) {
    return unsupportedError('Read', data)
  }
  const size = targetSize(target)
  if (size < 0) {
    return unsupportedError('Read', data)
  }
  const buf = $.makeSlice<number>(size, undefined, 'byte')
  const [, err] = await readFull(r, buf)
  if (err !== null) {
    return err
  }
  decodeFixed(buf, byteOrder, target)
  return null
}

export function Decode(
  buf: $.Slice<number>,
  order: ByteOrder | null,
  data: unknown,
): [number, $.GoError] {
  const byteOrder = requireByteOrder(order)
  const target = decodeTarget(data, 'decode')
  if (target === null) {
    return [0, unsupportedError('Decode', data)]
  }
  const size = targetSize(target)
  if (size < 0) {
    return [0, unsupportedError('Decode', data)]
  }
  if ($.len(buf) < size) {
    return [0, errBufferTooSmall]
  }
  decodeFixed($.goSlice(buf, 0, size), byteOrder, target)
  return [size, null]
}

export async function Write(
  w: io.Writer,
  order: ByteOrder | null,
  data: unknown,
): Promise<$.GoError> {
  const encoded = encodeData(requireByteOrder(order), data)
  if (encoded === null) {
    return unsupportedError('Write', data)
  }
  const [, err] = await w.Write(encoded)
  return err
}

export function Encode(
  buf: $.Slice<number>,
  order: ByteOrder | null,
  data: unknown,
): [number, $.GoError] {
  // The data must have a fixed size that fits in buf.
  const byteOrder = requireByteOrder(order)
  const target = decodeTarget(data)
  const size = target === null ? -1 : targetSize(target)
  if (size < 0) {
    return [0, unsupportedError('Encode', data)]
  }
  if ($.len(buf) < size) {
    return [0, errBufferTooSmall]
  }

  // It is encoded straight into buf.
  encodeTarget($.goSlice(buf, 0, size), byteOrder, target!)
  return [size, null]
}

export function Append(
  buf: $.Slice<number>,
  order: ByteOrder | null,
  data: unknown,
): [$.Slice<number>, $.GoError] {
  const encoded = encodeData(requireByteOrder(order), data)
  if (encoded === null) {
    return [null, unsupportedError('Append', data)]
  }
  return [$.appendSlice(buf, encoded), null]
}

export function Size(v: unknown): number {
  const nilPointer = $.isTypedNilValue(v) && !isSlice(v)
  const target = nilPointer ? null : decodeTarget(v)
  if (target === null) {
    return -1
  }
  return targetSize(target)
}

function targetSize(target: decodedTarget): number {
  if (target.shape !== undefined) {
    return shapeSize(target.shape)
  }
  return fixedSize(target.kind as fixedKind, target.value)
}

function requireByteOrder(order: ByteOrder | null): ByteOrder {
  if (order === null) {
    nilPanic()
  }
  return order
}

function nilPanic(): never {
  $.runtimePanic(
    'runtime error: invalid memory address or nil pointer dereference',
  )
}

function decodeFixed(
  buf: $.Slice<number>,
  order: ByteOrder,
  target: decodedTarget,
): void {
  if (target.shape !== undefined) {
    decodeShapeTarget(buf, order, target)
    return
  }
  const kind = target.kind as fixedKind
  if (kind.startsWith('[]')) {
    decodeFixedSlice(buf, order, kind, target.value)
    return
  }
  if (target.settable === null) {
    return
  }
  target.settable(decodeScalar(buf, order, kind))
}

function decodeShapeTarget(
  buf: $.Slice<number>,
  order: ByteOrder,
  target: decodedTarget,
): void {
  // Go panics on a struct with a field that it cannot set.
  const shape = target.shape!
  const hidden = hiddenField(shape)
  if (hidden !== undefined) {
    $.panic(
      `reflect: reflect.Value.${hidden} using value obtained using unexported field`,
    )
  }

  // A struct is filled in place.
  if (shape.tag === 'struct') {
    decodeStructs(buf, order, shape, [target.value], 1)
    return
  }

  // A slice or array of structs is filled in place.
  if (shape.tag === 'array' && shape.elem.tag === 'struct') {
    decodeStructs(buf, order, shape.elem, target.value, shape.count)
    return
  }

  // A slice of other values gets each element decoded.
  if (shape.tag === 'array' && target.settable === null) {
    const width = shapeSize(shape.elem)
    for (let i = 0; i < shape.count; i++) {
      const elemBytes = $.goSlice(buf, i * width, i * width + width)
      $.sliceElems(target.value)[$.sliceSlot(target.value, i)] =
        shapeDecodeValue(elemBytes, order, shape.elem)
    }
    return
  }

  // Any other value replaces the one the pointer target points to.
  if (target.settable === null) {
    return
  }
  target.settable(shapeDecodeValue(buf, order, shape))
}

// typedSliceKind returns the fixed kind of a slice held in a typed array.
function typedSliceKind(value: $.TypedSlice): fixedKind {
  const hint = $.typedSliceHintOf(value)
  return (hint === 'byte' ? '[]uint8' : '[]' + hint) as fixedKind
}

// nativeLittleEndian reports whether typed arrays store their elements in
// little-endian order, as they do on every common platform.
const nativeLittleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1

// typedSliceBytes returns the bytes of value in memory when value is a slice
// of elements of kind held in a typed array, whose memory then holds the
// little-endian encoding of its elements, or null otherwise.
function typedSliceBytes(
  value: unknown,
  order: ByteOrder,
  kind: fixedKind,
): Uint8Array | null {
  const typed = $.typedElements(value)
  if (
    !nativeLittleEndian ||
    !(order instanceof littleEndian) ||
    typed === undefined ||
    typedSliceKind(typed) !== kind
  ) {
    return null
  }
  return new Uint8Array(typed.buffer, typed.byteOffset, typed.byteLength)
}

function decodeFixedSlice(
  buf: $.Slice<number>,
  order: ByteOrder,
  kind: fixedKind,
  target: unknown,
): void {
  // A typed slice in little-endian order takes the bytes as they are.
  const bytes = typedSliceBytes(target, order, kind)
  if (bytes !== null && buf instanceof Uint8Array) {
    bytes.set(buf.subarray(0, bytes.length))
    return
  }

  // Any other slice decodes element by element.
  const elemKind = kind.slice(2) as fixedKind
  const width = fixedSize(elemKind, 0)
  const count = $.len(target as $.Slice<unknown>)
  for (let i = 0; i < count; i++) {
    $.sliceElems(target)[$.sliceSlot(target, i)] = decodeScalar(
      $.goSlice(buf, i * width, i * width + width),
      order,
      elemKind,
    )
  }
}

function encodeData(order: ByteOrder, data: unknown): $.Slice<number> | null {
  const target = decodeTarget(data)
  if (target === null) {
    return null
  }
  const size = targetSize(target)
  if (size < 0) {
    return null
  }
  const out = $.makeSlice<number>(size, undefined, 'byte')
  encodeTarget(out, order, target)
  return out
}

// encodeTarget writes the encoding of target into buf, which has its size.
function encodeTarget(
  buf: $.Slice<number>,
  order: ByteOrder,
  target: decodedTarget,
): void {
  if (target.shape !== undefined) {
    shapeEncode(buf, order, target.shape, target.value)
  } else {
    encodeFixed(buf, order, target.kind as fixedKind, target.value)
  }
}

function encodeFixed(
  buf: $.Slice<number>,
  order: ByteOrder,
  kind: fixedKind,
  value: unknown,
): void {
  // A typed slice in little-endian order gives the bytes as they are.
  const bytes = typedSliceBytes(value, order, kind)
  if (bytes !== null && buf instanceof Uint8Array) {
    buf.set(bytes)
    return
  }

  // Any other slice encodes element by element.
  if (kind.startsWith('[]')) {
    const elemKind = kind.slice(2) as fixedKind
    const width = fixedSize(elemKind, 0)
    const count = $.len(value as $.Slice<unknown>)
    for (let i = 0; i < count; i++) {
      encodeScalar(
        $.goSlice(buf, i * width, i * width + width),
        order,
        elemKind,
        $.arrayIndex(value as any, i),
      )
    }
    return
  }
  encodeScalar(buf, order, kind, value)
}

function decodeScalar(
  buf: $.Slice<number>,
  order: ByteOrder,
  kind: fixedKind,
): unknown {
  switch (kind) {
    case 'bool':
      return byteAt(buf, 0) !== 0
    case 'int8':
      return intN(byteAt(buf, 0), 8)
    case 'uint8':
      return byteAt(buf, 0)
    case 'int16':
      return intN(order.Uint16(buf), 16)
    case 'uint16':
      return order.Uint16(buf)
    case 'int32':
      return intN(order.Uint32(buf), 32)
    case 'uint32':
      return order.Uint32(buf)
    case 'int64':
      return int64Result(toUint64(order.Uint64(buf)))
    case 'uint64':
      return order.Uint64(buf)
    case 'float32':
      return float32FromBits(order.Uint32(buf))
    case 'float64':
      return float64FromBits(order.Uint64(buf))
    default:
      return 0
  }
}

function encodeScalar(
  buf: $.Slice<number>,
  order: ByteOrder,
  kind: fixedKind,
  value: unknown,
): void {
  switch (kind) {
    case 'bool':
      setByte(buf, 0, value ? 1 : 0)
      return
    case 'int8':
    case 'uint8':
      setByte(buf, 0, Number(value))
      return
    case 'int16':
    case 'uint16':
      order.PutUint16(buf, Number(value))
      return
    case 'int32':
    case 'uint32':
      order.PutUint32(buf, Number(value))
      return
    case 'int64':
    case 'uint64':
      order.PutUint64(buf, value as number)
      return
    case 'float32':
      order.PutUint32(buf, float32Bits(Number(value)))
      return
    case 'float64':
      order.PutUint64(buf, float64Bits(Number(value)))
      return
  }
}

// decodeTarget describes the value that data identifies. A decode writes into
// a pointer or a slice, so the bare scalars that encode directly are not
// targets there.
function decodeTarget(
  data: unknown,
  mode: 'encode' | 'decode' = 'encode',
): decodedTarget | null {
  const typeName = goTypeName(data)
  const value = goValue(data)
  if (typeName !== '') {
    // Only what a pointer or a slice refers to can be decoded into.
    const info = $.resolveTypeInfo(goTypeInfo(data) ?? typeName) ?? typeName
    const pointer =
      typeof info === 'string' ?
        info.startsWith('*')
      : info.kind === $.TypeKind.Pointer
    if (mode === 'decode' && !pointer && !isSlice(data)) {
      return null
    }

    // A pointer stands for the value that it points to.
    let elemInfo: $.TypeInfo | string | undefined = info
    if (pointer) {
      elemInfo =
        typeof info === 'string' ?
          info.slice(1)
        : (info as $.PointerTypeInfo).elemType
    }
    const kind = fixedKindFromTypeInfo(elemInfo)
    if (kind !== null) {
      return {
        kind,
        value: pointerValueForKind(typeName, value),
        settable: setterFor(typeName, value),
      }
    }
    if (pointer && value === null) {
      return null
    }

    // Struct and complex types cannot be named by a flat fixedKind; describe
    // them recursively so Size/Append/Read/Decode handle them like Go.
    const shape = shapeFromType(elemInfo)
    if (shape !== null && shape.tag !== 'scalar') {
      return {
        kind: null,
        shape,
        value: pointerValueForKind(typeName, value),
        settable: setterFor(typeName, value),
      }
    }
    return sliceTarget(elemInfo, pointerValueForKind(typeName, value))
  }

  // A struct, or a pointer to one, is the struct object itself, described by
  // the type of its class.
  const structInfo = $.structValueTypeInfo(value)
  if (structInfo !== undefined) {
    const shape = shapeFromType(structInfo)
    return shape !== null && shape.tag === 'struct' ?
        { kind: null, shape, value, settable: null }
      : null
  }

  // A struct{} value carries no type.
  if (mode === 'encode' && isEmptyStruct(value)) {
    const shape: binShape = { tag: 'struct', fields: [] }
    return { kind: null, shape, value, settable: null }
  }

  // An array is passed as itself, described by the type it carries.
  const arrayInfo =
    Array.isArray(value) ? $.arrayValueTypeInfo(value) : undefined
  if (arrayInfo !== undefined) {
    const shape = shapeFromType(arrayInfo)
    return shape !== null && shape.tag === 'array' ?
        { kind: null, shape, value, settable: null }
      : null
  }

  // A bare bool is one byte to encode, and no target to decode into.
  if (typeof value === 'boolean') {
    return mode === 'encode' ? { kind: 'bool', value, settable: null } : null
  }

  // Typed and bool slices are encoded as their elements.
  const typed = $.typedElements(value)
  if (typed !== undefined) {
    return { kind: typedSliceKind(typed), value, settable: null }
  }
  if ($.isArrayOrGoSlice(value)) {
    if (value.every((item) => typeof item === 'boolean')) {
      return { kind: '[]bool', value, settable: null }
    }
    if (value.every((item) => typeof item === 'number')) {
      return { kind: '[]uint8', value, settable: null }
    }
  }
  return null
}

// sliceTarget describes a slice of fixed-size elements
// that are not numbers, such as structs, as an array of its length.
function sliceTarget(
  info: $.TypeInfo | string | undefined,
  slice: unknown,
): decodedTarget | null {
  // Only a slice type has elements whose shape matters here.
  const sliceInfo = $.resolveTypeInfo(info)
  if (sliceInfo?.kind !== $.TypeKind.Slice) {
    return null
  }

  // The elements must all have the same fixed size.
  const elem = shapeFromType(sliceInfo.elemType)
  if (elem === null) {
    return null
  }
  const count = $.len(slice as $.Slice<unknown>)
  return {
    kind: null,
    shape: { tag: 'array', elem, count },
    value: slice,
    settable: null,
  }
}

function pointerValueForKind(typeName: string, value: unknown): unknown {
  if (typeName.startsWith('*')) {
    return $.pointerValue(value as any)
  }
  return value
}

function setterFor(
  typeName: string,
  value: unknown,
): ((value: unknown) => void) | null {
  if (!typeName.startsWith('*')) {
    return null
  }
  if ($.isVarRef(value)) {
    return (next: unknown) => {
      value.value = next
    }
  }
  if (isBoxedValue(value) && $.isVarRef(value.__goValue)) {
    const ref = value.__goValue
    return (next: unknown) => {
      ref.value = next
    }
  }
  return null
}

// isSlice reports whether data is a slice, as its type or its value tells.
function isSlice(data: unknown): boolean {
  const info = goTypeInfo(data)
  return info === undefined ?
      goTypeName(data).startsWith('[]')
    : $.resolveTypeInfo(info)?.kind === $.TypeKind.Slice
}

// isEmptyStruct reports whether value is a struct{}, a plain empty object.
function isEmptyStruct(value: unknown): boolean {
  return (
    value !== null &&
    typeof value === 'object' &&
    Object.getPrototypeOf(value) === Object.prototype &&
    Object.keys(value).length === 0
  )
}

function goTypeName(value: unknown): string {
  if (isBoxedValue(value) && typeof value.__goType === 'string') {
    return value.__goType
  }
  if (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as { __goType?: unknown }).__goType === 'string'
  ) {
    return (value as { __goType: string }).__goType
  }
  return ''
}

function goTypeInfo(value: unknown): $.TypeInfo | string | undefined {
  if (isBoxedValue(value)) {
    return value.__goTypeInfo
  }
  if (value !== null && typeof value === 'object') {
    return (value as { __goTypeInfo?: $.TypeInfo | string }).__goTypeInfo
  }
  return undefined
}

function goValue(value: unknown): unknown {
  if (isBoxedValue(value) && '__goValue' in value) {
    return value.__goValue
  }
  return value
}

function isBoxedValue(value: unknown): value is boxedValue {
  return value !== null && typeof value === 'object' && '__goValue' in value
}

function fixedKindFromType(typeName: string): fixedKind | null {
  if (typeName === 'byte') {
    return 'uint8'
  }
  if (typeName === '[]byte') {
    return '[]uint8'
  }
  return fixedKinds.has(typeName) ? (typeName as fixedKind) : null
}

function fixedKindFromTypeInfo(
  info: $.TypeInfo | string | undefined,
): fixedKind | null {
  if (info === undefined) {
    return null
  }
  if (typeof info === 'string') {
    return fixedKindFromType(info)
  }
  switch (info.kind) {
    case $.TypeKind.Basic:
      return fixedKindFromBasicName(info.name)
    case $.TypeKind.Slice: {
      const elemKind = fixedKindFromTypeInfo(info.elemType)
      return elemKind === null ? null : fixedSliceKind(elemKind)
    }
    case $.TypeKind.Array: {
      const elemKind = fixedKindFromTypeInfo(info.elemType)
      return elemKind === null ? null : fixedSliceKind(elemKind)
    }
    default:
      return null
  }
}

function fixedKindFromBasicName(name: string | undefined): fixedKind | null {
  if (name === undefined) {
    return null
  }
  if (name === 'byte') {
    return 'uint8'
  }
  if (name === 'rune') {
    return 'int32'
  }
  return fixedKinds.has(name) && !name.startsWith('[]') ?
      (name as fixedKind)
    : null
}

function fixedSliceKind(elemKind: fixedKind): fixedKind | null {
  return elemKind.startsWith('[]') ? null : (`[]${elemKind}` as fixedKind)
}

function fixedSize(kind: fixedKind, value: unknown): number {
  if (kind.startsWith('[]')) {
    const elemKind = kind.slice(2) as fixedKind
    const elemSize = fixedSize(elemKind, 0)
    return elemSize < 0 ? -1 : elemSize * $.len(value as $.Slice<unknown>)
  }
  switch (kind) {
    case 'bool':
    case 'int8':
    case 'uint8':
      return 1
    case 'int16':
    case 'uint16':
      return 2
    case 'int32':
    case 'uint32':
    case 'float32':
      return 4
    case 'int64':
    case 'uint64':
    case 'float64':
      return 8
  }
  return -1
}

// shapeFromType builds a recursive fixed-size description from type info, or
// null when any element is variable-size or otherwise unsupported (which makes
// the whole struct unsupported, as in Go's dataSize).
function shapeFromType(info: $.TypeInfo | string | undefined): binShape | null {
  if (info === undefined) {
    return null
  }
  if (typeof info === 'string') {
    if (info === 'complex64') {
      return { tag: 'complex', elem: 'float32' }
    }
    if (info === 'complex128') {
      return { tag: 'complex', elem: 'float64' }
    }
    const kind = fixedKindFromType(info)
    if (kind !== null) {
      return !kind.startsWith('[]') ? { tag: 'scalar', kind } : null
    }

    // A named struct or array type is described by its registered type.
    const named = $.resolveTypeInfo(info)
    return named !== undefined ? shapeFromType(named) : null
  }
  switch (info.kind) {
    case $.TypeKind.Basic: {
      if (info.name === 'complex64') {
        return { tag: 'complex', elem: 'float32' }
      }
      if (info.name === 'complex128') {
        return { tag: 'complex', elem: 'float64' }
      }
      const kind = fixedKindFromBasicName(info.name)
      return kind !== null ? { tag: 'scalar', kind } : null
    }
    case $.TypeKind.Array: {
      const elem = shapeFromType(info.elemType)
      return elem === null ? null : (
          { tag: 'array', elem, count: (info as $.ArrayTypeInfo).length }
        )
    }
    case $.TypeKind.Struct:
      return structShapeFromType(info as $.StructTypeInfo)
    default:
      return null
  }
}

// structShapes holds the shape of each struct type, built on first use, so
// that the struct plans of structs.ts, which are cached by shape, are built
// once per type.
const structShapes = new WeakMap<$.StructTypeInfo, binShape | null>()

// structShapeFromType returns the shape of a struct type, or null when a field
// is not fixed-size.
function structShapeFromType(info: $.StructTypeInfo): binShape | null {
  // A struct type described before has its shape.
  const known = structShapes.get(info)
  if (known !== undefined) {
    return known
  }

  // Each field contributes its shape; blank fields are marked, since Go
  // writes them as zeros and skips them on read.
  let shape: structShape | null = { tag: 'struct', fields: [] }
  for (const field of info.fields) {
    const fieldShape = shapeFromType(field.type)
    if (fieldShape === null) {
      shape = null
      break
    }
    const key = field.key ?? field.name
    const blank = field.name === '_'
    shape.fields.push({ key, blank, shape: fieldShape })
    if (!blank && shape.hidden === undefined) {
      shape.hidden =
        !field.anonymous && !/^\p{Lu}/u.test(field.name) ?
          setMethod(fieldShape)
        : hiddenField(fieldShape)
    }
  }
  structShapes.set(info, shape)
  return shape
}

// hiddenField returns the reflect method that go panics in when it reads a
// value of shape, or undefined when go can set all of its fields.
function hiddenField(shape: binShape): string | undefined {
  if (shape.tag === 'array') {
    return shape.count > 0 ? hiddenField(shape.elem) : undefined
  }
  return shape.tag === 'struct' ? shape.hidden : undefined
}

// setMethod names the reflect method that sets the first scalar of shape.
function setMethod(shape: binShape): string | undefined {
  switch (shape.tag) {
    case 'complex':
      return 'SetComplex'
    case 'array':
      return shape.count > 0 ? setMethod(shape.elem) : undefined
    case 'struct':
      for (const field of shape.fields) {
        const method = field.blank ? undefined : setMethod(field.shape)
        if (method !== undefined) {
          return method
        }
      }
      return undefined
  }
  if (shape.kind === 'bool') {
    return 'SetBool'
  }
  if (shape.kind.startsWith('float')) {
    return 'SetFloat'
  }
  return shape.kind.startsWith('int') ? 'SetInt' : 'SetUint'
}

function shapeSize(shape: binShape): number {
  switch (shape.tag) {
    case 'scalar':
      return fixedSize(shape.kind, 0)
    case 'complex':
      return shape.elem === 'float32' ? 8 : 16
    case 'array':
      return shapeSize(shape.elem) * shape.count
    case 'struct': {
      let total = 0
      for (const field of shape.fields) {
        total += shapeSize(field.shape)
      }
      return total
    }
  }
}

function structFieldValue(instance: unknown, key: string): unknown {
  return (instance as Record<string, unknown>)[key]
}

function shapeEncode(
  buf: $.Slice<number>,
  order: ByteOrder,
  shape: binShape,
  value: unknown,
): void {
  switch (shape.tag) {
    case 'scalar':
      encodeScalar(buf, order, shape.kind, value)
      return
    case 'complex': {
      const c = value as { real: number; imag: number }
      if (shape.elem === 'float32') {
        order.PutUint32($.goSlice(buf, 0, 4), float32Bits(c.real))
        order.PutUint32($.goSlice(buf, 4, 8), float32Bits(c.imag))
      } else {
        order.PutUint64($.goSlice(buf, 0, 8), float64Bits(c.real))
        order.PutUint64($.goSlice(buf, 8, 16), float64Bits(c.imag))
      }
      return
    }
    case 'array': {
      // Structs are encoded together by their plan.
      if (shape.elem.tag === 'struct') {
        encodeStructs(buf, order, shape.elem, value, shape.count)
        return
      }

      // Other elements are encoded one by one.
      const width = shapeSize(shape.elem)
      for (let i = 0; i < shape.count; i++) {
        shapeEncode(
          $.goSlice(buf, i * width, i * width + width),
          order,
          shape.elem,
          $.arrayIndex((value as $.Slice<unknown>)!, i),
        )
      }
      return
    }
    case 'struct':
      encodeStructs(buf, order, shape, [value], 1)
      return
  }
}

// planOrder returns true for little-endian and false for big-endian order,
// which struct plans write, or null for any other ByteOrder.
function planOrder(order: ByteOrder): boolean | null {
  if (order instanceof littleEndian) {
    return true
  }
  return order instanceof bigEndian ? false : null
}

// encodeStructs writes the first n structs of the slice or array elems.
function encodeStructs(
  buf: $.Slice<number>,
  order: ByteOrder,
  shape: structShape,
  elems: unknown,
  n: number,
): void {
  // The plan of the struct type writes them all into the bytes of buf.
  const little = planOrder(order)
  if (little !== null && buf instanceof Uint8Array) {
    const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
    const start = n > 0 ? $.sliceSlot(elems, 0) : 0
    structPlanFor(shape).encode(view, 0, $.sliceElems(elems), start, n, little)
    return
  }

  // Another ByteOrder writes each field through its methods.
  const size = shapeSize(shape)
  for (let i = 0; i < n; i++) {
    const struct = $.arrayIndex(elems as $.Slice<unknown>, i)
    encodeStructFields(
      $.goSlice(buf, i * size, i * size + size),
      order,
      shape,
      struct,
    )
  }
}

// encodeStructFields writes the fields of one struct in order, and zeros for
// its blank fields.
function encodeStructFields(
  buf: $.Slice<number>,
  order: ByteOrder,
  shape: structShape,
  value: unknown,
): void {
  let offset = 0
  for (const field of shape.fields) {
    const width = shapeSize(field.shape)
    const fieldBytes = $.goSlice(buf, offset, offset + width)
    if (field.blank) {
      $.clear(fieldBytes)
    } else {
      shapeEncode(
        fieldBytes,
        order,
        field.shape,
        structFieldValue(value, field.key),
      )
    }
    offset += width
  }
}

// decodeStructs reads the first n structs of the slice or array elems in
// place.
function decodeStructs(
  buf: $.Slice<number>,
  order: ByteOrder,
  shape: structShape,
  elems: unknown,
  n: number,
): void {
  // The plan of the struct type reads them all from the bytes of buf.
  const little = planOrder(order)
  if (little !== null && buf instanceof Uint8Array) {
    const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
    const start = n > 0 ? $.sliceSlot(elems, 0) : 0
    structPlanFor(shape).decode(view, 0, $.sliceElems(elems), start, n, little)
    return
  }

  // Another ByteOrder reads each field through its methods.
  const size = shapeSize(shape)
  for (let i = 0; i < n; i++) {
    const struct = $.arrayIndex(elems as $.Slice<unknown>, i)
    shapeDecodeInto(
      $.goSlice(buf, i * size, i * size + size),
      order,
      shape,
      struct,
    )
  }
}

function shapeDecodeValue(
  buf: $.Slice<number>,
  order: ByteOrder,
  shape: binShape,
): unknown {
  switch (shape.tag) {
    case 'scalar':
      return decodeScalar(buf, order, shape.kind)
    case 'complex':
      if (shape.elem === 'float32') {
        return {
          real: float32FromBits(order.Uint32($.goSlice(buf, 0, 4))),
          imag: float32FromBits(order.Uint32($.goSlice(buf, 4, 8))),
        }
      }
      return {
        real: float64FromBits(order.Uint64($.goSlice(buf, 0, 8))),
        imag: float64FromBits(order.Uint64($.goSlice(buf, 8, 16))),
      }
    case 'array': {
      const width = shapeSize(shape.elem)
      const out: unknown[] = []
      for (let i = 0; i < shape.count; i++) {
        out.push(
          shapeDecodeValue(
            $.goSlice(buf, i * width, i * width + width),
            order,
            shape.elem,
          ),
        )
      }
      return out
    }
    case 'struct':
      // Nested structs are populated in place by shapeDecodeInto.
      return null
  }
}

function shapeDecodeInto(
  buf: $.Slice<number>,
  order: ByteOrder,
  shape: structShape,
  instance: unknown,
): void {
  // Each field is read from its bytes, nested structs and arrays of structs
  // in place.
  const fields = instance as Record<string, unknown>
  let offset = 0
  for (const field of shape.fields) {
    const width = shapeSize(field.shape)
    const slice = $.goSlice(buf, offset, offset + width)
    if (field.blank) {
      // Go skips blank fields on read.
      offset += width
      continue
    }
    if (field.shape.tag === 'struct') {
      shapeDecodeInto(slice, order, field.shape, fields[field.key])
    } else if (
      field.shape.tag === 'array' &&
      field.shape.elem.tag === 'struct'
    ) {
      decodeStructs(
        slice,
        order,
        field.shape.elem,
        fields[field.key],
        field.shape.count,
      )
    } else {
      fields[field.key] = shapeDecodeValue(slice, order, field.shape)
    }
    offset += width
  }
}

// unsupportedError reports the error go returns for a value that a decode
// or an encode cannot take. The wording is go's own, as in
// "binary.Decode: invalid type *string" or "binary.Append: some values are
// not fixed-sized in type string", for a type that the value names.
function unsupportedError(fn: string, data: unknown): $.GoError {
  const goType = unsupportedKind(data)
  switch (fn) {
    case 'Read':
    case 'Decode':
      return $.newError(`binary.${fn}: invalid type ${goType}`)
  }
  return $.newError(
    `binary.${fn}: some values are not fixed-sized in type ${goType}`,
  )
}

// unsupportedKind names the value's type as go's reflect.Type.String does,
// or its shape when the value carries no type. It panics on a nil interface,
// which has no type.
function unsupportedKind(data: unknown): string {
  if (data === null || data === undefined) {
    nilPanic()
  }
  if (goTypeName(data) === '') {
    if ($.isVarRef(data)) {
      return 'untyped pointer'
    }
    if ($.isArrayOrGoSlice(data)) {
      return 'array'
    }
  }
  const name = $.dynamicTypeString(data)
  return name === 'unknown' ? 'interface {}' : name
}

async function readFull(
  r: io.Reader,
  buf: $.Slice<number>,
): Promise<[number, $.GoError]> {
  let offset = 0
  while (offset < $.len(buf)) {
    const [n, err] = await r.Read($.goSlice(buf, offset))
    offset += n
    if (err !== null) {
      return [offset, offset > 0 && isEOF(err) ? io.ErrUnexpectedEOF : err]
    }
    if (n === 0) {
      return [offset, io.ErrUnexpectedEOF]
    }
  }
  return [offset, null]
}

function requireLen(b: $.Slice<number>, n: number): void {
  const length = $.len(b)
  if (length < n) {
    $.runtimePanic(
      `runtime error: index out of range [${n - 1}] with length ${length}`,
    )
  }
}

function byteAt(b: $.Slice<number>, i: number): number {
  return Number($.arrayIndex(b as any, i)) & 0xff
}

function setByte(b: $.Slice<number>, i: number, v: number): void {
  requireLen(b, i + 1)
  $.sliceElems(b)[$.sliceSlot(b, i)] = Number(v) & 0xff
}

function encodeSignedVarint(x: number | bigint): bigint {
  let ux = BigInt.asUintN(64, BigInt.asIntN(64, toBigInt(x)) << 1n)
  if (isNegativeInt64(x)) {
    ux = BigInt.asUintN(64, ~ux)
  }
  return uint64Result(ux)
}

function decodeSignedVarint(uxValue: number | bigint): bigint {
  const ux = toUint64(uxValue)
  let x = ux >> 1n
  if ((ux & 1n) !== 0n) {
    x = BigInt.asIntN(64, ~x)
  }
  return int64Result(x)
}

function toUint64(value: number | bigint): bigint {
  if (typeof value === 'bigint') {
    return BigInt.asUintN(64, value)
  }
  return BigInt.asUintN(64, BigInt(Math.trunc(value)))
}

function toBigInt(value: number | bigint): bigint {
  if (typeof value === 'bigint') {
    return value
  }
  return BigInt(Math.trunc(value))
}

function isNegativeInt64(value: number | bigint): boolean {
  return typeof value === 'bigint' ? value < 0n : value < 0
}

// uint64Result normalizes a uint64 computation to its runtime representation.
// GoScript represents Go uint64 as a JS bigint, so this always returns a
// bigint, even when the value fits in a float. Returning a number for small
// values made binary.Uint64 yield number|bigint, and a later raw operator
// mixing that number with a bigint uint64 threw "Cannot mix BigInt and other
// types".
function uint64Result(value: bigint): bigint {
  return BigInt.asUintN(64, value)
}

// int64Result normalizes an int64 computation to its runtime representation. As
// with uint64Result, Go int64 is always a JS bigint in GoScript, so this never
// narrows to a number.
function int64Result(value: bigint): bigint {
  return BigInt.asIntN(64, value)
}

// intN returns the low bits of value as a signed integer of that many bits,
// up to 32. Shifting the sign bit to bit 31 and back extends it.
function intN(value: number, bits: number): number {
  const shift = 32 - bits
  return (value << shift) >> shift
}

function float32Bits(value: number): number {
  const bytes = new ArrayBuffer(4)
  const view = new DataView(bytes)
  view.setFloat32(0, value, true)
  return view.getUint32(0, true)
}

function float32FromBits(value: number): number {
  const bytes = new ArrayBuffer(4)
  const view = new DataView(bytes)
  view.setUint32(0, Number($.uint(value, 32)), true)
  return view.getFloat32(0, true)
}

function float64Bits(value: number): bigint {
  const bytes = new ArrayBuffer(8)
  const view = new DataView(bytes)
  view.setFloat64(0, value, true)
  return view.getBigUint64(0, true)
}

function float64FromBits(value: number | bigint): number {
  const bytes = new ArrayBuffer(8)
  const view = new DataView(bytes)
  view.setBigUint64(0, toUint64(value), true)
  return view.getFloat64(0, true)
}

function isEOF(err: $.GoError): boolean {
  return err === io.EOF || err?.Error?.() === 'EOF'
}

function byteSliceArg(name: string): $.MethodArg {
  return { name, type: byteSliceType() }
}

function numberArg(name: string): $.MethodArg {
  return { name, type: { kind: $.TypeKind.Basic, name: 'number' } }
}

function numberReturn(): $.MethodArg {
  return { type: { kind: $.TypeKind.Basic, name: 'number' } }
}

function byteSliceType(): $.TypeInfo {
  return {
    kind: $.TypeKind.Slice,
    elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
  }
}

const fixedKinds = new Set<string>([
  'bool',
  'int8',
  'uint8',
  'int16',
  'uint16',
  'int32',
  'uint32',
  'int64',
  'uint64',
  'float32',
  'float64',
  '[]bool',
  '[]int8',
  '[]uint8',
  '[]int16',
  '[]uint16',
  '[]int32',
  '[]uint32',
  '[]int64',
  '[]uint64',
  '[]float32',
  '[]float64',
])
