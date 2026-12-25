import {
  arrayValue,
  copyElement,
  generatedStructClass,
  isArrayValue,
  isMarkedAsStructValue,
  isTypedSlice,
  markAsStructValue,
  resolveTypeInfo,
  structValueTypeInfo,
  TypeKind,
  type StructTypeInfo,
  type TypedSlice,
  type TypedSliceConstructor,
} from '../type.js'
import { runtimePanic } from '../panic.js'
import {
  varRef,
  type VarRef,
} from '../varRef.js'
import {
  GoSlice,
  TypedSliceHint,
  arrayIndex,
  arrayViewProxyHandler,
  asArray,
  collectionValue,
  goStringBytes,
  isArrayOrGoSlice,
  outOfRangeIndex,
  sliceIndexProperty,
  sliceMeta,
  sliceProxyFromBacking,
  sliceRange,
  stringToBytes,
  typedElements,
  typedSliceConstructor,
  type ArrayViewTarget,
  type GoSliceObject,
  type Slice,
  type SliceProxy,
  type TypedSliceMeta,
  type TypedSliceWindow,
  isComplexSlice,
  indexString,
  stringLen,
} from './slice-core.js'

export function sliceToArray<T>(
  slice: Slice<T> | Uint8Array,
  length: number,
  typeHint?: string,
): T[] | Uint8Array {
  if (len(slice) < length) {
    runtimePanic(
      `runtime error: cannot convert slice with length ${len(slice)} to array or pointer to array with length ${length}`,
    )
  }
  if (typeHint === 'byte') {
    return arrayValue(
      new Uint8Array(asArray(slice as Slice<T>).slice(0, length) as number[]),
    )
  }
  return arrayValue(asArray(slice as Slice<T>).slice(0, length))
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

  // A Go array is a JavaScript array, so a window is seen through a proxy
  // that reads and writes its backing array.
  let view = goSlice(slice as Slice<T>, 0, length) as T[] | Uint8Array
  if (view instanceof GoSlice) {
    const target: ArrayViewTarget<T> = Object.assign([], { __meta__: view })
    view = new Proxy(target, arrayViewProxyHandler)
  }

  // The pointer reads the view, and storing an array copies into it.
  const ref = varRef(view)
  Object.defineProperty(ref, 'value', {
    get: () => view,
    set: (value: T[] | Uint8Array) => {
      copy(view as Slice<T>, value as Slice<T>)
    },
  })
  return ref
}

/**
 * isComplexSlice identifies slices with explicit backing-window metadata.
 */

export function normalizeSliceIndex(value: number | undefined): number | undefined {
  if (value === undefined) {
    return undefined
  }
  return Number(value)
}

// typedSliceMeta returns the window of a typed slice with spare capacity.
export function typedSliceMeta(slice: TypedSlice): TypedSliceMeta | undefined {
  return (slice as TypedSliceWindow).__meta__
}

/** checkTypedSliceBounds validates two-index slice bounds against capacity. */
export function checkTypedSliceBounds(
  low: number,
  high: number,
  capacity: number,
): void {
  if (low < 0 || high < low || low > capacity || high > capacity) {
    runtimePanic(
      `runtime error: slice bounds out of range [${low}:${high}] with capacity ${capacity}`,
    )
  }
}

// typedSliceView returns the slice of length elements at offset of a typed
// backing array, with the given capacity. A byte slice is a subarray, which
// carries its window when it has spare capacity; another slice is its backing
// array when it covers all of it, and a GoSlice window on it otherwise.
export function typedSliceView(
  backing: TypedSlice,
  offset: number,
  length: number,
  capacity: number,
): TypedSlice | GoSlice<number> {
  // A byte slice is a view of exactly its elements.
  if (backing instanceof Uint8Array) {
    return byteSliceView(backing, offset, length, capacity)
  }

  // Any other typed slice is held as a plain array is, by a window object
  // that reads and writes the typed array by index, as an array.
  if (offset === 0 && length === capacity && capacity === backing.length) {
    return backing
  }
  return new GoSlice(
    backing as ArrayLike<number> as number[],
    offset,
    length,
    capacity,
  )
}

// byteSliceView returns the byte slice of length bytes at offset of backing,
// with the given capacity, which a view with spare capacity carries as its
// window.
export function byteSliceView(
  backing: Uint8Array,
  offset: number,
  length: number,
  capacity: number,
): Uint8Array {
  const view = backing.subarray(offset, offset + length) as TypedSliceWindow &
    Uint8Array
  if (capacity !== length) {
    view.__meta__ = {
      backing,
      offset,
      length,
      capacity,
    }
  }
  return view
}

/**
 * isSliceProxy narrows slices with explicit backing-window metadata.
 */
export function isSliceProxy<T>(slice: Slice<T>): slice is SliceProxy<T> {
  return isComplexSlice(slice)
}

// hintedZero returns the zero value that a type hint of makeSlice names, or
// null for the types whose zero is nil, which have no hint.
function hintedZero(typeHint: string | undefined): unknown {
  switch (typeHint) {
    case 'number':
      return 0
    case 'bigint':
      return 0n
    case 'boolean':
      return false
    case 'string':
      return ''
    default:
      return null
  }
}

/**
 * makeSlice allocates a zero-initialized backing array with the requested length and capacity.
 */
export const makeSlice = <T>(
  length: number,
  capacity?: number,
  typeHint?: string,
  zeroFactory?: () => T,
): Slice<T> => {
  // Fixed-size numeric elements are held in a typed array, which is zero.
  const typed = typedSliceConstructor(typeHint)
  if (typed !== undefined) {
    return makeTypedSlice(typed, length, capacity) as Slice<T>
  }

  const actualCapacity = capacity === undefined ? length : capacity
  if (length < 0 || actualCapacity < 0 || length > actualCapacity) {
    runtimePanic(
      actualCapacity < 0 ?
        'runtime error: makeslice: cap out of range'
      : 'runtime error: makeslice: len out of range',
    )
  }

  // Go zero-initializes the whole backing array. Elements beyond len become
  // observable when a slice is resliced up to cap.
  const backingArr = new Array<T>(actualCapacity)
  if (zeroFactory === undefined) {
    backingArr.fill(hintedZero(typeHint) as T)
  } else {
    // Each element is a value of its own. The first struct prepares the float
    // fields of the structs made after it.
    for (let i = 0; i < actualCapacity; i++) {
      backingArr[i] = zeroFactory()
      if (i === 0) {
        prepareFloatFields(backingArr[0])
      }
    }
  }

  // A slice that covers its whole backing array is the array; any other is a
  // window on it.
  if (length === actualCapacity) {
    return backingArr as Slice<T>
  }
  return new GoSlice(backingArr, 0, length, actualCapacity)
}

