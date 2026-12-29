import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  detectHostRuntime,
  exitHostProcess,
  getHostRuntime,
  hasHostProcess,
  HostRuntimeOwner,
  type HostRuntime,
  isMainScript,
  resetHostRuntimeForTests,
  restoreHostGlobalsForTests,
  setHostRuntimeDetectorForTests,
  writeHostStderrText,
  writeHostStdoutText,
} from './hostio.js'

afterEach(() => {
  vi.restoreAllMocks()
  restoreHostGlobalsForTests()
})

function runtimeFixture(platform: string): HostRuntime {
  return {
    deno: null,
    getEnv: () => '',
    getStdioHandle: () => null,
    nodeCrypto: null,
    nodeFS: null,
    platform,
    processObj: null,
    readFD: () => null,
    writeFD: () => 0,
    writeStderrText: () => {},
    writeStdoutText: () => {},
  }
}

describe('hostio runtime owner', () => {
  it('caches host capability detection until reset', () => {
    let detects = 0
    const owner = new HostRuntimeOwner(() => {
      detects++
      return runtimeFixture(`host-${detects}`)
    })

    expect(owner.current().platform).toBe('host-1')
    expect(owner.current().platform).toBe('host-1')
    expect(detects).toBe(1)

    owner.reset()

    expect(owner.current().platform).toBe('host-2')
    expect(detects).toBe(2)
  })

  it('overrides host detection without mutating globalThis.process', () => {
    // Capture the real host process object before overriding detection.
    const originalProcess = (globalThis as { process?: unknown }).process
    const exit = vi.fn()

    // Simulate a bundler-shimmed process and verify process exit stays disabled.
    setHostRuntimeDetectorForTests(() =>
      detectHostRuntime({ process: { env: {}, exit } }),
    )
    expect((globalThis as { process?: unknown }).process).toBe(originalProcess)
    expect(hasHostProcess()).toBe(false)
    expect(exitHostProcess(1)).toBe(false)
    expect(exit).not.toHaveBeenCalled()

    // Restoring host globals restores the default host runtime detector.
    restoreHostGlobalsForTests()
    expect(hasHostProcess()).toBe(true)
  })
})

describe('hostio text writes', () => {
  it('uses sync node fs writes for stdout and stderr', () => {
    const writes: Array<{ fd: number; bytes: number[] }> = []
    const writeSync = vi.fn(
      (
        fd: number,
        buffer: Uint8Array,
        _offset?: number,
        length?: number,
        _position?: number | null,
      ) => {
        writes.push({
          bytes: Array.from(buffer.subarray(0, length ?? buffer.length)),
          fd,
        })
        return length ?? buffer.length
      },
    )

    delete (globalThis as any).Deno
    ;(globalThis as any).process = {
      getBuiltinModule: vi.fn(() => ({
        readSync: vi.fn(),
        writeSync,
      })),
      stderr: { write: vi.fn() },
      stdout: { write: vi.fn() },
    }
    resetHostRuntimeForTests()

    writeHostStdoutText('ok\n')
    writeHostStderrText('err\n')

    expect(writeSync).toHaveBeenCalledTimes(2)
    expect(writes).toEqual([
      { bytes: [111, 107, 10], fd: 1 },
      { bytes: [101, 114, 114, 10], fd: 2 },
    ])
    expect((globalThis as any).process.stdout.write).not.toHaveBeenCalled()
    expect((globalThis as any).process.stderr.write).not.toHaveBeenCalled()
  })

  it('falls back to node fs when Deno is present without sync stdio', () => {
    const writes: Array<{ fd: number; bytes: number[] }> = []
    const writeSync = vi.fn(
      (
        fd: number,
        buffer: Uint8Array,
        _offset?: number,
        length?: number,
        _position?: number | null,
      ) => {
        writes.push({
          bytes: Array.from(buffer.subarray(0, length ?? buffer.length)),
          fd,
        })
        return length ?? buffer.length
      },
    )

    ;(globalThis as any).Deno = {
      stderr: {},
      stdout: {},
    }
    ;(globalThis as any).process = {
      getBuiltinModule: vi.fn(() => ({
        readSync: vi.fn(),
        writeSync,
      })),
    }
    resetHostRuntimeForTests()

    writeHostStdoutText('bun\n')
    writeHostStderrText('err\n')

    expect(writeSync).toHaveBeenCalledTimes(2)
    expect(writes).toEqual([
      { bytes: [98, 117, 110, 10], fd: 1 },
      { bytes: [101, 114, 114, 10], fd: 2 },
    ])
    expect(getHostRuntime().platform).toBe('unknown')
  })

  it('prefers Deno sync stdio when it is available', () => {
    const denoWrites: Array<{ bytes: number[]; stream: string }> = []
    const nodeWriteSync = vi.fn()
    const denoWriteSync = vi.fn((buffer: Uint8Array) => {
      denoWrites.push({
        bytes: Array.from(buffer),
        stream: 'stdout',
      })
      return buffer.length
    })

    ;(globalThis as any).Deno = {
      build: { os: 'darwin' },
      stdout: { writeSync: denoWriteSync },
    }
    ;(globalThis as any).process = {
      getBuiltinModule: vi.fn(() => ({
        readSync: vi.fn(),
        writeSync: nodeWriteSync,
      })),
    }
    resetHostRuntimeForTests()

    writeHostStdoutText('deno\n')

    expect(denoWriteSync).toHaveBeenCalledTimes(1)
    expect(nodeWriteSync).not.toHaveBeenCalled()
    expect(denoWrites).toEqual([
      { bytes: [100, 101, 110, 111, 10], stream: 'stdout' },
    ])
    expect(getHostRuntime().platform).toBe('darwin')
  })

  it('uses console.log fallback for stdout and stderr text in browser-like hosts', () => {
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {})
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    delete (globalThis as any).Deno
    delete (globalThis as any).process
    resetHostRuntimeForTests()

    writeHostStdoutText('browser\n')
    writeHostStderrText('stderr\n')

    expect(getHostRuntime().platform).toBe('unknown')
    expect(getHostRuntime().nodeFS).toBeNull()
    expect(consoleLog).toHaveBeenCalledWith('browser')
    expect(consoleLog).toHaveBeenCalledWith('stderr')
    expect(consoleError).not.toHaveBeenCalled()
  })

  it('writes stdout and stderr file descriptors to console.log in browser-like hosts', () => {
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {})
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    delete (globalThis as any).Deno
    delete (globalThis as any).process
    resetHostRuntimeForTests()

    const runtime = getHostRuntime()
    expect(runtime.writeFD(1, new Uint8Array([111, 107, 10]))).toBe(3)
    expect(runtime.writeFD(2, new Uint8Array([101, 114, 114, 10]))).toBe(4)

    expect(consoleLog).toHaveBeenCalledWith('ok')
    expect(consoleLog).toHaveBeenCalledWith('err')
    expect(consoleError).not.toHaveBeenCalled()
  })
})

