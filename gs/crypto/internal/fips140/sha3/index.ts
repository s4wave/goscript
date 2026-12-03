import {
  keccak_256,
  keccak_512,
  sha3_224,
  sha3_256,
  sha3_384,
  sha3_512,
  shake128,
  shake256,
} from '@noble/hashes/sha3.js'
import { cshake128, cshake256 } from '@noble/hashes/sha3-addons.js'

import * as $ from '@goscript/builtin/index.js'

type DigestState = ReturnType<typeof sha3_256.create>
type ShakeState = ReturnType<typeof shake128.create>

type DigestAlgorithm =
  | 'sha3-224'
  | 'sha3-256'
  | 'sha3-384'
  | 'sha3-512'
  | 'keccak-256'
  | 'keccak-512'

type ShakeAlgorithm = 'shake128' | 'shake256' | 'cshake128' | 'cshake256'

class Sha3Error {
  constructor(private readonly message: string) {}

  Error(): string {
    return this.message
  }
}

function createDigestState(algorithm: DigestAlgorithm): DigestState {
  switch (algorithm) {
    case 'sha3-224':
      return sha3_224.create()
    case 'sha3-256':
      return sha3_256.create()
    case 'sha3-384':
      return sha3_384.create()
    case 'sha3-512':
      return sha3_512.create()
    case 'keccak-256':
      return keccak_256.create()
    case 'keccak-512':
      return keccak_512.create()
  }
}

function digestSize(algorithm: DigestAlgorithm): number {
  switch (algorithm) {
    case 'sha3-224':
      return 28
    case 'sha3-256':
    case 'keccak-256':
      return 32
    case 'sha3-384':
      return 48
    case 'sha3-512':
    case 'keccak-512':
      return 64
  }
}

function digestBlockSize(algorithm: DigestAlgorithm): number {
  switch (algorithm) {
    case 'sha3-224':
      return 144
    case 'sha3-256':
    case 'keccak-256':
      return 136
    case 'sha3-384':
      return 104
    case 'sha3-512':
    case 'keccak-512':
      return 72
  }
}

function createShakeState(
  algorithm: ShakeAlgorithm,
  n?: Uint8Array,
  s?: Uint8Array,
): ShakeState {
  switch (algorithm) {
    case 'shake128':
      return shake128.create()
    case 'shake256':
      return shake256.create()
    case 'cshake128':
      return cshake128.create({ NISTfn: n, personalization: s })
    case 'cshake256':
      return cshake256.create({ NISTfn: n, personalization: s })
  }
}

function appendBytes(prefix: $.Bytes, suffix: Uint8Array): $.Bytes {
  return $.appendSlice(prefix as any, suffix, $.byteSliceHint) as $.Bytes
}

// Digest implements crypto/internal/fips140/sha3.Digest using synchronous
// Keccak sponge state from @noble/hashes. The zero value is SHA3-256.
export class Digest {
  private readonly algorithm: DigestAlgorithm
  private hash: DigestState

  constructor(algorithm: DigestAlgorithm = 'sha3-256', state?: DigestState) {
    this.algorithm = algorithm
    this.hash = state ?? createDigestState(algorithm)
  }

  Write(p: $.Bytes): [number, $.GoError] {
    const bytes = $.bytesToUint8Array(p)
    this.hash.update(bytes)
    return [bytes.length, null]
  }

  Sum(b: $.Bytes): $.Bytes {
    return appendBytes(b, this.hash.clone().digest())
  }

  Reset(): void {
    this.hash = createDigestState(this.algorithm)
  }

  Size(): number {
    return digestSize(this.algorithm)
  }

  BlockSize(): number {
    return digestBlockSize(this.algorithm)
  }

  Clone(): Digest {
    return new Digest(this.algorithm, this.hash.clone())
  }

  // clone implements GoScript struct value-copy semantics.
  clone(): Digest {
    return this.Clone()
  }

  MarshalBinary(): [$.Bytes, $.GoError] {
    return [
      null,
      new Sha3Error('sha3: MarshalBinary not supported in GoScript'),
    ]
  }

  AppendBinary(b: $.Bytes): [$.Bytes, $.GoError] {
    return [b, new Sha3Error('sha3: AppendBinary not supported in GoScript')]
  }

  UnmarshalBinary(_b: $.Bytes): $.GoError {
    return new Sha3Error('sha3: UnmarshalBinary not supported in GoScript')
  }
}