// preparedStructs holds the struct classes whose float fields
// prepareFloatFields has prepared.
export const preparedStructs = new WeakSet<object>()

// prepareFloatFields stores a fraction, and then zero again, in each float
// field of zero, a zero struct, once per struct class. V8 then stores those
// fields of the structs of the class made later as doubles. Otherwise each
// of them holds the small integer 0, and the first fraction stored in a
// field changes the layout of the class, which moves every struct made
// before to the new layout when it is next used: about 200 ns per struct,
// seconds for the millions of structs of a GPU compute buffer.
export function prepareFloatFields(zero: unknown): void {
  // Only a struct class not prepared before is prepared.
  const ctor = (zero as { constructor?: unknown } | null)?.constructor
  if (typeof ctor !== 'function' || preparedStructs.has(ctor)) {
    return
  }
  preparedStructs.add(ctor)
  const info = resolveTypeInfo(structValueTypeInfo(zero))
  if (info === undefined || info.kind !== TypeKind.Struct) {
    return
  }

  // Float fields hold a fraction for a moment and nested structs are
  // prepared in turn.
  const fields = zero as Record<string, unknown>
  for (const field of (info as StructTypeInfo).fields) {
    const key = field.key ?? field.name
    const type = resolveTypeInfo(field.type)
    if (type?.kind === TypeKind.Basic && isFloatName(type.name)) {
      fields[key] = 0.5
      fields[key] = 0
    } else if (type?.kind === TypeKind.Struct) {
      prepareFloatFields(fields[key])
    }
  }
}

// isFloatName reports whether name is that of a float type.
export function isFloatName(name: string | undefined): boolean {
  return name === 'float32' || name === 'float64'
}

// makeTypedSlice makes a typed slice of length elements and the given
// capacity, held in a typed array of ctor.
export function makeTypedSlice(
  ctor: TypedSliceConstructor,
  length: number,
  capacity: number | undefined,
): TypedSlice | GoSlice<number> {
  // The length must be in range of the capacity.
  const actualCapacity = capacity === undefined ? length : capacity
  if (length < 0 || actualCapacity < 0 || length > actualCapacity) {
    runtimePanic(
      actualCapacity < 0 ?
        'runtime error: makeslice: cap out of range'
      : 'runtime error: makeslice: len out of range',
    )
  }

  // The typed array of the capacity is zero, as Go zeroes it.
  return typedSliceView(new ctor(actualCapacity), 0, length, actualCapacity)
}

/**
 * goSlice returns a shared view for s[low:high:max]. Omitted bounds use zero, length, and capacity.
 */
export function goSlice(
  s: TypedSlice,
  low?: number,
  high?: number,
  max?: number,
): Slice<number>
export function goSlice<T>(
  s: Slice<T>,
  low?: number,
  high?: number,
  max?: number,
): Slice<T>
export function goSlice<T>(
  s: Slice<T> | TypedSlice,
  low?: number,
  high?: number,
  max?: number,
): Slice<T> {
  s = collectionValue(s) as Slice<T> | TypedSlice
  low = normalizeSliceIndex(low)
  high = normalizeSliceIndex(high)
  max = normalizeSliceIndex(max)

  // A window object and a plain array without a window, the common cases,
  // are sliced by their windows when the bounds are in range, tested first
  // without reading __meta__ (see sliceLen).
  if (s instanceof GoSlice) {
    const sliced = sliceOfWindow(
      s.backing,
      s.offset,
      s.length,
      s.capacity,
      low,
      high,
      max,
    )
    if (sliced !== undefined) {
      return sliced
    }
  } else if (Array.isArray(s) && (s as any).__meta__ === undefined) {
    const sliced = sliceOfWindow(
      s as T[],
      0,
      s.length,
      s.length,
      low,
      high,
      max,
    )
    if (sliced !== undefined) {
      return sliced
    }
  }

  // A typed slice is sliced as a window on its backing array.
  if (isTypedSlice(s)) {
    return sliceTyped(s, low, high, max) as Slice<T>
  }

  // Handle nil slices - in Go, slicing a nil slice with valid bounds returns nil
  if (s === null || s === undefined) {
    low = low ?? 0
    high = high ?? 0

    if (low < 0 || high < low) {
      runtimePanic(`runtime error: slice bounds out of range [${low}:${high}]`)
    }

    if (low !== 0 || high !== 0) {
      runtimePanic(
        `runtime error: slice bounds out of range [:${high}] with capacity 0`,
      )
    }

    if (max !== undefined && max !== 0) {
      runtimePanic(
        `runtime error: slice bounds out of range [::${max}] with capacity 0`,
      )
    }

    return null as Slice<T>
  }

  const slen = len(s)
  low = low ?? 0
  high = high ?? slen

  if (low < 0 || high < low) {
    runtimePanic(`runtime error: slice bounds out of range [${low}:${high}]`)
  }

  // In Go, high can be up to capacity, not just length
  const scap = cap(s)
  if (high > scap) {
    runtimePanic(`Slice index out of range: ${high} > ${scap}`)
  }

  // A slice of a whole array shares its storage, but an array value's marker
  // must not make the slice itself copy like an array, so it gets a view.
  if (
    isArrayOrGoSlice(s) &&
    !isComplexSlice(s) &&
    !isArrayValue(s) &&
    low === 0 &&
    high === s.length &&
    max === undefined
  ) {
    return s
  }

  let backing: T[]
  let oldOffset = 0
  let oldCap = scap

  if (isComplexSlice(s)) {
    backing = s.__meta__.backing
    oldOffset = s.__meta__.offset
    oldCap = s.__meta__.capacity
  } else {
    backing = s as T[]
  }

  let newCap
  if (max !== undefined) {
    if (max < high) {
      runtimePanic(`runtime error: slice bounds out of range [:${high}:${max}]`)
    }
    if (isComplexSlice(s) && max > oldOffset + oldCap) {
      runtimePanic(`Slice index out of range: ${max} > ${oldOffset + oldCap}`)
    }
    if (!isComplexSlice(s) && max > s.length) {
      runtimePanic(`Slice index out of range: ${max} > ${s.length}`)
    }
    newCap = max - low
  } else {
    if (isComplexSlice(s)) {
      newCap = oldCap - low
    } else {
      newCap = s.length - low
    }
  }

  // A slice that extends past the length of s reads spare capacity, whose
  // empty slots get their zero values now.
  if (high > slen) {
    fillSpareCapacity(backing, oldOffset + slen, oldOffset + high)
  }

  const newLength = high - low
  const newOffset = oldOffset + low

  if (
    !isArrayValue(backing) &&
    newOffset === 0 &&
    newLength === newCap &&
    backing.length === newLength
  ) {
    return backing as Slice<T>
  }

  return new GoSlice(backing as T[], newOffset, newLength, newCap)
}

