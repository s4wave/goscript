// Generated file based on fd_unixjs.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as sync from "@goscript/sync/index.js"
import type * as time from "@goscript/time/index.js"
import type * as __goscript_fd_fsync_posix from "./fd_fsync_posix.gs.ts"
import type * as __goscript_fd_mutex from "./fd_mutex.gs.ts"
import type * as __goscript_fd_poll_js from "./fd_poll_js.gs.ts"
import type * as __goscript_fd_posix from "./fd_posix.gs.ts"
import type * as __goscript_fd_unix from "./fd_unix.gs.ts"
import * as __goscript_hook_unix from "./hook_unix.gs.ts"
import "@goscript/sync/index.js"
import "./hook_unix.gs.ts"

$.registerTypePackagePath("internal/poll", ["poll.SysFile"])

export class SysFile {
	// Writev cache.
	public declare iovecs: $.VarRef<$.Slice<syscall.Iovec>> | null

	constructor(__goscriptValue?: boolean, iovecs$?: $.VarRef<$.Slice<syscall.Iovec>> | null) {
		this.iovecs = iovecs$ ?? (null! as $.VarRef<$.Slice<syscall.Iovec>> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): SysFile {
		return new SysFile(true, this.iovecs)
	}

	public __goscriptAssign(source: SysFile): this {
		this.iovecs = source.iovecs
		return this
	}

	public async destroy(fd: number): globalThis.Promise<$.GoError> {
		const s: SysFile | $.VarRef<SysFile> | null = this;
		// We don't use ignoringEINTR here because POSIX does not define
		// whether the descriptor is closed if close returns EINTR.
		// If the descriptor is indeed closed, using a loop would race
		// with some other goroutine opening a new descriptor.
		// (The Linux kernel guarantees that it is closed on an EINTR error.)
		return __goscript_hook_unix.CloseFunc!(fd)
	}

	public init(): void {
		const s: SysFile | $.VarRef<SysFile> | null = this;
	}

	static __typeInfo = $.registerStructType(
		"poll.SysFile",
		() => new SysFile(),
		() => [{ name: "destroy", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "init", args: [], returns: [], pointerReceiver: true }],
		SysFile,
		() => [{ name: "iovecs", key: "iovecs", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType("syscall.Iovec")) }]
	)
}

export function dupCloseOnExecOld(fd: number): [number, string, $.GoError] {
	using __defer = new $.DisposableStack()
	$.pointerValue<sync.RWMutex>(syscall.ForkLock).RLock()
	const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.RWMutex).RUnlock() : sync.RWMutex.prototype.RUnlock.call($.pointerValue<sync.RWMutex>(__receiver))))($.varRef(syscall.ForkLock)), __goscriptStatic0(), "sync.(*RWMutex).RUnlock-fm")
	__defer.defer(() => { __goscriptDeferCallee0() })
	let [newfd, err] = syscall.Dup(fd)
	if (err != null) {
		return [-1, "dup", err]
	}
	syscall.CloseOnExec(newfd)
	return [newfd, "", null]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any
