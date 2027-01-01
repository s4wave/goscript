import {
  goSliceMarker,
  isTypedNilValue,
  isTypedSlice,
  typedSliceConstructors,
  typedSliceHintNames,
  type TypedSlice,
  type TypedSliceConstructor,
} from '../type.js'
import { runtimePanic } from '../panic.js'
import type { NumericKind } from '../slice.js'
import { allocatedAddressNear, isVarRef } from '../varRef.js'

// sliceMeta returns the window of a slice proxy, or of an array with one, or
// undefined for a plain array.
export function sliceMeta(slice: object): GoSliceObject<any> | undefined {
  // The slice proxy handlers answer __meta__ before any other property.
  return (slice as { __meta__?: GoSliceObject<any> }).__meta__
}

// SliceRange is the window of a slice or array for a range loop over it.
export interface SliceRange<T> {
  backing: ArrayLike<T>
  offset: number
  length: number
}

export const emptySliceRange: SliceRange<any> = {
  backing: [],
  offset: 0,
  length: 0,
}

/**
 * sliceRange returns the backing array, offset and length of a slice or
 * array, so that a range loop over it reads its elements directly, with the
 * length fixed when the loop starts, as in Go.
 */
export function sliceRange<T>(
  slice: Slice<T> | T[] | null | undefined,
): SliceRange<T>
export function sliceRange(
  slice: TypedSlice | null | undefined,
): SliceRange<number>
export function sliceRange<T>(
  slice: Slice<T> | TypedSlice | null | undefined,
): SliceRange<T> | SliceRange<number> {
  // A window object is its own window, and a plain array is a window over
  // itself. They are handled here, in a function small enough for engines
  // to inline, which also lets them avoid allocating the window of an array.
  if (slice instanceof GoSlice) {
    return slice
  }
  if (Array.isArray(slice) && (slice as any).__meta__ === undefined) {
    return { backing: slice, offset: 0, length: slice.length }
  }
  return sliceRangeSlow(slice)
}

// sliceRangeSlow is sliceRange for nil, typed and proxied slices.
export function sliceRangeSlow<T>(
  slice: Slice<T> | TypedSlice | null | undefined,
): SliceRange<T> | SliceRange<number> {
  // A nil slice has no elements.
  if (slice === null || slice === undefined) {
    return emptySliceRange
  }

  // A window object is its own window, tested first without reading
  // __meta__ (see sliceLen).
  if (slice instanceof GoSlice) {
    return slice
  }

  // A typed slice is a view of exactly its elements, and so a window over
  // itself, with or without spare capacity.
  if (isTypedSlice(slice)) {
    return { backing: slice, offset: 0, length: slice.length }
  }

  // A slice proxy has its window, and a plain array is a window over itself.
  const meta = sliceMeta(slice)
  if (meta !== undefined) {
    return meta
  }
  return { backing: slice, offset: 0, length: slice.length }
}

/**
 * GoSliceObject describes a slice window and its shared backing array.
 */
export interface GoSliceObject<T> {
  backing: T[]
  offset: number
  length: number
  capacity: number
  target?: T[] // Materialized proxy target for JS array operations
}

export const addressBases = new WeakMap<object, number>()
export const byteAddressBases = new WeakMap<object, number>()

// byteAddressSources holds the source of the addresses around each allocated
// address, with the address of its first byte.
const byteAddressSources = new globalThis.Map<
  number,
  { base: number; source: ByteAddressSource | WeakRef<ByteAddressSource> }
>()

/** ByteAddressSource reads and writes the bytes of storage with an address. */
export interface ByteAddressSource {
  // typed reports whether the source knows the kind of the values it holds,
  // rather than taking them for integers.
  readonly typed: boolean
  readonly byteLength: number
  getByte(offset: number): number
  setByte(offset: number, value: number): void
  // load and store read and write a value of a numeric kind as a whole.
  load?(offset: number, kind: NumericKind): unknown
  store?(offset: number, kind: NumericKind, value: unknown): void
  // bytes is the storage of a source that is an ArrayBuffer.
  readonly bytes?: Uint8Array
  // numbers is the array of numbers of a source that is one, with their size
  // and kind.
  readonly numbers?: unknown[]
  readonly elementSize?: number
  readonly kind?: NumericKind
}

/** setByteAddressSource sets the source whose first byte has the address base. */
export function setByteAddressSource(
  base: number,
  source: ByteAddressSource | WeakRef<ByteAddressSource>,
): void {
  byteAddressSources.set(allocatedAddressNear(base), { base, source })
}

