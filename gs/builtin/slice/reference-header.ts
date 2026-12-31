import { runtimePanic } from '../panic.js'
import { cap, goSlice, sliceDataRef, sliceLen, type Slice } from '../slice.js'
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

// A pointer to a managed field can be read at its actual address, including
// after a field offset calculation. Never treat arbitrary bytes as references.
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
        runtimePanic('unsafe: cannot overwrite a managed reference word')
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

// A []*T and a []struct{ p unsafe.Pointer } have the same backing words.
// Adapt the backing array, not a copy of the current elements. Appending
// in place or reslicing then keeps the same aliases and spare capacity.
const sliceOrigins = new WeakMap<object, unknown[]>()
const projectedElements = new WeakSet<object>()

function pointerSlice(
  slice: Slice<unknown>,
  from: PointerElement,
  to: PointerElement,
): Slice<unknown> {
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
  const view = new Proxy(backing, {
    get(array, k) {
      if (typeof k !== 'string' || !/^(0|[1-9]\d*)$/.test(k))
        return Reflect.get(array, k)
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
      if (typeof k !== 'string' || !/^(0|[1-9]\d*)$/.test(k))
        return Reflect.set(array, k, value)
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

// A managed reference has no addressable bytes. A view of its Go header
// exposes the individual words by offset, never manufacturing pointers from
// JavaScript numbers. Zero-sized alignment fields do not consume a word.
export function referenceHeader(
  pointer: object,
  source: Extract<ByteLayout, { kind: 'reference' }>,
  layout: Extract<ByteLayout, { kind: 'struct' }>,
): object | undefined {
  if (!isVarRef(pointer) || !layout.create || layout.size !== source.size)
    return undefined
  const fields = layout.fields.filter((f) => f.layout.size !== 0)
  if (fields.some((f, i) => f.offset !== i * 8 || f.layout.size !== 8))
    return undefined
  const isPointer = (word: ByteLayout) =>
    word.kind === 'reference' && word.reference === 'pointer'
  const isInt = (word: ByteLayout) =>
    word.kind === 'scalar' && word.scalar === 'int'

  let view: object
  if (
    source.reference === 'interface' &&
    fields.length === 2 &&
    fields.every((f) => isPointer(f.layout))
  ) {
    view = layout.create()
    interfaceHeader(view, fields, pointer)
  } else if (
    source.reference === 'slice' &&
    fields.length === 3 &&
    isPointer(fields[0].layout) &&
    isInt(fields[1].layout) &&
    isInt(fields[2].layout)
  ) {
    view = layout.create()
    sliceHeader(view, fields, pointer as VarRef<Slice<unknown>>)
  } else return undefined
  markPointerAlias(pointer, view)
  return view
}

// Interface headers carry a comparable type pointer and a data pointer.
// Intern the former. Pointer values occupy the data word directly. Other
// values use a box so a header copy preserves the dynamic type.
const typePointers = new Map<string, Readonly<{ name: string }>>()
function typePointer(value: unknown) {
  if (value == null) return null
  const name = dynamicTypeString(value)
  let token = typePointers.get(name)
  if (token === undefined) {
    token = Object.freeze({ name })
    typePointers.set(name, token)
  }
  return token
}

function interfaceHeader(
  view: object,
  fields: Fields,
  source: VarRef<unknown>,
) {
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
      const value = source.value
      if (value == null) return null
      if (dynamicTypeString(value).startsWith('*'))
        return isTypedNilValue(value) ? null : value
      if (!data || !Object.is(data.value, value)) data = varRef(value)
      return data
    },
    set(value: object | null) {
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

// The pointer keeps the original backing window alive across a header copy.
const slices = new WeakMap<object, Slice<unknown>>()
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
  Object.defineProperty(view, fields[2].key, {
    get: () => cap(source.value),
    set: (capacity: number) => {
      source.value = goSlice(source.value, 0, sliceLen(source.value), capacity)
    },
  })
}
