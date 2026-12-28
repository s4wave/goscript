import {
  isTypedSlice,
  type TypedSlice,
  type TypedSliceConstructor,
} from './type.js'
import { runtimePanic } from './panic.js'
import {
  allocateAddress,
  byteLayoutHooks,
  isOwnedPointerHandle,
  isVarRef,
  varRef,
  type OwnedPointerHandle,
  type VarRef,
} from './varRef.js'
export {
  isTypedSlice,
  typedSliceHintOfBasic,
  type TypedSlice,
  type TypedSliceConstructor,
} from './type.js'
import {
  GoSlice,
  addressBases,
  arrayViewProxyHandler,
  arrayIndex,
  asArray,
  byteAddressBaseAt,
  byteAddressBases,
  byteAddressSourceAt,
  setByteAddressSource,
  collectionValue,
  goStringBytes,
  goStringFromBytes,
  isArrayOrGoSlice,
  outOfRangeIndex,
  sharedTextDecoder,
  sliceIndexProperty,
  sliceRange,
  stringToBytes,
  typedElements,
  type ArrayViewTarget,
  type ByteAddressSource,
  type Slice,
  type SliceProxy,
  isComplexSlice,
  indexString,
} from './slice/slice-core.js'
import {
  cap,
  copy,
  checkSliceBounds,
  goSlice,
  len,
  makeSlice,
} from './slice/slice-ops.js'
export {
  GoSlice,
  stringLen,
  indexString,
  TypedSliceHint,
  arrayIndex,
  asArray,
  checkArrayIndex,
  isArrayOrGoSlice,
  outOfRangeIndex,
  plainSliceIndex,
  sliceElems,
  sliceRange,
  sliceSlot,
  stringToBytes,
  typedElements,
  typedSliceConstructor,
  typedSliceHintOf,
  typedSliceHints,
  typedSliceIndex,
  typedSliceOf,
  windowSlot,
} from './slice/slice-core.js'
export type { Slice, SliceProxy, SliceRange } from './slice/slice-core.js'
export {
  append,
  appendOne,
  appendSlice,
  appendValues,
  appendZero,
  appendZeros,
  arrayToSlice,
  byteSliceHint,
  cap,
  copy,
  copyByteRanges,
  copySliceElements,
  goSlice,
  index,
  isSliceProxy,
  len,
  makeSlice,
  sliceLen,
  sliceToArray,
  zeroLike,
} from './slice/slice-ops.js'

type GoStringBytes = string | Slice<number> | Uint8Array

// A Go string is represented by a JavaScript string with one character per
// UTF-8 byte, so that every character code is 0 to 255, as in GopherJS. Its
// length, indexing, slicing, comparison, concatenation and use as a map key
// are then those of the JavaScript string. It is only decoded to or encoded
// from UTF-16 text at the boundary with JavaScript APIs, by jsString and
// goString.

// asciiText matches JavaScript text whose UTF-16 code units are all ASCII,
// which is the same as a Go string and as JavaScript text.
// eslint-disable-next-line no-control-regex
const asciiText = /^[\x00-\x7f]*$/

// Non-streaming codecs retain no per-call state and can be shared.
const sharedTextEncoder = new TextEncoder()

/**
 * jsString returns the JavaScript text of a Go string, decoding its UTF-8
 * bytes, with U+FFFD for invalid UTF-8, for passing it to a JavaScript API.
 */
export function jsString(str: string | null | undefined): string {
  // A missing string is empty.
  if (str === null || str === undefined) {
    return ''
  }

  // ASCII is the same in both, and text that is not bytes is left as it is.
  if (asciiText.test(str) || nonByteText.test(str)) {
    return str
  }

  // Other bytes are decoded as UTF-8.
  return sharedTextDecoder.decode(goStringBytes(str))
}

// nonByteText matches a string with a character that can not be a byte,
// which is therefore already JavaScript text rather than a Go string, such
// as a runtime message, and is left as it is by jsString.
// eslint-disable-next-line no-control-regex
const nonByteText = /[^\x00-\xff]/

/**
 * goString returns the Go string of JavaScript text, encoding it as UTF-8,
 * for text that comes from a JavaScript API.
 */
export function goString(text: string | null | undefined): string {
  // Missing text is empty.
  if (text === null || text === undefined) {
    return ''
  }

  // ASCII text is the same Go string, and other text is encoded as UTF-8.
  text = String(text)
  if (asciiText.test(text)) {
    return text
  }
  return goStringFromBytes(sharedTextEncoder.encode(text))
}

function goStringComparableBytes(value: GoStringBytes): Uint8Array {
  if (typeof value === 'string') {
    return goStringBytes(value)
  }
  if (value instanceof Uint8Array) {
    return value
  }
  if (value === null || value === undefined) {
    return new Uint8Array(0)
  }
  return Uint8Array.from(asArray(value))
}

export function indexRef(collection: TypedSlice, index: number): VarRef<number>

export function indexRef<T>(
  collection: Slice<T> | T[],
  index: number,
): VarRef<T>
export function indexRef<T>(
  collection: Slice<T> | T[] | TypedSlice,
  index: number,
): VarRef<T> {
  if (collection === null || collection === undefined) {
    runtimePanic('runtime error: index on nil or undefined collection')
  }

  // A window object and a plain array are the common cases, tested first
  // without reading __meta__ (see sliceLen).
  if (collection instanceof GoSlice) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return new SliceIndexReference(
      collection,
      index,
      collection.backing,
      collection.offset + index,
    )
  }
  if (Array.isArray(collection) && (collection as any).__meta__ === undefined) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return new ArrayIndexReference(collection, index)
  }

  // A typed slice, a view of exactly its elements, a slice proxy or another
  // array.
  if (isTypedSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return new ArrayIndexReference(collection as unknown as T[], index)
  }
  if (isComplexSlice<T>(collection)) {
    if (index < 0 || index >= collection.__meta__.length) {
      outOfRangeIndex(index, collection.__meta__.length)
    }
    const meta = collection.__meta__
    return new SliceIndexReference(
      collection,
      index,
      meta.backing,
      meta.offset + index,
    )
  }
  if (isArrayOrGoSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return new ArrayIndexReference(collection, index)
  }
  runtimePanic('runtime error: index on unsupported type')
}

// emptyData is the pointer to the data of slices without a backing array.
const emptyData = varRef<unknown>(undefined)

