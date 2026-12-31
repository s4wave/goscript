import { runtimePanic } from '../panic.js'
import { referenceHeader, referenceView } from './reference-header.js'
import { byteLayoutHooks, isVarRef, type VarRef } from '../varRef.js'
import {
  arrayIndex,
  arrayPointerFromIndexRef,
  goSlice,
  indexRef,
  stringToBytes,
  typedElements,
  typedSliceConstructor,
  type NumericKind,
  type Slice,
} from '../slice.js'
import {
  enablePointerAliases,
  markAsStructValue,
  markPointerAlias,
  unsafePointerCast,
  type TypedSlice,
  type TypedSliceConstructor,
} from '../type.js'
import {
  byteViews,
  classLayout,
  hasReferences,
  inRange,
  layoutOfPointer,
  loadScalar,
  numericLayout,
  placeAddress,
  placeInRange,
  placeOf,
  recordedKind,
  sameLayout,
  storeScalar,
  UnsafePointer,
  ValueMemory,
  type ByteLayout,
  type ByteMemory,
  type MemoryBytes,
  type Place,
  type StructClass,
} from './memory.js'

export {
  elementPart,
  fieldPart,
  layoutOfPointer,
  typeAlign,
  typeArgInfo,
  typeFieldOffset,
  typeSize,
  typeStoredLayout,
  typeTargetLayout,
  unsafeAdd,
  unsafeAddress,
  unsafePointer,
  unsafePointerAt,
  unsafePointerEqual,
  type ByteLayout,
} from './memory.js'

/** byteLayoutPointer resolves a view element or field to its original byte address. */
export function byteLayoutPointer(
  value: object,
  key: PropertyKey,
): { backing: object; index: number; address: number } | undefined {
  const memory = byteViews.get(value)
  if (memory === undefined) return undefined
  let offset: number
  if (memory.layout.kind === 'array') {
    const index = Number(key)
    if (!Number.isInteger(index) || index < 0 || index >= memory.layout.length)
      return undefined
    offset = memory.offset + index * memory.layout.element.size
  } else if (memory.layout.kind === 'struct') {
    const field = memory.layout.fields.find((field) => field.key === key)
    if (field === undefined) return undefined
    offset = memory.offset + field.offset
  } else return undefined
  const place = { bytes: memory.bytes, offset }
  return { ...elementOf(place), address: placeAddress(place) }
}

// elementOf returns the storage and index there that identify a place, which
// for the bytes of an ArrayBuffer are those of references to its elements.
function elementOf(place: Place): { backing: object; index: number } {
  const { bytes, offset } = place
  return bytes instanceof ValueMemory ?
      { backing: bytes, index: offset }
    : { backing: bytes.buffer, index: bytes.byteOffset + offset }
}

/** byteLayoutFieldRef retains the byte origin of a view's addressable field. */
export function byteLayoutFieldRef(
  target: object,
  key: PropertyKey,
): VarRef<unknown> | undefined {
  const memory = byteViews.get(target)
  if (memory?.layout.kind !== 'struct') return undefined
  const field = memory.layout.fields.find((field) => field.key === key)
  if (field === undefined) return undefined
  return byteReference({
    bytes: memory.bytes,
    offset: memory.offset + field.offset,
    layout: field.layout,
  })
}

byteLayoutHooks.fieldRef = byteLayoutFieldRef
byteLayoutHooks.pointer = byteLayoutPointer
byteLayoutHooks.view = (pointer, kind) =>
  recordedKind(pointer) === kind ?
    (pointer as VarRef<unknown>)
  : unsafeByteView(pointer, numericLayout(kind))

/** unsafeByteView converts an unsafe.Pointer to a pointer to data of another
 * layout, which shares its storage: writes through either pointer are seen
 * through the other. Array strides and field offsets come from Go's layout of
 * the data, and reads are lazy. The layout of the data that the pointer was
 * made for is source where the compiler knows it. A pointer to data without a
 * known layout, or of the same layout, is returned as it is.
 */
