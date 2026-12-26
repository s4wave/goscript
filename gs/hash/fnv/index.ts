import * as $ from '@goscript/builtin/index.js'

const offset32 = 0x811c9dc5
const offset64Hi = 0xcbf29ce4
const offset64Lo = 0x84222325
const offset128W3 = 0x6c62272e
const offset128W2 = 0x07bb0142
const offset128W1 = 0x62b82175
const offset128W0 = 0x6295c58d
const prime32 = 0x01000193
// The 64-bit prime is 2^40 plus prime64Low.
const prime64Low = 0x1b3
// The 128-bit prime is 2^88 plus prime128Low.
const prime128Low = 0x13b

const magic32 = bytes('fnv\x01')
const magic32a = bytes('fnv\x02')
const magic64 = bytes('fnv\x03')
const magic64a = bytes('fnv\x04')
const magic128 = bytes('fnv\x05')
const magic128a = bytes('fnv\x06')

class FNV32 {
  private hash = offset32

  constructor(
    private readonly alternate: boolean,
    private readonly magic: Uint8Array,
  ) {}

  Write(data: $.Bytes): [number, $.GoError] {
    const bytes = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
    const len = bytes.length
    let hash = this.hash | 0
    if (this.alternate) {
      for (let i = 0; i < len; i++) {
        hash = Math.imul(hash ^ bytes[i], prime32)
      }
    } else {
      for (let i = 0; i < len; i++) {
        hash = Math.imul(hash, prime32) ^ bytes[i]
      }
    }
    this.hash = hash >>> 0
    return [len, null]
  }

  async Sum(prefix: $.Bytes | null): Promise<$.Bytes> {
    if (prefix == null) {
      return be32(this.hash)
    }
    const p = prefix instanceof Uint8Array ? prefix : $.bytesToUint8Array(prefix)
    const out = new Uint8Array(p.length + 4)
    out.set(p)
    writeBE32(out, p.length, this.hash)
    return out
  }

  Sum32(): number {
    return this.hash >>> 0
  }

  Reset(): void {
    this.hash = offset32
  }

  Size(): number {
    return 4
  }

  BlockSize(): number {
    return 1
  }

  AppendBinary(prefix: $.Bytes | null): [$.Bytes, $.GoError] {
    const p = prefix == null ? null : prefix instanceof Uint8Array ? prefix : $.bytesToUint8Array(prefix)
    const pLen = p ? p.length : 0
    const out = new Uint8Array(pLen + 8)
    if (p) out.set(p)
    out.set(this.magic, pLen)
    writeBE32(out, pLen + 4, this.hash)
    return [out, null]
  }

  MarshalBinary(): [$.Bytes, $.GoError] {
    return this.AppendBinary(null)
  }

  UnmarshalBinary(data: $.Bytes): $.GoError {
    const state = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
    const err = validateState(state, this.magic, 8)
    if (err != null) {
      return err
    }
    this.hash = readBE32(state, 4)
    return null
  }

  Clone(): [FNV32, $.GoError] {
    const clone = new FNV32(this.alternate, this.magic)
    clone.hash = this.hash
    return [clone, null]
  }
}

class FNV64 {
  private hi = offset64Hi
  private lo = offset64Lo

  constructor(
    private readonly alternate: boolean,
    private readonly magic: Uint8Array,
  ) {}

  Write(data: $.Bytes): [number, $.GoError] {
    const bytes = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
    const len = bytes.length
    // The hash is two 32-bit words. A product with the low half of the prime
    // is below 2^53, so numbers hold it exactly, and its bits above 32 carry
    // into the high word. The bit of the prime above them adds the low word
    // shifted left by 40 bits.
    let hi = this.hi | 0
    let lo = this.lo | 0
    if (this.alternate) {
      for (let i = 0; i < len; i++) {
        lo ^= bytes[i]
        const a = (lo & 0xffff) * prime64Low
        const b = (lo >>> 16) * prime64Low + (a >>> 16)
        hi = (Math.imul(hi, prime64Low) + (lo << 8) + (b >>> 16)) | 0
        lo = (b << 16) | (a & 0xffff)
      }
    } else {
      for (let i = 0; i < len; i++) {
        const a = (lo & 0xffff) * prime64Low
        const b = (lo >>> 16) * prime64Low + (a >>> 16)
        hi = (Math.imul(hi, prime64Low) + (lo << 8) + (b >>> 16)) | 0
        lo = ((b << 16) | (a & 0xffff)) ^ bytes[i]
      }
    }
    this.hi = hi >>> 0
    this.lo = lo >>> 0
    return [len, null]
  }

