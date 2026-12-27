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

describe('io.Discard', () => {
  it('discards through one buffer, also for reads that overlap', async () => {
    const readers = [new source(20_000), new source(9000, 100)]
    const counts = await Promise.all(readers.map((r) => io.Copy(io.Discard, r)))
    expect(counts).toEqual([
      [20_000n, null],
      [9000n, null],
    ])
    expect(readers[0].reads[0]).toBe(8192)
    const failure = $.newError('read failed')
    expect(await io.Copy(io.Discard, new source(5, Infinity, failure))).toEqual(
      [5n, failure],
    )
    expect(await io.WriteString(io.Discard!, 'abc')).toEqual([3, null])
  })
})
