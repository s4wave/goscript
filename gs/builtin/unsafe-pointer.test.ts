import { describe, expect, it } from 'vitest'

import {
  arrayValue,
  elementPart,
  fieldPart,
  fieldRef,
  goString,
  indexByteAddress,
  arrayType,
  basicType,
  indexRef,
  makeSlice,
  pointerByteAddress,
  pointedPart,
  pointerEqual,
  registerStructType,
  structField,
  typeStoredLayout,
  typeTargetLayout,
  unsafeAdd,
  unsafeAddress,
  unsafeByteView,
  unsafePointer,
  unsafePointerAt,
  unsafePointerRef,
  varRef,
  type ByteLayout,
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

const float32: ByteLayout = {
  size: 4,
  align: 4,
  kind: 'scalar',
  scalar: 'float32',
}
const uint32: ByteLayout = { ...float32, scalar: 'uint32' }
const uint8: ByteLayout = { size: 1, align: 1, kind: 'scalar', scalar: 'uint8' }
const text: ByteLayout = {
  size: 16,
  align: 8,
  kind: 'reference',
  reference: 'string',
}

function arrayOf(element: ByteLayout, length: number): ByteLayout {
  const size = element.size * length
  return { size, align: element.align, kind: 'array', length, element }
}

describe('views of values as other data', () => {
  it('share the little-endian bytes of a variable', () => {
    const single = varRef(1.5)
    const view = unsafeByteView<{ value: number[] }>(
      single,
      arrayOf(uint8, 4),
      float32,
    )
    expect([...view.value]).toEqual([0, 0, 0xc0, 0x3f])
    view.value[3] = 0x40
    expect(single.value).toBe(6)
    single.value = 2
    expect(view.value[3]).toBe(0x40)
    view.value = [0, 0, 0x80, 0xbf]
    expect(single.value).toBe(-1)
  })

  it('lead back to the variable', () => {
    const single = varRef(1.5)
    const bits = unsafeByteView(single, uint32, float32)
    expect(unsafeByteView(bits, float32)).toBe(single)
    expect(unsafeByteView(single, float32, float32)).toBe(single)
    expect(pointerEqual(bits, single)).toBe(true)
  })

  it('read data prefixes without manufacturing a managed address', () => {
    type Prefix = { data: object | null; size: number }
    const prefix: ByteLayout = {
      kind: 'struct',
      size: 16,
      align: 8,
      create: () => ({ data: null, size: 0 }),
      fields: [
        {
          key: 'data',
          offset: 0,
          layout: { size: 8, align: 8, kind: 'reference', reference: 'pointer' },
        },
        {
          key: 'size',
          offset: 8,
          layout: { size: 8, align: 8, kind: 'scalar', scalar: 'uint' },
        },
      ],
    }
    const name = varRef(goString('π'))
    const str = unsafeByteView<Prefix>(name, prefix, text)
    expect(str.size).toBe(2)
    expect(() => (str.data = null)).toThrow('managed reference')
    expect(() => (str.size = 1)).toThrow('managed reference')
    expect(name.value).toBe(goString('π'))
    const bytes = varRef(new Uint8Array([1, 2, 3]))
    const view = unsafeByteView<Prefix>(bytes, prefix, {
      size: 24,
      align: 8,
      kind: 'reference',
      reference: 'slice',
    })
    expect(view.size).toBe(3)
    expect(() => (view.data = str.data)).toThrow('managed reference')
    expect(bytes.value[0]).toBe(1)
  })

  it('panic on the bytes of a reference and outside of the variable', () => {
    const name = varRef('name')
    const bytes = unsafeByteView<{ value: number }>(name, uint8, text)
    expect(() => bytes.value).toThrow('managed reference')
    const small = varRef(1)
    const wide = unsafeByteView<{ value: number }>(small, uint32, uint8)
    expect(() => wide.value).toThrow('out of range')
    expect(() => (wide.value = 1)).toThrow('out of range')
  })
})

describe('unsafe pointers that are kept', () => {
  it('remember the layout of their data', () => {
    const single = varRef(1.5)
    const pointer = unsafePointer(single, float32)
    expect(pointer).toBe(single)
    const bits = unsafeByteView<{ value: number }>(pointer, uint32)
    expect(bits.value).toBe(0x3fc00000)
    bits.value = 0x40000000
    expect(single.value).toBe(2)
    expect(unsafePointer(null, float32)).toBeNull()
  })
})

describe('layouts of type arguments', () => {
  it('read the bits of a value as the type argument', () => {
    const single = varRef(1.5)
    const float32 = basicType('float32')
    const source = typeStoredLayout(float32)
    const as = (type: any) =>
      unsafeByteView<any>(single, typeTargetLayout(type), source)
    expect(as(basicType('uint32')).value).toBe(0x3fc00000)
    expect(as(basicType('uint32', 'main.Bits')).value).toBe(0x3fc00000)
    expect(as(float32)).toBe(single)
    expect(as(arrayType(basicType('uint16'), 2)).value[1]).toBe(0x3fc0)
  })

  it('take the class of a struct that describes itself', () => {
    class Point {
      static __typeInfo = registerStructType(
        'layouts.Point',
        () => new Point(),
        [],
        Point,
        () => [
          structField('x', basicType('int8'), [0], 0, false),
          structField('y', basicType('int32'), [1], 4, false),
        ],
      )
      x = 0
      y = 0
    }
    expect(typeTargetLayout('layouts.Point')).toBe(Point)
    expect(typeTargetLayout(Point.__typeInfo)).toBe(Point)
    expect(typeStoredLayout('layouts.Point')).toBeUndefined()
    const points = typeStoredLayout(arrayType('layouts.Point', 3))
    expect(points?.size).toBe(24)
  })

  it('leave the pointer as it is without a known type', () => {
    const value = varRef('text')
    expect(typeTargetLayout(undefined)).toBeNull()
    expect(typeTargetLayout('layouts.Missing')).toBeNull()
    expect(unsafeByteView(value, typeTargetLayout(undefined))).toBe(value)
    expect(unsafePointer(value, typeStoredLayout(undefined))).toBe(value)
  })
})

describe('addresses of parts', () => {
  const uint16: ByteLayout = {
    size: 2,
    align: 2,
    kind: 'scalar',
    scalar: 'uint16',
  }

  it('follow each other in the rows of an array', () => {
    const grid = arrayValue([arrayValue([1, 2, 3]), arrayValue([4, 5, 6])])
    const last = indexByteAddress(elementPart(grid, 1), 2, 2)
    const first = indexByteAddress(elementPart(grid, 0), 0, 2)
    expect(last - first).toBe(10)
    expect(unsafePointerRef(first + 6, 'uint16').value).toBe(4)

    const end = indexRef(elementPart(grid, 0), 2)
    const next = unsafeAdd(end, 2, uint16)
    const start = unsafePointer(indexRef(elementPart(grid, 1), 0), uint16)
    expect(pointerEqual(next, start)).toBe(true)
    expect(unsafeByteView<any>(next, uint16).value).toBe(4)
  })

  it('are in the struct whose address is taken later', () => {
    class Packet {
      static __typeInfo = registerStructType(
        'parts.Packet',
        () => new Packet(),
        [],
        Packet,
        () => [
          structField('id', basicType('uint32'), [0], 0, false),
          structField('data', arrayType(basicType('uint8'), 6), [1], 4, false),
          structField(
            'ends',
            arrayType(basicType('uint16'), 2),
            [2],
            10,
            false,
          ),
        ],
      )
      __goStructValue = true
      id = 0
      data = new Uint8Array(6)
      ends = arrayValue([7, 8])
    }
    const packets = arrayValue([new Packet(), new Packet()])
    const packet = indexRef(packets, 1)
    const data = indexByteAddress(
      fieldPart(pointedPart<Packet>(packet), 'data'),
      1,
      1,
    )
    const ends = pointerByteAddress(
      indexRef(fieldPart(pointedPart<Packet>(packet), 'ends'), 1),
      'uint16',
    )
    const base = unsafeAddress(indexRef(packets, 0))
    expect(data - base).toBe(16 + 5)
    expect(ends - base).toBe(16 + 12)

    // The bytes are those of the typed array and of the fields around it.
    packets[1].data[1] = 5
    expect(unsafePointerRef(data).value).toBe(5)
    expect(unsafePointerRef(data + 5, 'uint16').value).toBe(7)
  })

  it('stay in the array that a slice grows out of', () => {
    const rows = [arrayValue([1, 2]), arrayValue([3, 4])]
    const kept = indexByteAddress(elementPart(rows, 1), 1, 2)
    const grown = [...rows]
    const moved = indexByteAddress(elementPart(grown, 1), 1, 2)
    const base = indexByteAddress(elementPart(grown, 0), 0, 2)
    expect(moved - base).toBe(6)
    expect(moved).not.toBe(kept)
    expect(indexByteAddress(elementPart(rows, 1), 1, 2)).toBe(kept)
  })
})

describe('addresses of structs', () => {
  const layout: ByteLayout = {
    size: 32,
    align: 8,
    kind: 'struct',
    fields: [
      { key: 'id', offset: 0, layout: uint8 },
      { key: 'temp', offset: 4, layout: float32 },
      { key: 'name', offset: 8, layout: text },
      { key: 'codes', offset: 24, layout: arrayOf(uint8, 4) },
    ],
  }

  it('reach the fields', () => {
    const value = {
      id: 1,
      temp: 1.5,
      name: 'a',
      codes: arrayValue([1, 2, 3, 4]),
    }
    const address = unsafeAddress(value, layout)
    expect(address % 8).toBe(0)
    expect(unsafePointerRef(address + 4, 'float32').value).toBe(1.5)
    unsafePointerRef<number>(address + 4, 'uint32').value = 0x40000000
    expect(value.temp).toBe(2)
    expect(unsafePointerRef(address + 26, 'uint8').value).toBe(3)
    const name = unsafeByteView<{ value: string }>(address + 8, text)
    name.value = 'b'
    expect(value.name).toBe('b')
    expect(name).toBe(fieldRef(value, 'name'))
    expect(indexByteAddress(value.codes, 1, 1)).toBe(address + 25)

    // Padding reads as 0, and strings have no bytes.
    expect(unsafePointerRef(address + 1, 'uint8').value).toBe(0)
    expect(() => unsafePointerRef(address + 8, 'uint8').value).toThrow(
      'managed reference',
    )
  })

  it('become unsafe pointers that keep the struct', () => {
    const value = {
      id: 1,
      temp: 1.5,
      name: 'a',
      codes: arrayValue([1, 2, 3, 4]),
    }
    const address = unsafeAddress(value, layout)
    expect(unsafePointerAt(address)).toBe(value)
    const pointer = unsafePointerAt(address + 4)
    expect(unsafeAddress(pointer)).toBe(address + 4)
    expect(unsafeByteView(pointer, float32)).toBe(fieldRef(value, 'temp'))
    expect(pointerEqual(pointer, fieldRef(value, 'temp'))).toBe(true)
    expect(pointerEqual(pointer, unsafePointerAt(address + 4))).toBe(true)
    expect(unsafePointerAt(0)).toBeNull()
    expect(unsafeAddress(null)).toBe(0)
  })
})

describe('parts whose container was not known', () => {
  const uint16: ByteLayout = {
    size: 2,
    align: 2,
    kind: 'scalar',
    scalar: 'uint16',
  }
  const row: ByteLayout = {
    size: 4,
    align: 2,
    kind: 'array',
    length: 2,
    element: uint16,
  }
  const rows: ByteLayout = {
    size: 8,
    align: 2,
    kind: 'array',
    length: 2,
    element: row,
  }
  const outer: ByteLayout = {
    size: 12,
    align: 4,
    kind: 'struct',
    fields: [
      { key: 'id', offset: 0, layout: { ...uint16, scalar: 'int16' } },
      { key: 'rows', offset: 4, layout: rows },
    ],
  }
  const make = () => ({
    id: 1,
    rows: [arrayValue([1, 2]), arrayValue([3, 4])],
  })

  it('give the container its address', () => {
    const value = make()
    const part = unsafeAddress(indexRef(value.rows[1], 1), uint16)
    const whole = unsafeAddress(value, outer)
    expect(part - whole).toBe(10)
    expect(unsafeAddress(indexRef(value.rows[0], 0), uint16) - whole).toBe(4)

    // Both addresses lead to the storage of the container.
    expect(unsafePointerRef(part, 'uint16').value).toBe(4)
    expect(unsafePointerRef(part - 2, 'uint32').value).toBe(0x00040003)
    expect(unsafePointerRef(whole, 'uint16').value).toBe(1)
  })

  it('follow from the address of the container', () => {
    const value = make()
    const whole = unsafeAddress(value, outer)
    expect(unsafeAddress(indexRef(value.rows[1], 0), uint16) - whole).toBe(8)
  })

  it('give the elements of a slice their addresses', () => {
    const values = [make(), make(), make()]
    const part = unsafeAddress(indexRef(values[2].rows[0], 1), uint16)
    const first = unsafeAddress(indexRef(values, 0), outer)
    expect(part - first).toBe(30)
    expect(unsafeAddress(indexRef(values, 1), outer) - first).toBe(12)
  })
})
