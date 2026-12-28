import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'

import { Slice, SliceIsSorted, SliceStable } from './slice.gs.js'
import {
  Float64Slice_Less,
  Float64s,
  Float64sAreSorted,
  type Interface,
  IsSorted,
  Sort,
  Stable,
  StringSlice_Less,
  Strings,
  StringsAreSorted,
} from './sort.gs.js'

describe('sort.Slice override', () => {
  it('sorts slices with logarithmic comparator growth', async () => {
    const values = $.arrayToSlice<number>(
      Array.from({ length: 128 }, (_, i) => 128 - i),
    )
    let calls = 0

    await Slice(values, (i, j) => {
      calls++
      return values![i] < values![j]
    })

    expect(values).toEqual(Array.from({ length: 128 }, (_, i) => i + 1))
    expect(calls).toBeLessThan(1200)
  })

  it('keeps equal values stable for SliceStable', async () => {
    const values = $.arrayToSlice([
      { group: 1, name: 'a' },
      { group: 0, name: 'b' },
      { group: 1, name: 'c' },
      { group: 0, name: 'd' },
    ])

    await SliceStable(values, (i, j) => values![i].group < values![j].group)

    expect(values?.map((value) => value.name)).toEqual(['b', 'd', 'a', 'c'])
    expect(
      await SliceIsSorted(
        values,
        (i, j) => values![i].group < values![j].group,
      ),
    ).toBe(true)
  })

  it('returns synchronously until a less callback suspends', async () => {
    const values = $.arrayToSlice([3, 1, 2])

    expect(Slice(values, (i, j) => values![i] < values![j])).toBeUndefined()
    expect(values).toEqual([1, 2, 3])

    const pending = SliceIsSorted(
      values,
      async (i, j) => values![i] < values![j],
    )
    expect(pending).toBeInstanceOf(Promise)
    expect(await pending).toBe(true)
  })

  it('awaits async Swap/Less in Sort so the data is ordered when it resolves', async () => {
    // A Go type implementing sort.Interface can do async work (e.g. block I/O)
    // in Swap/Less, transpiling to async methods. Sort must await them: a sync
    // Sort would drop the promises and leave the data unsorted. Each Swap yields
    // a microtask before mutating, so a dropped promise would be observable as a
    // still-unsorted slice right after Sort returns.
    const values = [5, 3, 4, 1, 2]
    const impl: Interface = {
      Len: () => values.length,
      Less: async (i, j) => {
        await Promise.resolve()
        return values[i] < values[j]
      },
      Swap: async (i, j) => {
        await Promise.resolve()
        const tmp = values[i]
        values[i] = values[j]
        values[j] = tmp
      },
    }

    await Sort(impl)

    expect(values).toEqual([1, 2, 3, 4, 5])
    expect(await IsSorted(impl)).toBe(true)
  })

  it('keeps the order of equal elements in Stable, in n log n', async () => {
    // The interface is synchronous until call number suspendAt of Less, if any.
    for (const suspendAt of [Infinity, 1, 5000]) {
      const n = 3000
      const values = Array.from({ length: n }, (_, i) => [(i * 7919) % 101, i])
      let calls = 0
      const less = (i: number, j: number) => values[i][0] < values[j][0]
      const result = Stable({
        Len: () => n,
        Less: (i, j) =>
          ++calls < suspendAt ? less(i, j) : Promise.resolve(less(i, j)),
        Swap: (i, j) => {
          ;[values[i], values[j]] = [values[j], values[i]]
        },
      })
      expect(result instanceof Promise).toBe(suspendAt !== Infinity)
      await result

      const want = [...values].sort((a, b) => a[0] - b[0] || a[1] - b[1])
      expect(values).toEqual(want)
      expect(calls).toBeLessThan(100_000)
    }
  })

  it('leaves equal elements in the order that Go does', async () => {
    // The orders are the results of the Go library, which sorts the first
    // slices by insertion, partition, and reversal and partition.
    const pairs = (n: number, key: (i: number) => number) =>
      $.arrayToSlice(Array.from({ length: n }, (_, i) => [key(i), i]))
    const cases = [
      {
        values: pairs(12, (i) => i % 3),
        want: [0, 3, 6, 9, 1, 4, 7, 10, 2, 5, 8, 11],
      },
      {
        values: pairs(40, (i) => (i * 7) % 5),
        want: [
          20, 10, 35, 30, 0, 5, 25, 15, 28, 3, 8, 38, 33, 13, 18, 23, 26, 11, 1,
          36, 6, 21, 16, 31, 34, 14, 24, 39, 19, 29, 9, 4, 7, 12, 22, 2, 32, 37,
          17, 27,
        ],
      },
      {
        values: pairs(60, (i) => -(i >> 1)),
        want: [
          59, 58, 57, 56, 55, 54, 53, 52, 51, 50, 48, 49, 46, 47, 45, 44, 42,
          43, 41, 40, 39, 38, 37, 36, 35, 34, 32, 33, 31, 30, 29, 28, 26, 27,
          25, 24, 23, 22, 21, 20, 18, 19, 17, 16, 15, 14, 13, 12, 10, 11, 9, 8,
          7, 6, 5, 4, 3, 2, 0, 1,
        ],
      },
    ]
    for (const { values, want } of cases) {
      const first = [...values!]
      const data = {
        Len: () => first.length,
        Less: (i: number, j: number) => first[i][0] < first[j][0],
        Swap: (i: number, j: number) => {
          ;[first[i], first[j]] = [first[j], first[i]]
        },
      }
      Sort(data)
      expect(first.map((pair) => pair[1])).toEqual(want)

      Slice(values, (i, j) => values![i][0] < values![j][0])
      expect(Array.from(values!, (pair) => pair[1])).toEqual(want)
    }
  })

  it('makes the same calls when a method suspends at any of them', async () => {
    // Less has a side effect in some programs, such as a channel receive, so
    // no call may be repeated.
    const run = async (suspendAt: number) => {
      const values = Array.from({ length: 200 }, (_, i) => (i * 7919) % 101)
      const calls: string[] = []
      const settle = <T>(call: string, value: T) =>
        calls.push(call) < suspendAt ? value : Promise.resolve(value)
      await Sort({
        Len: () => values.length,
        Less: (i, j) => settle(`less ${i} ${j}`, values[i] < values[j]),
        Swap: (i, j) => {
          ;[values[i], values[j]] = [values[j], values[i]]
          return settle(`swap ${i} ${j}`, undefined)
        },
      })
      expect(values).toEqual([...values].sort((a, b) => a - b))
      return calls
    }
    const want = await run(Infinity)
    for (const suspendAt of [1, 2, 50, 400]) {
      expect(await run(suspendAt)).toEqual(want)
    }
    await expect(
      Sort({
        Len: () => 9,
        Less: () => Promise.reject(new Error('less failed')),
        Swap: () => {},
      }),
    ).rejects.toThrow('less failed')
  })

  it('sorts in n log n against an adversary', () => {
    // Each comparison makes the pivot as small as possible, which takes a
    // plain quicksort quadratic time.
    const n = 4000
    const values = new Array<number>(n).fill(n)
    let solid = 0
    let candidate = 0
    let calls = 0
    Sort({
      Len: () => n,
      Less: (i, j) => {
        calls++
        if (values[i] === n && values[j] === n) {
          values[i === candidate ? i : j] = solid++
        }
        if (values[i] === n) candidate = i
        else if (values[j] === n) candidate = j
        return values[i] < values[j]
      },
      Swap: (i, j) => {
        ;[values[i], values[j]] = [values[j], values[i]]
      },
    })
    expect(values).toEqual([...values].sort((a, b) => a - b))
    expect(calls).toBe(28246)
  })

  it('sorts an empty slice, a window and a typed slice', () => {
    const less = (s: $.Slice<number>) => (i: number, j: number) =>
      $.index(s, i) < $.index(s, j)
    const empty = $.makeSlice<number>(0)
    Slice(empty, less(empty))
    const backing = $.arrayToSlice([9, 3, 1, 2, 0])
    const window = $.goSlice(backing, 1, 4)
    Slice(window, less(window))
    expect(backing).toEqual([9, 1, 2, 3, 0])
    const bytes = new Uint8Array([3, 1, 2])
    Slice(bytes, (i, j) => bytes[i] < bytes[j])
    expect(Array.from(bytes)).toEqual([1, 2, 3])
  })

  it('orders NaN before other float64 values', () => {
    const values = $.arrayToSlice([1, Number.NaN])

    Float64s(values)

    expect(Number.isNaN(values![0])).toBe(true)
    expect(values![1]).toBe(1)
    expect(Float64sAreSorted(values)).toBe(true)
    expect(Float64Slice_Less($.arrayToSlice([Number.NaN, 1]), 0, 1)).toBe(true)
  })

  it('orders strings by Go UTF-8 byte order', () => {
    // A Go string holds its UTF-8 bytes.
    const astral = $.runeToString(0x10000)
    const privateUse = $.runeToString(0xe000)
    const values = $.arrayToSlice([astral, privateUse])

    Strings(values)

    expect(values).toEqual([privateUse, astral])
    expect(StringsAreSorted(values)).toBe(true)
    expect(StringSlice_Less(values, 0, 1)).toBe(true)
  })

  it('panics for a value that is no slice', () => {
    const less = () => false
    expect(() => Slice(null, less)).toThrow('call of Swapper on zero Value')
    expect(() => Slice($.basicInterfaceValue(5, 'int'), less)).toThrow(
      'call of Swapper on int Value',
    )
    expect(() => Slice(new Map(), less)).toThrow('call of Swapper on')
    expect(() => Slice(new Uint8Array(2), less)).not.toThrow()
  })
})
