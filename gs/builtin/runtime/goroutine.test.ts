import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { restoreHostGlobalsForTests } from '../hostio.js'
import type { GoroutineFatal } from './goroutine.js'

type Builtin = typeof import('../index.js')

// load imports a fresh runtime, so the dead state of one case does not leak
// into the next, and records the failures its fatal handler receives.
async function load(): Promise<{ $: Builtin; fatals: GoroutineFatal[] }> {
  vi.resetModules()
  const $ = await import('../index.js')
  const fatals: GoroutineFatal[] = []
  $.setFatalHandler((fatal) => fatals.push(fatal))
  return { $, fatals }
}

// settle lets queued goroutines run and their failures be reported.
function settle(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 10))
}

describe('goroutine failures', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('ends the program with the panic text when a goroutine panics', async () => {
    const { $, fatals } = await load()
    const ran: string[] = []

    $.go(() => {
      $.panic('boom')
    })
    await settle()
    $.go(() => {
      ran.push('after')
    })
    await settle()

    expect(fatals).toHaveLength(1)
    expect(fatals[0].exitCode).toBe(2)
    expect(fatals[0].goroutine).toBe(2)
    expect(fatals[0].message).toMatch(
      /^panic: boom\n\ngoroutine 2 \[running\]:/,
    )
    expect(ran).toEqual([])
  })

  it('keeps running when a deferred recover stops the panic', async () => {
    const { $, fatals } = await load()
    let value: unknown = null

    $.go(async () => {
      const __defer = new $.AsyncDisposableStack()
      try {
        __defer.defer(() => {
          value = $.recover()
        })
        $.panic('handled')
        await __defer.dispose()
      } catch (e) {
        await __defer.disposePanic(e)
        if (!$.recovered(e)) {
          throw e
        }
      }
    })
    await settle()

    expect(value).toBe('handled')
    expect(fatals).toEqual([])
    expect($.numGoroutine()).toBe(1)
  })

  it('ends the program when an awaited rejection escapes a goroutine', async () => {
    const { $, fatals } = await load()

    $.go(async () => {
      await Promise.reject(
        new DOMException(
          'Data provided does not meet requirements',
          'DataError',
        ),
      )
    })
    await settle()

    expect(fatals).toHaveLength(1)
    expect(fatals[0].message).toMatch(
      /^panic: DataError: Data provided does not meet requirements\n\ngoroutine 2 \[running\]:/,
    )
  })

  it('ends only the goroutine on runtime.Goexit', async () => {
    const { $, fatals } = await load()
    const { Goexit } = await import('../../runtime/runtime.js')
    const ran: string[] = []

    $.go(() => {
      Goexit()
    })
    await settle()
    $.go(() => {
      ran.push('after')
    })
    await settle()

    expect(fatals).toEqual([])
    expect(ran).toEqual(['after'])
    expect($.numGoroutine()).toBe(1)
  })

  it('exits 2 with the report on standard error by default in a JavaScript runtime', () => {
    const run = runProgram(`$.go(() => $.panic('boom'))`)

    expect(run.status).toBe(2)
    expect(run.stderr).toMatch(/^panic: boom\n\ngoroutine 2 \[running\]:/)
  })
})

