import { describe, expect, it } from 'vitest'

import * as $ from '../builtin/index.js'
import { ArrayOf, New, SliceOf, TypeOf, ValueOf } from './index.js'

const uint32: $.ByteLayout = {
  size: 4,
  align: 4,
  kind: 'scalar',
  scalar: 'uint32',
}

// The expected values are what Go 1.27.5 gives for the same data.
describe('Value.UnsafePointer', () => {
  it('keeps the layout of the data of a pointer', () => {
    const single = $.varRef(1.5)
    const type = $.pointerType($.basicType('float32'))
    const pointer = ValueOf(
      $.interfaceValue(single, '*float32', type) as any,
    ).UnsafePointer()
    expect(pointer).toBe(single)
    expect($.unsafeByteView<any>(pointer, uint32).value).toBe(0x3fc00000)
  })

  it('points to the elements of a slice up to its capacity', () => {
    const floats = $.makeSlice<number>(1, 2, 'float32')
    const type = $.sliceType($.basicType('float32'))
    const value = ValueOf($.interfaceValue(floats, '[]float32', type) as any)
    const second = $.unsafeAdd(value.UnsafePointer(), 4)
    $.unsafeByteView<any>(second, uint32).value = 0x40000000
    expect(value.Slice(0, 2).Index(1).Float()).toBe(2)
  })

  it('knows the array that an element is in', () => {
    const grid = New(ArrayOf(2, ArrayOf(3, TypeOf(0)))).Elem()
    const last = grid.Index(0).Index(2).Addr().UnsafePointer()
    const next = grid.Index(1).Index(0).Addr().UnsafePointer()
    expect($.unsafeAddress(next) - $.unsafeAddress(last)).toBe(8)
    expect($.pointerEqual($.unsafeAdd(last, 8), next)).toBe(true)
  })

  it('knows the array that a slice is of', () => {
    const grid = New(ArrayOf(2, ArrayOf(3, TypeOf(0)))).Elem()
    const row = grid.Index(1)
    const pointers = [
      row.Slice(0, 3).UnsafePointer(),
      row.Slice3(1, 2, 3).UnsafePointer(),
      row.Slice(1, 3).Slice(1, 2).UnsafePointer(),
      row.Slice(1, 3).Index(0).Addr().UnsafePointer(),
      row
        .Slice(1, 3)
        .Convert(SliceOf(TypeOf(0)))
        .UnsafePointer(),
    ]
    const first = $.unsafeAddress(grid.Index(0).Index(0).Addr().UnsafePointer())
    const offsets = pointers.map((p) => $.unsafeAddress(p) - first)
    expect(offsets).toEqual([24, 32, 40, 32, 32])
  })

  it('knows the unnamed struct that a field is in', () => {
    const type = $.pointerType({
      kind: $.TypeKind.Struct,
      methods: [],
      fields: [
        $.structField('a', $.basicType('uint32'), [0], 0, false),
        $.structField('b', $.arrayType($.basicType('uint8'), 4), [1], 4, false),
      ],
    })
    const packet = $.varRef({ a: 1, b: new Uint8Array(4) })
    const v = ValueOf(
      $.interfaceValue(packet, '*struct { a uint32; b [4]uint8 }', type) as any,
    )
    const element = v.Elem().Field(1).Index(2).Addr().UnsafePointer()
    const base = v.UnsafePointer()
    expect($.unsafeAddress(element) - $.unsafeAddress(base)).toBe(6)
    const id = $.unsafeByteView<any>($.unsafeAdd(element, -6), uint32)
    expect(id.value).toBe(1)
  })

  it('panics for a kind without a pointer', () => {
    expect(() => ValueOf(1).UnsafePointer()).toThrow(
      'reflect: call of reflect.Value.UnsafePointer on int Value',
    )
    expect(ValueOf('').UnsafePointer()).toBeNull()
  })
})
