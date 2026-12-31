// Generated file based on sockopt_fake.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import type * as os from "@goscript/os/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import type * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import type * as __goscript_net from "./net.gs.ts"
import * as __goscript_net_fake from "./net_fake.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import "@goscript/syscall/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "./net_fake.gs.ts"

export function setDefaultSockopts(s: number, family: number, sotype: number, ipv6only: boolean): $.GoError {
	return null
}

export function setDefaultListenerSockopts(s: number): $.GoError {
	return null
}

export function setDefaultMulticastSockopts(s: number): $.GoError {
	return null
}

export async function setReadBuffer(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, bytes: number): globalThis.Promise<$.GoError> {
	const fd$: __goscript_fd_fake.netFD = fd == null ? $.pointerTarget<__goscript_fd_fake.netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<__goscript_fd_fake.netFD>(fd)
	if ((fd$ as __goscript_fd_fake.netFD).fakeNetFD != null) {
		return __goscript_net_fake.fakeNetFD.prototype.setReadBuffer.call((fd$ as __goscript_fd_fake.netFD).fakeNetFD, bytes)
	}
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function setWriteBuffer(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, bytes: number): $.GoError {
	const fd$: __goscript_fd_fake.netFD = fd == null ? $.pointerTarget<__goscript_fd_fake.netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<__goscript_fd_fake.netFD>(fd)
	if ((fd$ as __goscript_fd_fake.netFD).fakeNetFD != null) {
		return __goscript_net_fake.fakeNetFD.prototype.setWriteBuffer.call((fd$ as __goscript_fd_fake.netFD).fakeNetFD, bytes)
	}
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function setKeepAlive(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, keepalive: boolean): $.GoError {
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export async function setLinger(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, sec: number): globalThis.Promise<$.GoError> {
	const fd$: __goscript_fd_fake.netFD = fd == null ? $.pointerTarget<__goscript_fd_fake.netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<__goscript_fd_fake.netFD>(fd)
	if ((fd$ as __goscript_fd_fake.netFD).fakeNetFD != null) {
		return __goscript_net_fake.fakeNetFD.prototype.setLinger.call((fd$ as __goscript_fd_fake.netFD).fakeNetFD, sec)
	}
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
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
