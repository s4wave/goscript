// Generated file based on sockoptip_stub.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import type * as os from "@goscript/os/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import type * as __goscript__interface from "./interface.gs.ts"
import type * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import type * as __goscript_ip from "./ip.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import type * as __goscript_net from "./net.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import "@goscript/syscall/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"

export function setIPv4MulticastInterface(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null): $.GoError {
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function setIPv4MulticastLoopback(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, v: boolean): $.GoError {
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function joinIPv4Group(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null, ip: __goscript_ip.IP): $.GoError {
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function setIPv6MulticastInterface(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null): $.GoError {
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function setIPv6MulticastLoopback(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, v: boolean): $.GoError {
	return $.namedValueInterfaceValue<$.GoError>(syscall.ENOPROTOOPT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function joinIPv6Group(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null, ip: __goscript_ip.IP): $.GoError {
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