/**
 * sliceDataRef returns the pointer to the first element of the backing array of
 * a slice from its start on, also if its length is 0, or null for a nil slice.
 * A slice without capacity has a pointer that is not nil and leads nowhere. As
 * in Go, it does not lead behind the backing array.
 */
export function sliceDataRef<T>(
  slice: Slice<T> | TypedSlice,
): VarRef<T> | null {
  if (slice === null || slice === undefined) return null
  if (slice.length > 0) return indexRef(slice as Slice<T>, 0)
  if (cap(slice) > 0) return indexRef(goSlice(slice as Slice<T>, 0, 1), 0)
  const typed = typedElements(slice)
  if (typed !== undefined && typed.buffer.byteLength > 0) {
    const ctor = typed.constructor as TypedSliceConstructor
    return indexRef<any>(new ctor(typed.buffer, 0, 1), 0)
  }
  if (typed === undefined && isComplexSlice<T>(slice as Slice<T>)) {
    const { backing } = sliceRange(slice as any)
    if (backing.length > 0) return indexRef(backing as T[], 0)
  }
  return emptyData as VarRef<T>
}

// ArrayIndexReference is the reference to an element of a JavaScript array or
// byte array, which allocates its pointer machinery only when its pointer or
// address is requested.
class ArrayIndexReference<T> implements VarRef<T> {
  readonly __isVarRef = true
  private pointer?: OwnedPointerHandle<T>

  constructor(
    readonly __goCollection: T[],
    readonly __goIndex: number,
  ) {}

  get value(): T {
    return this.__goCollection[this.__goIndex]
  }

  set value(value: T) {
    this.__goCollection[this.__goIndex] = value
  }

  // The element is identified by the storage of the array and its index
  // there (see elementBacking).
  get __goElementBacking(): object {
    return elementBacking(this.__goCollection)
  }

  get __goElementIndex(): number {
    return elementBackingIndex(this.__goCollection, this.__goIndex)
  }

  get __goPointer(): OwnedPointerHandle<T> {
    return (this.pointer ??= collectionPointer(
      this,
      this.__goCollection,
      this.__goIndex,
    ))
  }

  get __goAddress(): () => number {
    return this.__goPointer.__goAddress
  }
}

// SliceIndexReference is the reference to an element of a slice with slice
// metadata, at the given index of its backing array.
class SliceIndexReference<T> implements VarRef<T> {
  readonly __isVarRef = true
  private pointer?: OwnedPointerHandle<T>

  constructor(
    readonly __goCollection: SliceProxy<T>,
    readonly __goIndex: number,
    private readonly backing: T[],
    private readonly backingIndex: number,
  ) {}

  // A slice keeps its backing array, so the element is read from it directly
  // rather than through the slice proxy.
  get value(): T {
    return this.backing[this.backingIndex]
  }

  set value(value: T) {
    this.backing[this.backingIndex] = value
  }

  // The element is identified by the storage of the backing array and its
  // index there (see elementBacking).
  get __goElementBacking(): object {
    return elementBacking(this.backing)
  }

  get __goElementIndex(): number {
    return elementBackingIndex(this.backing, this.backingIndex)
  }

  get __goPointer(): OwnedPointerHandle<T> {
    return (this.pointer ??= collectionPointer(
      this,
      this.__goCollection,
      this.__goIndex,
    ))
  }

  get __goAddress(): () => number {
    return this.__goPointer.__goAddress
  }
}

// elementBacking returns the storage of an array that pointers to its
// elements share: the array itself, or the ArrayBuffer of a typed array,
// which typed slices of the same memory view.
function elementBacking(array: object): object {
  const view = byteLayoutHooks.pointer?.(array, 0)
  if (view !== undefined) return view.backing
  return ArrayBuffer.isView(array) ? array.buffer : array
}

// elementBackingIndex returns the index in elementBacking(array) of the
// element of array at index: the index itself, or the byte offset of a typed
// array element.
function elementBackingIndex(array: object, index: number): number {
  const view = byteLayoutHooks.pointer?.(array, index)
  if (view !== undefined) return view.index
  // An array element is at its own index.
  if (!ArrayBuffer.isView(array)) {
    return index
  }

  // A typed array element is at its byte offset in the buffer.
  const typed = array as TypedSlice
  return typed.byteOffset + index * typed.BYTES_PER_ELEMENT
}

function collectionPointer<T>(
  ref: VarRef<T>,
  collection: Slice<T> | T[] | Uint8Array,
  index: number,
): OwnedPointerHandle<T> {
  return {
    __goOwnedPointer: true,
    __goAddress: () => indexAddress(collection, index),
    __goRef: () => ref,
    __goSlice: (length: number) => {
      if (length < 0) {
        runtimePanic('runtime error: unsafe slice length out of range')
      }
      return goSlice(collection as any, index, index + length, index + length)
    },
  }
}

export function sliceFromOwnedPointer<T>(
  pointer: OwnedPointerHandle<T>,
  length: number,
): Slice<T> | Uint8Array {
  if (!isOwnedPointerHandle(pointer) || pointer.__goSlice === undefined) {
    throw new Error('reflect.SliceAt requires a GoScript-owned pointer')
  }
  return pointer.__goSlice(length) as Slice<T> | Uint8Array
}

/**
 * typedMemoryView returns length elements of ctor that view the memory of a
 * typed slice from its element index on, as unsafe.Slice and
 * (*[N]T)(unsafe.Pointer(&s[i])) do in Go, sharing it without copying.
 */
export function typedMemoryView(
  collection: TypedSlice,
  index: number,
  length: number,
  ctor: TypedSliceConstructor,
): TypedSlice {
  // The view starts at the element's byte and must be aligned for its own
  // elements and lie within the memory of the slice's backing array.
  const byteOffset =
    collection.byteOffset + index * collection.BYTES_PER_ELEMENT
  const byteEnd = byteOffset + length * ctor.BYTES_PER_ELEMENT
  if (
    length < 0 ||
    byteOffset % ctor.BYTES_PER_ELEMENT !== 0 ||
    byteEnd > collection.buffer.byteLength
  ) {
    runtimePanic('runtime error: unsafe slice outside of the memory it views')
  }
  return new ctor(collection.buffer, byteOffset, length)
}

/**
 * arrayPointerFromIndexRef turns &slice[i] into a pointer to an N-element array
 * view. This models unsafe conversions such as (*[64]byte)(unsafe.Pointer(&b[0]))
 * for packages that immediately slice or index the resulting array pointer.
 */
