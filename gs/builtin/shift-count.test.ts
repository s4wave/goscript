import { describe, expect, it } from 'vitest'

import {
  int64Bit,
  int64Shl,
  int64Shr,
  intShl,
  intShr,
  narrowShl,
  narrowShr,
  shiftCount,
  uint64Bit,
  uint64Shl,
  uint64Shr,
  uintShr,
  wideUintShl,
  wideUintShr,
} from './index.js'

// Every shift that the compiler emits for a concrete integer type, applied
// to 1 and a count.
const shifts: Record<string, (count: number | bigint) => number | bigint> = {
  'narrow <<': (count) => narrowShl(1, count),
  'signed narrow >>': (count) => narrowShr(1, count),
  'unsigned narrow >>': (count) => uintShr(1, count, 8),
  'inline narrow count': (count) => 1 << shiftCount(count),
  'int <<': (count) => intShl(1, count),
  'int >>': (count) => intShr(1, count),
  'uint <<': (count) => wideUintShl(1, count),
  'uint >>': (count) => wideUintShr(1, count),
  'int64 <<': (count) => int64Shl(1n, count),
  'int64 >>': (count) => int64Shr(1n, count),
  'uint64 <<': (count) => uint64Shl(1n, count),
  'uint64 >>': (count) => uint64Shr(1n, count),
  'int64 1 <<': int64Bit,
  'uint64 1 <<': uint64Bit,
}

describe('shift counts', () => {
  it.each(Object.entries(shifts))('panics on a negative count: %s', (_, op) => {
    for (const count of [-1, -32, -64, -(2 ** 40), -1n, -64n, -(1n << 63n)]) {
      expect(() => op(count)).toThrow('runtime error: negative shift amount')
    }
  })

  it.each(Object.entries(shifts))('shifts by zero and one: %s', (name, op) => {
    const one = name.endsWith('>>') ? 0 : 2
    for (const zeroCount of [0, 0n]) {
      expect(Number(op(zeroCount))).toBe(1)
    }
    for (const oneCount of [1, 1n]) {
      expect(Number(op(oneCount))).toBe(one)
    }
  })

  it('shifts all bits out for counts past the width', () => {
    for (const count of [64, 256, 2 ** 40, 64n, 1n << 40n]) {
      expect(narrowShl(1, count)).toBe(0)
      expect(narrowShr(-5, count)).toBe(-1)
      expect(uintShr(200, count, 8)).toBe(0)
      expect(intShl(1, count)).toBe(0)
      expect(intShr(-5, count)).toBe(-1)
      expect(int64Shr(-5n, count)).toBe(-1n)
      expect(uint64Shl(1n, count)).toBe(0n)
    }
  })
})
