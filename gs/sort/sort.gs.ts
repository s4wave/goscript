import * as $ from '@goscript/builtin/index.js'

import { lessFloat64 } from './order.js'
import { bitLen, insertionSort, type LessSwap, pdqsort } from './pdqsort.js'
import { SearchFloat64s, SearchInts, SearchStrings } from './search.gs.js'

// Interface defines the methods required for sorting.
// Less and Swap may be async: a Go type implementing sort.Interface can do
// async work (e.g. block I/O) in Swap/Less, which transpiles to an async
// method. Sort/Stable/IsSorted await these.
export interface Interface {
  Len(): number | Promise<number>
  Less(i: number, j: number): boolean | Promise<boolean>
  Swap(i: number, j: number): void | Promise<void>
}

// Interface is registered with the runtime type system, so reflection sees
// an interface type with its methods.
$.registerInterfaceType('sort.Interface', null, [
  $.methodSignature('Len', [], [$.basicType('int')]),
  $.methodSignature(
    'Less',
    [
      ['i', $.basicType('int')],
      ['j', $.basicType('int')],
    ],
    [$.basicType('bool')],
  ),
  $.methodSignature('Swap', [
    ['i', $.basicType('int')],
    ['j', $.basicType('int')],
  ]),
])

// Helper type for slice metadata
interface SliceMetadata<T> {
  backing: T[]
  offset: number
  length: number
  capacity: number
}

// IntSlice attaches the methods of Interface to []int, sorting in
// increasing order. As for other named slice types, the methods are
// functions taking the slice as the receiver.
export type IntSlice = $.Slice<number>

$.registerNamedType('sort.IntSlice', $.sliceType($.basicType('int')))

export function IntSlice_Len(x: IntSlice): number {
  return $.len(x)
}

export function IntSlice_Less(x: IntSlice, i: number, j: number): boolean {
  return ($.index(x, i) as number) < ($.index(x, j) as number)
}

export function IntSlice_Swap(x: IntSlice, i: number, j: number): void {
  swapInSlice(x, i, j)
}

export function IntSlice_Search(p: IntSlice, x: number): number {
  return SearchInts(p, x)
}

export function IntSlice_Sort(x: IntSlice): void {
  Ints(x)
}

// Float64Slice attaches the methods of Interface to []float64, sorting in
// increasing order, with not-a-number values ordered before other values.
export type Float64Slice = $.Slice<number>

$.registerNamedType('sort.Float64Slice', $.sliceType($.basicType('float64')))

export function Float64Slice_Len(x: Float64Slice): number {
  return $.len(x)
}

export function Float64Slice_Less(
  x: Float64Slice,
  i: number,
  j: number,
): boolean {
  return lessFloat64($.index(x, i) as number, $.index(x, j) as number)
}

export function Float64Slice_Swap(x: Float64Slice, i: number, j: number): void {
  swapInSlice(x, i, j)
}

export function Float64Slice_Search(p: Float64Slice, x: number): number {
  return SearchFloat64s(p, x)
}

export function Float64Slice_Sort(x: Float64Slice): void {
  Float64s(x)
}

// StringSlice attaches the methods of Interface to []string, sorting in
// increasing order.
export type StringSlice = $.Slice<string>

$.registerNamedType('sort.StringSlice', $.sliceType($.basicType('string')))

export function StringSlice_Len(x: StringSlice): number {
  return $.len(x)
}

export function StringSlice_Less(
  x: StringSlice,
  i: number,
  j: number,
): boolean {
  return ($.index(x, i) as string) < ($.index(x, j) as string)
}

export function StringSlice_Swap(x: StringSlice, i: number, j: number): void {
  swapInSlice(x, i, j)
}

export function StringSlice_Search(p: StringSlice, x: string): number {
  return SearchStrings(p, x)
}

export function StringSlice_Sort(x: StringSlice): void {
  Strings(x)
}

// Sort sorts data in ascending order as determined by the Less method. It is
// not stable, but leaves equal elements in the same order as in Go. It returns
// a promise only when a method of data does, so an async sort.Interface
// implementer sorts correctly; the data is fully ordered before that promise
// resolves.
export function Sort(data: Interface | null): void | Promise<void> {
  return sortInterface(data, (sortData, n) =>
    pdqsort(sortData, 0, n, bitLen(n)),
  )
}

