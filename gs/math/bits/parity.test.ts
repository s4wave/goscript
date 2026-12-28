import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import { Div, Div32, Div64, Rem32, Rem64 } from './index.js'

// panicOf returns the runtime error that f panics with.
function panicOf(f: () => unknown): string {
  try {
    f()
  } catch (err) {
    const value = $.panicValue(err) as { Error(): string; RuntimeError(): void }
    expect(typeof value.RuntimeError).toBe('function')
    return value.Error()
  }
  return ''
}

describe('math/bits division as Go 1.27 behaves', () => {
  it('panics with runtime errors for a zero divisor and an overflow', () => {
    const zero = 'runtime error: integer divide by zero'
    const overflow = 'runtime error: integer overflow'
    expect(panicOf(() => Div32(0, 1, 0))).toBe(zero)
    expect(panicOf(() => Div64(0n, 1n, 0n))).toBe(zero)
    expect(panicOf(() => Rem32(0, 1, 0))).toBe(zero)
    expect(panicOf(() => Rem64(0n, 1n, 0n))).toBe(zero)
    expect(panicOf(() => Div(5, 1, 5))).toBe(overflow)
    expect(panicOf(() => Div32(5, 1, 5))).toBe(overflow)
    expect(panicOf(() => Div64(6n, 1n, 5n))).toBe(overflow)
  })

  it('takes remainders whose quotient would overflow', () => {
    expect(Rem64(6n, 1n, 5n)).toBe((6n * 2n ** 64n + 1n) % 5n)
    expect(Rem32(6, 1, 5)).toBe(Number((6n * 2n ** 32n + 1n) % 5n))
  })
})
