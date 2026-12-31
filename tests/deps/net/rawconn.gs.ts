// Generated file based on rawconn.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as syscall from "@goscript/syscall/index.js"
import type * as os from "@goscript/os/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import type * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import "@goscript/internal/poll/index.js"
import "@goscript/syscall/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"

export class rawConn {
	public declare fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null

	constructor(__goscriptValue?: boolean, fd$?: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null) {
		this.fd = fd$ ?? (null! as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): rawConn {
		return new rawConn(true, this.fd)
	}

	public __goscriptAssign(source: rawConn): this {
		this.fd = source.fd
		return this
	}

	public async Control(f: ((_p0: number) => void) | null): globalThis.Promise<$.GoError> {
		const c: rawConn | $.VarRef<rawConn> | null = this;
		const c$: rawConn = c == null ? $.pointerTarget<rawConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<rawConn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as rawConn).ok() : rawConn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		let err = await poll.FD.prototype.RawControl.call($.fieldRef($.pointedPart<__goscript_fd_fake.netFD>((c$ as rawConn).fd), "pfd"), f)
		runtime.KeepAlive($.interfaceValue((c$ as rawConn).fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "raw-control", $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return err
	}

	public Network(): poll.String {
		const c: rawConn | $.VarRef<rawConn> | null = this;
		return $.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<rawConn>(c).fd).net
	}

	public PollFD(): poll.FD | $.VarRef<poll.FD> | null {
		const c: rawConn | $.VarRef<rawConn> | null = this;
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as rawConn).ok() : rawConn.prototype.ok.call(c))) {
			return null
		}
		return $.fieldRef($.pointedPart<__goscript_fd_fake.netFD>($.pointerValue<rawConn>(c).fd), "pfd")
	}

	public async Read(f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): globalThis.Promise<$.GoError> {
		const c: rawConn | $.VarRef<rawConn> | null = this;
		const c$: rawConn = c == null ? $.pointerTarget<rawConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<rawConn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as rawConn).ok() : rawConn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		let err = await poll.FD.prototype.RawRead.call($.fieldRef($.pointedPart<__goscript_fd_fake.netFD>((c$ as rawConn).fd), "pfd"), f)
		runtime.KeepAlive($.interfaceValue((c$ as rawConn).fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "raw-read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return err
	}

	public async Write(f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): globalThis.Promise<$.GoError> {
		const c: rawConn | $.VarRef<rawConn> | null = this;
		const c$: rawConn = c == null ? $.pointerTarget<rawConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<rawConn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as rawConn).ok() : rawConn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		let err = await poll.FD.prototype.RawWrite.call($.fieldRef($.pointedPart<__goscript_fd_fake.netFD>((c$ as rawConn).fd), "pfd"), f)
		runtime.KeepAlive($.interfaceValue((c$ as rawConn).fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "raw-write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as rawConn).fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return err
	}

	public ok(): boolean {
		const c: rawConn | $.VarRef<rawConn> | null = this;
		return (c != null) && ($.pointerValue<rawConn>(c).fd != null)
	}

	static __typeInfo = $.registerStructType(
		"net.rawConn",
		() => new rawConn(),
		() => [{ name: "Control", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string", "poll.String") }], pointerReceiver: true }, { name: "PollFD", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("poll.FD") }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		rawConn,
		() => [{ name: "fd", key: "fd", type: /* @__PURE__ */ $.pointerType("net.netFD") }]
	)
}

export class rawListener {
	public declare rawConn: rawConn

	constructor(__goscriptValue?: boolean, rawConn$?: rawConn) {
		this.rawConn = rawConn$ ?? new rawConn(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): rawListener {
		return new rawListener(true, this.rawConn.clone())
	}

	public __goscriptAssign(source: rawListener): this {
		this.rawConn.__goscriptAssign(source.rawConn)
		return this
	}

	public Read(_p0: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): $.GoError {
		const l: rawListener | $.VarRef<rawListener> | null = this;
		return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
	}

	public Write(_p0: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): $.GoError {
		const l: rawListener | $.VarRef<rawListener> | null = this;
		return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
	}

	public async Control(f: any): globalThis.Promise<any> {
		return await $.pointerValue<rawConn>(this.rawConn).Control(f)
	}

	public Network(): any {
		return $.pointerValue<rawConn>(this.rawConn).Network()
	}

	public PollFD(): any {
		return $.pointerValue<rawConn>(this.rawConn).PollFD()
	}

	public ok(): any {
		return $.pointerValue<rawConn>(this.rawConn).ok()
	}

	static __typeInfo = $.registerStructType(
		"net.rawListener",
		() => new rawListener(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Control", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string", "poll.String") }], pointerReceiver: true }, { name: "PollFD", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("poll.FD") }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		rawListener,
		() => [{ name: "rawConn", key: "rawConn", type: "net.rawConn", anonymous: true }]
	)
}

export function newRawConn(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null): rawConn | $.VarRef<rawConn> | null {
	return new rawConn(false, fd)
}

export function newRawListener(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null): rawListener | $.VarRef<rawListener> | null {
	return new rawListener(false, new rawConn(true, fd))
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
