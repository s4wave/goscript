// Package cmp provides the Ordered constraint and the comparison functions.
//
// An explicitly instantiated call, such as cmp.Or[io.Writer](a, b), passes the
// compiler's generic type descriptor first. Or accepts and skips it.

import * as $ from '@goscript/builtin/index.js'

// Ordered represents the Go cmp.Ordered constraint: integer, float, and string
// types. Go's cmp.Ordered excludes bool; bigint covers int64/uint64.
export type Ordered = number | string | bigint

// Compare compares two values and returns:
// -1 if a < b
//  0 if a == b
//  1 if a > b
// Floating-point NaN orders below every non-NaN value and equals itself, as in
// Go's cmp.Compare; raw JS < / > would report two incomparable NaNs as equal.
export function Compare<T extends Ordered>(a: T, b: T): number {
  if (a < b) return -1
  if (a > b) return 1
  if (a === b) return 0
  const aNaN = a !== a
  const bNaN = b !== b
  if (aNaN && bNaN) return 0
  return aNaN ? -1 : 1
}

// Less reports whether a < b, treating NaN as less than any non-NaN value to
// match Go's cmp.Less.
export function Less<T extends Ordered>(a: T, b: T): boolean {
  if (a < b) return true
  return a !== a && b === b
}

// Or returns the first of its arguments that is not equal to that comparable
// type's zero value, or the zero value if every argument is zero, as in Go's
// cmp.Or.
export function Or<T>(typeArgs: $.GenericTypeArgs, ...vals: T[]): T
export function Or<T>(...vals: T[]): T
export function Or<T>(...args: unknown[]): T {
  const len = args.length
  const first = args[0]
  const start =
    typeof first === 'object' &&
    first !== null &&
    $.genericTypeArgsMarker in first
      ? 1
      : 0
  for (let i = start; i < len; i++) {
    const v = args[i]
    if (
      v !== 0 &&
      v !== '' &&
      v !== false &&
      v !== null &&
      v !== undefined &&
      v !== 0n
    ) {
      return v as T
    }
  }
  return len > start ? (args[len - 1] as T) : (undefined as T)
}
