import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import { Append, Decode, LittleEndian, PutUvarint, Size } from './index.js'

const uint8 = $.basicType('uint8')
const box = (value: unknown, name: string, type: $.TypeInfo) =>
  $.interfaceValue(value as any, name, type)

describe('encoding/binary as Go 1.27 behaves', () => {
  it('panics with a runtime error when a varint does not fit', () => {
    try {
      PutUvarint(new Uint8Array(1), 300)
      expect.unreachable()
    } catch (err) {
      const value = $.panicValue(err) as { RuntimeError?: unknown }
      expect(typeof value.RuntimeError).toBe('function')
    }
  })

  it('decodes into pointers and slices only', () => {
    const array = box($.arrayValue([1, 2]), '[2]uint8', $.arrayType(uint8, 2))
    const [n, err] = Decode(new Uint8Array(2), LittleEndian, array)
    expect(n).toBe(0)
    expect(err?.Error()).toBe('binary.Decode: invalid type [2]uint8')
  })

  it('has no size for a nil pointer or for elements that are pointers', () => {
    const pointer = $.pointerType(uint8)
    expect(Size(box(null, '*uint8', pointer))).toBe(-1)
    const list = box($.arrayToSlice([null]), '[]*uint8', $.sliceType(pointer))
    expect(Size(list)).toBe(-1)
  })

  it('writes nothing for an empty struct', () => {
    expect(Size({})).toBe(0)
    expect(Append(null, LittleEndian, {})[1]).toBeNull()
  })

  it('panics when it would set an unexported field', () => {
    const type: $.StructTypeInfo = {
      kind: $.TypeKind.Struct,
      methods: [],
      fields: [
        { name: 'A', key: 'A', type: uint8 },
        { name: 'b', key: 'b', type: uint8 },
      ],
    }
    const value = $.varRef($.anonymousStructValue({ A: 0, b: 0 }, type))
    const target = box(value, '*struct', $.pointerType(type))
    expect(() => Decode(new Uint8Array(2), LittleEndian, target)).toThrow(
      'reflect: reflect.Value.SetUint using value obtained using unexported field',
    )
  })
})
