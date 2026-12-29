import * as $ from '../builtin/index.js'
import { describe, expect, it } from 'vitest'

import { Make, type Handle } from './index.js'

// equal compares two handles as Go's == does.
function equal(a: Handle, b: Handle): boolean {
  return $.comparableEqual($.markAsStructValue(a), $.markAsStructValue(b))
}

describe('unique.Make override', () => {
  it('canonicalizes exact bigint values without JSON stringify failures', () => {
    const a = Make(undefined, 0x8000000000000000n)
    const b = Make(undefined, 0x8000000000000000n)
    const c = Make(undefined, 0x8000000000000001n)

    expect(equal(a, b)).toBe(true)
    expect(equal(a, c)).toBe(false)
    expect(a.Value()).toBe(0x8000000000000000n)
  })

  it('keeps non-reflexive and signed infinite float keys distinct', () => {
    const same = (a: number, b: number) =>
      equal(Make(undefined, a), Make(undefined, b))
    expect(same(Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY)).toBe(false)
    expect(same(Number.NaN, Number.NaN)).toBe(false)
    expect(same(1.5, 1.5)).toBe(true)
  })
})