export function unsafeByteView<T>(
  pointer: unknown,
  target: ByteLayout | StructClass | null,
  source?: ByteLayout,
): T {
  // A pointer to data of the same layout stays as it is, or becomes a pointer
  // to an array of the elements that it points to.
  if (pointer === null || pointer === undefined) return null as T
  const typed =
    typeof pointer === 'object' && !(pointer instanceof UnsafePointer)
  if (typed && typeof target === 'function' && pointer instanceof target)
    return pointer as T
  const layout =
    target === null ? undefined
    : typeof target === 'function' ? classLayout(target)
    : target
  const from = typed ? (source ?? layoutOfPointer(pointer)) : undefined
  if (typed && layout !== undefined) {
    if (
      from?.kind === 'reference' &&
      layout.kind === 'reference' &&
      isVarRef(pointer)
    ) {
      const view = referenceView(pointer, from, layout)
      if (view !== undefined) return view as T
    }
    if (from !== undefined && sameLayout(from, layout))
      return storedPointer(pointer, layout, target)
    const elements = elementReference(pointer, layout)
    if (elements !== undefined) return elements as T
  }

  // Find the storage that the pointer refers to. The pointer to data without a
  // known layout stays as it is, too.
  const stored = stringPlace(pointer, layout) ?? placeOf(pointer, source)
  if (stored === undefined) {
    if (typeof pointer !== 'number' && typeof pointer !== 'bigint')
      return pointer as T
    return Number(pointer) === 0 ? (null as T) : (noMemory as T)
  }
  const place = placeInRange(stored, layout?.size ?? 0)
  const { bytes, offset } = place
  if (typed && layout === undefined && bytes instanceof ValueMemory)
    return pointer as T

  // The address of data without a known layout leads back to its pointer.
  if (
    bytes instanceof ValueMemory &&
    bytes.layout === undefined &&
    offset === 0
  )
    return bytes.root as T

  // Reference-bearing layouts cannot be manufactured from byte storage.
  if (
    layout === undefined ||
    (bytes instanceof Uint8Array && hasReferences(layout))
  )
    runtimePanic(
      'unsafe byte view contains a managed reference or unsupported scalar',
    )

  // Data of the layout that is stored as such has a pointer of its own. A
  // pointer between other data with references, whose bytes JavaScript does not
  // have, stays as it is.
  if (bytes instanceof ValueMemory) {
    const reference = bytes.pointerTo(offset, layout)
    if (reference !== undefined)
      return storedPointer(reference, layout, target, place)
    if (from?.kind === 'reference' && layout.kind === 'struct') {
      const header = referenceHeader(pointer, from, layout)
      if (header !== undefined) return header as T
    }
    if (from !== undefined && hasReferences(from) && hasReferences(layout))
      return pointer as T
  }

  // A pointer may be next to the storage as long as it is not used.
  if (!inRange(bytes, offset, layout.size)) {
    if (layout.kind === 'scalar' || !typed) {
      enablePointerAliases()
      return new OutOfRange(place) as T
    }
    runtimePanic('unsafe byte view exceeds backing storage')
  }

  // Aligned elements of typed arrays are a typed array on the same bytes.
  if (bytes instanceof Uint8Array) {
    const elements = alignedReference(bytes, offset, layout)
    if (elements !== undefined) return elements as T
  }

  // Expose storage lazily and give its pointer aliases one byte address.
  const reference = byteReference({ bytes, offset, layout })
  if (typed) markPointerAlias(reference, pointer)
  return reference as T
}

// storedPointer returns pointer as a pointer to the target type. A pointer to a
// field at offset zero can name a different defined type with the same layout,
// whose methods come from the target and whose storage is the field. An inline
// layout has a factory instead of a class.
function storedPointer<T>(
  pointer: object,
  layout: ByteLayout,
  target: ByteLayout | StructClass | null,
  place?: Place,
): T {
  if (layout.kind === 'struct') {
    const ctor =
      typeof target === 'function' ? target : layout.create?.().constructor
    const value = isVarRef(pointer) ? pointer.value : pointer
    if (ctor && ctor !== Object && !(value instanceof ctor)) {
      const view = unsafePointerCast<object>(pointer, ctor)
      // A cast back to the containing struct must find the original
      // address, including for a view of its first field.
      place ??= placeOf(pointer, layout)
      if (place !== undefined) byteViews.set(view, { ...place, layout })
      return view as T
    }
  }
  return pointer as T
}

// stringPlace returns the bytes of a string for its data pointer, which reads
// through a string header as the string itself. Strings are immutable, so a
// copy of the bytes that the layout covers reads the same as their storage.
// Every UTF-16 code unit encodes to at least one byte, so the first size code
// units cover the layout; one more unit keeps a surrogate pair at the cut whole.
function stringPlace(
  pointer: unknown,
  layout: ByteLayout | undefined,
): Place | undefined {
  if (typeof pointer !== 'string' || layout === undefined) return undefined
  return { bytes: stringToBytes(pointer.slice(0, layout.size + 1)), offset: 0 }
}

// elementConstructor returns the typed array that holds elements of a layout.
function elementConstructor(
  layout: ByteLayout,
): TypedSliceConstructor | undefined {
  if (layout.kind !== 'scalar') return undefined
  return typedSliceConstructor(
    layout.scalar === 'uint8' ? 'byte' : layout.scalar,
  )
}

