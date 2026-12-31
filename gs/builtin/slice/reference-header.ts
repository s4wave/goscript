import { runtimePanic } from '../panic.js'
import {
  cap,
  goSlice,
  sliceDataRef,
  sliceLen,
  stringLen,
  type Slice,
} from '../slice.js'
import { stringDataRef } from '../string-data.js'
import {
  dynamicTypeString,
  interfaceValue,
  isTypedNilValue,
  markPointerAlias,
} from '../type.js'
import { isVarRef, varRef, type VarRef } from '../varRef.js'
import type { ByteLayout, PointerElement } from './memory.js'
import { sliceProxyFromBacking, sliceRange } from './slice-core.js'

type Fields = Extract<ByteLayout, { kind: 'struct' }>['fields']
type Reference = Extract<ByteLayout, { kind: 'reference' }>

// referenceView returns a reference that reads the managed reference at source
// as the layout to, or undefined if they have no view in common. The address
// may come from a field offset. Arbitrary bytes are never read as references.
export function referenceView(
  source: VarRef<unknown>,
  from: Reference,
  to: Reference,
): VarRef<unknown> | undefined {
  let view: VarRef<unknown>
  if (
    to.reference === 'pointer' &&
    (from.reference === 'interface' ||
      from.reference === 'slice' ||
      from.reference === 'map')
  ) {
    view = {
      __isVarRef: true,
      get value() {
        const value = source.value
        if (from.reference === 'interface') return typePointer(value)
        if (from.reference === 'slice')
          return sliceDataRef(value as Slice<unknown>)
        return value
      },
      set value(_value: unknown) {
        rejectReferenceWrite()
      },
    }
  } else if (
    from.pointerElement &&
    to.pointerElement &&
    (from.pointerElement === true) !== (to.pointerElement === true)
  ) {
    const a = from.pointerElement
    const b = to.pointerElement
    view = {
      __isVarRef: true,
      get value() {
        return pointerSlice(source.value as Slice<unknown>, a, b)
      },
      set value(value) {
        source.value = pointerSlice(value, b, a)
      },
    }
  } else return undefined
  markPointerAlias(source, view)
  return view
}

// sliceOrigins holds the backing array that each view of pointerSlice adapts.
const sliceOrigins = new WeakMap<object, unknown[]>()

// projectedElements holds the structs that read their pointer from the array.
const projectedElements = new WeakSet<object>()

// pointerSlice returns slice with its elements converted between pointers and
// structs that wrap one, since a []*T and a []struct{ p unsafe.Pointer } have
// the same backing words. It adapts the backing array, not a copy of the
// current elements, so appending in place or reslicing keeps the same aliases
// and spare capacity.
function pointerSlice(
  slice: Slice<unknown>,
  from: PointerElement,
  to: PointerElement,
): Slice<unknown> {
  // A slice that is already a view returns to the array it adapts.
  if (slice === null) return null
  const { backing, offset, length } = sliceRange(slice)
  if (!Array.isArray(backing)) runtimePanic('unsafe: invalid pointer slice')
  const capacity = cap(slice)
  const original = sliceOrigins.get(backing)
  if (original) return sliceProxyFromBacking(original, offset, length, capacity)

  // When append grows the array it copies the projected structs. Detach
  // their words from the old storage before exposing the new backing.
  if (from !== true) {
    for (let i = offset; i < offset + length; i++) {
      const item = backing[i]
      if (projectedElements.has(item))
        backing[i] = Object.assign(from.create(), {
          [from.key]: item[from.key],
        })
    }
  }

  // Convert each element as it is read or written.
  const view = new Proxy(backing, {
    get(array, k) {
      // Any property but an element is that of the array itself.
      if (typeof k !== 'string' || !/^(0|[1-9]\d*)$/.test(k))
        return Reflect.get(array, k)

      // Read the pointer out of its struct, or a struct that reads it in turn.
      const i = Number(k)
      if (i >= array.length) return undefined
      if (from !== true) return Reflect.get(array[i] as object, from.key)
      if (to === true) return array[i]
      const item = to.create()
      projectedElements.add(item)
      return Object.defineProperty(item, to.key, {
        enumerable: true,
        get: () => array[i],
        set: (value) => {
          array[i] = value
        },
      })
    },
    set(array, k, value) {
      // Any property but an element is that of the array itself.
      if (typeof k !== 'string' || !/^(0|[1-9]\d*)$/.test(k))
        return Reflect.set(array, k, value)

      // Store the pointer, in the struct that wraps it if there is one.
      const ptr = to === true ? value : Reflect.get(value, to.key)
      const i = Number(k)
      if (from === true) array[i] = ptr
      else {
        const item = (array[i] ??= from.create())
        Reflect.set(item as object, from.key, ptr)
      }
      return true
    },
  })
  sliceOrigins.set(view, backing)
  return sliceProxyFromBacking(view, offset, length, capacity)
}

// rejectReferenceWrite panics on a write to a word that only its variable may
// change.
function rejectReferenceWrite(): never {
  return runtimePanic('unsafe: cannot overwrite a managed reference word')
}

