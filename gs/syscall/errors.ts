import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import * as oserror from '@goscript/internal/oserror/index.js'
import { Errno } from './types.js'

export function Errno_Error(errno: Errno): string {
  return errnoTexts[errno] ?? `errno ${errno}`
}

// Errno_Is reports whether an error number is one of those that the error
// target of package os stands for.
export function Errno_Is(errno: Errno, target: $.GoError): boolean {
  switch (target) {
    case oserror.ErrPermission:
      return errno === EACCES || errno === EPERM
    case oserror.ErrExist:
      return errno === EEXIST || errno === ENOTEMPTY
    case oserror.ErrNotExist:
      return errno === ENOENT
    case errors.ErrUnsupported:
      return errno === ENOSYS || errno === ENOTSUP || errno === EOPNOTSUPP
    default:
      return false
  }
}

export function Errno_Temporary(errno: Errno): boolean {
  return errno === EINTR || errno === EMFILE || Errno_Timeout(errno)
}

export function Errno_Timeout(errno: Errno): boolean {
  return errno === EAGAIN || errno === ETIMEDOUT
}

const errnoType = $.basicType('uintptr', 'syscall.Errno')
const errnoMethods = {
  Error: Errno_Error,
  Is: Errno_Is,
  Temporary: Errno_Temporary,
  Timeout: Errno_Timeout,
}
const bool = $.basicType('bool')
const errnoSignatures = [
  $.methodSignature('Error', [], [$.basicType('string')]),
  $.methodSignature('Is', ['error'], [bool]),
  $.methodSignature('Temporary', [], [bool]),
  $.methodSignature('Timeout', [], [bool]),
]
$.registerNamedValueType('syscall.Errno', errnoMethods, errnoSignatures)

// errnoError returns an error number as the error interface holds it.
export function errnoError(errno: Errno): Exclude<$.GoError, null> {
  return $.namedValueInterfaceValue(
    errno,
    'syscall.Errno',
    errnoMethods,
    errnoType,
    errnoSignatures,
  )
}

export const EPERM: Errno = 1
export const ENOENT: Errno = 2
export const ESRCH: Errno = 3
export const EINTR: Errno = 4
export const EIO: Errno = 5
export const ENXIO: Errno = 6
export const E2BIG: Errno = 7
export const ENOEXEC: Errno = 8
export const EBADF: Errno = 9
export const ECHILD: Errno = 10
export const EAGAIN: Errno = 11
export const ENOMEM: Errno = 12
export const EACCES: Errno = 13
export const EFAULT: Errno = 14
export const EBUSY: Errno = 16
export const EEXIST: Errno = 17
export const EXDEV: Errno = 18
export const ENODEV: Errno = 19
export const ENOTDIR: Errno = 20
export const EISDIR: Errno = 21
export const EINVAL: Errno = 22
export const ENFILE: Errno = 23
export const EMFILE: Errno = 24
export const ENOTTY: Errno = 25
export const EFBIG: Errno = 27
export const ENOSPC: Errno = 28
export const ESPIPE: Errno = 29
export const EROFS: Errno = 30
export const EMLINK: Errno = 31
export const EPIPE: Errno = 32
export const EDOM: Errno = 33
export const ERANGE: Errno = 34
export const EDEADLK: Errno = 35
export const ENAMETOOLONG: Errno = 36
export const ENOLCK: Errno = 37
export const ENOSYS: Errno = 38
export const ENOTSUP: Errno = 95
export const ENOTEMPTY: Errno = 39
export const ELOOP: Errno = 40
export const ENOMSG: Errno = 42
export const EIDRM: Errno = 43
export const ECHRNG: Errno = 44
export const EL2NSYNC: Errno = 45
export const EL3HLT: Errno = 46
export const EL3RST: Errno = 47
export const ELNRNG: Errno = 48
export const EUNATCH: Errno = 49
export const ENOCSI: Errno = 50
export const EL2HLT: Errno = 51
export const EBADE: Errno = 52
export const EBADR: Errno = 53
export const EXFULL: Errno = 54
export const ENOANO: Errno = 55
export const EBADRQC: Errno = 56
export const EBADSLT: Errno = 57
export const EBFONT: Errno = 59
export const ENOSTR: Errno = 60
export const ENODATA: Errno = 61
export const ETIME: Errno = 62
export const ENOSR: Errno = 63
export const ENONET: Errno = 64
export const ENOPKG: Errno = 65
export const EREMOTE: Errno = 66
export const ENOLINK: Errno = 67
export const EADV: Errno = 68
export const ESRMNT: Errno = 69
export const ECOMM: Errno = 70
export const EPROTO: Errno = 71
export const EMULTIHOP: Errno = 72
export const EDOTDOT: Errno = 73
export const EBADMSG: Errno = 74
export const EOVERFLOW: Errno = 75
export const ENOTUNIQ: Errno = 76
export const EBADFD: Errno = 77
export const EREMCHG: Errno = 78
export const ELIBACC: Errno = 79
export const ELIBBAD: Errno = 80
export const ELIBSCN: Errno = 81
export const ELIBMAX: Errno = 82
export const ELIBEXEC: Errno = 83
export const EILSEQ: Errno = 84
export const EUSERS: Errno = 87
export const ENOTSOCK: Errno = 88
export const EDESTADDRREQ: Errno = 89
export const EMSGSIZE: Errno = 90
export const EPROTOTYPE: Errno = 91
export const ENOPROTOOPT: Errno = 92
export const EPROTONOSUPPORT: Errno = 93
export const ESOCKTNOSUPPORT: Errno = 94
export const EOPNOTSUPP: Errno = 95
export const EPFNOSUPPORT: Errno = 96
export const EAFNOSUPPORT: Errno = 97
export const EADDRINUSE: Errno = 98
export const EADDRNOTAVAIL: Errno = 99
export const ENETDOWN: Errno = 100
export const ENETUNREACH: Errno = 101
export const ENETRESET: Errno = 102
export const ECONNABORTED: Errno = 103
export const ECONNRESET: Errno = 104
export const ENOBUFS: Errno = 105
export const EISCONN: Errno = 106
export const ENOTCONN: Errno = 107
export const ESHUTDOWN: Errno = 108
export const ETOOMANYREFS: Errno = 109
export const ETIMEDOUT: Errno = 110
export const ECONNREFUSED: Errno = 111
export const EHOSTDOWN: Errno = 112
export const EHOSTUNREACH: Errno = 113
export const EALREADY: Errno = 114
export const EDQUOT: Errno = 122

