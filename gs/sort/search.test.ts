import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'

import {
  Find,
  Search,
  SearchFloat64s,
  SearchInts,
  SearchStrings,
} from './search.gs.js'

describe('sort search functions', () => {
  it('finds the first index at which the callback holds', () => {
    for (let n = 0; n < 40; n++) {
      for (let want = 0; want <= n; want++) {
        expect(Search(n, (i) => i >= want)).toBe(want)
        expect(Find(n, (i) => want - i)).toEqual([want, want < n])
      }
    }
    expect(Search(-1, () => true)).toBe(0)

    // The sum of two indices is past the range of int32.
    expect(Search(3_000_000_000, (i) => i >= 2_500_000_001)).toBe(2_500_000_001)
  })

  it('calls Find once more for the element found, as in Go', () => {
    const calls: number[] = []
    const find = Find(5, (i) => {
      calls.push(i)
      return 3 - i
    })
    expect(find).toEqual([3, true])
    expect(calls).toEqual([2, 4, 3, 3])
  })

  it('continues when a callback suspends at any call', async () => {
    for (let suspendAt = 1; suspendAt <= 6; suspendAt++) {
      let calls = 0
      const settle = <T>(value: T) =>
        ++calls >= suspendAt ? Promise.resolve(value) : value

      const found = Search(20, (i) => settle(i >= 13))
      expect(await found).toBe(13)
      calls = 0
      expect(await Find(20, (i) => settle(13 - i))).toEqual([13, true])
      calls = 0
      expect(await Find(20, (i) => settle(99 - i))).toEqual([20, false])
    }
    await expect(
      Search(3, () => Promise.reject(new Error('callback failed'))),
    ).rejects.toThrow('callback failed')
  })

  it('searches slices of every representation', () => {
    const plain = $.arrayToSlice([1, 3, 3, 7])
    const window = $.goSlice($.arrayToSlice([9, 9, 1, 3, 3, 7, 0]), 2, 6)
    for (const ints of [plain, window]) {
      expect([0, 1, 2, 3, 4, 7, 8].map((x) => SearchInts(ints, x))).toEqual([
        0, 0, 1, 1, 3, 3, 4,
      ])
    }
    expect(SearchInts(null, 1)).toBe(0)
    expect(SearchFloat64s($.arrayToSlice([-1.5, 0, 2.5]), 0.5)).toBe(2)
    expect(SearchFloat64s($.arrayToSlice([1, 2]), Number.NaN)).toBe(2)
    expect(SearchStrings($.arrayToSlice(['a', 'b', 'd']), 'c')).toBe(2)
  })
})