// Stable sorts data in ascending order as determined by the Less method,
// keeping the original order of equal elements. For n elements it makes
// O(n*log(n)) calls of Less and O(n*log(n)*log(n)) calls of Swap.
export function Stable(data: Interface | null): void | Promise<void> {
  return sortInterface(data, stable)
}

// sortInterface sorts data with run, which gets the length of data.
function sortInterface(
  data: Interface | null,
  run: (data: LessSwap, n: number) => $.CallbackRun<void>,
): void | Promise<void> {
  const sortData: Interface = $.pointerValue(data)
  return $.runCallbacks<void | Promise<void>, void>(
    (function* () {
      const len = sortData.Len()
      yield* run(sortData, len instanceof Promise ? yield len : len)
    })(),
  )
}

// stableBlock is the length of the blocks that stable sorts by insertion.
const stableBlock = 20

// stable sorts data as Go does: it sorts short blocks by insertion and then
// merges pairs of them in place. Here and below, a method result is yielded
// only if it is a promise (see CallbackRun), as a yield costs more than most
// methods.
function* stable(data: LessSwap, n: number): $.CallbackRun<void> {
  // Sort each block by insertion.
  for (let start = 0; start < n; start += stableBlock) {
    yield* insertionSort(data, start, Math.min(start + stableBlock, n))
  }

  // Merge pairs of blocks of twice the length each time. Two blocks that are
  // in order already need no merge.
  for (let size = stableBlock; size < n; size *= 2) {
    for (let mid = size; mid < n; mid += 2 * size) {
      const less = data.Less(mid, mid - 1)
      if (less instanceof Promise ? yield less : less) {
        yield* symMerge(data, mid - size, mid, Math.min(mid + size, n))
      }
    }
  }
}

// symMerge merges the sorted data[a:m] and data[m:b], neither of them empty,
// with the SymMerge algorithm of Kim and Kutzner, "Stable Minimum Storage
// Merging by Symmetric Comparisons", as Go does.
function* symMerge(
  data: LessSwap,
  a: number,
  m: number,
  b: number,
): $.CallbackRun<void> {
  // One element is inserted where a binary search finds its place: before
  // the first of data[m:b] that is not less than data[a], or after the last
  // of data[a:m] that is not greater than data[m].
  if (m - a === 1) {
    let i = m
    let j = b
    while (i < j) {
      const h = (i + j) >>> 1
      const less = data.Less(h, a)
      if (less instanceof Promise ? yield less : less) i = h + 1
      else j = h
    }
    for (let k = a; k < i - 1; k++) {
      const swapped = data.Swap(k, k + 1)
      if (swapped instanceof Promise) yield swapped
    }
    return
  }
  if (b - m === 1) {
    let i = a
    let j = m
    while (i < j) {
      const h = (i + j) >>> 1
      const less = data.Less(m, h)
      if (!(less instanceof Promise ? yield less : less)) i = h + 1
      else j = h
    }
    for (let k = m; k > i; k--) {
      const swapped = data.Swap(k, k - 1)
      if (swapped instanceof Promise) yield swapped
    }
    return
  }

  // Find the parts around m to exchange, symmetric about the middle.
  const mid = (a + b) >>> 1
  const n = mid + m
  let start = m > mid ? n - b : a
  let r = m > mid ? mid : m
  const p = n - 1
  while (start < r) {
    const c = (start + r) >>> 1
    const less = data.Less(p - c, c)
    if (!(less instanceof Promise ? yield less : less)) start = c + 1
    else r = c
  }

  // Exchange data[start:m] and data[m:end], and merge both halves.
  const end = n - start
  if (start < m && m < end) yield* rotate(data, start, m, end)
  if (a < start && start < mid) yield* symMerge(data, a, start, mid)
  if (mid < end && end < b) yield* symMerge(data, mid, end, b)
}

