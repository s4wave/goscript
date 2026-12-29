import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import { ghash } from '@noble/ciphers/_polyval.js'

import { anyOverlap, inexactOverlap, viewBytes, writeView } from './bytes.js'
import type { AEAD, Block } from './index.js'

const blockSize = 16
const standardNonceSize = 12

const errOpen = errors.New('cipher: message authentication failed')

// An aesBlock is a block of crypto/aes, whose key WebCrypto can use.
export type aesBlock = Block & {
  webCryptoKey(): Promise<CryptoKey>
}

export function isAESBlock(block: Block): block is aesBlock {
  return typeof (block as Partial<aesBlock>).webCryptoKey === 'function'
}

// checkOutput panics if n bytes appended to dst would be written over input, at
// another place than their own, or over additionalData.
function checkOutput(
  dst: $.Bytes,
  n: number,
  input: $.Bytes,
  additionalData: $.Bytes,
): void {
  const start = $.len(dst)
  if (n === 0 || $.cap(dst) < start + n) {
    return
  }
  const out = viewBytes($.goSlice(dst, start, start + n))
  if (inexactOverlap(out, n, viewBytes(input), $.len(input))) {
    $.panic('crypto/cipher: invalid buffer overlap of output and input')
  }
  if (anyOverlap(out, n, viewBytes(additionalData), $.len(additionalData))) {
    $.panic(
      'crypto/cipher: invalid buffer overlap of output and additional data',
    )
  }
}

// appendBytes appends bytes to dst, in its own array if they fit there.
function appendBytes(dst: $.Bytes, bytes: Uint8Array): $.Bytes {
  if (bytes.length === 0) {
    return dst
  }
  if (dst === null || $.cap(dst) === 0) {
    return bytes
  }
  return $.appendSlice(dst, bytes, $.byteSliceHint)
}

// clearOutput zeroes the n bytes after dst that a failed Open could have
// written, as in Go.
function clearOutput(dst: $.Bytes, n: number): void {
  const start = $.len(dst)
  if (n > 0 && $.cap(dst) >= start + n) {
    const out = viewBytes($.goSlice(dst, start, start + n))
    writeView(out, 0, n, new Uint8Array(n))
  }
}

// gcm holds the checks that both kinds of GCM share.
abstract class gcm {
  constructor(
    protected readonly nonceSize: number,
    protected readonly tagSize: number,
  ) {}

  NonceSize(): number {
    return this.nonceSize
  }

  Overhead(): number {
    return this.tagSize
  }

  protected checkSeal(
    dst: $.Bytes,
    nonce: $.Bytes,
    plaintext: $.Bytes,
    additionalData: $.Bytes,
  ): void {
    if ($.len(nonce) !== this.nonceSize) {
      $.panic('crypto/cipher: incorrect nonce length given to GCM')
    }
    const n = $.len(plaintext) + this.tagSize
    checkOutput(dst, n, plaintext, additionalData)
  }

  // checkOpen returns the length of the message, or -1 if the ciphertext is too
  // short to hold one.
  protected checkOpen(
    dst: $.Bytes,
    nonce: $.Bytes,
    ciphertext: $.Bytes,
    additionalData: $.Bytes,
  ): number {
    if ($.len(nonce) !== this.nonceSize) {
      $.panic('crypto/cipher: incorrect nonce length given to GCM')
    }
    const n = $.len(ciphertext) - this.tagSize
    if (n < 0) {
      return -1
    }
    checkOutput(dst, n, ciphertext, additionalData)
    return n
  }
}

// webCryptoGCM is GCM with AES, which the host does.
export class webCryptoGCM extends gcm implements AEAD {
  constructor(
    private readonly block: aesBlock,
    nonceSize: number,
    tagSize: number,
  ) {
    super(nonceSize, tagSize)
  }

  async Seal(
    dst: $.Bytes,
    nonce: $.Bytes,
    plaintext: $.Bytes,
    additionalData: $.Bytes,
  ): Promise<$.Bytes> {
    this.checkSeal(dst, nonce, plaintext, additionalData)
    const encrypted = await globalThis.crypto.subtle.encrypt(
      this.algorithm(nonce, additionalData),
      await this.block.webCryptoKey(),
      $.bytesToUint8Array(plaintext) as BufferSource,
    )
    return appendBytes(dst, new Uint8Array(encrypted))
  }

