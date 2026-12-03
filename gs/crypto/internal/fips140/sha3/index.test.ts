import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'

import {
  Digest,
  New224,
  New256,
  New384,
  New512,
  NewCShake128,
  NewCShake256,
  NewShake128,
  NewShake256,
  SHAKE,
} from './index.js'

describe('crypto/internal/fips140/sha3 override', () => {
  it('matches Node SHA3-224/256/384/512 digests', () => {
    const data = new TextEncoder().encode('goscript fips140 sha3')

    const cases = [
      { h: New224(), alg: 'sha3-224', size: 28, block: 144 },
      { h: New256(), alg: 'sha3-256', size: 32, block: 136 },
      { h: New384(), alg: 'sha3-384', size: 48, block: 104 },
      { h: New512(), alg: 'sha3-512', size: 64, block: 72 },
    ]
    for (const c of cases) {
      expect(c.h.Size()).toBe(c.size)
      expect(c.h.BlockSize()).toBe(c.block)
      c.h.Write(data)
      expect(toHex(c.h.Sum(null))).toBe(nodeHash(c.alg, data))
    }
  })

  it('supports zero-value Digest (SHA3-256) and independent Clone', () => {
    const h = new Digest()
    h.Write(new TextEncoder().encode('go'))
    const cloned = h.Clone()
    h.Write(new TextEncoder().encode('script'))
    cloned.Write(new TextEncoder().encode('lang'))

    expect(toHex(h.Sum(null))).toBe(
      nodeHash('sha3-256', new TextEncoder().encode('goscript')),
    )
    expect(toHex(cloned.Sum(null))).toBe(
      nodeHash('sha3-256', new TextEncoder().encode('golang')),
    )
  })

  it('matches Node SHAKE128 and SHAKE256 across chunked Reads', () => {
    const data = new TextEncoder().encode('post-quantum mlkem mldsa')

    for (const [factory, alg, len] of [
      [NewShake128, 'shake128', 96] as const,
      [NewShake256, 'shake256', 128] as const,
    ]) {
      const s = factory()
      s.Write(data)
      const part1 = new Uint8Array(31)
      const part2 = new Uint8Array(len - 31)
      expect(s.Read(part1)).toEqual([31, null])
      expect(s.Read(part2)).toEqual([len - 31, null])

      const combined = new Uint8Array(len)
      combined.set(part1, 0)
      combined.set(part2, 31)
      const expected = createHash(alg, { outputLength: len })
        .update(data)
        .digest('hex')
      expect(toHex(combined)).toBe(expected)
    }
  })

  it('supports zero-value SHAKE (SHAKE256) and Go slice targets', () => {
    const s = new SHAKE()
    const data = new TextEncoder().encode('abc')
    s.Write(data)

    const slice = $.makeSlice<number>(40, undefined, 'byte')
    const [n, err] = s.Read(slice)
    expect(n).toBe(40)
    expect(err).toBeNull()
    const expected = createHash('shake256', { outputLength: 40 })
      .update(data)
      .digest('hex')
    expect(toHex($.bytesToUint8Array(slice))).toBe(expected)
  })

  it('matches SHAKE when cSHAKE has empty N and S, and separates non-empty S', () => {
    const data = new TextEncoder().encode('domain')
    const plain128 = NewShake128()
    plain128.Write(data)
    const emptyC128 = NewCShake128(null, null)
    emptyC128.Write(data)
    expect(toHex(emptyC128.Sum(null))).toBe(toHex(plain128.Sum(null)))

    const custom256 = NewCShake256(null, new TextEncoder().encode('ctx'))
    custom256.Write(data)
    const plain256 = NewShake256()
    plain256.Write(data)
    expect(toHex(custom256.Sum(null))).not.toBe(toHex(plain256.Sum(null)))
  })
})

function nodeHash(algorithm: string, data: Uint8Array): string {
  return createHash(algorithm).update(data).digest('hex')
}

function toHex(value: $.Bytes): string {
  return Buffer.from($.bytesToUint8Array(value)).toString('hex')
}
