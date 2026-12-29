import * as $ from '@goscript/builtin/index.js'
import * as io from '@goscript/io/index.js'
import {
  p256 as nobleP256,
  p384 as nobleP384,
  p521 as nobleP521,
} from '@noble/curves/nist.js'

import { fillSecureBytes } from '@goscript/crypto/internal/sysrand/secure.js'

export type Curve = x25519Curve | nistCurve
export type KeyExchanger = PrivateKey

const x25519PublicKeySize = 32
const x25519PrivateKeySize = 32
const x25519SharedSecretSize = 32
const p = (1n << 255n) - 19n
const a24 = 121665n

export class PublicKey {
  public curve: Curve
  public publicKey: $.Bytes

  constructor(init?: Partial<{ curve: Curve; publicKey: $.Bytes }>) {
    this.curve = init?.curve ?? x25519
    this.publicKey = copyBytes(init?.publicKey ?? null)
  }

  public Bytes(): $.Bytes {
    return copyBytes(this.publicKey)
  }

  public Curve(): Curve {
    return this.curve
  }

  public Equal(x: PublicKey | $.VarRef<PublicKey> | null): boolean {
    const other = $.pointerValueOrNil(x)
    return (
      other instanceof PublicKey &&
      this.curve === other.curve &&
      bytesEqual(this.publicKey, other.publicKey)
    )
  }
}

export class PrivateKey {
  public curve: Curve
  public privateKey: $.Bytes
  public publicKey: PublicKey

  constructor(
    init?: Partial<{ curve: Curve; privateKey: $.Bytes; publicKey: PublicKey }>,
  ) {
    this.curve = init?.curve ?? x25519
    this.privateKey = copyBytes(init?.privateKey ?? null)
    this.publicKey = init?.publicKey ?? new PublicKey({ curve: this.curve })
  }

  public Bytes(): $.Bytes {
    return copyBytes(this.privateKey)
  }

  public Curve(): Curve {
    return this.curve
  }

  public ECDH(
    remote: PublicKey | $.VarRef<PublicKey> | null,
  ): [$.Bytes, $.GoError] {
    const remoteKey = $.pointerValueOrNil(remote)
    if (remoteKey == null || remoteKey.curve !== this.curve) {
      return [
        null,
        $.newError(
          'crypto/ecdh: private key and public key curves do not match',
        ),
      ]
    }
    return this.curve.ecdh(this, remoteKey)
  }

  public Equal(x: PrivateKey | $.VarRef<PrivateKey> | null): boolean {
    const other = $.pointerValueOrNil(x)
    return (
      other instanceof PrivateKey &&
      this.curve === other.curve &&
      bytesEqual(this.privateKey, other.privateKey)
    )
  }

  public Public(): PublicKey {
    return this.publicKey
  }

  public PublicKey(): PublicKey {
    return this.publicKey
  }
}

export class x25519Curve {
  public GenerateKey(
    r: io.Reader | null,
  ): io.Awaitable<[PrivateKey | null, $.GoError]> {
    const self = this
    return io.runIO(
      (function* (): Generator<
        io.Awaitable<io.IOResult>,
        [PrivateKey | null, $.GoError],
        io.IOResult
      > {
        const key = new Uint8Array(x25519PrivateKeySize)
        if (r == null) {
          globalThis.crypto.getRandomValues(key)
          return self.NewPrivateKey(key)
        }

        let offset = 0
        while (offset < key.length) {
          const [n, err] = yield r.Read(key.subarray(offset))
          offset += n
          if (offset >= key.length) {
            break
          }
          if (err != null) {
            return [
              null,
              err === io.EOF && offset > 0 ? io.ErrUnexpectedEOF : err,
            ]
          }
          if (n === 0) {
            return [null, io.ErrUnexpectedEOF]
          }
        }
        return self.NewPrivateKey(key)
      })(),
    )
  }

