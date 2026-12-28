import { describe, expect, test } from 'vitest'

import * as $ from '../../builtin/index.js'
import {
  AddInt32,
  AddUintptr,
  AndUintptr,
  CompareAndSwapUintptr,
  LoadInt32,
  OrUintptr,
  StoreUintptr,
} from './doc.gs.js'
import { AddInt64 } from './doc_64.gs.js'
import { Pointer, Uintptr } from './type.gs.js'

describe('sync/atomic as Go 1.27 behaves', () => {
  test('uintptr values keep 64 bits', () => {
    const p = $.varRef<number>(0xffffffff)
    expect(AddUintptr(p, 2)).toBe(0x100000001)
    expect(OrUintptr(p, 2 ** 40)).toBe(0x100000001)
    expect(AndUintptr(p, 2 ** 40)).toBe(2 ** 40 + 0x100000001)
    expect(p.value).toBe(2 ** 40)
    expect(CompareAndSwapUintptr(p, 2 ** 40, 7)).toBe(true)
    StoreUintptr(p, 2 ** 33)
    expect(p.value).toBe(2 ** 33)

    const u = new Uintptr()
    u.Store(2 ** 32)
    expect(u.Add(1)).toBe(2 ** 32 + 1)
  })

  test('nil addresses panic', () => {
    expect(() => LoadInt32(null)).toThrow()
    expect(() => AddInt32(null, 1)).toThrow()
    expect(() => AddInt64(null, 1n)).toThrow()
  })

  test('a Pointer to a value that is not a struct loads its variable', () => {
    const p = new Pointer<number>()
    const n = $.varRef(5)
    p.Store(n)
    p.Load()!.value++
    expect(n.value).toBe(6)
  })
})
