import { describe, expect, it } from 'vitest'

import {
  arrayValue,
  fieldRef,
  indexByteAddress,
  indexRef,
  makeSlice,
  pointerByteAddress,
  unsafePointerRef,
  varRef,
} from './index.js'

// The expected values are what Go 1.27.5 reads for the same bits.
describe('unsafe pointers to numeric values', () => {
  it('reads and writes the bits of a value of the same size', () => {
    const single = varRef(1.5)
    const bits = unsafePointerRef<number>(single, 'uint32', 'float32')
    expect(bits.value).toBe(0x3fc00000)
    bits.value = 0x40000000
    expect(single.value).toBe(2)

    const wide = varRef(-2n)
    expect(unsafePointerRef(wide, 'uint64', 'int64').value).toBe(
      0xfffffffffffffffen,
    )
    expect(unsafePointerRef(wide, 'float64', 'int64').value).toBeNaN()
  })

  it('reads and writes the low bytes of a wider value', () => {
    const word = varRef(0x40490fdb)
    expect(unsafePointerRef(word, 'uint16', 'uint32').value).toBe(0x0fdb)
    expect(unsafePointerRef(word, 'uint8', 'uint32').value).toBe(0xdb)
    unsafePointerRef<number>(word, 'uint16', 'uint32').value = 0xffff
    expect(word.value).toBe(0x4049ffff)
  })

  it('reaches the elements around a pointer', () => {
    // A typed array, a plain array and a slice window share their storage.
    const floats = new Float32Array([1, 2, 3])
    const first = pointerByteAddress(indexRef(floats, 0), 'float32')
    expect(unsafePointerRef(first + 8, 'float32').value).toBe(3)
    unsafePointerRef<number>(first + 4, 'float32').value = 2.5
    expect(floats[1]).toBe(2.5)

    const doubles = arrayValue([0.5, 1.5, 2.5])
    const second = pointerByteAddress(indexRef(doubles, 1), 'float64')
    expect(unsafePointerRef(second - 8, 'float64').value).toBe(0.5)
    expect(second).toBe(indexByteAddress(doubles, 1, 8))

    const words = makeSlice<number>(4, 8, 'uint32')
    const base = pointerByteAddress(indexRef(words, 0), 'uint32')
    unsafePointerRef<number>(base + 12, 'uint32').value = 9
    expect(unsafePointerRef(base + 12, 'uint32').value).toBe(9)
  })

  it('gives a variable and a field an address of their own bytes', () => {
    const variable = varRef(1.5)
    const address = pointerByteAddress(variable, 'float32')
    expect(address % 8).toBe(0)
    expect(pointerByteAddress(variable, 'float32')).toBe(address)
    expect(unsafePointerRef(address + 3, 'uint8').value).toBe(0x3f)
    unsafePointerRef<number>(address, 'uint32').value = 0x40000000
    expect(variable.value).toBe(2)
    expect(() => unsafePointerRef(address + 4, 'uint8').value).toThrow(
      'out of range',
    )

    const record = { Level: 0.25 }
    const field = pointerByteAddress(fieldRef(record, 'Level'), 'float32')
    expect(field).not.toBe(address)
    expect(pointerByteAddress(fieldRef(record, 'Level'), 'float32')).toBe(field)
    unsafePointerRef<number>(field, 'float32').value = 4
    expect(record.Level).toBe(4)
  })

  it('has the address 0 for nil, which panics when read', () => {
    expect(pointerByteAddress(null, 'float32')).toBe(0)
    expect(() => unsafePointerRef(null, 'uint32', 'float32').value).toThrow(
      'nil pointer dereference',
    )
  })
})

describe('synthetic byte addresses', () => {
  it('keep the kind of the elements of a plain array', () => {
    // The kind is known to the first address, to the second, or to neither.
    const floats = [0.5, 1.5, 2.5]
    const first = pointerByteAddress(indexRef(floats, 0), 'float64')
    expect(indexByteAddress(floats, 1, 8)).toBe(first + 8)
    expect(unsafePointerRef(first + 8, 'float64').value).toBe(1.5)
    unsafePointerRef<number>(first + 16, 'float64').value = 0.25
    expect(floats).toEqual([0.5, 1.5, 0.25])

    const singles = [0.5, 1.5]
    const plain = indexByteAddress(singles, 0, 4)
    expect(indexByteAddress(singles, 1, 4, 'float32')).toBe(plain + 4)
    expect(unsafePointerRef(plain + 4, 'float32').value).toBe(1.5)

    const words = [1, 2]
    const word = indexByteAddress(words, 1, 4)
    expect(unsafePointerRef(word, 'uint32').value).toBe(2)
  })
})
