import { describe, expect, it, vi } from 'vitest'

import { deleteMapEntry, makeMap, mapGet, mapHas, mapSet } from './map.js'
import { bytesToString } from './slice.js'
import {
  anonymousStructValue,
  arrayType,
  arrayValue,
  basicInterfaceValue,
  cloneArrayValue,
  interfaceValue,
  markAsStructValue,
  pointerType,
  registerStructType,
  sliceType,
  typedNil,
  TypeKind,
  type TypeInfo,
} from './type.js'

const stringType = { kind: TypeKind.Basic, name: 'string' } as const

// edgeKey is a struct class as generated code declares it.
class edgeKey {
  declare public subject: string
  declare public object: string

  constructor(subject = '', object = '') {
    this.subject = subject
    this.object = object
  }

  static __typeInfo = registerStructType('test.edgeKey', null, [], edgeKey, [
    { name: 'subject', type: stringType },
    { name: 'object', type: stringType },
  ])
}

// fieldKey is a struct class with one field.
class fieldKey {
  declare public field: string

  constructor(field = '') {
    this.field = field
  }

  static __typeInfo = registerStructType('test.fieldKey', null, [], fieldKey, [
    { name: 'field', type: stringType },
  ])
}

const intType = { kind: TypeKind.Basic, name: 'int' } as const
const byteType = { kind: TypeKind.Basic, name: 'uint8' } as const
const anyType = { kind: TypeKind.Interface, methods: [] } as const

// digestKey is a struct class with a byte array field, as generated code
// declares the key of a map of content digests.
class digestKey {
  declare public id: number
  declare public digest: Uint8Array

  constructor(id = 0, digest: Uint8Array = arrayValue(new Uint8Array(32))) {
    this.id = id
    this.digest = digest
    markAsStructValue(this)
  }

  static __typeInfo = registerStructType(
    'test.digestKey',
    null,
    [],
    digestKey,
    [
      { name: 'id', type: intType },
      { name: 'digest', type: arrayType(byteType, 32) },
    ],
  )
}

// splitKey is a struct class with two byte array fields of the given
// lengths, declared once for each pair of lengths.
function splitKeyClass(name: string, first: number, second: number) {
  class splitKey {
    declare public A: Uint8Array
    declare public B: Uint8Array

    constructor(a: number[], b: number[]) {
      this.A = arrayValue(new Uint8Array(a))
      this.B = arrayValue(new Uint8Array(b))
      markAsStructValue(this)
    }

    static __typeInfo = registerStructType(name, null, [], splitKey, [
      { name: 'A', type: arrayType(byteType, first) },
      { name: 'B', type: arrayType(byteType, second) },
    ])
  }
  return splitKey
}

// holderKey is a struct class with an array of interfaces, an array of
// pointers and an array of structs.
class holderKey {
  declare public values: unknown[]
  declare public targets: (object | null)[]
  declare public edges: edgeKey[]

  constructor(
    values: unknown[] = [null, null],
    targets: (object | null)[] = [null, null],
    edges: edgeKey[] = [edgeValue('', ''), edgeValue('', '')],
  ) {
    this.values = arrayValue(values)
    this.targets = arrayValue(targets)
    this.edges = arrayValue(edges, arrayType('test.edgeKey', 2))
    markAsStructValue(this)
  }

  static __typeInfo = registerStructType(
    'test.holderKey',
    null,
    [],
    holderKey,
    [
      { name: 'values', type: arrayType(anyType, 2) },
      { name: 'targets', type: arrayType(pointerType('test.edgeKey'), 2) },
      { name: 'edges', type: arrayType('test.edgeKey', 2) },
    ],
  )
}

// edgeValue returns an edgeKey struct value.
function edgeValue(subject: string, object: string): edgeKey {
  return markAsStructValue(new edgeKey(subject, object))
}

// digest returns the 32 byte array that holds i in its first bytes.
function digest(i: number): Uint8Array {
  const bytes = new Uint8Array(32)
  bytes[0] = i
  bytes[1] = i >> 8
  bytes[2] = i >> 16
  return arrayValue(bytes)
}

