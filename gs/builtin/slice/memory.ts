import { runtimePanic } from '../panic.js'
import { referenceView } from './reference-header.js'
import { elementPointer, sameElement } from '../type/type-match.js'
import {
  byteLayoutHooks,
  fieldRef,
  isVarRef,
  pointerAddress,
  type OwnedPointerHandle,
  type VarRef,
} from '../varRef.js'
import {
  arrayIndex,
  arrayPointerFromIndexRef,
  GoSlice,
  indexByteAddress,
  indexRef,
  isSliceProxy,
  sliceRange,
  stringToBytes,
  typedElements,
  type NumericKind,
  type Slice,
} from '../slice.js'
import {
  byteAddressBaseAt,
  byteAddressBases,
  byteAddressSourceAt,
  forgetByteAddressSource,
  setByteAddressSource,
  type ByteAddressSource,
} from './slice-core.js'
import {
  anonymousStructValue,
  describeForLayout,
  enablePointerAliases,
  functionAddress,
  TypeKind,
} from '../type.js'
import {
  duplicateTypeRegistry,
  typeRegistry,
  typeRegistryVersion,
  typedSliceHintNames,
} from '../type/type-registry.js'
import type { TypedSlice, TypeInfo } from '../type.js'

/**
 * ByteLayout describes the Go layout of data. A reference is a value that
 * JavaScript manages, such as a string or a pointer, which has a size and an
 * offset but no bytes to read.
 */
export type ByteLayout = { size: number; align: number } & (
  | {
      kind: 'scalar'
      scalar: NumericKind | 'bool' | 'int' | 'uint' | 'uintptr'
    }
  | { kind: 'reference'; reference: string; pointerElement?: PointerElement }
  | { kind: 'array'; length: number; element: ByteLayout }
  | {
      kind: 'struct'
      create?: () => object
      fields: { key: string; offset: number; layout: ByteLayout }[]
    }
)

/** ScalarLayout is the layout of a number or a bool. */
export type ScalarLayout = Extract<ByteLayout, { kind: 'scalar' }>

type StructLayout = Extract<ByteLayout, { kind: 'struct' }>

// PointerElement describes the elements of a slice of pointers: true for the
// pointers themselves, or the field and factory of a struct that wraps one.
export type PointerElement = true | { key: string; create: () => object }

/** StructClass is a generated struct class, which describes its own layout. */
export type StructClass = abstract new (...args: any[]) => object

/**
 * MemoryBytes is storage with byte offsets: the bytes of an ArrayBuffer, or a
 * variable, struct or array that JavaScript holds as values.
 */
export type MemoryBytes = Uint8Array | ValueMemory

/** Place is where an unsafe pointer points: an offset into storage. */
export interface Place {
  bytes: MemoryBytes
  offset: number
}

/** ByteMemory is the storage and layout that a view reads and writes. */
export interface ByteMemory extends Place {
  layout: ByteLayout
}

/** byteViews keeps view metadata without retaining unreachable views. */
export const byteViews = new WeakMap<object, ByteMemory>()

// scalarBits holds the bytes of the scalar that is being converted, and
// leafBits those of the stored value that one byte is read from or written to.
const scalarBits = new DataView(new ArrayBuffer(8))
const leafBits = new DataView(new ArrayBuffer(8))

/** decodeScalar returns the scalar of layout whose bytes bits holds at an offset. */
function decodeScalar(layout: ScalarLayout, bits: DataView, at = 0): unknown {
  switch (layout.scalar) {
    case 'bool':
      return bits.getUint8(at) !== 0
    case 'int':
      return layout.size === 4 ?
          bits.getInt32(at, true)
        : Number(bits.getBigInt64(at, true))
    case 'uint':
    case 'uintptr': {
      if (layout.size === 4) return bits.getUint32(at, true)
      // A value beyond the safe integers keeps all of its bits as a bigint.
      const value = bits.getBigUint64(at, true)
      return value > BigInt(Number.MAX_SAFE_INTEGER) ? value : Number(value)
    }
    case 'int8':
      return bits.getInt8(at)
    case 'uint8':
      return bits.getUint8(at)
    case 'int16':
      return bits.getInt16(at, true)
    case 'uint16':
      return bits.getUint16(at, true)
    case 'int32':
      return bits.getInt32(at, true)
    case 'uint32':
      return bits.getUint32(at, true)
    case 'int64':
      return bits.getBigInt64(at, true)
    case 'uint64':
      return bits.getBigUint64(at, true)
    case 'float32':
      return bits.getFloat32(at, true)
    case 'float64':
      return bits.getFloat64(at, true)
  }
}

/** encodeScalar writes the bytes of a scalar of layout into bits at an offset. */
function encodeScalar(
  layout: ScalarLayout,
  value: any,
  bits: DataView,
  at = 0,
): void {
  switch (layout.scalar) {
    case 'bool':
      bits.setUint8(at, value ? 1 : 0)
      return
    case 'int':
    case 'uint':
    case 'uintptr':
      if (layout.size === 4) bits.setUint32(at, Number(value), true)
      else bits.setBigUint64(at, BigInt(value ?? 0), true)
      return
    case 'int8':
    case 'uint8':
      bits.setUint8(at, value)
      return
    case 'int16':
    case 'uint16':
      bits.setUint16(at, value, true)
      return
    case 'int32':
    case 'uint32':
      bits.setUint32(at, value, true)
      return
    case 'int64':
    case 'uint64':
      bits.setBigUint64(at, BigInt(value ?? 0), true)
      return
    case 'float32':
      bits.setFloat32(at, value ?? 0, true)
      return
    case 'float64':
      bits.setFloat64(at, value ?? 0, true)
      return
  }
}

/** loadScalar reads the little-endian scalar of layout at offset. */
export function loadScalar(
  bytes: MemoryBytes,
  offset: number,
  layout: ScalarLayout,
): unknown {
  checkRange(bytes, offset, layout.size)
  if (bytes instanceof ValueMemory) return bytes.loadScalar(offset, layout)
  switch (layout.scalar) {
    case 'bool':
      return bytes[offset] !== 0
    case 'uint8':
      return bytes[offset]
    case 'uint32':
      return (
        (bytes[offset] |
          (bytes[offset + 1] << 8) |
          (bytes[offset + 2] << 16) |
          (bytes[offset + 3] << 24)) >>>
        0
      )
  }
  for (let i = 0; i < layout.size; i++)
    scalarBits.setUint8(i, bytes[offset + i])
  return decodeScalar(layout, scalarBits)
}

