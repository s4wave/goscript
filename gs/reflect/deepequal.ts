// DeepEqual reports whether x and y are "deeply equal," defined as follows.
// Two values of identical type are deeply equal if one of the following cases applies.
// Values of distinct types are never deeply equal.
//
// Array values are deeply equal when their corresponding elements are deeply equal.
//
// Struct values are deeply equal if their corresponding fields,
// both exported and unexported, are deeply equal.
//
// Func values are deeply equal if both are nil; otherwise they are not deeply equal.
//
// Interface values are deeply equal if they hold deeply equal concrete values.
//
// Map values are deeply equal when all of the following are true:
// they are both nil or both non-nil, they have the same length,
// and either they are the same map object or their corresponding keys
// (matched using Go equality) map to deeply equal values.
//
// Pointer values are deeply equal if they are equal using Go's == operator
// or if they point to deeply equal values.
//
// Slice values are deeply equal when all of the following are true:
// they are both nil or both non-nil, they have the same length,
// and either they point to the same initial entry of the same underlying array
// (that is, &x[0] == &y[0]) or their corresponding elements (up to length) are deeply equal.
// Note that a non-nil empty slice and a nil slice (for example, []byte{} and []byte(nil))
// are not deeply equal.
//
// Other values - numbers, bools, strings, and channels - are deeply equal
// if they are equal using Go's == operator.
//
// In general DeepEqual is a recursive relaxation of Go's == operator.
// However, this idea is impossible to implement without some inconsistency.
// Specifically, it is possible for a value to be unequal to itself,
// either because it is of func type (uncomparable in general)
// or because it is a floating-point NaN value (not equal to itself in floating-point comparison),
// or because it is an array, struct, or interface containing
// such a value.
// On the other hand, pointer values are always equal to themselves,
// even if they point at or contain such problematic values,
// because they compare equal using Go's == operator, and that
// is a sufficient condition to be deeply equal, regardless of content.
// DeepEqual has been defined so that the same short-cut applies
// to slices and maps: if x and y are the same slice or the same map,
// they are deeply equal regardless of content.
//
// As DeepEqual traverses the data values it may find a cycle. The
// second and subsequent times that DeepEqual compares two pointer
// values that have been compared before, it treats the values as
// equal rather than examining the values to which they point.
// This ensures that DeepEqual terminates.
import * as $ from '../builtin/index.js'
import { TypeOf } from './type.js'
import { ReflectValue } from './types.js'

export function DeepEqual(
  x: ReflectValue | null | undefined,
  y: ReflectValue | null | undefined,
): boolean {
  return deepValueEqual(x, y, undefined, new globalThis.Map())
}

