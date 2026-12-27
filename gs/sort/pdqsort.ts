import * as $ from '@goscript/builtin/index.js'

// LessSwap is the part of Interface that sorts data of a known length.
export interface LessSwap {
  Less(i: number, j: number): boolean | Promise<boolean>
  Swap(i: number, j: number): void | Promise<void>
}

// The functions below are those of zsortinterface.go in the Go library, so a
// sort makes the same calls as in Go and leaves equal elements in the same
// order. A method result is yielded only if it is a promise (see CallbackRun),
// as a yield costs more than most methods.

// maxInsertion is the length up to which pdqsort sorts by insertion.
const maxInsertion = 12

// pdqsort sorts data[a:b] with a pattern defeating quicksort, which falls back
// to a heap sort after limit bad pivots.
export function* pdqsort(
  data: LessSwap,
  a: number,
  b: number,
  limit: number,
): $.CallbackRun<void> {
  let wasBalanced = true
  let wasPartitioned = true
  while (true) {
    const length = b - a
    if (length <= maxInsertion) {
      yield* insertionSort(data, a, b)
      return
    }
    if (limit === 0) {
      yield* heapSort(data, a, b)
      return
    }

    // Break the pattern that made the last partition unbalanced.
    if (!wasBalanced) {
      yield* breakPatterns(data, a, b)
      limit--
    }

    // All elements looked at are in decreasing order after 12 exchanges, and
    // in increasing order after none.
    let [pivot, swaps] = yield* choosePivot(data, a, b)
    if (swaps === 12) {
      yield* reverseRange(data, a, b)
      pivot = b - 1 - (pivot - a)
      swaps = 0
    }

    // The data is likely sorted already.
    if (wasBalanced && wasPartitioned && swaps === 0) {
      if (yield* partialInsertionSort(data, a, b)) return
    }

    // The pivot equals the element before the range, which is its least: put
    // all elements equal to it first, and go on with the greater ones.
    if (a > 0) {
      const less = data.Less(a - 1, pivot)
      if (!(less instanceof Promise ? yield less : less)) {
        a = yield* partitionEqual(data, a, b, pivot)
        continue
      }
    }

    // Sort the shorter part here and the longer one in the next round.
    const [mid, partitioned] = yield* partition(data, a, b, pivot)
    wasPartitioned = partitioned
    const left = mid - a
    const right = b - mid
    const least = Math.floor(length / 8)
    if (left < right) {
      wasBalanced = left >= least
      yield* pdqsort(data, a, mid, limit)
      a = mid + 1
    } else {
      wasBalanced = right >= least
      yield* pdqsort(data, mid + 1, b, limit)
      b = mid
    }
  }
}

// insertionSort sorts data[a:b] by insertion.
export function* insertionSort(
  data: LessSwap,
  a: number,
  b: number,
): $.CallbackRun<void> {
  for (let i = a + 1; i < b; i++) {
    for (let j = i; j > a; j--) {
      const less = data.Less(j, j - 1)
      if (!(less instanceof Promise ? yield less : less)) break
      const swapped = data.Swap(j, j - 1)
      if (swapped instanceof Promise) yield swapped
    }
  }
}

// siftDown restores the heap order of data[first+lo:first+hi] from its root.
function* siftDown(
  data: LessSwap,
  lo: number,
  hi: number,
  first: number,
): $.CallbackRun<void> {
  let root = lo
  while (true) {
    let child = 2 * root + 1
    if (child >= hi) return
    if (child + 1 < hi) {
      const less = data.Less(first + child, first + child + 1)
      if (less instanceof Promise ? yield less : less) child++
    }
    const less = data.Less(first + root, first + child)
    if (!(less instanceof Promise ? yield less : less)) return
    const swapped = data.Swap(first + root, first + child)
    if (swapped instanceof Promise) yield swapped
    root = child
  }
}

// heapSort sorts data[a:b] through a heap with the greatest element on top.
function* heapSort(data: LessSwap, a: number, b: number): $.CallbackRun<void> {
  const n = b - a
  for (let i = (n - 1) >>> 1; i >= 0; i--) {
    yield* siftDown(data, i, n, a)
  }
  for (let i = n - 1; i >= 0; i--) {
    const swapped = data.Swap(a, a + i)
    if (swapped instanceof Promise) yield swapped
    yield* siftDown(data, 0, i, a)
  }
}

// partition moves the elements less than data[pivot] before the others. It
// returns the new index of the pivot, and whether no element was out of place.
function* partition(
  data: LessSwap,
  a: number,
  b: number,
  pivot: number,
): $.CallbackRun<[number, boolean]> {
  const first = data.Swap(a, pivot)
  if (first instanceof Promise) yield first
  let i = a + 1
  let j = b - 1
  let partitioned = true
  while (true) {
    while (i <= j) {
      const less = data.Less(i, a)
      if (!(less instanceof Promise ? yield less : less)) break
      i++
    }
    while (i <= j) {
      const less = data.Less(j, a)
      if (less instanceof Promise ? yield less : less) break
      j--
    }
    if (i > j) break
    const swapped = data.Swap(i, j)
    if (swapped instanceof Promise) yield swapped
    partitioned = false
    i++
    j--
  }
  const last = data.Swap(j, a)
  if (last instanceof Promise) yield last
  return [j, partitioned]
}

