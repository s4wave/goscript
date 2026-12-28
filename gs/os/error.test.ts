import { describe, expect, it } from 'vitest'

import {
  ErrNotExist,
  IsExist,
  IsNotExist,
  IsPermission,
  NewSyscallError,
  PathError,
  SyscallError,
} from './error.gs.js'
import { newHostError } from './types_js.gs.js'

function hostError(code: string): Error {
  return Object.assign(new Error(code), { code })
}

describe('os error classification', () => {
  it('preserves syscall details and an asynchronous underlying error', async () => {
    // Wrap the actual supplied object without formatting it during construction.
    const inner = { Error: async () => 'deadline' }
    const wrapped = NewSyscallError('connect', inner)
    expect(wrapped).toBeInstanceOf(SyscallError)

    // The wrapper retains its fields and awaits its underlying message.
    const details = wrapped as SyscallError
    expect(details.Syscall).toBe('connect')
    expect(details.Unwrap()).toBe(inner)
    expect(await details.Error()).toBe('connect: deadline')
    expect(NewSyscallError('connect', null)).toBeNull()
  })

  it('unwraps path errors before comparing sentinel errors', () => {
    const err = new PathError({
      Err: ErrNotExist,
      Op: 'open',
      Path: 'missing',
    })

    expect(IsNotExist(err)).toBe(true)
    expect(IsExist(err)).toBe(false)
  })

  it('recognizes host filesystem error codes', () => {
    // Translate the host's missing, existing and permission error codes.
    expect(IsNotExist(newHostError(hostError('ENOENT')))).toBe(true)
    expect(IsNotExist(newHostError(hostError('ENOTDIR')))).toBe(false)
    expect(IsExist(newHostError(hostError('EEXIST')))).toBe(true)
    expect(IsPermission(newHostError(hostError('EACCES')))).toBe(true)
    expect(IsPermission(newHostError(hostError('EPERM')))).toBe(true)
  })

  it('names the operation and the paths of a host error as Go does', () => {
    // Node names its system call, the path and the error code.
    const err = (syscall: string) =>
      Object.assign(hostError('ENOENT'), { syscall, path: '/x' })
    const open = newHostError(err('open'))
    expect(open).toBeInstanceOf(PathError)
    expect(open?.Error()).toBe('open /x: no such file or directory')
    expect(newHostError(err('scandir'))?.Error()).toMatch(/^open \/x: /)
    expect(newHostError(err('unlink'))?.Error()).toMatch(/^remove \/x: /)
    expect(newHostError(err('rename'), 'rename', '/x', '/y')?.Error()).toBe(
      'rename /x /y: no such file or directory',
    )

    // Another host gives a code or a message alone.
    expect(newHostError(hostError('EACCES'), 'stat', '/x')?.Error()).toBe(
      'stat /x: permission denied',
    )
    expect(newHostError(new Error('odd'), 'stat', '/x')?.Error()).toBe(
      'stat /x: odd',
    )
    expect(newHostError(hostError('EIO'))?.Error()).toBe('I/O error')
  })

  it('does not treat unrelated host errors as filesystem sentinels', () => {
    expect(IsNotExist(newHostError(hostError('EIO')))).toBe(false)
    expect(IsExist(newHostError(hostError('EIO')))).toBe(false)
    expect(IsPermission(newHostError(hostError('EIO')))).toBe(false)
  })
})
