// Package unsafe provides facilities for low-level programming including operations
// that violate the type system. The compiler replaces Alignof, Offsetof and Sizeof with
// constants, so their functions here throw errors.

import * as $ from '../builtin/index.js'

// isASCII reports whether s has one byte per character.
function isASCII(s: string): boolean {
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) >= 0x80) {
      return false
    }
  }
  return true
}

// lengthOf converts an IntegerType length, which is a bigint for 64-bit
// integer types, to a number.
function lengthOf(len: IntegerType): number {
  return typeof len === 'bigint' ? Number(len) : len
}

// ArbitraryType is a shorthand for an arbitrary Go type; it is not a real type.
export type ArbitraryType = unknown

// Pointer is a pointer type but a Pointer value may not be dereferenced.
export type Pointer = unknown

// IntegerType is a shorthand for an integer type; it is not a real type.
// 64-bit integer types are represented as bigint.
export type IntegerType = number | bigint

// Alignof returns the alignment of the (type of the) variable in bytes
// This operation is not meaningful in JavaScript/TypeScript.
export function Alignof(_variable: ArbitraryType): number {
  throw new Error(
    'unsafe.Alignof is not supported in JavaScript/TypeScript: memory alignment is not a meaningful concept in JavaScript',
  )
}

// Offsetof returns the field offset in bytes relative to the struct's address
// This operation is not meaningful in JavaScript/TypeScript.
export function Offsetof(_selector: ArbitraryType): number {
  throw new Error(
    'unsafe.Offsetof is not supported in JavaScript/TypeScript: memory layout and field offsets are not meaningful concepts in JavaScript',
  )
}

// Sizeof returns the size of the (type of the) variable in bytes
// This operation is not meaningful in JavaScript/TypeScript.
export function Sizeof(_variable: ArbitraryType): number {
  throw new Error(
    'unsafe.Sizeof is not supported in JavaScript/TypeScript: memory size is not a meaningful concept in JavaScript',
  )
}

// Add returns the pointer len bytes from ptr. The pointer may be outside of the
// memory that ptr points into, which only a read or write of it checks. The
// compiler passes the layout of the data that ptr points to where it knows it.
export function Add(
  ptr: Pointer,
  len: IntegerType,
  layout?: $.ByteLayout,
): Pointer {
  return $.unsafeAdd(ptr, len, layout)
}

// Slice returns a slice of len elements for a pointer to an element of a
// slice, from &s[i] or SliceData, sharing its backing array, or to the bytes of
// a string, from StringData, or to any other memory. The compiler passes the type hint of the
// elements when a typed array holds them: a slice held in a typed array of
// another kind of elements is then viewed as these elements, as
// unsafe.Slice((*byte)(unsafe.Pointer(&s[0])), n) views the memory of s. It
// passes the layout of any other elements that do not tell it.
export function Slice<T = number>(
  ptr: Pointer,
  len: IntegerType,
  elementHint?: string,
  layout?: $.ByteLayout,
): $.Slice<T> {
  // Go checks the length, and then that only nil has no elements.
  const n = lengthOf(len)
  if (n < 0) $.runtimePanic('runtime error: unsafe.Slice: len out of range')
  if (ptr === null) {
    if (n === 0) return null
    $.runtimePanic(
      'runtime error: unsafe.Slice: ptr is nil and len is not zero',
    )
  }

  // A pointer into a slice views its backing array from its element on.
  const element = sliceElementOf(ptr)
  if (element !== undefined) {
    return elementsAt(ptr, element, n, elementHint, layout) as $.Slice<T>
  }

  // Any other pointer into memory views the elements there.
  const view = $.unsafeSliceView(ptr, n, elementHint, layout)
  if (view !== undefined) {
    return view as $.Slice<T>
  }
  if (n === 0) return $.makeSlice<T>(0, 0, elementHint)
  throw new Error(
    'unsafe.Slice is not supported in JavaScript/TypeScript: direct memory access is not available in JavaScript',
  )
}

