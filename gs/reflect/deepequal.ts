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
import { ReflectValue } from './types.js'

export function DeepEqual(
  x: ReflectValue | null | undefined,
  y: ReflectValue | null | undefined,
): boolean {
  return deepValueEqual(x, y)
}

// deepValueEqual reports whether two values of the given static type are
// deeply equal. Without a type, or with that of an interface, they have the
// types they carry. The type tells a struct from a pointer to it, which is the
// same object, and an array from a slice.
function deepValueEqual(
  x: unknown,
  y: unknown,
  type?: $.TypeInfo | string,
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
    if (differentGoTypes(x, y)) {
      return false
    }
    info = dynamicTypeInfo(x) ?? dynamicTypeInfo(y)
  }

  // A box is a transparent carrier for the value of a type, so it also
  // compares with a raw value.
  const xBoxed = $.isNamedValueBox(x)
  const yBoxed = $.isNamedValueBox(y)
  if (xBoxed || yBoxed) {
    return deepValueEqual(
      xBoxed ? x.__goValue : x,
      yBoxed ? y.__goValue : y,
      info,
    )
  }
  if (isTypedNil(x) || isTypedNil(y)) {
    return isTypedNil(x) && isTypedNil(y) && !differentGoTypes(x, y)
  }

  // A pointer, slice, map or channel equals itself whatever it refers to. A
  // struct, array or complex number does not if it holds a NaN or a function.
  if (x === y && !isCompositeValue(x, info)) {
    return true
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
    return deepValueEqual(x.value, y.value, info)
  }
  if (xRef && $.isStructObject(x.value)) {
    return deepValueEqual(x.value, y, info)
  }
  if (yRef && $.isStructObject(y.value)) {
    return deepValueEqual(x, y.value, info)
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
      if (!y.has(key) || !deepValueEqual(value, y.get(key), elemType)) {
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

// goType returns the name of the Go type that a value in an interface
// carries, or undefined.
function goType(value: unknown): string | undefined {
  const name = (value as { __goType?: unknown }).__goType
  return typeof name === 'string' ? name : undefined
}

// differentGoTypes reports whether x and y both carry a Go type, and not the
// same one. The name of a type may be spelled in two ways, such as with any or
// interface {}, so types with different names are compared by their parts.
function differentGoTypes(x: unknown, y: unknown): boolean {
  const xType = goType(x)
  const yType = goType(y)
  if (xType === undefined || yType === undefined || xType === yType) {
    return false
  }
  const xInfo = (x as { __goTypeInfo?: $.TypeInfo | string }).__goTypeInfo
  const yInfo = (y as { __goTypeInfo?: $.TypeInfo | string }).__goTypeInfo
  return (
    xInfo === undefined ||
    yInfo === undefined ||
    !$.areTypeInfosIdentical(xInfo, yInfo)
  )
}

// dynamicTypeInfo returns the type that a value in an interface carries, or
// undefined. A struct object without a type is a value only if it is marked
// as one, and else a pointer.
function dynamicTypeInfo(value: unknown): $.TypeInfo | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }
  const name = goType(value)
  if (name !== undefined) {
    const info =
      $.resolveTypeInfo(
        (value as { __goTypeInfo?: $.TypeInfo | string }).__goTypeInfo,
      ) ?? $.resolveTypeInfo(name)
    if (info !== undefined) {
      return info
    }
    if (name.startsWith('*')) {
      return { kind: $.TypeKind.Pointer }
    }
  }
  return $.resolveTypeInfo(
    $.isMarkedAsStructValue(value) ?
      $.structValueTypeInfo(value)
    : $.arrayValueTypeInfo(value),
  )
}

// isTypedNil reports whether value is a nil of some type in an interface.
function isTypedNil(value: unknown): boolean {
  return (value as { __isTypedNil?: unknown }).__isTypedNil === true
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
