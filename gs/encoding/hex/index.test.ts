import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import * as io from '@goscript/io/index.js'
import * as strings from '@goscript/strings/index.js'

import {
  AppendDecode,
  AppendEncode,
  Decode,
  DecodeString,
  Dump,
  Dumper,
  Encode,
  EncodeToString,
  ErrLength,
  NewDecoder,
  NewEncoder,
} from './index.js'

const every = Uint8Array.from({ length: 256 }, (_, i) => i)
const everyHex = Buffer.from(every).toString('hex')

// recorder is a writer that keeps what is written to it, and fails at a call.
class recorder {
  public text = ''
  public calls = 0

  constructor(private failAt = 0) {}

  Write(p: $.Bytes): [number, $.GoError] {
    if (++this.calls === this.failAt) return [0, $.newError('full')]
    this.text += $.bytesToString(p)
    return [$.len(p), null]
  }
}

// The expected values are the results of the Go library.
describe('encoding/hex', () => {
  it('encodes and decodes every byte', () => {
    for (let n = 0; n <= 256; n++) {
      const text = everyHex.slice(0, n * 2)
      expect(EncodeToString(every.subarray(0, n))).toBe(text)
      for (const s of [text, text.toUpperCase()]) {
        const [data, err] = DecodeString(s)
        expect(err).toBeNull()
        expect(Array.from(data!)).toEqual(Array.from(every.subarray(0, n)))
      }
    }
  })

  it('reports the first invalid byte and an odd length', () => {
    for (const [s, n, message] of [
      ['0', 0, 'encoding/hex: odd length hex string'],
      ['zd4aa', 0, "encoding/hex: invalid byte: U+007A 'z'"],
      ['d4aaz', 2, "encoding/hex: invalid byte: U+007A 'z'"],
      ['30313', 2, 'encoding/hex: odd length hex string'],
      ['0g', 0, "encoding/hex: invalid byte: U+0067 'g'"],
      ['00gg', 1, "encoding/hex: invalid byte: U+0067 'g'"],
      ['0\x01', 0, 'encoding/hex: invalid byte: U+0001'],
      ['ffeed ', 2, "encoding/hex: invalid byte: U+0020 ' '"],
      ['\xad0', 0, 'encoding/hex: invalid byte: U+00AD'],
      ['\xe90', 0, "encoding/hex: invalid byte: U+00E9 'é'"],
    ] as const) {
      const [data, err] = DecodeString(s)
      expect($.len(data), s).toBe(n)
      expect($.jsString(err!.Error()), s).toBe(message)
      const dst = new Uint8Array(3)
      expect(Decode(dst, $.stringToBytes(s))[0], s).toBe(n)
    }
    expect(DecodeString('123')[1]).toBe(ErrLength)
  })

  it('writes to windows, in place, and never past the end', () => {
    const buf = $.arrayToSlice([1, 1, 1, 1, 1, 1])
    expect(Encode($.goSlice(buf, 1, 5), $.arrayToSlice([0xab, 0xcd]))).toBe(4)
    expect(buf).toEqual([1, 97, 98, 99, 100, 1])
    expect(Decode(buf, $.goSlice(buf, 1, 5))).toEqual([2, null])
    expect(buf).toEqual([0xab, 0xcd, 98, 99, 100, 1])

    expect(() => Encode(new Uint8Array(3), new Uint8Array(2))).toThrow(
      'index out of range [3] with length 3',
    )
    expect(() => Decode(new Uint8Array(1), $.stringToBytes('0102'))).toThrow(
      'index out of range [1] with length 1',
    )
  })

  it('appends', () => {
    const start = $.stringToBytes('ab')
    const encoded = AppendEncode(start, new Uint8Array([1, 0xff]))
    expect($.bytesToString(encoded)).toBe('ab01ff')
    const [decoded, err] = AppendDecode(start, $.stringToBytes('636x'))
    expect($.bytesToString(decoded)).toBe('abc')
    expect(err?.Error()).toBe("encoding/hex: invalid byte: U+0078 'x'")
  })

  it('dumps in the format of hexdump', async () => {
    const data = Uint8Array.from({ length: 40 }, (_, i) => i + 30)
    const want =
      '00000000  1e 1f 20 21 22 23 24 25  26 27 28 29 2a 2b 2c 2d  |.. !"#$%&\'()*+,-|\n' +
      '00000010  2e 2f 30 31 32 33 34 35  36 37 38 39 3a 3b 3c 3d  |./0123456789:;<=|\n' +
      '00000020  3e 3f 40 41 42 43 44 45                           |>?@ABCDE|\n'
    expect(Dump(data)).toBe(want)
    expect(Dump(null)).toBe('')

    for (let stride = 1; stride <= data.length; stride++) {
      const w = new recorder()
      const d = Dumper(w)!
      for (let i = 0; i < data.length; i += stride) {
        const part = data.subarray(i, i + stride)
        expect(await d.Write(part)).toEqual([part.length, null])
      }
      expect(await d.Close()).toBeNull()
      expect(w.text).toBe(want)
      const [, err] = await d.Write(data)
      expect(err?.Error()).toBe('encoding/hex: dumper closed')
    }
  })

  it('returns how many bytes a dumper wrote before an error', async () => {
    // The offset is the first call, and each byte is one more.
    for (const [failAt, n] of [
      [1, 0],
      [2, 0],
      [17, 15],
      [18, 16],
    ]) {
      const [written, err] = await Dumper(new recorder(failAt))!.Write(
        every.subarray(0, 20),
      )
      expect([written, err?.Error()]).toEqual([n, 'full'])
    }
  })

  it('encodes and decodes streams', async () => {
    const data = Uint8Array.from({ length: 3000 }, (_, i) => (i * 31) & 255)
    const w = new recorder()
    expect(await NewEncoder(w)!.Write(data)).toEqual([3000, null])
    expect(w.text).toBe(Buffer.from(data).toString('hex'))
    const [read, err] = await io.ReadAll(NewDecoder(strings.NewReader(w.text))!)
    expect(err).toBeNull()
    expect(Buffer.compare(read as Uint8Array, data)).toBe(0)

    for (const [text, message] of [
      ['616', 'unexpected EOF'],
      ['61g', "encoding/hex: invalid byte: U+0067 'g'"],
      ['61gg', "encoding/hex: invalid byte: U+0067 'g'"],
    ]) {
      const [read, err] = await io.ReadAll(NewDecoder(strings.NewReader(text))!)
      expect($.bytesToString(read)).toBe('a')
      expect(err?.Error()).toBe(message)
    }
    const e = NewEncoder(new recorder(2))!
    const [n, full] = await e.Write(data)
    expect([n, full?.Error()]).toEqual([512, 'full'])
    expect(await e.Write(data)).toEqual([0, full])
  })
})