/** storeScalar writes the little-endian scalar of layout at offset. */
export function storeScalar(
  bytes: MemoryBytes,
  offset: number,
  layout: ScalarLayout,
  value: unknown,
): void {
  checkRange(bytes, offset, layout.size)
  if (bytes instanceof ValueMemory) {
    bytes.storeScalar(offset, layout, value)
    return
  }
  encodeScalar(layout, value, scalarBits)
  for (let i = 0; i < layout.size; i++)
    bytes[offset + i] = scalarBits.getUint8(i)
}

// checkRange panics unless size bytes from offset lie in the storage, as a
// load or store outside of the memory of the pointer it came from must.
function checkRange(bytes: MemoryBytes, offset: number, size: number): void {
  if (!inRange(bytes, offset, size))
    runtimePanic('runtime error: unsafe pointer address out of range')
}

/** inRange reports whether size bytes from offset lie in the storage. */
export function inRange(
  bytes: MemoryBytes,
  offset: number,
  size: number,
): boolean {
  return offset >= 0 && offset + size <= bytes.byteLength
}

/** sameLayout reports whether two layouts hold the same values in the same places. */
export function sameLayout(a: ByteLayout, b: ByteLayout): boolean {
  if (a === b) return true
  if (a.size !== b.size || a.kind !== b.kind) return false
  if (a.kind === 'scalar') return a.scalar === (b as ScalarLayout).scalar
  if (a.kind === 'reference')
    return b.kind === 'reference' && a.reference === b.reference
  if (a.kind === 'array')
    return (
      b.kind === 'array' &&
      a.length === b.length &&
      sameLayout(a.element, b.element)
    )
  if (b.kind !== 'struct' || a.fields.length !== b.fields.length) return false
  return a.fields.every((field, i) => {
    const other = b.fields[i]
    return (
      field.key === other.key &&
      field.offset === other.offset &&
      sameLayout(field.layout, other.layout)
    )
  })
}

/** hasReferences reports whether data of layout holds a managed reference. */
export function hasReferences(layout: ByteLayout): boolean {
  switch (layout.kind) {
    case 'scalar':
      return false
    case 'reference':
      return true
    case 'array':
      return layout.length > 0 && hasReferences(layout.element)
    case 'struct':
      return layout.fields.some((field) => hasReferences(field.layout))
  }
}

// Slot is the value at an offset in storage: the field or element key of
// container, or the whole of the storage without a container. The offset that
// led to it is offset bytes into it.
interface Slot {
  container?: any
  key: PropertyKey
  layout: ByteLayout
  offset: number
  value: any
}

/**
 * ValueMemory is storage that JavaScript holds as values: a struct object, the
 * backing array of a slice or array, or a variable. It finds the values that
 * the bytes at an offset belong to by the Go layout of the storage, so that
 * reads and writes of any kind go to the live values. Storage without a known
 * layout has an address but no bytes.
 */
export class ValueMemory implements ByteAddressSource {
  readonly typed = true

  constructor(
    readonly root: object,
    readonly storage: 'struct' | 'array' | 'variable',
    readonly layout?: ByteLayout,
  ) {}

  // rootLayout is the layout of the whole of the storage.
  get rootLayout(): ByteLayout | undefined {
    if (this.layout === undefined || this.storage !== 'array')
      return this.layout
    return arrayLayout((this.root as unknown[]).length, this.layout)
  }

  // The backing array of a slice holds a run of elements of layout.
  get byteLength(): number {
    if (this.layout === undefined) return 0
    return this.storage === 'array' ?
        (this.root as unknown[]).length * this.layout.size
      : this.layout.size
  }

  // slotAt returns the value that covers offset: one of the layout target that
  // starts there, or else the scalar or reference there. Padding has none. The
  // structs and arrays on the way to a target are recorded as parts, since a
  // pointer to it refers to the last one alone.
  private slotAt(offset: number, target?: ByteLayout): Slot | undefined {
    // Start from the element of a backing array, or the storage itself.
    if (this.layout === undefined || !inRange(this, offset, 1)) return undefined
    let layout = this.layout
    let container: any
    let key: PropertyKey = 'value'
    let value: any
    if (this.storage === 'array') {
      const index = Math.floor(offset / layout.size)
      container = this.root
      key = index
      value = container[index]
      offset -= index * layout.size
    } else
      value =
        this.storage === 'struct' ?
          this.root
        : (this.root as VarRef<unknown>).value

    // Descend into the field or element that covers the offset.
    for (;;) {
      const found =
        target !== undefined && offset === 0 && sameLayout(layout, target)
      if (found || layout.kind === 'scalar' || layout.kind === 'reference')
        return { container, key, layout, offset, value }
      if (target !== undefined && container !== undefined)
        recordContainer(container, key, value)
      container = value
      if (layout.kind === 'array') {
        const index = Math.floor(offset / layout.element.size)
        key = index
        offset -= index * layout.element.size
        layout = layout.element
      } else {
        const at: number = offset
        const field = layout.fields.find(
          (field) =>
            at >= field.offset && at < field.offset + field.layout.size,
        )
        if (field === undefined) return undefined
        key = field.key
        offset -= field.offset
        layout = field.layout
      }
      value = container?.[key]
    }
  }

  // put replaces the value of a slot.
  private put(slot: Slot, value: unknown): void {
    if (slot.container === undefined)
      (this.root as VarRef<unknown>).value = value
    else slot.container[slot.key] = value
  }

  // leafAt returns the scalar that covers offset, with its bytes in leafBits.
  private leafAt(
    offset: number,
  ): (Slot & { layout: ScalarLayout }) | undefined {
    const slot = this.slotAt(offset)
    if (slot === undefined) return undefined
    const layout = slot.layout
    if (layout.kind !== 'scalar')
      runtimePanic(
        'unsafe pointer reads or writes the bytes of a managed reference',
      )
    encodeScalar(layout, slot.value, leafBits)
    return { ...slot, layout }
  }

  getByte(offset: number): number {
    const leaf = this.leafAt(offset)
    return leaf === undefined ? 0 : leafBits.getUint8(leaf.offset)
  }