// sliceOfWindow returns backing[offset:offset+length][low:high:max] for a
// window of offset, length and capacity on backing, or undefined when the
// bounds are out of range, which the general path of goSlice reports.
export function sliceOfWindow<T>(
  backing: T[],
  offset: number,
  length: number,
  capacity: number,
  low: number | undefined,
  high: number | undefined,
  max: number | undefined,
): Slice<T> | undefined {
  // Omitted bounds are zero, the length and the capacity.
  const lo = low ?? 0
  const hi = high ?? length
  const mx = max ?? capacity
  if (lo < 0 || hi < lo || mx < hi || mx > capacity) {
    return undefined
  }

  // A slice that extends past the length reads spare capacity, whose empty
  // slots get their zero values now.
  if (hi > length) {
    fillSpareCapacity(backing, offset + length, offset + hi)
  }

  // A slice of a whole backing array is the array, unless the array is an
  // array value, whose marker must not make the slice copy like an array.
  const newOffset = offset + lo
  const newLength = hi - lo
  const newCap = mx - lo
  if (
    newOffset === 0 &&
    newLength === newCap &&
    backing.length === newLength &&
    !isArrayValue(backing)
  ) {
    return backing as Slice<T>
  }
  return new GoSlice(backing, newOffset, newLength, newCap)
}

// sliceTyped returns s[low:high:max] of a typed slice, a window on its
// backing array. Omitted bounds are zero, the length and the capacity.
export function sliceTyped(
  s: TypedSlice,
  low: number | undefined,
  high: number | undefined,
  max: number | undefined,
): TypedSlice | GoSlice<number> {
  // A view with spare capacity carries its window on the backing array.
  const meta = typedSliceMeta(s)
  const backing = meta?.backing ?? s
  const baseOffset = meta?.offset ?? 0
  const baseCapacity = meta?.capacity ?? s.length
  const actualLow = low ?? 0
  const actualHigh = high ?? s.length
  checkTypedSliceBounds(actualLow, actualHigh, baseCapacity)

  // The capacity of the result runs to max, or to that of s.
  if (max !== undefined && (max < actualHigh || max > baseCapacity)) {
    runtimePanic(
      `runtime error: slice bounds out of range [:${actualHigh}:${max}] with capacity ${baseCapacity}`,
    )
  }
  const newCap = (max ?? baseCapacity) - actualLow
  return typedSliceView(
    backing,
    baseOffset + actualLow,
    actualHigh - actualLow,
    newCap,
  )
}

/**
 * arrayToSlice converts nested arrays to shared slice views up to depth; depth one preserves the array.
 */
export function arrayToSlice<T>(arr: T[] | null | undefined): T[]
export function arrayToSlice<T>(
  arr: T[] | null | undefined,
  depth: number,
): Slice<T>
export function arrayToSlice<T>(
  arr: T[] | null | undefined,
  depth: number = 1,
): Slice<T> {
  if (arr == null) return [] as T[]

  if (arr.length === 0) return arr

  if (depth === 1) {
    return arr
  }

  const target = {
    __meta__: {
      backing: arr,
      offset: 0,
      length: arr.length,
      capacity: arr.length,
    },
  }

  const handler = {
    get(target: any, prop: string | symbol): any {
      const index = sliceIndexProperty(prop)
      if (index >= 0) {
        if (index < target.__meta__.length) {
          return target.__meta__.backing[target.__meta__.offset + index]
        }
        runtimePanic(
          `Slice index out of range: ${index} >= ${target.__meta__.length}`,
        )
      }

      if (prop === 'length') {
        return target.__meta__.length
      }

      if (prop === '__meta__') {
        return target.__meta__
      }

      if (
        prop === 'slice' ||
        prop === 'map' ||
        prop === 'filter' ||
        prop === 'reduce' ||
        prop === 'forEach' ||
        prop === Symbol.iterator
      ) {
        const backingSlice = target.__meta__.backing.slice(
          target.__meta__.offset,
          target.__meta__.offset + target.__meta__.length,
        )
        return backingSlice[prop].bind(backingSlice)
      }

      return Reflect.get(target, prop)
    },

    set(target: any, prop: string | symbol, value: any): boolean {
      const index = sliceIndexProperty(prop)
      if (index >= 0) {
        if (index < target.__meta__.length) {
          target.__meta__.backing[target.__meta__.offset + index] = value
          return true
        }
        if (
          index === target.__meta__.length &&
          target.__meta__.length < target.__meta__.capacity
        ) {
          target.__meta__.backing[target.__meta__.offset + index] = value
          target.__meta__.length++
          return true
        }
        runtimePanic(
          `Slice index out of range: ${index} >= ${target.__meta__.length}`,
        )
      }

      if (prop === 'length' || prop === '__meta__') {
        return false
      }

      return Reflect.set(target, prop, value)
    },
  }

  if (depth > 1 && arr.length > 0) {
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i]
      if (!isComplexSlice(item as any) && isArrayOrGoSlice(item)) {
        arr[i] = arrayToSlice(item as any[], depth - 1) as any
      }
    }
  }

  return new Proxy(target, handler) as SliceProxy<T>
}

/**
 * sliceLen returns the length of a slice, for an expression whose static
 * type is a slice type.
 */
