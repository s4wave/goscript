import { describe, it, expect } from 'vitest'
import { Atan } from './atan.gs.js'

describe('Atan', () => {
  it('should return correct arctangent values', () => {
    expect(Atan(0)).toBe(0)
    expect(Atan(1)).toBeCloseTo(0.7853981633974483, 15)
    expect(Atan(-1)).toBeCloseTo(-0.7853981633974483, 15)
    expect(Atan(Math.sqrt(3))).toBeCloseTo(Math.PI / 3, 15)
    expect(Atan(1 / Math.sqrt(3))).toBeCloseTo(Math.PI / 6, 15)
  })

  it('should handle special values', () => {
    expect(Atan(Number.POSITIVE_INFINITY)).toBeCloseTo(Math.PI / 2, 15)
    expect(Atan(Number.NEGATIVE_INFINITY)).toBeCloseTo(-Math.PI / 2, 15)
    expect(Number.isNaN(Atan(Number.NaN))).toBe(true)
  })

  it('should handle edge cases', () => {
    expect(Atan(Number.MAX_VALUE)).toBeCloseTo(Math.PI / 2, 15)
    expect(Atan(-Number.MAX_VALUE)).toBeCloseTo(-Math.PI / 2, 15)
    expect(Atan(Number.MIN_VALUE)).toBeCloseTo(Number.MIN_VALUE, 15)
  })
})
