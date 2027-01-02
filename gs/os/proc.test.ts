import {
  resetHostRuntimeForTests,
  restoreHostGlobalsForTests,
} from '@goscript/builtin/hostio.js'
import { goStringBytes } from '@goscript/builtin/slice/slice-core.js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Args, Exit, ProcessExitError } from './proc.gs.js'
import { runtime_args } from './proc_js.gs.js'

describe('os process control', () => {
  afterEach(() => {
    restoreHostGlobalsForTests()
  })

  it('throws a structured exit error where there is no process to exit', () => {
    ;(globalThis as { process?: unknown }).process = {}
    resetHostRuntimeForTests()

    let err: unknown
    try {
      Exit(7)
    } catch (caught) {
      err = caught
    }

    expect(err).toBeInstanceOf(ProcessExitError)
    expect((err as ProcessExitError).__goscriptExitCode).toBe(7)
  })

  it.each(['process', 'Deno'])(
    'exits once through %s and does not unwind',
    (host) => {
      // A real exit does not return, so an exit error would run deferred calls.
      const exit = vi.fn()
      const versions = { node: '26.0.0' }
      Object.assign(globalThis, { [host]: { versions, exit } })
      if (host === 'Deno') {
        ;(globalThis as { process?: unknown }).process = undefined
      }
      resetHostRuntimeForTests()

      expect(() => Exit(7)).not.toThrow()
      expect(exit).toHaveBeenCalledExactlyOnceWith(7)
    },
  )

  it('holds the program arguments without an init call', () => {
    expect(Args?.length).toBeGreaterThan(0)
  })

  it('reports the script path as the program name', () => {
    const originalProcess = (globalThis as { process?: unknown }).process
    try {
      ;(globalThis as { process?: unknown }).process = {
        argv: ['bun', './main.js', '-v', 'input'],
      }

      expect(Array.from(runtime_args() ?? [])).toEqual([
        './main.js',
        '-v',
        'input',
      ])
    } finally {
      ;(globalThis as { process?: unknown }).process = originalProcess
    }
  })

  it.each(['process', 'Deno'])(
    'exposes the program name and arguments as UTF-8 bytes on %s',
    (host) => {
      const name = './café.js'
      const args = ['--ሰላም', '𠮷', '', '-v']
      const input =
        host === 'Deno'
          ? { mainModule: name, args }
          : { argv: ['bun', name, ...args] }
      Object.assign(globalThis, { [host]: input })
      resetHostRuntimeForTests()

      const actual = Array.from(runtime_args() ?? [], (arg) => goStringBytes(arg))
      const encoder = new TextEncoder()
      expect(actual).toEqual([name, ...args].map((arg) => encoder.encode(arg)))
    },
  )

  it('names the program "js" in a browser, as Go does', () => {
    const originalProcess = (globalThis as { process?: unknown }).process
    try {
      ;(globalThis as { process?: unknown }).process = undefined

      expect(Array.from(runtime_args() ?? [])).toEqual(['js'])
    } finally {
      ;(globalThis as { process?: unknown }).process = originalProcess
    }
  })
})
