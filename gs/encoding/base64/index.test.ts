import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import * as io from '@goscript/io/index.js'
import * as strings from '@goscript/strings/index.js'

import {
  Encoding,
  NewDecoder,
  NewEncoder,
  NewEncoding,
  NoPadding,
  RawStdEncoding,
  RawURLEncoding,
  StdEncoding,
  URLEncoding,
} from './index.js'

const std = $.pointerValue<Encoding>(StdEncoding)
const url = $.pointerValue<Encoding>(URLEncoding)
const rawStd = $.pointerValue<Encoding>(RawStdEncoding)
const rawURL = $.pointerValue<Encoding>(RawURLEncoding)

const data = Uint8Array.from({ length: 2000 }, (_, i) => (i * 167 + 13) & 255)

// recorder is a writer that keeps the lengths and the text written to it, and
// fails at a call.
class recorder {
  public text = ''
  public lengths: number[] = []

  constructor(private failAt = 0) {}

  Write(p: $.Bytes): [number, $.GoError] {
    this.lengths.push($.len(p))
    if (this.lengths.length === this.failAt) return [0, $.newError('full')]
    this.text += $.bytesToString(p)
    return [$.len(p), null]
  }
}

// The expected values are the results of the Go library.
describe('encoding/base64', () => {
  it('encodes and decodes data of every length', () => {
    for (let n = 0; n < 300; n++) {
      const src = data.subarray(0, n)
      const padded = Buffer.from(src).toString('base64')
      const raw = padded.replace(/=+$/, '')
      const forURL = (s: string) => s.replaceAll('+', '-').replaceAll('/', '_')
      for (const [enc, want] of [
        [std, padded],
        [url, forURL(padded)],
        [rawStd, raw],
        [rawURL, forURL(raw)],
        [std.WithPadding(0x2a), padded.replaceAll('=', '*')],
      ] as const) {
        expect(enc.EncodeToString(src)).toBe(want)
        expect(enc.EncodedLen(n)).toBe(want.length)
        const [decoded, err] = enc.DecodeString(want)
        expect(err).toBeNull()
        expect(Buffer.compare(decoded as Uint8Array, src)).toBe(0)
        expect($.cap(decoded)).toBe(enc.DecodedLen(want.length))
      }
    }
  })

  it('reports the offset of the first invalid byte', () => {
    for (const [s, n, offset] of [
      ['', 0, -1],
      ['\n', 0, -1],
      ['AAA=\n', 2, -1],
      ['AAAA\n', 3, -1],
      ['A\nAA\r\nA', 3, -1],
      ['!!!!', 0, 0],
      ['====', 0, 0],
      ['x===', 0, 1],
      ['=AAA', 0, 0],
      ['A=AA', 0, 1],
      ['AA=A', 0, 2],
      ['AA==A', 1, 4],
      ['AAA=AAAA', 2, 4],
      ['AAAAA', 3, 4],
      ['AAAAAA', 3, 4],
      ['A=', 0, 1],
      ['A==', 0, 1],
      ['AA=', 0, 3],
      ['AA==', 1, -1],
      ['AAAAAA=', 3, 7],
      ['YWJjZA=====', 4, 8],
      ['A!\n', 0, 1],
      ['A=\n', 0, 1],
    ] as const) {
      const [decoded, err] = std.DecodeString(s)
      const want =
        offset < 0 ? undefined : 'illegal base64 data at input byte ' + offset
      expect([$.len(decoded), err?.Error()], JSON.stringify(s)).toEqual([
        n,
        want,
      ])
    }
  })

  it('checks the unused bits only if strict', () => {
    for (const [enc, s, offset] of [
      [std, 'YWJjZA==', -1],
      [std, 'YWJjZB==', 6],
      [std, 'YWJjZGV=', 7],
      [rawStd, 'YWJjZB', 4],
      [rawStd, 'YWJjZGV', 6],
    ] as const) {
      expect(enc.DecodeString(s)[1]).toBeNull()
      const err = enc.Strict().DecodeString(s)[1]
      expect(err?.Error(), s).toBe(
        offset < 0 ? undefined : 'illegal base64 data at input byte ' + offset,
      )
    }
    expect(std.strict).toBe(false)
  })

  it('writes to windows and never past the end', () => {
    const buf = $.arrayToSlice(new Array<number>(12).fill(1))
    std.Encode($.goSlice(buf, 2, 6), $.stringToBytes('a'))
    expect($.bytesToString(buf)).toBe('\x01\x01YQ==' + '\x01'.repeat(6))

    // Go decodes in groups of up to 8 bytes of which it uses 6.
    expect(std.Decode($.goSlice(buf, 1), $.stringToBytes('QUJDREVG'))).toEqual([
      6,
      null,
    ])
    expect(buf).toEqual([1, 65, 66, 67, 68, 69, 70, 0, 0, 1, 1, 1])

    expect(() => std.Encode(new Uint8Array(3), new Uint8Array(3))).toThrow(
      'index out of range [3] with length 3',
    )
    for (const [size, n, index] of [
      [5, 6, 3],
      [5, 4, 1],
      [4, 4, 0],
    ]) {
      expect(() => std.Encode(new Uint8Array(size), new Uint8Array(n))).toThrow(
        `index out of range [${index}] with length ${size - 4}`,
      )
    }
    expect(() =>
      std.Decode(new Uint8Array(1), $.stringToBytes('QUJD')),
    ).toThrow('index out of range [2] with length 1')
  })

  it('appends', () => {
    const start = $.stringToBytes('ab')
    expect($.bytesToString(std.AppendEncode(start, start))).toBe('abYWI=')
    const [decoded, err] = std.AppendDecode(start, $.stringToBytes('YWI='))
    expect([$.bytesToString(decoded), err]).toEqual(['abab', null])
  })

  it('rejects bad alphabets and padding', () => {
    expect(() => NewEncoding('abc')).toThrow('is not 64-bytes long')
    expect(() => NewEncoding('\n'.repeat(64))).toThrow('contains newline')
    expect(() => NewEncoding('a'.repeat(64))).toThrow('duplicate symbols')
    for (const padding of [10, 13, -2, 256]) {
      expect(() => std.WithPadding(padding)).toThrow('invalid padding')
    }
    expect(() => std.WithPadding(0x41)).toThrow('contained in alphabet')
    expect(std.WithPadding(NoPadding).EncodeToString(data.subarray(0, 1))).toBe(
      'DQ',
    )
  })

  it('encodes streams in groups', async () => {
    for (const stride of [1, 2, 3, 5, 7, 700, 2000]) {
      const w = new recorder()
      const e = NewEncoder(std, w)!
      for (let i = 0; i < data.length; i += stride) {
        const part = data.subarray(i, i + stride)
        expect(await e.Write(part)).toEqual([part.length, null])
      }
      expect(await e.Close()).toBeNull()
      expect(w.text).toBe(std.EncodeToString(data))
      if (stride === 2000) expect(w.lengths).toEqual([1024, 1024, 616, 4])
    }

    const e = NewEncoder(std, new recorder(2))!
    const [n, err] = await e.Write(data)
    expect([n, err?.Error()]).toEqual([768, 'full'])
    expect(await e.Write(data)).toEqual([0, err])
    expect(await e.Close()).toBe(err)
  })

  it('decodes streams with newlines through buffers of any size', async () => {
    for (const enc of [std, rawURL]) {
      const text = enc.EncodeToString(data).replace(/.{76}/g, '$&\r\n')
      for (const size of [1, 2, 3, 4, 5, 100, 767, 768, 5000]) {
        const d = NewDecoder(enc, strings.NewReader(text))!
        const buf = new Uint8Array(size)
        const read: number[] = []
        let err: $.GoError = null
        while (err === null) {
          const result = await d.Read(buf)
          read.push(...buf.subarray(0, result[0]))
          err = result[1]
        }
        expect(err).toBe(io.EOF)
        expect(read).toEqual(Array.from(data))
      }
    }
  })

  it('returns the errors of a stream after the data before them', async () => {
    for (const [enc, text, want, message] of [
      [std, 'YWJjZGV', 'abc', 'unexpected EOF'],
      [rawStd, 'YWJjZGV', 'abcde', undefined],
      [rawStd, 'YWJjZ', 'abc', 'illegal base64 data at input byte 0'],
      [std, 'YWJj!AAA', 'abc', 'illegal base64 data at input byte 4'],
    ] as const) {
      const r = NewDecoder(enc, strings.NewReader(text))!
      const [read, err] = await io.ReadAll(r)
      expect([$.bytesToString(read), err?.Error()], text).toEqual([
        want,
        message,
      ])
    }
  })
})