// partitionEqual moves the elements equal to data[pivot], than which none is
// less, before the greater ones, and returns the index of the first of these.
function* partitionEqual(
  data: LessSwap,
  a: number,
  b: number,
  pivot: number,
): $.CallbackRun<number> {
  const first = data.Swap(a, pivot)
  if (first instanceof Promise) yield first
  let i = a + 1
  let j = b - 1
  while (true) {
    while (i <= j) {
      const less = data.Less(a, i)
      if (less instanceof Promise ? yield less : less) break
      i++
    }
    while (i <= j) {
      const less = data.Less(a, j)
      if (!(less instanceof Promise ? yield less : less)) break
      j--
    }
    if (i > j) return i
    const swapped = data.Swap(i, j)
    if (swapped instanceof Promise) yield swapped
    i++
    j--
  }
}

// partialInsertionSort moves up to five elements into place, and reports
// whether data[a:b] is sorted then.
function* partialInsertionSort(
  data: LessSwap,
  a: number,
  b: number,
): $.CallbackRun<boolean> {
  let i = a + 1
  for (let step = 0; step < 5; step++) {
    while (i < b) {
      const less = data.Less(i, i - 1)
      if (less instanceof Promise ? yield less : less) break
      i++
    }
    if (i === b) return true

    // Moving elements does not pay off in short data.
    if (b - a < 50) return false

    // Move the smaller element to the left and the greater one to the right.
    const first = data.Swap(i, i - 1)
    if (first instanceof Promise) yield first
    if (i - a >= 2) {
      for (let j = i - 1; j >= 1; j--) {
        const less = data.Less(j, j - 1)
        if (!(less instanceof Promise ? yield less : less)) break
        const swapped = data.Swap(j, j - 1)
        if (swapped instanceof Promise) yield swapped
      }
    }
    if (b - i >= 2) {
      for (let j = i + 1; j < b; j++) {
        const less = data.Less(j, j - 1)
        if (!(less instanceof Promise ? yield less : less)) break
        const swapped = data.Swap(j, j - 1)
        if (swapped instanceof Promise) yield swapped
      }
    }
  }
  return false
}

// breakPatterns exchanges three elements in the middle of data[a:b] with ones
// at pseudorandom places, which the xorshift generator seeded with the length
// chooses.
function* breakPatterns(
  data: LessSwap,
  a: number,
  b: number,
): $.CallbackRun<void> {
  const length = b - a
  const mask = BigInt(2 ** bitLen(length) - 1)
  let random = BigInt(length)
  const middle = a + Math.floor(length / 4) * 2
  for (let i = middle - 1; i <= middle + 1; i++) {
    random ^= BigInt.asUintN(64, random << 13n)
    random ^= random >> 7n
    random ^= BigInt.asUintN(64, random << 17n)
    let other = Number(random & mask)
    if (other >= length) other -= length
    const swapped = data.Swap(i, a + other)
    if (swapped instanceof Promise) yield swapped
  }
}

// choosePivot returns the index of the median of three elements of data[a:b],
// or of three such medians if it is long, and the number of exchanges made to
// order the elements looked at.
function* choosePivot(
  data: LessSwap,
  a: number,
  b: number,
): $.CallbackRun<[number, number]> {
  const quarter = Math.floor((b - a) / 4)
  const medians = [a + quarter, a + quarter * 2, a + quarter * 3]
  let swaps = 0
  for (let m = b - a >= 50 ? 0 : 3; m <= 3; m++) {
    // Order three adjacent indices, or the medians in the last round, by the
    // elements there. This puts the index of the median in the middle.
    const at = m < 3 ? [medians[m] - 1, medians[m], medians[m] + 1] : medians
    for (let step = 0; step < 3; step++) {
      const i = step & 1
      const less = data.Less(at[i + 1], at[i])
      if (less instanceof Promise ? yield less : less) {
        const index = at[i]
        at[i] = at[i + 1]
        at[i + 1] = index
        swaps++
      }
    }
    if (m < 3) medians[m] = at[1]
  }
  return [medians[1], swaps]
}

// reverseRange reverses data[a:b].
function* reverseRange(
  data: LessSwap,
  a: number,
  b: number,
): $.CallbackRun<void> {
  for (let i = a, j = b - 1; i < j; i++, j--) {
    const swapped = data.Swap(i, j)
    if (swapped instanceof Promise) yield swapped
  }
}

// bitLen returns the number of bits of n, which is the number of bad pivots
// that a sort of n elements allows.
export function bitLen(n: number): number {
  return 32 - Math.clz32(n)
}
