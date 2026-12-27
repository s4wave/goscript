import * as $ from '@goscript/builtin/index.js'
import {
  Clone,
  Equal,
  IndexAny,
  IndexFunc,
  IndexRune,
  Replace,
  Runes,
  SplitAfterN,
  SplitN,
  Trim,
  TrimLeft,
  TrimRight,
  TrimSpace,
} from './index.js'
import { describe, expect, test } from 'vitest'

const rep = (s: string, old: string, n: string, count: number): string =>
  $.bytesToString(
    Replace(
      $.stringToBytes(s),
      $.stringToBytes(old),
      $.stringToBytes(n),
      count,
    ),
  )

describe('bytes', () => {
  test('Runes decodes ASCII, multibyte and invalid UTF-8', () => {
    // Go: bytes.Runes([]byte("a\xffé世\xf0\x9f\x98\x80b\xe4")) =>
    // ['a', RuneError, 'é', '世', '😀', 'b', RuneError].
    const b = new Uint8Array([
      0x61, 0xff, 0xc3, 0xa9, 0xe4, 0xb8, 0x96, 0xf0, 0x9f, 0x98, 0x80, 0x62,
      0xe4,
    ])
    expect(Array.from(Runes(b) as number[])).toEqual([
      0x61, 0xfffd, 0xe9, 0x4e16, 0x1f600, 0x62, 0xfffd,
    ])
    expect(Array.from(Runes($.goSlice(b, 2, 7)) as number[])).toEqual([
      0xe9, 0x4e16,
    ])
  })

  test('Replace with empty old appends the untouched remainder', () => {
    // Go: bytes.Replace([]byte("abc"), []byte(""), []byte("-"), 2) => "-a-bc".
    expect(rep('abc', '', '-', 2)).toBe('-a-bc')
    expect(rep('abc', '', '-', -1)).toBe('-a-b-c-')
    expect(rep('aaa', 'a', 'b', -1)).toBe('bbb')
  })

  test('cutsets and char sets match runes by their UTF-8 bytes', () => {
    const e = $.goString('é')
    const s = $.stringToBytes($.goString('éaé'))
    expect($.bytesToString(Trim(s, e))).toBe('a')
    expect(IndexAny($.stringToBytes($.goString('aé')), e)).toBe(1)
  })

  test('Equal treats nil and empty byte slices as equivalent', () => {
    expect(Equal(null, new Uint8Array(0))).toBe(true)
    expect(Equal(new Uint8Array(0), null)).toBe(true)
  })

  test('Clone preserves nil and gives non-nil bytes independent storage', () => {
    expect(Clone(null)).toBeNull()

    const empty = Clone(new Uint8Array(0))
    expect(empty).not.toBeNull()
    expect($.len(empty)).toBe(0)

    const source = $.stringToBytes('abc')
    const cloned = Clone(source)
    if (cloned === null) {
      throw new Error('Clone returned nil for non-nil input')
    }

    expect($.bytesToString(cloned)).toBe('abc')

    source[0] = 0x7a
    expect($.bytesToString(source)).toBe('zbc')
    expect($.bytesToString(cloned)).toBe('abc')

    $.sliceElems(cloned)[$.sliceSlot(cloned, 1)] = 0x79
    expect($.bytesToString(cloned)).toBe('ayc')
    expect($.bytesToString(source)).toBe('zbc')
  })

  test('IndexFunc accepts generated async-shaped callbacks', () => {
    const predicate: (r: number) => boolean | Promise<boolean> = (r) =>
      r === 0x62

    expect(IndexFunc($.stringToBytes('abc'), predicate)).toBe(1)
  })

  test('IndexFunc rejects actual async callback results', () => {
    expect(() =>
      IndexFunc($.stringToBytes('abc'), async (r) => r === 0x62),
    ).toThrow('bytes: asynchronous callback result is not supported')
  })
  // Go: an empty separator splits after each rune, and an invalid byte is one
  // rune; n == 0 yields nil, and an empty input at n == 1 yields one empty part.
  test('SplitN and SplitAfterN match Go for zero and one counts', () => {
    const sep = $.stringToBytes(',')
    expect(SplitN(null, sep, 0)).toBeNull()
    expect(SplitAfterN(null, sep, 0)).toBeNull()
    const one = SplitN(null, sep, 1)
    expect(one).not.toBeNull()
    expect($.len(one)).toBe(1)
    expect($.len($.asArray(one)[0])).toBe(0)
    expect($.len(SplitN($.stringToBytes('a,b'), sep, 1))).toBe(1)
    // Go: SplitN(nil, nil, 1) is an empty, non-nil slice.
    const emptyRunes = SplitN(null, null, 1)
    expect(emptyRunes).not.toBeNull()
    expect($.len(emptyRunes)).toBe(0)
    const runes = $.asArray(
      SplitN($.stringToBytes('a\xffb'), $.stringToBytes(''), -1),
    )
    expect(runes.map((p) => $.bytesToString(p))).toEqual(['a', '\xff', 'b'])
  })

  // Go: Replace returns nil for an empty s that nothing replaced, while an
  // empty old on an empty s inserts the replacement once.
  test('Replace returns nil for an empty input with no match', () => {
    expect(
      Replace(null, $.stringToBytes('a'), $.stringToBytes('-'), -1),
    ).toBeNull()
    expect(
      Replace(
        $.stringToBytes(''),
        $.stringToBytes('a'),
        $.stringToBytes('-'),
        -1,
      ),
    ).toBeNull()
    expect(
      Replace(
        $.stringToBytes(''),
        $.stringToBytes('a'),
        $.stringToBytes('-'),
        0,
      ),
    ).toBeNull()
    expect(
      $.bytesToString(
        Replace($.stringToBytes(''), null, $.stringToBytes('-'), -1),
      ),
    ).toBe('-')
    expect(
      $.bytesToString(
        Replace(
          $.stringToBytes('a'),
          $.stringToBytes('z'),
          $.stringToBytes('-'),
          -1,
        ),
      ),
    ).toBe('a')
  })

  // Go: trimming everything yields nil, except TrimRight of an empty slice.
  test('trimming whole inputs yields nil where Go does', () => {
    expect(TrimSpace($.stringToBytes('   '))).toBeNull()
    expect(Trim($.stringToBytes('aaa'), 'a')).toBeNull()
    expect(TrimLeft($.stringToBytes('aaa'), 'a')).toBeNull()
    expect(TrimLeft($.stringToBytes(''), 'a')).toBeNull()
    // Go: TrimRight keeps an empty subslice of s rather than nil.
    const rightTrimmed = TrimRight($.stringToBytes('aaa'), 'a')
    expect(rightTrimmed).not.toBeNull()
    expect($.len(rightTrimmed)).toBe(0)
    const right = TrimRight($.stringToBytes(''), 'a')
    expect(right).not.toBeNull()
    expect($.len(right)).toBe(0)
    // Go: Runes decodes an invalid byte as RuneError and keeps its place.
    expect(Array.from(Runes($.stringToBytes('a\xffb')) as number[])).toEqual([
      0x61, 0xfffd, 0x62,
    ])
    // Go: IndexRune of an invalid rune is -1 and of RuneError finds the byte.
    expect(IndexRune($.stringToBytes('a\xffb'), 0xfffd)).toBe(1)
    expect(IndexRune($.stringToBytes('a\xffb'), 0xff)).toBe(-1)
  })
})
