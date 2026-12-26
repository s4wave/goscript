import { describe, expect, it } from 'vitest'

import {
  bytesCompare,
  bytesCount,
  bytesEqual,
  bytesIndexByte,
  bytesIndexOf,
  bytesLastIndexByte,
  bytesLastIndexOf,
} from './builtin.js'
import { goSlice, stringToBytes } from './slice.js'

describe('byte search', () => {
  // Windows of a larger backing array must be searched in place, relative to
  // their own start, without seeing the bytes outside the window.
  const backing = stringToBytes('xxab,cd,ab,efxx')
  const windows = [
    stringToBytes('ab,cd,ab,ef'),
    goSlice(backing, 2, 13),
    goSlice(Array.from(backing) as any, 2, 13),
  ]

  it.each(windows.map((w, i) => [i, w]))('searches window %i', (_i, w) => {
    // Subsequence searches are relative to the window, not the backing array.
    expect(bytesIndexOf(w as any, stringToBytes('ab'))).toBe(0)
    expect(bytesIndexOf(w as any, stringToBytes('cd,'))).toBe(3)
    expect(bytesIndexOf(w as any, stringToBytes('xx'))).toBe(-1)
    expect(bytesIndexOf(w as any, stringToBytes(','))).toBe(2)
    expect(bytesIndexOf(w as any, stringToBytes(''))).toBe(0)

    // The last match is found from the end of the window.
    expect(bytesLastIndexOf(w as any, stringToBytes('ab'))).toBe(6)
    expect(bytesLastIndexOf(w as any, stringToBytes('xx'))).toBe(-1)

    // Single byte searches ignore the bytes around the window.
    expect(bytesIndexByte(w as any, 'f'.charCodeAt(0))).toBe(10)
    expect(bytesIndexByte(w as any, 'x'.charCodeAt(0))).toBe(-1)
    expect(bytesLastIndexByte(w as any, ','.charCodeAt(0))).toBe(8)
    expect(bytesLastIndexByte(w as any, 'x'.charCodeAt(0))).toBe(-1)

    // Counting covers the window only.
    expect(bytesCount(w as any, stringToBytes(','))).toBe(3)
    expect(bytesCount(w as any, stringToBytes('ab'))).toBe(2)
    expect(bytesCount(w as any, stringToBytes(''))).toBe(12)
  })
})

describe('byte comparison', () => {
  // Long arrays are compared by words if both start at the same place in one.
  const data = Uint8Array.from({ length: 600 }, (_, i) => i * 7)
  const at = (offset: number, bytes: Uint8Array) => {
    const backing = new Uint8Array(offset + bytes.length + 5).fill(0xee)
    backing.set(bytes, offset)
    return backing.subarray(offset, offset + bytes.length)
  }

  it.each([
    [0, 0],
    [1, 5],
    [3, 3],
    [2, 3],
  ])('finds the first difference at offsets %i and %i', (ao, bo) => {
    const a = at(ao, data)
    expect(bytesEqual(a, at(bo, data))).toBe(true)
    expect(bytesCompare(a, at(bo, data))).toBe(0)
    expect(bytesCompare(a, at(bo, data.subarray(0, 599)))).toBe(1)

    // The order is that of the first byte that differs, not of its word.
    for (const i of [0, 1, 2, 3, 4, 301, 302, 303, 304, 597, 598, 599]) {
      const other = data.slice()
      other[i] ^= 0x80
      if (i + 1 < other.length) other[i + 1] ^= 0xff
      const b = at(bo, other)
      expect(bytesEqual(a, b)).toBe(false)
      expect(bytesCompare(a, b)).toBe(data[i] < other[i] ? -1 : 1)
      expect(bytesCompare(b, a)).toBe(data[i] < other[i] ? 1 : -1)
    }
  })

  it('compares arrays of both representations', () => {
    const numbers = goSlice(Array.from(data) as any, 0, 600)
    expect(bytesEqual(numbers as any, at(1, data))).toBe(true)
    expect(bytesCompare(numbers as any, at(1, data))).toBe(0)
  })
})