  async Sum(prefix: $.Bytes | null): Promise<$.Bytes> {
    const p = prefix == null ? null : prefix instanceof Uint8Array ? prefix : $.bytesToUint8Array(prefix)
    const pLen = p ? p.length : 0
    const out = new Uint8Array(pLen + 8)
    if (p) out.set(p)
    writeBE32(out, pLen, this.hi)
    writeBE32(out, pLen + 4, this.lo)
    return out
  }

  Sum64(): bigint {
    return (BigInt(this.hi) << 32n) | BigInt(this.lo)
  }

  Reset(): void {
    this.hi = offset64Hi
    this.lo = offset64Lo
  }

  Size(): number {
    return 8
  }

  BlockSize(): number {
    return 1
  }

  AppendBinary(prefix: $.Bytes | null): [$.Bytes, $.GoError] {
    const p = prefix == null ? null : prefix instanceof Uint8Array ? prefix : $.bytesToUint8Array(prefix)
    const pLen = p ? p.length : 0
    const out = new Uint8Array(pLen + 12)
    if (p) out.set(p)
    out.set(this.magic, pLen)
    writeBE32(out, pLen + 4, this.hi)
    writeBE32(out, pLen + 8, this.lo)
    return [out, null]
  }

  MarshalBinary(): [$.Bytes, $.GoError] {
    return this.AppendBinary(null)
  }

  UnmarshalBinary(data: $.Bytes): $.GoError {
    const state = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
    const err = validateState(state, this.magic, 12)
    if (err != null) {
      return err
    }
    this.hi = readBE32(state, 4)
    this.lo = readBE32(state, 8)
    return null
  }

  Clone(): [FNV64, $.GoError] {
    const clone = new FNV64(this.alternate, this.magic)
    clone.hi = this.hi
    clone.lo = this.lo
    return [clone, null]
  }
}

class FNV128 {
  private w3 = offset128W3
  private w2 = offset128W2
  private w1 = offset128W1
  private w0 = offset128W0

  constructor(
    private readonly alternate: boolean,
    private readonly magic: Uint8Array,
  ) {}

  Write(data: $.Bytes): [number, $.GoError] {
    const bytes = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
    const len = bytes.length
    // Represent the 128-bit state as four unsigned 32-bit words (w3..w0).
    // Products with prime128Low (0x13b) stay below 2^41, well within float64
    // exact integer range. Multiplying by 2^88 adds (w0 & 0xff) << 24 to w2
    // and (w0 >>> 8) + ((w1 & 0xff) << 24) to w3 modulo 2^128.
    let w3 = this.w3 | 0
    let w2 = this.w2 | 0
    let w1 = this.w1 | 0
    let w0 = this.w0 | 0
    if (this.alternate) {
      for (let i = 0; i < len; i++) {
        w0 ^= bytes[i]
        const a0 = (w0 & 0xffff) * prime128Low
        const b0 = (w0 >>> 16) * prime128Low + (a0 >>> 16)
        const a1 = (w1 & 0xffff) * prime128Low + (b0 >>> 16)
        const b1 = (w1 >>> 16) * prime128Low + (a1 >>> 16)
        const a2 = (w2 & 0xffff) * prime128Low + (b1 >>> 16)
        const b2 =
          (w2 >>> 16) * prime128Low + (a2 >>> 16) + ((w0 & 0xff) << 8)
        w3 =
          (Math.imul(w3, prime128Low) +
            (b2 >>> 16) +
            (w0 >>> 8) +
            (w1 << 24)) |
          0
        w2 = (b2 << 16) | (a2 & 0xffff)
        w1 = (b1 << 16) | (a1 & 0xffff)
        w0 = (b0 << 16) | (a0 & 0xffff)
      }
    } else {
      for (let i = 0; i < len; i++) {
        const a0 = (w0 & 0xffff) * prime128Low
        const b0 = (w0 >>> 16) * prime128Low + (a0 >>> 16)
        const a1 = (w1 & 0xffff) * prime128Low + (b0 >>> 16)
        const b1 = (w1 >>> 16) * prime128Low + (a1 >>> 16)
        const a2 = (w2 & 0xffff) * prime128Low + (b1 >>> 16)
        const b2 =
          (w2 >>> 16) * prime128Low + (a2 >>> 16) + ((w0 & 0xff) << 8)
        w3 =
          (Math.imul(w3, prime128Low) +
            (b2 >>> 16) +
            (w0 >>> 8) +
            (w1 << 24)) |
          0
        w2 = (b2 << 16) | (a2 & 0xffff)
        w1 = (b1 << 16) | (a1 & 0xffff)
        w0 = ((b0 << 16) | (a0 & 0xffff)) ^ bytes[i]
      }
    }
    this.w3 = w3 >>> 0
    this.w2 = w2 >>> 0
    this.w1 = w1 >>> 0
    this.w0 = w0 >>> 0
    return [len, null]
  }

