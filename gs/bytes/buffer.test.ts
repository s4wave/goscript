import * as $ from '@goscript/builtin/index.js'
import { Buffer, NewBuffer, NewBufferString } from './index.js'
import * as io from '@goscript/io/index.js'
import { describe, expect, test } from 'vitest'

describe('bytes.Buffer', () => {
  test('WriteByte stores bytes in place and Bytes sees all of them', () => {
    // Writes cross the first allocation and a later growth.
    const b = new Buffer()
    let want = ''
    for (let i = 0; i < 300; i++) {
      const c = 97 + (i % 26)
      b.WriteByte(c)
      want += String.fromCharCode(c)
      expect(b.Len()).toBe(i + 1)
    }
    expect(b.String()).toBe(want)
    expect($.bytesToString(b.Bytes())).toBe(want)
  })

  test('Bytes aliases the contents until the next write', () => {
    // A change through Bytes is read back, and later writes append.
    const b = NewBufferString('abc')
    const p = b.Bytes()
    p![0] = 120
    b.WriteByte(100)
    b.WriteString('ef')
    expect(b.String()).toBe('xbcdef')
    expect(b.Cap()).toBeGreaterThanOrEqual(6)
  })

  test('a buffer with spare capacity writes into the slice it was given', () => {
    // NewBuffer(buf[:0]) of a slice with capacity writes into buf.
    const backing = $.makeSlice<number>(8, 8, 'byte')
    const b = NewBuffer($.goSlice(backing, 0, 0))
    b.WriteByte(65)
    b.WriteByte(66)
    b.Write($.stringToBytes('CD'))
    expect($.bytesToString($.goSlice(backing, 0, 4))).toBe('ABCD')
    expect(b.Cap()).toBe(8)
    expect(b.Available()).toBe(4)
  })

  test('Truncate, Reset, ReadByte and UnreadByte after in-place writes', () => {
    // The length of the contents follows every operation.
    const b = new Buffer()
    b.WriteString('hello')
    b.WriteByte(33)
    b.Truncate(4)
    expect(b.String()).toBe('hell')
    const [c] = b.ReadByte()
    expect(c).toBe(104)
    expect(b.UnreadByte()).toBe(null)
    b.WriteByte(111)
    expect(b.String()).toBe('hello')
    b.Reset()
    b.WriteByte(122)
    expect(b.String()).toBe('z')
    expect(b.Len()).toBe(1)
  })

  test('clone copies the contents view', () => {
    // A clone reads the same bytes as the original at the time of the copy.
    const b = new Buffer()
    b.WriteString('ab')
    b.WriteByte(99)
    const c = b.clone()
    expect(c.String()).toBe('abc')
    expect(c.Len()).toBe(3)
  })

  test('ReadBytes returns a copy of the bytes through the delimiter', () => {
    // Without a delimiter, the rest comes with io.EOF, and nil if there is
    // nothing left.
    const b = NewBufferString('one\ntwo')!
    const [line, err] = b.ReadBytes(10)
    expect([$.bytesToString(line), err]).toEqual(['one\n', null])
    line![0] = 120
    expect(b.UnreadByte()).toBe(null)
    expect(b.String()).toBe('\ntwo')
    expect(b.ReadBytes(10)[0]).toEqual(Uint8Array.of(10))
    const [rest, eof] = b.ReadBytes(10)
    expect([$.bytesToString(rest), eof]).toEqual(['two', io.EOF])
    expect(b.ReadBytes(10)).toEqual([null, io.EOF])
  })

  test('WriteRune writes any rune and keeps the capacity', () => {
    // An invalid rune is written as U+FFFD, and the bytes stay in the slice
    // that the buffer was given while they fit.
    const backing = $.stringToBytes('0123456789abcdef')
    const b = NewBuffer($.goSlice(backing, 0, 0))!
    expect(b.WriteRune(0x4e16)).toEqual([3, null])
    b.WriteString('xy')
    b.Write($.stringToBytes('z'))
    expect($.bytesToString(backing)).toBe('\xe4\xb8\x96xyz6789abcdef')
    expect(b.Cap()).toBe(16)
    expect(b.Available()).toBe(10)

    const runes = new Buffer()
    const sizes = [0x61, 0xe9, 0x4e16, 0x1f600, 0xd800, 0x110000].map(
      (r) => runes.WriteRune(r)[0],
    )
    expect(sizes).toEqual([1, 2, 3, 4, 3, 3])
    expect(runes.String()).toBe(
      'a\xc3\xa9\xe4\xb8\x96\xf0\x9f\x98\x80\xef\xbf\xbd\xef\xbf\xbd',
    )
  })

  test('Write copies bytes that overlap the buffer as Go does', () => {
    // The source is a slice of the buffer itself, which can reach past its
    // contents, so its bytes must be read before they are overwritten.
    for (const [low, high] of [
      [98, 101],
      [60, 110],
      [31, 131],
      [100, 103],
      [102, 120],
      [102, 190],
    ]) {
      const backing = Uint8Array.from({ length: 400 }, (_, i) => i)
      const b = NewBuffer($.goSlice(backing, 0, 100))!
      const p = $.goSlice(backing, low, high)
      const want = backing.slice(0, 100 + high - low)
      want.set(backing.slice(low, high), 100)
      expect(b.Write(p)).toEqual([high - low, null])
      expect(Array.from($.bytesToUint8Array(b.Bytes()))).toEqual(
        Array.from(want),
      )
    }
  })

  test('Read copies up to the length of any kind of slice', () => {
    // The last read is short, and only a read of an empty buffer reports EOF.
    for (const size of [3, 100]) {
      const text = 'abcdefgh'.repeat(20)
      const b = NewBufferString(text)!
      const p = $.makeSlice<number>(size, size, 'byte')
      let got = ''
      for (let left = text.length; left > 0; left -= size) {
        const [n, err] = b.Read(p)
        expect([n, err]).toEqual([Math.min(size, left), null])
        got += $.bytesToString($.goSlice(p, 0, n))
      }
      expect(got).toBe(text)
      expect(b.Read(null)).toEqual([0, null])
      expect(b.Read(p)).toEqual([0, io.EOF])
    }

    // An untyped slice of numbers is read into and written from as well.
    const list = $.arrayToSlice([1, 2, 3])
    const b = NewBufferString('xy')!
    expect(b.Read(list)).toEqual([2, null])
    expect(list).toEqual([120, 121, 3])
    expect(b.UnreadByte()).toBe(null)
    b.Write(list)
    expect(b.String()).toBe('yxy\x03')
  })

  test('ReadRune decodes in place and UnreadRune goes back', () => {
    // A byte that is not valid UTF-8 is U+FFFD of size 1, also at the end.
    const b = NewBufferString('a\xc3\xa9\xff\xe4\xb8\x96\xe4\xb8')!
    const got: number[][] = []
    for (;;) {
      const [r, size, err] = b.ReadRune()
      if (err !== null) {
        expect([r, size, err]).toEqual([0, 0, io.EOF])
        break
      }
      expect(b.UnreadRune()).toBe(null)
      expect(b.UnreadRune()).not.toBe(null)
      expect(b.ReadRune()).toEqual([r, size, null])
      got.push([r, size])
    }
    expect(got).toEqual([
      [0x61, 1],
      [0xe9, 2],
      [0xfffd, 1],
      [0x4e16, 3],
      [0xfffd, 1],
      [0xfffd, 1],
    ])
  })
})
