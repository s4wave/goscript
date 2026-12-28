import { describe, expect, it } from 'vitest'

import {
  genericBinary,
  genericCompare,
  genericConvert,
  genericConvertFrom,
  genericEqual,
  genericFloat,
  genericIndexNumber,
  genericUnary,
} from './builtin.js'
import { runeToString } from './slice.js'
import { basicType } from './type.js'
import type { GenericTypeArgs } from './type.js'

// The type parameters of a generic Go function, with one type argument that a
// call passes at run time.
function typeArgs(name: string, basic: string): GenericTypeArgs {
  return { [name]: { type: basicType(basic) } } as GenericTypeArgs
}

const int64Args = typeArgs('T', 'int64')
const uint64Args = typeArgs('T', 'uint64')
const intArgs = typeArgs('T', 'int')
const uintArgs = typeArgs('T', 'uint')
const int8Args = typeArgs('T', 'int8')
const uint8Args = typeArgs('T', 'uint8')
const int32Args = typeArgs('T', 'int32')
const stringArgs = typeArgs('T', 'string')
const float32Args = typeArgs('T', 'float32')
const float64Args = typeArgs('T', 'float64')
const complex64Args = typeArgs('T', 'complex64')
const complex128Args = typeArgs('T', 'complex128')
// The name is the type parameter's, not a fixed key.
const scoreArgs = typeArgs('Score', 'int64')