describe('runMain', () => {
  afterEach(() => {
    restoreHostGlobalsForTests()
  })

  it('exits 0 when main returns while timers and goroutines are open', () => {
    const run = runProgram(`
      setInterval(() => $.println('tick'), 60000)
      $.go(() => $.chanRecv($.makeChannel(0, 0, 'both')))
      await $.runMain(async () => {
        await Promise.resolve()
        $.println('done')
      })
      $.println('after exit')
    `)

    expect(run).toMatchObject({ status: 0, signal: null })
    expect(run.stdout).toBe('done\n')
  })

  it('exits without losing output that a pipe has not read yet', () => {
    const run = runProgram(`
      setInterval(() => {}, 60000)
      await $.runMain(() => $.writeHostStdoutText('x'.repeat(1 << 20)))
    `)

    expect(run.status).toBe(0)
    expect(run.stdout).toHaveLength(1 << 20)
  })

  it('exits 2 with the report when main panics', () => {
    const run = runProgram(`
      setInterval(() => {}, 60000)
      await $.runMain(() => $.panic('boom'))
    `)

    expect(run.status).toBe(2)
    expect(run.stderr).toMatch(/^panic: boom\n\ngoroutine 1 \[running\]:/)
  })

  it('exits 2 when main returns while a panic is being reported', () => {
    // The panic value formats itself after main has returned.
    const run = runProgram(`
      setInterval(() => {}, 60000)
      await $.runMain(async () => {
        $.go(() => $.panic({
          Error: () => new Promise((resolve) => setTimeout(resolve, 50, 'late')),
        }))
        await new Promise((resolve) => setTimeout(resolve, 10))
      })
    `)

    expect(run.status).toBe(2)
    expect(run.stderr).toContain('late')
  })

  it('writes the whole report to a pipe before it exits', () => {
    const run = runProgram(`
      await $.runMain(() => $.panic('x'.repeat(1 << 19)))
    `)

    expect(run.status).toBe(2)
    expect(run.stderr).toContain(
      'panic: ' + 'x'.repeat(1 << 19) + '\n\ngoroutine 1 [running]:',
    )
  })

  it.each([
    ['a Go string', "$.panic($.goString('é → 漢'))", 'panic: é → 漢'],
    [
      'a JavaScript error',
      "{ throw new RangeError('é → 漢') }",
      'panic: RangeError: é → 漢',
    ],
  ])('writes the report of %s as UTF-8', (_, body, want) => {
    const run = runProgram(`await $.runMain(() => ${body})`)

    expect(run.status).toBe(2)
    expect(run.stderr.split('\n')[0]).toBe(want)
  })

  it('exits 2 when standard error is closed', () => {
    const run = runProgram(`
      (await import('node:fs')).closeSync(2)
      await $.runMain(() => $.panic('boom'))
    `)

    expect(run.status).toBe(2)
  })

  it('exits 2 when the Error method of a panic value panics', () => {
    const run = runProgram(`
      setInterval(() => {}, 60000)
      await $.runMain(() =>
        $.panic({ Error: async () => $.panic($.goString('wörse')) }),
      )
    `)

    expect(run.status).toBe(2)
    expect(run.stderr).toBe(
      'fatal error: panic while printing panic value: wörse\n\ngoroutine 1 [running]:\n',
    )
  })

  it.each(['main', 'another goroutine'])(
    'waits for the report of a panic in %s',
    async (where) => {
      // The panic value formats itself once format is called.
      const { $, fatals } = await load()
      let format = (_text: string) => {}
      const value = {
        Error: () => new Promise<string>((resolve) => (format = resolve)),
      }

      // runMain stays pending until the report is out.
      let returned = false
      const done = $.runMain(async () => {
        if (where === 'main') {
          $.panic(value)
        }
        $.go(() => $.panic(value))
        await settle()
      }).then(() => (returned = true))
      await settle()
      await settle()
      expect(returned).toBe(false)
      expect(fatals).toEqual([])

      format('late')
      await done
      expect(fatals).toHaveLength(1)
      expect(fatals[0]).toMatchObject({ exitCode: 2, error: { value } })
      expect(fatals[0].message).toMatch(/^panic: late\n/)
    },
  )

  it('prints and raises a panic in a page', async () => {
    // Load a fresh runtime with a bundler-shimmed process object via the host
    // detector seam so Node's globalThis.process stays intact during IPC.
    vi.resetModules()
    const $ = await import('../index.js')
    $.setHostRuntimeDetectorForTests(() =>
      $.detectHostRuntime({ process: { env: {} } }),
    )
    const print = vi.spyOn(console, 'error').mockImplementation(() => {})
    const raise = vi.fn()
    vi.stubGlobal('reportError', raise)

    // Run a panicking main and verify page reporting prints and raises once.
    try {
      await $.runMain(() => $.panic('boom'))
      expect(print).toHaveBeenCalledExactlyOnceWith(
        expect.stringMatching(/^panic: boom\n\ngoroutine 1 /),
      )
      expect(raise).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ message: 'panic: boom' }),
      )
    } finally {
      vi.unstubAllGlobals()
      print.mockRestore()
    }
  })

  it('keeps other goroutines running when main calls runtime.Goexit', async () => {
    const { $, fatals } = await load()
    const { Goexit } = await import('../../runtime/runtime.js')
    const ran: string[] = []

    await $.runMain(() => Goexit())
    $.go(() => {
      ran.push('after')
    })
    await settle()

    expect(fatals).toEqual([])
    expect(ran).toEqual(['after'])
    expect($.numGoroutine()).toBe(0)
  })

  it('keeps a browser page running after main returns', async () => {
    // A bundler may define a process that is not one of a JavaScript runtime.
    // Inject that shimmed process through the detector so globalThis.process is
    // never clobbered while Vitest worker IPC is active.
    const exit = vi.fn()
    const { $, fatals } = await load()
    $.setHostRuntimeDetectorForTests(() =>
      $.detectHostRuntime({ process: { env: {}, exit } }),
    )
    const ran: string[] = []

    // Return from main and verify background goroutines keep running.
    await $.runMain(() => {})
    $.go(() => {
      ran.push('after')
    })
    await settle()

    expect(exit).not.toHaveBeenCalled()
    expect(fatals).toEqual([])
    expect(ran).toEqual(['after'])
  })
})

// runProgram runs body as a Bun script with the runtime imported as $, and
// kills it if it does not end by itself.
function runProgram(body: string) {
  const entry = fileURLToPath(new URL('../index.ts', import.meta.url))
  const script = `const $ = await import(${JSON.stringify(entry)}); ${body}`
  return spawnSync('bun', ['-e', script], { encoding: 'utf8', timeout: 4000 })
}