// expectPanic expects fn to panic with a message that contains text.
function expectPanic(fn: () => void, text: string): void {
  let message = ''
  try {
    fn()
  } catch (err) {
    message = String((err as { message?: unknown }).message ?? err)
  }
  expect(message).toContain(text)
}

describe('Go map array keys', () => {
  it('indexes byte array keys without scanning', () => {
    const map = makeMap<Uint8Array, number>()
    const entries = vi.spyOn(map, 'entries')
    for (let i = 0; i < 4096; i++) mapSet(map, digest(i), i)
    expect(map.size).toBe(4096)
    for (let i = 0; i < 4096; i += 97) {
      expect(mapGet(map, digest(i), -1)).toEqual([i, true])
    }
    expect(mapGet(map, digest(4096), -1)).toEqual([-1, false])

    // An equal key replaces the value and keeps the stored key.
    const first = map.keys().next().value
    mapSet(map, digest(0), 7)
    expect(map.size).toBe(4096)
    expect(mapGet(map, digest(0), -1)).toEqual([7, true])
    expect(map.keys().next().value).toBe(first)

    // Every stored key finds its own entry, and a delete removes only it.
    for (const [key, value] of [...map]) {
      expect(mapGet(map, cloneArrayValue(key), -1)).toEqual([value, true])
    }
    deleteMapEntry(map, digest(5))
    deleteMapEntry(map, digest(5))
    expect(mapHas(map, digest(5))).toBe(false)
    expect(mapHas(map, digest(6))).toBe(true)
    expect(map.size).toBe(4095)
    mapSet(map, digest(5), 5)
    expect(map.size).toBe(4096)
    for (let i = 0; i < 4096; i++) deleteMapEntry(map, digest(i))
    expect(map.size).toBe(0)
    expect(entries).not.toHaveBeenCalled()
    map.clear()
    mapSet(map, digest(1), 1)
    expect(mapGet(map, digest(1), -1)).toEqual([1, true])
  })

  it('indexes struct keys with a byte array field without scanning', () => {
    const map = makeMap<digestKey, string>()
    const entries = vi.spyOn(map, 'entries')
    for (let i = 0; i < 4096; i++) {
      mapSet(map, new digestKey(i % 3, digest(i)), 'v' + i)
    }
    expect(map.size).toBe(4096)
    expect(mapGet(map, new digestKey(2, digest(2048)), '')).toEqual([
      'v2048',
      true,
    ])
    expect(mapHas(map, new digestKey(1, digest(2048)))).toBe(false)
    expect(mapHas(map, new digestKey(2, digest(5000)))).toBe(false)
    mapSet(map, new digestKey(2, digest(2048)), 'again')
    expect(map.size).toBe(4096)
    expect(mapGet(map, new digestKey(2, digest(2048)), '')[0]).toBe('again')
    deleteMapEntry(map, new digestKey(2, digest(2048)))
    expect(mapHas(map, new digestKey(2, digest(2048)))).toBe(false)
    expect(map.size).toBe(4095)
    expect(mapGet(map, new digestKey(), '')).toEqual(['v0', true])
    expect(entries).not.toHaveBeenCalled()
  })

  it('reads one stored key for a lookup among many', () => {
    // Each stored key counts the reads of its digest field.
    let reads = 0
    const map = makeMap<digestKey, number>()
    for (let i = 0; i < 2048; i++) {
      const key = new digestKey(1, digest(i))
      const bytes = key.digest
      Object.defineProperty(key, 'digest', {
        enumerable: true,
        get: () => {
          reads++
          return bytes
        },
      })
      mapSet(map, key, i)
    }
    reads = 0
    expect(mapGet(map, new digestKey(1, digest(1024)), -1)).toEqual([
      1024,
      true,
    ])
    expect(reads).toBeLessThanOrEqual(2)
    reads = 0
    expect(mapHas(map, new digestKey(1, digest(4000)))).toBe(false)
    expect(reads).toBe(0)
  })

  it('inserts and finds 8,000 digest struct keys in linear time', () => {
    // A scan of the map for each key took more than ten seconds here.
    const fill = (n: number): number => {
      const start = performance.now()
      const map = makeMap<digestKey, number>()
      for (let i = 0; i < n; i++) mapSet(map, new digestKey(1, digest(i)), i)
      let hits = 0
      for (let i = 0; i < n; i++) {
        if (mapGet(map, new digestKey(1, digest(i)), -1)[0] === i) hits++
      }
      expect(hits).toBe(n)
      expect(map.size).toBe(n)
      return performance.now() - start
    }
    fill(1000)
    expect(fill(4000)).toBeLessThan(500)
    expect(fill(8000)).toBeLessThan(1000)
  })

  it('keeps the bytes of adjacent array fields apart', () => {
    const even = splitKeyClass('test.splitEven', 2, 2)
    const uneven = splitKeyClass('test.splitUneven', 1, 3)
    const map = makeMap<object, number>()
    const keys = [
      new even([1, 2], [3, 4]),
      new even([1, 0], [2, 3]),
      new even([0, 1], [2, 3]),
      new even([58, 1], [2, 3]),
      new uneven([1], [2, 3, 4]),
      new uneven([12], [3, 4, 0]),
    ]
    keys.forEach((key, i) => mapSet(map, key, i))
    expect(map.size).toBe(keys.length)
    expect(mapGet(map, new even([1, 2], [3, 4]), -1)).toEqual([0, true])
    expect(mapGet(map, new uneven([1], [2, 3, 4]), -1)).toEqual([4, true])
    expect(mapHas(map, new even([1, 2], [4, 3]))).toBe(false)
  })

  it('keeps elements apart whatever they hold', () => {
    const map = makeMap<unknown[], number>()
    const entries = vi.spyOn(map, 'entries')
    const keys: unknown[][] = [
      ['a,b', 'c'],
      ['a', 'b,c'],
      ['a|b', 'c'],
      ['a', 'b|c'],
      ['', 'ab'],
      ['ab', ''],
      ['1:a', ''],
      ['', '1:a'],
      ['s1:a', ''],
      ['', 's1:a'],
      ['a', 's0:'],
      [1, 23],
      [12, 3],
      [-1, 23],
      [1, -23],
      ['1', '23'],
      [1n, 23n],
      [true, false],
      [false, true],
      [null, null],
      [],
      [1],
      [1, 23, 0],
      [0.5, 1e300],
      [Infinity, -Infinity],
    ]
    keys.forEach((key, i) => mapSet(map, arrayValue(key), i))
    expect(map.size).toBe(keys.length)
    keys.forEach((key, i) => {
      expect(mapGet(map, arrayValue(key.slice()), -1)).toEqual([i, true])
    })
    expect(mapHas(map, arrayValue(['a,b,c', '']))).toBe(false)
    expect(mapHas(map, arrayValue([1, 2, 3]))).toBe(false)
    expect(entries).not.toHaveBeenCalled()
  })

  it('keeps byte arrays apart from strings, numbers and other lengths', () => {
    const boxed = (value: object, name: string, type: TypeInfo) =>
      interfaceValue<object>(value, name, type)
    const bytes = (...values: number[]) =>
      boxed(
        arrayValue(new Uint8Array(values)),
        '[' + values.length + ']byte',
        arrayType(byteType, values.length),
      )
    const ints = (...values: number[]) =>
      boxed(
        arrayValue(values),
        '[' + values.length + ']int',
        arrayType(intType, values.length),
      )
    const named = (...values: number[]) =>
      boxed(
        arrayValue(new Uint8Array(values)),
        'test.Hash',
        arrayType(byteType, values.length, 'test.Hash'),
      )
    const map = makeMap<unknown, number>()
    const entries = vi.spyOn(map, 'entries')
    const keys: (() => unknown)[] = [
      () => bytes(1, 2),
      () => bytes(1, 2, 0),
      () => bytes(),
      () => ints(1, 2),
      () => ints(),
      () => named(1, 2),
      () => '\x01\x02',
      () => 'x2:\x01\x02',
    ]
    keys.forEach((key, i) => mapSet(map, key(), i))
    expect(map.size).toBe(keys.length)
    keys.forEach((key, i) => expect(mapGet(map, key(), -1)).toEqual([i, true]))
    mapSet(map, bytes(1, 2), 100)
    expect(map.size).toBe(keys.length)
    expect(mapGet(map, named(1, 2), -1)).toEqual([5, true])
    deleteMapEntry(map, bytes())
    expect(mapHas(map, bytes())).toBe(false)
    expect(mapGet(map, ints(), -1)).toEqual([4, true])
    expect(entries).not.toHaveBeenCalled()
  })

  it('indexes byte arrays longer than one conversion chunk', () => {
    const large = (last: number): Uint8Array => {
      const bytes = new Uint8Array(20000)
      bytes[9000] = 200
      bytes[19999] = last
      return arrayValue(bytes)
    }
    const map = makeMap<Uint8Array, number>()
    const entries = vi.spyOn(map, 'entries')
    mapSet(map, large(1), 1)
    mapSet(map, large(2), 2)
    mapSet(map, large(1), 3)
    expect(map.size).toBe(2)
    expect(mapGet(map, large(2), -1)).toEqual([2, true])
    expect(mapHas(map, large(3))).toBe(false)
    expect(entries).not.toHaveBeenCalled()
  })

  it('compares float elements as Go does', () => {
    const map = makeMap<number[], number>()
    const entries = vi.spyOn(map, 'entries')
    mapSet(map, arrayValue([-0, 1]), 1)
    mapSet(map, arrayValue([0, 1]), 2)
    expect(map.size).toBe(1)
    expect(mapGet(map, arrayValue([-0, 1]), -1)).toEqual([2, true])

    // A key that holds NaN equals no key, itself included.
    const nan = arrayValue([NaN, 1])
    mapSet(map, nan, 3)
    mapSet(map, cloneArrayValue(nan), 4)
    mapSet(map, arrayValue([NaN, 1]), 5)
    expect(map.size).toBe(4)
    expect(mapHas(map, arrayValue([NaN, 1]))).toBe(false)
    expect(mapHas(map, cloneArrayValue(nan))).toBe(false)
    deleteMapEntry(map, arrayValue([NaN, 1]))
    expect(map.size).toBe(4)
    expect(mapGet(map, arrayValue([0, 1]), -1)).toEqual([2, true])
    expect(entries).not.toHaveBeenCalled()
    map.clear()
    expect(map.size).toBe(0)
    mapSet(map, arrayValue([NaN, 1]), 6)
    expect(map.size).toBe(1)
  })

  it('indexes nested arrays and arrays of structs', () => {
    const gridType = arrayType(arrayType(intType, 2), 2)
    const grid = (a: number, b: number, c: number, d: number) =>
      arrayValue([arrayValue([a, b]), arrayValue([c, d])], gridType)
    const grids = makeMap<number[][], string>()
    const gridEntries = vi.spyOn(grids, 'entries')
    mapSet(grids, grid(1, 2, 3, 4), 'a')
    mapSet(grids, grid(1, 2, 4, 3), 'b')
    mapSet(grids, grid(12, 0, 3, 4), 'c')
    mapSet(grids, grid(1, 2, 3, 4), 'd')
    expect(grids.size).toBe(3)
    expect(mapGet(grids, grid(1, 2, 3, 4), '')).toEqual(['d', true])
    expect(mapGet(grids, grid(12, 0, 3, 4), '')).toEqual(['c', true])
    deleteMapEntry(grids, grid(1, 2, 4, 3))
    expect(mapHas(grids, grid(1, 2, 4, 3))).toBe(false)
    expect(gridEntries).not.toHaveBeenCalled()

    // Struct elements: delimiters in their strings stay in their fields.
    const pairs = (...edges: [string, string][]) =>
      arrayValue(
        edges.map(([subject, object]) => edgeValue(subject, object)),
        arrayType('test.edgeKey', edges.length),
      )
    const structs = makeMap<edgeKey[], number>()
    const structEntries = vi.spyOn(structs, 'entries')
    mapSet(structs, pairs(['a', 'b'], ['c', 'd']), 1)
    mapSet(structs, pairs(['a', 'b'], ['c', 'e']), 2)
    mapSet(structs, pairs(['c', 'd'], ['a', 'b']), 3)
    mapSet(structs, pairs(['a|sb', ''], ['c', 'd']), 4)
    mapSet(structs, pairs(['a', 'b'], ['c', 'd']), 5)
    expect(structs.size).toBe(4)
    expect(mapGet(structs, pairs(['a', 'b'], ['c', 'd']), 0)).toEqual([5, true])
    expect(mapGet(structs, pairs(['a|sb', ''], ['c', 'd']), 0)[0]).toBe(4)
    expect(structEntries).not.toHaveBeenCalled()

    // Elements of an unnamed struct type are plain objects.
    const anonType: TypeInfo = {
      kind: TypeKind.Struct,
      methods: [],
      fields: [
        { name: 'A', type: intType },
        { name: 'B', type: stringType },
      ],
    }
    const anon = (a: number, b: string) =>
      arrayValue(
        [anonymousStructValue({ A: a, B: b }, anonType)],
        arrayType(anonType, 1),
      )
    const anons = makeMap<object[], number>()
    const anonEntries = vi.spyOn(anons, 'entries')
    mapSet(anons, anon(1, 'a'), 1)
    mapSet(anons, anon(1, 'a'), 2)
    mapSet(anons, anon(2, 'a'), 3)
    expect(anons.size).toBe(2)
    expect(mapGet(anons, anon(1, 'a'), 0)).toEqual([2, true])
    expect(anonEntries).not.toHaveBeenCalled()
  })

  it('indexes pointer elements by identity, not by their targets', () => {
    const first = new edgeKey('same', 'same')
    const second = new edgeKey('same', 'same')
    const map = makeMap<holderKey, number>()
    const entries = vi.spyOn(map, 'entries')
    mapSet(map, new holderKey(undefined, [first, second]), 1)
    mapSet(map, new holderKey(undefined, [second, first]), 2)
    mapSet(map, new holderKey(undefined, [first, null]), 3)
    mapSet(map, new holderKey(undefined, [first, second]), 4)
    expect(map.size).toBe(3)

    // A change of a target does not move the key that points to it.
    first.subject = 'changed'
    expect(mapGet(map, new holderKey(undefined, [first, second]), 0)).toEqual([
      4,
      true,
    ])
    deleteMapEntry(map, new holderKey(undefined, [second, first]))
    expect(map.size).toBe(2)
    expect(entries).not.toHaveBeenCalled()
  })

  it('indexes arrays of interfaces by dynamic type and value', () => {
    const int = (value: number) => basicInterfaceValue(value, 'int')
    const wide = (value: bigint) => basicInterfaceValue(value, 'int64')
    const map = makeMap<unknown[], number>()
    const entries = vi.spyOn(map, 'entries')
    const keys: (() => unknown[])[] = [
      () => [int(1), 'a'],
      () => ['1', 'a'],
      () => [wide(1n), 'a'],
      () => [basicInterfaceValue(1, 'uint8'), 'a'],
      () => [null, null],
      () => [typedNil('*test.edgeKey'), null],
      () => [typedNil('*test.fieldKey'), null],
      () => [
        interfaceValue(
          arrayValue(new Uint8Array([1, 2])),
          '[2]byte',
          arrayType(byteType, 2),
        ),
        interfaceValue(edgeValue('s', 'o'), 'test.edgeKey', 'test.edgeKey'),
      ],
    ]
    keys.forEach((key, i) => mapSet(map, arrayValue(key()), i))
    expect(map.size).toBe(keys.length)
    keys.forEach((key, i) => {
      expect(mapGet(map, arrayValue(key()), -1)).toEqual([i, true])
    })
    expect(entries).not.toHaveBeenCalled()
  })

  it('panics on an unhashable element and leaves the map intact', () => {
    const slice = () => interfaceValue([1], '[]int', sliceType(intType))
    const map = makeMap<unknown, number>()
    mapSet(map, arrayValue([basicInterfaceValue(1, 'int'), 'a']), 1)
    mapSet(map, new holderKey(['x', 'y']), 2)

    // An array key, a nested array and an array field of a struct key.
    const keys: (() => unknown)[] = [
      () => arrayValue([slice(), 'a']),
      () => arrayValue([arrayValue([slice()]), 'a']),
      () => new holderKey(['x', slice()]),
    ]
    for (const key of keys) {
      expectPanic(
        () => mapSet(map, key(), 9),
        'runtime error: hash of unhashable type []int',
      )
      expectPanic(() => mapGet(map, key(), 0), 'hash of unhashable type: []int')
      expectPanic(
        () => deleteMapEntry(map, key()),
        'hash of unhashable type: []int',
      )
      expectPanic(() => mapHas(null, key()), 'hash of unhashable type: []int')
    }
    expect(map.size).toBe(2)
    expect(
      mapGet(map, arrayValue([basicInterfaceValue(1, 'int'), 'a']), 0),
    ).toEqual([1, true])
    expect(mapGet(map, new holderKey(['x', 'y']), 0)).toEqual([2, true])
  })

  it('keeps a stored copy apart from later writes to its source', () => {
    // Compiled code stores a copy of an array value, as Go does.
    const source = digest(1)
    const map = makeMap<Uint8Array, number>()
    mapSet(map, cloneArrayValue(source), 1)
    source[0] = 2
    expect(mapHas(map, cloneArrayValue(source))).toBe(false)
    expect(mapGet(map, digest(1), 0)).toEqual([1, true])
    mapSet(map, cloneArrayValue(source), 2)
    expect(map.size).toBe(2)
    deleteMapEntry(map, digest(1))
    expect([...map.values()]).toEqual([2])
  })
})

