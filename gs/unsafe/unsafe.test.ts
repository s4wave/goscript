import { describe, it, expect } from 'vitest'
import * as $ from '../builtin/index.js'
import * as unsafe from './unsafe.js'

describe('unsafe package', () => {
  it('should throw error for Alignof', () => {
    expect(() => unsafe.Alignof({})).toThrow(
      'unsafe.Alignof is not supported in JavaScript/TypeScript',
    )
  })

  it('should throw error for Offsetof', () => {
    expect(() => unsafe.Offsetof({})).toThrow(
      'unsafe.Offsetof is not supported in JavaScript/TypeScript',
    )
  })

  it('should throw error for Sizeof', () => {
    expect(() => unsafe.Sizeof({})).toThrow(
      'unsafe.Sizeof is not supported in JavaScript/TypeScript',
    )
  })

  it('adds to pointers before, in and after their memory', () => {
    const words = $.makeSlice<number>(4, 4, 'uint32')
    $.indexRef(words!, 2).value = 7
    const first = $.indexRef(words!, 0)
    const read = (pointer: unknown): number =>
      $.unsafeByteView<$.VarRef<number>>(pointer, {
        size: 4,
        align: 4,
        kind: 'scalar',
        scalar: 'uint32',
      }).value
    expect(read(unsafe.Add(first, 8))).toBe(7)
    expect(read(unsafe.Add(unsafe.Add(first, 16n), -8n))).toBe(7)
    expect(read(unsafe.Add(unsafe.SliceData(words), 8))).toBe(7)
    expect(unsafe.Add(first, 0)).toBe(first)
    expect($.pointerEqual(unsafe.Add(first, 4), $.indexRef(words!, 1))).toBe(
      true,
    )

    // Only reading or writing outside of the memory panics.
    expect(() => read(unsafe.Add(first, 16))).toThrow('out of range')
    expect(() => read(unsafe.Add(first, -4))).toThrow('out of range')
  })

  it('adds to a nil pointer as to the address 0', () => {
    expect(unsafe.Add(null, 0)).toBe(null)
    expect(unsafe.Add(null, 4)).toBe(4)
    expect(unsafe.Add(unsafe.Add(null, 4), -4)).toBe(null)
  })

  it('adds to the data pointer of a string', () => {
    const data = unsafe.StringData('hello')
    expect(unsafe.String(unsafe.Add(data, 1), 3)).toBe('ell')
  })

  it('checks the pointer and length of Slice', () => {
    const x = $.varRef(1)
    expect(() => unsafe.Slice(null, 1)).toThrow(
      'unsafe.Slice: ptr is nil and len is not zero',
    )
    expect(() => unsafe.Slice(null, -1)).toThrow(
      'unsafe.Slice: len out of range',
    )
    expect(() => unsafe.Slice(x, 1)).toThrow('unsafe.Slice is not supported')
    expect($.len(unsafe.Slice(x, 0))).toBe(0)
    expect(unsafe.Slice(x, 0)).not.toBe(null)
  })

  it('round-trips SliceData through Slice sharing the backing array', () => {
    const s = $.arrayToSlice<number>([1, 2, 3])
    const view = unsafe.Slice<number>(unsafe.SliceData(s), 2n)
    expect($.len(view)).toBe(2)
    $.sliceElems(view!)[$.sliceSlot(view!, 0)] = 9
    expect(s![0]).toBe(9)
    expect(unsafe.SliceData(null)).toBe(null)
    expect(unsafe.Slice(null, 0)).toBe(null)
  })

  it('round-trips StringData and SliceData through String', () => {
    expect(unsafe.String(unsafe.StringData($.goString('héllo')), 6n)).toBe(
      $.goString('héllo'),
    )
    expect(unsafe.String(unsafe.StringData($.goString('héllo')), 3)).toBe(
      $.goString('hé'),
    )
    const b = $.stringToBytes('bytes')
    expect(unsafe.String(unsafe.SliceData(b), 4)).toBe('byte')
    expect(unsafe.String(null, 0)).toBe('')
  })

  it('checks the pointer and length of String', () => {
    expect(() => unsafe.String(null, 1)).toThrow(
      'unsafe.String: ptr is nil and len is not zero',
    )
    expect(() => unsafe.String(null, -1)).toThrow(
      'unsafe.String: len out of range',
    )
  })

  it('returns pointers to the elements of a slice from SliceData', () => {
    for (const s of [
      $.makeSlice<number>(3, 4, 'uint16'),
      $.makeSlice<number>(3, 4, 'byte'),
      $.makeSlice<number>(3, 4, undefined, () => 0),
    ]) {
      const tail = unsafe.SliceData($.goSlice(s, 1))
      tail!.value = 7
      expect($.index(s!, 1)).toBe(7)
      expect($.pointerEqual(tail, $.indexRef(s!, 1))).toBe(true)
      expect($.pointerEqual(tail, unsafe.SliceData(s))).toBe(false)

      // Elements after the length are in the backing array, too.
      unsafe.SliceData($.goSlice(s, 3))!.value = 9
      expect($.index($.goSlice(s, 3, 4)!, 0)).toBe(9)
    }

    // A slice without capacity has data that is not nil.
    expect(unsafe.SliceData($.makeSlice<number>(0, 0, 'byte'))).not.toBe(null)
    const words = $.makeSlice<number>(2, 2, 'uint32')
    const end = $.goSlice(words, 2)
    expect($.len(unsafe.Slice(unsafe.SliceData(end), 0))).toBe(0)
    expect(unsafe.SliceData(end)).not.toBe(null)
  })

  it('returns pointers to the bytes of a string from StringData', () => {
    const data = unsafe.StringData('xyz')
    expect(data!.value).toBe(120)
    expect(unsafe.StringData('xyz')).toBe(data)
    expect(unsafe.StringData('')).toBe(null)

    // A slice of the bytes has the same pointers.
    const bytes = unsafe.Slice<number>(data, 3)
    expect($.pointerEqual($.indexRef(bytes!, 0), data)).toBe(true)
    expect($.pointerEqual($.indexRef(bytes!, 1), unsafe.Add(data, 1))).toBe(
      true,
    )
  })

  it('round-trips StringData through Slice as UTF-8 bytes', () => {
    const ptr = unsafe.StringData($.goString('你'))

    expect(Array.from(unsafe.Slice(ptr, 3))).toEqual([0xe4, 0xbd, 0xa0])
  })

  it('should export IntegerType as number type', () => {
    // IntegerType is just a type alias, so we can't test it directly
    // But we can verify it's exported and can be used as a type
    const value: unsafe.IntegerType = 42
    const wide: unsafe.IntegerType = 42n
    expect(typeof value).toBe('number')
    expect(typeof wide).toBe('bigint')
  })

  it('should export ArbitraryType and Pointer types', () => {
    // These are type aliases, so we can't test them directly
    // But we can verify they can be used as types
    const arbitrary: unsafe.ArbitraryType = 'anything'
    const pointer: unsafe.Pointer = null
    expect(arbitrary).toBe('anything')
    expect(pointer).toBe(null)
  })
})