// SliceElement is the slice and element index that a pointer points to.
interface SliceElement {
  slice: $.Slice<unknown> | $.TypedSlice
  index: number
}

// sliceElementOf returns the slice element that ptr points to, for a pointer
// from SliceData or from &s[i], or undefined for any other pointer.
function sliceElementOf(ptr: Pointer): SliceElement | undefined {
  if ($.isVarRef(ptr) && ptr.__goCollection !== undefined) {
    const slice = ptr.__goCollection as $.Slice<unknown> | $.TypedSlice
    return { slice, index: ptr.__goIndex ?? 0 }
  }
  return undefined
}

// elementsAt returns the n elements from the one that ptr points to on, which
// may go on after its array in the array or struct that the array is part of.
function elementsAt(
  ptr: Pointer,
  { slice, index }: SliceElement,
  n: number,
  elementHint: string | undefined,
  layout?: $.ByteLayout,
): $.Slice<unknown> | $.TypedSlice {
  if (index + n > $.cap(slice as $.Slice<unknown>)) {
    const view = $.unsafeSliceView(ptr, n, elementHint, layout)
    if (view !== undefined) {
      return view
    }
  }
  return sliceAt(slice, index, n, elementHint)
}

// sliceAt returns the n elements of slice from index on, with capacity n, as
// elements of the kind elementHint names. A typed slice of another kind is
// viewed as these elements; any other slice is assumed to hold them already.
function sliceAt(
  slice: $.Slice<unknown> | $.TypedSlice,
  index: number,
  n: number,
  elementHint: string | undefined,
): $.Slice<unknown> | $.TypedSlice {
  const ctor = $.typedSliceConstructor(elementHint)
  const typed = $.typedElements(slice)
  if (ctor !== undefined && typed !== undefined && !(typed instanceof ctor)) {
    return $.typedMemoryView(typed, index, n, ctor)
  }
  return $.goSlice(slice as $.Slice<unknown>, index, index + n, index + n)
}

// SliceData returns a pointer to the underlying array of the slice: to its
// first element where it has capacity, or else to an unspecified place. It
// returns nil for a nil slice.
export function SliceData(slice: $.TypedSlice): $.VarRef<number> | null
export function SliceData<T>(slice: $.Slice<T>): $.VarRef<T> | null
export function SliceData<T>(
  slice: $.Slice<T> | $.TypedSlice,
): $.VarRef<T> | null {
  return $.sliceDataRef(slice as $.Slice<T>)
}

// String returns a string of the len bytes that ptr points to.
export function String(ptr: Pointer, len: IntegerType): string {
  // Go checks the length, and then that only nil has no bytes.
  const n = lengthOf(len)
  if (n < 0) $.runtimePanic('runtime error: unsafe.String: len out of range')
  if (n === 0) return ''
  if (ptr === null) {
    $.runtimePanic(
      'runtime error: unsafe.String: ptr is nil and len is not zero',
    )
  }

  // The data of a whole string is that string.
  if (
    ptr instanceof $.StringDataRef &&
    n === ptr.text.length &&
    isASCII(ptr.text)
  ) {
    return ptr.text
  }
  const element = sliceElementOf(ptr)
  const bytes =
    element === undefined ?
      $.unsafeSliceView(ptr, n, 'byte')
    : elementsAt(ptr, element, n, 'byte')
  if (bytes !== undefined) {
    return $.bytesToString(bytes as $.Slice<number>)
  }
  throw new Error(
    'unsafe.String is not supported in JavaScript/TypeScript: direct memory access is not available in JavaScript',
  )
}

// StringData returns a pointer to the bytes of a string, or nil for the empty
// string. As in Go, they must not be written.
export function StringData(str: string): $.VarRef<number> | null {
  return $.stringDataRef(str)
}

// Pointer converts a value to an unsafe.Pointer for atomic operations
// In JavaScript/TypeScript, this is just a pass-through function.
export function Pointer(value: unknown): Pointer {
  return value
}
