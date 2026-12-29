import * as $ from '@goscript/builtin/index.js'

import {
  type byteView,
  inexactOverlap,
  readView,
  viewBytes,
  writeView,
} from './bytes.js'
import type { Block, BlockMode, Stream } from './index.js'

// checkStream checks the arguments of XORKeyStream, and returns their storage.
// The counter mode of AES has messages of its own.
function checkStream(
  dst: $.Bytes,
  src: $.Bytes,
  aes = false,
): [byteView, byteView] {
  const n = $.len(src)
  if ($.len(dst) < n) {
    $.panic(
      aes ?
        'crypto/aes: len(dst) < len(src)'
      : 'crypto/cipher: output smaller than input',
    )
  }
  const to = viewBytes(dst)
  const from = viewBytes(src)
  if (inexactOverlap(to, n, from, n)) {
    $.panic(`crypto/${aes ? 'aes' : 'cipher'}: invalid buffer overlap`)
  }
  return [to, from]
}

// cbc is the state that both directions of cipher block chaining share.
abstract class cbc implements BlockMode {
  protected readonly blockSize: number
  protected iv: Uint8Array

  // block holds a block that is encrypted or decrypted in place.
  protected readonly block: Uint8Array

  constructor(
    protected readonly b: Block,
    iv: $.Bytes,
  ) {
    this.blockSize = b.BlockSize()
    this.iv = new Uint8Array($.bytesToUint8Array(iv))
    this.block = new Uint8Array(this.blockSize)
  }

  BlockSize(): number {
    return this.blockSize
  }

  CryptBlocks(dst: $.Bytes, src: $.Bytes): void {
    const n = $.len(src)
    if (n % this.blockSize !== 0) {
      $.panic('crypto/cipher: input not full blocks')
    }
    const [to, from] = checkStream(dst, src)
    this.crypt(to, from, n)
  }

  // SetIV starts a new chain, which users can reach by a type assertion.
  SetIV(iv: $.Bytes): void {
    if ($.len(iv) !== this.iv.length) {
      $.panic('cipher: incorrect length IV')
    }
    this.iv.set($.bytesToUint8Array(iv))
  }

  protected abstract crypt(to: byteView, from: byteView, n: number): void
}

export class cbcEncrypter extends cbc {
  // Each block is combined with the encrypted block before it.
  protected crypt(to: byteView, from: byteView, n: number): void {
    const { b, block, blockSize, iv } = this
    for (let start = 0; start < n; start += blockSize) {
      for (let i = 0, j = from.base + start; i < blockSize; i++, j++) {
        block[i] = from.arr[j] ^ iv[i]
      }
      b.Encrypt(block, block)
      iv.set(block)
      writeView(to, start, blockSize, block)
    }
  }
}

export class cbcDecrypter extends cbc {
  private next: Uint8Array = new Uint8Array(this.blockSize)

  // Each encrypted block is kept for the block after it, since dst can be src.
  protected crypt(to: byteView, from: byteView, n: number): void {
    const { b, block, blockSize } = this
    for (let start = 0; start < n; start += blockSize) {
      const { iv, next } = this
      readView(from, start, blockSize, next)
      b.Decrypt(block, next)
      for (let i = 0; i < blockSize; i++) {
        block[i] ^= iv[i]
      }
      writeView(to, start, blockSize, block)
      this.iv = next
      this.next = iv
    }
  }
}

// keystream combines data with bytes of blocks that refill makes.
abstract class keystream implements Stream {
  protected readonly out: Uint8Array
  protected used: number

  constructor(
    protected readonly b: Block,
    blockSize: number,
  ) {
    this.out = new Uint8Array(blockSize)
    this.used = blockSize
  }

  XORKeyStream(dst: $.Bytes, src: $.Bytes): void {
    const n = $.len(src)
    const [to, from] = checkStream(dst, src, this.aesCounter)
    const { out } = this
    for (let done = 0; done < n; ) {
      if (this.used === out.length) {
        this.refill()
        this.used = 0
      }
      const count = Math.min(out.length - this.used, n - done)
      this.xor(to, from, done, count)
      this.used += count
      done += count
    }
  }

  protected readonly aesCounter: boolean = false

  // refill sets out to the next block of the key stream.
  protected abstract refill(): void

  // xor combines count bytes from start with those of out that are next.
  protected xor(
    to: byteView,
    from: byteView,
    start: number,
    count: number,
  ): void {
    const { out, used } = this
    const source = from.arr
    const target = to.arr
    const s = from.base + start
    const t = to.base + start
    for (let i = 0; i < count; i++) {
      target[t + i] = source[s + i] ^ out[used + i]
    }
  }
}

// ctrStream is the counter mode: it encrypts the values of a counter.
export class ctrStream extends keystream {
  private readonly counter: Uint8Array

  constructor(
    b: Block,
    iv: $.Bytes,
    protected override readonly aesCounter: boolean,
  ) {
    super(b, $.len(iv))
    this.counter = new Uint8Array($.bytesToUint8Array(iv))
  }

  protected refill(): void {
    const { counter } = this
    this.b.Encrypt(this.out, counter)
    for (let i = counter.length - 1; i >= 0; i--) {
      counter[i] = (counter[i] + 1) & 0xff
      if (counter[i] !== 0) {
        break
      }
    }
  }
}

// ofbStream is the output feedback mode: it encrypts its own last block.
export class ofbStream extends keystream {
  constructor(b: Block, iv: $.Bytes) {
    super(b, $.len(iv))
    this.out.set($.bytesToUint8Array(iv))
  }

  protected refill(): void {
    this.b.Encrypt(this.out, this.out)
  }
}

// cfbStream is the cipher feedback mode: it encrypts the last encrypted block.
export class cfbStream extends keystream {
  private readonly next: Uint8Array

  constructor(
    b: Block,
    iv: $.Bytes,
    private readonly decrypt: boolean,
  ) {
    super(b, $.len(iv))
    this.next = new Uint8Array($.bytesToUint8Array(iv))
  }

  protected refill(): void {
    this.b.Encrypt(this.out, this.next)
  }

  protected override xor(
    to: byteView,
    from: byteView,
    start: number,
    count: number,
  ): void {
    const { decrypt, next, out, used } = this
    for (let i = 0; i < count; i++) {
      const c = from.arr[from.base + start + i]
      const x = c ^ out[used + i]
      next[used + i] = decrypt ? c : x
      to.arr[to.base + start + i] = x
    }
  }
}
