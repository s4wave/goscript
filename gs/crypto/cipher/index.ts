import * as $ from '@goscript/builtin/index.js'
import * as io from '@goscript/io/index.js'

import { blockGCM, isAESBlock, randomNonceGCM, webCryptoGCM } from './gcm.js'
import {
  cbcDecrypter,
  cbcEncrypter,
  cfbStream,
  ctrStream,
  ofbStream,
} from './modes.js'

export type Block = {
  BlockSize(): number
  Decrypt(dst: $.Bytes, src: $.Bytes): void
  Encrypt(dst: $.Bytes, src: $.Bytes): void
}

$.registerInterfaceType('cipher.Block', null, [
  {
    name: 'BlockSize',
    args: [],
    returns: [{ name: '_r0', type: { kind: $.TypeKind.Basic, name: 'int' } }],
  },
  {
    name: 'Decrypt',
    args: [
      {
        name: 'dst',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'src',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
    ],
    returns: [],
  },
  {
    name: 'Encrypt',
    args: [
      {
        name: 'dst',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'src',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
    ],
    returns: [],
  },
])

export type AEAD = {
  NonceSize(): number
  Open(
    dst: $.Bytes,
    nonce: $.Bytes,
    ciphertext: $.Bytes,
    additionalData: $.Bytes,
  ): [$.Bytes, $.GoError] | Promise<[$.Bytes, $.GoError]>
  Overhead(): number
  Seal(
    dst: $.Bytes,
    nonce: $.Bytes,
    plaintext: $.Bytes,
    additionalData: $.Bytes,
  ): $.Bytes | Promise<$.Bytes>
}

$.registerInterfaceType('cipher.AEAD', null, [
  {
    name: 'NonceSize',
    args: [],
    returns: [{ name: '_r0', type: { kind: $.TypeKind.Basic, name: 'int' } }],
  },
  {
    name: 'Open',
    args: [
      {
        name: 'dst',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'nonce',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'ciphertext',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'additionalData',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
    ],
    returns: [
      {
        name: '_r0',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      { name: '_r1', type: 'error' },
    ],
  },
  {
    name: 'Overhead',
    args: [],
    returns: [{ name: '_r0', type: { kind: $.TypeKind.Basic, name: 'int' } }],
  },
  {
    name: 'Seal',
    args: [
      {
        name: 'dst',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'nonce',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'plaintext',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      {
        name: 'additionalData',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
    ],
    returns: [
      {
        name: '_r0',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
    ],
  },
])

export type Stream = {
  XORKeyStream(dst: $.Bytes, src: $.Bytes): void
}

export type BlockMode = {
  BlockSize(): number
  CryptBlocks(dst: $.Bytes, src: $.Bytes): void
}

// Register the interfaces for type assertions such as x.(cipher.Stream).
$.registerInterfaceType('cipher.Stream', null, [
  $.methodSignature('XORKeyStream', [
    ['dst', $.sliceType($.basicType('uint8'))],
    ['src', $.sliceType($.basicType('uint8'))],
  ]),
])
$.registerInterfaceType('cipher.BlockMode', null, [
  $.methodSignature('BlockSize', [], [$.basicType('int')]),
  $.methodSignature('CryptBlocks', [
    ['dst', $.sliceType($.basicType('uint8'))],
    ['src', $.sliceType($.basicType('uint8'))],
  ]),
])

// A block can have faster modes of its own, in methods that these functions
// call if it has them.
type modeBlock = {
  NewCBCEncrypter?(iv: $.Bytes): BlockMode
  NewCBCDecrypter?(iv: $.Bytes): BlockMode
  NewCTR?(iv: $.Bytes): Stream
  NewGCM?(nonceSize: number, tagSize: number): [AEAD | null, $.GoError]
}

export function NewGCM(block: Block | null): [AEAD | null, $.GoError] {
  return newGCM(block, 12, 16)
}

export function NewGCMWithNonceSize(
  block: Block | null,
  size: number,
): [AEAD | null, $.GoError] {
  return newGCM(block, size, 16)
}

export function NewGCMWithTagSize(
  block: Block | null,
  tagSize: number,
): [AEAD | null, $.GoError] {
  return newGCM(block, 12, tagSize)
}

export function NewGCMWithRandomNonce(
  block: Block | null,
): [AEAD | null, $.GoError] {
  if (block === null || !isAESBlock(block)) {
    return [
      null,
      $.newError('cipher: NewGCMWithRandomNonce requires aes.Block'),
    ]
  }
  return [new randomNonceGCM(block), null]
}

function newGCM(
  cipher: Block | null,
  nonceSize: number,
  tagSize: number,
): [AEAD | null, $.GoError] {
  if (tagSize < 12 || tagSize > 16) {
    return [null, $.newError('cipher: incorrect tag size given to GCM')]
  }
  if (nonceSize <= 0) {
    return [null, $.newError("cipher: the nonce can't have zero length")]
  }
  const block = $.pointerValue<Block & modeBlock>(cipher)
  if (typeof block.NewGCM === 'function') {
    return block.NewGCM(nonceSize, tagSize)
  }
  if (block.BlockSize() !== 16) {
    return [null, $.newError('cipher: NewGCM requires 128-bit block cipher')]
  }
  return [
    isAESBlock(block) ?
      new webCryptoGCM(block, nonceSize, tagSize)
    : new blockGCM(block, nonceSize, tagSize),
    null,
  ]
}

// checkIV returns block, once iv is known to be as long as its blocks.
function checkIV(
  block: Block | null,
  iv: $.Bytes,
  name: string,
): Block & modeBlock {
  const b = $.pointerValue<Block & modeBlock>(block)
  const blockSize = b.BlockSize()
  if (!Number.isSafeInteger(blockSize) || blockSize <= 0) {
    $.panic(name + ': invalid block size')
  }
  if ($.len(iv) !== blockSize) {
    $.panic(name + ': IV length must equal block size')
  }
  return b
}

export function NewCBCDecrypter(block: Block | null, iv: $.Bytes): BlockMode {
  const b = checkIV(block, iv, 'cipher.NewCBCDecrypter')
  return b.NewCBCDecrypter?.(iv) ?? new cbcDecrypter(b, iv)
}

export function NewCBCEncrypter(block: Block | null, iv: $.Bytes): BlockMode {
  const b = checkIV(block, iv, 'cipher.NewCBCEncrypter')
  return b.NewCBCEncrypter?.(iv) ?? new cbcEncrypter(b, iv)
}

export function NewCFBDecrypter(block: Block | null, iv: $.Bytes): Stream {
  return new cfbStream(checkIV(block, iv, 'cipher.newCFB'), iv, true)
}

export function NewCFBEncrypter(block: Block | null, iv: $.Bytes): Stream {
  return new cfbStream(checkIV(block, iv, 'cipher.newCFB'), iv, false)
}

export function NewCTR(block: Block | null, iv: $.Bytes): Stream {
  const b = $.pointerValue<Block & modeBlock>(block)
  if (typeof b.NewCTR === 'function') {
    return b.NewCTR(iv)
  }
  const aes = isAESBlock(b)
  if (aes && $.len(iv) !== b.BlockSize()) {
    $.panic('bad IV length')
  }
  return new ctrStream(checkIV(b, iv, 'cipher.NewCTR'), iv, aes)
}

export function NewOFB(block: Block | null, iv: $.Bytes): Stream {
  return new ofbStream(checkIV(block, iv, 'cipher.NewOFB'), iv)
}

type StreamIOResult = [number, $.GoError]
type StreamReaderSource = {
  Read(dst: $.Bytes): StreamIOResult | PromiseLike<StreamIOResult>
}
type StreamWriterSink = {
  Write(src: $.Bytes): StreamIOResult | PromiseLike<StreamIOResult>
  Close?(): $.GoError | PromiseLike<$.GoError>
}
type MappedIOResult<T> =
  T extends PromiseLike<StreamIOResult> ? Promise<StreamIOResult>
  : StreamIOResult

type StreamCloseResult<W> =
  W extends { Close(): infer Result } ? Result | null : io.Awaitable<$.GoError>

// A synchronous delegate must remain synchronous for io.MultiReader and other
// synchronous consumers. Promise-returning delegates are transformed only after
// settlement. The conditional type preserves that distinction for TS callers.
function mapStreamIOResult<
  T extends StreamIOResult | PromiseLike<StreamIOResult>,
>(
  result: T,
  transform: (result: StreamIOResult) => StreamIOResult,
): MappedIOResult<T> {
  return (
    $.isArrayOrGoSlice(result) ?
      transform(result)
    : Promise.resolve(result).then(transform)) as MappedIOResult<T>
}

export class StreamReader<R extends StreamReaderSource = io.Reader> {
  S: Stream | null
  R: R | null

  constructor(init?: Partial<{ S: Stream | null; R: R | null }>) {
    this.S = init?.S ?? null
    this.R = init?.R ?? null
  }

  Read(dst: $.Bytes): MappedIOResult<ReturnType<R['Read']>> {
    const reader = this.R
    const stream = this.S
    if (reader == null) {
      $.panic('crypto/cipher: StreamReader has nil reader')
    }
    const result = reader.Read(dst) as ReturnType<R['Read']>
    return mapStreamIOResult(result, ([n, err]) => {
      if (stream == null) {
        $.panic('crypto/cipher: StreamReader has nil stream')
      }
      const data = $.goSlice(dst, 0, n)
      stream.XORKeyStream(data, data)
      return [n, err]
    })
  }
}

// As in Go, discard a StreamWriter after a short write: the stream has already
// advanced for all of src. Close only forwards Close; there is nothing to flush.
export class StreamWriter<W extends StreamWriterSink = io.Writer> {
  S: Stream | null
  W: W | null
  Err: $.GoError // Unused; retained for compatibility with Go's public struct.

  constructor(
    init?: Partial<{ S: Stream | null; W: W | null; Err: $.GoError }>,
  ) {
    this.S = init?.S ?? null
    this.W = init?.W ?? null
    this.Err = init?.Err ?? null
  }

  Write(src: $.Bytes): MappedIOResult<ReturnType<W['Write']>> {
    const writer = this.W
    if (this.S == null) {
      $.panic('crypto/cipher: StreamWriter has nil stream')
    }
    const nsrc = $.len(src)
    const ciphertext = new Uint8Array(nsrc)
    this.S.XORKeyStream(ciphertext, src)
    if (writer == null) {
      $.panic('crypto/cipher: StreamWriter has nil writer')
    }
    const result = writer.Write(ciphertext) as ReturnType<W['Write']>
    return mapStreamIOResult(result, ([n, err]) => [
      n,
      n !== nsrc && err == null ? io.ErrShortWrite : err,
    ])
  }

  Close(): StreamCloseResult<W> {
    const writer = this.W
    if (writer != null && typeof writer.Close === 'function') {
      return writer.Close() as StreamCloseResult<W>
    }
    return null as StreamCloseResult<W>
  }
}