  setByte(offset: number, byte: number): void {
    const leaf = this.leafAt(offset)
    if (leaf === undefined) return
    leafBits.setUint8(leaf.offset, byte)
    this.put(leaf, decodeScalar(leaf.layout, leafBits))
  }

  load(offset: number, kind: NumericKind): unknown {
    return this.loadScalar(offset, numericLayout(kind))
  }

  store(offset: number, kind: NumericKind, value: unknown): void {
    this.storeScalar(offset, numericLayout(kind), value)
  }

  // The numbers last read or written in a field of the struct root that holds a
  // typed array: the array, its field and offset there, and a view of its bytes.
  private typedPart?: ArrayBufferView
  private typedKey: PropertyKey = ''
  private typedOffset = 0
  private typedBits: DataView = leafBits

  // typedAt returns the offset in typedBits of size bytes at offset, or -1 if
  // they are not all in a typed array in a field of the struct root.
  private typedAt(offset: number, size: number): number {
    if (this.storage !== 'struct') return -1
    let at = offset - this.typedOffset
    if (
      this.typedPart === undefined ||
      at < 0 ||
      at + size > this.typedPart.byteLength ||
      (this.root as any)[this.typedKey] !== this.typedPart
    ) {
      const field = (this.layout as StructLayout).fields.find(
        (field) =>
          field.layout.kind === 'array' &&
          offset >= field.offset &&
          offset + size <= field.offset + field.layout.size,
      )
      if (field === undefined) return -1
      const typed = typedElements((this.root as any)[field.key])
      if (typed === undefined) return -1
      this.typedPart = typed
      this.typedKey = field.key
      this.typedOffset = field.offset
      this.typedBits = new DataView(
        typed.buffer,
        typed.byteOffset,
        typed.byteLength,
      )
      at = offset - field.offset
    }
    return at
  }

  // loadScalar reads the scalar at offset, whose range the caller has checked.
  loadScalar(offset: number, layout: ScalarLayout): unknown {
    const at = this.typedAt(offset, layout.size)
    if (at >= 0) return decodeScalar(layout, this.typedBits, at)
    const slot = this.slotAt(offset)
    if (
      slot?.offset === 0 &&
      slot.layout.kind === 'scalar' &&
      slot.layout.size === layout.size
    ) {
      if (slot.layout.scalar === layout.scalar) return slot.value
      encodeScalar(slot.layout, slot.value, scalarBits)
      return decodeScalar(layout, scalarBits)
    }
    for (let i = 0; i < layout.size; i++)
      scalarBits.setUint8(i, this.getByte(offset + i))
    return decodeScalar(layout, scalarBits)
  }

  // storeScalar writes the scalar at offset, whose range the caller has checked.
  storeScalar(offset: number, layout: ScalarLayout, value: unknown): void {
    const at = this.typedAt(offset, layout.size)
    if (at >= 0) {
      encodeScalar(layout, value, this.typedBits, at)
      return
    }
    encodeScalar(layout, value, scalarBits)
    const slot = this.slotAt(offset)
    if (
      slot?.offset === 0 &&
      slot.layout.kind === 'scalar' &&
      slot.layout.size === layout.size
    ) {
      this.put(slot, decodeScalar(slot.layout, scalarBits))
      return
    }
    for (let i = 0; i < layout.size; i++)
      this.setByte(offset + i, scalarBits.getUint8(i))
  }

  // pointerTo returns the pointer that taking the address of the value of
  // layout at offset gives, or undefined if no value of layout starts there.
  pointerTo(offset: number, layout: ByteLayout): object | undefined {
    // A value of the layout has a pointer of its own.
    const slot = this.slotAt(offset, layout)
    if (slot?.offset === 0) {
      const match = sameLayout(slot.layout, layout)
      if (
        match ||
        (slot.layout.kind === 'reference' && layout.kind === 'reference')
      ) {
        const pointer =
          slot.container === undefined ? this.root
          : typeof slot.key === 'number' ? indexRef(slot.container, slot.key)
          : fieldRef(slot.container, slot.key)
        if (
          slot.layout.kind === 'reference' &&
          layout.kind === 'reference' &&
          isVarRef(pointer)
        ) {
          const view = referenceView(pointer, slot.layout, layout)
          if (view !== undefined) return view
        }
        if (match) return pointer
      }
    }

    // An array of the same elements as those there is a window on them.
    if (layout.kind !== 'array' || layout.length === 0) return undefined
    const first = this.slotAt(offset, layout.element)
    if (
      first?.offset !== 0 ||
      typeof first.key !== 'number' ||
      first.key + layout.length > first.container.length ||
      !sameLayout(first.layout, layout.element)
    )
      return undefined
    const element = indexRef(first.container, first.key)
    return arrayPointerFromIndexRef(element, layout.length, layout.element.size)
  }
}

// valueMemories holds the storage of each struct object, backing array and
// variable whose bytes an unsafe pointer has reached.
const valueMemories = new WeakMap<object, ValueMemory>()

// valueMemory returns the storage of root, of the layout given when it is
// first needed.
function valueMemory(
  root: object,
  storage: 'struct' | 'array' | 'variable',
  layout?: ByteLayout,
): ValueMemory {
  const known = valueMemories.get(root)
  if (known !== undefined && (known.byteLength > 0 || layout === undefined))
    return known
  const memory = new ValueMemory(root, storage, layout)
  valueMemories.set(root, memory)
  const base = byteAddressBases.get(root)
  if (known !== undefined && base !== undefined)
    setByteAddressSource(base, new WeakRef(memory))
  if (memory.rootLayout !== undefined && holdsParts(memory.rootLayout)) {
    recordParts(root, memory.rootLayout)
    if (base === undefined && !containers.has(root)) adoptAddress(memory)
  }
  return memory
}

// maxRecordedElements is the length up to which the structs and arrays in a
// slice or array are recorded all at once, rather than when the address of one
// is taken in a package that imports unsafe.
const maxRecordedElements = 1024

// holdsParts reports whether data of layout holds structs or arrays, that are
// few enough to record.
function holdsParts(layout: ByteLayout): boolean {
  if (layout.kind === 'array')
    return layout.length <= maxRecordedElements && isPart(layout.element)
  return layout.kind === 'struct' && layout.fields.some(isPartField)
}