// deepValueEqual reports whether two values of the given static type are
// deeply equal. Without a type, or with that of an interface, they have the
// types they carry. The type tells a struct from a pointer to it, which is the
// same object, and an array from a slice. The pairs of pointers, slices and
// maps that were compared before are in visited.
function deepValueEqual(
  x: unknown,
  y: unknown,
  type: $.TypeInfo | string | undefined,
  visited: VisitedPairs,
): boolean {
  // Functions are equal only if both are nil.
  if (x === null || y === null || x === undefined || y === undefined) {
    return x === y
  }
  if (typeof x === 'function' || typeof y === 'function') {
    return false
  }

  // Two interfaces are equal only if they hold values of the same type.
  let info = $.resolveTypeInfo(type)
  if (info === undefined || info.kind === $.TypeKind.Interface) {
    if (!sameDynamicType(x, y)) {
      return false
    }
    info = dynamicTypeInfo(x) ?? dynamicTypeInfo(y)
  }

  // A box is a transparent carrier for the value of a type, so it also
  // compares with a raw value. A nil has two forms: a typed nil and a box that
  // holds null.
  if (isCarrier(x) || isCarrier(y)) {
    return deepValueEqual(carriedValue(x), carriedValue(y), info, visited)
  }

  // A pointer, slice, map or channel equals itself whatever it refers to. A
  // struct, array or complex number does not if it holds a NaN or a function.
  if (x === y && !isCompositeValue(x, info)) {
    return true
  }

  // Other channels are different, whatever they hold.
  if (isChannel(x, info) || isChannel(y, info)) {
    return false
  }

  // Values that refer to themselves are compared once: a pair of references
  // that is compared again is equal if the rest is. The pair of structs that
  // two pointers point to may be the same objects, but structs are not
  // looked up here.
  if (isReference(x, info) && isReference(y, info)) {
    let seen = visited.get(x)
    if (seen?.has(y)) {
      return true
    }
    if (seen === undefined) {
      seen = new Set()
      visited.set(x, seen)
    }
    seen.add(y)
  }

  // Pointers are equal if they are the same or if they point to deeply equal
  // values. A pointer to a struct is either the struct object itself, as &T{}
  // and reflect.New make it, or a reference to a struct variable, as &v makes
  // it.
  if (info?.kind === $.TypeKind.Pointer) {
    if ($.pointerEqual(x, y)) {
      return true
    }
    info = $.resolveTypeInfo(info.elemType)
  }
  const xRef = $.isVarRef(x)
  const yRef = $.isVarRef(y)
  if (xRef && yRef) {
    return deepValueEqual(x.value, y.value, info, visited)
  }
  if (xRef && $.isStructObject(x.value)) {
    return deepValueEqual(x.value, y, info, visited)
  }
  if (yRef && $.isStructObject(y.value)) {
    return deepValueEqual(x, y.value, info, visited)
  }

  // Different types are never equal
  if (typeof x !== typeof y) {
    return false
  }

  // Handle arrays and slices, which are JavaScript arrays or windows on a
  // backing array. Slices of the same storage are equal, but not arrays.
  const xs = sliceWindow(x)
  const ys = sliceWindow(y)
  if (xs !== null && ys !== null) {
    if (xs.length !== ys.length) {
      return false
    }
    if (!isCompositeValue(x, info) && sameStorage(xs, ys)) {
      return true
    }
    const elemType =
      info?.kind === $.TypeKind.Array || info?.kind === $.TypeKind.Slice ?
        info.elemType
      : undefined
    for (let i = 0; i < xs.length; i++) {
      if (
        !deepValueEqual(
          xs.backing[xs.offset + i],
          ys.backing[ys.offset + i],
          elemType,
          visited,
        )
      ) {
        return false
      }
    }
    return true
  }

  // Dates (such as within time.Time) have no enumerable fields to compare.
  if (x instanceof globalThis.Date && y instanceof globalThis.Date) {
    return x.getTime() === y.getTime()
  }

  // Handle Maps
  if (x instanceof globalThis.Map && y instanceof globalThis.Map) {
    if (x.size !== y.size) {
      return false
    }
    const elemType = info?.kind === $.TypeKind.Map ? info.elemType : undefined
    for (const [key, value] of x) {
      if (
        !y.has(key) ||
        !deepValueEqual(value, y.get(key), elemType, visited)
      ) {
        return false
      }
    }
    return true
  }

  // Handle objects (structs)
  if (typeof x === 'object' && typeof y === 'object') {
    // A struct object only equals a struct object.
    if ($.isStructObject(x) !== $.isStructObject(y)) {
      return false
    }

    const keysX = $.ownKeys(x)
    const keysY = $.ownKeys(y)
    if (keysX.length !== keysY.length) {
      return false
    }
    const struct =
      info?.kind === $.TypeKind.Struct ?
        info
      : $.resolveTypeInfo($.structValueTypeInfo(x))
    const fields = struct?.kind === $.TypeKind.Struct ? struct.fields : []
    for (const key of keysX) {
      const field = fields.find((f) => $.structFieldRuntimeKey(f) === key)
      if (
        !keysY.includes(key) ||
        !deepValueEqual(
          (x as Record<string, unknown>)[key],
          (y as Record<string, unknown>)[key],
          field?.type,
          visited,
        )
      ) {
        return false
      }
    }
    return true
  }

  // For primitive values, use direct comparison
  return x === y
}

// sameDynamicType reports whether two values that interfaces hold have the same
// type, as far as they tell it: a number that is not boxed does not.
function sameDynamicType(x: unknown, y: unknown): boolean {
  if (hasGoType(x) && hasGoType(y)) {
    if ($.sameGoType(x, y)) {
      return instanceName(x) === instanceName(y)
    }
    // Reflect names the instance of a generic type in the type of a value, and
    // compiled code names it in the type information alone.
    return (
      (x.__goType.endsWith(']') || y.__goType.endsWith(']')) &&
      TypeOf(x as ReflectValue) === TypeOf(y as ReflectValue)
    )
  }
  if ($.isStructObject(x) && $.isStructObject(y)) {
    return TypeOf(x as ReflectValue) === TypeOf(y as ReflectValue)
  }
  return !isOtherThanRaw(x, y) && !isOtherThanRaw(y, x)
}

// instanceName returns the name of the instance of a generic type that value has,
// or '' for another type. The instances of a type share its Go type string.
function instanceName(value: { __goTypeInfo?: $.TypeInfo | string }): string {
  let info = value.__goTypeInfo
  if (typeof info === 'object' && info.kind === $.TypeKind.Pointer) {
    info = info.elemType
  }
  const name = typeof info === 'object' ? (info.name ?? '') : (info ?? '')
  return name.endsWith(']') ? name : ''
}

// isOtherThanRaw reports whether raw is a string or bool, which an interface
// holds as it is, and value is one of a named type.
function isOtherThanRaw(raw: unknown, value: unknown): boolean {
  return (
    (typeof raw === 'string' || typeof raw === 'boolean') &&
    hasGoType(value) &&
    value.__goType !== (typeof raw === 'string' ? 'string' : 'bool')
  )
}

// hasGoType reports whether a value in an interface carries its Go type.
function hasGoType(
  value: unknown,
): value is { __goType: string; __goTypeInfo?: $.TypeInfo | string } {
  return typeof (value as { __goType?: unknown }).__goType === 'string'
}