export function arrayPointerFromIndexRef<T>(
  ref: VarRef<T>,
  length: number,
  sourceElementByteSize = 1,
  targetElementByteSize = sourceElementByteSize,
  sourceElementKind?: NumericKind,
): VarRef<Slice<T> | T[] | Uint8Array> {
  const collection = ref.__goCollection as
    | Slice<T>
    | T[]
    | Uint8Array
    | undefined
  if (collection === undefined) {
    throw new Error(
      'unsafe array pointer requires an indexed collection reference',
    )
  }
  const index = ref.__goIndex ?? 0
  const typed = typedElements(collection)
  const view =
    targetElementByteSize === 1 && typed !== undefined ?
      typedMemoryView(typed, index, length, Uint8Array)
    : targetElementByteSize === 1 && sourceElementByteSize > 1 ?
      byteArrayFromAddress(
        indexByteAddress(
          collection,
          index,
          sourceElementByteSize,
          sourceElementKind,
        ),
        length,
      )
    : (goSlice(collection as any, index, index + length) as
        | Slice<T>
        | T[]
        | Uint8Array)
  return new ArrayPointer(ref, view as Slice<T> | T[] | Uint8Array)
}

/**
 * sliceToArrayPointer keeps element and whole-array writes in the slice backing.
 */
export function sliceToArrayPointer<T>(
  slice: Slice<T> | Uint8Array,
  length: number,
  typeHint: 'byte',
): VarRef<Uint8Array>
export function sliceToArrayPointer<T>(
  slice: Slice<T> | Uint8Array,
  length: number,
): VarRef<T[]>
export function sliceToArrayPointer<T>(
  slice: Slice<T> | Uint8Array,
  length: number,
  _typeHint?: string,
): VarRef<T[] | Uint8Array> {
  // The slice holds the whole array.
  if (len(slice) < length) {
    runtimePanic(
      `runtime error: cannot convert slice with length ${len(slice)} to array or pointer to array with length ${length}`,
    )
  }

  // A nil slice converts to a nil pointer, which the type leaves out, since
  // only a pointer to an array without elements can be nil.
  if (slice === null) return null! as VarRef<T[]>

  // A Go array is a JavaScript array, so a window is seen through a proxy
  // that reads and writes its backing array.
  let view = goSlice(slice as Slice<T>, 0, length, length) as T[] | Uint8Array
  if (view instanceof GoSlice) {
    const target: ArrayViewTarget<T> = Object.assign([], { __meta__: view })
    view = new Proxy(target, arrayViewProxyHandler)
  }

  // The pointer reads the view, and storing an array copies into it.
  return length === 0 ?
      varRef(view)
    : (new ArrayPointer(indexRef(slice as Slice<T>, 0), view) as VarRef<
        T[] | Uint8Array
      >)
}

// ArrayPointer is a pointer to an array that is a window on the elements of a
// slice or array from the one that element refers to on, whose address it has.
class ArrayPointer<T> implements VarRef<Slice<T> | T[] | Uint8Array> {
  readonly __isVarRef = true

  constructor(
    private readonly element: VarRef<T>,
    private readonly view: Slice<T> | T[] | Uint8Array,
  ) {}

  get value(): Slice<T> | T[] | Uint8Array {
    return this.view
  }

  set value(value: Slice<T> | T[] | Uint8Array) {
    copy(this.view as any, value as any)
  }

  get __goElementBacking(): object | undefined {
    return (this.element as { __goElementBacking?: object }).__goElementBacking
  }

  get __goElementIndex(): number | undefined {
    return (this.element as { __goElementIndex?: number }).__goElementIndex
  }
}

/**
 * indexAddress returns a stable synthetic address for an addressable slice or
 * array element.
 */
export function indexAddress<T>(
  collection: Slice<T> | T[] | Uint8Array,
  index: number,
): number {
  if (typeof collection === 'object' && collection !== null) {
    const view = byteLayoutHooks.pointer?.(collection, index)
    if (view !== undefined) return view.address
  }
  if (collection === null || collection === undefined) {
    runtimePanic('runtime error: index on nil or undefined collection')
  }

  let backing: object
  let backingIndex: number
  let length: number
  const typed = typedElements(collection)
  if (typed !== undefined) {
    backing = typed.buffer
    backingIndex = typed.byteOffset + index * typed.BYTES_PER_ELEMENT
    length = typed.length
  } else if (isComplexSlice(collection)) {
    backing = elementBacking(collection.__meta__.backing)
    backingIndex = elementBackingIndex(
      collection.__meta__.backing,
      collection.__meta__.offset + index,
    )
    length = collection.__meta__.length
  } else if (isArrayOrGoSlice(collection)) {
    backing = collection
    backingIndex = index
    length = collection.length
  } else {
    runtimePanic('runtime error: index on unsupported type')
  }

  if (index < 0 || index >= length) {
    outOfRangeIndex(index, length)
  }

  let base = addressBases.get(backing)
  if (base === undefined) {
    base = allocateAddress()
    addressBases.set(backing, base)
  }
  return base + backingIndex
}

function uintElementValue(value: unknown, byteSize: number): bigint {
  const bits = BigInt(byteSize * 8)
  if (typeof value === 'bigint') {
    return BigInt.asUintN(Number(bits), value)
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return BigInt.asUintN(Number(bits), BigInt(Math.trunc(value)))
  }
  return 0n
}

function uintElementResult(value: bigint, byteSize: number): number | bigint {
  const normalized = BigInt.asUintN(byteSize * 8, value)
  if (normalized <= BigInt(Number.MAX_SAFE_INTEGER)) {
    return Number(normalized)
  }
  return normalized
}

// knownAddressBase returns the address that backing has already, unless the
// kind of its values is given and its source does not know it.
function knownAddressBase(
  backing: object,
  kind?: NumericKind,
): number | undefined {
  const base = byteAddressBases.get(backing)
  if (base === undefined) return undefined
  const source = byteAddressSourceAt(base)
  if (source === undefined || (kind !== undefined && !source.typed)) {
    return undefined
  }
  return base
}

// byteAddressBase gives backing an address with the bytes of source.
function byteAddressBase(backing: object, source: ByteAddressSource): number {
  let base = byteAddressBases.get(backing)
  if (base === undefined) {
    base = allocateAddress()
    byteAddressBases.set(backing, base)
  }
  setByteAddressSource(base, source)
  return base
}

