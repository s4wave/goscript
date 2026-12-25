import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import { Join } from './errors.js'

// asyncError returns an error whose Error() transpiles from a Go method that
// awaits, so calling it yields a Promise.
function asyncError(message: string): $.GoError {
  return {
    Error: async () => message,
  } as unknown as $.GoError
}

function syncError(message: string): $.GoError {
  return $.newError(message)
}

describe('errors with async Error members', () => {
  it('Join resolves every member Error, including async ones', async () => {
    const a = syncError('a')
    const b = asyncError('b')
    const c = syncError('c')
    const joined = Join(a, b, c)

    expect(await joined!.Error()).toBe('a\nb\nc')
    expect((joined as any).Unwrap()).toEqual([a, b, c])
  })

  it('Join of synchronous members returns its Error text synchronously', () => {
    const a = syncError('a')
    const b = syncError('b')
    const joined = Join(a, b)

    const text = joined!.Error()
    expect(typeof text).toBe('string')
    expect(text as string).toBe('a\nb')
  })
})