// elementReference converts a pointer to an element of a slice or array that a
// typed array holds to one to an element, or an array of elements, of the same
// kind, or returns undefined for any other conversion.
function elementReference(pointer: object, layout: ByteLayout): unknown {
  const collection = (pointer as Partial<VarRef<unknown>>).__goCollection
  if (collection === undefined) return undefined
  const element = layout.kind === 'array' ? layout.element : layout
  const ctor = elementConstructor(element)
  if (ctor === undefined || !(typedElements(collection) instanceof ctor))
    return undefined
  if (layout.kind !== 'array') return pointer
  return arrayPointerFromIndexRef(
    pointer as VarRef<unknown>,
    layout.length,
    element.size,
  )
}

// alignedReference returns a pointer to an array of elements in the bytes of a
// slice of another kind as a typed array on the same bytes, or undefined for
// elements that typed arrays do not hold there.
function alignedReference(
  bytes: Uint8Array,
  offset: number,
  layout: ByteLayout,
): unknown {
  if (layout.kind !== 'array') return undefined
  const ctor = elementConstructor(layout.element)
  const start = bytes.byteOffset + offset
  if (ctor === undefined || start % ctor.BYTES_PER_ELEMENT !== 0)
    return undefined
  const elements = new ctor(bytes.buffer, start, layout.length)
  return arrayPointerFromIndexRef(
    indexRef(elements as any, 0),
    layout.length,
    layout.element.size,
  )
}

// OutOfRange is a reference to a place outside of its storage, such as the end
// of an array, which can be compared but not read or written.
class OutOfRange implements VarRef<unknown> {
  readonly __isVarRef = true
  readonly __goElementBacking?: object
  readonly __goElementIndex?: number

  constructor(readonly __goPlace?: Place) {
    if (__goPlace === undefined) return
    const { backing, index } = elementOf(__goPlace)
    this.__goElementBacking = backing
    this.__goElementIndex = index
  }

  get value(): unknown {
    return runtimePanic('runtime error: unsafe pointer address out of range')
  }

  set value(_value: unknown) {
    runtimePanic('runtime error: unsafe pointer address out of range')
  }
}

// noMemory is the reference to an address that no storage has.
const noMemory = new OutOfRange()

// byteReference keeps pointer casts tied to their original bytes, even for scalars.
function byteReference(memory: ByteMemory): VarRef<unknown> {
  const { bytes, offset, layout } = memory
  // A managed field already has a reference. Its current value may be
  // replaced after the caller has taken its address.
  if (layout.kind === 'reference') return storedReference(bytes, offset, layout)
  const view =
    layout.kind === 'scalar' ? undefined : readByteValue(bytes, offset, layout)
  const { backing, index } = elementOf(memory)
  const reference = {
    __isVarRef: true as const,
    __goElementBacking: backing,
    __goElementIndex: index,
    __goAddress: () => placeAddress(memory),
    get value() {
      return layout.kind === 'scalar' ? loadScalar(bytes, offset, layout) : view
    },
    set value(value: unknown) {
      writeByteValue(bytes, offset, layout, value)
    },
  }
  byteViews.set(reference, memory)
  shareIdentity(memory, reference)
  return reference
}

// shareIdentity makes a view equal to the other pointers to its first byte.
function shareIdentity(memory: ByteMemory, view: object): void {
  if (memory.bytes instanceof Uint8Array) {
    markPointerAlias(indexRef(memory.bytes, memory.offset), view)
    return
  }
  Object.defineProperty(view, '__goPlace', { value: memory })
  enablePointerAliases()
}

// readByteValue returns a scalar or a lazy composite view at its byte offset.
function readByteValue(
  bytes: MemoryBytes,
  offset: number,
  layout: ByteLayout,
): any {
  // Only stored values hold references, and structs and arrays with them.
  if (layout.kind === 'scalar') return loadScalar(bytes, offset, layout)
  if (layout.kind === 'reference')
    return storedReference(bytes, offset, layout).value

  // Allocate composite children only when a field or index first reads them.
  const cache = new Map<PropertyKey, unknown>()
  const child = (key: PropertyKey, at: number, shape: ByteLayout): unknown => {
    if (shape.kind === 'scalar' || shape.kind === 'reference')
      return readByteValue(bytes, at, shape)
    if (!cache.has(key)) cache.set(key, readByteValue(bytes, at, shape))
    return cache.get(key)
  }
  // Keep array elements and struct fields as accessors on the original bytes.
  let view: object
  if (layout.kind === 'array') {
    view = new Proxy(new Array(layout.length), {
      has(target, key) {
        const index = parseArrayIndex(key)
        return (index >= 0 && index < layout.length) || Reflect.has(target, key)
      },
      get(target, key, receiver) {
        const index = parseArrayIndex(key)
        if (index >= 0 && index < layout.length)
          return child(
            key,
            offset + index * layout.element.size,
            layout.element,
          )
        return Reflect.get(target, key, receiver)
      },
      set(target, key, value, receiver) {
        const index = parseArrayIndex(key)
        if (index >= 0 && index < layout.length) {
          writeByteValue(
            bytes,
            offset + index * layout.element.size,
            layout.element,
            value,
          )
          return true
        }
        return Reflect.set(target, key, value, receiver)
      },
    })
  } else {
    view = layout.create?.() ?? {}
    markAsStructValue(view)
    for (const field of layout.fields)
      Object.defineProperty(view, field.key, {
        enumerable: true,
        configurable: true,
        get: () => child(field.key, offset + field.offset, field.layout),
        set: (value) =>
          writeByteValue(bytes, offset + field.offset, field.layout, value),
      })
  }
  // Fields and elements retain their canonical backing byte addresses.
  const memory = { bytes, offset, layout }
  byteViews.set(view, memory)
  shareIdentity(memory, view)
  return view
}