// bufferByteSource returns the bytes of an ArrayBuffer.
function bufferByteSource(buffer: ArrayBufferLike): ByteAddressSource {
  const bytes = new Uint8Array(buffer)
  return {
    typed: true,
    bytes,
    byteLength: bytes.length,
    getByte(offset: number): number {
      return bytes[offset]
    },
    setByte(offset: number, value: number): void {
      bytes[offset] = value
    },
  }
}

// numericByteSource returns the bytes of an array of numbers. Without their
// kind they are taken for unsigned integers, which lose the bits of others, so
// an address that knows the kind of its values keeps that source.
function numericByteSource(
  backing: unknown[],
  elementByteSize: number,
  kind?: NumericKind,
): ByteAddressSource {
  const byteSize = Math.max(1, Math.trunc(elementByteSize))
  if (kind !== undefined) {
    return {
      typed: true,
      numbers: backing,
      elementSize: byteSize,
      kind,
      get byteLength() {
        return backing.length * byteSize
      },
      getByte(offset: number): number {
        const element = backing[Math.trunc(offset / byteSize)]
        return numericByte(kind, element, offset % byteSize)
      },
      setByte(offset: number, value: number): void {
        const index = Math.trunc(offset / byteSize)
        backing[index] = withNumericByte(
          kind,
          backing[index],
          offset % byteSize,
          value,
        )
      },
    }
  }
  return {
    typed: false,
    numbers: backing,
    elementSize: byteSize,
    get byteLength() {
      return backing.length * byteSize
    },
    getByte(offset: number): number {
      const elementIndex = Math.trunc(offset / byteSize)
      const byteOffset = offset % byteSize
      const value = uintElementValue(backing[elementIndex], byteSize)
      return Number((value >> BigInt(byteOffset * 8)) & 0xffn)
    },
    setByte(offset: number, value: number): void {
      const elementIndex = Math.trunc(offset / byteSize)
      const byteOffset = offset % byteSize
      const shift = BigInt(byteOffset * 8)
      const mask = 0xffn << shift
      const current = uintElementValue(backing[elementIndex], byteSize)
      const next = (current & ~mask) | ((BigInt(value) & 0xffn) << shift)
      backing[elementIndex] = uintElementResult(next, byteSize)
    },
  }
}

/**
 * indexByteAddress returns a byte-addressed synthetic address for unsafe
 * uintptr arithmetic rooted at a slice or array element, whose bytes are those
 * of an integer unless elementKind names its kind.
 */
export function indexByteAddress<T>(
  collection: Slice<T> | T[] | Uint8Array,
  index: number,
  elementByteSize: number,
  elementKind?: NumericKind,
): number {
  if (typeof collection === 'object' && collection !== null) {
    const view = byteLayoutHooks.pointer?.(collection, index)
    if (view !== undefined) return view.address
  }
  if (collection === null || collection === undefined) {
    runtimePanic('runtime error: index on nil or undefined collection')
  }

  const typed = typedElements(collection)
  if (typed !== undefined) {
    if (index < 0 || index >= typed.length) {
      outOfRangeIndex(index, typed.length)
    }
    const base =
      byteLayoutHooks.partAddress?.(typed.buffer, typed.BYTES_PER_ELEMENT) ??
      knownAddressBase(typed.buffer) ??
      byteAddressBase(typed.buffer, bufferByteSource(typed.buffer))
    return base + typed.byteOffset + index * typed.BYTES_PER_ELEMENT
  }

  if (isComplexSlice(collection)) {
    if (index < 0 || index >= collection.__meta__.length) {
      outOfRangeIndex(index, collection.__meta__.length)
    }
    const backing = collection.__meta__.backing
    const byteSize = Math.max(1, Math.trunc(elementByteSize))
    const base =
      byteLayoutHooks.partAddress?.(backing, byteSize, elementKind) ??
      knownAddressBase(backing, elementKind) ??
      byteAddressBase(
        backing,
        numericByteSource(backing, byteSize, elementKind),
      )
    return base + (collection.__meta__.offset + index) * byteSize
  }

  if (isArrayOrGoSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    const byteSize = Math.max(1, Math.trunc(elementByteSize))
    const base =
      byteLayoutHooks.partAddress?.(collection, byteSize, elementKind) ??
      knownAddressBase(collection, elementKind) ??
      byteAddressBase(
        collection,
        numericByteSource(collection, byteSize, elementKind),
      )
    return base + index * byteSize
  }

  runtimePanic('runtime error: index on unsupported type')
}

/**
 * arrayPointerByteAddress returns the byte-addressed synthetic address of the
 * array a pointer refers to, which is the address of its first element, or 0
 * for a nil pointer, as uintptr(unsafe.Pointer(p)) is for a pointer p to a
 * non-empty array.
 */
export function arrayPointerByteAddress<T>(
  ref: VarRef<T[] | Uint8Array> | null,
  elementByteSize: number,
  elementKind?: NumericKind,
): number {
  if (ref === null) {
    return 0
  }
  const array = ref.value
  byteLayoutHooks.recordPointed!(ref, array)
  return indexByteAddress(array, 0, elementByteSize, elementKind)
}

/**
 * pointerByteAddress returns the byte-addressed synthetic address of the
 * value of the fixed-size numeric kind that ref refers to, or 0 for a nil
 * pointer, as uintptr(unsafe.Pointer(p)) is for a pointer p. The address of an
 * element reaches the other elements of its slice or array, and that of a
 * variable or field reaches its own bytes.
 */
export function pointerByteAddress(ref: unknown, kind: NumericKind): number {
  // A nil pointer is 0, and an address is the address itself.
  if (ref === null || ref === undefined) {
    return 0
  }

  // Any other token, such as the data pointer of a slice, keeps its identity.
  if (!isVarRef(ref)) {
    return ref as number
  }
  const size = numericKindSizes[kind]
  if (ref.__goCollection !== undefined) {
    return indexByteAddress(
      ref.__goCollection as Slice<unknown> | unknown[] | Uint8Array,
      ref.__goIndex ?? 0,
      size,
      kind,
    )
  }

  // A variable has an address of its own, and a field one in its struct.
  return byteLayoutHooks.address!(ref, kind)
}

// numericByte returns the little-endian byte at offset of a value of kind.
function numericByte(
  kind: NumericKind,
  value: unknown,
  offset: number,
): number {
  storeNumericBits(kind, value, byteBits)
  return byteBits.getUint8(numericKindSizes[kind] - 1 - offset)
}