// isPart reports whether data of layout is a struct or array.
function isPart(layout: ByteLayout): boolean {
  return layout.kind === 'struct' || layout.kind === 'array'
}

function isPartField(field: StructLayout['fields'][number]): boolean {
  return isPart(field.layout)
}

// forEachPart calls visit for each struct and array that value, data of layout,
// directly holds, with the key, layout and offset of it.
function forEachPart(
  value: any,
  layout: ByteLayout,
  visit: (
    part: object,
    key: PropertyKey,
    layout: ByteLayout,
    offset: number,
  ) => void,
): void {
  if (!holdsParts(layout)) return
  if (layout.kind === 'array') {
    const { length, element } = layout
    for (let i = 0; i < length; i++)
      if (value[i]) visit(value[i], i, element, i * element.size)
  } else if (layout.kind === 'struct') {
    for (const field of layout.fields) {
      const part = value[field.key]
      if (part && isPart(field.layout))
        visit(part, field.key, field.layout, field.offset)
    }
  }
}

// adoptAddress gives storage the address that follows from that of a part of it
// whose address was taken when it was not known to be one, as happens for a
// pointer from a package that does not import unsafe. Only the first such part
// counts: another one keeps an address of its own.
function adoptAddress(memory: ValueMemory): void {
  const { root } = memory
  const adopt = (value: any, layout: ByteLayout, start: number): boolean => {
    let adopted = false
    forEachPart(value, layout, (part, _key, inner, offset) => {
      if (adopted) return
      const storage = partStorage(part)
      let base = byteAddressBases.get(storage)
      if (base === undefined) {
        adopted = adopt(part, inner, start + offset)
        return
      }
      if (ArrayBuffer.isView(part)) base += part.byteOffset
      byteAddressBases.delete(storage)
      setMemoryAddress(memory, base - start - offset)
      adopted = true
    })
    return adopted
  }
  adopt(root, memory.rootLayout!, 0)
}

// Container is what holds a struct or array as a value: the field key of a
// struct, or the element key of a backing array. A typed array is part itself,
// whose class tells the kind of its elements.
interface Container {
  holder: object
  key: PropertyKey
  part: object
}

// containers holds the container of each struct and array that is known to be
// inside of another one, by its storage (see partStorage). Its address then
// follows from that of its container.
const containers = new WeakMap<object, Container>()
let containersRecorded = false

// partPlaces holds the place that partPlace found for a part.
const partPlaces = new WeakMap<object, Place>()

// partAddresses holds the addresses that were found for parts, and the value of
// moves then: how often a part was found in another container, as the elements
// of a slice are after it grows.
const partAddresses = new WeakMap<object, { address: number; moves: number }>()
let moves = 0

// The last container that was recorded, since a loop usually takes the
// addresses of the elements of one part. Only this one is kept alive by them.
let lastStorage: object | undefined
let lastHolder: object | undefined
let lastKey: PropertyKey | undefined

// partStorage returns the storage that identifies a part: the ArrayBuffer of a
// typed array, which every view of it shares, or the struct or array itself.
function partStorage(part: object): object {
  return ArrayBuffer.isView(part) ? part.buffer : part
}

// recordContainer remembers that the value of the key of holder is part, if it
// is a struct or array.
function recordContainer(
  holder: object,
  key: PropertyKey,
  part: unknown,
): void {
  if (typeof part !== 'object' || part === null) return
  const storage = partStorage(part)
  if (storage === lastStorage && holder === lastHolder && key === lastKey)
    return
  const known = containers.get(storage)
  if (known === undefined || known.holder !== holder || known.key !== key) {
    containers.set(storage, { holder, key, part })
    containersRecorded = true
    if (known !== undefined) {
      partPlaces.delete(storage)
      moves++
    }
  }
  lastStorage = storage
  lastHolder = holder
  lastKey = key
}

// recordParts records the structs and arrays in value, data of layout, and in
// those, with the layouts that they do not tell themselves.
function recordParts(value: any, layout: ByteLayout): void {
  forEachPart(value, layout, (part, key, inner) => {
    recordContainer(value, key, part)
    if (!tellsLayout(part, inner)) pointerLayouts.set(part, inner)
    recordParts(part, inner)
  })
}

/**
 * fieldPart returns the struct or array in a field of a struct whose address,
 * or that of a field or element of it, is taken, so that it is known to be a
 * part of the struct.
 */
export function fieldPart<T extends object, K extends keyof T>(
  target: T,
  key: K,
): T[K] {
  const part = target[key]
  recordContainer(target, key, part)
  return part
}

/** elementPart is fieldPart for an element of a slice or array. */
export function elementPart<T>(
  collection: Slice<T> | readonly T[],
  index: number,
): T {
  const part = arrayIndex(collection as T[], index)
  recordElement(collection!, index, part)
  return part
}

// recordElement is recordContainer for an element of a slice or array, which
// is in its backing array.
function recordElement(collection: object, index: number, part: unknown): void {
  if (collection instanceof GoSlice)
    recordContainer(collection.backing, collection.offset + index, part)
  else if (isSliceProxy(collection as Slice<unknown>)) {
    const window = sliceRange(collection as any)
    recordContainer(window.backing, window.offset + index, part)
  } else recordContainer(collection, index, part)
}

// recordPointed is recordContainer for part, the value that a pointer refers to.
byteLayoutHooks.recordPointed = (pointer, part) => {
  const { __goFieldTarget: target, __goFieldKey: key } = pointer as FieldPointer
  if (target !== undefined) recordContainer(target, key!, part)
  else if (pointer.__goCollection !== undefined)
    recordElement(
      pointer.__goCollection as object,
      pointer.__goIndex ?? 0,
      part,
    )
}

// FieldPointer is what a pointer to a field tells about it.
interface FieldPointer {
  __goFieldTarget?: object
  __goFieldKey?: PropertyKey
}

// partPlace returns the place in its container of a struct or array, by its
// storage, given its layout where an element does not tell it. Storage that had
// an address of its own before its container was known keeps that one.
function partPlace(storage: object, layout?: ByteLayout): Place | undefined {
  if (!containersRecorded) return undefined
  const known = partPlaces.get(storage)
  if (known !== undefined) return known
  const container = containers.get(storage)
  if (container === undefined || byteAddressBases.has(storage)) return undefined
  const { holder, key, part } = container
  const place =
    Array.isArray(holder) ?
      elementPlace(holder, key as number, layout ?? partLayout(part))
    : fieldPlace(holder, key)
  if (place !== undefined) partPlaces.set(storage, place)
  return place
}

