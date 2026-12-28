import * as $ from "@goscript/builtin/index.js";

import { bitLen, pdqsort } from './pdqsort.js'

// Helper type for slice metadata
interface SliceMetadata<T> {
  backing: T[]
  offset: number
  length: number
  capacity: number
}

// LessFunc is a Go function value, which may be nil. As in Go, a nil one only
// panics when it is called, for a slice of two or more elements.
type LessFunc<R = $.MaybePromise<boolean>> =
  | ((i: number, j: number) => R)
  | null

function setInSlice<T>(slice: $.Slice<T>, i: number, value: T): void {
  if (!slice) return

  if ($.isArrayOrGoSlice(slice) || $.isTypedSlice(slice)) {
    ;$.sliceElems(slice)[$.sliceSlot(slice, i)] = value
  } else if (typeof slice === 'object' && '__meta__' in slice) {
    const meta = (slice as any).__meta__ as SliceMetadata<T>
    meta.backing[meta.offset + i] = value
  }
}

// sortIndexRange merge sorts indices[lo:hi], yielding each less result that is
// a promise.
function* sortIndexRange(
  indices: number[],
  lo: number,
  hi: number,
  less: LessFunc,
): $.CallbackRun<void> {
  // Insertion sort a short range.
  if (hi - lo <= 16) {
    for (let i = lo + 1; i < hi; i++) {
      const value = indices[i]
      let j = i
      while (j > lo) {
        const before = less!(value, indices[j - 1])
        if (!(before instanceof Promise ? yield before : before)) break
        indices[j] = indices[j - 1]
        j--
      }
      indices[j] = value
    }
    return
  }

  // Sort both halves, then merge them, taking the left on ties.
  const mid = lo + Math.floor((hi - lo) / 2)
  yield* sortIndexRange(indices, lo, mid, less)
  yield* sortIndexRange(indices, mid, hi, less)
  const merged: number[] = []
  let left = lo
  let right = mid
  while (left < mid && right < hi) {
    const before = less!(indices[right], indices[left])
    if (before instanceof Promise ? yield before : before) {
      merged.push(indices[right])
      right++
    } else {
      merged.push(indices[left])
      left++
    }
  }
  merged.push(...indices.slice(left, mid), ...indices.slice(right, hi))
  for (let i = 0; i < merged.length; i++) {
    indices[lo + i] = merged[i]
  }
}

// sliceOf returns the slice in x, which is a Go interface value holding a
// slice, possibly boxed as a named slice type with methods. It panics as
// reflect.Swapper does if x holds no slice or array. A nil slice is boxed with
// its type.
function sliceOf(x: unknown): $.Slice<unknown> {
  const s = $.isNamedValueBox(x) ? x.__goValue : x
  if (
    x === null ||
    !(s === null || ArrayBuffer.isView(s) || $.isArrayOrGoSlice(s))
  ) {
    if ($.isTypedNilValue(x)) return null
    const kind = x === null ? 'zero' : kindName($.dynamicTypeString(x))
    $.panic('reflect: call of Swapper on ' + kind + ' Value')
  }
  return s as $.Slice<unknown>
}

// kindName returns the name of the kind of a type that is no slice, from the
// Go text of the type. A named type is taken for a struct type, unless it is
// one of the basic types, which are named by their kind.
function kindName(type: string): string {
  const composite = /^(map|func|chan|\*|\[)/.exec(type)?.[0]
  if (composite === '*') return 'ptr'
  if (composite === '[') return 'array'
  return composite ?? (/^\w+$/.test(type) && type !== 'unknown' ? type : 'struct')
}

// Slice sorts the slice x given the provided less function. The sort is not
// stable, but leaves equal elements in the same order as in Go.
export function Slice<R extends $.MaybePromise<boolean>>(
  x: unknown,
  less: LessFunc<R>,
): $.CallbackResult<R, void> {
  return $.runCallbacks(
    (function* () {
      const s = sliceOf(x)
      if (!s) return

      const { backing, offset, length } = $.sliceRange(s)
      const elems = backing as unknown[]
      const data = {
        Less: less!,
        Swap: (i: number, j: number) => {
          const elem = elems[offset + i]
          elems[offset + i] = elems[offset + j]
          elems[offset + j] = elem
        },
      }
      yield* pdqsort(data, 0, length, bitLen(length))
    })(),
  )
}

// SliceIsSorted reports whether the slice x is sorted according to the provided less function
export function SliceIsSorted<R extends $.MaybePromise<boolean>>(
  x: unknown,
  less: LessFunc<R>,
): $.CallbackResult<R, boolean> {
  return $.runCallbacks(
    (function* () {
      const s = sliceOf(x)
      if (!s) return true

      for (let i = $.len(s) - 1; i > 0; i--) {
        const before = less!(i, i - 1)
        if (before instanceof Promise ? yield before : before) {
          return false
        }
      }
      return true
    })(),
  )
}

// SliceStable sorts the slice x while keeping the original order of equal elements
export function SliceStable<R extends $.MaybePromise<boolean>>(
  x: unknown,
  less: LessFunc<R>,
): $.CallbackResult<R, void> {
  return $.runCallbacks(
    (function* () {
      const s = sliceOf(x)
      if (!s) return

      const indices = Array.from({ length: $.len(s) }, (_, i) => i)
      yield* sortIndexRange(indices, 0, indices.length, less)
      const sorted = indices.map((index) => $.index(s, index))
      for (let i = 0; i < sorted.length; i++) {
        setInSlice(s, i, sorted[i])
      }
    })(),
  )
}