describe('Go map pointer keys', () => {
  it('indexes distinct equal-valued targets without reading fields or scanning', () => {
    const map = makeMap<object, number>(undefined, pointerType('node'))
    const entries = vi.spyOn(map, 'entries')
    const fields = vi.fn(() => {
      throw new Error('pointer target read')
    })
    const first = {
      get Field() {
        return fields()
      },
    }
    const second = {
      get Field() {
        return fields()
      },
    }
    mapSet(map, first, 1)
    mapSet(map, second, 2)
    expect(map.size).toBe(2)
    expect(mapGet(map, second, 0)).toEqual([2, true])
    expect(mapHas(map, {})).toBe(false)
    deleteMapEntry(map, first)
    expect(mapHas(map, first)).toBe(false)
    expect(mapGet(map, second, 0)).toEqual([2, true])
    map.clear()
    expect(map.size).toBe(0)
    expect(entries).not.toHaveBeenCalled()
    expect(fields).not.toHaveBeenCalled()
  })
})

describe('Go map typed nil keys', () => {
  it('finds the typed nil of the same type without scanning', () => {
    // An interface-keyed map, as go/types looks up a nil *Var in objMap.
    const map = makeMap<object, number>()
    for (let i = 0; i < 64; i++) {
      mapSet(
        map,
        interfaceValue({}, '*types.Func', pointerType('types.Func')),
        i,
      )
    }
    const entries = vi.spyOn(map, 'entries')
    expect(mapGet(map, typedNil('*types.Var'), -1)).toEqual([-1, false])
    mapSet(map, typedNil('*types.Var'), 64)
    mapSet(map, typedNil('*types.Var'), 65)
    expect(map.size).toBe(65)
    expect(mapGet(map, typedNil('*types.Var'), -1)).toEqual([65, true])
    expect(mapHas(map, typedNil('*types.Const'))).toBe(false)
    deleteMapEntry(map, typedNil('*types.Var'))
    expect(mapHas(map, typedNil('*types.Var'))).toBe(false)
    expect(map.size).toBe(64)
    expect(entries).not.toHaveBeenCalled()
  })
})

