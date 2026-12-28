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
  it('agrees with Go on underflow, float32 overflow and hex grouping', () => {
    // Go: underflow to zero is not an error, and a negative one keeps its sign.
    expect(ParseFloat('1e-400', 64)).toEqual([0, null])
    expect(ParseFloat('1e-324', 64)).toEqual([0, null])
    expect(ParseFloat('1e-46', 32)).toEqual([0, null])
    const [negZero, negErr] = ParseFloat('-1e-400', 64)
    expect(negErr).toBeNull()
    expect(Object.is(negZero, -0)).toBe(true)

    // Go: the largest float32 parses; anything above it is infinite and
    // reports ErrRange at both bit sizes.
    expect(ParseFloat('3.4028235e38', 32)).toEqual([
      3.4028234663852886e38,
      null,
    ])
    expect(ParseFloat('3.40282356e38', 32)).toEqual([
      3.4028234663852886e38,
      null,
    ])
    const overflows: [string, number, number][] = [
      ['3.4028236e38', 32, Infinity],
      ['1e400', 32, Infinity],
      ['-1e400', 32, -Infinity],
      ['0x1p1024', 32, Infinity],
      ['1e400', 64, Infinity],
    ]
    for (const [s, bits, want] of overflows) {
      const [v, err] = ParseFloat(s, bits)
      expect([s, v]).toEqual([s, want])
      expect((err as NumError).Err, s).toBe(ErrRange)
      expect((err as NumError).Func, s).toBe('ParseFloat')
    }

    // Go allows underscores between hex digits, including just after 0x.
    expect(ParseFloat('0x_1p1', 64)).toEqual([2, null])
    expect(ParseFloat('0x1_0p0', 64)).toEqual([16, null])
    expect(ParseFloat('0x1_0.5p0', 64)).toEqual([16.3125, null])
    for (const s of [
      '0x1p_1',
      '0x1._8p0',
      '0x1_.8p0',
      '0x1p+_1',
      '0x1p1_',
      '0x1p__1',
    ]) {
      const [v, err] = ParseFloat(s, 64)
      expect([s, v, (err as NumError).Err]).toEqual([s, 0, ErrSyntax])
    }
  })
  it('rounds hexadecimal floats exactly, as Go atofHex does', () => {
    // Values and bits printed by go 1.27.5 strconv.ParseFloat.
    const cases: [string, number, string, boolean][] = [
      // subnormals: the leading one sits below the normal range
      ['0x1.fffffffffffffp-1023', 64, '0010000000000000', false],
      ['0xd970E64P-1099', 64, '0000000000000007', false],
      ['0x10p-1076', 64, '0000000000000004', false],
      ['0x1p-1074', 64, '0000000000000001', false],
      ['0x1p-1075', 64, '0000000000000000', false],
      ['0x2p-1075', 64, '0000000000000001', false],
      ['0x3p-1074', 64, '0000000000000003', false],
      // a long mantissa with underscores and a negative sign
      ['-0x280F5_6B9.7_FE36af3P-751', 64, '92d407ab5cbff1b5', false],
      // ties round half to even: the dropped bit alone leaves the LSB even
      ['0x1.00000000000008p0', 64, '3ff0000000000000', false],
      ['0x1.00000000000018p0', 64, '3ff0000000000002', false],
      ['0x1.00000000000008000p0', 64, '3ff0000000000000', false],
      // a dropped digit far below the kept bits is a sticky bit
      ['0x1.00000000000010000000000001p0', 64, '3ff0000000000001', false],
      ['0x123456789abcdef0123456789abcdefp-64', 64, '43723456789abcdf', false],
      // overflow to infinity carries ErrRange, and extreme exponents clamp
      ['0x1.fffffffffffffp1023', 64, '7fefffffffffffff', false],
      ['0x1.fffffffffffff8p1023', 64, '7ff0000000000000', true],
      ['0x1.fffffffffffff000000000001p1023', 64, '7fefffffffffffff', false],
      ['0x1p1024', 64, '7ff0000000000000', true],
      ['0x1p+99999999999', 64, '7ff0000000000000', true],
      ['0x1p-99999999999', 64, '0000000000000000', false],
      ['0x0p99999', 64, '0000000000000000', false],
      // float32 subnormals, ties and overflow
      ['0x1p-150', 32, '00000000', false],
      ['0x1p-149', 32, '00000001', false],
      ['0x1p-1074', 32, '00000000', false],
      ['0x1.000001p0', 32, '3f800000', false],
      ['0x1.0000018p0', 32, '3f800001', false],
      ['0x1.000003p0', 32, '3f800002', false],
      ['0x1.fffffep127', 32, '7f7fffff', false],
      ['0x1.ffffffp127', 32, '7f800000', true],
      ['0x1p128', 32, '7f800000', true],
    ]
    const view = new DataView(new ArrayBuffer(8))
    for (const [s, bitSize, wantBits, wantRange] of cases) {
      const [v, err] = ParseFloat(s, bitSize)
      const got =
        bitSize === 32 ?
          (() => {
            view.setFloat32(0, v)
            return view.getUint32(0).toString(16).padStart(8, '0')
          })()
        : (() => {
            view.setFloat64(0, v)
            return view.getBigUint64(0).toString(16).padStart(16, '0')
          })()
      expect([s, got], s).toEqual([s, wantBits])
      if (wantRange) {
        expect((err as NumError).Err, s).toBe(ErrRange)
        expect((err as NumError).Num, s).toBe(s)
      } else {
        expect(err, s).toBeNull()
      }
    }
  })
})