  async Open(
    dst: $.Bytes,
    nonce: $.Bytes,
    ciphertext: $.Bytes,
    additionalData: $.Bytes,
  ): Promise<[$.Bytes, $.GoError]> {
    const n = this.checkOpen(dst, nonce, ciphertext, additionalData)
    if (n < 0) {
      return [null, errOpen]
    }
    try {
      const decrypted = await globalThis.crypto.subtle.decrypt(
        this.algorithm(nonce, additionalData),
        await this.block.webCryptoKey(),
        $.bytesToUint8Array(ciphertext) as BufferSource,
      )
      return [appendBytes(dst, new Uint8Array(decrypted)), null]
    } catch {
      clearOutput(dst, n)
      return [null, errOpen]
    }
  }

  private algorithm(nonce: $.Bytes, additionalData: $.Bytes): AesGcmParams {
    const params: AesGcmParams = {
      name: 'AES-GCM',
      iv: $.bytesToUint8Array(nonce) as BufferSource,
      tagLength: this.tagSize * 8,
    }
    if ($.len(additionalData) !== 0) {
      params.additionalData = $.bytesToUint8Array(
        additionalData,
      ) as BufferSource
    }
    return params
  }
}

// randomNonceGCM puts a random nonce before each ciphertext.
export class randomNonceGCM implements AEAD {
  private readonly gcm: webCryptoGCM

  constructor(block: aesBlock) {
    this.gcm = new webCryptoGCM(block, standardNonceSize, blockSize)
  }

  NonceSize(): number {
    return 0
  }

  Overhead(): number {
    return standardNonceSize + blockSize
  }

  async Seal(
    dst: $.Bytes,
    nonce: $.Bytes,
    plaintext: $.Bytes,
    additionalData: $.Bytes,
  ): Promise<$.Bytes> {
    if ($.len(nonce) !== 0) {
      $.panic('crypto/cipher: non-empty nonce passed to GCMWithRandomNonce')
    }
    const n = $.len(plaintext) + this.Overhead()
    checkOutput(dst, n, plaintext, additionalData)

    const random = globalThis.crypto.getRandomValues(
      new Uint8Array(standardNonceSize),
    )
    const sealed = $.bytesToUint8Array(
      await this.gcm.Seal(null, random, plaintext, additionalData),
    )
    const out = new Uint8Array(n)
    out.set(random)
    out.set(sealed, standardNonceSize)
    return appendBytes(dst, out)
  }

  async Open(
    dst: $.Bytes,
    nonce: $.Bytes,
    ciphertext: $.Bytes,
    additionalData: $.Bytes,
  ): Promise<[$.Bytes, $.GoError]> {
    if ($.len(nonce) !== 0) {
      $.panic('crypto/cipher: non-empty nonce passed to GCMWithRandomNonce')
    }
    const n = $.len(ciphertext) - this.Overhead()
    if (n < 0) {
      return [null, errOpen]
    }
    checkOutput(dst, n, ciphertext, additionalData)

    const bytes = $.bytesToUint8Array(ciphertext)
    const [plain, err] = await this.gcm.Open(
      null,
      bytes.subarray(0, standardNonceSize),
      bytes.subarray(standardNonceSize),
      additionalData,
    )
    if (err !== null) {
      clearOutput(dst, n)
      return [null, err]
    }
    return [appendBytes(dst, $.bytesToUint8Array(plain)), null]
  }
}

// blockGCM is GCM with any other 128 bit block cipher.
export class blockGCM extends gcm implements AEAD {
  constructor(
    private readonly block: Block,
    nonceSize: number,
    tagSize: number,
  ) {
    super(nonceSize, tagSize)
  }