// SHAKE implements crypto/internal/fips140/sha3.SHAKE using synchronous
// Keccak XOF state from @noble/hashes. The zero value is SHAKE256.
export class SHAKE {
  private readonly algorithm: ShakeAlgorithm
  private readonly nBytes?: Uint8Array
  private readonly sBytes?: Uint8Array
  private hash: ShakeState
  private squeezing: boolean

  constructor(
    algorithm: ShakeAlgorithm = 'shake256',
    nBytes?: Uint8Array,
    sBytes?: Uint8Array,
    state?: ShakeState,
    squeezing = false,
  ) {
    this.algorithm = algorithm
    this.nBytes = nBytes
    this.sBytes = sBytes
    this.hash = state ?? createShakeState(algorithm, nBytes, sBytes)
    this.squeezing = squeezing
  }

  Write(p: $.Bytes): [number, $.GoError] {
    if (this.squeezing) {
      $.panic('sha3: Write after Read')
    }
    const bytes = $.bytesToUint8Array(p)
    this.hash.update(bytes)
    return [bytes.length, null]
  }

  Read(out: $.Bytes): [number, $.GoError] {
    this.squeezing = true
    const length = $.len(out)
    if (length === 0) {
      return [0, null]
    }
    if (out instanceof Uint8Array) {
      this.hash.xofInto(out)
      return [length, null]
    }
    const tmp = new Uint8Array(length)
    this.hash.xofInto(tmp)
    $.copy(out, tmp)
    return [length, null]
  }

  Sum(b: $.Bytes): $.Bytes {
    if (this.squeezing) {
      $.panic('sha3: Sum after Read')
    }
    const out = this.hash.clone().xof(this.Size())
    return appendBytes(b, out)
  }

  Reset(): void {
    this.hash = createShakeState(this.algorithm, this.nBytes, this.sBytes)
    this.squeezing = false
  }

  Size(): number {
    return this.algorithm === 'shake128' || this.algorithm === 'cshake128' ?
        32
      : 64
  }

  BlockSize(): number {
    return this.algorithm === 'shake128' || this.algorithm === 'cshake128' ?
        168
      : 136
  }

  Clone(): SHAKE {
    return new SHAKE(
      this.algorithm,
      this.nBytes,
      this.sBytes,
      this.hash.clone(),
      this.squeezing,
    )
  }

  // clone implements GoScript struct value-copy semantics.
  clone(): SHAKE {
    return this.Clone()
  }

  MarshalBinary(): [$.Bytes, $.GoError] {
    return [
      null,
      new Sha3Error('sha3: MarshalBinary not supported in GoScript'),
    ]
  }

  AppendBinary(b: $.Bytes): [$.Bytes, $.GoError] {
    return [b, new Sha3Error('sha3: AppendBinary not supported in GoScript')]
  }

  UnmarshalBinary(_b: $.Bytes): $.GoError {
    return new Sha3Error('sha3: UnmarshalBinary not supported in GoScript')
  }
}

export function New224(): Digest {
  return new Digest('sha3-224')
}

export function New256(): Digest {
  return new Digest('sha3-256')
}

export function New384(): Digest {
  return new Digest('sha3-384')
}

export function New512(): Digest {
  return new Digest('sha3-512')
}

export function NewLegacyKeccak256(): Digest {
  return new Digest('keccak-256')
}

export function NewLegacyKeccak512(): Digest {
  return new Digest('keccak-512')
}

export function NewShake128(): SHAKE {
  return new SHAKE('shake128')
}

export function NewShake256(): SHAKE {
  return new SHAKE('shake256')
}

export function NewCShake128(n: $.Bytes, s: $.Bytes): SHAKE {
  const nBytes = $.bytesToUint8Array(n)
  const sBytes = $.bytesToUint8Array(s)
  if (nBytes.length === 0 && sBytes.length === 0) {
    return new SHAKE('shake128')
  }
  return new SHAKE('cshake128', nBytes.slice(), sBytes.slice())
}

export function NewCShake256(n: $.Bytes, s: $.Bytes): SHAKE {
  const nBytes = $.bytesToUint8Array(n)
  const sBytes = $.bytesToUint8Array(s)
  if (nBytes.length === 0 && sBytes.length === 0) {
    return new SHAKE('shake256')
  }
  return new SHAKE('cshake256', nBytes.slice(), sBytes.slice())
}