describe('Go map string keys', () => {
  it('does not scan existing entries for string misses or insertion', () => {
    const map = makeMap<string, number>([['initial', 0]])
    for (let i = 0; i < 4096; i++) mapSet(map, `key-${i}`, i)
    const entries = vi.spyOn(map, 'entries')
    expect(mapGet(map, 'absent', -1)).toEqual([-1, false])
    expect(mapHas(map, 'absent')).toBe(false)
    deleteMapEntry(map, 'absent')
    mapSet(map, 'new', 4096)
    expect(entries).not.toHaveBeenCalled()
    expect(mapGet(map, 'new', -1)).toEqual([4096, true])
  })

  it('indexes binary, UTF-8, empty, and stored undefined values consistently', () => {
    const map = makeMap<string, number | undefined>()
    for (const bytes of [
      new Uint8Array(),
      new Uint8Array([0, 255, 65]),
      new TextEncoder().encode('你好'),
    ]) {
      const first = bytesToString(bytes)
      const key = bytesToString(bytes.slice())
      mapSet(map, first, 1)
      mapSet(map, key, undefined)
      expect(map.size).toBe(1)
      expect(mapGet(map, key, 99)).toEqual([undefined, true])
      expect([...map.keys()]).toEqual([first])
      deleteMapEntry(map, key)
      expect(map.size).toBe(0)
      mapSet(map, key, 2)
      map.clear()
      expect(mapHas(map, first)).toBe(false)
    }
  })
})