  public NewPrivateKey(key: $.Bytes): [PrivateKey | null, $.GoError] {
    if ($.len(key) !== x25519PrivateKeySize) {
      return [null, $.newError('crypto/ecdh: invalid private key size')]
    }
    const privateKey = copyBytes(key)
    const publicKey = scalarMult(privateKey, basepoint())
    return [
      new PrivateKey({
        curve: this,
        privateKey,
        publicKey: new PublicKey({ curve: this, publicKey }),
      }),
      null,
    ]
  }

  public NewPublicKey(key: $.Bytes): [PublicKey | null, $.GoError] {
    if ($.len(key) !== x25519PublicKeySize) {
      return [null, $.newError('crypto/ecdh: invalid public key')]
    }
    return [new PublicKey({ curve: this, publicKey: key }), null]
  }

  public String(): string {
    return 'X25519'
  }

  public ecdh(
    local: PrivateKey | null,
    remote: PublicKey | null,
  ): [$.Bytes, $.GoError] {
    const out = scalarMult(local?.privateKey ?? null, remote?.publicKey ?? null)
    if (isZero(out)) {
      return [
        null,
        $.newError(
          'crypto/ecdh: bad X25519 remote ECDH input: low order point',
        ),
      ]
    }
    return [out, null]
  }
}

export function X25519(): Curve {
  return x25519
}

export const x25519 = new x25519Curve()

// nistCurve is a NIST prime curve. Private keys are big endian scalars and
// public keys are uncompressed points, both of a fixed length.
export class nistCurve {
  constructor(
    private readonly name: string,
    private readonly curve: typeof nobleP256,
  ) {}

  // GenerateKey returns a random key. As in Go, it reads the host's secure
  // random source and ignores the given reader.
  public GenerateKey(_r: io.Reader | null): [PrivateKey | null, $.GoError] {
    const key = new Uint8Array(this.curve.lengths.secretKey!)
    for (;;) {
      // Draw a candidate scalar.
      const err = fillSecureBytes(key)
      if (err !== null) {
        return [null, $.newError(err)]
      }

      // The order of P-521 has 521 bits, so its first byte holds a single bit.
      if (this.curve === nobleP521) {
        key[0] &= 1
      }

      // Draw again for zero and for a scalar not below the order.
      if (this.curve.utils.isValidSecretKey(key)) {
        return this.NewPrivateKey(key)
      }
    }
  }

  // NewPrivateKey returns the key of a scalar between zero and the order of
  // the curve, both excluded.
  public NewPrivateKey(key: $.Bytes): [PrivateKey | null, $.GoError] {
    // The length is checked here, since noble also takes a shorter P-521 key.
    const privateKey = copyBytes(key)
    if (
      privateKey.length !== this.curve.lengths.secretKey ||
      !this.curve.utils.isValidSecretKey(privateKey)
    ) {
      return [null, $.newError('crypto/ecdh: invalid private key')]
    }

    // The public key is the uncompressed point of the scalar.
    const publicKey = this.curve.getPublicKey(privateKey, false)
    return [
      new PrivateKey({
        curve: this,
        privateKey,
        publicKey: new PublicKey({ curve: this, publicKey }),
      }),
      null,
    ]
  }

  // NewPublicKey returns the key of an uncompressed point on the curve. It
  // rejects compressed points and the point at infinity.
  public NewPublicKey(key: $.Bytes): [PublicKey | null, $.GoError] {
    const publicKey = copyBytes(key)
    if (
      publicKey[0] !== 4 ||
      !this.curve.utils.isValidPublicKey(publicKey, false)
    ) {
      return [null, $.newError('crypto/ecdh: invalid public key')]
    }
    return [new PublicKey({ curve: this, publicKey }), null]
  }

  public String(): string {
    return this.name
  }

  // ecdh returns the x coordinate of the shared point. Both keys were checked
  // when they were made, so the point is never the point at infinity.
  public ecdh(local: PrivateKey, remote: PublicKey): [$.Bytes, $.GoError] {
    const point = this.curve.getSharedSecret(
      copyBytes(local.privateKey),
      copyBytes(remote.publicKey),
      false,
    )
    return [point.slice(1, 1 + (point.length - 1) / 2), null]
  }
}

export function P256(): Curve {
  return p256
}