export function sliceLen(
  slice: Slice<unknown> | unknown[] | TypedSlice | null | undefined,
): number {
  // A window object, a plain array and a typed slice are the common cases,
  // tested here without reading __meta__, which is slow on the many kinds of
  // objects seen here, in a function small enough for engines to inline. An
  // array proxy (a window viewed as a Go array) has __meta__.
  if (slice instanceof GoSlice) {
    return slice.length
  }
  if (ArrayBuffer.isView(slice)) {
    return (slice as TypedSlice).length
  }
  if (Array.isArray(slice) && (slice as any).__meta__ === undefined) {
    return slice.length
  }
  return sliceLenSlow(slice)
}

// sliceLenSlow is sliceLen for nil slices, proxies and windowed arrays.
export function sliceLenSlow(
  slice: Slice<unknown> | unknown[] | TypedSlice | null | undefined,
): number {
  // A nil slice has no elements.
  if (slice === null || slice === undefined) {
    return 0
  }

  // A slice proxy knows its length.
  const meta = sliceMeta(slice)
  if (meta !== undefined) {
    return meta.length
  }

  // A plain array may carry a window of its own.
  if (isArrayOrGoSlice(slice)) {
    const plainMeta = (slice as any).__meta__ as
      | GoSliceObject<unknown>
      | undefined
    return plainMeta !== undefined ? plainMeta.length : slice.length
  }
  return len(slice as any)
}

/**
 * len returns the Go length of a collection, counting string bytes.
 */
export const len = <T = unknown, V = unknown>(
  obj:
    | string
    | Array<T>
    | Slice<T>
    | Map<T, V>
    | Set<T>
    | TypedSlice
    | { len(): number }
    | null
    | undefined,
): number => {
  // An array with a window has the length of the window.
  if (typeof obj === 'object' && obj !== null && isArrayOrGoSlice(obj)) {
    const meta = sliceMeta(obj)
    if (meta !== undefined) {
      return meta.length
    }
  }

  // Any other value is measured by its kind.
  obj = collectionValue(obj) as typeof obj
  if (obj === null || obj === undefined) {
    return 0
  }

  if (typeof obj === 'string') {
    return stringLen(obj)
  }

  if (isTypedSlice(obj)) {
    return obj.length
  }

  if (isArrayOrGoSlice(obj)) {
    const meta = (obj as SliceProxy<T>).__meta__
    if (meta !== undefined) {
      return meta.length
    }
    return obj.length
  }

  if (obj instanceof Map || obj instanceof Set) {
    return obj.size
  }

  if (isComplexSlice<T>(obj)) {
    return obj.__meta__.length
  }

  if (typeof (obj as any).len === 'function') {
    return (obj as { len(): number }).len()
  }

  throw new Error('cannot determine len of this type')
}

/**
 * cap returns the available capacity of a slice.
 */
export const cap = <T>(
  obj: Slice<T> | TypedSlice | { cap(): number } | null | undefined,
): number => {
  obj = collectionValue(obj) as typeof obj
  if (obj === null || obj === undefined) {
    return 0
  }

  if (isComplexSlice(obj as any)) {
    return (obj as SliceProxy<T>).__meta__.capacity
  }

  if (isTypedSlice(obj)) {
    return obj.length // A typed array without a window is its capacity
  }

  if (isArrayOrGoSlice(obj)) {
    return obj.length
  }

  if (typeof (obj as any).cap === 'function') {
    return (obj as { cap(): number }).cap()
  }

  return 0
}

// byteSliceHint marks an append/appendSlice call whose result element type is
// Go byte (uint8). The compiler emits it as a trailing argument, mirroring the
// makeSlice byte hint, so the runtime can byte-specialize even when the
// destination carries no representation of its own. A unique Symbol, not the
// string "byte", is used because append's element list is variadic: a plain
// string would collide with a genuine string element (append([]string, "byte"))
// and be silently consumed, whereas no Go value ever produces this Symbol.
export const byteSliceHint: unique symbol = Symbol('goscript.byteSliceHint')

export const appendZeroValueMarker: unique symbol = Symbol('goscript.appendZeroValue')

// appendZero carries a static slice-element zero factory through append's
// variadic runtime boundary when the appended value cannot reveal it.
export function appendZero<T>(factory: () => T): object {
  return { [appendZeroValueMarker]: factory }
}

// nilZero is the zero of the element types whose zero is nil: pointers,
// interfaces, maps, channels, functions and slices.
export const nilZero = (): null => null

// appendZeros reuses immutable hints for static zeros that dynamic values
// cannot reveal.
export const appendZeros = Object.freeze({
  complex: appendZero(() => ({ real: 0, imag: 0 })),
  nil: appendZero(nilZero),
})

// keepReference returns an element of a type whose zero is nil as it is: it
// is a reference, even when its object is also a struct value, as the
// receiver of a pointer method called on a struct field is, which a copy
// would detach from the field it points to.
export function keepReference<T>(value: T): T {
  return value
}

// elementCopy returns the function that copies the elements of a slice whose
// element zero factory is zeroFactory.
export function elementCopy<T>(zeroFactory: (() => T) | undefined): (value: T) => T {
  return zeroFactory === nilZero ? keepReference : copyElement
}

export function appendZeroValueFactory<T>(value: unknown): (() => T) | undefined {
  if (
    typeof value !== 'object' ||
    value === null ||
    !(appendZeroValueMarker in value)
  ) {
    return undefined
  }
  const factory = value[appendZeroValueMarker]
  return typeof factory === 'function' ? (factory as () => T) : undefined
}

export function nextAppendCapacity(
  oldLength: number,
  oldCapacity: number,
  newLength: number,
): number {
  if (oldCapacity === 0) {
    return newLength
  }
  if (oldLength < 1024) {
    return Math.max(oldCapacity * 2, newLength)
  }
  return Math.max(oldCapacity + Math.floor(oldCapacity / 4), newLength)
}

// TypedWindow is the window of a typed slice on its typed backing array.
export interface TypedWindow {
  backing: TypedSlice
  offset: number
  length: number
  capacity: number
}

