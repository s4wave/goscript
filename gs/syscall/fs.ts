//nolint:shallow-module // Go stdlib syscall filesystem API
import * as $ from '@goscript/builtin/index.js'
import { RWMutex } from '@goscript/sync/index.js'
import { ENOSYS, errnoError } from './errors.js'
import type { Iovec, Sockaddr } from './types.js'

// errENOSYS is the error of a system call that the host doesn't have.
const errENOSYS = /* @__PURE__ */ errnoError(ENOSYS)

// Dirent structure with Reclen field.
export class Dirent {
  public Name: $.Bytes = new Uint8Array(0)
  public Reclen: number = 0
  constructor(init?: any) {
    if (init?.Name) this.Name = init.Name
    if (init?.Reclen) this.Reclen = init.Reclen
  }
}

// Stat_t mirrors the js/wasm Stat_t, so its int64 and uint64 fields are bigint.
export class Stat_t {
  public Dev: bigint = 0n
  public Ino: bigint = 0n
  public Mode: number = 0
  public Nlink: number = 0
  public Uid: number = 0
  public Gid: number = 0
  public Rdev: bigint = 0n
  public Size: bigint = 0n
  public Blksize: number = 0
  public Blocks: number = 0
  public Atime: bigint = 0n
  public Mtime: bigint = 0n
  public Ctime: bigint = 0n
  public AtimeNsec: bigint = 0n
  public MtimeNsec: bigint = 0n
  public CtimeNsec: bigint = 0n

  constructor(init?: any) {
    if (init) {
      Object.assign(this, init)
    }
  }

  public clone(): Stat_t {
    return new Stat_t(this)
  }
}

// Open Additional missing syscall functions.
export function Open(
  _path: string,
  _flag: number,
  _perm: number,
): [number, $.GoError] {
  return [-1, errENOSYS]
}

export function Sysctl(_name: string): [string, $.GoError] {
  return ['', errENOSYS]
}

export function Unlink(_path: string): $.GoError {
  return errENOSYS
}
export function Kill(_pid: number, _sig: number): $.GoError {
  return errENOSYS
}

export const ForkLock = new RWMutex()

export function Close(_fd: number): $.GoError {
  return null
}

export function CloseOnExec(_fd: number): void {}

export function SetNonblock(_fd: number, _nonblocking: boolean): $.GoError {
  return null
}

export function Fchdir(_fd: number): $.GoError {
  return errENOSYS
}

export function Fchmod(_fd: number, _mode: number): $.GoError {
  return errENOSYS
}

export function Fchown(_fd: number, _uid: number, _gid: number): $.GoError {
  return errENOSYS
}

export function Fstat(
  _fd: number,
  _stat: Stat_t | $.VarRef<Stat_t> | null,
): $.GoError {
  return errENOSYS
}

export function Fsync(_fd: number): $.GoError {
  return errENOSYS
}

export function Ftruncate(_fd: number, _length: bigint): $.GoError {
  return errENOSYS
}

export function Read(_fd: number, _b: $.Bytes | null): [number, $.GoError] {
  return [0, errENOSYS]
}

export function ReadDirent(
  _fd: number,
  _buf: $.Bytes | null,
): [number, $.GoError] {
  return [0, errENOSYS]
}

export function Pread(
  _fd: number,
  _b: $.Bytes | null,
  _offset: bigint,
): [number, $.GoError] {
  return [0, errENOSYS]
}

export function Pwrite(
  _fd: number,
  _b: $.Bytes | null,
  _offset: bigint,
): [number, $.GoError] {
  return [0, errENOSYS]
}

export function Seek(
  _fd: number,
  _offset: bigint,
  _whence: number,
): [bigint, $.GoError] {
  return [0n, errENOSYS]
}

export function Write(_fd: number, _b: $.Bytes | null): [number, $.GoError] {
  return [0, errENOSYS]
}

export function Dup(_fd: number): [number, $.GoError] {
  return [0, errENOSYS]
}

// Getpagesize returns the underlying system's memory page size.
export function Getpagesize(): number {
  // Return a standard page size for JavaScript environment
  // Most systems use 4096 bytes as the default page size
  return 4096
}

export function Socket(
  _domain: number,
  _typ: number,
  _proto: number,
): [number, $.GoError] {
  return [-1, errENOSYS]
}

export function Connect(_fd: number, _sa: Sockaddr | null): $.GoError {
  return errENOSYS
}

export function Listen(_fd: number, _backlog: number): $.GoError {
  return errENOSYS
}

export function Bind(_fd: number, _sa: Sockaddr | null): $.GoError {
  return errENOSYS
}

export function StopIO(_fd: number): $.GoError {
  return errENOSYS
}

export function Accept(_fd: number): [number, Sockaddr | null, $.GoError] {
  return [0, null, errENOSYS]
}

export function Recvfrom(
  _fd: number,
  _p: $.Bytes | null,
  _flags: number,
): [number, Sockaddr | null, $.GoError] {
  return [0, null, errENOSYS]
}

export function Sendto(
  _fd: number,
  _p: $.Bytes | null,
  _flags: number,
  _to: Sockaddr | null,
): $.GoError {
  return errENOSYS
}

export function Recvmsg(
  _fd: number,
  _p: $.Bytes | null,
  _oob: $.Bytes | null,
  _flags: number,
): [number, number, number, Sockaddr | null, $.GoError] {
  return [0, 0, 0, null, errENOSYS]
}

export function SendmsgN(
  _fd: number,
  _p: $.Bytes | null,
  _oob: $.Bytes | null,
  _to: Sockaddr | null,
  _flags: number,
): [number, $.GoError] {
  return [0, errENOSYS]
}

export function SetReadDeadline(_fd: number, _t: bigint): $.GoError {
  return errENOSYS
}

export function SetWriteDeadline(_fd: number, _t: bigint): $.GoError {
  return errENOSYS
}

export function Shutdown(_fd: number, _how: number): $.GoError {
  return errENOSYS
}

export function GetsockoptInt(
  _fd: number,
  _level: number,
  _opt: number,
): [number, $.GoError] {
  return [0, errENOSYS]
}

export function SetsockoptInt(
  _fd: number,
  _level: number,
  _opt: number,
  _value: number,
): $.GoError {
  return null
}

export function readv(
  _fd: number,
  _iovecs: $.Slice<Iovec> | null,
): [number, $.GoError] {
  return [0, errENOSYS]
}

export function writev(
  _fd: number,
  _iovecs: $.Slice<Iovec> | null,
): [number, $.GoError] {
  return [0, errENOSYS]
}