// withNumericByte returns a value of kind with its byte at offset replaced.
function withNumericByte(
  kind: NumericKind,
  value: unknown,
  offset: number,
  byte: number,
): number | bigint {
  storeNumericBits(kind, value, byteBits)
  byteBits.setUint8(numericKindSizes[kind] - 1 - offset, byte)
  return loadNumericBits(kind, byteBits)
}

/**
 * unsafePointerRef resolves a byte-addressed synthetic unsafe pointer created
 * by indexByteAddress back to an addressable reference. Without kind, or
 * with uint8, the reference is to one byte. Otherwise it is to a value of the
 * fixed-size numeric kind, stored little-endian in the bytes at the address, as
 * (*uint32)(unsafe.Pointer(addr)) reads and writes in Go. A reference to a
 * value of another numeric kind, which from names, reads its bits.
 */
export function unsafePointerRef<T>(
  address: unknown,
  kind?: NumericKind,
  from?: NumericKind,
): VarRef<T> {
  // A pointer to a value of another kind refers to the bits of that value.
  if (kind !== undefined && from !== undefined && isVarRef(address)) {
    if (numericKindSizes[kind] === numericKindSizes[from]) {
      return unsafeNumericRef(address, from, kind)
    }
    address = pointerByteAddress(address, from)
  }

  // An unsafe.Pointer is a pointer whose layout the runtime may know, as one
  // by reflect's Value.UnsafePointer is, or else an address.
  if (typeof address === 'object' && address !== null) {
    if (kind !== undefined) {
      return byteLayoutHooks.view!(address, kind) as VarRef<T>
    }
    if (isVarRef(address)) return address as VarRef<T>
  }
  if (address === null) {
    runtimePanic(
      'runtime error: invalid memory address or nil pointer dereference',
    )
  }
  const size = kind === undefined ? 1 : numericKindSizes[kind]
  const numericAddress = Number(address as number | bigint)
  const source = byteAddressSourceAt(numericAddress)
  if (source === undefined) {
    throw new Error(
      'unsafe pointer dereference is not supported in JavaScript/TypeScript',
    )
  }
  const offset = numericAddress - byteAddressBaseAt(numericAddress)
  if (offset < 0 || offset + size > source.byteLength) {
    runtimePanic('runtime error: unsafe pointer address out of range')
  }
  if (kind !== undefined && source.load !== undefined) {
    return {
      get value(): T {
        return source.load!(offset, kind) as T
      },
      set value(value: T) {
        source.store!(offset, kind, value)
      },
      __isVarRef: true,
    }
  }
  if (kind === undefined || kind === 'uint8') {
    return {
      get value(): T {
        return source.getByte(offset) as T
      },
      set value(value: T) {
        source.setByte(offset, value as number)
      },
      __isVarRef: true,
    }
  }
  // numericBits is big-endian, so the byte of significance i sits at
  // position size-1-i.
  return {
    get value(): T {
      for (let i = 0; i < size; i++) {
        numericBits.setUint8(size - 1 - i, source.getByte(offset + i))
      }
      return loadNumericBits(kind) as T
    },
    set value(value: T) {
      storeNumericBits(kind, value)
      for (let i = 0; i < size; i++) {
        source.setByte(offset + i, numericBits.getUint8(size - 1 - i))
      }
    },
    __isVarRef: true,
  }
}

/** NumericKind is the Go name of a fixed-size integer or float kind. */
export type NumericKind =
  | 'int8'
  | 'int16'
  | 'int32'
  | 'int64'
  | 'uint8'
  | 'uint16'
  | 'uint32'
  | 'uint64'
  | 'float32'
  | 'float64'

// numericKindSizes holds the byte size of each fixed-size numeric kind.
const numericKindSizes: Record<NumericKind, number> = {
  int8: 1,
  uint8: 1,
  int16: 2,
  uint16: 2,
  int32: 4,
  uint32: 4,
  float32: 4,
  int64: 8,
  uint64: 8,
  float64: 8,
}

// numericBits holds the bits of one value being reinterpreted.
const numericBits = new DataView(new ArrayBuffer(8))

// byteBits holds the bits of the value that one byte is read from or written
// to, while numericBits collects the bytes of another value.
const byteBits = new DataView(new ArrayBuffer(8))

// storeNumericBits writes value of the given kind into bits.
function storeNumericBits(
  kind: NumericKind,
  value: unknown,
  bits = numericBits,
): void {
  switch (kind) {
    case 'int8':
      bits.setInt8(0, Number(value))
      break
    case 'uint8':
      bits.setUint8(0, Number(value))
      break
    case 'int16':
      bits.setInt16(0, Number(value))
      break
    case 'uint16':
      bits.setUint16(0, Number(value))
      break
    case 'int32':
      bits.setInt32(0, Number(value))
      break
    case 'uint32':
      bits.setUint32(0, Number(value))
      break
    case 'float32':
      bits.setFloat32(0, Number(value))
      break
    case 'int64':
      bits.setBigInt64(0, BigInt(value as bigint))
      break
    case 'uint64':
      bits.setBigUint64(0, BigInt(value as bigint))
      break
    case 'float64':
      bits.setFloat64(0, Number(value))
      break
  }
}

// loadNumericBits reads bits as a value of the given kind.
function loadNumericBits(
  kind: NumericKind,
  bits = numericBits,
): number | bigint {
  switch (kind) {
    case 'int8':
      return bits.getInt8(0)
    case 'uint8':
      return bits.getUint8(0)
    case 'int16':
      return bits.getInt16(0)
    case 'uint16':
      return bits.getUint16(0)
    case 'int32':
      return bits.getInt32(0)
    case 'uint32':
      return bits.getUint32(0)
    case 'float32':
      return bits.getFloat32(0)
    case 'int64':
      return bits.getBigInt64(0)
    case 'uint64':
      return bits.getBigUint64(0)
    case 'float64':
      return bits.getFloat64(0)
  }
}

/**
 * unsafeNumericRef returns a reference that reads and writes the variable
 * source, of numeric kind from, with its bits reinterpreted as the same-size
 * numeric kind to, as (*uint32)(unsafe.Pointer(&f)) does for a float32 f.
 */