describe('generic integer operators dispatch on the type argument', () => {
  it('wraps int64 arithmetic at 64 bits', () => {
    const max = 9223372036854775807n
    expect(genericBinary(int64Args, 'T', '+', max, 1n)).toBe(
      -9223372036854775808n,
    )
    expect(genericBinary(int64Args, 'T', '-', -9223372036854775808n, 1n)).toBe(
      max,
    )
    expect(genericBinary(int64Args, 'T', '*', 1n << 62n, 4n)).toBe(0n)
    expect(genericBinary(int64Args, 'T', '/', -9n, 2n)).toBe(-4n)
    expect(genericBinary(int64Args, 'T', '%', -9n, 2n)).toBe(-1n)
  })

  it('wraps uint64 arithmetic at 64 bits', () => {
    const max = 18446744073709551615n
    expect(genericBinary(uint64Args, 'T', '+', max, 1n)).toBe(0n)
    expect(genericBinary(uint64Args, 'T', '-', 0n, 1n)).toBe(max)
    expect(genericBinary(uint64Args, 'T', '/', max, 3n)).toBe(
      6148914691236517205n,
    )
    expect(genericBinary(uint64Args, 'T', '&^', 0xffn, 0x0fn)).toBe(240n)
  })

  it('reads the type argument of the named type parameter', () => {
    // The helpers look up the name the caller passes, not a fixed key.
    expect(genericBinary(scoreArgs, 'Score', '+', 1n << 62n, 1n << 62n)).toBe(
      -9223372036854775808n,
    )
    expect(genericUnary(scoreArgs, 'Score', '-', 1n)).toBe(-1n)
    expect(genericCompare(scoreArgs, 'Score', '<', -1n, 0)).toBe(true)
    expect(genericConvertFrom(scoreArgs, 'Score', 'int8', 300n)).toBe(44)
    expect(genericEqual(scoreArgs, 'Score', 7n, 7)).toBe(true)
  })

  it('converts a constant operand to the type argument before operating', () => {
    // A constant lowers to a number, where the int64 value is a bigint.
    expect(genericBinary(int64Args, 'T', '+', 1n << 40n, 4)).toBe(
      (1n << 40n) + 4n,
    )
    expect(genericBinary(int64Args, 'T', '+', 1n, 4)).toBe(5n)
    expect(genericBinary(uint64Args, 'T', '+', 1n, 4)).toBe(5n)
  })

  it('wraps narrow integers at their width', () => {
    expect(genericBinary(int8Args, 'T', '+', 120, 120)).toBe(-16)
    expect(genericBinary(int8Args, 'T', '*', 100, 2)).toBe(-56)
    expect(genericBinary(int8Args, 'T', '/', -128, -128)).toBe(1)
    expect(genericBinary(uint8Args, 'T', '+', 250, 10)).toBe(4)
    expect(genericBinary(int32Args, 'T', '+', 2147483647, 1)).toBe(-2147483648)
    expect(genericBinary(int32Args, 'T', '*', 1 << 20, 1 << 12)).toBe(0)
  })

  it('shifts by the count of the type argument', () => {
    expect(genericBinary(int64Args, 'T', '<<', 1n, 40)).toBe(1n << 40n)
    expect(genericBinary(int64Args, 'T', '<<', 1n, 64)).toBe(0n)
    expect(genericBinary(int64Args, 'T', '>>', -16n, 2)).toBe(-4n)
    expect(genericBinary(uint64Args, 'T', '>>', 1n << 63n, 63)).toBe(1n)
    expect(genericBinary(int8Args, 'T', '<<', 1, 8)).toBe(0)
    expect(genericBinary(uint8Args, 'T', '>>', 250, 1)).toBe(125)
  })

  it('keeps a bigint shift count as its number', () => {
    expect(genericBinary(intArgs, 'T', '<<', 1, 40n)).toBe(1099511627776)
    expect(genericBinary(int64Args, 'T', '<<', 1n, 40n)).toBe(1n << 40n)
  })

  it('panics on a negative shift count of every integer type', () => {
    // Go panics on a negative count of every integer type, and so do the
    // narrow types and the unsigned types.
    for (const args of [
      int64Args,
      uint64Args,
      intArgs,
      uintArgs,
      int8Args,
      uint8Args,
      int32Args,
    ]) {
      expect(() => genericBinary(args, 'T', '<<', 1, -1)).toThrow(
        'negative shift amount',
      )
      expect(() => genericBinary(args, 'T', '>>', 1, -1)).toThrow(
        'negative shift amount',
      )
    }
    // A bigint count and a signed count of a narrow type panic alike.
    expect(() => genericBinary(int8Args, 'T', '<<', 1, -1n)).toThrow(
      'negative shift amount',
    )
    expect(() => genericBinary(int64Args, 'T', '>>', 1n, -1n)).toThrow(
      'negative shift amount',
    )
    expect(() => genericBinary(int32Args, 'T', '>>', 1, -1)).toThrow(
      'negative shift amount',
    )
    // A non-negative count still shifts, including one of 64 or more.
    expect(genericBinary(int64Args, 'T', '<<', 1n, 64)).toBe(0n)
    expect(genericBinary(int8Args, 'T', '<<', 1, 8)).toBe(0)
    expect(genericBinary(uint8Args, 'T', '>>', 250, 1)).toBe(125)
  })

  it('panics on division by zero as Go does', () => {
    expect(() => genericBinary(int64Args, 'T', '/', 1n, 0n)).toThrow(
      'integer divide by zero',
    )
    expect(() => genericBinary(int8Args, 'T', '%', 1, 0)).toThrow(
      'integer divide by zero',
    )
    expect(() => genericBinary(uint64Args, 'T', '/', 1n, 0n)).toThrow(
      'integer divide by zero',
    )
  })

  it('negates and complements a value of the type argument', () => {
    expect(genericUnary(int64Args, 'T', '-', -9223372036854775808n)).toBe(
      -9223372036854775808n,
    )
    expect(genericUnary(int64Args, 'T', '^', 5n)).toBe(-6n)
    expect(genericUnary(uint64Args, 'T', '-', 1n)).toBe(18446744073709551615n)
    expect(genericUnary(int8Args, 'T', '-', -128)).toBe(-128)
    expect(genericUnary(int8Args, 'T', '^', 5)).toBe(-6)
    expect(genericUnary(uint8Args, 'T', '-', 1)).toBe(255)
    expect(genericUnary(intArgs, 'T', '^', 5)).toBe(-6)
    expect(genericUnary(uintArgs, 'T', '-', 1)).toBe(18446744073709551615n)
  })

  it('applies the identity plus at every type argument', () => {
    // The identity plus returns the value at its own type, never -value.
    expect(genericUnary(float64Args, 'T', '+', 1.5)).toBe(1.5)
    expect(genericUnary(float32Args, 'T', '+', 1.5)).toBe(1.5)
    expect(genericUnary(int64Args, 'T', '+', 5n)).toBe(5n)
    expect(genericUnary(int8Args, 'T', '+', 5)).toBe(5)
    expect(genericUnary(intArgs, 'T', '+', 5)).toBe(5)
    expect(genericUnary(uint64Args, 'T', '+', 5n)).toBe(5n)
    expect(genericUnary(complex64Args, 'T', '+', { real: 1, imag: 2 })).toEqual(
      {
        real: 1,
        imag: 2,
      },
    )
    expect(
      genericUnary(complex128Args, 'T', '+', { real: 1, imag: 2 }),
    ).toEqual({ real: 1, imag: 2 })
    const none = undefined
    expect(genericUnary(none, 'T', '+', 5)).toBe(5)
    expect(genericUnary(none, 'T', '+', 'ab')).toBe('ab')
  })

  it('negates and complements floats and complex values at their own type', () => {
    expect(genericUnary(float64Args, 'T', '-', 1.5)).toBe(-1.5)
    expect(genericUnary(float32Args, 'T', '-', 1.5)).toBe(-1.5)
    expect(genericUnary(float64Args, 'T', '^', 1.5)).toBe(-2)
    // Negating a float32 keeps its float32 rounding, and a complex value
    // negates as a complex value, not as a number.
    expect(genericUnary(float32Args, 'T', '-', 0.1)).toBe(Math.fround(-0.1))
    expect(
      genericUnary(complex128Args, 'T', '-', { real: 1, imag: 2 }),
    ).toEqual({ real: -1, imag: -2 })
    expect(genericUnary(complex64Args, 'T', '-', { real: 1, imag: 2 })).toEqual(
      { real: -1, imag: -2 },
    )
    const none = undefined
    expect(genericUnary(none, 'T', '-', 5)).toBe(-5)
    expect(genericUnary(none, 'T', '^', 5)).toBe(-6)
  })

  it('compares values of the type argument', () => {
    expect(genericCompare(int64Args, 'T', '<', -1n, 0)).toBe(true)
    expect(genericCompare(int64Args, 'T', '>=', 1n << 40n, 1 << 40)).toBe(true)
    expect(genericCompare(uint64Args, 'T', '>', 1n << 63n, 1 << 40)).toBe(true)
    expect(genericCompare(int8Args, 'T', '<', -1, 1)).toBe(true)
    expect(genericCompare(stringArgs, 'T', '<', 'a', 'b')).toBe(true)
  })

  it('compares equality across the number and bigint representations', () => {
    expect(genericEqual(int64Args, 'T', 7n, 7)).toBe(true)
    expect(genericEqual(int64Args, 'T', 7n, 0)).toBe(false)
    expect(genericEqual(uint64Args, 'T', 1n << 63n, 1n << 63n)).toBe(true)
    expect(genericEqual(uintArgs, 'T', 5, 5n)).toBe(true)
    expect(genericEqual(intArgs, 'T', 5, 5n)).toBe(true)
    expect(genericEqual(int8Args, 'T', 5, 5)).toBe(true)
    expect(genericEqual(stringArgs, 'T', 'a', 'a')).toBe(true)
  })

  it('applies operators of other type arguments as their types do', () => {
    expect(genericBinary(stringArgs, 'T', '+', 'a', 'b')).toBe('ab')
    expect(genericBinary(float64Args, 'T', '+', 1.5, 2)).toBe(3.5)
    expect(genericCompare(stringArgs, 'T', '<', 'a', 'b')).toBe(true)
    expect(genericUnary(float64Args, 'T', '-', 1.5)).toBe(-1.5)
  })

  it('converts a value of the type argument to a concrete type', () => {
    expect(genericConvertFrom(int64Args, 'T', 'int64', 5n)).toBe(5n)
    expect(genericConvertFrom(int64Args, 'T', 'int', 1n << 40n)).toBe(
      1099511627776,
    )
    expect(genericConvertFrom(int64Args, 'T', 'int32', 1n << 40n)).toBe(0)
    expect(genericConvertFrom(int64Args, 'T', 'uint8', 300n)).toBe(44)
    expect(genericConvertFrom(uint64Args, 'T', 'int64', 1n << 63n)).toBe(
      -9223372036854775808n,
    )
    expect(genericConvertFrom(int8Args, 'T', 'int64', -5)).toBe(-5n)
    expect(genericConvertFrom(int8Args, 'T', 'float64', -5)).toBe(-5)
    expect(genericConvertFrom(int64Args, 'T', 'float64', 1n << 40n)).toBe(
      1099511627776,
    )
    expect(genericConvertFrom(int64Args, 'T', 'string', 65n)).toBe('A')
    // A rune outside Unicode becomes U+FFFD, as runeToString encodes it.
    expect(genericConvertFrom(int64Args, 'T', 'string', -1n)).toBe(
      runeToString(-1),
    )
  })

  it('converts a float type argument as its number does', () => {
    // A type set mixing int64 with float64, such as cmp.Ordered, converts a
    // float value through the same target switch: int64 and uint64 stay
    // bigints, narrow integers truncate and wrap, and float32 rounds.
    expect(genericConvertFrom(float64Args, 'T', 'int64', 5.75)).toBe(5n)
    expect(genericConvertFrom(float64Args, 'T', 'uint64', 5.75)).toBe(5n)
    expect(genericConvertFrom(float32Args, 'T', 'int64', -2.5)).toBe(-2n)
    expect(genericConvertFrom(float64Args, 'T', 'int', 5.75)).toBe(5)
    expect(genericConvertFrom(float64Args, 'T', 'int8', 200.5)).toBe(-56)
    expect(genericConvertFrom(float64Args, 'T', 'int32', 2147483648.5)).toBe(
      -2147483648,
    )
    expect(genericConvertFrom(float64Args, 'T', 'uint8', 300.5)).toBe(44)
    expect(genericConvertFrom(float64Args, 'T', 'uint', -1.5)).toBe(
      18446744073709551615n,
    )
    expect(genericConvertFrom(float64Args, 'T', 'float32', 0.1)).toBe(
      Math.fround(0.1),
    )
    expect(genericConvertFrom(float64Args, 'T', 'float64', 0.1)).toBe(0.1)
    expect(genericConvertFrom(float64Args, 'T', 'string', 65.5)).toBe('A')
    // A float conversion truncates toward zero, as Go's does.
    expect(genericConvertFrom(float32Args, 'T', 'int8', 127.9)).toBe(127)
    expect(genericConvertFrom(float32Args, 'T', 'int8', -5.9)).toBe(-5)
    expect(genericConvertFrom(float64Args, 'T', 'int16', -32767.5)).toBe(-32767)
  })

  it('compares strings of an unnamed type argument by their text', () => {
    const none = undefined
    expect(genericCompare(none, 'T', '<', 'a', 'b')).toBe(true)
    expect(genericCompare(none, 'T', '>', 'a', 'b')).toBe(false)
    expect(genericCompare(none, 'T', '<=', 'b', 'b')).toBe(true)
    expect(genericCompare(none, 'T', '>=', 'a', 'b')).toBe(false)
    // Two numbers still compare as numbers when no type is named.
    expect(genericCompare(none, 'T', '<', 1, 2)).toBe(true)
    expect(genericCompare(none, 'T', '>=', 2, 2)).toBe(true)
  })

  it('converts an index or size of a bigint type argument to its number', () => {
    // A length, capacity, index or bound reads a JavaScript number, which an
    // int64 or uint64 type argument holds as a bigint.
    expect(genericIndexNumber(int64Args, 'T', 4n)).toBe(4)
    expect(genericIndexNumber(uint64Args, 'T', 4n)).toBe(4)
    expect(genericIndexNumber(int64Args, 'T', -1n)).toBe(-1)
    expect(genericIndexNumber(uint64Args, 'T', 1n << 63n)).toBe(
      9223372036854775808,
    )
    expect(genericIndexNumber(int64Args, 'T', -(1n << 63n))).toBe(
      -9223372036854775808,
    )
    // A number-represented type argument already holds its number.
    expect(genericIndexNumber(intArgs, 'T', 4)).toBe(4)
    expect(genericIndexNumber(int8Args, 'T', 127)).toBe(127)
    expect(genericIndexNumber(uint8Args, 'T', 250)).toBe(250)
    // The lookup reads the parameter name the caller passes.
    expect(genericIndexNumber(scoreArgs, 'Score', 300n)).toBe(300)
    expect(genericIndexNumber(undefined, 'T', 5)).toBe(5)
    expect(genericIndexNumber(undefined, 'T', 5n)).toBe(5)
  })

  it('converts and compares numbers of float32 and complex type arguments', () => {
    const uintptrArgs = typeArgs('T', 'uintptr')
    expect(genericConvert(float32Args, 'T', 0.1)).toBe(Math.fround(0.1))
    expect(genericConvert(complex128Args, 'T', 2)).toEqual({ real: 2, imag: 0 })
    expect(genericConvert(complex64Args, 'T', 0.1)).toEqual({
      real: Math.fround(0.1),
      imag: 0,
    })
    const tenths = { real: 0.1, imag: 0.2 }
    const rounded = { real: Math.fround(0.1), imag: Math.fround(0.2) }
    expect(genericConvert(complex64Args, 'T', tenths)).toEqual(rounded)
    expect(genericConvert(complex128Args, 'T', tenths)).toBe(tenths)
    expect(
      genericConvertFrom(complex128Args, 'T', 'complex64', tenths),
    ).toEqual(rounded)
    expect(genericConvert(uintptrArgs, 'T', 3)).toBe(3)

    // The result of a float operation rounds for float32 only.
    expect(genericFloat(float32Args, 'T', 0.1)).toBe(Math.fround(0.1))
    expect(genericFloat(float64Args, 'T', 0.1)).toBe(0.1)

    // A constant operand can be a number.
    expect(genericEqual(complex64Args, 'T', { real: 1, imag: 0 }, 1)).toBe(true)
    expect(genericEqual(complex64Args, 'T', { real: 1, imag: 1 }, 1)).toBe(
      false,
    )
    const nan = { real: NaN, imag: 0 }
    expect(genericEqual(complex128Args, 'T', nan, nan)).toBe(false)
  })

  it('leaves a call without a type argument as JavaScript computes it', () => {
    const none = undefined
    expect(genericBinary(none, 'T', '+', 1, 2)).toBe(3)
    expect(genericBinary(none, 'T', '+', 'a', 'b')).toBe('ab')
    expect(genericCompare(none, 'T', '<', 1, 2)).toBe(true)
    expect(genericEqual(none, 'T', 1, 1)).toBe(true)
    expect(genericUnary(none, 'T', '-', 1)).toBe(-1)
    expect(genericConvertFrom(none, 'T', 'int64', 5)).toBe(5)
  })
})
