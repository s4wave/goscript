import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import {
  ArrayOf,
  Copy,
  New,
  NewAt,
  StructField,
  SliceOf,
  StructOf,
  TypeOf,
  Uint8,
  Value,
  ValueOf,
} from './index.js'
import { BasicType } from './type.js'
import { SliceAt } from './value.js'

const int: $.ByteLayout = { size: 8, align: 8, kind: 'scalar', scalar: 'int' }

describe('reflect pointers to storage', () => {
  it('keeps reflected slice elements addressable through their addresses', () => {
    const values = [1, 2, 3]
    const element = ValueOf(values).Index(1)

    element.SetInt(8n)
    expect(values).toEqual([1, 8, 3])

    const address = $.unsafePointerAt(element.UnsafeAddr())
    const pointer = NewAt(element.Type(), address)
    pointer.Elem().SetInt(11n)
    expect(values).toEqual([1, 11, 3])

    const refPointer = NewAt(element.Type(), $.indexRef(values, 1) as any)
    refPointer.Elem().SetInt(14n)
    expect(values).toEqual([1, 14, 3])
  })

  it('keeps reflected byte slice elements addressable through their addresses', () => {
    const bytes = new Uint8Array([4, 5, 6])
    const element = ValueOf(bytes).Index(1)

    element.SetUint(9n)
    expect(Array.from(bytes)).toEqual([4, 9, 6])

    const address = $.unsafePointerAt(element.UnsafeAddr())
    const pointer = NewAt(element.Type(), address)
    pointer.Elem().SetUint(12n)
    expect(Array.from(bytes)).toEqual([4, 12, 6])
  })

  it('copies reflected byte slices into typed-array backing', () => {
    const dst = new Uint8Array(3)
    const copied = Copy(
      ValueOf(dst),
      ValueOf(new Uint8Array([7, 8, 9, 10])),
    )

    expect(copied).toBe(3)
    expect(Array.from(dst)).toEqual([7, 8, 9])
  })

  it('returns byte slices from every supported slice backing', () => {
    const values = [1, 2, 3]
    const byteSliceType = SliceOf(new BasicType(Uint8, 'uint8', 1))
    const bytes = new Value(values, byteSliceType).Bytes()

    expect(Array.from(bytes ?? [])).toEqual([1, 2, 3])
    $.sliceElems(bytes!)[$.sliceSlot(bytes!, 1)] = 9
    expect(values).toEqual([1, 9, 3])
    expect(new Value(null, byteSliceType).Bytes()).toBeNull()
    expect(Array.from(ValueOf('go').Bytes() ?? [])).toEqual([103, 111])
  })

  it('copies through a reflected slice alias after Set', () => {
    const parent: Record<string, unknown> = {
      bytes: new Uint8Array([0]),
    }
    const field = $.fieldRef(parent, 'bytes')
    const value = NewAt(TypeOf(parent.bytes), field).Elem()
    const alias = value.clone()
    value.Set(ValueOf(new Uint8Array(3)))

    expect(Copy(alias, ValueOf(new Uint8Array([4, 5, 6])))).toBe(3)
    expect(Array.from(parent.bytes as Uint8Array)).toEqual([4, 5, 6])
  })

  it('keeps reflected array elements addressable through their addresses', () => {
    const values = [1, 2]
    const arrayValue = NewAt(ArrayOf(2, TypeOf(0)), $.varRef(values)).Elem()
    const element = arrayValue.Index(0)

    element.SetInt(7n)
    expect(values).toEqual([7, 2])

    const address = $.unsafePointerAt(element.UnsafeAddr())
    const pointer = NewAt(element.Type(), address)
    pointer.Elem().SetInt(13n)
    expect(values).toEqual([13, 2])
  })

  it('lets NewAt write through owned variable and field refs', () => {
    const intType = TypeOf(0)
    const local = $.varRef(1)

    NewAt(intType, local as any)
      .Elem()
      .SetInt(4n)
    expect(local.value).toBe(4)

    const target = { count: 2 }
    NewAt(intType, $.fieldRef(target, 'count') as any)
      .Elem()
      .SetInt(5n)
    expect(target.count).toBe(5)

    // A variable is an array of one element.
    const slice = SliceAt(intType, $.unsafePointer(local, int), 1)
    slice.Index(0).SetInt(6n)
    expect(local.value).toBe(6)
  })

  it('has no memory at an unknown address', () => {
    const intType = TypeOf(0)
    expect(() => NewAt(intType, 123).Elem()).toThrow('out of range')
    expect(NewAt(intType, null).IsNil()).toBe(true)
  })

  it('builds pointer-backed slices from the address of an element', () => {
    const values = [10, 20, 30, 40]
    const first = ValueOf(values).Pointer()
    const address = ValueOf(values).Index(1).UnsafeAddr()
    const slice = SliceAt(TypeOf(0), $.unsafePointerAt(address), 2)

    expect(slice.Len()).toBe(2)
    expect(slice.Cap()).toBe(2)
    expect(slice.Pointer() - first).toBe(8)

    slice.Index(0).SetInt(21n)
    slice.Index(1).SetInt(31n)
    expect(values).toEqual([10, 21, 31, 40])
  })

  it('builds pointer-backed byte slices from compiler-style VarRef pointers', () => {
    const bytes = new Uint8Array([1, 2, 3, 4])
    const byteType = ValueOf(bytes).Type().Elem()
    const ref = $.indexRef<number>(bytes, 1)

    const slice = SliceAt(byteType, ref as any, 2)

    expect(slice.Len()).toBe(2)
    expect(slice.Cap()).toBe(2)
    expect(slice.Pointer() - ValueOf(bytes).Pointer()).toBe(1)

    slice.Index(0).SetUint(7n)
    slice.Index(1).SetUint(8n)
    expect(Array.from(bytes)).toEqual([1, 7, 8, 4])
  })

  it('keeps nil zero-length SliceAt slices nil', () => {
    const slice = SliceAt(TypeOf(0), null, 0)

    expect(slice.IsNil()).toBe(true)
    expect(slice.Len()).toBe(0)
    expect(slice.Cap()).toBe(0)
  })

  it('checks the memory and length of SliceAt', () => {
    const intType = TypeOf(0)
    const structType = StructOf(
      $.arrayToSlice([new StructField({ Name: 'Count', Type: intType })]),
    )
    const value = New(structType).Elem()
    const field = $.unsafePointerAt(value.Field(0).UnsafeAddr())

    SliceAt(intType, field, 1).Index(0).SetInt(7n)
    expect(value.Field(0).Int()).toBe(7n)
    expect(() => SliceAt(intType, field, 2)).toThrow('outside of the memory')
    expect(() => SliceAt(intType, null, 1)).toThrow('ptr is nil')
    expect(() => SliceAt(intType, field, -1)).toThrow('len out of range')
  })
})
