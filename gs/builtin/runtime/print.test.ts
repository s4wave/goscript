import { describe, expect, it } from 'vitest'

import { formatPrintedArgs, printNumber, printNumbers } from './print.js'
import { printGeneric } from '../builtin.js'
import {
  genericTypeArgsBrand,
  genericTypeArgsMarker,
  TypeKind,
} from '../type.js'
import { fieldRef, varRef } from '../varRef.js'

describe('builtin println formatting', () => {
  it('writes print operands with nothing between them', () => {
    expect(formatPrintedArgs(['a ', 'b', 1, 2], '')).toBe('a b12')
  })

  it('formats Uint8Array values with a stable inspect-style representation', () => {
    expect(
      formatPrintedArgs(['b2:', new Uint8Array([72, 101, 108, 108, 111])], ' '),
    ).toBe('b2: Uint8Array(5) [ 72, 101, 108, 108, 111 ]')
  })

  it('quotes nested string array elements', () => {
    expect(formatPrintedArgs(['strings.Split:', ['a', 'b', 'c']], ' ')).toBe(
      'strings.Split: [ "a", "b", "c" ]',
    )
  })

  it('formats plain objects across multiple lines', () => {
    expect(
      formatPrintedArgs(
        [
          'out:',
          {
            exampleField: new Uint8Array([104, 101, 108, 108, 111]),
            exampleText: 'world',
          },
        ],
        ' ',
      ),
    ).toBe(`out: {
  exampleField: Uint8Array(5) [ 104, 101, 108, 108, 111 ],
  exampleText: "world",
}`)
  })

  it('formats goscript struct field bags using field values', () => {
    expect(
      formatPrintedArgs(
        [
          {
            Name: 'hello',
            Count: 3,
          },
        ],
        ' ',
      ),
    ).toBe(`{
  Name: "hello",
  Count: 3,
}`)
  })

  it('formats variable and field pointers without exposing pointer machinery', () => {
    const storage = { Count: 3 }
    const local = varRef(4)
    const field = fieldRef(storage, 'Count')
    const value = { Local: local, Field: field }
    const expected = '{\n  Local: 4,\n  Field: 3,\n}'
    expect(formatPrintedArgs([value], ' ')).toBe(expected)
    void local.__goPointer
    void field.__goPointer
    expect(formatPrintedArgs([value], ' ')).toBe(expected)
  })
})

// The expected texts are what Go 1.27.5 prints for the same values.
describe('printed floats and complex numbers', () => {
  it.each([
    [0, '0', '0'],
    [-0, '-0', '-0'],
    [1, '1', '1'],
    [-1.5, '-1.5', '-1.5'],
    [0.1, '0.1', '0.1'],
    [1 / 3, '0.3333333333333333', '0.33333334'],
    [100000, '100000', '100000'],
    [999999, '999999', '999999'],
    [1e6, '1e+06', '1e+06'],
    [1234567, '1.234567e+06', '1.234567e+06'],
    [2 ** 40, '1.099511627776e+12', '1.0995116e+12'],
    [1e21, '1e+21', '1e+21'],
    [0.0001, '0.0001', '0.0001'],
    [0.00001, '1e-05', '1e-05'],
    [1e100, '1e+100', '+Inf'],
    [1e-100, '1e-100', '0'],
    [Number.MAX_VALUE, '1.7976931348623157e+308', '+Inf'],
    [Number.MIN_VALUE, '5e-324', '0'],
    [Infinity, '+Inf', '+Inf'],
    [-Infinity, '-Inf', '-Inf'],
    [NaN, 'NaN', 'NaN'],
  ])('formats %s', (value, float64, float32) => {
    expect(printNumber(value, 'float64')).toBe(float64)
    expect(printNumber(value, 'float32')).toBe(float32)
  })

  it.each([
    [1, 2, '(1+2i)', '(1+2i)'],
    [-1, -2, '(-1-2i)', '(-1-2i)'],
    [0, -0, '(0-0i)', '(0-0i)'],
    [1e6, 0.1, '(1e+06+0.1i)', '(1e+06+0.1i)'],
    [
      2 ** 40,
      1 / 3,
      '(1.099511627776e+12+0.3333333333333333i)',
      '(1.0995116e+12+0.33333334i)',
    ],
    [Infinity, -Infinity, '(+Inf-Infi)', '(+Inf-Infi)'],
    [1, Infinity, '(1+Infi)', '(1+Infi)'],
    [NaN, NaN, '(NaN+NaNi)', '(NaN+NaNi)'],
  ])('formats complex(%s, %s)', (real, imag, complex128, complex64) => {
    expect(printNumber({ real, imag }, 'complex128')).toBe(complex128)
    expect(printNumber({ real, imag }, 'complex64')).toBe(complex64)
  })

  it('keeps the values of other types', () => {
    expect(printNumber(1000000, undefined)).toBe(1000000)
    expect(printNumber(5n, 'int64')).toBe(5n)
    expect(formatPrintedArgs([1000000, printNumber(1e6, 'float64')], ' ')).toBe(
      '1000000 1e+06',
    )
  })

  it('formats the results of a call by their types', () => {
    expect(
      printNumbers(
        [1e6, 1e6, 's', { real: 1, imag: 2 }],
        ['', 'float32', '', 'complex64'],
      ),
    ).toEqual([1e6, '1e+06', 's', '(1+2i)'])
  })

  it('formats a type parameter by its type argument', () => {
    const args = (name: string) => ({
      [genericTypeArgsMarker]: genericTypeArgsBrand,
      T: { type: { kind: TypeKind.Basic, name }, zero: () => 0 },
    })
    expect(printGeneric(args('float64'), 'T', 1e6)).toBe('1e+06')
    expect(printGeneric(args('float32'), 'T', Math.fround(0.1))).toBe('0.1')
    expect(printGeneric(args('complex128'), 'T', { real: 1, imag: 2 })).toBe(
      '(1+2i)',
    )
    expect(printGeneric(args('int'), 'T', 1000000)).toBe(1000000)
    expect(printGeneric(undefined, 'T', 1000000)).toBe(1000000)
  })
})