/**
 * byteAddressSourceAt returns the source that an address is in or next to, or
 * undefined for an address of no storage that is still reachable.
 */
export function byteAddressSourceAt(
  address: number,
): ByteAddressSource | undefined {
  const source = byteAddressSources.get(allocatedAddressNear(address))?.source
  return source instanceof WeakRef ? source.deref() : source
}

/** byteAddressBaseAt returns the address of the first byte of that source. */
export function byteAddressBaseAt(address: number): number {
  return byteAddressSources.get(allocatedAddressNear(address))?.base ?? 0
}

/** forgetByteAddressSource forgets a source that is not reachable any more. */
export function forgetByteAddressSource(base: number): void {
  if (byteAddressSourceAt(base) === undefined)
    byteAddressSources.delete(allocatedAddressNear(base))
}

/**
 * GoSlice is a Go slice that does not cover its whole backing array: a window
 * of offset, length and capacity on it. It is its own slice metadata, so the
 * runtime reads the window as a plain property rather than through a proxy
 * trap. It is not a JavaScript array: code reads and writes its elements
 * through the runtime helpers, and its iterator and common array methods
 * read its window.
 */
export class GoSlice<T> {
  readonly [goSliceMarker] = true
  target?: T[]
  constructor(
    public backing: T[],
    public offset: number,
    public length: number,
    public capacity: number,
  ) {}

  public appendOneInPlace(value: T): Slice<T> | undefined {
    if (this.length >= this.capacity) {
      return undefined
    }
    this.backing[this.offset + this.length] = value
    return sliceProxyFromBacking(
      this.backing,
      this.offset,
      this.length + 1,
      this.capacity,
    )
  }

  get __meta__(): GoSliceObject<T> {
    return this
  }

  *[Symbol.iterator](): IterableIterator<T> {
    for (let i = 0; i < this.length; i++) {
      yield this.backing[this.offset + i]
    }
  }

  // window returns a copy of the elements of the slice, as a plain array
  // also when its backing array is a typed array.
  window(): T[] {
    const end = this.offset + this.length
    return isTypedSlice(this.backing) ?
        (Array.from(this.backing.subarray(this.offset, end)) as T[])
      : this.backing.slice(this.offset, end)
  }

  slice(start?: number, end?: number): T[] {
    return this.window().slice(start, end)
  }
  map<U>(f: (value: T, index: number, array: T[]) => U): U[] {
    return this.window().map(f)
  }
  filter(f: (value: T, index: number, array: T[]) => unknown): T[] {
    return this.window().filter(f)
  }
  forEach(f: (value: T, index: number, array: T[]) => void): void {
    this.window().forEach(f)
  }
  reduce<U>(f: (acc: U, value: T, index: number, array: T[]) => U, init: U): U {
    return this.window().reduce(f, init)
  }
  indexOf(value: T): number {
    return this.window().indexOf(value)
  }
  includes(value: T): boolean {
    return this.window().includes(value)
  }
  join(sep?: string): string {
    return this.window().join(sep)
  }
  every(f: (value: T, index: number, array: T[]) => unknown): boolean {
    return this.window().every(f)
  }
  some(f: (value: T, index: number, array: T[]) => unknown): boolean {
    return this.window().some(f)
  }

  // sort sorts the window in place, as Array.prototype.sort does.
  sort(compare?: (a: T, b: T) => number): this {
    // The window is sorted as a copy and written back.
    const sorted = this.window().sort(compare)
    for (let i = 0; i < sorted.length; i++) {
      this.backing[this.offset + i] = sorted[i]
    }
    return this
  }
}

// sliceElems returns the array that holds the elements of a slice: the
// backing array of a window, or the slice itself.
export function sliceElems(slice: any): any[] {
  // A window object, a typed slice and a plain array are handled here, in a
  // function small enough for engines to inline into element stores.
  if (slice instanceof GoSlice) {
    return slice.backing
  }
  if (ArrayBuffer.isView(slice)) {
    return slice as unknown as any[]
  }
  if (Array.isArray(slice) && (slice as any).__meta__ === undefined) {
    return slice
  }
  return sliceElemsSlow(slice)
}

