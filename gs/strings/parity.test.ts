import { describe, expect, it } from 'vitest'

import * as $ from '../builtin/index.js'
import { Builder, NewReader, NewReplacer, Repeat } from './index.js'

describe('strings as Go 1.27 behaves', () => {
  it('panics when a repeated string cannot fit', () => {
    expect(() => Repeat('ab', Number.MAX_SAFE_INTEGER)).toThrow(/out of range/)
    expect(Repeat('', Number.MAX_SAFE_INTEGER)).toBe('')
  })

  it('tracks the capacity of a Builder', () => {
    const b = new Builder()
    expect(b.Cap()).toBe(0)
    b.Grow(10)
    expect(b.Cap()).toBeGreaterThanOrEqual(10)
    expect(b.Len()).toBe(0)
  })

  it('replaces around every rune for an empty old string', () => {
    const r = $.pointerValue<any>(NewReplacer('', '-'))
    expect(r.Replace('ab')).toBe('-a-b-')
    const both = $.pointerValue<any>(NewReplacer('a', '1', '', '-'))
    expect(both.Replace('ab')).toBe('1-b-')
  })

  it('reads at an offset into any byte slice', () => {
    const r = $.pointerValue<any>(NewReader('hello'))
    const buf = $.makeSlice<number>(3, 5, 'byte')
    expect(r.ReadAt(buf, 1n)[0]).toBe(3)
    expect($.bytesToString(buf)).toBe('ell')
  })
})
