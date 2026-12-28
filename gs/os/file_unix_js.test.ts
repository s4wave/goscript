import { afterEach, describe, expect, it, vi } from 'vitest'

import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'

import { NewFile, Stderr, Stdin, Stdout } from './file_unix_js.gs.js'
import { ErrClosed } from './error.gs.js'
import { restoreHostGlobalsForTests } from '@goscript/builtin/hostio.js'
import { createHostFile, resetHostRuntimeForTests } from './types_js.gs.js'

afterEach(() => {
  restoreHostGlobalsForTests()
})

describe('os stdio', () => {
  it('exports standard file descriptors', async () => {
    expect(Stdin).not.toBeNull()
    expect(Stdout).not.toBeNull()
    expect(Stderr).not.toBeNull()
    expect(Stdin!.Fd()).toBe(0)
    expect(Stdout!.Fd()).toBe(1)
    expect(Stderr!.Fd()).toBe(2)
  })

  it('uses Deno sync stdio when available', async () => {
    const stdoutWriteSync = vi.fn((buffer: Uint8Array) => buffer.length)
    const stdinReadSync = vi.fn((buffer: Uint8Array) => {
      buffer.set([1, 2, 3], 0)
      return 3
    })

    ;(globalThis as any).Deno = {
      stderr: { writeSync: vi.fn((buffer: Uint8Array) => buffer.length) },
      stdin: { readSync: stdinReadSync },
      stdout: { writeSync: stdoutWriteSync },
    }
    delete (globalThis as any).process
    resetHostRuntimeForTests()

    const input = NewFile(0, 'stdin')
    const output = NewFile(1, 'stdout')
    const readBuf = new Uint8Array(4)

    const [readN, readErr] = await input!.Read(readBuf)
    expect(readN).toBe(3)
    expect(readErr).toBeNull()
    expect(Array.from(readBuf.slice(0, 3))).toEqual([1, 2, 3])

    const writeBuf = new Uint8Array([4, 5, 6])
    const [writeN, writeErr] = await output!.Write(writeBuf)
    expect(writeN).toBe(3)
    expect(writeErr).toBeNull()
    expect(stdoutWriteSync).toHaveBeenCalledTimes(1)
    expect(stdoutWriteSync).toHaveBeenCalledWith(writeBuf)
  })

  it('uses process builtin fs sync stdio when Deno is unavailable', async () => {
    const readSync = vi.fn(
      (
        _fd: number,
        buffer: Uint8Array,
        _offset?: number,
        _length?: number,
        _position?: number | null,
      ) => {
        buffer.set([7, 8], 0)
        return 2
      },
    )
    const writeSync = vi.fn(
      (
        _fd: number,
        _buffer: Uint8Array,
        _offset?: number,
        length?: number,
        _position?: number | null,
      ) => length ?? 0,
    )

    delete (globalThis as any).Deno
    ;(globalThis as any).process = {
      getBuiltinModule: vi.fn(() => ({
        readSync,
        writeSync,
      })),
    }
    resetHostRuntimeForTests()

    const input = NewFile(0, 'stdin')
    const output = NewFile(1, 'stdout')
    const readBuf = new Uint8Array(2)

    const [readN, readErr] = await input!.Read(readBuf)
    expect(readN).toBe(2)
    expect(readErr).toBeNull()
    expect(Array.from(readBuf)).toEqual([7, 8])

    const writeBuf = new Uint8Array([9, 10, 11, 12])
    const [writeN, writeErr] = await output!.Write(writeBuf)
    expect(writeN).toBe(4)
    expect(writeErr).toBeNull()
    expect(writeSync).toHaveBeenCalledTimes(1)
  })

  it('writes stderr to console.log in browser-like hosts', async () => {
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {})
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    delete (globalThis as any).Deno
    delete (globalThis as any).process
    resetHostRuntimeForTests()

    try {
      const stderr = NewFile(2, 'stderr')!
      const [writeN, writeErr] = await stderr.Write(
        new TextEncoder().encode('err\n'),
      )

      expect(writeN).toBe(4)
      expect(writeErr).toBeNull()
      expect(consoleLog).toHaveBeenCalledWith('err')
      expect(consoleError).not.toHaveBeenCalled()
    } finally {
      consoleLog.mockRestore()
      consoleError.mockRestore()
    }
  })

  it('falls back to process builtin fs when Deno lacks sync stdio', async () => {
    const readSync = vi.fn(
      (
        _fd: number,
        buffer: Uint8Array,
        _offset?: number,
        _length?: number,
        _position?: number | null,
      ) => {
        buffer.set([5, 6], 0)
        return 2
      },
    )
    const writeSync = vi.fn(
      (
        _fd: number,
        _buffer: Uint8Array,
        _offset?: number,
        length?: number,
        _position?: number | null,
      ) => length ?? 0,
    )

    ;(globalThis as any).Deno = {
      stdin: {},
      stdout: {},
    }
    ;(globalThis as any).process = {
      getBuiltinModule: vi.fn(() => ({
        readSync,
        writeSync,
      })),
    }
    resetHostRuntimeForTests()

    const input = NewFile(0, 'stdin')
    const output = NewFile(1, 'stdout')
    const readBuf = new Uint8Array(2)

    const [readN, readErr] = await input!.Read(readBuf)
    expect(readN).toBe(2)
    expect(readErr).toBeNull()
    expect(Array.from(readBuf)).toEqual([5, 6])

    const [writeN, writeErr] = await output!.Write(new Uint8Array([7, 8, 9]))
    expect(writeN).toBe(3)
    expect(writeErr).toBeNull()
    expect(writeSync).toHaveBeenCalledTimes(1)
  })

  it('returns EOF on zero-byte reads and ErrClosed after Close', async () => {
    const stdinReadSync = vi.fn(() => 0)

    ;(globalThis as any).Deno = {
      stdin: { readSync: stdinReadSync },
    }
    delete (globalThis as any).process
    resetHostRuntimeForTests()

    const input = NewFile(0, 'stdin')!
    const [readN, readErr] = await input.Read(new Uint8Array(1))
    expect(readN).toBe(0)
    expect(readErr).toBe(io.EOF)

    expect(await input.Close()).toBeNull()
    const [closedN, closedErr] = await input.Read(new Uint8Array(1))
    expect(closedN).toBe(0)
    expect(closedErr?.Error()).toBe('read stdin: file already closed')
    expect(errors.Is(closedErr, ErrClosed)).toBe(true)
  })

  it('seeks in a file of Node by giving the position of each access', async () => {
    // The file is an array of bytes, and null stands for its own position.
    const data = new TextEncoder().encode('0123456789')
    const positions: (number | null)[] = []
    delete (globalThis as any).Deno
    const access = (position: number | null) => {
      positions.push(position)
      return position ?? 0
    }
    const nodeFS = {
      fstatSync: () => ({ isDirectory: () => false, size: data.length }),
      readSync: (
        _fd: number,
        b: Uint8Array,
        off: number,
        n: number,
        position: number | null,
      ) => {
        const part = data.subarray(access(position)).subarray(0, n)
        b.set(part, off)
        return part.length
      },
      writeSync: (
        _fd: number,
        b: Uint8Array,
        off: number,
        n: number,
        position: number | null,
      ) => {
        data.set(b.subarray(off, off + n), access(position))
        return n
      },
    }
    ;(globalThis as any).process = {
      versions: { node: '24.0.0' },
      getBuiltinModule: () => nodeFS,
    }
    resetHostRuntimeForTests()

    const f = createHostFile('f', 9)
    const b = new Uint8Array(4)
    const text = () => new TextDecoder().decode(b)
    expect(await f.Read(b)).toEqual([4, null])
    expect(positions).toEqual([null])

    // From the first Seek on, reads and writes give their position.
    expect(await f.Seek(1n, io.SeekCurrent)).toEqual([5n, null])
    expect(await f.Read(b)).toEqual([4, null])
    expect(text()).toBe('5678')
    expect(await f.Seek(-4n, io.SeekEnd)).toEqual([6n, null])
    expect(await f.WriteString('ab')).toEqual([2, null])
    expect(await f.Seek(4n, io.SeekStart)).toEqual([4n, null])
    expect(await f.Read(b)).toEqual([4, null])
    expect(text()).toBe('45ab')
    expect(positions).toEqual([null, 5, 6, 4])

    // ReadAt fills its buffer or returns io.EOF.
    expect(await f.ReadAt(b, 8n)).toEqual([2, io.EOF])
    const [, err] = await f.Seek(-1n, io.SeekStart)
    expect(err?.Error()).toBe('seek f: invalid argument')
    const [, readErr] = await f.ReadAt(b, -1n)
    expect(readErr?.Error()).toBe('readat f: negative offset')
  })

  it('retries short writes until the full buffer is written', async () => {
    const writeSync = vi
      .fn<(buffer: Uint8Array) => number>()
      .mockImplementationOnce((_buffer: Uint8Array) => 2)
      .mockImplementationOnce((buffer: Uint8Array) => buffer.length)

    ;(globalThis as any).Deno = {
      stdout: { writeSync },
    }
    delete (globalThis as any).process
    resetHostRuntimeForTests()

    const output = NewFile(1, 'stdout')!
    const [writeN, writeErr] = await output.Write(
      new Uint8Array([1, 2, 3, 4, 5]),
    )
    expect(writeN).toBe(5)
    expect(writeErr).toBeNull()
    expect(writeSync).toHaveBeenCalledTimes(2)
    expect(Array.from(writeSync.mock.calls[1][0])).toEqual([3, 4, 5])
  })

  it('prefers direct handle read and write methods when available', async () => {
    const handle = {
      readSync: vi.fn((buffer: Uint8Array) => {
        buffer.set([11, 12, 13], 0)
        return 3
      }),
      writeSync: vi
        .fn<(buffer: Uint8Array) => number>()
        .mockImplementationOnce((_buffer: Uint8Array) => 1)
        .mockImplementationOnce((buffer: Uint8Array) => buffer.length),
    }

    const file = createHostFile('host-file', 99, handle)
    const readBuf = new Uint8Array(4)

    const [readN, readErr] = await file.Read(readBuf)
    expect(readN).toBe(3)
    expect(readErr).toBeNull()
    expect(Array.from(readBuf.slice(0, 3))).toEqual([11, 12, 13])

    const [writeN, writeErr] = await file.Write(new Uint8Array([21, 22, 23]))
    expect(writeN).toBe(3)
    expect(writeErr).toBeNull()
    expect(handle.writeSync).toHaveBeenCalledTimes(2)
    expect(Array.from(handle.writeSync.mock.calls[1][0])).toEqual([22, 23])
  })

  it('supports ReadAt and WriteAt on process fs descriptors', async () => {
    const readSync = vi.fn(
      (
        _fd: number,
        buffer: Uint8Array,
        offset?: number,
        length?: number,
        position?: number | null,
      ) => {
        expect(offset).toBe(0)
        expect(length).toBe(3)
        expect(position).toBe(5)
        buffer.set([31, 32, 33], 0)
        return 3
      },
    )
    const writeSync = vi.fn(
      (
        _fd: number,
        _buffer: Uint8Array,
        offset?: number,
        length?: number,
        position?: number | null,
      ) => {
        expect(offset).toBe(0)
        expect(length).toBe(2)
        expect(position).toBe(8)
        return length ?? 0
      },
    )

    delete (globalThis as any).Deno
    ;(globalThis as any).process = {
      getBuiltinModule: vi.fn(() => ({
        readSync,
        writeSync,
      })),
    }
    resetHostRuntimeForTests()

    const file = createHostFile('descriptor-file', 7)
    const buf = new Uint8Array(3)

    const [readN, readErr] = await file.ReadAt(buf, 5n)
    expect(readN).toBe(3)
    expect(readErr).toBeNull()
    expect(Array.from(buf)).toEqual([31, 32, 33])

    const [writeN, writeErr] = await file.WriteAt(new Uint8Array([41, 42]), 8n)
    expect(writeN).toBe(2)
    expect(writeErr).toBeNull()
    expect(readSync).toHaveBeenCalledTimes(1)
    expect(writeSync).toHaveBeenCalledTimes(1)
  })

  it('copies from File without recursing through io.Copy', async () => {
    const readSync = vi
      .fn<(buffer: Uint8Array) => number>()
      .mockImplementationOnce((buffer) => {
        buffer.set([65, 66, 67], 0)
        return 3
      })
      .mockImplementationOnce(() => 0)

    const file = createHostFile('descriptor-file', 7, { readSync })
    const chunks: number[] = []
    const writer = {
      Write(p: Uint8Array): [number, null] {
        chunks.push(...Array.from(p))
        return [p.length, null]
      },
    }

    const [n, err] = await io.Copy(writer, file)

    expect(err).toBeNull()
    expect(n).toBe(3n)
    expect(Buffer.from(chunks).toString('utf8')).toBe('ABC')
  })

  it('copies into File without recursing through io.Copy', async () => {
    const writes: number[] = []
    const writeSync = vi.fn((buffer: Uint8Array) => {
      writes.push(...Array.from(buffer))
      return buffer.length
    })

    let sent = false
    const reader = {
      Read(p: Uint8Array): [number, typeof io.EOF | null] {
        if (sent) {
          return [0, io.EOF]
        }
        sent = true
        p.set([88, 89, 90], 0)
        return [3, null]
      },
    }
    const file = createHostFile('descriptor-file', 7, { writeSync })

    const [n, err] = await io.Copy(file, reader)

    expect(err).toBeNull()
    expect(n).toBe(3n)
    expect(Buffer.from(writes).toString('utf8')).toBe('XYZ')
  })
})
