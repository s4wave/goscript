import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'
import * as io from './io.js'

// source is a reader of size bytes that returns at most step at a time.
class source {
  public at = 0
  public reads: number[] = []

  constructor(
    private size: number,
    private step = Infinity,
    private end: $.GoError = io.EOF,
  ) {}

  Read(p: $.Bytes): io.IOResult {
    this.reads.push($.len(p))
    const n = Math.min($.len(p), this.step, this.size - this.at)
    if (n === 0) return [0, this.end]
    $.copy(
      p,
      Uint8Array.from({ length: n }, (_, i) => byteAt(this.at + i)),
    )
    this.at += n
    return [n, null]
  }
}

function byteAt(i: number): number {
  return (i * 31 + (i >> 8)) & 255
}

describe('io.ReadAll and Copy buffers', () => {
  it('reads inputs of every size around the ends of its buffers', async () => {
    for (const size of [
      0, 1, 480, 481, 511, 512, 513, 1535, 1536, 1537, 100_000, 300_000,
    ]) {
      for (const step of [Infinity, 7, 1000]) {
        const [data, err] = await io.ReadAll(new source(size, step))
        expect(err).toBeNull()
        const want = Uint8Array.from({ length: size }, (_, i) => byteAt(i))
        expect(Buffer.compare(data as Uint8Array, want)).toBe(0)
        // Go starts with a buffer of 512 bytes.
        if (size < 480) expect($.cap(data)).toBe(512)
      }
    }
  })

  it('keeps the bytes before an error and takes few reads', async () => {
    const failure = $.newError('read failed')
    const [data, err] = await io.ReadAll(new source(2000, 300, failure))
    expect([$.len(data), err]).toEqual([2000, failure])

    const large = new source(1 << 20)
    await io.ReadAll(large)
    expect(large.reads.length).toBeLessThan(45)
    expect(Math.max(...large.reads)).toBe(32 * 1024)
  })

  it('panics for a count that is out of range', async () => {
    for (const n of [-1, 513]) {
      const r = { Read: (): io.IOResult => [n, io.EOF] }
      await expect(io.ReadAll(r)).rejects.toThrow('out of range')
    }
  })

  it('copies a short limited reader through a buffer of the limit', async () => {
    const w = { Write: (p: $.Bytes): io.IOResult => [$.len(p), null] }
    const r = new source(5000)
    expect(await io.CopyN(w, r, 100n)).toEqual([100n, null])
    expect(r.reads).toEqual([100])
    expect(await io.Copy(w, io.LimitReader(r, 1n << 62n))).toEqual([
      4900n,
      null,
    ])
    expect(r.reads[1]).toBe(32 * 1024)
    expect(await io.CopyN(w, r, 1n)).toEqual([0n, io.EOF])
  })
})