// tellsLayout reports whether a part tells its layout itself: not an array of
// values, or an instance of a generic struct, whose class lacks its fields.
function tellsLayout(part: object, layout: ByteLayout): boolean {
  return (
    typedElements(part) !== undefined ||
    classLayout(part.constructor) === layout
  )
}

// partLayout returns the layout of a struct or typed array, if known.
function partLayout(part: object): ByteLayout | undefined {
  const typed = typedElements(part)
  if (typed === undefined)
    return pointerLayouts.get(part) ?? classLayout(part.constructor)
  return arrayLayout(typed.length, numericLayout(typedKind(typed)))
}

// typedKind returns the kind of the numbers in a typed array.
function typedKind(typed: TypedSlice): NumericKind {
  const hint = typedSliceHintNames.get(typed.constructor)
  return (hint === 'byte' ? 'uint8' : hint) as NumericKind
}

// arrayLayout returns the layout of an array of length elements.
function arrayLayout(length: number, element: ByteLayout): ByteLayout {
  const { size, align } = element
  return { size: size * length, align, kind: 'array', length, element }
}

// outerPlace returns the place in the outermost storage that is known to hold
// the storage of place, which the addresses of all of its parts are based on.
function outerPlace(place: Place): Place {
  let { bytes, offset } = place
  while (containersRecorded) {
    const outer =
      bytes instanceof ValueMemory ?
        partPlace(bytes.root, bytes.rootLayout)
      : partPlace(bytes.buffer)
    if (outer === undefined) break
    offset +=
      outer.offset + (bytes instanceof ValueMemory ? 0 : bytes.byteOffset)
    bytes = outer.bytes
  }
  return bytes === place.bytes ? place : { bytes, offset }
}

/**
 * placeInRange returns the place of size bytes: place itself, or that in the
 * storage around it for bytes that are not all in its own.
 */
export function placeInRange(place: Place, size: number): Place {
  return inRange(place.bytes, place.offset, size) ? place : outerPlace(place)
}

byteLayoutHooks.partAddress = (storage, size, kind) => {
  if (!containersRecorded) return undefined
  const known = partAddresses.get(storage)
  if (known !== undefined && known.moves === moves) return known.address
  let layout: ByteLayout | undefined
  if (Array.isArray(storage))
    layout = arrayLayout(
      storage.length,
      numericLayout(kind ?? (`uint${size * 8}` as NumericKind)),
    )
  const place = partPlace(storage, layout)
  if (place === undefined) return undefined
  const address = placeAddress(place)
  partAddresses.set(storage, { address, moves })
  return address
}

// memoryCleanup forgets the address of storage that nothing refers to any more.
const memoryCleanup = new FinalizationRegistry<number>(forgetByteAddressSource)

// setMemoryAddress gives storage its address, which does not keep it reachable,
// as in Go.
function setMemoryAddress(memory: ValueMemory, base: number): void {
  byteAddressBases.set(memory.root, base)
  memoryCleanup.register(memory.root, base)
  setByteAddressSource(base, new WeakRef(memory))
}

/** placeAddress returns the synthetic address of a place. */
export function placeAddress(place: Place): number {
  // The bytes of an ArrayBuffer have the address that its elements have.
  const { bytes, offset } = outerPlace(place)
  if (!(bytes instanceof ValueMemory)) {
    if (bytes.length === 0) return pointerAddress(bytes.buffer) + offset
    return indexByteAddress(bytes, 0, 1) + offset
  }

  // Storage gets its address when it is first asked for.
  let base = byteAddressBases.get(bytes.root)
  if (base === undefined) {
    base = pointerAddress(bytes.root)
    setMemoryAddress(bytes, base)
  } else if (byteAddressSourceAt(base)?.typed !== true)
    setByteAddressSource(base, new WeakRef(bytes))
  return base + offset
}

// addressPlace returns the place that a synthetic address refers to, or
// undefined for an integer that is no address of live storage.
function addressPlace(address: number): Place | undefined {
  const source = byteAddressSourceAt(address)
  if (source === undefined) return undefined
  const offset = address - byteAddressBaseAt(address)
  if (source instanceof ValueMemory) return { bytes: source, offset }
  if (source.bytes !== undefined) return { bytes: source.bytes, offset }

  // An array of numbers holds values of their kind.
  const { numbers, elementSize: size, kind } = source
  if (numbers === undefined || size === undefined) return undefined
  const layout = numericLayout(kind ?? (`uint${size * 8}` as NumericKind))
  return { bytes: valueMemory(numbers, 'array', layout), offset }
}

/**
 * UnsafePointer is an unsafe.Pointer that arithmetic made, to any byte in or
 * next to the storage that it keeps reachable. Converting it to a pointer type
 * gives a pointer to the value there.
 */
export class UnsafePointer implements VarRef<unknown> {
  readonly __isVarRef = true

  constructor(readonly __goPlace: Place) {}

  get value(): unknown {
    return runtimePanic('unsafe.Pointer cannot be dereferenced')
  }

  set value(_value: unknown) {
    runtimePanic('unsafe.Pointer cannot be dereferenced')
  }

  get __goAddress(): () => number {
    return () => placeAddress(this.__goPlace)
  }

  get __goPointer(): OwnedPointerHandle {
    return {
      __goOwnedPointer: true,
      __goAddress: this.__goAddress,
      __goRef: () => this,
    }
  }
}

// placeOfPointer returns the place that a pointer made for one refers to.
function placeOfPointer(pointer: object): Place | undefined {
  return (pointer as { __goPlace?: Place }).__goPlace
}

// pointerLayouts holds the layout of the data that a typed pointer refers to,
// recorded when it became an unsafe.Pointer that does not tell its type.
const pointerLayouts = new WeakMap<object, ByteLayout>()

/**
 * unsafePointer converts a pointer to data of layout to an unsafe.Pointer,
 * remembering the layout so that other bits can be read from it later.
 */
export function unsafePointer(pointer: unknown, layout?: ByteLayout): any {
  if (
    layout !== undefined &&
    typeof pointer === 'object' &&
    pointer !== null &&
    !pointerLayouts.has(pointer)
  )
    pointerLayouts.set(pointer, layout)
  return pointer
}

