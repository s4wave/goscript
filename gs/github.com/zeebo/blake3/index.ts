// BLAKE3 over @noble/hashes. The Go source hashes through unsafe word views
// that a compiled program runs about thirty times slower.

import { _BLAKE3 } from '@noble/hashes/blake3.js'

import * as $ from '@goscript/builtin/index.js'
import * as io from '@goscript/io/index.js'

const digestSize = 32
const blockSize = 64
// skipSize bounds the output a Seek generates at once.
const skipSize = 1 << 16

// Hasher is a hash.Hash for BLAKE3.
export class Hasher {
  // initial has absorbed no input; it holds the mode and key Reset returns to.
  private initial: _BLAKE3
  private hash: _BLAKE3

  constructor(init?: { initial?: _BLAKE3; hash?: _BLAKE3 }) {
    this.initial = init?.initial ?? new _BLAKE3()
    this.hash = init?.hash ?? this.initial.clone()
  }

  // clone copies the struct value, as a Go assignment does.
  public clone(): Hasher {
    return new Hasher({ initial: this.initial, hash: this.hash.clone() })
  }

  public Write(p: $.Bytes): [number, $.GoError] {
    const bytes = $.bytesToUint8Array(p)
    this.hash.update(bytes)
    return [bytes.length, null]
  }

  public WriteString(p: string): [number, $.GoError] {
    return this.Write($.stringToBytes(p))
  }

  public Reset(): void {
    this.hash = this.initial.clone()
  }

  public Clone(): Hasher {
    return this.clone()
  }

  public Size(): number {
    return digestSize
  }

  public BlockSize(): number {
    return blockSize
  }

  public Sum(b: $.Bytes): $.Bytes {
    const sum = this.hash.clone().xof(digestSize)
    return $.appendSlice(b as any, sum, $.byteSliceHint) as $.Bytes
  }

  // Digest snapshots the state; later writes do not change its output.
  public Digest(): Digest {
    return new Digest({ state: this.hash.clone() })
  }

  static __typeInfo = $.registerStructType(
    'blake3.Hasher',
    new Hasher(),
    [
      'Write',
      'WriteString',
      'Reset',
      'Clone',
      'Size',
      'BlockSize',
      'Sum',
      'Digest',
    ].map((name) => ({ name, args: [], returns: [] })),
    Hasher,
    [],
  )
}

// Digest reads and seeks through the output of a Hasher.
export class Digest {
  // state is the finished input, from which output is generated again.
  private state: _BLAKE3
  private output: _BLAKE3
  // position is the offset output reads next.
  private position: bigint

  constructor(init?: { state?: _BLAKE3; output?: _BLAKE3; position?: bigint }) {
    this.state = init?.state ?? new _BLAKE3()
    this.output = init?.output ?? this.state.clone()
    this.position = init?.position ?? 0n
  }

  // clone copies the struct value, as a Go assignment does.
  public clone(): Digest {
    return new Digest({
      state: this.state,
      output: this.output.clone(),
      position: this.position,
    })
  }

  // Read fills p and never fails.
  public Read(p: $.Bytes): [number, $.GoError] {
    const length = $.len(p)
    if (length !== 0) {
      $.copy(p as any, this.output.xof(length) as any)
      this.position += BigInt(length)
    }
    return [length, null]
  }

  // Seek moves to an offset from the start or the current position. noble does
  // not expose its output counter, so a seek generates and drops the output it
  // passes over, from the start when it moves backward.
  public Seek(offset: bigint, whence: number): [bigint, $.GoError] {
    // Resolve the offset with the errors the Go package returns.
    let target = BigInt(offset)
    switch (whence) {
      case io.SeekStart:
        break
      case io.SeekCurrent:
        target += this.position
        break
      case io.SeekEnd:
        return [0n, $.newError('seek from end not supported')]
      default:
        return [0n, $.newError(`invalid whence: ${whence}`)]
    }
    if (target < 0n) {
      return [0n, $.newError('seek before start')]
    }

    // Start again for an earlier offset, then drop output up to the target.
    if (target < this.position) {
      this.output = this.state.clone()
      this.position = 0n
    }
    while (this.position < target) {
      const left = target - this.position
      const size = left < skipSize ? Number(left) : skipSize
      this.output.xof(size)
      this.position += BigInt(size)
    }
    return [target, null]
  }

  static __typeInfo = $.registerStructType(
    'blake3.Digest',
    new Digest(),
    ['Read', 'Seek'].map((name) => ({ name, args: [], returns: [] })),
    Digest,
    [],
  )
}

// New returns a Hasher for the plain hash.
export function New(): Hasher {
  return new Hasher()
}

// NewKeyed returns a Hasher that uses a 32 byte key.
export function NewKeyed(key: $.Bytes): [Hasher | null, $.GoError] {
  const bytes = $.bytesToUint8Array(key)
  if (bytes.length !== 32) {
    return [null, $.newError('invalid key size')]
  }
  return [new Hasher({ initial: new _BLAKE3({ key: bytes }) }), null]
}

// NewDeriveKey returns a Hasher that derives keys for a context string.
export function NewDeriveKey(context: string): Hasher {
  return new Hasher({
    initial: new _BLAKE3({ context: $.stringToBytes(context) }),
  })
}

// DeriveKey fills out with a key derived from material in a context.
export function DeriveKey(
  context: string,
  material: $.Bytes,
  out: $.Bytes,
): void {
  const h = NewDeriveKey(context)
  h.Write(material)
  h.Digest().Read(out)
}

// Sum256 returns the first 256 bits of the digest of data.
export function Sum256(data: $.Bytes): Uint8Array {
  return sum(data, 32)
}

// Sum512 returns the first 512 bits of the digest of data.
export function Sum512(data: $.Bytes): Uint8Array {
  return sum(data, 64)
}

function sum(data: $.Bytes, size: number): Uint8Array {
  return new _BLAKE3().update($.bytesToUint8Array(data)).xof(size)
}
