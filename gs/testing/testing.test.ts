import { describe, expect, it, vi } from 'vitest'
import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import * as $ from '@goscript/builtin/index.js'
import { B, F, Init, Short, T, type TB, Verbose } from './testing.js'
import { runTests } from './testing.js'

describe('testing.T', () => {
  it('rewrites subtest names and disambiguates explicit suffixes', async () => {
    const t = new T('root')
    const names: string[] = []
    for (const name of [
      'two words',
      'two_words#01',
      'two\twords',
      '',
      '',
      'a\x00b',
    ]) {
      await t.Run(name, (child) => {
        names.push(child.Name())
      })
    }
    expect(names).toEqual([
      'root/two_words',
      'root/two_words#01',
      'root/two_words#02',
      'root/#00',
      'root/#01',
      'root/a\\x00b',
    ])
  })

  it('runs passing subtests', async () => {
    const t = new T('root')

    const ok = await t.Run('child', (child) => {
      expect(child.Name()).toBe('root/child')
    })

    expect(ok).toBe(true)
    expect(t.Failed()).toBe(false)
  })

  it('runs async subtests before returning', async () => {
    const t = new T('root')
    let completed = false

    const ok = await t.Run('child', async (child) => {
      await Promise.resolve()
      expect(child.Name()).toBe('root/child')
      completed = true
    })

    expect(ok).toBe(true)
    expect(completed).toBe(true)
    expect(t.Failed()).toBe(false)
  })

  it('propagates failed subtests', async () => {
    const t = new T('root')

    const ok = await t.Run('child', (child) => {
      child.Error('failed')
    })

    expect(ok).toBe(false)
    expect(t.Failed()).toBe(true)
  })

  it('runs benchmarks after passing tests, ramping b.N to the benchmark time', async () => {
    // The benchmark output is captured from the console.
    const logs: string[] = []
    const origLog = console.log
    console.log = (...args: unknown[]) => logs.push(args.join(' '))
    let maxN = 0
    let loops = 0

    // One benchmark ramps N, one sizes its own loop, and one has sub-benchmarks.
    try {
      const result = await runTests(
        'example.com/bench',
        [
          { name: 'TestOK', fn: () => {} },
          {
            name: 'BenchmarkN',
            benchmark: true,
            fn: (b) => {
              maxN = Math.max(maxN, b.N)
              const end = performance.now() + 0.001 * b.N
              while (performance.now() < end) {
                // busy wait about one microsecond per iteration
              }
            },
          },
          {
            name: 'BenchmarkLoop',
            benchmark: true,
            fn: (b) => {
              b.SetBytes(10)
              while (b.Loop()) {
                loops++
              }
            },
          },
          {
            name: 'BenchmarkSub',
            benchmark: true,
            fn: async (b) => {
              await b.Run('x', () => {})
              await b.Run('x', () => {})
            },
          },
        ],
        { benchtime: 20 },
      )
      expect(result.ok).toBe(true)
    } finally {
      console.log = origLog
    }

    // The ramp reached a large N, and the loop ran until the time was up.
    expect(maxN).toBeGreaterThan(100)
    expect(loops).toBeGreaterThan(1000)

    // The result lines come in order, with repeated sub-benchmark names made unique.
    const names = logs.map((line) => line.split('\t')[0])
    expect(names).toEqual([
      'BenchmarkN',
      'BenchmarkLoop',
      'BenchmarkSub/x',
      'BenchmarkSub/x#01',
    ])

    // The lines have the format of go test.
    expect(logs[0]).toMatch(/^BenchmarkN\t +\d+\t +[\d.]+ ns\/op$/)
    // The field has width eight. At 10000 MB/s the digits fill it.
    expect(logs[1]).toMatch(/ns\/op\t *\d+\.\d{2} MB\/s$/)
    const rate = logs[1].split('\t').at(-1)!.slice(0, -' MB/s'.length)
    expect(rate).toBe(rate.trim().padStart(8))
  })

  it('skips benchmarks when a test fails', async () => {
    // The benchmark output is silenced.
    const origLog = console.log
    console.log = () => {}
    let ran = false

    // A failing test fails the run.
    try {
      const result = await runTests(
        'example.com/bench',
        [
          { name: 'TestBad', fn: (t) => t.Error('bad') },
          { name: 'BenchmarkX', benchmark: true, fn: () => void (ran = true) },
        ],
        { benchtime: 1 },
      )
      expect(result.ok).toBe(false)
    } finally {
      console.log = origLog
    }

    // The benchmark never ran.
    expect(ran).toBe(false)
  })

  it('exports the benchmark and fuzz test surfaces used by compiled tests', async () => {
    const b = new B('bench')
    b.N = 2
    b.ReportAllocs()
    b.ResetTimer()
    b.SetBytes(12)
    b.ReportMetric(3, 'items')

    let ran = false
    const ok = await b.Run('child', (child) => {
      ran = true
      expect(child.Name()).toBe('bench/child')
    })

    const f = new F('fuzz')
    f.Add('seed')
    f.Fuzz(() => {})

    const tb: TB = b
    tb.Helper()

    expect(ok).toBe(true)
    expect(ran).toBe(true)
    expect(Short()).toBe(false)
  })

  it('reports short mode while a short run is active', async () => {
    let observed = false

    const result = await runTests(
      'example.test/short',
      [
        {
          name: 'TestShort',
          fn: () => {
            observed = Short()
          },
        },
      ],
      { short: true },
    )

    expect(result.ok).toBe(true)
    expect(observed).toBe(true)
    expect(Short()).toBe(false)
  })

  it('reports verbose mode while a verbose run is active', async () => {
    let observed = false
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})

    Init()
    const result = await runTests(
      'example.test/verbose',
      [
        {
          name: 'TestVerbose',
          fn: () => {
            observed = Verbose()
          },
        },
      ],
      { verbose: true },
    )
    log.mockRestore()

    expect(result.ok).toBe(true)
    expect(observed).toBe(true)
    expect(Verbose()).toBe(false)
  })

  it('accepts parallel tests in the sequential runner', () => {
    const t = new T('root')

    t.Parallel()

    expect(t.Failed()).toBe(false)
  })

  it('accepts nil cleanup values and fails when cleanup runs', async () => {
    const t = new T('root')

    t.Cleanup(null)

    await expect(t.runCleanups()).rejects.toThrow(
      'testing: nil cleanup function',
    )
  })

  it('propagates process exits out of subtests without cleanup', async () => {
    const t = new T('root')
    const exit = { __goscriptExitCode: 7 }
    let cleaned = false

    await expect(
      t.Run('child', (child) => {
        child.Cleanup(() => {
          cleaned = true
        })
        throw exit
      }),
    ).rejects.toBe(exit)
    expect(cleaned).toBe(false)
  })

  it('propagates process exits out of subtest cleanups', async () => {
    const t = new T('root')
    const exit = { __goscriptExitCode: 8 }

    await expect(
      t.Run('child', (child) => {
        child.Cleanup(() => {
          throw exit
        })
      }),
    ).rejects.toBe(exit)
    expect(t.Failed()).toBe(false)
  })

  it('propagates process exits out of package tests without cleanup', async () => {
    const exit = { __goscriptExitCode: 9 }
    let cleaned = false

    await expect(
      runTests('example.test/exit', [
        {
          name: 'TestExit',
          fn: (t) => {
            t.Cleanup(() => {
              cleaned = true
            })
            throw exit
          },
        },
      ]),
    ).rejects.toBe(exit)
    expect(cleaned).toBe(false)
  })

  it('propagates process exits out of package test cleanups', async () => {
    const exit = { __goscriptExitCode: 10 }

    await expect(
      runTests('example.test/exit-cleanup', [
        {
          name: 'TestExitCleanup',
          fn: (t) => {
            t.Cleanup(() => {
              throw exit
            })
          },
        },
      ]),
    ).rejects.toBe(exit)
  })

  it('returns a non-nil context', () => {
    const t = new T('root')

    expect(t.Context()).not.toBeNull()
  })

  it('creates unique TempDir paths and removes them during cleanup', async () => {
    const t = new T('root')

    const first = t.TempDir()
    const second = t.TempDir()
    expect(first).not.toBe(second)
    writeFileSync(join(first, 'marker.txt'), 'marker')
    expect(existsSync(first)).toBe(true)

    await t.runCleanups()

    expect(existsSync(first)).toBe(false)
    expect(existsSync(second)).toBe(false)
  })

  it('names and reports subtests as go test does', async () => {
    const messages: string[] = []
    const originalLog = console.log
    console.log = (message?: unknown) => {
      messages.push(String(message))
    }
    try {
      await runTests(
        'example',
        [
          {
            name: 'TestNames',
            fn: async (t) => {
              await t.Run('a b', (sub) => sub.Log('one\ntwo'))
              await t.Run('a b', async (sub) => {
                await sub.Run('', (inner) => inner.Skip('later'))
              })
              await t.Run('nil', null).catch(() => {})
            },
          },
        ],
        { verbose: true, count: 1, short: false },
      )
    } finally {
      console.log = originalLog
    }

    const lines = messages.join('\n').replace(/\d+\.\d+s/g, 'T')
    expect(lines).toContain('=== RUN   TestNames/a_b\n    one\n        two\n')
    expect(lines).toContain('=== RUN   TestNames/a_b#01/#00\n    later\n')
    expect(lines).toContain('    --- PASS: TestNames/a_b (T)\n')
    expect(lines).toContain('        --- SKIP: TestNames/a_b#01/#00 (T)')
  })

  it('formats log operands with fmt', async () => {
    const t = new T('root')
    const messages: string[] = []
    const originalLog = console.log
    console.log = (message?: unknown) => {
      messages.push(String(message))
    }
    try {
      t.Logf(
        'quoted=%q value=%#v stringer=%v number=%d string=%s plain=%v',
        'key',
        7,
        { String: () => 'check result' },
        3,
        'ok',
        true,
      )
      t.Log('joined', 2, { String: () => 'operands' })
      await t.flushLogs()
    } finally {
      console.log = originalLog
    }

    expect(messages).toEqual([
      '    quoted="key" value=7 stringer=check result number=3 string=ok plain=true',
      '    joined 2 operands',
    ])
  })

  it('formats variadic arguments packed by calls through an interface', async () => {
    // The log output is captured from the console.
    const t = new T('root')
    const messages: string[] = []
    const originalLog = console.log
    console.log = (message?: unknown) => {
      messages.push(String(message))
    }

    // The same messages are logged in each form of the call.
    try {
      // A call through a Go interface passes the variadic arguments as one
      // slice, or null when there are none.
      t.Logf('via %d %s', ['x'.length, 'y'])
      t.Log(['packed', 2])
      t.Errorf('none', null)
      // A slice passed directly is boxed with its type, and stays one operand.
      const boxed = $.interfaceValue([1, 2], '[]int')
      t.Logf('direct %v', boxed)
      await t.flushLogs()
    } finally {
      console.log = originalLog
    }

    // Each form formats the same operands.
    expect(messages).toEqual([
      '    via 1 y',
      '    packed 2',
      '    none',
      '    direct [1 2]',
    ])
  })

  it('formats Go-style error objects with Error methods', async () => {
    const t = new T('root')
    const messages: string[] = []
    const originalLog = console.log
    console.log = (message?: unknown) => {
      messages.push(String(message))
    }
    try {
      t.Logf('err=%v', { Error: () => 'host path missing' })
      await t.flushLogs()
    } finally {
      console.log = originalLog
    }

    expect(messages).toEqual(['    err=host path missing'])
  })

  it('reports a thrown error by its message', async () => {
    const t = new T('root')
    const messages: string[] = []
    const originalLog = console.log
    console.log = (message?: unknown) => {
      messages.push(String(message))
    }
    try {
      const ok = await t.Run('child', () => {
        throw new Error('callback result is not supported')
      })
      expect(ok).toBe(false)
    } finally {
      console.log = originalLog
    }

    expect(messages).toEqual(['    panic: callback result is not supported'])
  })
})
