import { describe, expect, it } from 'vitest'

import * as $ from '../../builtin/index.js'
import {
  Bytes,
  Comparable,
  ComparableHasher,
  Hash,
  MakeSeed,
  String,
} from './index.js'

// S is a compiled struct type, whose pointers are its unmarked instances.
class S {
  public N = 1

  static __typeInfo = $.registerStructType('maphashtest.S', new S(), [], S, [
    { name: 'N', key: 'N', type: $.basicType('int') },
  ])
}
const pointerToS = $.pointerType('maphashtest.S')

// boxPointer holds s in an interface, as _ = any(s) does.
function boxPointer(s: S): unknown {
  return $.interfaceValue(s, '*maphashtest.S', pointerToS)
}

describe('hash/maphash override', () => {
  it('hashes the same bytes the same way however they are written', () => {
    const seed = MakeSeed()
    const whole = String(seed, 'hello world')
    expect(Bytes(seed, $.stringToBytes('hello world'))).toBe(whole)

    const h = new Hash()
    h.SetSeed(seed)
    h.WriteString('hello')
    h.WriteByte(0x20)
    h.Write($.stringToBytes('world'))
    expect(h.Sum64()).toBe(whole)

    h.Reset()
    h.WriteString('hello world')
    expect(h.Sum64()).toBe(whole)
  })

  it('separates seeds and inputs', () => {
    const seed = MakeSeed()
    expect(MakeSeed().s).not.toBe(seed.s)
    expect(String(seed, 'a')).not.toBe(String(seed, 'b'))
    expect(String(seed, '')).not.toBe(String(seed, '\x00'))
    expect(String(seed, 'a')).not.toBe(String(MakeSeed(), 'a'))
  })

  it('spreads keys across buckets', () => {
    const seed = MakeSeed()
    const buckets = new Set<bigint>()
    for (let i = 0; i < 256; i++) {
      buckets.add(String(seed, 'key-' + i) % 64n)
    }
    expect(buckets.size).toBeGreaterThan(48)
  })

  it('seeds the zero Hash on first use and clones state', async () => {
    const h = new Hash()
    h.WriteString('abc')
    const [clone, err] = h.Clone()
    expect(err).toBeNull()
    expect((clone as unknown as Hash).Sum64()).toBe(h.Sum64())
    expect(String(h.Seed(), 'abc')).toBe(h.Sum64())
    expect((await h.Sum(null)).length).toBe(8)
  })

  it('hashes comparable values by value', () => {
    const seed = MakeSeed()
    expect(Comparable(undefined, seed, 'x')).toBe(
      Comparable(undefined, seed, 'x'),
    )
    expect(Comparable(undefined, seed, 0)).toBe(Comparable(undefined, seed, -0))
    expect(Comparable(undefined, seed, 1)).not.toBe(
      Comparable(undefined, seed, 2),
    )
  })

  it('hashes an array of pointers in an interface by the pointers', () => {
    const seed = MakeSeed()
    const any: $.GenericTypeArgs = {
      T: { type: { kind: $.TypeKind.Interface, methods: [] } },
    }
    const hash = (s: S) =>
      Comparable(
        any,
        seed,
        $.interfaceValue(
          $.arrayValue([s]),
          '[1]*maphashtest.S',
          $.arrayType(pointerToS, 1),
        ),
      )
    const s = new S()
    const before = hash(s)
    boxPointer(s)
    expect(hash(s)).toBe(before)
    s.N = 2
    expect(hash(s)).toBe(before)
    expect(hash(new S())).not.toBe(before)
  })

  it('hashes a pointer the same after an interface holds it', () => {
    const seed = MakeSeed()
    const hash = (s: S) => {
      const h = new Hash()
      h.SetSeed(seed)
      new ComparableHasher<S>().Hash(h, s)
      return h.Sum64()
    }
    const s = new S()
    const before = hash(s)
    boxPointer(s)
    expect(hash(s)).toBe(before)
    expect(hash(new S())).not.toBe(before)
  })
})