export function P384(): Curve {
  return p384
}

export function P521(): Curve {
  return p521
}

const p256 = new nistCurve('P-256', nobleP256)
const p384 = new nistCurve('P-384', nobleP384)
const p521 = new nistCurve('P-521', nobleP521)

function scalarMult(scalar: $.Bytes, point: $.Bytes): Uint8Array {
  const e = copyBytes(scalar)
  const uBytes = copyBytes(point)
  e[0] &= 248
  e[31] &= 127
  e[31] |= 64
  uBytes[31] &= 127

  const x1 = decodeLittleEndian(uBytes)
  let x2 = 1n
  let z2 = 0n
  let x3 = x1
  let z3 = 1n
  let swap = 0n

  for (let t = 254; t >= 0; t--) {
    const k = (BigInt(e[Math.floor(t / 8)]) >> BigInt(t & 7)) & 1n
    swap ^= k
    ;[x2, x3] = cswap(swap, x2, x3)
    ;[z2, z3] = cswap(swap, z2, z3)
    swap = k

    const a = mod(x2 + z2)
    const aa = mod(a * a)
    const b = mod(x2 - z2)
    const bb = mod(b * b)
    const eDiff = mod(aa - bb)
    const c = mod(x3 + z3)
    const d = mod(x3 - z3)
    const da = mod(d * a)
    const cb = mod(c * b)
    x3 = mod((da + cb) ** 2n)
    z3 = mod(x1 * mod((da - cb) ** 2n))
    x2 = mod(aa * bb)
    z2 = mod(eDiff * mod(aa + a24 * eDiff))
  }

  x2 = cswap(swap, x2, x3)[0]
  z2 = cswap(swap, z2, z3)[0]

  return encodeLittleEndian(mod(x2 * modInverse(z2)))
}

function cswap(swap: bigint, x: bigint, y: bigint): [bigint, bigint] {
  const mask = -swap
  const t = mask & (x ^ y)
  return [x ^ t, y ^ t]
}

function mod(value: bigint): bigint {
  const result = value % p
  return result >= 0n ? result : result + p
}

// modInverse returns the inverse of value, and 0 for 0. A point of low order
// ends in a division by 0, whose result has to be the 0 that ECDH refuses.
function modInverse(value: bigint): bigint {
  let lm = 1n
  let hm = 0n
  let low = mod(value)
  let high = p
  if (low === 0n) {
    return 0n
  }
  while (low > 1n) {
    const r = high / low
    ;[lm, hm] = [hm - lm * r, lm]
    ;[low, high] = [high - low * r, low]
  }
  return mod(lm)
}

function decodeLittleEndian(bytes: Uint8Array): bigint {
  let out = 0n
  for (let i = bytes.length - 1; i >= 0; i--) {
    out = (out << 8n) | BigInt(bytes[i])
  }
  return out
}

function encodeLittleEndian(value: bigint): Uint8Array {
  const out = new Uint8Array(x25519SharedSecretSize)
  let v = mod(value)
  for (let i = 0; i < out.length; i++) {
    out[i] = Number(v & 0xffn)
    v >>= 8n
  }
  return out
}

function basepoint(): Uint8Array {
  const out = new Uint8Array(x25519PublicKeySize)
  out[0] = 9
  return out
}

function copyBytes(bytes: $.Bytes | null): Uint8Array {
  return new Uint8Array($.bytesToUint8Array(bytes ?? null))
}

// bytesEqual reports whether a and b hold the same bytes. It compares every
// byte of two slices of one length, so its time does not show where they
// first differ.
function bytesEqual(a: $.Bytes, b: $.Bytes): boolean {
  const aa = $.bytesToUint8Array(a)
  const bb = $.bytesToUint8Array(b)
  if (aa.length !== bb.length) {
    return false
  }
  let diff = 0
  for (let i = 0; i < aa.length; i++) {
    diff |= aa[i] ^ bb[i]
  }
  return diff === 0
}

function isZero(bytes: Uint8Array): boolean {
  return bytes.every((b) => b === 0)
}