// typedWindowFrom returns the window of a slice on a typed backing array of
// ctor, holding a copy of the slice's elements when it is not already held in
// one. The append hints route nil, empty, or generically-backed destinations
// through here so append keeps a typed representation regardless of how the
// destination happened to be stored.
export function typedWindowFrom(
  slice: Slice<number> | null | undefined,
  ctor: TypedSliceConstructor,
): TypedWindow {
  // A window or a typed array of ctor is the window it has.
  if (slice instanceof GoSlice) {
    const backing: unknown = slice.backing
    if (isTypedSlice(backing) && backing instanceof ctor) {
      const { offset, length, capacity } = slice
      return { backing, offset, length, capacity }
    }
  }
  if (slice instanceof ctor) {
    const meta = typedSliceMeta(slice)
    return (
      meta ?? {
        backing: slice,
        offset: 0,
        length: slice.length,
        capacity: slice.length,
      }
    )
  }

  // Anything else is copied into a typed array.
  const backing =
    slice === null || slice === undefined ?
      new ctor(0)
    : ctor.from(asArray(slice) as number[])
  return {
    backing,
    offset: 0,
    length: backing.length,
    capacity: backing.length,
  }
}

// typedAppendConstructor returns the typed array that the result of an
// append to slice is held in: that of its hint, or of a typed destination,
// or undefined for a result held in a plain array.
export function typedAppendConstructor(
  slice: unknown,
  hint: unknown,
): TypedSliceConstructor | undefined {
  if (hint === byteSliceHint) {
    return Uint8Array
  }
  if (hint instanceof TypedSliceHint) {
    return hint.ctor
  }
  const backing: unknown = slice instanceof GoSlice ? slice.backing : slice
  if (isTypedSlice(backing)) {
    return backing.constructor as TypedSliceConstructor
  }
  return undefined
}

/**
 * zeroLike returns the zero value of the type of sample, an element of a
 * slice whose element type is not known: a new struct of its class, an array
 * of zeros, or the zero of a basic value; any other value's zero is nil.
 */
export function zeroLike(sample: unknown): unknown {
  return appendZeroValue(sample)
}

export function appendZeroValue(sample: unknown): unknown {
  switch (typeof sample) {
    case 'bigint':
      return 0n
    case 'boolean':
      return false
    case 'number':
      return 0
    case 'string':
      return ''
  }
  if (sample instanceof Uint8Array) {
    return new Uint8Array(sample.length)
  }
  if (isArrayOrGoSlice(sample)) {
    return sample.map(appendZeroValue)
  }
  if (
    typeof sample === 'object' &&
    sample !== null &&
    isMarkedAsStructValue(sample)
  ) {
    const ctor = sample.constructor
    if (typeof ctor === 'function') {
      return markAsStructValue(Reflect.construct(ctor, []))
    }
  }
  return null
}

/**
 * appendOne appends one value that the caller already copied, as Go copies
 * an appended struct or array, to a slice of non-byte elements. It writes into
 * spare capacity directly and leaves growth to append, with the optional
 * zero or typed slice hint the compiler passes for the new capacity.
 */
export function appendOne<T>(
  slice: Slice<T> | null,
  value: unknown,
  zeroHint?: unknown,
): Slice<T> {
  // A window object with spare capacity takes the value in place, tested
  // first without reading __meta__ (see sliceLen); a plain array has none.
  if (slice instanceof GoSlice) {
    const appended = slice.appendOneInPlace(value as T)
    if (appended !== undefined) {
      return appended
    }
  } else if (
    slice !== null &&
    slice !== undefined &&
    !(Array.isArray(slice) && (slice as any).__meta__ === undefined)
  ) {
    // Another slice with a window, such as a slice proxy.
    const meta = sliceMeta(slice)
    if (meta !== undefined && meta.length < meta.capacity) {
      meta.backing[meta.offset + meta.length] = value as T
      return sliceProxyFromBacking(
        meta.backing as T[],
        meta.offset,
        meta.length + 1,
        meta.capacity,
      )
    }
  }

  // Otherwise append grows the slice.
  if (zeroHint === undefined) {
    return append(slice, value)
  }
  return append(slice, value, zeroHint)
}

// appendValues appends several values, which the compiler has copied, with
// the element hint that append takes after them, or undefined. A window
// object with room takes them in place, so that the common case makes no
// call of the general append.
export function appendValues<T>(
  slice: Slice<T> | TypedSlice | null,
  hint: unknown,
  ...values: unknown[]
): Slice<T> {
  // A window object with spare capacity takes the values in place.
  if (
    slice instanceof GoSlice &&
    slice.length + values.length <= slice.capacity
  ) {
    const { backing, offset, length, capacity } = slice
    for (let i = 0; i < values.length; i++) {
      backing[offset + length + i] = values[i] as T
    }
    return sliceProxyFromBacking(
      backing,
      offset,
      length + values.length,
      capacity,
    )
  }

  // Otherwise append grows the slice.
  if (hint === undefined) {
    return append(slice as Slice<T>, ...values)
  }
  return append(slice as Slice<T>, ...values, hint)
}

/**
 * append returns an extended slice, sharing its backing array when capacity permits.
 */