// sliceElemsSlow is sliceElems for nil and proxied slices.
export function sliceElemsSlow(slice: any): any[] {
  // A typed slice is a view of exactly its elements.
  if (isTypedSlice(slice)) {
    return slice as ArrayLike<number> as any[]
  }
  const meta = slice === null ? undefined : sliceMeta(slice)
  return meta !== undefined ? meta.backing : slice
}

// sliceSlot returns the index in sliceElems(slice) of element index of the
// slice, which it checks against the slice's length.
export function sliceSlot(slice: any, index: number): number {
  // An index in range of a window object, a typed slice or a plain array is
  // handled here, in a function small enough for engines to inline;
  // sliceSlotSlow handles the other slices and panics.
  if (slice instanceof GoSlice) {
    if (index >= 0 && index < slice.length) {
      return slice.offset + index
    }
  } else if (ArrayBuffer.isView(slice)) {
    if (index >= 0 && index < (slice as TypedSlice).length) {
      return index
    }
  } else if (Array.isArray(slice) && (slice as any).__meta__ === undefined) {
    if (index >= 0 && index < slice.length) {
      return index
    }
  }
  return sliceSlotSlow(slice, index)
}

// sliceSlotSlow is sliceSlot for the slices and indexes that its fast path
// does not handle.
export function sliceSlotSlow(slice: any, index: number): number {
  // A nil slice has no elements.
  if (slice === null || slice === undefined) {
    outOfRangeIndex(index, 0)
  }

  // A typed slice is a view of exactly its elements, and a window offsets
  // the index into its backing array.
  if (isTypedSlice(slice)) {
    if (index < 0 || index >= slice.length) {
      outOfRangeIndex(index, slice.length)
    }
    return index
  }
  const meta = sliceMeta(slice)
  const length = meta !== undefined ? meta.length : slice.length
  if (index < 0 || index >= length) {
    outOfRangeIndex(index, length)
  }
  return meta !== undefined ? meta.offset + index : index
}

// windowSlot returns the index in window.backing of element index of a slice
// whose window a loop read once (see sliceRange), which it checks against the
// window's length.
export function windowSlot(window: SliceRange<any>, index: number): number {
  // An index outside the window panics, as in Go.
  if (index < 0 || index >= window.length) {
    outOfRangeIndex(index, window.length)
  }
  return window.offset + index
}

// isArrayOrGoSlice reports whether value is a JavaScript array or a GoSlice,
// the values that slices and arrays are represented by.
export function isArrayOrGoSlice(
  value: unknown,
): value is any[] | SliceProxy<any> {
  return Array.isArray(value) || value instanceof GoSlice
}

/**
 * SliceProxy exposes a shared backing window through array operations.
 */
export type SliceProxy<T> = GoSlice<T>

/**
 * TypedSlice is the JavaScript typed array that holds a Go slice of
 * fixed-size numeric elements: Uint8Array for []byte, and Int8Array,
 * Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array or
 * Float64Array for []int8, []int16, []uint16, []int32, []uint32, []float32 or
 * []float64. Storing an element then wraps integers and rounds float32 as Go
 * does, and the slice's memory can be viewed as bytes without copying.
 * int, uint, uintptr, int64 and uint64 have no such array: int and uint hold
 * 53-bit numbers, and 64-bit values are bigints.
 *
 * Such slices follow the representation of other slices: a slice that
 * covers its whole backing array is the typed array, and any other is a
 * GoSlice window on it, which is cheap to make, as each append in place
 * makes one. A byte slice is instead always a view of exactly its elements,
 * a subarray of its backing array that carries its window as __meta__ when
 * it has spare capacity, since byte strings and I/O pass byte slices to
 * JavaScript APIs as they are.
 */
/**
 * typedSliceConstructor returns the typed array that holds slices of the
 * elements a compiler type hint names, or undefined for other elements.
 */
export function typedSliceConstructor(
  typeHint: string | undefined,
): TypedSliceConstructor | undefined {
  return typeHint === undefined ? undefined : typedSliceConstructors[typeHint]
}

/**
 * typedSliceOf returns a typed array of ctor holding values, for a slice
 * literal or the packed arguments of a variadic call. Filling a typed array
 * of the length is about twice as fast as making it from an array.
 */
export function typedSliceOf(
  ctor: TypedSliceConstructor,
  values: number[],
): TypedSlice {
  const out = new ctor(values.length)
  for (let i = 0; i < values.length; i++) {
    out[i] = values[i]
  }
  return out
}

