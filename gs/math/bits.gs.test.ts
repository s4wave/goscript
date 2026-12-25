import { describe, it, expect } from 'vitest'
import { Inf, NaN as MathNaN, IsNaN, IsInf } from './bits.gs.js'

describe('Inf', () => {
  it('should return positive infinity for positive sign', () => {
    expect(Inf(1)).toBe(Number.POSITIVE_INFINITY)
    expect(Inf(100)).toBe(Number.POSITIVE_INFINITY)
  })

  it('should return negative infinity for negative sign', () => {
    expect(Inf(-1)).toBe(Number.NEGATIVE_INFINITY)
    expect(Inf(-100)).toBe(Number.NEGATIVE_INFINITY)
  })

  it('should return positive infinity for zero sign', () => {
    expect(Inf(0)).toBe(Number.POSITIVE_INFINITY)
  })
})

describe('NaN', () => {
  it('should return NaN', () => {
    expect(Number.isNaN(MathNaN())).toBe(true)
  })
})

describe('IsNaN', () => {
  it('should identify NaN correctly', () => {
    expect(IsNaN(Number.NaN)).toBe(true)
    expect(IsNaN(MathNaN())).toBe(true)
  })

  it('should return false for non-NaN values', () => {
    expect(IsNaN(0)).toBe(false)
    expect(IsNaN(1)).toBe(false)
    expect(IsNaN(-1)).toBe(false)
    expect(IsNaN(Number.POSITIVE_INFINITY)).toBe(false)
    expect(IsNaN(Number.NEGATIVE_INFINITY)).toBe(false)
  })
})

describe('IsInf', () => {
  it('should identify positive infinity when sign > 0', () => {
    expect(IsInf(Number.POSITIVE_INFINITY, 1)).toBe(true)
    expect(IsInf(Number.NEGATIVE_INFINITY, 1)).toBe(false)
    expect(IsInf(1, 1)).toBe(false)
  })

  it('should identify negative infinity when sign < 0', () => {
    expect(IsInf(Number.NEGATIVE_INFINITY, -1)).toBe(true)
    expect(IsInf(Number.POSITIVE_INFINITY, -1)).toBe(false)
    expect(IsInf(-1, -1)).toBe(false)
  })

  it('should identify any infinity when sign == 0', () => {
    expect(IsInf(Number.POSITIVE_INFINITY, 0)).toBe(true)
    expect(IsInf(Number.NEGATIVE_INFINITY, 0)).toBe(true)
    expect(IsInf(1, 0)).toBe(false)
    expect(IsInf(Number.NaN, 0)).toBe(false)
  })
})
