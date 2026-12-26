import * as $ from '@goscript/builtin/index.js'
import {
  getHostRuntime,
  type NodeCryptoHash,
} from '@goscript/builtin/hostio.js'
import * as crypto from '@goscript/crypto/index.js'

export const Size = 20
export const BlockSize = 64

class Sha1Error {
  constructor(private readonly message: string) {}

  Error(): string {
    return this.message
  }
}

class Digest {
  private chunks: Uint8Array[] | null = null
  private dataLength = 0
  private hash: NodeCryptoHash | null
  private canCopyHash: boolean

  constructor() {
    this.hash = createNodeHash()
    this.canCopyHash = typeof this.hash?.copy === 'function'
  }

  Write(p: $.Bytes): [number, $.GoError] {
    const bytes = p instanceof Uint8Array ? p : $.bytesToUint8Array(p)
    this.hash?.update(bytes)
    if (!this.canCopyHash) {
      this.chunks ??= []
      this.chunks.push(new Uint8Array(bytes))
      this.dataLength += bytes.length
    }
    return [bytes.length, null]
  }

  async Sum(b: $.Bytes): Promise<$.Bytes> {
    const digest =
      this.canCopyHash ?
        new Uint8Array(this.hash!.copy!().digest())
      : await sum(this.snapshotBytes())
    return appendDigest(b, digest)
  }

  Reset(): void {
    this.chunks = null
    this.dataLength = 0
    this.hash = createNodeHash()
    this.canCopyHash = typeof this.hash?.copy === 'function'
  }

  Size(): number {
    return Size
  }

  BlockSize(): number {
    return BlockSize
  }

  private snapshotBytes(): Uint8Array {
    return this.chunks === null ? new Uint8Array(0) : concatChunks(this.chunks, this.dataLength)
  }
}

export function New(): any {
  return new Digest()
}

crypto.RegisterHash(crypto.SHA1, New)

export async function Sum(data: $.Bytes): Promise<Uint8Array> {
  return sum(data)
}

async function sum(data: $.Bytes): Promise<Uint8Array> {
  const bytes = data instanceof Uint8Array ? data : $.bytesToUint8Array(data)
  const hash = createNodeHash()
  if (hash != null) {
    return new Uint8Array(hash.update(bytes).digest())
  }

  const subtle = subtleCrypto()
  if (subtle == null) {
    throw new Error(
      new Sha1Error('crypto/sha1: WebCrypto digest is unavailable').Error(),
    )
  }

  const digest = await subtle.digest(
    'SHA-1',
    $.bytesToUint8Array(data) as BufferSource,
  )
  return new Uint8Array(digest)
}

function appendDigest(prefix: $.Bytes, digest: Uint8Array): $.Bytes {
  if (prefix == null) {
    return digest
  }
  return $.appendSlice(prefix as any, digest, $.byteSliceHint) as $.Bytes
}

function createNodeHash(): NodeCryptoHash | null {
  const nodeCrypto = getHostRuntime().nodeCrypto
  if (!nodeCrypto?.createHash) {
    return null
  }
  try {
    return nodeCrypto.createHash('sha1')
  } catch {
    return null
  }
}

function concatChunks(chunks: Uint8Array[], length: number): Uint8Array {
  const out = new Uint8Array(length)
  let offset = 0
  for (const chunk of chunks) {
    out.set(chunk, offset)
    offset += chunk.length
  }
  return out
}

function subtleCrypto(): SubtleCrypto | null {
  const crypto = globalThis.crypto
  if (crypto?.subtle && typeof crypto.subtle.digest === 'function') {
    return crypto.subtle
  }
  return null
}