/**
 * typedSliceHintOf returns the type hint of the typed array that holds a
 * slice, for making another slice of its kind, or undefined for a slice held
 * otherwise.
 */
export function typedSliceHintOf(slice: unknown): string | undefined {
  const elements = typedElements(slice)
  return elements === undefined ? undefined : (
      typedSliceHintNames.get(elements.constructor)
    )
}

/**
 * typedElements returns the typed array that views exactly the elements of a
 * slice held in a typed array, whether it is the typed array or a window on
 * one, or undefined for a slice held otherwise.
 */
export function typedElements(slice: unknown): TypedSlice | undefined {
  if (slice instanceof GoSlice) {
    const backing: unknown = slice.backing
    return isTypedSlice(backing) ?
        backing.subarray(slice.offset, slice.offset + slice.length)
      : undefined
  }
  return isTypedSlice(slice) ? slice : undefined
}

/**
 * TypedSliceHint marks an append whose result elements are held in typed
 * arrays of ctor, so that the result keeps that representation even when the
 * destination is nil or held in a plain array. The compiler passes it as a
 * trailing argument, as it does byteSliceHint for bytes; no Go value is one.
 */
export class TypedSliceHint {
  constructor(readonly ctor: TypedSliceConstructor) {}
}

/**
 * typedSliceHints holds the append hint of each typed element kind other than
 * bytes, by its compiler type hint.
 */
export const typedSliceHints = {
  int8: new TypedSliceHint(Int8Array),
  int16: new TypedSliceHint(Int16Array),
  uint16: new TypedSliceHint(Uint16Array),
  int32: new TypedSliceHint(Int32Array),
  uint32: new TypedSliceHint(Uint32Array),
  float32: new TypedSliceHint(Float32Array),
  float64: new TypedSliceHint(Float64Array),
} as const

export type TypedSliceMeta = Omit<GoSliceObject<number>, 'backing'> & {
  backing: TypedSlice
}

export type TypedSliceWindow = TypedSlice & {
  __meta__?: TypedSliceMeta
}

export function sliceIndexProperty(prop: string | symbol): number {
  if (typeof prop !== 'string' || prop.length === 0) {
    return -1
  }
  let index = 0
  for (let i = 0; i < prop.length; i++) {
    const digit = prop.charCodeAt(i) - 48
    if (digit < 0 || digit > 9) {
      return -1
    }
    index = index * 10 + digit
  }
  return index
}

/**
 * Slice represents an array-backed or byte-backed Go slice; null is nil.
 */
export type Slice<T> =
  | T[]
  | SliceProxy<T>
  | null
  | (T extends number ? TypedSlice : never)

// outOfRangeIndex panics with Go's index-out-of-range runtime message. Go omits
// the "with length" suffix for negative indices and includes it otherwise, so
// callers route every element bounds failure through here to stay byte-faithful.
export function outOfRangeIndex(index: number, length: number): never {
  if (index < 0) {
    runtimePanic(`runtime error: index out of range [${index}]`)
  }
  runtimePanic(
    `runtime error: index out of range [${index}] with length ${length}`,
  )
}

// ArrayViewTarget is the target of an array view proxy: an empty array that
// holds the window the view reads and writes.
export type ArrayViewTarget<T> = T[] & { __meta__: GoSliceObject<T> }

// sliceProxyOwnTraps describe the elements of a slice proxy as own
// properties of it, read from its window, since its target holds none.
export const sliceProxyOwnTraps = {
  getOwnPropertyDescriptor(
    target: ArrayViewTarget<any>,
    prop: string | symbol,
  ): PropertyDescriptor | undefined {
    const meta = target.__meta__
    const index = sliceIndexProperty(prop)
    if (index >= 0 && index < meta.length) {
      return {
        value: meta.backing[meta.offset + index],
        writable: true,
        enumerable: true,
        configurable: true,
      }
    }
    return Reflect.getOwnPropertyDescriptor(target, prop)
  },
  has(target: ArrayViewTarget<any>, prop: string | symbol): boolean {
    const index = sliceIndexProperty(prop)
    if (index >= 0) {
      return index < target.__meta__.length
    }
    return Reflect.has(target, prop)
  },
  ownKeys(target: ArrayViewTarget<any>): (string | symbol)[] {
    const keys: (string | symbol)[] = []
    for (let i = 0; i < target.__meta__.length; i++) {
      keys.push(String(i))
    }
    for (const key of Reflect.ownKeys(target)) {
      if (sliceIndexProperty(key) < 0) {
        keys.push(key)
      }
    }
    return keys
  },
}

