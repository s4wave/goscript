import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import { Clip, Grow, Insert, Replace } from './slices.js'

// withCap returns a slice of values in an array with room for capacity.
function withCap(values: number[], capacity: number): $.Slice<number> {
  const s = $.makeSlice<number>(values.length, capacity)
  $.copy(s, $.arrayToSlice(values))
  return s
}

describe('slices as Go 1.27 behaves', () => {
  it('inserts in place when the capacity allows it', () => {
    const s = withCap([1, 2, 3], 6)
    const got = Insert(s, 1, 8, 9)
    expect($.asArray(got)).toEqual([1, 8, 9, 2, 3])
    expect($.asArray(s)).toEqual([1, 8, 9])
    expect($.cap(got)).toBe(6)
  })

  it('replaces in place and clears what is left over', () => {
    const s = $.arrayToSlice([1, 2, 3, 4])
    const got = Replace(s, 1, 3, 7)
    expect($.asArray(got)).toEqual([1, 7, 4])
    expect($.asArray(s)).toEqual([1, 7, 4, 0])
  })

  it('checks bounds before it changes anything', () => {
    const s = $.arrayToSlice([1, 2])
    expect(() => Insert(s, 3, 1)).toThrow(/slice bounds out of range/)
    expect(() => Replace(s, 1, 5)).toThrow(/slice bounds out of range/)
    expect($.asArray(s)).toEqual([1, 2])
  })

  it('shares the array of a clipped slice', () => {
    const s = withCap([1, 2], 4)
    const clipped = Clip(s)
    expect($.cap(clipped)).toBe(2)
    $.copy(clipped, $.arrayToSlice([5]))
    expect($.asArray(s)).toEqual([5, 2])
  })

  it('refuses to grow by a negative amount', () => {
    expect(() => Grow($.arrayToSlice([1]), -1)).toThrow('cannot be negative')
  })
})