// storedReference returns the pointer to the reference, such as a string, that
// is stored at an offset.
function storedReference(
  bytes: MemoryBytes,
  offset: number,
  layout: ByteLayout,
): VarRef<unknown> {
  const stored =
    bytes instanceof ValueMemory ? bytes.pointerTo(offset, layout) : undefined
  return (
    (stored as VarRef<unknown> | undefined) ??
    runtimePanic(
      'unsafe byte view contains a managed reference or unsupported scalar',
    )
  )
}

// writeByteValue stores fields and elements without changing shared storage.
function writeByteValue(
  bytes: MemoryBytes,
  offset: number,
  layout: ByteLayout,
  value: any,
): void {
  // Composite assignments copy their values into the same field storage.
  switch (layout.kind) {
    case 'scalar':
      storeScalar(bytes, offset, layout, value)
      return
    case 'reference':
      storedReference(bytes, offset, layout).value = value
      return
    case 'array':
      for (let i = 0; i < layout.length; i++)
        writeByteValue(
          bytes,
          offset + i * layout.element.size,
          layout.element,
          arrayIndex(value, i),
        )
      return
    case 'struct':
      for (const field of layout.fields)
        writeByteValue(
          bytes,
          offset + field.offset,
          field.layout,
          value[field.key],
        )
  }
}

/**
 * unsafeSliceView returns a slice of the length elements from pointer on in its
 * storage, for a pointer that conversions or arithmetic made, or undefined for
 * any other pointer. elementHint names the elements that typed arrays hold, and
 * given is the layout of any other ones that do not tell it.
 */
export function unsafeSliceView(
  pointer: unknown,
  length: number,
  elementHint?: string,
  given?: ByteLayout,
): Slice<unknown> | TypedSlice | undefined {
  // The pointer tells its place and the layout of the elements.
  const element = layoutOfPointer(pointer) ?? given ?? hintLayout(elementHint)
  const place = placeOf(pointer, element)
  if (place === undefined || element === undefined) return undefined
  const { bytes, offset } = placeInRange(place, length * element.size)
  if (length < 0 || !inRange(bytes, offset, length * element.size))
    runtimePanic('runtime error: unsafe slice outside of the memory it views')

  // Aligned elements of typed arrays are a typed array on the same bytes.
  const ctor = typedSliceConstructor(elementHint)
  if (bytes instanceof Uint8Array && ctor !== undefined) {
    const start = bytes.byteOffset + offset
    if (start % ctor.BYTES_PER_ELEMENT === 0)
      return new ctor(bytes.buffer, start, length)
  }
  const size = length * element.size
  const layout = {
    size,
    align: element.align,
    kind: 'array' as const,
    length,
    element,
  }
  const view: unknown[] = readByteValue(bytes, offset, layout)
  return goSlice(view, 0, length)
}

// hintLayout returns the layout of the elements that a type hint names.
function hintLayout(hint: string | undefined): ByteLayout | undefined {
  const size = typedSliceConstructor(hint)?.BYTES_PER_ELEMENT
  if (hint === undefined || size === undefined) return undefined
  const scalar = (hint === 'byte' ? 'uint8' : hint) as NumericKind
  return { size, align: size, kind: 'scalar', scalar }
}

function parseArrayIndex(key: PropertyKey): number {
  if (typeof key !== 'string' || key.length === 0) return -1
  const c0 = key.charCodeAt(0)
  if (c0 === 48) return key.length === 1 ? 0 : -1
  if (c0 < 49 || c0 > 57) return -1
  let n = c0 - 48
  for (let i = 1; i < key.length; i++) {
    const c = key.charCodeAt(i)
    if (c < 48 || c > 57) return -1
    n = n * 10 + (c - 48)
  }
  return n
}
