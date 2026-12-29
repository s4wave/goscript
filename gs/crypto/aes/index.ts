import * as $ from '@goscript/builtin/index.js'
import type * as cipher from '@goscript/crypto/cipher/index.js'
import { unsafe } from '@noble/ciphers/aes.js'

export const BlockSize = 16

// KeySizeError is the error for a key of any other length than 16, 24 or 32.
export type KeySizeError = number

const keySizeErrorType: $.TypeInfo = {
  kind: $.TypeKind.Basic,
  name: 'int',
  typeName: 'aes.KeySizeError',
}

export class AESBlock implements cipher.Block {
  private keyPromise: Promise<CryptoKey> | null = null

  private readonly key: Uint8Array

  // The round keys of the two directions, each made at its first use.
  private encryptKey: Uint32Array | null = null
  private decryptKey: Uint32Array | null = null
  private readonly block = new Uint8Array(BlockSize)

  constructor(key: Uint8Array) {
    // Buffer.slice() is a view. Own the key even for direct AESBlock callers.
    this.key = new Uint8Array(key)
  }

  BlockSize(): number {
    return BlockSize
  }

  Encrypt(dst: $.Bytes, src: $.Bytes): void {
    checkBlocks(dst, src)
    this.encryptKey ??= unsafe.expandKeyLE(this.key)
    this.crypt(dst, src, unsafe.encryptBlock, this.encryptKey)
  }

  Decrypt(dst: $.Bytes, src: $.Bytes): void {
    checkBlocks(dst, src)
    this.decryptKey ??= unsafe.expandKeyDecLE(this.key)
    this.crypt(dst, src, unsafe.decryptBlock, this.decryptKey)
  }

  // crypt sets dst to the block of src that one of the ciphers has changed.
  private crypt(
    dst: $.Bytes,
    src: $.Bytes,
    cipher: typeof unsafe.encryptBlock,
    key: Uint32Array,
  ): void {
    const { block } = this
    if (src instanceof Uint8Array && src.length === BlockSize) {
      block.set(src)
    } else {
      $.copy(block, $.goSlice(src, 0, BlockSize))
    }
    cipher(key, block)
    if (dst instanceof Uint8Array) {
      dst.set(block)
    } else {
      $.copy(dst, block)
    }
  }

  async webCryptoKey(): Promise<CryptoKey> {
    this.keyPromise ??= subtleCrypto().importKey(
      'raw',
      this.key as BufferSource,
      'AES-GCM',
      false,
      ['encrypt', 'decrypt'],
    )
    return this.keyPromise
  }
}

export function KeySizeError_Error(k: KeySizeError): string {
  return `crypto/aes: invalid key size ${k}`
}

$.registerTextMethod('aes.KeySizeError', 'Error', KeySizeError_Error)

export function NewCipher(key: $.Bytes): [cipher.Block | null, $.GoError] {
  const k = $.len(key)
  if (k !== 16 && k !== 24 && k !== 32) {
    return [
      null,
      $.namedValueInterfaceValue<$.GoError>(
        k,
        'aes.KeySizeError',
        { Error: KeySizeError_Error },
        keySizeErrorType,
      ),
    ]
  }
  return [new AESBlock($.bytesToUint8Array(key)), null]
}

function checkBlocks(dst: $.Bytes, src: $.Bytes): void {
  if ($.len(src) < BlockSize) {
    $.panic('crypto/aes: input not full block')
  }
  if ($.len(dst) < BlockSize) {
    $.panic('crypto/aes: output not full block')
  }
  checkBlockOverlap(dst, src)
}

// Check only the block being read/written, not unused source/destination tails.
// Normalization must preserve storage identity; bytesToUint8Array may copy a
// number-backed Go slice and thereby hide an invalid overlap.
function checkBlockOverlap(dst: $.Bytes, src: $.Bytes): void {
  if (dst === src) {
    return
  }
  const [srcBacking, srcOffset] = blockByteRange($.goSlice(src, 0, BlockSize)!)
  const [dstBacking, dstOffset] = blockByteRange($.goSlice(dst, 0, BlockSize)!)
  if (
    srcBacking === dstBacking &&
    srcOffset !== dstOffset &&
    srcOffset < dstOffset + BlockSize &&
    dstOffset < srcOffset + BlockSize
  ) {
    $.panic('crypto/aes: invalid buffer overlap')
  }
}

function blockByteRange(bytes: NonNullable<$.Bytes>): [object, number] {
  if (bytes instanceof Uint8Array) {
    return [bytes.buffer, bytes.byteOffset]
  }
  if ($.isSliceProxy(bytes)) {
    const { backing, offset } = bytes.__meta__
    return [backing, offset]
  }
  return [bytes, 0]
}

function subtleCrypto(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle
  if (subtle == null) {
    throw new Error('crypto/aes: WebCrypto AES-GCM is unavailable')
  }
  return subtle
}
