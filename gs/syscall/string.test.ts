import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import { Slice } from '@goscript/unsafe/index.js'

import { BytePtrFromString, ByteSliceFromString, EINVAL } from './index.js'

describe('syscall byte strings', () => {
  it('preserves every nonzero byte and appends one terminator', () => {
    const input = Uint8Array.from({ length: 255 }, (_, i) => i + 1)
    const s = $.bytesToString(input)
    const [bytes, err] = ByteSliceFromString(s)
    expect(err).toBeNull()
    expect(bytes).toEqual(Uint8Array.from([...input, 0]))
    expect(bytes!.buffer.byteLength).toBe(256)
  })

  it('returns independent writable pointers including the empty string', () => {
    for (const s of ['', $.goString('hé')]) {
      const [first, err] = BytePtrFromString(s)
      const [second] = BytePtrFromString(s)
      expect(err).toBeNull()
      const view = Slice(first, s.length + 1)
      expect($.arrayIndex(view, s.length)).toBe(0)
      first!.value = 1
      expect($.arrayIndex(view, 0)).toBe(1)
      expect(second!.value).toBe(s.length === 0 ? 0 : s.charCodeAt(0))
    }
  })

  it('rejects any NUL with EINVAL and no allocation result', () => {
    for (const s of ['\x00', '\x00abc', 'a\x00b', 'abc\x00']) {
      for (const convert of [ByteSliceFromString, BytePtrFromString]) {
        const [result, err] = convert(s)
        expect(result).toBeNull()
        expect(Number(err)).toBe(EINVAL)
      }
    }
  })
})
