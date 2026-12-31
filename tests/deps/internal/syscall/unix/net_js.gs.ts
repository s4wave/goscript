// Generated file based on net_js.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syscall from "@goscript/syscall/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/syscall/index.js"

export function RecvfromInet4(fd: number, p: $.Slice<number>, flags: number, _from: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): [number, $.GoError] {
	return [0, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
}

export function RecvfromInet6(fd: number, p: $.Slice<number>, flags: number, _from: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): [number, $.GoError] {
	let n = 0
	let err: $.GoError = null! as $.GoError
	return [0, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
}

export function SendtoInet4(fd: number, p: $.Slice<number>, flags: number, to: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): $.GoError {
	let err: $.GoError = null! as $.GoError
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function SendtoInet6(fd: number, p: $.Slice<number>, flags: number, to: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): $.GoError {
	let err: $.GoError = null! as $.GoError
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function SendmsgNInet4(fd: number, p: $.Slice<number>, oob: $.Slice<number>, to: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null, flags: number): [number, $.GoError] {
	let n = 0
	let err: $.GoError = null! as $.GoError
	return [0, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
}

export function SendmsgNInet6(fd: number, p: $.Slice<number>, oob: $.Slice<number>, to: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null, flags: number): [number, $.GoError] {
	let n = 0
	let err: $.GoError = null! as $.GoError
	return [0, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
}

export function RecvmsgInet4(fd: number, p: $.Slice<number>, oob: $.Slice<number>, flags: number, _from: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): [number, number, number, $.GoError] {
	let n = 0
	let oobn = 0
	let recvflags = 0
	let err: $.GoError = null! as $.GoError
	return [0, 0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
}

export function RecvmsgInet6(fd: number, p: $.Slice<number>, oob: $.Slice<number>, flags: number, _from: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): [number, number, number, $.GoError] {
	let n = 0
	let oobn = 0
	let recvflags = 0
	let err: $.GoError = null! as $.GoError
	return [0, 0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["target", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}
