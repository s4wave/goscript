import { describe, expect, it } from 'vitest'
import { ArrayOf, FuncOf, TypeOf, ValueOf, Zero } from './index.js'

const int = TypeOf(0)!
const string = TypeOf('')!
const func = FuncOf(null, null, false)

describe('comparing and converting', () => {
  it('panics for a nil type', () => {
    expect(() => int.AssignableTo(null)).toThrow(
      'reflect: nil type passed to Type.AssignableTo',
    )
    expect(() => int.ConvertibleTo(null)).toThrow(
      'reflect: nil type passed to Type.ConvertibleTo',
    )
    expect(() => int.Implements(int)).toThrow(
      'reflect: non-interface type passed to Type.Implements',
    )
  })

  it('names both types of a conversion that is not possible', () => {
    expect(ValueOf(1).CanConvert(string)).toBe(true)
    expect(ValueOf('a').CanConvert(int)).toBe(false)
    expect(() => ValueOf('a').Convert(int)).toThrow(
      'reflect.Value.Convert: value of type string cannot be converted to type int',
    )
  })

  it('compares arrays of no elements by their type', () => {
    expect(Zero(ArrayOf(0, int)).Comparable()).toBe(true)
    const funcs = Zero(ArrayOf(0, func))
    expect(funcs.Comparable()).toBe(false)
    expect(() => funcs.Equal(funcs)).toThrow('are not comparable')
  })
})