export function append(slice: TypedSlice, ...elements: unknown[]): TypedSlice
// append Null destinations carry no runtime element type, so compiler-only hint
// values are accepted alongside the elements.
export function append<T>(slice: null, ...elements: unknown[]): Slice<T>
export function append<T>(slice: Slice<T>, ...elements: unknown[]): Slice<T>
export function append<T>(
  slice: Slice<T> | TypedSlice | null,
  ...elements: unknown[]
): Slice<T> {
  // Typed specialization is destination-independent: a Go []byte or other
  // typed slice value keeps its typed array representation across append even
  // when the destination was nil, empty, or a generically-backed array. The
  // compiler signals the element type with a trailing byteSliceHint or
  // TypedSliceHint, which is stripped here, after any zero value hint, before
  // the remaining elements are appended.
  let zeroFactory = appendZeroValueFactory<T>(elements[elements.length - 1])
  if (zeroFactory !== undefined) {
    elements.pop()
  }
  const hint = elements[elements.length - 1]
  if (hint === byteSliceHint || hint instanceof TypedSliceHint) {
    elements.pop()
  }

  // Handle generic Slice<T> (non-Uint8Array result).
  // In this case, `elements` are treated as individual items to append,
  // as the Go transpiler is responsible for spreading (`...`) if needed.
  const numAdded = elements.length

  if (numAdded === 0) {
    return slice as any
  }

  // Produce a typed slice whenever the destination already is one, or a
  // hint is present and the destination has no room to keep its backing;
  // typedSliceFrom reallocates nil/empty/generic destinations into a typed
  // array before appending.
  const typed = typedAppendConstructor(slice, hint)
  if (typed !== undefined) {
    // A window object with room takes the numbers in place, typed or not.
    if (slice instanceof GoSlice && slice.length + numAdded <= slice.capacity) {
      return appendNumbersInPlace(slice, elements) as any
    }
    if (isTypedSlice(slice) || !appendFitsWindow(slice, numAdded)) {
      return appendTypedSlice(
        typedWindowFrom(slice as Slice<number>, typed),
        elements,
      ) as any
    }
  }

  let oldLength = 0
  let oldCapacity: number
  let isOriginalComplex = false
  let originalBacking: T[] | undefined = undefined
  let originalOffset = 0

  if (slice === null || slice === undefined) {
    oldCapacity = 0
  } else if (isComplexSlice(slice)) {
    const meta = slice.__meta__
    oldLength = meta.length
    oldCapacity = meta.capacity
    isOriginalComplex = true
    originalBacking = meta.backing
    originalOffset = meta.offset
  } else {
    oldLength = (slice as T[]).length
    oldCapacity = oldLength
  }
  const newLength = oldLength + numAdded

  // Spare capacity takes the elements in place, each copied as the slice
  // holds its elements: struct and array values copied, references kept.
  const copyValue = elementCopy(zeroFactory)
  if (isOriginalComplex && newLength <= oldCapacity && originalBacking) {
    for (let i = 0; i < numAdded; i++) {
      const value = copyValue(elements[i] as T)
      originalBacking[originalOffset + oldLength + i] = value
    }
    return sliceProxyFromBacking(
      originalBacking,
      originalOffset,
      newLength,
      oldCapacity,
    ) as any
  }

  const newCapacity = nextAppendCapacity(oldLength, oldCapacity, newLength)

  // The elements are copied into a new backing array, whose spare capacity
  // gets its zero values when a slice extends into it.
  const newBacking = new Array<T>(newCapacity)
  if (oldLength > 0) {
    copyGrownElements(newBacking, slice as Slice<T>, oldLength, zeroFactory)
  }
  for (let i = 0; i < numAdded; i++) {
    newBacking[oldLength + i] = copyValue(elements[i] as T)
  }
  const sample: unknown = elements[0]
  setSpareZero(
    newBacking,
    newLength,
    zeroFactory ?? (() => appendZeroValue(sample) as T),
  )
  return sliceProxyFromBacking(newBacking, 0, newLength, newCapacity) as any
}

// spareZero is the property of a grown backing array that holds the zero
// value factory of its spare capacity, which is left empty until a slice
// extends into it (see fillSpareCapacity). Most grown slices are only ever
// appended to, which writes each slot before any slice reads it, so making
// the zero values of a struct slice's spare capacity up front doubled the
// cost of appending.
export const spareZero = Symbol('goscript.spareZero')

// setSpareZero records the zero value factory of the spare capacity of
// backing, past length, if it has any.
export function setSpareZero<T>(backing: T[], length: number, zero: () => T): void {
  if (length < backing.length) {
    ;(backing as any)[spareZero] = zero
  }
}

// fillSpareCapacity gives the empty slots of backing from start to end their
// zero values, before a slice extends over them.
export function fillSpareCapacity<T>(backing: T[], start: number, end: number): void {
  // Only a grown backing array has empty slots.
  const zero = (backing as any)[spareZero] as (() => T) | undefined
  if (zero === undefined) {
    return
  }
  for (let i = start; i < end; i++) {
    if (backing[i] === undefined && !(i in backing)) {
      backing[i] = zero()
    }
  }
}

// copyGrownElements copies the first count elements of slice into the new
// backing array of its grown copy. The elements of a slice of one generated
// struct type, the common case, are cloned directly, which is much faster
// than copyElement's checks for every kind of value.
export function copyGrownElements<T>(
  dst: T[],
  slice: Slice<T>,
  count: number,
  zeroFactory?: () => T,
): void {
  // References are kept, and without a struct class, each element is copied
  // as copyElement copies it.
  const window = sliceRange(slice)
  const backing = window.backing as any[]
  const offset = window.offset
  const cls =
    zeroFactory === nilZero ? undefined : generatedStructClass(backing[offset])
  if (cls === undefined) {
    copySliceElements(dst, 0, slice, 0, count, false, elementCopy(zeroFactory))
    return
  }

  // Each element of the class is cloned, and any other copied.
  for (let i = 0; i < count; i++) {
    const value = backing[offset + i]
    dst[i] =
      (
        value !== null &&
        value !== undefined &&
        value.constructor === cls &&
        isMarkedAsStructValue(value)
      ) ?
        value.clone()
      : copyElement(value)
  }
}