  Seal(
    dst: $.Bytes,
    nonce: $.Bytes,
    plaintext: $.Bytes,
    additionalData: $.Bytes,
  ): $.Bytes {
    this.checkSeal(dst, nonce, plaintext, additionalData)
    const message = $.bytesToUint8Array(plaintext)
    const key = this.hashKey()
    const counter = this.firstCounter(key, nonce)
    const mask = this.crypt(new Uint8Array(blockSize), counter)

    const out = new Uint8Array(message.length + this.tagSize)
    const encrypted = this.crypt(message, counter)
    out.set(encrypted)
    const tag = this.tag(key, mask, encrypted, additionalData)
    out.set(tag.subarray(0, this.tagSize), message.length)
    return appendBytes(dst, out)
  }

  Open(
    dst: $.Bytes,
    nonce: $.Bytes,
    ciphertext: $.Bytes,
    additionalData: $.Bytes,
  ): [$.Bytes, $.GoError] {
    const n = this.checkOpen(dst, nonce, ciphertext, additionalData)
    if (n < 0) {
      return [null, errOpen]
    }
    const bytes = $.bytesToUint8Array(ciphertext)
    const encrypted = bytes.subarray(0, n)
    const key = this.hashKey()
    const counter = this.firstCounter(key, nonce)
    const mask = this.crypt(new Uint8Array(blockSize), counter)

    // Every byte of the tag is compared, whatever the first difference.
    const tag = this.tag(key, mask, encrypted, additionalData)
    let difference = 0
    for (let i = 0; i < this.tagSize; i++) {
      difference |= tag[i] ^ bytes[n + i]
    }
    if (difference !== 0) {
      clearOutput(dst, n)
      return [null, errOpen]
    }
    return [appendBytes(dst, this.crypt(encrypted, counter)), null]
  }

  private hashKey(): Uint8Array {
    const key = new Uint8Array(blockSize)
    this.block.Encrypt(key, new Uint8Array(blockSize))
    return key
  }

  // firstCounter returns the counter that the nonce stands for.
  private firstCounter(key: Uint8Array, nonce: $.Bytes): Uint8Array {
    const bytes = $.bytesToUint8Array(nonce)
    if (bytes.length !== standardNonceSize) {
      return hash(key, new Uint8Array(0), bytes, true)
    }
    const counter = new Uint8Array(blockSize)
    counter.set(bytes)
    counter[blockSize - 1] = 1
    return counter
  }

  // crypt combines src with the encrypted values of counter, whose last 32 bits
  // it increments for each block.
  private crypt(src: Uint8Array, counter: Uint8Array): Uint8Array {
    const out = new Uint8Array(src.length)
    const mask = new Uint8Array(blockSize)
    for (let start = 0; start < src.length; start += blockSize) {
      this.block.Encrypt(mask, counter)
      for (let i = blockSize - 1; i >= blockSize - 4; i--) {
        counter[i] = (counter[i] + 1) & 0xff
        if (counter[i] !== 0) {
          break
        }
      }
      const end = Math.min(start + blockSize, src.length)
      for (let i = start; i < end; i++) {
        out[i] = src[i] ^ mask[i - start]
      }
    }
    return out
  }

  private tag(
    key: Uint8Array,
    mask: Uint8Array,
    encrypted: Uint8Array,
    additionalData: $.Bytes,
  ): Uint8Array {
    const data = $.bytesToUint8Array(additionalData)
    const sum = hash(key, data, encrypted, false)
    return sum.map((x, i) => x ^ mask[i])
  }
}

// hash returns the GHASH of two inputs, each filled up to full blocks, and
// their lengths. For a nonce the length of the first is left out.
function hash(
  key: Uint8Array,
  first: Uint8Array,
  second: Uint8Array,
  nonce: boolean,
): Uint8Array {
  const full = (n: number) => Math.ceil(n / blockSize) * blockSize
  const lengths = full(first.length) + full(second.length)
  const input = new Uint8Array(lengths + blockSize)
  input.set(first)
  input.set(second, full(first.length))
  const view = new DataView(input.buffer)
  if (!nonce) {
    view.setBigUint64(lengths, BigInt(first.length) * 8n)
  }
  view.setBigUint64(lengths + 8, BigInt(second.length) * 8n)
  return ghash(input, key)
}