describe('hostio exitHostProcess', () => {
  const versions = { node: '26.0.0' }

  // useHost installs the process and Deno globals of a host.
  function useHost(process: object | undefined, deno?: object): void {
    ;(globalThis as any).process = process
    ;(globalThis as any).Deno = deno
    resetHostRuntimeForTests()
  }

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('exits a Node or Bun process once', () => {
    const exit = vi.fn()
    useHost({ versions, exit })

    expect(hasHostProcess()).toBe(true)
    expect(exit).not.toHaveBeenCalled()
    expect(exitHostProcess(3)).toBe(true)
    expect(exit).toHaveBeenCalledExactlyOnceWith(3)
  })

  it('exits through Deno where there is one', () => {
    const exit = vi.fn()
    const denoExit = vi.fn()
    useHost({ versions, exit }, { exit: denoExit })

    expect(exitHostProcess(3)).toBe(true)
    expect(denoExit).toHaveBeenCalledExactlyOnceWith(3)
    expect(exit).not.toHaveBeenCalled()
  })

  it.each([
    ['a page', () => undefined],
    ['a page with a bundled process', () => ({})],
    ['an Electron renderer', () => ({ versions, type: 'renderer' })],
    [
      'a worker',
      () => {
        // globalThis counts as an instance of the stubbed scope.
        class Scope {
          static [Symbol.hasInstance](value: unknown): boolean {
            return value === globalThis
          }
        }
        vi.stubGlobal('WorkerGlobalScope', Scope)
        return { versions }
      },
    ],
  ])('has no process to exit in %s', (_, host) => {
    const exit = vi.fn()
    const process = host()
    useHost(process && { ...process, exit })

    expect(hasHostProcess()).toBe(false)
    expect(exitHostProcess(3)).toBe(false)
    expect(exit).not.toHaveBeenCalled()
  })

  it('has no Deno process to exit in a worker', () => {
    const exit = vi.fn()
    class Scope {
      static [Symbol.hasInstance](): boolean {
        return true
      }
    }
    vi.stubGlobal('WorkerGlobalScope', Scope)
    useHost(undefined, { exit })

    expect(exitHostProcess(3)).toBe(false)
    expect(exit).not.toHaveBeenCalled()
  })
})

describe('hostio isMainScript', () => {
  it('returns true when the runtime marks the module as main', () => {
    expect(
      isMainScript({
        main: true,
        url: 'file:///tmp/example.gs.ts',
      }),
    ).toBe(true)
  })

  it('matches process argv[1] against the module url', () => {
    delete (globalThis as any).Deno
    ;(globalThis as any).process = {
      argv: ['bun', './dist/app.gs.ts'],
      cwd: vi.fn(() => '/tmp/project'),
      getBuiltinModule: vi.fn(() => ({
        readSync: vi.fn(),
        writeSync: vi.fn(),
      })),
    }
    resetHostRuntimeForTests()

    expect(
      isMainScript({
        url: 'file:///tmp/project/dist/app.gs.ts',
      }),
    ).toBe(true)
  })

  it('returns false when the module was imported instead of executed', () => {
    delete (globalThis as any).Deno
    ;(globalThis as any).process = {
      argv: ['bun', './runner.ts'],
      cwd: vi.fn(() => '/tmp/project'),
      getBuiltinModule: vi.fn(() => ({
        readSync: vi.fn(),
        writeSync: vi.fn(),
      })),
    }
    resetHostRuntimeForTests()

    expect(
      isMainScript({
        url: 'file:///tmp/project/dist/app.gs.ts',
      }),
    ).toBe(false)
  })
})