export function appendSlice(
  slice: TypedSlice,
  elements: TypedSlice | Slice<number> | string | null | undefined,
  elementHint?: typeof byteSliceHint | TypedSliceHint | object,
): TypedSlice
export function appendSlice<T>(
  slice: null,
  elements: Slice<T> | null | undefined,
  elementHint?: typeof byteSliceHint | TypedSliceHint | object,
): Slice<T>
export function appendSlice<T>(
  slice: Slice<T>,
  elements: Slice<T> | null | undefined,
  elementHint?: typeof byteSliceHint | TypedSliceHint | object,
): Slice<T>
export function appendSlice<T>(
  slice: Slice<T> | TypedSlice | null,
  elements: Slice<T> | TypedSlice | string | null | undefined,
  elementHint?: typeof byteSliceHint | TypedSliceHint | object,
): Slice<T> | TypedSlice {
  if (elements == null) {
    return slice as any
  }
  const source =
    typeof elements === 'string' ? stringToBytes(elements) : elements

  // A typed destination, or a hinted one, gets a typed result, except that a
  // generically-backed slice with spare capacity keeps that backing so
  // aliases observe the append. Nothing appended to a slice of numbers other
  // than bytes leaves it as it is, nil included.
  const typed = typedAppendConstructor(slice, elementHint)
  if (
    typed !== undefined &&
    (isTypedSlice(slice) || !appendFitsWindow(slice, len(source as Slice<T>)))
  ) {
    if (typed !== Uint8Array && len(source as Slice<T>) === 0) {
      return slice as any
    }
    return appendTypedSlice(typedWindowFrom(slice as Slice<number>, typed), [
      source,
    ]) as any
  }
  const count = len(source as Slice<T>)
  if (count === 0) {
    return slice as any
  }

  // Elements are copied into spare capacity in place, keeping references.
  const elementZero = appendZeroValueFactory<T>(elementHint)
  const copyValue = elementCopy(elementZero)
  let result = append(slice as Slice<T> | null)
  if (isComplexSlice(result)) {
    const meta = result.__meta__
    const oldLength = meta.length
    const newLength = oldLength + count
    if (newLength <= meta.capacity) {
      copySliceElements(
        meta.backing,
        meta.offset + oldLength,
        source as Slice<T>,
        0,
        count,
        false,
        copyValue,
      )
      return sliceProxyFromBacking(
        meta.backing,
        meta.offset,
        newLength,
        meta.capacity,
      )
    }
  }

  const baseLen = len(result as Slice<T>)
  const newLength = baseLen + count
  const newCapacity = nextAppendCapacity(
    baseLen,
    cap(result as Slice<T>),
    newLength,
  )
  const next = new Array<T>(newCapacity)
  copySliceElements(next, 0, result as Slice<T>, 0, baseLen, false, copyValue)
  copySliceElements(
    next,
    baseLen,
    source as Slice<T>,
    0,
    count,
    false,
    copyValue,
  )
  const sample: unknown = arrayIndex(source as any, 0)
  const zeroFactory = elementZero ?? (() => appendZeroValue(sample) as T)
  setSpareZero(next, newLength, zeroFactory)
  return sliceProxyFromBacking(next, 0, newLength, newCapacity)
}

// appendNumbersInPlace appends numbers to a window object whose capacity has
// room for them, writing them into its backing array, which keeps its kind.
export function appendNumbersInPlace(
  slice: GoSlice<unknown>,
  elements: unknown[],
): GoSlice<unknown> {
  const { backing, offset, length, capacity } = slice
  for (let i = 0; i < elements.length; i++) {
    backing[offset + length + i] = elements[i]
  }
  return new GoSlice(backing, offset, length + elements.length, capacity)
}

// appendFitsWindow reports whether a slice that is not typed has the spare
// capacity to append count elements in place, which a hinted append keeps so
// that other slices of its backing array see the new elements.
export function appendFitsWindow(slice: unknown, count: number): boolean {
  return isComplexSlice(slice) && len(slice) + count <= cap(slice)
}

// appendTypedSlice appends elements, which are numbers or slices to spread, to
// the window of a typed slice: in place when its capacity has room, and
// otherwise into a grown typed array of its kind.
export function appendTypedSlice(
  window: TypedWindow,
  elements: any[],
): TypedSlice | GoSlice<number> {
  // The elements are written in place when they fit.
  const { backing, offset, length, capacity } = window
  let added = 0
  for (const item of elements) {
    added += typedElementLength(item)
  }
  const newLength = length + added
  if (newLength <= capacity) {
    writeTypedElements(backing, offset + length, elements)
    return typedSliceView(backing, offset, newLength, capacity)
  }

  // Keep spare backing capacity so repeated appends copy only on growth.
  const newCapacity = nextAppendCapacity(length, capacity, newLength)
  const ctor = backing.constructor as TypedSliceConstructor
  const next = new ctor(newCapacity)
  next.set(backing.subarray(offset, offset + length))
  writeTypedElements(next, length, elements)
  return typedSliceView(next, 0, newLength, newCapacity)
}

export function typedElementLength(item: any): number {
  const typed = typedElements(item)
  if (typed !== undefined) {
    return typed.length
  }
  if (isComplexSlice(item) || isArrayOrGoSlice(item)) {
    return len(item as Slice<any>)
  }
  if (typeof item !== 'number') {
    throw new Error(
      'Cannot produce a typed slice: appended elements contain non-numbers.',
    )
  }
  return 1
}

export function writeTypedElements(
  dst: TypedSlice,
  offset: number,
  elements: any[],
): void {
  let cursor = offset
  for (const item of elements) {
    const typed = typedElements(item)
    if (typed !== undefined) {
      dst.set(typed, cursor)
      cursor += typed.length
      continue
    }
    if (isComplexSlice(item) || isArrayOrGoSlice(item)) {
      const itemLen = len(item as Slice<any>)
      for (let i = 0; i < itemLen; i++) {
        const value = arrayIndex(item as any, i)
        if (typeof value !== 'number') {
          throw new Error(
            'Cannot produce a typed slice: appended elements contain non-numbers.',
          )
        }
        dst[cursor] = value
        cursor++
      }
      continue
    }
    if (typeof item !== 'number') {
      throw new Error(
        'Cannot produce a typed slice: appended elements contain non-numbers.',
      )
    }
    dst[cursor] = item
    cursor++
  }
}

/**
 * copy copies the shared length of src and dst, preserving overlapping source values.
 * structs tells that the elements are struct values, which are copied into
 * the elements of dst in place, as Go copies memory: pointers to them, and
 * the struct objects the generated code holds for them, then see the copy.
 */
export function copy(dst: TypedSlice, src: TypedSlice | string): number
export function copy(dst: TypedSlice, src: Slice<number>): number
export function copy<T>(dst: Slice<T>, src: Slice<T>, structs?: boolean): number
export function copy<T>(dst: Slice<T>, src: string): number
export function copy<T>(
  dst: Slice<T> | TypedSlice,
  src: Slice<T> | TypedSlice | string,
  structs?: boolean,
): number {
  if (dst === null) {
    return 0
  }

  if (typeof src === 'string') {
    return copyFromString(dst, src)
  }

  if (src === null) {
    return 0
  }

  const dstLen = isTypedSlice(dst) ? dst.length : len(dst)
  const srcLen = isTypedSlice(src) ? src.length : len(src)
  const count = Math.min(dstLen, srcLen)

  if (count === 0) {
    return 0
  }

  // Typed slices copy their memory, overlapping or not.
  const dstElements = typedElements(dst)
  const srcElements = typedElements(src)
  if (dstElements !== undefined && srcElements !== undefined) {
    dstElements.set(srcElements.subarray(0, count))
    return count
  }
  copySliceElements(dst, 0, src, 0, count, structs)
  return count
}