/** recordedKind returns the kind of the number that a pointer was recorded for. */
export function recordedKind(pointer: object): string | undefined {
  const layout = pointerLayouts.get(pointer)
  return layout?.kind === 'scalar' ? layout.scalar : undefined
}

/** layoutOfPointer returns the layout of the data a pointer refers to, if known. */
export function layoutOfPointer(pointer: unknown): ByteLayout | undefined {
  if (typeof pointer !== 'object' || pointer === null) return undefined
  if (pointer instanceof UnsafePointer) return undefined
  const layout = byteViews.get(pointer)?.layout ?? pointerLayouts.get(pointer)
  if (layout !== undefined) return layout
  const value = isVarRef(pointer) ? pointer.value : pointer
  if (typeof value !== 'object' || value === null) return undefined
  if (value !== pointer && !isStructValue(value)) return undefined
  return classLayout(value.constructor)
}

/**
 * unsafePointerAt converts a uintptr to an unsafe.Pointer. An address in a
 * variable or struct becomes a pointer that keeps it reachable. Any other
 * address stays a number, which arithmetic and conversions take as it is.
 */
export function unsafePointerAt(address: unknown): any {
  if (typeof address !== 'number' && typeof address !== 'bigint') return address
  const value = Number(address)
  if (value === 0) return null
  const memory = byteAddressSourceAt(value)
  enablePointerAliases()
  return memory instanceof ValueMemory ?
      pointerAt({ bytes: memory, offset: value - byteAddressBaseAt(value) })
    : address
}

// pointerAt returns an unsafe.Pointer to a place: the pointer to a variable or
// struct for its first byte, which arithmetic can lead back to.
function pointerAt(place: Place): object {
  if (
    place.offset === 0 &&
    place.bytes instanceof ValueMemory &&
    place.bytes.storage !== 'array'
  )
    return place.bytes.root
  const pointer = new UnsafePointer(place)
  enablePointerAliases()
  return pointer
}

/**
 * unsafeAddress returns the synthetic address that uintptr(p) gives for an
 * unsafe.Pointer or typed pointer p. The layout of the data that it points to
 * is needed where a pointer does not tell it.
 */
export function unsafeAddress(pointer: unknown, layout?: ByteLayout): any {
  if (pointer === null || pointer === undefined) return 0
  if (typeof pointer === 'number' || typeof pointer === 'bigint') return pointer
  if (typeof pointer === 'function') return functionAddress(pointer)
  return placeAddress(placeOf(pointer, layout) ?? opaquePlace(pointer))
}

byteLayoutHooks.address = (ref, kind) =>
  unsafeAddress(ref, numericLayout(kind)) as number

// opaquePlace returns the place of a pointer to data without a known layout,
// which has an address and leads back to the pointer, but has no bytes.
function opaquePlace(pointer: unknown): Place {
  return { bytes: valueMemory(pointer as object, 'variable'), offset: 0 }
}

/**
 * unsafeAdd returns the unsafe.Pointer len bytes from pointer, as unsafe.Add
 * does. It may point outside of its storage, which only a load or store checks.
 */
export function unsafeAdd(
  pointer: unknown,
  len: number | bigint,
  layout?: ByteLayout,
): any {
  const n = Number(len)
  if (n === 0) return pointer
  if (pointer === null || pointer === undefined) return unsafePointerAt(n)
  if (typeof pointer === 'number' || typeof pointer === 'bigint')
    return unsafePointerAt(Number(pointer) + n)
  const place = placeOf(pointer, layout) ?? opaquePlace(pointer)
  return pointerAt(
    placeInRange({ bytes: place.bytes, offset: place.offset + n }, 1),
  )
}

/**
 * placeOf returns the storage and offset that a pointer refers to, given the
 * layout of the data there where the pointer does not tell it, or undefined for
 * a pointer to data without a known layout.
 */
export function placeOf(
  pointer: unknown,
  given?: ByteLayout,
): Place | undefined {
  // An integer is a synthetic address, and a view has a place of its own.
  if (typeof pointer === 'number' || typeof pointer === 'bigint')
    return addressPlace(Number(pointer))
  if (typeof pointer === 'string')
    return { bytes: stringToBytes(pointer), offset: 0 }
  if (typeof pointer !== 'object' || pointer === null) return undefined
  const known = placeOfPointer(pointer) ?? byteViews.get(pointer)
  if (known !== undefined) return known

  // An element has a place in its backing array.
  const layout = given ?? pointerLayouts.get(pointer)
  if (!isVarRef(pointer))
    return typedElements(pointer) === undefined ?
        structPlace(pointer, layout)
      : elementPlace(pointer, 0)
  if (pointer.__goCollection !== undefined)
    return elementPlace(
      pointer.__goCollection as object,
      pointer.__goIndex ?? 0,
      layout,
    )

  // A field has a place in its struct.
  const { __goFieldTarget: target, __goFieldKey: key } = pointer as FieldPointer
  if (target !== undefined) {
    const place = fieldPlace(target, key!)
    if (place !== undefined) return place
  }

  // The variable of an array or struct is the array or struct itself.
  const value = pointer.value
  if (typeof value === 'object' && value !== null) {
    if (layout?.kind === 'array' && layout.length > 0)
      return elementPlace(value, 0, layout.element)
    if (layout?.kind === 'struct') return structPlace(value, layout)
    if (layout === undefined) {
      if (typedElements(value) !== undefined) return elementPlace(value, 0)
      return isStructValue(value) ? structPlace(value) : undefined
    }
  }
  if (layout === undefined) return undefined
  return { bytes: valueMemory(pointer, 'variable', layout), offset: 0 }
}

// fieldPlace returns the place of a field of a struct of a known layout.
function fieldPlace(target: object, key: PropertyKey): Place | undefined {
  const shape =
    valueMemories.get(target)?.layout ??
    pointerLayouts.get(target) ??
    classLayout(target.constructor)
  const place = structPlace(target, shape)
  if (place === undefined || shape?.kind !== 'struct') return undefined
  const field = shape.fields.find((field) => field.key === key)
  if (field === undefined) return undefined
  return { bytes: place.bytes, offset: place.offset + field.offset }
}

