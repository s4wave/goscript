import * as $ from '@goscript/builtin/index.js'
import { describe, expect, test } from 'vitest'

import {
  Buffer,
  CutLast,
  FieldsSeq,
  Join,
  Lines,
  NewBufferString,
  Repeat,
  SplitSeq,
  ToValidUTF8,
} from './index.js'

const b = (s: string): $.Bytes => $.stringToBytes(s)
const str = (v: $.Bytes): string => $.bytesToString(v)

describe('bytes as Go 1.27 behaves', () => {
  test('CutLast splits around the last separator', () => {
    const [before, after, found] = CutLast(b('a,b,c'), b(','))
    expect([str(before), str(after), found]).toEqual(['a,b', 'c', true])
    const [all, none, missing] = CutLast(b('abc'), b(','))
    expect([str(all), none, missing]).toEqual(['abc', null, false])
  })

  test('iterators stay synchronous until the loop body suspends', async () => {
    const seen: string[] = []
    const collect = (v: $.Bytes) => {
      seen.push(str(v))
      return true
    }
    expect(Lines(b('x\ny'))!(collect)).toBeUndefined()
    expect(SplitSeq(b('a,b'), b(','))!(collect)).toBeUndefined()
    expect(FieldsSeq(b(' c  d '))!(collect)).toBeUndefined()
    expect(seen).toEqual(['x\n', 'y', 'a', 'b', 'c', 'd'])

    seen.length = 0
    await SplitSeq(b('a,b,c'), b(','))!(async (v) => {
      seen.push(str(v))
      return seen.length < 2
    })
    expect(seen).toEqual(['a', 'b'])
  })

  test('Repeat panics when the result cannot fit', () => {
    expect(() => Repeat(b('ab'), Number.MAX_SAFE_INTEGER)).toThrow(
      /out of range/,
    )
  })

  test('Join keeps a single nil slice and ToValidUTF8 is never nil', () => {
    expect(Join($.arrayToSlice<$.Bytes>([null]), null)).not.toBe(undefined)
    expect(ToValidUTF8(null, null)).not.toBeNull()
  })

  test('Buffer.Peek returns what is left without reading it', () => {
    const buf = NewBufferString('abc')
    expect(str($.pointerValue<Buffer>(buf).Peek(2)[0])).toBe('ab')
    const [rest, err] = $.pointerValue<Buffer>(buf).Peek(9)
    expect(str(rest)).toBe('abc')
    expect(err?.Error()).toBe('EOF')
    expect($.pointerValue<Buffer>(buf).Len()).toBe(3)
  })
})
