import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'
import {
  Append,
  AppendSlice,
  Copy,
  MakeSlice,
  New,
  SliceOf,
  TypeOf,
  Value,
  ValueOf,
  Zero,
} from './index.js'

const int = TypeOf(0)!
const ints = (...values: number[]) =>
  ValueOf(
    $.interfaceValue(
      $.arrayToSlice(values),
      '[]int',
      $.sliceType($.basicType('int')),
    ),
  )
const read = (v: Value) =>
  globalThis.Array.from({ length: v.Len() }, (_, i) => Number(v.Index(i).Int()))

describe('making and setting values', () => {
  it('appends any number of values and leaves the slice as it is', () => {
    const s = ints(1)
    expect(read(Append(s))).toEqual([1])
    expect(read(Append(s, ValueOf(2), ValueOf(3)))).toEqual([1, 2, 3])
    expect(read(AppendSlice(s, ints(4, 5)))).toEqual([1, 4, 5])
    expect(read(s)).toEqual([1])
  })

  it('panics for values of other types', () => {
    expect(() => Append(ints(), ValueOf('x'))).toThrow(
      'reflect.Set: value of type string is not assignable to type int',
    )
    expect(() => Copy(ints(1), ValueOf('x'))).toThrow('reflect.Copy')
    expect(() => MakeSlice(SliceOf(int), 3, 2)).toThrow('reflect.MakeSlice')
    expect(() => MakeSlice(int, 0, 0)).toThrow('non-slice type')
  })

  it('panics for a nil type', () => {
    expect(() => Zero(null)).toThrow('reflect: Zero(nil)')
    expect(() => New(null)).toThrow('reflect: New(nil)')
  })

  it('names the method in the panic of a zero or unaddressable value', () => {
    expect(() => new Value().SetInt(1n)).toThrow(
      'reflect: call of reflect.Value.SetInt on zero Value',
    )
    expect(() => ValueOf(1).SetInt(1n)).toThrow(
      'reflect: reflect.Value.SetInt using unaddressable value',
    )
    expect(() => New(int).Elem().SetString('x')).toThrow(
      'reflect: call of reflect.Value.SetString on int Value',
    )
  })

  it('sets the length and capacity within bounds', () => {
    const v = New(SliceOf(int)).Elem()
    v.Set(MakeSlice(SliceOf(int), 2, 4))
    v.SetLen(3)
    expect([v.Len(), v.Cap()]).toEqual([3, 4])
    v.SetCap(3)
    expect([v.Len(), v.Cap()]).toEqual([3, 3])
    expect(() => v.SetLen(4)).toThrow('out of range in SetLen')
    expect(() => v.SetCap(2)).toThrow('out of range in SetCap')
  })
})
