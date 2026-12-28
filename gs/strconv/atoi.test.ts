import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import { Quote } from './quote.gs.js'
import {
  Atoi,
  ErrRange,
  ErrSyntax,
  NumError,
  ParseInt,
  ParseUint,
} from './atoi.gs.js'

const maxInt64 = 9223372036854775807n
const maxUint64 = 18446744073709551615n

// Ground truth captured from go1.26.4 strconv.ParseUint / ParseInt.
describe('strconv.ParseUint (Go base + validation)', () => {
  it('rejects trailing non-digit junk', () => {
    const [, err] = ParseUint('12abc', 10, 64)
    expect((err as NumError).Err).toBe(ErrSyntax)
  })

  it('infers base from 0x, 0b, and 0o prefixes when base is 0', () => {
    expect(ParseUint('0xff', 0, 64)).toEqual([255n, null])
    expect(ParseUint('0b101', 0, 64)).toEqual([5n, null])
    expect(ParseUint('0o17', 0, 64)).toEqual([15n, null])
    expect(ParseUint('0', 0, 64)).toEqual([0n, null])
  })

  it('enforces the bit-size range ceiling', () => {
    expect(ParseUint('255', 10, 8)).toEqual([255n, null])
    const [v, err] = ParseUint('256', 10, 8)
    expect(v).toBe(255n)
    expect((err as NumError).Err).toBe(ErrRange)
  })

  it('allows underscores only when the base is auto-detected', () => {
    expect(ParseUint('1_000', 0, 64)).toEqual([1000n, null])
    const [, err] = ParseUint('1_000', 10, 64)
    expect((err as NumError).Err).toBe(ErrSyntax)
  })
})

describe('strconv.ParseInt (Go sign + range)', () => {
  it('parses signed values within range', () => {
    expect(ParseInt('-128', 10, 8)).toEqual([-128n, null])
    expect(ParseInt('+42', 10, 64)).toEqual([42n, null])
  })

  it('reports ErrRange past the signed ceiling', () => {
    const [v, err] = ParseInt('-129', 10, 8)
    expect(v).toBe(-128n)
    expect((err as NumError).Err).toBe(ErrRange)
  })

  it('rejects trailing junk', () => {
    const [, err] = ParseInt('12x', 10, 64)
    expect((err as NumError).Err).toBe(ErrSyntax)
  })
})