  async Sum(prefix: $.Bytes | null): Promise<$.Bytes> {
    const p = prefix == null ? null : prefix instanceof Uint8Array ? prefix : $.bytesToUint8Array(prefix)
    const pLen = p ? p.length : 0
    const out = new Uint8Array(pLen + 16)
    if (p) out.set(p)
    writeBE32(out, pLen, this.w3)
    writeBE32(out, pLen + 4, this.w2)
    writeBE32(out, pLen + 8, this.w1)
    writeBE32(out, pLen + 12, this.w0)
    return out
  }

  Reset(): void {
    this.w3 = offset128W3
    this.w2 = offset128W2
    this.w1 = offset128W1
    this.w0 = offset128W0
  }

  Size(): number {
    return 16
  }

  BlockSize(): number {
    return 1
  }

  AppendBinary(prefix: $.Bytes | null): [$.Bytes, $.GoError] {
    const p = prefix == null ? null : prefix instanceof Uint8Array ? prefix : $.bytesToUint8Array(prefix)
    const pLen = p ? p.length : 0
    const out = new Uint8Array(pLen + 20)
    if (p) out.set(p)
    out.set(this.magic, pLen)
    writeBE32(out, pLen + 4, this.w3)
    writeBE32(out, pLen + 8, this.w2)
    writeBE32(out, pLen + 12, this.w1)
    writeBE32(out, pLen + 16, this.w0)
    return [out, null]
  }

  MarshalBinary(): [$.Bytes, $.GoError] {
    return this.AppendBinary(null)
  }

  UnmarshalBinary(data: $.Bytes): $.GoError {
    const state = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
    const err = validateState(state, this.magic, 20)
    if (err != null) {
      return err
    }
    this.w3 = readBE32(state, 4)
    this.w2 = readBE32(state, 8)
    this.w1 = readBE32(state, 12)
    this.w0 = readBE32(state, 16)
    return null
  }

  Clone(): [FNV128, $.GoError] {
    const clone = new FNV128(this.alternate, this.magic)
    clone.w3 = this.w3
    clone.w2 = this.w2
    clone.w1 = this.w1
    clone.w0 = this.w0
    return [clone, null]
  }
}

export function New32(): FNV32 {
  return $.interfaceValue<FNV32>(new FNV32(false, magic32), '*fnv.sum32')
}

export function New32a(): FNV32 {
  return $.interfaceValue<FNV32>(new FNV32(true, magic32a), '*fnv.sum32a')
}

export function New64(): FNV64 {
  return $.interfaceValue<FNV64>(new FNV64(false, magic64), '*fnv.sum64')
}

export function New64a(): FNV64 {
  return $.interfaceValue<FNV64>(new FNV64(true, magic64a), '*fnv.sum64a')
}

export function New128(): FNV128 {
  return $.interfaceValue<FNV128>(new FNV128(false, magic128), '*fnv.sum128')
}

export function New128a(): FNV128 {
  return $.interfaceValue<FNV128>(new FNV128(true, magic128a), '*fnv.sum128a')
}

function bytes(value: string): Uint8Array {
  return $.stringToBytes(value)
}

function be32(value: number): Uint8Array {
  return new Uint8Array([
    (value >>> 24) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ])
}

function writeBE32(out: Uint8Array, offset: number, value: number): void {
  out[offset] = (value >>> 24) & 0xff
  out[offset + 1] = (value >>> 16) & 0xff
  out[offset + 2] = (value >>> 8) & 0xff
  out[offset + 3] = value & 0xff
}

function readBE32(bytes: Uint8Array, offset: number): number {
  return (
    (((bytes[offset] << 24) >>> 0) |
      (bytes[offset + 1] << 16) |
      (bytes[offset + 2] << 8) |
      bytes[offset + 3]) >>>
    0
  )
}

function validateState(
  state: Uint8Array,
  magic: Uint8Array,
  size: number,
): $.GoError {
  if (!startsWith(state, magic)) {
    return $.newError('hash/fnv: invalid hash state identifier')
  }
  if (state.length !== size) {
    return $.newError('hash/fnv: invalid hash state size')
  }
  return null
}

function startsWith(value: Uint8Array, prefix: Uint8Array): boolean {
  if (value.length < prefix.length) {
    return false
  }
  for (let i = 0; i < prefix.length; i++) {
    if (value[i] !== prefix[i]) {
      return false
    }
  }
  return true
}