// referenceHeader returns a view of the Go header of the interface, string or
// slice at pointer as a struct of its words, or undefined for any other layout.
// The words are never pointers made from JavaScript numbers. Zero-sized
// alignment fields do not take up a word.
export function referenceHeader(
  pointer: object,
  source: Extract<ByteLayout, { kind: 'reference' }>,
  layout: Extract<ByteLayout, { kind: 'struct' }>,
): object | undefined {
  // The words must be eight bytes each and fill the header, except that a
  // slice can also be viewed through its first two words.
  if (!isVarRef(pointer) || !layout.create) return undefined
  if (
    layout.size !== source.size &&
    !(source.reference === 'slice' && layout.size === 16)
  )
    return undefined
  const fields = layout.fields.filter((f) => f.layout.size !== 0)
  if (fields.some((f, i) => f.offset !== i * 8 || f.layout.size !== 8))
    return undefined
  const isPointer = (word: ByteLayout) =>
    word.kind === 'reference' && word.reference === 'pointer'
  const isInt = (word: ByteLayout) =>
    word.kind === 'scalar' && (word.scalar === 'int' || word.scalar === 'uint')

  // Match the layout to a type and data word, a data and length word, or a
  // slice's three words.
  let view: object
  if (
    source.reference === 'interface' &&
    fields.length === 2 &&
    fields.every((f) => isPointer(f.layout))
  ) {
    view = layout.create()
    interfaceHeader(view, fields, pointer)
  } else if (
    source.reference === 'string' &&
    fields.length === 2 &&
    isPointer(fields[0].layout) &&
    isInt(fields[1].layout)
  ) {
    view = layout.create()
    const text = pointer as VarRef<string>
    Object.defineProperty(view, fields[0].key, {
      get: () => stringDataRef(text.value),
      set: rejectReferenceWrite,
    })
    Object.defineProperty(view, fields[1].key, {
      get: () => stringLen(text.value),
      set: rejectReferenceWrite,
    })
  } else if (
    source.reference === 'slice' &&
    (fields.length === 2 || (fields.length === 3 && isInt(fields[2].layout))) &&
    isPointer(fields[0].layout) &&
    isInt(fields[1].layout)
  ) {
    view = layout.create()
    sliceHeader(view, fields, pointer as VarRef<Slice<unknown>>)
  } else return undefined
  markPointerAlias(pointer, view)
  return view
}

// typePointers interns the type word of each dynamic type, which compares equal
// for equal types.
const typePointers = new Map<string, Readonly<{ name: string }>>()

// typePointer returns the type word of the interface value.
function typePointer(value: unknown) {
  // Every value of a type shares the token of its name.
  if (value == null) return null
  const name = dynamicTypeString(value)
  let token = typePointers.get(name)
  if (token === undefined) {
    token = Object.freeze({ name })
    typePointers.set(name, token)
  }
  return token
}

// interfaceHeader defines the type and data words of the interface at source on
// view. A pointer is the data word itself. Any other value has a box there, so
// that a copy of the header keeps the dynamic type.
function interfaceHeader(
  view: object,
  fields: Fields,
  source: VarRef<unknown>,
) {
  // The type word is held until the data word that completes it is written.
  let tag: { name: string } | null | undefined
  let data: VarRef<unknown> | null = null
  Object.defineProperty(view, fields[0].key, {
    get: () => typePointer(source.value),
    set: (value) => {
      tag = value
    },
  })
  Object.defineProperty(view, fields[1].key, {
    get() {
      // Keep one box per value, so that repeated reads compare equal.
      const value = source.value
      if (value == null) return null
      if (dynamicTypeString(value).startsWith('*'))
        return isTypedNilValue(value) ? null : value
      if (!data || !Object.is(data.value, value)) data = varRef(value)
      return data
    },
    set(value: object | null) {
      // Rebuild the interface value from both words, which must agree.
      const type = tag === undefined ? typePointer(source.value) : tag
      tag = undefined
      if (value === null) {
        source.value = type === null ? null : interfaceValue(null, type.name)
      } else if (type?.name.startsWith('*')) {
        if (typePointer(value) !== type)
          runtimePanic('unsafe: incompatible interface header')
        source.value = value
      } else {
        if (!isVarRef(value) || typePointer(value.value) !== type)
          runtimePanic('unsafe: incompatible interface header')
        source.value = value.value
        data = value
      }
    },
  })
}

// slices holds the slice that each data word was read from, which keeps its
// backing window across a copy of the header.
const slices = new WeakMap<object, Slice<unknown>>()

// sliceHeader defines the data, length and capacity words of the slice at
// source on view.
function sliceHeader(
  view: object,
  fields: Fields,
  source: VarRef<Slice<unknown>>,
) {
  Object.defineProperty(view, fields[0].key, {
    get() {
      const ptr = sliceDataRef(source.value)
      if (ptr !== null) slices.set(ptr, source.value)
      return ptr
    },
    set(value: object | null) {
      // Rebinding only the data word would retain a capacity that might
      // exceed the new backing store.
      if (fields.length === 2) rejectReferenceWrite()
      if (value === null) source.value = null
      else {
        const original = slices.get(value)
        if (original === undefined) runtimePanic('unsafe: unknown slice data')
        source.value = original
      }
    },
  })
  Object.defineProperty(view, fields[1].key, {
    get: () => sliceLen(source.value),
    set: (len: number) => {
      source.value = goSlice(source.value, 0, len)
    },
  })
  if (fields.length === 2) return
  Object.defineProperty(view, fields[2].key, {
    get: () => cap(source.value),
    set: (capacity: number) => {
      source.value = goSlice(source.value, 0, sliceLen(source.value), capacity)
    },
  })
}
