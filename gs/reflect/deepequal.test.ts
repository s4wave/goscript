import { describe, it, expect } from 'vitest'
import { DeepEqual } from './deepequal.js'
import { markAsStructValue } from '../builtin/index.js'
import { Value, BasicType, Int, String as StringType, Uint32 } from './type.js'

describe('DeepEqual', () => {
  it('should compare primitive values correctly', () => {
    expect(DeepEqual(5, 5)).toBe(true)
    expect(DeepEqual(5, 10)).toBe(false)

    expect(DeepEqual('hello', 'hello')).toBe(true)
    expect(DeepEqual('hello', 'world')).toBe(false)

    expect(DeepEqual(true, true)).toBe(true)
    expect(DeepEqual(true, false)).toBe(false)

    expect(DeepEqual(null, null)).toBe(true)
    expect(DeepEqual(undefined, undefined)).toBe(true)
    expect(DeepEqual(null, undefined)).toBe(false)
  })

  it('should compare arrays correctly', () => {
    expect(DeepEqual([1, 2, 3], [1, 2, 3])).toBe(true)
    expect(DeepEqual([1, 2, 3], [1, 2, 4])).toBe(false)
    expect(DeepEqual([1, 2, 3], [1, 2])).toBe(false)
  })

  it('should compare objects correctly', () => {
    expect(DeepEqual({ a: 1, b: 2 }, { a: 1, b: 2 })).toBe(true)
    expect(DeepEqual({ a: 1, b: 2 }, { a: 1, b: 3 })).toBe(false)
    expect(DeepEqual({ a: 1, b: 2 }, { a: 1 })).toBe(false)
  })

  it('compares generated structs by their stored field values', () => {
    const left = {
      FullBytes: null,
    }
    const equal = {
      FullBytes: null,
    }
    const different = {
      FullBytes: new Uint8Array([0]),
    }

    expect(DeepEqual(left, equal)).toBe(true)
    expect(DeepEqual(left, different)).toBe(false)
  })

  it('compares the fields of a struct value without a type with itself', () => {
    const value = markAsStructValue({ X: NaN })
    expect(DeepEqual(value, value)).toBe(false)
    const number = markAsStructValue({ X: 1 })
    expect(DeepEqual(number, number)).toBe(true)

    // A struct object that is not a value is a pointer, equal to itself.
    const pointer = { X: NaN }
    expect(DeepEqual(pointer, pointer)).toBe(true)
  })

  it('should compare Value objects correctly', () => {
    const v1 = new Value(42, new BasicType(Int, 'int'))
    const v2 = new Value(42, new BasicType(Int, 'int'))
    const v3 = new Value('hello', new BasicType(StringType, 'string'))

    expect(DeepEqual(v1, v2)).toBe(true)
    expect(DeepEqual(v1, v3)).toBe(false)
  })

  it('reads numeric boxed values with basic numeric kinds', () => {
    const v = new Value(
      { sentinel: true, valueOf: () => 7 },
      new BasicType(Uint32, 'uint32'),
    )

    expect(v.Uint()).toBe(7n)
  })

  it('compares named-value boxes by their Go type and value', () => {
    const box = (value: unknown, typeName: string) => ({
      __goType: typeName,
      __goValue: value,
      __goTypeInfo: { kind: 'basic', name: typeName },
      valueOf: () => value,
      toString: () => String(value),
    })

    const a = box(3381945770n, 'uint64')
    const b = box(3381945770n, 'uint64')
    expect(DeepEqual(a, b)).toBe(true)
    expect(DeepEqual(a, box(3381945771n, 'uint64'))).toBe(false)
    expect(DeepEqual(a, box(3381945770n, 'int64'))).toBe(false)
  })

  it('unwraps a named-value box compared against a raw value', () => {
    const box = (value: unknown, typeName: string) => ({
      __goType: typeName,
      __goValue: value,
      __goTypeInfo: { kind: 'basic', name: typeName },
      valueOf: () => value,
      toString: () => String(value),
    })

    expect(DeepEqual(box(0, 'int'), 0)).toBe(true)
    expect(DeepEqual(0, box(0, 'int'))).toBe(true)
    expect(DeepEqual(box(1, 'int'), 0)).toBe(false)
    expect(DeepEqual(box('x', 'string'), 'x')).toBe(true)
  })

  it('tells a string from one of a named type', () => {
    const named = () => ({ __goType: 'main.S', __goValue: 'x' })
    expect(DeepEqual('x', named())).toBe(false)
    expect(DeepEqual(named(), 'x')).toBe(false)
    expect(DeepEqual(named(), named())).toBe(true)
  })
})