describe('Go map string-struct keys', () => {
  const edge = (subject: string, object: string, type = 'edge') =>
    interfaceValue<edgeKey>(new edgeKey(subject, object), type)

  it('indexes value copies without scanning unrelated entries', () => {
    const first = edge('first', 'target')
    const map = makeMap([[first, 0]])
    const entries = vi.spyOn(map, 'entries')
    for (let i = 0; i < 4096; i++) mapSet(map, edge(`key-${i}`, 'target'), i)
    expect(mapGet(map, edge('key-2048', 'target'), -1)).toEqual([2048, true])
    expect(mapHas(map, edge('absent', 'target'))).toBe(false)
    mapSet(map, edge('first', 'target'), 7)
    expect(mapGet(map, first, -1)).toEqual([7, true])
    expect(map.keys().next().value).toBe(first)
    deleteMapEntry(map, edge('first', 'target'))
    expect(mapHas(map, first)).toBe(false)
    expect(entries).not.toHaveBeenCalled()
    map.clear()
    expect(mapHas(map, edge('key-2048', 'target'))).toBe(false)
    mapSet(map, first, 8)
    expect(map.size).toBe(1)
  })

  it('preserves type and binary-field equality inside candidate buckets', () => {
    const binary = bytesToString(new Uint8Array([0x76, 0xff]))
    const value = (field: string, type: string) =>
      interfaceValue<fieldKey>(new fieldKey(field), type)
    const map = makeMap<ReturnType<typeof value>, number>()
    mapSet(map, value('value', 'first'), 1)
    mapSet(map, value('value', 'second'), 2)
    mapSet(map, value(binary, 'first'), 3)
    expect(map.size).toBe(3)
    expect(mapGet(map, value('value', 'first'), 0)).toEqual([1, true])
    expect(mapGet(map, value('value', 'second'), 0)).toEqual([2, true])
    expect(mapGet(map, value(binary, 'first'), 0)).toEqual([3, true])
    deleteMapEntry(map, value('value', 'first'))
    expect(mapGet(map, value(binary, 'first'), 0)).toEqual([3, true])
    expect(mapGet(map, value('value', 'second'), 0)).toEqual([2, true])
  })
})