// isStructValue reports whether a variable holds a struct rather than a
// pointer to one.
function isStructValue(value: object): boolean {
  return (value as { __goStructValue?: boolean }).__goStructValue === true
}

// structPlace returns the place of a struct object.
function structPlace(value: object, given?: ByteLayout): Place | undefined {
  const known = byteViews.get(value)
  if (known !== undefined) return known
  const layout =
    given ?? pointerLayouts.get(value) ?? classLayout(value.constructor)
  if (layout === undefined) return undefined
  return { bytes: valueMemory(value, 'struct', layout), offset: 0 }
}

// elementPlace returns the place of the element of a slice or array at index,
// whose layout may be needed.
function elementPlace(
  collection: object,
  index: number,
  given?: ByteLayout,
): Place | undefined {
  // Resolve the window of a slice to its backing array.
  let backing: any = collection
  if (
    collection instanceof GoSlice ||
    isSliceProxy(collection as Slice<unknown>)
  ) {
    const window = sliceRange(collection as any)
    backing = window.backing
    index += window.offset
  }

  // An array in a view has a place there.
  const view = byteViews.get(backing)
  if (view !== undefined) {
    const size = view.layout.kind === 'array' ? view.layout.element.size : 1
    return { bytes: view.bytes, offset: view.offset + index * size }
  }
  const typed = typedElements(backing)
  if (typed !== undefined)
    return {
      bytes: new Uint8Array(typed.buffer),
      offset: typed.byteOffset + index * typed.BYTES_PER_ELEMENT,
    }

  // A struct element tells its own layout.
  const element = backing[index]
  let layout = given
  if (
    layout === undefined &&
    typeof element === 'object' &&
    element !== null &&
    isStructValue(element)
  )
    layout = classLayout(element.constructor)
  if (layout === undefined || layout.size === 0) return undefined
  return {
    bytes: valueMemory(backing, 'array', layout),
    offset: index * layout.size,
  }
}

/** samePlace reports whether two pointers refer to the same byte. */
export function samePlace(a: unknown, b: unknown): boolean {
  if (typeof a === 'number' || typeof b === 'number')
    return unsafeAddress(a) === unsafeAddress(b)
  const x = outerPlace(placeOf(a) ?? opaquePlace(a))
  const y = outerPlace(placeOf(b) ?? opaquePlace(b))
  return x.offset === y.offset && storageOf(x.bytes) === storageOf(y.bytes)
}

/** unsafePointerEqual reports whether two unsafe.Pointer values are equal. */
export function unsafePointerEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (a === null || a === undefined) return b === null || b === undefined
  if (b === null || b === undefined) return false
  if (typeof a === 'function' || typeof b === 'function')
    return unsafeAddress(a) === unsafeAddress(b)
  // A slice data word has no element layout, but retains the original
  // backing and index, just as a separately taken element address does.
  if (typeof a === 'object' && typeof b === 'object') {
    const x = elementPointer(a)
    const y = elementPointer(b)
    if (x && y && sameElement(x, y)) return true
  }
  return samePlace(a, b)
}

function storageOf(bytes: MemoryBytes): object {
  return bytes instanceof ValueMemory ? bytes.root : bytes.buffer
}

byteLayoutHooks.samePlace = samePlace

// classLayouts holds the layouts of struct classes, or for a class with a field
// of a type that is not registered the number of registrations without it.
const classLayouts = new WeakMap<object, ByteLayout | number>()

/** classLayout returns the layout of the structs of a generated class. */
export function classLayout(
  structClass: object | undefined,
): ByteLayout | undefined {
  // Only generated classes describe their fields.
  if (structClass === undefined) return undefined
  const known = classLayouts.get(structClass)
  if (typeof known === 'object') return known
  if (known === typeRegistryVersion()) return undefined
  if (!Object.hasOwn(structClass, '__typeInfo')) return undefined

  // Packages that load later may register more types.
  const info = (structClass as { __typeInfo?: TypeInfo }).__typeInfo
  const layout = typeLayout(info)
  classLayouts.set(structClass, layout ?? typeRegistryVersion())
  return layout
}

// scalarSizes holds the sizes of the basic types that are numbers or bools.
// The Go target js/wasm has 64-bit words.
const scalarSizes: Record<ScalarLayout['scalar'], number> = {
  bool: 1,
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
  int: 8,
  uint: 8,
  uintptr: 8,
}

// numericLayouts holds the layouts of the fixed-size numeric kinds.
const numericLayouts = new globalThis.Map<NumericKind, ScalarLayout>()

/** numericLayout returns the layout of a fixed-size numeric kind. */
export function numericLayout(kind: NumericKind): ScalarLayout {
  let layout = numericLayouts.get(kind)
  if (layout === undefined) {
    const size = scalarSizes[kind]
    layout = { size, align: size, kind: 'scalar', scalar: kind }
    numericLayouts.set(kind, layout)
  }
  return layout
}

function reference(name: string, size: number, align = 8): ByteLayout {
  return { size, align, kind: 'reference', reference: name }
}

/**
 * typeTargetLayout returns what describes the data of a type argument, or of a
 * type made of one, to the conversion of an unsafe.Pointer to a pointer to it:
 * the class of a struct that tells its layout, the layout of any other type, or
 * null for a type without a known layout.
 */
export function typeTargetLayout(
  type: TypeInfo | string | undefined,
): ByteLayout | StructClass | null {
  return structClassOf(type) ?? typeLayout(type) ?? null
}

/**
 * typeStoredLayout returns the layout of a type argument, or of a type made of
 * one, that a pointer refers to, or undefined where the data tells its layout.
 */
export function typeStoredLayout(
  type: TypeInfo | string | undefined,
): ByteLayout | undefined {
  return structClassOf(type) === undefined ? typeLayout(type) : undefined
}

// knownLayout returns the layout of a type whose size the program asks for.
function knownLayout(type: TypeInfo | string | undefined): ByteLayout {
  const layout = typeLayout(type)
  if (layout === undefined)
    throw new Error('unsafe: the size of a type argument is not known')
  return layout
}

/** typeSize returns the size in bytes of a type that depends on type arguments. */
export function typeSize(type: TypeInfo | string | undefined): number {
  return knownLayout(type).size
}

/** typeAlign returns the alignment of a type that depends on type arguments. */
export function typeAlign(type: TypeInfo | string | undefined): number {
  return knownLayout(type).align
}

