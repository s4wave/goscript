import { describe, expect, it } from 'vitest'

import { FormatInt, FormatUint, Itoa } from './itoa.gs.js'

describe('strconv.Itoa', () => {
  // GoScript represents a Go int as a runtime bigint, so Itoa must accept a
  // bigint directly. The earlier BigInt(Math.trunc(i)) body threw "Cannot
  // convert a BigInt value to a number" on every Go int argument.
  it('formats a bigint argument', () => {
    expect(Itoa(0n)).toBe('0')
    expect(Itoa(42n)).toBe('42')
    expect(Itoa(-42n)).toBe('-42')
    expect(Itoa(9223372036854775807n)).toBe('9223372036854775807')
    expect(Itoa(-9223372036854775808n)).toBe('-9223372036854775808')
  })

  it('formats a number argument', () => {
    expect(Itoa(0)).toBe('0')
    expect(Itoa(42)).toBe('42')
    expect(Itoa(-7)).toBe('-7')
  })
})

describe('strconv.FormatUint', () => {
  it('drops the fraction of a negative number before taking its 64 bits', () => {
    expect(FormatUint(-1, 16)).toBe('ffffffffffffffff')
    expect(FormatUint(-1.5, 16)).toBe('ffffffffffffffff')
    expect(FormatUint(-1n, 10)).toBe('18446744073709551615')
    expect(FormatUint(2.5, 10)).toBe('2')
  })
})

describe('strconv.FormatInt', () => {
  it('formats signed integers in Go bases and rejects illegal bases', () => {
    expect(FormatInt(255n, 16)).toBe('ff')
    expect(FormatInt(-255n, 16)).toBe('-ff')
    expect(FormatInt(35n, 36)).toBe('z')

    expect(() => FormatInt(10n, 1)).toThrow('FormatInt: illegal base')
    expect(() => FormatInt(10n, 37)).toThrow('FormatInt: illegal base')
  })
})