// errnoTexts holds the text of each error number.
const errnoTexts: Record<number, string> = {
  1: 'operation not permitted',
  2: 'no such file or directory',
  3: 'no such process',
  4: 'interrupted system call',
  5: 'I/O error',
  6: 'no such device or address',
  7: 'argument list too long',
  8: 'exec format error',
  9: 'bad file number',
  10: 'no child processes',
  11: 'try again',
  12: 'out of memory',
  13: 'permission denied',
  14: 'bad address',
  16: 'device or resource busy',
  17: 'file exists',
  18: 'cross-device link',
  19: 'no such device',
  20: 'not a directory',
  21: 'is a directory',
  22: 'invalid argument',
  23: 'file table overflow',
  24: 'too many open files',
  25: 'not a typewriter',
  27: 'file too large',
  28: 'no space left on device',
  29: 'illegal seek',
  30: 'read-only file system',
  31: 'too many links',
  32: 'broken pipe',
  33: 'math arg out of domain of func',
  34: 'result too large',
  35: 'deadlock condition',
  36: 'file name too long',
  37: 'no record locks available',
  38: 'function not implemented',
  39: 'directory not empty',
  40: 'too many symbolic links',
  42: 'no message of desired type',
  43: 'identifier removed',
  44: 'channel number out of range',
  45: 'level 2 not synchronized',
  46: 'level 3 halted',
  47: 'level 3 reset',
  48: 'link number out of range',
  49: 'protocol driver not attached',
  50: 'no CSI structure available',
  51: 'level 2 halted',
  52: 'invalid exchange',
  53: 'invalid request descriptor',
  54: 'exchange full',
  55: 'no anode',
  56: 'invalid request code',
  57: 'invalid slot',
  59: 'bad font file fmt',
  60: 'device not a stream',
  61: 'no data (for no delay io)',
  62: 'timer expired',
  63: 'out of streams resources',
  64: 'machine is not on the network',
  65: 'package not installed',
  66: 'the object is remote',
  67: 'the link has been severed',
  68: 'advertise error',
  69: 'srmount error',
  70: 'communication error on send',
  71: 'protocol error',
  72: 'multihop attempted',
  73: 'cross mount point (not really error)',
  74: 'trying to read unreadable message',
  75: 'value too large for defined data type',
  76: 'given log. name not unique',
  77: 'f.d. invalid for this operation',
  78: 'remote address changed',
  79: "can't access a needed shared lib",
  80: 'accessing a corrupted shared lib',
  81: '.lib section in a.out corrupted',
  82: 'attempting to link in too many libs',
  83: 'attempting to exec a shared library',
  84: 'illegal byte sequence',
  87: 'too many users',
  88: 'socket operation on non-socket',
  89: 'destination address required',
  90: 'message too long',
  91: 'protocol wrong type for socket',
  92: 'protocol not available',
  93: 'unknown protocol',
  94: 'socket type not supported',
  95: 'operation not supported',
  96: 'protocol family not supported',
  97: 'address family not supported by protocol family',
  98: 'address already in use',
  99: 'address not available',
  100: 'network interface is not configured',
  101: 'network is unreachable',
  102: 'network dropped connection because of reset',
  103: 'connection aborted',
  104: 'connection reset by peer',
  105: 'no buffer space available',
  106: 'socket is already connected',
  107: 'socket is not connected',
  108: "can't send after socket shutdown",
  109: 'too many references: cannot splice',
  110: 'connection timed out',
  111: 'connection refused',
  112: 'host is down',
  113: 'host is unreachable',
  114: 'socket already connected',
  122: 'quota exceeded',
}