export function unsafeNumericRef<T>(
  source: VarRef<unknown>,
  from: NumericKind,
  to: NumericKind,
): VarRef<T> {
  return {
    get value(): T {
      storeNumericBits(from, source.value)
      return loadNumericBits(to) as T
    },
    set value(value: T) {
      storeNumericBits(to, value)
      source.value = loadNumericBits(from)
    },
    __isVarRef: true,
  }
}

function byteArrayFromAddress(
  address: number | bigint,
  length: number,
): number[] {
  const start = Number(address)
  const target = new Array<number>(length)
  return new Proxy(target, {
    get(arrayTarget, prop, receiver) {
      const index = sliceIndexProperty(prop)
      if (index >= 0) {
        if (index >= length) {
          outOfRangeIndex(index, length)
        }
        return unsafePointerRef<number>(start + index).value
      }
      return Reflect.get(arrayTarget, prop, receiver)
    },
    set(arrayTarget, prop, value, receiver) {
      const index = sliceIndexProperty(prop)
      if (index >= 0) {
        if (index >= length) {
          outOfRangeIndex(index, length)
        }
        unsafePointerRef<number>(start + index).value = value
        return true
      }
      return Reflect.set(arrayTarget, prop, value, receiver)
    },
  })
}

/**
 * utf8SequenceShape returns the encoded size of the UTF-8 sequence that the
 * leading byte b0 starts and the accepted range of its second byte, as Go's
 * utf8 first and acceptRanges tables do. A byte that cannot lead a multibyte
 * sequence has size 1.
 */
export function utf8SequenceShape(
  b0: number,
): [size: number, lo: number, hi: number] {
  if (b0 >= 0xc2 && b0 <= 0xdf) {
    return [2, 0x80, 0xbf]
  }
  if (b0 >= 0xe0 && b0 <= 0xef) {
    return [3, b0 === 0xe0 ? 0xa0 : 0x80, b0 === 0xed ? 0x9f : 0xbf]
  }
  if (b0 >= 0xf0 && b0 <= 0xf4) {
    return [4, b0 === 0xf0 ? 0x90 : 0x80, b0 === 0xf4 ? 0x8f : 0xbf]
  }
  return [1, 0x80, 0xbf]
}

/**
 * decodeRune decodes the UTF-8 rune at offset i of p as Go's utf8.DecodeRune
 * does, returning the rune and its width in bytes. An invalid or incomplete
 * encoding is RuneError (U+FFFD) with width 1, and the end of p is RuneError
 * with width 0. The bytes from end on are not read.
 */
export function decodeRune(
  p: Uint8Array,
  i: number = 0,
  end: number = p.length,
): [number, number] {
  const n = end - i
  if (n < 1) {
    return [0xfffd, 0]
  }
  const b0 = p[i]
  if (b0 < 0x80) {
    return [b0, 1]
  }
  const [size, lo, hi] = utf8SequenceShape(b0)
  if (size === 1 || n < size) {
    return [0xfffd, 1]
  }
  const b1 = p[i + 1]
  if (b1 < lo || b1 > hi) {
    return [0xfffd, 1]
  }
  // The leading byte carries 7 - size payload bits.
  let r = ((b0 & (0x7f >> size)) << 6) | (b1 & 0x3f)
  for (let k = 2; k < size; k++) {
    const b = p[i + k]
    if (b < 0x80 || b > 0xbf) {
      return [0xfffd, 1]
    }
    r = (r << 6) | (b & 0x3f)
  }
  return [r, size]
}

/**
 * decodeRuneInString decodes the UTF-8 rune at byte offset i of a Go string,
 * as utf8.DecodeRuneInString does, returning the rune and its width.
 */
export function decodeRuneInString(
  str: string,
  i: number = 0,
): [number, number] {
  // No bytes are an error of width zero, and an ASCII byte is its rune.
  const n = str.length - i
  if (n < 1) {
    return [0xfffd, 0]
  }
  const b0 = str.charCodeAt(i)
  if (b0 < 0x80) {
    return [b0, 1]
  }

  // The size of the sequence and the range of its second byte follow from
  // the leading byte, as in utf8SequenceShape, inlined to avoid allocating.
  let size: number
  let lo = 0x80
  let hi = 0xbf
  if (b0 >= 0xc2 && b0 <= 0xdf) {
    size = 2
  } else if (b0 >= 0xe0 && b0 <= 0xef) {
    size = 3
    if (b0 === 0xe0) lo = 0xa0
    else if (b0 === 0xed) hi = 0x9f
  } else if (b0 >= 0xf0 && b0 <= 0xf4) {
    size = 4
    if (b0 === 0xf0) lo = 0x90
    else if (b0 === 0xf4) hi = 0x8f
  } else {
    return [0xfffd, 1]
  }

  // A sequence cut short or with a second byte out of range is an error.
  if (n < size) {
    return [0xfffd, 1]
  }
  const b1 = str.charCodeAt(i + 1)
  if (b1 < lo || b1 > hi) {
    return [0xfffd, 1]
  }

  // The rest of the bytes must be continuation bytes.
  let r = ((b0 & (0x7f >> size)) << 6) | (b1 & 0x3f)
  for (let k = 2; k < size; k++) {
    const b = str.charCodeAt(i + k)
    if (b < 0x80 || b > 0xbf) {
      return [0xfffd, 1]
    }
    r = (r << 6) | (b & 0x3f)
  }
  return [r, size]
}

/**
 * stringToRunes returns the runes of a Go string, as []rune(s) does.
 */
export const stringToRunes = (str: string): number[] => {
  // ASCII bytes are their runes, and other runes are decoded.
  str = str.toString()
  const runes: number[] = []
  for (let i = 0; i < str.length; ) {
    const c = str.charCodeAt(i)
    if (c < 0x80) {
      runes.push(c)
      i++
      continue
    }
    const [r, size] = decodeRuneInString(str, i)
    runes.push(r)
    i += size
  }
  return runes
}

/**
 * rangeString returns UTF-8 byte offsets and rune values for string iteration.
 */
export const rangeString = (str: string): Array<[number, number]> => {
  const pairs: Array<[number, number]> = []
  for (const runes = new StringRunes(str.toString()); runes.next(); ) {
    pairs.push([runes.index, runes.rune])
  }
  return pairs
}

/**
 * StringRunes steps through the runes of a Go string as a range loop over the
 * string does: each call of next moves to the next rune, setting index to its
 * byte offset and rune to its value, and returns false at the end. An ASCII
 * byte, the common case, is its own rune, so stepping over it allocates
 * nothing; other runes are decoded from their bytes.
 */