/**
 * typeFieldOffset returns the offset in a struct type that depends on type
 * arguments of the field that path leads to: the index of a field, after those
 * of the embedded structs that it is promoted from.
 */
export function typeFieldOffset(
  type: TypeInfo | string | undefined,
  ...path: number[]
): number {
  let layout = knownLayout(type)
  let offset = 0
  for (const index of path) {
    const field = (layout as StructLayout).fields[index]
    offset += field.offset
    layout = field.layout
  }
  return offset
}

// typeArgInfos holds the type information of the types made of type arguments,
// for each type by its Go name.
const typeArgInfos = new WeakMap<
  object,
  globalThis.Map<string, TypeInfo | string>
>()

/**
 * typeArgInfo returns the type information that describe makes for a type made
 * of the type arguments, which is made once for each of its Go names.
 */
export function typeArgInfo(
  typeArgs: object | undefined,
  name: string,
  describe: () => TypeInfo | string,
): TypeInfo | string | undefined {
  if (typeArgs === undefined) return undefined
  let infos = typeArgInfos.get(typeArgs)
  if (infos === undefined) {
    infos = new globalThis.Map()
    typeArgInfos.set(typeArgs, infos)
  }
  let info = infos.get(name)
  if (info === undefined) {
    info = describeForLayout(describe)
    infos.set(name, info)
  }
  return info
}

// structClassOf returns the class of a struct type that describes itself: not
// an instance of a generic one, whose class lacks the type arguments.
function structClassOf(
  type: TypeInfo | string | undefined,
): StructClass | undefined {
  if (typeof type === 'string') {
    if (duplicateTypeRegistry.has(type)) return undefined
    type = typeRegistry.get(type)
  }
  if (type?.kind !== TypeKind.Struct || type.ctor === undefined)
    return undefined
  const own = Object.hasOwn(type.ctor, '__typeInfo')
  return own && (type.ctor as { __typeInfo?: TypeInfo }).__typeInfo === type ?
      type.ctor
    : undefined
}

// typeLayouts holds the layouts of the types that typeLayout has described.
const typeLayouts = new WeakMap<TypeInfo, ByteLayout>()

/**
 * typeLayout returns the layout of a type as the compiler describes it, or
 * undefined for a type that is not registered.
 */
export function typeLayout(
  type: TypeInfo | string | undefined,
): ByteLayout | undefined {
  // Find a named type, unless types of different packages share its name.
  if (type === undefined) return undefined
  if (typeof type === 'string') {
    if (type === 'error') return reference('interface', 16)
    if (duplicateTypeRegistry.has(type)) return undefined
    return typeLayout(typeRegistry.get(type))
  }

  // Packages that load later may register the types that one is made of.
  let layout = typeLayouts.get(type)
  if (layout === undefined) {
    layout = describeType(type)
    if (layout !== undefined) typeLayouts.set(type, layout)
  }
  return layout
}

// describeType makes the layout of a type.
function describeType(type: TypeInfo): ByteLayout | undefined {
  // References have the sizes of their headers.
  switch (type.kind) {
    case TypeKind.Pointer:
      return reference('pointer', 8)
    case TypeKind.Map:
      return reference('map', 8)
    case TypeKind.Function:
      return reference('func', 8)
    case TypeKind.Channel:
      return reference('chan', 8)
    case TypeKind.Interface:
      return reference('interface', 16)
    case TypeKind.Slice: {
      const elem = type.elemType
      if (
        typeof elem === 'object' &&
        (elem.kind === TypeKind.Pointer ||
          (elem.kind === TypeKind.Basic && elem.name === 'unsafe.Pointer'))
      )
        return {
          size: 24,
          align: 8,
          kind: 'reference',
          reference: 'slice',
          pointerElement: true,
        }
      return reference('slice', 24)
    }
    case TypeKind.Basic: {
      const name =
        type.name === 'byte' ? 'uint8'
        : type.name === 'rune' ? 'int32'
        : type.name
      switch (name) {
        case 'string':
          return reference('string', 16)
        case 'unsafe.Pointer':
          return reference('pointer', 8)
        case 'complex64':
          return reference('complex64', 8, 4)
        case 'complex128':
          return reference('complex128', 16)
      }
      if (name === undefined || !Object.hasOwn(scalarSizes, name))
        return undefined
      const scalar = name as ScalarLayout['scalar']
      const size = scalarSizes[scalar]
      return { size, align: size, kind: 'scalar', scalar }
    }
    case TypeKind.Array: {
      const element = typeLayout(type.elemType)
      if (element === undefined) return undefined
      return arrayLayout(type.length, element)
    }
  }
  if (type.kind !== TypeKind.Struct) return undefined

  // Fields follow each other at the next multiple of their alignment.
  let size = 0
  let align = 1
  const fields: StructLayout['fields'] = []
  for (const field of type.fields) {
    const layout =
      field.goSize === undefined ?
        typeLayout(field.type)
      : sizedLayout(field.type, field.goSize)
    if (layout === undefined) return undefined
    size = alignTo(size, layout.align)
    fields.push({ key: field.key ?? field.name, offset: size, layout })
    size += layout.size
    align = Math.max(align, layout.align)
  }

  // A pointer to a last field without a size stays inside of the struct.
  if (size > 0 && fields[fields.length - 1].layout.size === 0) size++
  const ctor = type.ctor
  return {
    size: alignTo(size, align),
    align,
    kind: 'struct',
    create:
      ctor === undefined ?
        () => anonymousStructValue({}, type)
      : () => new ctor(),
    fields,
  }
}

// sizedLayout returns the layout of a field that is a struct of a hand-written
// package, or an array of those, given the size and alignment of the struct in
// Go. As in the layouts that the compiler writes, it has no fields to view.
function sizedLayout(
  type: TypeInfo | string | undefined,
  goSize: readonly [number, number],
): ByteLayout {
  const info = typeof type === 'string' ? typeRegistry.get(type) : type
  if (info?.kind === TypeKind.Array)
    return arrayLayout(info.length, sizedLayout(info.elemType, goSize))
  const name = typeof type === 'string' ? type : (type?.name ?? '')
  return reference(name, goSize[0], goSize[1])
}

function alignTo(offset: number, align: number): number {
  return Math.ceil(offset / align) * align
}