describe('strconv.Atoi', () => {
  it('parses signed decimal ints and reports NumError on syntax failures', () => {
    expect(Atoi('0')).toEqual([0, null])
    expect(Atoi('-42')).toEqual([-42, null])

    const [value, err] = Atoi('12x')
    expect(value).toBe(0)
    expect((err as NumError).Func).toBe('Atoi')
    expect((err as NumError).Num).toBe('12x')
    expect((err as NumError).Err).toBe(ErrSyntax)
  })

  it('agrees with Go around the limits of exact numbers', () => {
    const cases: [string, bigint, unknown, bigint, unknown][] = [
      ['0', 0n, null, 0n, null],
      ['-0', 0n, null, 0n, ErrSyntax],
      ['+7', 7n, null, 0n, ErrSyntax],
      ['-7', -7n, null, 0n, ErrSyntax],
      ['999999999999999', 999999999999999n, null, 999999999999999n, null],
      ['-999999999999999', -999999999999999n, null, 0n, ErrSyntax],
      ['1000000000000000', 1000000000000000n, null, 1000000000000000n, null],
      ['0000000000000012', 12n, null, 12n, null],
      ['9007199254740993', 9007199254740993n, null, 9007199254740993n, null],
      ['9223372036854775807', maxInt64, null, maxInt64, null],
      ['9223372036854775808', maxInt64, ErrRange, maxInt64 + 1n, null],
      ['-9223372036854775808', -maxInt64 - 1n, null, 0n, ErrSyntax],
      ['-9223372036854775809', -maxInt64 - 1n, ErrRange, 0n, ErrSyntax],
      ['18446744073709551615', maxInt64, ErrRange, maxUint64, null],
      ['18446744073709551616', maxInt64, ErrRange, maxUint64, ErrRange],
      ['18446744073709551616x', maxInt64, ErrRange, maxUint64, ErrRange],
      ['1x', 0n, ErrSyntax, 0n, ErrSyntax],
      ['-', 0n, ErrSyntax, 0n, ErrSyntax],
      ['', 0n, ErrSyntax, 0n, ErrSyntax],
      [' 1', 0n, ErrSyntax, 0n, ErrSyntax],
      ['1_0', 0n, ErrSyntax, 0n, ErrSyntax],
    ]
    for (const [s, i, intErr, u, uintErr] of cases) {
      const [gotInt, err] = ParseInt(s, 10, 64)
      expect([s, gotInt, err && (err as NumError).Err]).toEqual([s, i, intErr])
      const [gotUint, err2] = ParseUint(s, 10, 64)
      expect([s, gotUint, err2 && (err2 as NumError).Err]).toEqual([
        s,
        u,
        uintErr,
      ])
    }
  })

  it('checks the range of every bit size', () => {
    const cases: [string, number, bigint, unknown, bigint, unknown][] = [
      ['128', 8, 127n, ErrRange, 128n, null],
      ['-128', 8, -128n, null, 0n, ErrSyntax],
      ['2147483648', 32, 2147483647n, ErrRange, 2147483648n, null],
      ['562949953421312', 50, 562949953421311n, ErrRange, 1n << 49n, null],
      ['-562949953421312', 50, -562949953421312n, null, 0n, ErrSyntax],
      ['12', 0, 12n, null, 12n, null],
    ]
    for (const [s, bits, i, intErr, u, uintErr] of cases) {
      const [gotInt, err] = ParseInt(s, 10, bits)
      expect([s, gotInt, err && (err as NumError).Err]).toEqual([s, i, intErr])
      const [gotUint, err2] = ParseUint(s, 10, bits)
      expect([s, gotUint, err2 && (err2 as NumError).Err]).toEqual([
        s,
        u,
        uintErr,
      ])
    }
    for (const bits of [-1, 65]) {
      expect(ParseInt('1', 10, bits)[1]!.Error()).toBe(
        `strconv.ParseInt: parsing "1": invalid bit size ${bits}`,
      )
    }
  })
  it('agrees with Go on Atoi signs and rejects prefixes and grouping', () => {
    // Go: Atoi takes a decimal sign, and a leading zero is not octal.
    expect(Atoi('-0')).toEqual([0, null])
    expect(Atoi('+0')).toEqual([0, null])
    expect(Atoi('007')).toEqual([7, null])
    expect(Atoi('-007')).toEqual([-7, null])
    for (const s of ['0x10', '0b1', ' 1', '1 ', '1_0', '+', '-']) {
      const [v, err] = Atoi(s)
      expect([s, v, (err as NumError).Err]).toEqual([s, 0, ErrSyntax])
      expect(err!.Error(), s).toBe(
        'strconv.Atoi: parsing ' + JSON.stringify(s) + ': invalid syntax',
      )
    }
    // Go: Atoi clamps to MaxInt64 and reports ErrRange past it, and names
    // itself in the error.
    const [clamped, rangeErr] = Atoi('9223372036854775808')
    expect(clamped).toBe(9223372036854776000) // the float64 of MaxInt64
    expect((rangeErr as NumError).Err).toBe(ErrRange)
    expect((rangeErr as NumError).Func).toBe('Atoi')
    const [low, lowErr] = Atoi('-9223372036854775809')
    expect(low).toBe(-9223372036854776000)
    expect((lowErr as NumError).Err).toBe(ErrRange)
  })
})

describe('NumError', () => {
  it('quotes its input as Quote does and has its Go type', () => {
    for (const input of [
      '',
      'a"b\\',
      '\x00\x07\n\x7f',
      'é世',
      '\u200b\ufeff\xa0',
    ]) {
      const s = $.goString(input)
      const [, err] = Atoi(s)
      expect(err?.Error()).toBe(
        'strconv.Atoi: parsing ' + Quote(s) + ': invalid syntax',
      )
    }
    const [, err] = Atoi('\xff')
    expect(err?.Error()).toContain('"\\xff"')
    expect($.dynamicTypeString(err)).toBe('*strconv.NumError')
  })
})