export class StringRunes {
  index = 0
  rune = 0
  // pos is the byte offset of the next rune.
  private pos = 0

  constructor(private readonly str: string) {}

  next(): boolean {
    // The string ends after its last byte.
    const str = this.str
    const pos = this.pos
    if (pos >= str.length) {
      return false
    }
    this.index = pos

    // An ASCII byte is its own rune, and any other byte starts a sequence.
    const c = str.charCodeAt(pos)
    if (c < 0x80) {
      this.rune = c
      this.pos = pos + 1
      return true
    }
    const [r, size] = decodeRuneInString(str, pos)
    this.rune = r
    this.pos = pos + size
    return true
  }
}

/**
 * stringRunes returns a StringRunes for a range loop over str.
 */
export function stringRunes(str: string): StringRunes {
  return new StringRunes(str)
}

/**
 * stringToRune returns the first rune, or zero for an empty string.
 */
export const stringToRune = (str: string): number => {
  // An empty string has no rune.
  str = str.toString()
  if (str.length === 0) {
    return 0
  }
  return decodeRuneInString(str, 0)[0]
}

/**
 * runesToString encodes Unicode scalar values, replacing invalid runes with U+FFFD.
 */
export const runesToString = (runes: Slice<number>): string => {
  // A nil or empty slice is the empty string.
  if (!runes?.length) {
    return ''
  }

  // The runes are read from the window of the slice, without an iterator.
  const { backing, offset, length } = sliceRange(runes)
  let out = ''
  for (let i = 0; i < length; i++) {
    out += runeToString(backing[offset + i])
  }
  return out
}

// runeToString converts an integer to a string as Go's string(r) does: a
// Unicode scalar value becomes its UTF-8 encoding, and a negative,
// out-of-range, or surrogate value becomes U+FFFD (utf8.RuneError). r is a
// bigint for a 64-bit integer type.
export function runeToString(r: number | bigint): string {
  // A value that is not a Unicode scalar value becomes U+FFFD.
  let n = Number(r)
  if (
    n < 0 ||
    n > 0x10ffff ||
    (n >= 0xd800 && n <= 0xdfff) ||
    !Number.isFinite(n)
  ) {
    n = 0xfffd
  }

  // The rune is encoded as one to four UTF-8 bytes.
  if (n < 0x80) {
    return String.fromCharCode(n)
  }
  if (n < 0x800) {
    return String.fromCharCode(0xc0 | (n >> 6), 0x80 | (n & 0x3f))
  }
  if (n < 0x10000) {
    return String.fromCharCode(
      0xe0 | (n >> 12),
      0x80 | ((n >> 6) & 0x3f),
      0x80 | (n & 0x3f),
    )
  }
  return String.fromCharCode(
    0xf0 | (n >> 18),
    0x80 | ((n >> 12) & 0x3f),
    0x80 | ((n >> 6) & 0x3f),
    0x80 | (n & 0x3f),
  )
}

/**
 * byte truncates a number to its low eight bits.
 */
export const byte = (n: number): number => {
  return n & 0xff
}

/**
 * indexString reads a Go string byte with bounds checks.
 */

/**
 * stringLen returns the Go byte length of a string.
 */

/**
 * sliceString slices a Go string by bytes.
 */
export const sliceString = (
  str: string,
  low?: number,
  high?: number,
): string => {
  // The bounds are in bytes, which are the string's characters.
  const text = str.toString()
  const length = text.length
  const actualLow = low === undefined ? 0 : low
  const actualHigh = high === undefined ? length : high

  checkSliceBounds(actualLow, actualHigh, undefined, length, text)
  return text.substring(actualLow, actualHigh)
}

// sliceStringEqual reports whether str[low:high] == other, as the compiler
// lowers that comparison, without making the substring. The bounds are
// checked as sliceString checks them.
export function sliceStringEqual(
  str: GoStringBytes,
  low: number | undefined,
  high: number | undefined,
  other: GoStringBytes,
): boolean {
  // A string held in bytes is sliced and compared as stringEqual compares it.
  if (typeof str !== 'string' || typeof other !== 'string') {
    return stringEqual(sliceStringOrBytes(str as string, low, high), other)
  }

  // The bounds are in bytes, which are the string's characters.
  const actualLow = low === undefined ? 0 : low
  const actualHigh = high === undefined ? str.length : high
  checkSliceBounds(actualLow, actualHigh, undefined, str.length, str)

  // The bytes are compared in place: one by one for a short string, as
  // that is faster than startsWith there.
  const length = other.length
  if (actualHigh - actualLow !== length) {
    return false
  }
  if (length > 16) {
    return str.startsWith(other, actualLow)
  }
  for (let i = 0; i < length; i++) {
    if (str.charCodeAt(actualLow + i) !== other.charCodeAt(i)) {
      return false
    }
  }
  return true
}

/** bytesFromHex decodes compiler-emitted constant byte arrays. */
export function bytesFromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2)
  for (let index = 0; index < bytes.length; index++) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16)
  }
  return bytes
}