// rotate exchanges the blocks data[a:m] and data[m:b] by swapping elements.
function* rotate(
  data: LessSwap,
  a: number,
  m: number,
  b: number,
): $.CallbackRun<void> {
  // Swap the shorter block into place until both have the same length.
  let i = m - a
  let j = b - m
  while (i !== j) {
    const n = Math.min(i, j)
    const from = m - i
    const to = i > j ? m : m + j - i
    for (let k = 0; k < n; k++) {
      const swapped = data.Swap(from + k, to + k)
      if (swapped instanceof Promise) yield swapped
    }
    if (i > j) i -= j
    else j -= i
  }
  for (let k = 0; k < i; k++) {
    const swapped = data.Swap(m - i + k, m + k)
    if (swapped instanceof Promise) yield swapped
  }
}

// IsSorted reports whether data is sorted
export function IsSorted(data: Interface | null): boolean | Promise<boolean> {
  const sortData = $.pointerValue(data)
  const n = sortData.Len()
  if (n instanceof Promise) {
    return n.then((count: number) => isSortedAsync(sortData, count - 1, null))
  }
  for (let i = n - 1; i > 0; i--) {
    const less = sortData.Less(i, i - 1)
    if (less instanceof Promise) {
      return isSortedAsync(sortData, i, less)
    }
    if (less) {
      return false
    }
  }
  return true
}

// isSortedAsync continues IsSorted at element i after Less returned a
// promise, which less holds, or null when the comparison at i is still to
// be made.
async function isSortedAsync(
  sortData: Interface,
  i: number,
  less: Promise<boolean> | null,
): Promise<boolean> {
  for (; i > 0; i--) {
    const isLess = less !== null ? await less : await sortData.Less(i, i - 1)
    less = null
    if (isLess) {
      return false
    }
  }
  return true
}

// Reverse returns the reverse order for data.
export function Reverse(data: Interface | null): Interface {
  const sortData = $.pointerValue(data)
  return {
    Len: () => sortData.Len(),
    Less: (i: number, j: number) => sortData.Less(j, i),
    Swap: (i: number, j: number) => sortData.Swap(i, j)
  }
}

// Helper function to swap elements in a slice
function swapInSlice<T>(slice: $.Slice<T>, i: number, j: number): void {
  if (!slice) return
  
  const temp = $.index(slice, i)
  if ($.isArrayOrGoSlice(slice) || $.isTypedSlice(slice)) {
    const val_j = $.index(slice, j)
    const val_i = temp
    $.sliceElems(slice)[$.sliceSlot(slice, i)] = val_j as T
    $.sliceElems(slice)[$.sliceSlot(slice, j)] = val_i as T
  } else if (typeof slice === 'object' && '__meta__' in slice) {
    const meta = (slice as any).__meta__ as SliceMetadata<T>
    const backing = meta.backing
    backing[meta.offset + i] = $.index(slice, j) as T
    backing[meta.offset + j] = temp as T
  }
}

// Ints sorts a slice of ints in increasing order.
export function Ints(x: $.Slice<number>): void {
  $.sortSlice(x)
}

// IntsAreSorted reports whether the slice x is sorted in increasing order.
export function IntsAreSorted(x: $.Slice<number>): boolean {
  const { backing, offset, length } = $.sliceRange(x)
  for (let i = offset + length - 1; i > offset; i--) {
    if (backing[i] < backing[i - 1]) return false
  }
  return true
}

// Float64s sorts a slice of float64s in increasing order.
// Not-a-number values are ordered before other values.
export function Float64s(x: $.Slice<number>): void {
  $.sortSlice(x)
}

// Float64sAreSorted reports whether the slice x is sorted in increasing order.
export function Float64sAreSorted(x: $.Slice<number>): boolean {
  const { backing, offset, length } = $.sliceRange(x)
  for (let i = offset + length - 1; i > offset; i--) {
    if (lessFloat64(backing[i], backing[i - 1])) return false
  }
  return true
}

// Strings sorts a slice of strings in increasing order.
export function Strings(x: $.Slice<string>): void {
  $.sortSlice(x)
}

// StringsAreSorted reports whether the slice x is sorted in increasing order.
export function StringsAreSorted(x: $.Slice<string>): boolean {
  const { backing, offset, length } = $.sliceRange(x)
  for (let i = offset + length - 1; i > offset; i--) {
    if (backing[i] < backing[i - 1]) return false
  }
  return true
}
