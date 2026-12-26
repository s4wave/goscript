import { describe, expect, it } from 'vitest'

import { Make } from './index.js'

describe('unique.Make override', () => {
  it('canonicalizes exact bigint values without JSON stringify failures', () => {
    const a = Make(undefined, 0x8000000000000000n)
    const b = Make(undefined, 0x8000000000000000n)
    const c = Make(undefined, 0x8000000000000001n)

    expect(a).toBe(b)
    expect(a).not.toBe(c)
    expect(a.Value()).toBe(0x8000000000000000n)
  })

  it('keeps non-reflexive and signed infinite float keys distinct', () => {
    expect(Make(undefined, Number.POSITIVE_INFINITY)).not.toBe(
      Make(undefined, Number.NEGATIVE_INFINITY),
    )
    expect(Make(undefined, Number.NaN)).not.toBe(Make(undefined, Number.NaN))
  })
})
