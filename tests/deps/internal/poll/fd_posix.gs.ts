// Generated file based on fd_posix.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as io from "@goscript/io/index.js"
import * as syscall from "@goscript/syscall/index.js"
import type * as time from "@goscript/time/index.js"
import type * as __goscript_fd_fsync_posix from "./fd_fsync_posix.gs.ts"
import type * as __goscript_fd_mutex from "./fd_mutex.gs.ts"
import type * as __goscript_fd_poll_js from "./fd_poll_js.gs.ts"
import type * as __goscript_fd_unix from "./fd_unix.gs.ts"
import type * as __goscript_fd_unixjs from "./fd_unixjs.gs.ts"
import "@goscript/io/index.js"
import "@goscript/syscall/index.js"

export async function ignoringEINTR(fn: (() => $.GoError | globalThis.Promise<$.GoError>) | null): globalThis.Promise<$.GoError> {
	while (true) {
		let err = (__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		if (!$.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))) {
			return err
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function ignoringEINTR2(__typeArgs: $.GenericTypeArgs | undefined, fn: (() => [any, $.GoError] | globalThis.Promise<[any, $.GoError]>) | null): globalThis.Promise<[any, $.GoError]> {
	while (true) {
		let [v, err] = ((__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [any, $.GoError])
		if (!$.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))) {
			return [$.copyElement(v), err]
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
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

var __goscriptAwait: any
