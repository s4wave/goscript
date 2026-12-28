import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'
import { StructField, StructOf, TypeOf } from './index.js'

describe('Type.Align and Type.OverflowComplex', () => {
  const int16 = TypeOf($.basicInterfaceValue(1, 'int16'))!
  const complex64 = TypeOf($.basicInterfaceValue($.complex(0, 0), 'complex64'))!

  it('aligns a struct as its widest field', () => {
    const typ = StructOf(
      $.arrayToSlice([
        new StructField({ Name: 'A', Type: TypeOf(true) }),
        new StructField({ Name: 'B', Type: int16 }),
      ]),
    )
    expect(int16.Align()).toBe(2)
    expect(typ.Align()).toBe(2)
    expect(typ.FieldAlign()).toBe(2)
    expect(typ.Field(1).Offset).toBe(2)
  })

  it('reports complex numbers beyond the range of complex64', () => {
    expect(complex64.OverflowComplex($.complex(1, 1))).toBe(false)
    expect(complex64.OverflowComplex($.complex(1, 1e300))).toBe(true)
    expect(() => int16.OverflowComplex($.complex(0, 0))).toThrow(
      'reflect: OverflowComplex of non-complex type int16',
    )
  })
})