// arrayViewProxyHandler is the handler of the array views that
// sliceToArrayPointer makes. Indexes read and write the window's part of its
// backing array.
export const arrayViewProxyHandler: ProxyHandler<ArrayViewTarget<any>> = {
  ...sliceProxyOwnTraps,
  get(target, prop, receiver) {
    // The window answers for itself before any other property.
    const meta = target.__meta__
    if (prop === '__meta__') {
      return meta
    }

    // An index reads the backing array, inside the length only.
    const index = sliceIndexProperty(prop)
    if (index >= 0) {
      if (index < meta.length) {
        return meta.backing[meta.offset + index]
      }
      outOfRangeIndex(index, meta.length)
    }

    // The length is the window's.
    if (prop === 'length') {
      return meta.length
    }

    // Sorting works on the window, not the target.
    if (prop === 'sort') {
      return sliceProxySortMethod(meta, receiver as SliceProxy<any>)
    }

    // So do the methods that iterate.
    if (
      prop === 'slice' ||
      prop === 'map' ||
      prop === 'filter' ||
      prop === 'reduce' ||
      prop === 'forEach' ||
      prop === Symbol.iterator
    ) {
      return sliceProxyBackingMethod(meta, prop)
    }

    return Reflect.get(target, prop)
  },

  set(target, prop, value): boolean {
    // An index writes the backing array, inside the length or at the length
    // when the capacity has room.
    const meta = target.__meta__
    const index = sliceIndexProperty(prop)
    if (index >= 0) {
      if (index < meta.length) {
        meta.backing[meta.offset + index] = value
        return true
      }
      if (index === meta.length && meta.length < meta.capacity) {
        meta.backing[meta.offset + index] = value
        meta.length++
        return true
      }
      outOfRangeIndex(index, meta.length)
    }

    // The length and the window are not assignable.
    if (prop === 'length' || prop === '__meta__') {
      return false
    }

    return Reflect.set(target, prop, value)
  },
}

export function sliceProxyBackingMethod<T>(
  meta: GoSliceObject<T>,
  prop: string | symbol,
): unknown {
  const backingSlice = meta.backing.slice(
    meta.offset,
    meta.offset + meta.length,
  )
  const method = Reflect.get(backingSlice, prop)
  if (typeof method === 'function') {
    return method.bind(backingSlice)
  }
  return method
}

// sliceProxySortMethod mutates only the backing window because sparse proxy targets
// have no numeric own properties for Array.prototype.sort to enumerate.
export function sliceProxySortMethod<T>(
  meta: GoSliceObject<T>,
  receiver: SliceProxy<T>,
): (compareFn?: (left: T, right: T) => number) => SliceProxy<T> {
  return (compareFn) => {
    const values = meta.backing.slice(meta.offset, meta.offset + meta.length)
    values.sort(compareFn)
    for (let i = 0; i < values.length; i++) {
      meta.backing[meta.offset + i] = values[i]
    }
    return receiver
  }
}

export function sliceProxyFromBacking<T>(
  backing: T[],
  offset: number,
  length: number,
  capacity: number,
): SliceProxy<T> {
  // Each slice is a window object of its own, even where it shares its
  // backing array with an earlier slice.
  return new GoSlice(backing, offset, length, capacity)
}

// asArray converts a slice to a JavaScript array.
export function asArray<T>(slice: Slice<T>): T[] {
  if (slice === null || slice === undefined) {
    return []
  }

  if (isTypedSlice(slice)) {
    return Array.from(slice) as T[]
  }

  if (isComplexSlice(slice)) {
    const result: T[] = []
    for (let i = 0; i < slice.__meta__.length; i++) {
      result.push(slice.__meta__.backing[slice.__meta__.offset + i])
    }
    return result
  }

  return slice
}

/**
 * checkArrayIndex returns the index of an element of an array of the given
 * length, panicking as Go does when it is out of range. The compiler reads
 * array elements by index with it, as every representation of an array
 * (a JS array, a typed array or an array view) indexes directly.
 */
export function checkArrayIndex(index: number, length: number): number {
  // An index in range is returned, and any other panics.
  if (index >= 0 && index < length) {
    return index
  }
  outOfRangeIndex(index, length)
}

/**
 * arrayIndex reads an array or slice element with Go bounds checks.
 */
