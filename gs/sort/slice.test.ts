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

  it('sorts in n log n and keeps the order of equal elements', async () => {
    // The interface is synchronous until call number suspendAt of Less, if any.
    for (const suspendAt of [Infinity, 1, 5000]) {
      const n = 3000
      const values = Array.from({ length: n }, (_, i) => [(i * 7919) % 101, i])
      let calls = 0
      const less = (i: number, j: number) => values[i][0] < values[j][0]
      const result = Sort({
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
})