// dynamicTypeInfo returns the type that a value in an interface carries, or
// undefined. A struct object without a type is a value only if it is marked
// as one, and else a pointer.
function dynamicTypeInfo(value: unknown): $.TypeInfo | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }
  if (hasGoType(value)) {
    const info =
      $.resolveTypeInfo(value.__goTypeInfo) ?? $.resolveTypeInfo(value.__goType)
    if (info !== undefined) {
      return info
    }
    if (value.__goType.startsWith('*')) {
      return { kind: $.TypeKind.Pointer }
    }
  }
  return $.resolveTypeInfo(
    $.isMarkedAsStructValue(value) ?
      $.structValueTypeInfo(value)
    : $.arrayValueTypeInfo(value),
  )
}

// VisitedPairs holds, for each reference on the left of a comparison, those on
// the right that it was compared with.
type VisitedPairs = globalThis.Map<object, Set<object>>

// isCarrier reports whether value carries a Go value in an interface, as a box
// or a typed nil does, instead of being it.
function isCarrier(value: unknown): boolean {
  return $.isNamedValueBox(value) || isTypedNil(value)
}

// carriedValue returns the Go value that value carries, or value itself if it
// carries none.
function carriedValue(value: unknown): unknown {
  if (isTypedNil(value)) {
    return null
  }
  return $.isNamedValueBox(value) ? (value.__goValue ?? null) : value
}

// isTypedNil reports whether value is a nil of some type in an interface.
function isTypedNil(value: unknown): boolean {
  return (value as { __isTypedNil?: unknown }).__isTypedNil === true
}

// isChannel reports whether value, of the type info if known, is a channel.
function isChannel(value: unknown, info: $.TypeInfo | undefined): boolean {
  if (info !== undefined) {
    return info.kind === $.TypeKind.Channel
  }
  return (
    !$.isStructObject(value) &&
    typeof (value as Partial<$.Channel<unknown>>).selectReceive === 'function'
  )
}

// isReference reports whether value, of the type info if known, is a pointer,
// slice or map, through which a value can refer to itself.
function isReference(
  value: unknown,
  info: $.TypeInfo | undefined,
): value is object {
  switch (info?.kind) {
    case $.TypeKind.Pointer:
    case $.TypeKind.Slice:
    case $.TypeKind.Map:
      return typeof value === 'object'
    case undefined:
      return typeof value === 'object' && !isCompositeValue(value, info)
    default:
      return false
  }
}

// isCompositeValue reports whether value, of the type info if known, is a
// struct, an array or a complex number, which is equal to itself only if each
// of its parts is.
function isCompositeValue(
  value: unknown,
  info: $.TypeInfo | undefined,
): boolean {
  switch (info?.kind) {
    case $.TypeKind.Struct:
    case $.TypeKind.Array:
      return true
    case undefined:
      return (
        $.isArrayValue(value) ||
        $.isMarkedAsStructValue(value) ||
        ($.isComplexValue(value) && !$.isStructObject(value))
      )
    case $.TypeKind.Basic:
      return $.isComplexValue(value)
    default:
      return false
  }
}

// SliceWindow is a part of a backing array.
interface SliceWindow {
  backing: ArrayLike<unknown>
  offset: number
  length: number
}

// sameStorage reports whether two windows start at the same element.
function sameStorage(x: SliceWindow, y: SliceWindow): boolean {
  // Typed slices are views, which may differ, of a shared buffer.
  if (ArrayBuffer.isView(x.backing) && ArrayBuffer.isView(y.backing)) {
    return (
      x.backing.buffer === y.backing.buffer &&
      x.backing.byteOffset === y.backing.byteOffset &&
      x.offset === y.offset
    )
  }
  return x.backing === y.backing && x.offset === y.offset
}

// sliceWindow returns the elements of a JavaScript array or of a slice window
// as a backing array, offset and length, or null for any other value.
function sliceWindow(value: unknown): SliceWindow | null {
  // An array, or a typed slice, which is a view of exactly its elements, is a
  // window over itself.
  if (globalThis.Array.isArray(value) || ArrayBuffer.isView(value)) {
    const elements = value as ArrayLike<unknown>
    return { backing: elements, offset: 0, length: elements.length }
  }

  // A slice window carries its backing array, offset and length.
  if (value !== null && typeof value === 'object' && '__meta__' in value) {
    const meta = (
      value as {
        __meta__?: { backing?: unknown; offset?: number; length?: number }
      }
    ).__meta__
    if (
      meta &&
      (globalThis.Array.isArray(meta.backing) ||
        ArrayBuffer.isView(meta.backing)) &&
      typeof meta.length === 'number'
    ) {
      return {
        backing: meta.backing as ArrayLike<unknown>,
        offset: meta.offset ?? 0,
        length: meta.length,
      }
    }
  }

  // Any other value is not a slice.
  return null
}