export function arrayIndex<
  C extends
    | Slice<unknown>
    | SliceProxy<unknown>
    | unknown[]
    | TypedSlice
    | null
    | undefined,
>(collection: C, index: number): ArrayIndexValue<C> {
  // An index in range of a window object, a typed slice or a plain array is
  // read here, in a function small enough for engines to inline into hot
  // loops; arrayIndexSlow handles the other representations and panics.
  if (collection instanceof GoSlice) {
    if (index >= 0 && index < collection.length) {
      return collection.backing[collection.offset + index] as ArrayIndexValue<C>
    }
  } else if (ArrayBuffer.isView(collection)) {
    if (index >= 0 && index < (collection as TypedSlice).length) {
      return (collection as TypedSlice)[index] as ArrayIndexValue<C>
    }
  } else if (
    Array.isArray(collection) &&
    (collection as any).__meta__ === undefined
  ) {
    if (index >= 0 && index < collection.length) {
      return collection[index] as ArrayIndexValue<C>
    }
  }
  return arrayIndexSlow(collection, index)
}

/**
 * typedSliceIndex is arrayIndex for a slice whose element type is held in a
 * typed array (see TypedSlice), which the compiler knows from its type. It
 * tests that representation first, in one condition that engines optimize
 * well even where they do not inline it, and is otherwise arrayIndex.
 */
export function typedSliceIndex<
  C extends
    | Slice<unknown>
    | SliceProxy<unknown>
    | unknown[]
    | TypedSlice
    | null
    | undefined,
>(collection: C, index: number): ArrayIndexValue<C> {
  if (
    ArrayBuffer.isView(collection) &&
    index >= 0 &&
    index < (collection as TypedSlice).length
  ) {
    return (collection as TypedSlice)[index] as ArrayIndexValue<C>
  }
  return arrayIndex(collection, index)
}

/**
 * plainSliceIndex is arrayIndex for a slice whose element type is not held in
 * a typed array, which the compiler knows from its type, and which is then
 * usually a plain array, or else a window object. It tests those
 * representations first, a plain array in one condition that engines
 * optimize well even where they do not inline it, and is otherwise
 * arrayIndex.
 */
export function plainSliceIndex<
  C extends
    | Slice<unknown>
    | SliceProxy<unknown>
    | unknown[]
    | TypedSlice
    | null
    | undefined,
>(collection: C, index: number): ArrayIndexValue<C> {
  if (
    Array.isArray(collection) &&
    index >= 0 &&
    index < collection.length &&
    (collection as any).__meta__ === undefined
  ) {
    return collection[index] as ArrayIndexValue<C>
  }
  if (
    collection instanceof GoSlice &&
    index >= 0 &&
    index < collection.length
  ) {
    return collection.backing[collection.offset + index] as ArrayIndexValue<C>
  }
  return arrayIndex(collection, index)
}

// arrayIndexSlow is arrayIndex for the representations and indexes that its
// fast path does not handle.
export function arrayIndexSlow<
  C extends
    | Slice<unknown>
    | SliceProxy<unknown>
    | unknown[]
    | TypedSlice
    | null
    | undefined,
>(collection: C, index: number): ArrayIndexValue<C> {
  if (collection === null || collection === undefined) {
    outOfRangeIndex(index, 0)
  }

  // A window object and a plain array are the common cases, tested first
  // without reading __meta__ (see sliceLen).
  if (collection instanceof GoSlice) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return collection.backing[collection.offset + index] as ArrayIndexValue<C>
  }
  if (Array.isArray(collection) && (collection as any).__meta__ === undefined) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return collection[index] as ArrayIndexValue<C>
  }

  // A typed slice is a view of exactly its elements, so it is indexed
  // directly, also when it has a window.
  if (isTypedSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return collection[index] as ArrayIndexValue<C>
  }

  // A slice proxy reads its backing array.
  const meta = sliceMeta(collection)
  if (meta !== undefined) {
    if (index < 0 || index >= meta.length) {
      outOfRangeIndex(index, meta.length)
    }
    return meta.backing[meta.offset + index] as ArrayIndexValue<C>
  }
  if (isComplexSlice(collection)) {
    const length = collection.__meta__.length
    if (index < 0 || index >= length) {
      outOfRangeIndex(index, length)
    }
    return collection.__meta__.backing[
      collection.__meta__.offset + index
    ] as ArrayIndexValue<C>
  }
  if (isArrayOrGoSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return collection[index] as ArrayIndexValue<C>
  }
  runtimePanic('runtime error: index on unsupported type')
}

