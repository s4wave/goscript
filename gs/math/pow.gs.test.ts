import { describe, it, expect } from 'vitest'
import { Pow } from './pow.gs.js'

describe('Pow', () => {
  it('should return correct power values', () => {
    expect(Pow(2, 0)).toBe(1)
    expect(Pow(2, 1)).toBe(2)
    expect(Pow(2, 2)).toBe(4)
    expect(Pow(2, 3)).toBe(8)
    expect(Pow(2, -1)).toBe(0.5)
    expect(Pow(2, -2)).toBe(0.25)
  })

  it('should handle special base cases', () => {
    expect(Pow(0, 2)).toBe(0)
    expect(Pow(0, -2)).toBe(Number.POSITIVE_INFINITY)
    expect(Pow(1, 100)).toBe(1)
    expect(Pow(1, -100)).toBe(1)
    // Go: Pow(1, y) == 1 for any y, including NaN and the infinities.
    expect(Pow(1, Number.NaN)).toBe(1)
    expect(Pow(1, Number.POSITIVE_INFINITY)).toBe(1)
    expect(Pow(1, Number.NEGATIVE_INFINITY)).toBe(1)
  })

  it('should handle zero base', () => {
    expect(Pow(0, 1)).toBe(0)
    expect(Pow(0, 2)).toBe(0)
    expect(Pow(0, -1)).toBe(Number.POSITIVE_INFINITY)
    expect(Pow(-0, 1)).toBe(-0)
    expect(Pow(-0, 2)).toBe(0)
    expect(Pow(-0, -1)).toBe(Number.NEGATIVE_INFINITY)
  })

  it('should handle infinity cases', () => {
    expect(Pow(2, Number.POSITIVE_INFINITY)).toBe(Number.POSITIVE_INFINITY)
    expect(Pow(2, Number.NEGATIVE_INFINITY)).toBe(0)
    expect(Pow(0.5, Number.POSITIVE_INFINITY)).toBe(0)
    expect(Pow(0.5, Number.NEGATIVE_INFINITY)).toBe(Number.POSITIVE_INFINITY)

    expect(Pow(Number.POSITIVE_INFINITY, 1)).toBe(Number.POSITIVE_INFINITY)
    expect(Pow(Number.POSITIVE_INFINITY, -1)).toBe(0)
    expect(Pow(Number.NEGATIVE_INFINITY, 2)).toBe(Number.POSITIVE_INFINITY)
    expect(Pow(Number.NEGATIVE_INFINITY, 3)).toBe(Number.NEGATIVE_INFINITY)
  })

  it('should handle NaN cases', () => {
    expect(Number.isNaN(Pow(Number.NaN, 2))).toBe(true)
    expect(Number.isNaN(Pow(2, Number.NaN))).toBe(true)
    expect(Number.isNaN(Pow(-2, 0.5))).toBe(true) // negative base with non-integer exponent
  })

  it('should handle negative bases', () => {
    expect(Pow(-2, 2)).toBe(4)
    expect(Pow(-2, 3)).toBe(-8)
    expect(Pow(-2, -2)).toBe(0.25)
    expect(Pow(-2, -3)).toBe(-0.125)
  })

  it('should handle fractional exponents', () => {
    expect(Pow(4, 0.5)).toBe(2)
    expect(Pow(8, 1 / 3)).toBeCloseTo(2, 15)
    expect(Pow(16, 0.25)).toBe(2)
  })
})