/**
 * copyByteRanges copies two sliced byte ranges after validating destination
 * and source bounds in order. Callers evaluate only inert operands before entry.
 * Omitted high bounds use length; explicit high bounds may reach capacity.
 */
export function copyByteRanges(
  dst: Slice<number>,
  dstLow: number | undefined,
  dstHigh: number | undefined,
  src: Slice<number>,
  srcLow: number | undefined,
  srcHigh: number | undefined,
): number {
  if (!(dst instanceof Uint8Array) || !(src instanceof Uint8Array)) {
    return copy(goSlice(dst, dstLow, dstHigh), goSlice(src, srcLow, srcHigh))
  }

  const dstMeta = typedSliceMeta(dst)
  const dstBacking = dstMeta?.backing ?? dst
  const dstStart = normalizeSliceIndex(dstLow) ?? 0
  const dstEnd = normalizeSliceIndex(dstHigh) ?? dst.length
  checkTypedSliceBounds(dstStart, dstEnd, dstMeta?.capacity ?? dst.length)

  const srcMeta = typedSliceMeta(src)
  const srcBacking = srcMeta?.backing ?? src
  const srcStart = normalizeSliceIndex(srcLow) ?? 0
  const srcEnd = normalizeSliceIndex(srcHigh) ?? src.length
  checkTypedSliceBounds(srcStart, srcEnd, srcMeta?.capacity ?? src.length)

  const count = Math.min(dstEnd - dstStart, srcEnd - srcStart)
  if (count === 0) return 0

  const dstOffset = (dstMeta?.offset ?? 0) + dstStart
  const srcOffset = (srcMeta?.offset ?? 0) + srcStart
  if (dstBacking === srcBacking) {
    dstBacking.copyWithin(dstOffset, srcOffset, srcOffset + count)
  } else {
    dstBacking.set(srcBacking.subarray(srcOffset, srcOffset + count), dstOffset)
  }
  return count
}

export function copyFromString<T>(dst: Slice<T> | TypedSlice, src: string): number {
  // Copy as many bytes as both hold.
  const dstLen = isTypedSlice(dst) ? dst.length : len(dst)
  const bytes = goStringBytes(src)
  const count = Math.min(dstLen, bytes.length)
  if (count === 0) {
    return 0
  }

  // A window writes its backing array; an array or byte array itself.
  if (isTypedSlice(dst)) {
    for (let i = 0; i < count; i++) {
      dst[i] = bytes[i]
    }
  } else if (isComplexSlice(dst)) {
    const dstMeta = dst.__meta__
    for (let i = 0; i < count; i++) {
      dstMeta.backing[dstMeta.offset + i] = bytes[i] as T
    }
  } else if (Array.isArray(dst)) {
    for (let i = 0; i < count; i++) {
      dst[i] = bytes[i] as T
    }
  }

  return count
}

/**
 * copySliceElements copies each value and traverses overlapping backing in
 * the safe direction. With structs, a struct value is assigned into the
 * destination element of its class in place, as Go copies memory; any other
 * element, such as a hole, is replaced by a copy, made by copyValue.
 */
export function copySliceElements<T>(
  dst: Slice<T> | TypedSlice | null,
  dstIndex: number,
  src: Slice<T> | TypedSlice | null | undefined,
  srcIndex: number,
  count: number,
  structs = false,
  copyValue: (value: T) => T = copyElement,
): void {
  if (dst == null || src == null || count <= 0) {
    return
  }
  const dstElements = typedElements(dst)
  const srcElements = typedElements(src)
  if (dstElements !== undefined && srcElements !== undefined) {
    dstElements.set(srcElements.subarray(srcIndex, srcIndex + count), dstIndex)
    return
  }
  const srcMeta = isComplexSlice(src) ? src.__meta__ : undefined
  const dstMeta = isComplexSlice(dst) ? dst.__meta__ : undefined
  const srcBacking = srcMeta?.backing ?? src
  const dstBacking = dstMeta?.backing ?? dst
  const srcStart = (srcMeta?.offset ?? 0) + srcIndex
  const dstStart = (dstMeta?.offset ?? 0) + dstIndex
  const backward =
    srcBacking === dstBacking &&
    dstStart > srcStart &&
    dstStart < srcStart + count
  for (let step = 0; step < count; step++) {
    const i = backward ? count - 1 - step : step
    const source = (srcBacking as T[])[srcStart + i]
    const target = (dstBacking as T[])[dstStart + i]
    if (structs && assignStructInPlace(target, source)) {
      continue
    }
    ;(dstBacking as T[])[dstStart + i] = copyValue(source)
  }
}

// assignStructInPlace assigns source into target when both are struct values
// of one class, and reports whether it did.
export function assignStructInPlace(target: unknown, source: unknown): boolean {
  if (
    target === null ||
    typeof target !== 'object' ||
    source === null ||
    typeof source !== 'object' ||
    target.constructor !== source.constructor ||
    !('__goscriptAssign' in target) ||
    typeof target.__goscriptAssign !== 'function'
  ) {
    return false
  }
  target.__goscriptAssign(source)
  return true
}

/**
 * index reads a collection element or string byte with Go bounds checks.
 */
export function index<T>(
  collection: string | Slice<T> | T[],
  index: number,
): T | number {
  if (collection === null || collection === undefined) {
    runtimePanic('runtime error: index on nil or undefined collection')
  }

  if (isTypedSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return collection[index] as T
  } else if (isComplexSlice(collection)) {
    if (index < 0 || index >= collection.__meta__.length) {
      outOfRangeIndex(index, collection.__meta__.length)
    }
    return collection.__meta__.backing[collection.__meta__.offset + index]
  } else if (isArrayOrGoSlice(collection)) {
    if (index < 0 || index >= collection.length) {
      outOfRangeIndex(index, collection.length)
    }
    return collection[index]
  } else if (typeof collection === 'string') {
    return indexString(collection, index)
  }
  runtimePanic('runtime error: index on unsupported type')
}