describe('Go map primitive keys', () => {
  it('finds no NaN key and stores each one', () => {
    const map = makeMap<number, number>([[NaN, 1]])
    mapSet(map, NaN, 2)
    mapSet(map, 1, 3)
    expect(map.size).toBe(3)
    expect(mapGet(map, NaN, 0)).toEqual([0, false])
    expect(mapHas(map, NaN)).toBe(false)
    deleteMapEntry(map, NaN)
    expect(map.size).toBe(3)

    // Every way to iterate gives the keys as NaN.
    const entries = [
      [NaN, 1],
      [NaN, 2],
      [1, 3],
    ]
    expect([...map]).toEqual(entries)
    expect([...map.entries()]).toEqual(entries)
    expect([...map.keys()]).toEqual([NaN, NaN, 1])
    const seen: number[] = []
    map.forEach((_, key) => seen.push(key))
    expect(seen).toEqual([NaN, NaN, 1])

    // Only clear removes a NaN key.
    map.clear()
    expect(map.size).toBe(0)
  })

  it('tells a stored undefined from a miss', () => {
    const map = makeMap<string, undefined>([['a', undefined]])
    expect(mapGet(map, 'a', 0)).toEqual([undefined, true])
    expect(mapGet(map, 'b', 0)).toEqual([0, false])
  })
})
