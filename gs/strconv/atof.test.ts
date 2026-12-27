import { describe, expect, it } from 'vitest'

import { ParseFloat } from './atof.gs.js'
import { ErrRange, ErrSyntax, NumError } from './atoi.gs.js'

// Ground truth captured from go1.26.4 strconv.ParseFloat over the same inputs.
describe('strconv.ParseFloat (Go float syntax)', () => {
  it('parses decimal floats and forms with a leading dot', () => {
    expect(ParseFloat('1.5', 64)).toEqual([1.5, null])
    expect(ParseFloat('.5', 64)).toEqual([0.5, null])
    expect(ParseFloat('1_000.5', 64)).toEqual([1000.5, null])
  })

  it('rejects trailing junk and leading whitespace over the whole input', () => {
    const [, errJunk] = ParseFloat('1.5abc', 64)
    expect((errJunk as NumError).Err).toBe(ErrSyntax)
    const [, errWs] = ParseFloat('  1.5', 64)
    expect((errWs as NumError).Err).toBe(ErrSyntax)
  })

  it('parses Go hexadecimal floating-point syntax', () => {
    expect(ParseFloat('0x1p2', 64)).toEqual([4, null])
    expect(ParseFloat('0x1.8p3', 64)).toEqual([12, null])
  })

  it('reports ErrRange on overflow to infinity', () => {
    const [v, err] = ParseFloat('1e400', 64)
    expect(v).toBe(Infinity)
    expect((err as NumError).Err).toBe(ErrRange)
  })

  it('rounds to float32 precision and ranges float32 overflow', () => {
    expect(ParseFloat('0.1', 32)).toEqual([0.10000000149011612, null])
    const [v, err] = ParseFloat('3.5e38', 32)
    expect(v).toBe(Infinity)
    expect((err as NumError).Err).toBe(ErrRange)
  })

  it('accepts inf and nan special forms', () => {
    expect(ParseFloat('inf', 64)).toEqual([Infinity, null])
    expect(ParseFloat('-Inf', 64)).toEqual([-Infinity, null])
    const [nan] = ParseFloat('NaN', 64)
    expect(Number.isNaN(nan)).toBe(true)
  })

  it('agrees with Go on zeros, denormals, and rounding', () => {
    const cases: [string, number][] = [
      ['0', 0],
      ['-0', -0],
      ['0.0', 0],
      ['1.', 1],
      ['+.5e1', 5],
      ['5e-324', 5e-324],
      ['2.4703282292062328e-324', 5e-324],
      ['2.2250738585072011e-308', 2.225073858507201e-308],
      ['1.7976931348623157e308', Number.MAX_VALUE],
      ['9007199254740993', 9007199254740992],
      ['1e23', 1e23],
      ['1_0', 10],
    ]
    for (const [s, want] of cases) {
      const [got, err] = ParseFloat(s, 64)
      expect([s, got, err]).toEqual([s, want, null])
    }
    for (const s of ['1e', '1.2.3', '.', '1 ', '+', '1e5.5', '1__0']) {
      const [got, err] = ParseFloat(s, 64)
      expect([s, got, (err as NumError).Err]).toEqual([s, 0, ErrSyntax])
    }
    const [inf, err] = ParseFloat('-1.7976931348623159e308', 64)
    expect([inf, (err as NumError).Err]).toEqual([-Infinity, ErrRange])
  })
})
