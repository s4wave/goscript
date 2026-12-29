import * as $ from '@goscript/builtin/index.js'
import { ed25519 } from '@noble/curves/ed25519.js'
import { sha512 } from '@noble/hashes/sha2.js'

// This file signs with the two variants of Ed25519 that WebCrypto does not
// have. Ed25519ctx adds a context to the message, and Ed25519ph signs the
// SHA-512 hash of a message, with or without a context.

const { Point } = ed25519
const order = Point.Fn.ORDER
const encoder = new TextEncoder()

// checkVariant returns what the hash input starts with, or the error for a
// message or a context of the wrong length.
function checkVariant(
  message: Uint8Array,
  context: string,
  hashed: boolean,
): [Uint8Array, $.GoError] {
  const none = new Uint8Array(0)
  const name = hashed ? 'Ed25519ph' : 'Ed25519ctx'
  if (hashed && message.length !== sha512.outputLen) {
    return [
      none,
      $.newError(`ed25519: bad ${name} message hash length: ${message.length}`),
    ]
  }
  const bytes = $.stringToBytes(context)
  if (bytes.length > 255) {
    return [
      none,
      $.newError(`ed25519: bad ${name} context length: ${bytes.length}`),
    ]
  }
  const start = encoder.encode('SigEd25519 no Ed25519 collisions')
  const out = new Uint8Array(start.length + 2 + bytes.length)
  out.set(start)
  out[start.length] = hashed ? 1 : 0
  out[start.length + 1] = bytes.length
  out.set(bytes, start.length + 2)
  return [out, null]
}

// hashScalar returns the SHA-512 hash of parts as a scalar.
function hashScalar(...parts: Uint8Array[]): bigint {
  const hash = sha512.create()
  for (const part of parts) {
    hash.update(part)
  }
  return littleEndian(hash.digest()) % order
}

function littleEndian(bytes: Uint8Array): bigint {
  let out = 0n
  for (let i = bytes.length - 1; i >= 0; i--) {
    out = (out << 8n) | BigInt(bytes[i])
  }
  return out
}

// isPoint reports whether key is the encoding of a point, as Go checks it.
export function isPoint(key: Uint8Array): boolean {
  try {
    Point.fromBytes(key, true)
    return true
  } catch {
    return false
  }
}

// signVariant signs message, which is a hash if hashed is set.
export function signVariant(
  privateKey: Uint8Array,
  message: Uint8Array,
  context: string,
  hashed: boolean,
): [$.Bytes, $.GoError] {
  const [domain, err] = checkVariant(message, context, hashed)
  if (err !== null) {
    return [null, err]
  }
  const seed = privateKey.slice(0, 32)
  const publicKey = privateKey.slice(32, 64)
  const { prefix, scalar } = ed25519.utils.getExtendedPublicKey(seed)

  const r = hashScalar(domain, prefix, message)
  const commitment = Point.BASE.multiply(r).toBytes()
  const k = hashScalar(domain, commitment, publicKey, message)

  const out = new Uint8Array(64)
  out.set(commitment)
  let s = (r + k * scalar) % order
  for (let i = 32; i < 64; i++) {
    out[i] = Number(s & 0xffn)
    s >>= 8n
  }
  return [out, null]
}

// verifyVariant returns the error for a signature that is not valid.
export function verifyVariant(
  publicKey: Uint8Array,
  message: Uint8Array,
  sig: Uint8Array,
  context: string,
  hashed: boolean,
): $.GoError {
  if (!isPoint(publicKey)) {
    return $.newError('ed25519: bad public key')
  }
  const [domain, err] = checkVariant(message, context, hashed)
  if (err !== null) {
    return err
  }
  if (sig.length !== 64) {
    return $.newError(`ed25519: bad signature length: ${sig.length}`)
  }

  // The scalar has to be reduced, and the commitment that the signature leads
  // to has to be the one it holds, byte for byte.
  const commitment = new Uint8Array(sig.subarray(0, 32))
  const s = littleEndian(sig.subarray(32))
  if (s < order) {
    const k = hashScalar(domain, commitment, publicKey, message)
    const point = Point.BASE.multiplyUnsafe(s).subtract(
      Point.fromBytes(publicKey, true).multiplyUnsafe(k),
    )
    if (point.toBytes().every((x, i) => x === commitment[i])) {
      return null
    }
  }
  return $.newError('ed25519: invalid signature')
}