// bytesFromBase64 decodes the base64 text of byte data compiled into the
// program, such as embedded files, which loads much faster than an array
// literal of the bytes and is about a third of its size.
export function bytesFromBase64(data: string): Uint8Array {
  // The native decoder is used where there is one.
  if (
    'fromBase64' in Uint8Array &&
    typeof Uint8Array.fromBase64 === 'function'
  ) {
    return Uint8Array.fromBase64(data) as Uint8Array
  }

  // Otherwise the data is decoded to a string with a character per byte.
  const binary = atob(data)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

// textBytesEncoder encodes the text of byte data compiled into the program.
let textBytesEncoder: TextEncoder | undefined

// bytesFromText returns the UTF-8 bytes of the text of byte data compiled into
// the program, such as embedded text files, which is smaller than base64 and
// compresses much better.
export function bytesFromText(text: string): Uint8Array {
  textBytesEncoder ??= new TextEncoder()
  return textBytesEncoder.encode(text)
}

/**
 * bytesToString encodes byte values as a Go string without losing invalid UTF-8.
 */
export const bytesToString = (
  bytes: Slice<number> | Uint8Array | string,
): string => {
  if (bytes === null) return ''
  if (typeof bytes === 'string') return bytes
  if (isTypedSlice(bytes)) return goStringFromBytes(bytes as Uint8Array)
  let byteArray: number[]
  if (isComplexSlice(bytes)) {
    byteArray = bytes.__meta__.backing.slice(
      bytes.__meta__.offset,
      bytes.__meta__.offset + bytes.__meta__.length,
    )
  } else {
    byteArray = bytes
  }
  return goStringFromBytes(Uint8Array.from(byteArray, (b) => b & 0xff))
}

export function stringEqual(
  left: GoStringBytes,
  right: GoStringBytes,
): boolean {
  // Two strings are equal when their bytes, their characters, are equal.
  if (typeof left === 'string' && typeof right === 'string') {
    return left === right
  }
  const leftBytes = goStringComparableBytes(left)
  const rightBytes = goStringComparableBytes(right)
  if (leftBytes.length !== rightBytes.length) {
    return false
  }
  for (let i = 0; i < leftBytes.length; i++) {
    if (leftBytes[i] !== rightBytes[i]) {
      return false
    }
  }
  return true
}

export function stringCompare(
  left: GoStringBytes,
  right: GoStringBytes,
): number {
  // Go strings compare by their bytes, which are their character codes.
  if (typeof left === 'string' && typeof right === 'string') {
    return (
      left < right ? -1
      : left > right ? 1
      : 0
    )
  }

  // Byte slices compare by the bytes of their windows.
  if (typeof left !== 'string' && typeof right !== 'string') {
    const leftBytes = byteStringView(left)
    const rightBytes = byteStringView(right)
    const leftLen = leftBytes.length
    const rightLen = rightBytes.length
    const sharedLen = Math.min(leftLen, rightLen)
    for (let i = 0; i < sharedLen; i++) {
      const diff =
        (leftBytes.backing[leftBytes.offset + i] ?? 0) -
        (rightBytes.backing[rightBytes.offset + i] ?? 0)
      if (diff !== 0) {
        return diff
      }
    }
    return leftLen - rightLen
  }

  // A mix of strings and byte slices compares by their bytes.
  const leftBytes = goStringComparableBytes(left)
  const rightBytes = goStringComparableBytes(right)
  const sharedLen = Math.min(leftBytes.length, rightBytes.length)
  for (let i = 0; i < sharedLen; i++) {
    const diff = leftBytes[i] - rightBytes[i]
    if (diff !== 0) {
      return diff
    }
  }
  return leftBytes.length - rightBytes.length
}

type ByteStringView = {
  backing: ArrayLike<number>
  offset: number
  length: number
}

function byteStringView(value: GoStringBytes): ByteStringView {
  value = collectionValue(value) as GoStringBytes
  if (value === null || value === undefined) {
    return { backing: [], offset: 0, length: 0 }
  }
  if (value instanceof Uint8Array) {
    return { backing: value, offset: 0, length: value.length }
  }
  if (isArrayOrGoSlice(value)) {
    const meta = (value as SliceProxy<number>).__meta__
    if (meta !== undefined) {
      return {
        backing: meta.backing,
        offset: meta.offset,
        length: meta.length,
      }
    }
    return {
      backing: value as number[],
      offset: 0,
      length: (value as number[]).length,
    }
  }
  if (typeof value === 'string') {
    const bytes = goStringBytes(value)
    return { backing: bytes, offset: 0, length: bytes.length }
  }
  return { backing: [], offset: 0, length: 0 }
}

export type StringHeaderData = {
  kind: 'string'
  value: string
}

export function stringHeaderRef(s: VarRef<string>): VarRef<{
  Data: StringHeaderData
  Len: number
}> {
  return varRef({
    get Data(): StringHeaderData {
      return { kind: 'string', value: s.value }
    },
    set Data(_value: StringHeaderData) {},
    get Len(): number {
      return stringToBytes(s.value).length
    },
    set Len(_value: number) {},
  })
}

export function sliceHeaderRef(b: VarRef<Slice<number>>): VarRef<{
  Data: StringHeaderData | null
  Len: number
  Cap: number
}> {
  let data: StringHeaderData | null = null
  let length = 0
  let capacity = 0
  const refresh = () => {
    if (data === null) {
      return
    }
    const bytes = stringToBytes(data.value)
    const out = makeSlice<number>(length, Math.max(capacity, length), 'byte')
    if (out !== null) {
      copy(out, goSlice(bytes, 0, Math.min(length, bytes.length)))
    }
    b.value = out
  }
  return varRef({
    get Data(): StringHeaderData | null {
      return data
    },
    set Data(value: StringHeaderData | null) {
      data = value
      refresh()
    },
    get Len(): number {
      return length
    },
    set Len(value: number) {
      length = value
      refresh()
    },
    get Cap(): number {
      return capacity
    },
    set Cap(value: number) {
      capacity = value
      refresh()
    },
  })
}

/**
 * genericBytesOrStringToString converts values with a string or byte-slice constraint.
 */
export function genericBytesOrStringToString(
  value: string | import('./builtin.js').Bytes | null | undefined,
): string {
  if (value === null || value === undefined) {
    return ''
  }
  if (typeof value === 'string') {
    return value as string
  }
  return bytesToString(value)
}

// indexByteString indexes compiler-encoded byte constants without allocating a
// UTF-8 buffer. Each JavaScript code unit represents exactly one original byte.
export function indexByteString(value: string, index: number): number {
  if (index < 0 || index >= value.length) outOfRangeIndex(index, value.length)
  return value.charCodeAt(index)
}

/**
 * indexStringOrBytes reads one string or slice byte with Go bounds checks.
 */
export function indexStringOrBytes(
  value: string | import('./builtin.js').Bytes,
  index: number,
): number {
  if (typeof value === 'string') {
    return indexString(value, index)
  } else if (value instanceof Uint8Array) {
    if (index < 0 || index >= value.length) {
      outOfRangeIndex(index, value.length)
    }
    return value[index]
  } else if (value === null) {
    outOfRangeIndex(index, 0)
  } else {
    const length = len(value)
    if (index < 0 || index >= length) {
      outOfRangeIndex(index, length)
    }
    return arrayIndex(value as any, index) as number
  }
}

/**
 * sliceStringOrBytes slices strings by byte and slices by element; max applies only to slices.
 */
export function sliceStringOrBytes<
  T extends string | import('./builtin.js').Bytes,
>(value: T, low?: number, high?: number, max?: number): T {
  if (typeof value === 'string') {
    return sliceString(value, low, high) as T
  } else {
    return goSlice(value as Slice<number>, low, high, max) as T
  }
}