/**
 * indexRef returns an addressable reference to a slice or array element.
 */
export function collectionValue(value: unknown): unknown {
  if (isVarRef(value)) {
    return collectionValue(value.value)
  }
  if (isTypedNilValue(value)) {
    return null
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { __goType?: unknown }).__goType === 'string' &&
    '__goValue' in value
  ) {
    return collectionValue((value as { __goValue: unknown }).__goValue)
  }
  return value
}

// goStringBytes returns the bytes of a Go string, one per character.
export function goStringBytes(value: string): Uint8Array {
  const out = new Uint8Array(value.length)
  storeStringBytes(out, 0, value, value.length)
  return out
}

// storeStringBytes stores the first count bytes of a Go string in out from
// at on.
export function storeStringBytes(
  out: Uint8Array | number[],
  at: number,
  value: string,
  count: number,
): void {
  for (let i = 0; i < count; i++) {
    out[at + i] = value.charCodeAt(i) & 0xff
  }
}

// goStringFromBytes returns the Go string of bytes, one character per
// byte. ASCII bytes, the usual case, are decoded natively, which is fastest;
// others are converted in chunks, as spreading a large array is very slow.
export function goStringFromBytes(bytes: Uint8Array): string {
  // Longer ASCII bytes are decoded natively.
  let ascii = true
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] >= 0x80) {
      ascii = false
      break
    }
  }
  if (ascii && bytes.length > 16) {
    return sharedTextDecoder.decode(bytes)
  }

  // Other bytes are converted by character code, in one call if they fit.
  const chunkSize = 0x2000
  if (bytes.length <= chunkSize) {
    return Reflect.apply(String.fromCharCode, null, bytes) as string
  }

  // Many bytes are converted a chunk at a time.
  let out = ''
  for (let i = 0; i < bytes.length; i += chunkSize) {
    out += Reflect.apply(
      String.fromCharCode,
      null,
      bytes.subarray(i, i + chunkSize),
    ) as string
  }
  return out
}

/**
 * stringToBytes copies Go string bytes and preserves existing byte-array inputs.
 */
export function stringToBytes(
  s: string | import('../builtin.js').Bytes,
): Uint8Array {
  if (typeof s === 'string') {
    return goStringBytes(s)
  }
  if (s instanceof Uint8Array) {
    return s
  }
  if (s === null || s === undefined) {
    return new Uint8Array(0)
  }
  return new Uint8Array(isArrayOrGoSlice(s) ? s : [])
}

// Go strings are byte sequences. A leading U+FEFF is part of the text.
export const sharedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true })

export type ArrayIndexValue<C> =
  C extends TypedSlice ? number
  : C extends readonly (infer T)[] ? T
  : C extends SliceProxy<infer T> ? T
  : C extends null | undefined ? never
  : C extends Slice<infer T> ? T
  : any

export function isComplexSlice<T>(slice: unknown): slice is SliceProxy<T> {
  // sliceMeta reads the window of a proxy without its has trap. Testing
  // instanceof GoSlice first would slow down every test of a plain array.
  return (
    slice !== null &&
    typeof slice === 'object' &&
    sliceMeta(slice) !== undefined
  )
}

export const indexString = (
  str: string | import('../builtin.js').Bytes,
  index: number,
): number => {
  // A string's bytes are its character codes, and a fractional index reads
  // them as a byte slice does.
  if (typeof str === 'string') {
    if (index < 0 || index >= str.length) {
      outOfRangeIndex(index, str.length)
    }
    return Number.isInteger(index) ?
        str.charCodeAt(index)
      : goStringBytes(str)[index]
  }

  // A byte slice is read by its elements.
  if (str instanceof Uint8Array) {
    if (index < 0 || index >= str.length) {
      outOfRangeIndex(index, str.length)
    }
    return str[index]
  }

  // A nil value has no elements.
  if (str === null || str === undefined) {
    outOfRangeIndex(index, 0)
  }

  // An array is read directly, and a window through its backing array.
  if (index < 0 || index >= str.length) {
    outOfRangeIndex(index, str.length)
  }
  return str instanceof Uint8Array || Array.isArray(str) ?
      (str as ArrayLike<number>)[index]
    : (arrayIndex(str as any, index) as number)
}

export const stringLen = (str: string): number => {
  return str.length
}
