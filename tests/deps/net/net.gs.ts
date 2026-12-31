// Generated file based on net.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as sync from "@goscript/sync/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/unsafe/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as __goscript_error_unix from "./error_unix.gs.ts"
import * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import * as __goscript_rlimit_js from "./rlimit_js.gs.ts"
import * as __goscript_sock_stub from "./sock_stub.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import * as __goscript_sockopt_fake from "./sockopt_fake.gs.ts"
import type * as __goscript_tcpsock from "./tcpsock.gs.ts"
import type * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import type * as __goscript_tcpsock_unix from "./tcpsock_unix.gs.ts"
import "@goscript/net/netip/index.js"
import "@goscript/slices/index.js"
import "@goscript/internal/bytealg/index.js"
import "@goscript/internal/godebug/index.js"
import "@goscript/internal/stringslite/index.js"
import "@goscript/io/fs/index.js"
import "@goscript/runtime/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/internal/nettrace/index.js"
import "@goscript/cmp/index.js"
import "@goscript/internal/strconv/index.js"
import "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import "@goscript/context/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/os/index.js"
import "@goscript/syscall/index.js"
import "@goscript/sync/atomic/index.js"
import "./fd_fake.gs.ts"

export type Addr = {
	Network(): string
	String(): string
}

$.registerInterfaceType(
	"net.Addr",
	null,
	() => [{ name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

export type Conn = {
	Close(): $.GoError | globalThis.Promise<$.GoError>
	LocalAddr(): Addr | null
	Read(b: $.Slice<number>): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
	RemoteAddr(): Addr | null
	SetDeadline(t: time.Time): $.GoError | globalThis.Promise<$.GoError>
	SetReadDeadline(t: time.Time): $.GoError | globalThis.Promise<$.GoError>
	SetWriteDeadline(t: time.Time): $.GoError | globalThis.Promise<$.GoError>
	Write(b: $.Slice<number>): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
}

$.registerInterfaceType(
	"net.Conn",
	null,
	() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }]
);

export type PacketConn = {
	Close(): $.GoError | globalThis.Promise<$.GoError>
	LocalAddr(): Addr | null
	ReadFrom(p: $.Slice<number>): [number, Addr | null, $.GoError] | globalThis.Promise<[number, Addr | null, $.GoError]>
	SetDeadline(t: time.Time): $.GoError | globalThis.Promise<$.GoError>
	SetReadDeadline(t: time.Time): $.GoError | globalThis.Promise<$.GoError>
	SetWriteDeadline(t: time.Time): $.GoError | globalThis.Promise<$.GoError>
	WriteTo(p: $.Slice<number>, addr: Addr | null): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
}

$.registerInterfaceType(
	"net.PacketConn",
	null,
	() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "net.Addr" }, { type: "error" }] }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }]
);

export type Listener = {
	Accept(): [Conn | null, $.GoError] | globalThis.Promise<[Conn | null, $.GoError]>
	Addr(): Addr | null
	Close(): $.GoError | globalThis.Promise<$.GoError>
}

$.registerInterfaceType(
	"net.Listener",
	null,
	() => [{ name: "Accept", args: [], returns: [{ type: "net.Conn" }, { type: "error" }] }, { name: "Addr", args: [], returns: [{ type: "net.Addr" }] }, { name: "Close", args: [], returns: [{ type: "error" }] }]
);

export type Error = {
	Error(): string | globalThis.Promise<string>
	Temporary(): boolean | globalThis.Promise<boolean>
	Timeout(): boolean | globalThis.Promise<boolean>
}

$.registerInterfaceType(
	"net.Error",
	null,
	() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }]
);

export type timeout = {
	Timeout(): boolean | globalThis.Promise<boolean>
}

$.registerInterfaceType(
	"net.timeout",
	null,
	() => [{ name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }]
);

export type temporary = {
	Temporary(): boolean | globalThis.Promise<boolean>
}

$.registerInterfaceType(
	"net.temporary",
	null,
	() => [{ name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }]
);

export type UnknownNetworkError = string

$.registerNamedValueType(
	"net.UnknownNetworkError",
	{Error: (receiver: any) => (UnknownNetworkError_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Temporary: (receiver: any) => (UnknownNetworkError_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (UnknownNetworkError_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])]
);

$.registerNamedValueType(
	"*net.UnknownNetworkError",
	{Error: (receiver: any) => (UnknownNetworkError_Error as any)($.pointerValue(receiver)), Temporary: (receiver: any) => (UnknownNetworkError_Temporary as any)($.pointerValue(receiver)), Timeout: (receiver: any) => (UnknownNetworkError_Timeout as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])]
);

export type InvalidAddrError = string

$.registerNamedValueType(
	"net.InvalidAddrError",
	{Error: (receiver: any) => (InvalidAddrError_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Temporary: (receiver: any) => (InvalidAddrError_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (InvalidAddrError_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])]
);

$.registerNamedValueType(
	"*net.InvalidAddrError",
	{Error: (receiver: any) => (InvalidAddrError_Error as any)($.pointerValue(receiver)), Temporary: (receiver: any) => (InvalidAddrError_Temporary as any)($.pointerValue(receiver)), Timeout: (receiver: any) => (InvalidAddrError_Timeout as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])]
);

export type buffersWriter = {
	writeBuffers(_p0: $.VarRef<Buffers> | null): [bigint, $.GoError]
}

$.registerInterfaceType(
	"net.buffersWriter",
	null,
	() => [{ name: "writeBuffers", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }]
);

export type Buffers = $.Slice<$.Slice<number>>

$.registerNamedType("net.Buffers", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))));

$.registerNamedValueType(
	"*net.Buffers",
	{Read: (receiver: any, ...args: any[]) => (Buffers_Read as any)(receiver, ...$.stripGenericTypeArgs(args)), WriteTo: (receiver: any, ...args: any[]) => (Buffers_WriteTo as any)(receiver, ...$.stripGenericTypeArgs(args)), consume: (receiver: any, ...args: any[]) => (Buffers_consume as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]]), $.methodSignature("consume", [["n", /* @__PURE__ */ $.basicType("int64")]])]
);

export class conn {
	public declare fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null

	constructor(__goscriptValue?: boolean, fd$?: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null) {
		this.fd = fd$ ?? (null! as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): conn {
		return new conn(true, this.fd)
	}

	public __goscriptAssign(source: conn): this {
		this.fd = source.fd
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		let err = await __goscript_fd_fake.netFD.prototype.Close.call((c$ as conn).fd)
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return err
	}

	public File(): [os.File | $.VarRef<os.File> | null, $.GoError] {
		const c: conn | $.VarRef<conn> | null = this;
		let f: os.File | $.VarRef<os.File> | null = null! as os.File | $.VarRef<os.File> | null
		let err: $.GoError = null! as $.GoError
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		let __goscriptTuple0: any = $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).fakeNetFD).dup()
		f = __goscriptTuple0[0]
		err = __goscriptTuple0[1]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new OpError(false, "file", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [f, err]
	}

	public LocalAddr(): Addr | null {
		const c: conn | $.VarRef<conn> | null = this;
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return null
		}
		return $.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<conn>(c).fd).laddr
	}

	public async Read(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
		}
		let [n, err] = await __goscript_fd_fake.netFD.prototype.Read.call((c$ as conn).fd, b)
		if ((err != null) && (!$.comparableEqual(err, io.EOF))) {
			err = $.interfaceValue<$.GoError>(new OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public RemoteAddr(): Addr | null {
		const c: conn | $.VarRef<conn> | null = this;
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return null
		}
		return $.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<conn>(c).fd).raddr
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.SetDeadline.call((c$ as conn).fd, t)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async SetReadBuffer(bytes: number): globalThis.Promise<$.GoError> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		{
			let err = await __goscript_sockopt_fake.setReadBuffer((c$ as conn).fd, bytes)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async SetReadDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.SetReadDeadline.call((c$ as conn).fd, t)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public SetWriteBuffer(bytes: number): $.GoError {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		{
			let err = __goscript_sockopt_fake.setWriteBuffer((c$ as conn).fd, bytes)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async SetWriteDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.SetWriteDeadline.call((c$ as conn).fd, t)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async Write(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const c: conn | $.VarRef<conn> | null = this;
		const c$: conn = c == null ? $.pointerTarget<conn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<conn>(c)
		if (!(c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as conn).ok() : conn.prototype.ok.call(c))) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
		}
		let [n, err] = await __goscript_fd_fake.netFD.prototype.Write.call((c$ as conn).fd, b)
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as conn).fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public ok(): boolean {
		const c: conn | $.VarRef<conn> | null = this;
		return (c != null) && ($.pointerValue<conn>(c).fd != null)
	}

	static __typeInfo = $.registerStructType(
		"net.conn",
		() => new conn(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		conn,
		() => [{ name: "fd", key: "fd", type: /* @__PURE__ */ $.pointerType("net.netFD") }]
	)
}

export class canceledError {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): canceledError {
		return new canceledError(true)
	}

	public __goscriptAssign(source: canceledError): this {
		return this
	}

	public Error(): string {
		return "operation was canceled"
	}

	public Is(err: $.GoError): boolean {
		return $.comparableEqual(err, context.Canceled)
	}

	static __typeInfo = $.registerStructType(
		"net.canceledError",
		() => new canceledError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Is", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }],
		canceledError
	)
}

export class OpError {
	// Op is the operation which caused the error, such as
	// "read" or "write".
	public declare Op: string

	// Net is the network type on which this error occurred,
	// such as "tcp" or "udp6".
	public declare Net: string

	// For operations involving a remote network connection, like
	// Dial, Read, or Write, Source is the corresponding local
	// network address.
	public declare Source: Addr | null

	// Addr is the network address for which this error occurred.
	// For local operations, like Listen or SetDeadline, Addr is
	// the address of the local endpoint being manipulated.
	// For operations involving a remote network connection, like
	// Dial, Read, or Write, Addr is the remote address of that
	// connection.
	public declare Addr: Addr | null

	// Err is the error that occurred during the operation.
	// The Error method panics if the error is nil.
	public declare Err: $.GoError

	constructor(__goscriptValue?: boolean, Op$?: string, Net$?: string, Source$?: Addr | null, Addr$?: Addr | null, Err$?: $.GoError) {
		this.Op = Op$ ?? ""
		this.Net = Net$ ?? ""
		this.Source = Source$ ?? (null! as Addr | null)
		this.Addr = Addr$ ?? (null! as Addr | null)
		this.Err = Err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): OpError {
		return new OpError(true, this.Op, this.Net, this.Source, this.Addr, this.Err)
	}

	public __goscriptAssign(source: OpError): this {
		this.Op = source.Op
		this.Net = source.Net
		this.Source = $.assignFieldValue(this.Source, source.Source)
		this.Addr = $.assignFieldValue(this.Addr, source.Addr)
		this.Err = $.assignFieldValue(this.Err, source.Err)
		return this
	}

	public async Error(): globalThis.Promise<string> {
		const e: OpError | $.VarRef<OpError> | null = this;
		const e$: OpError = e == null ? $.pointerTarget<OpError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<OpError>(e)
		if (e == null) {
			return "<nil>"
		}
		let s = (e$ as OpError).Op
		if (!$.stringEqual((e$ as OpError).Net, "")) {
			s += " " + (e$ as OpError).Net
		}
		if ((e$ as OpError).Source != null) {
			s += " " + (__goscriptAwait = $.pointerValue<Exclude<Addr, null>>((e$ as OpError).Source).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
		if ((e$ as OpError).Addr != null) {
			if ((e$ as OpError).Source != null) {
				s += "->"
			} else {
				s += " "
			}
			s += (__goscriptAwait = $.pointerValue<Exclude<Addr, null>>((e$ as OpError).Addr).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
		s += ": " + (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>((e$ as OpError).Err).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		return s
	}

	public async Temporary(): globalThis.Promise<boolean> {
		const e: OpError | $.VarRef<OpError> | null = this;
		const e$: OpError = e == null ? $.pointerTarget<OpError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<OpError>(e)
		// Treat ECONNRESET and ECONNABORTED as temporary errors when
		// they come from calling accept. See issue 6163.
		if (($.stringEqual((e$ as OpError).Op, "accept")) && __goscript_error_unix.isConnError((e$ as OpError).Err)) {
			return true
		}

		{
			let __goscriptTuple1: any = $.typeAssertTuple<os.SyscallError | $.VarRef<os.SyscallError> | null>((e$ as OpError).Err, /* @__PURE__ */ $.pointerType("os.SyscallError"))
			let ne: os.SyscallError | $.VarRef<os.SyscallError> | null = __goscriptTuple1[0]
			let ok: boolean = __goscriptTuple1[1]
			if (ok) {
				let [t, __goscriptShadow0] = $.typeAssertTuple<temporary | null>($.pointerValue<os.SyscallError>(ne).Err, "net.temporary")
				return __goscriptShadow0 && (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<temporary, null>) : $.pointerValue<Exclude<temporary, null>>(t)).Temporary(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			}
		}
		let [t, ok] = $.typeAssertTuple<temporary | null>((e$ as OpError).Err, "net.temporary")
		return ok && (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<temporary, null>) : $.pointerValue<Exclude<temporary, null>>(t)).Temporary(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}

	public async Timeout(): globalThis.Promise<boolean> {
		const e: OpError | $.VarRef<OpError> | null = this;
		const e$: OpError = e == null ? $.pointerTarget<OpError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<OpError>(e)
		{
			let __goscriptTuple2: any = $.typeAssertTuple<os.SyscallError | $.VarRef<os.SyscallError> | null>((e$ as OpError).Err, /* @__PURE__ */ $.pointerType("os.SyscallError"))
			let ne: os.SyscallError | $.VarRef<os.SyscallError> | null = __goscriptTuple2[0]
			let ok: boolean = __goscriptTuple2[1]
			if (ok) {
				let [t, __goscriptShadow1] = $.typeAssertTuple<timeout | null>($.pointerValue<os.SyscallError>(ne).Err, "net.timeout")
				return __goscriptShadow1 && (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<timeout, null>) : $.pointerValue<Exclude<timeout, null>>(t)).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			}
		}
		let [t, ok] = $.typeAssertTuple<timeout | null>((e$ as OpError).Err, "net.timeout")
		return ok && (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<timeout, null>) : $.pointerValue<Exclude<timeout, null>>(t)).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}

	public Unwrap(): $.GoError {
		const e: OpError | $.VarRef<OpError> | null = this;
		return $.pointerValue<OpError>(e).Err
	}

	static __typeInfo = $.registerStructType(
		"net.OpError",
		() => new OpError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Unwrap", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		OpError,
		() => [{ name: "Op", key: "Op", type: /* @__PURE__ */ $.basicType("string") }, { name: "Net", key: "Net", type: /* @__PURE__ */ $.basicType("string") }, { name: "Source", key: "Source", type: "net.Addr" }, { name: "Addr", key: "Addr", type: "net.Addr" }, { name: "Err", key: "Err", type: "error" }]
	)
}

export class ParseError {
	// Type is the type of string that was expected, such as
	// "IP address", "CIDR address".
	public declare Type: string

	// Text is the malformed text string.
	public declare Text: string

	constructor(__goscriptValue?: boolean, Type$?: string, Text$?: string) {
		this.Type = Type$ ?? ""
		this.Text = Text$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): ParseError {
		return new ParseError(true, this.Type, this.Text)
	}

	public __goscriptAssign(source: ParseError): this {
		this.Type = source.Type
		this.Text = source.Text
		return this
	}

	public Error(): string {
		const e: ParseError | $.VarRef<ParseError> | null = this;
		const e$: ParseError = e == null ? $.pointerTarget<ParseError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<ParseError>(e)
		return "invalid " + (e$ as ParseError).Type + ": " + (e$ as ParseError).Text
	}

	public Temporary(): boolean {
		const e: ParseError | $.VarRef<ParseError> | null = this;
		return false
	}

	public Timeout(): boolean {
		const e: ParseError | $.VarRef<ParseError> | null = this;
		return false
	}

	static __typeInfo = $.registerStructType(
		"net.ParseError",
		() => new ParseError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		ParseError,
		() => [{ name: "Type", key: "Type", type: /* @__PURE__ */ $.basicType("string") }, { name: "Text", key: "Text", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class AddrError {
	public declare Err: string

	public declare Addr: string

	constructor(__goscriptValue?: boolean, Err$?: string, Addr$?: string) {
		this.Err = Err$ ?? ""
		this.Addr = Addr$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): AddrError {
		return new AddrError(true, this.Err, this.Addr)
	}

	public __goscriptAssign(source: AddrError): this {
		this.Err = source.Err
		this.Addr = source.Addr
		return this
	}

	public Error(): string {
		const e: AddrError | $.VarRef<AddrError> | null = this;
		const e$: AddrError = e == null ? $.pointerTarget<AddrError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<AddrError>(e)
		if (e == null) {
			return "<nil>"
		}
		let s = (e$ as AddrError).Err
		if (!$.stringEqual((e$ as AddrError).Addr, "")) {
			s = "address " + (e$ as AddrError).Addr + ": " + s
		}
		return s
	}

	public Temporary(): boolean {
		const e: AddrError | $.VarRef<AddrError> | null = this;
		return false
	}

	public Timeout(): boolean {
		const e: AddrError | $.VarRef<AddrError> | null = this;
		return false
	}

	static __typeInfo = $.registerStructType(
		"net.AddrError",
		() => new AddrError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		AddrError,
		() => [{ name: "Err", key: "Err", type: /* @__PURE__ */ $.basicType("string") }, { name: "Addr", key: "Addr", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class timeoutError {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): timeoutError {
		return new timeoutError(true)
	}

	public __goscriptAssign(source: timeoutError): this {
		return this
	}

	public Error(): string {
		const e: timeoutError | $.VarRef<timeoutError> | null = this;
		return "i/o timeout"
	}

	public Is(err: $.GoError): boolean {
		const e: timeoutError | $.VarRef<timeoutError> | null = this;
		return $.comparableEqual(err, context.DeadlineExceeded)
	}

	public Temporary(): boolean {
		const e: timeoutError | $.VarRef<timeoutError> | null = this;
		return true
	}

	public Timeout(): boolean {
		const e: timeoutError | $.VarRef<timeoutError> | null = this;
		return true
	}

	static __typeInfo = $.registerStructType(
		"net.timeoutError",
		() => new timeoutError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Is", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		timeoutError
	)
}

export class DNSConfigError {
	public declare Err: $.GoError

	constructor(__goscriptValue?: boolean, Err$?: $.GoError) {
		this.Err = Err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): DNSConfigError {
		return new DNSConfigError(true, this.Err)
	}

	public __goscriptAssign(source: DNSConfigError): this {
		this.Err = $.assignFieldValue(this.Err, source.Err)
		return this
	}

	public async Error(): globalThis.Promise<string> {
		const e: DNSConfigError | $.VarRef<DNSConfigError> | null = this;
		return "error reading DNS config: " + (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>($.pointerValue<DNSConfigError>(e).Err).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}

	public Temporary(): boolean {
		const e: DNSConfigError | $.VarRef<DNSConfigError> | null = this;
		return false
	}

	public Timeout(): boolean {
		const e: DNSConfigError | $.VarRef<DNSConfigError> | null = this;
		return false
	}

	public Unwrap(): $.GoError {
		const e: DNSConfigError | $.VarRef<DNSConfigError> | null = this;
		return $.pointerValue<DNSConfigError>(e).Err
	}

	static __typeInfo = $.registerStructType(
		"net.DNSConfigError",
		() => new DNSConfigError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Unwrap", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		DNSConfigError,
		() => [{ name: "Err", key: "Err", type: "error" }]
	)
}

export class notFoundError {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): notFoundError {
		return new notFoundError(true, this.s)
	}

	public __goscriptAssign(source: notFoundError): this {
		this.s = source.s
		return this
	}

	public Error(): string {
		const e: notFoundError | $.VarRef<notFoundError> | null = this;
		return $.pointerValue<notFoundError>(e).s
	}

	static __typeInfo = $.registerStructType(
		"net.notFoundError",
		() => new notFoundError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }],
		notFoundError,
		() => [{ name: "s", key: "s", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class temporaryError {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): temporaryError {
		return new temporaryError(true, this.s)
	}

	public __goscriptAssign(source: temporaryError): this {
		this.s = source.s
		return this
	}

	public Error(): string {
		const e: temporaryError | $.VarRef<temporaryError> | null = this;
		return $.pointerValue<temporaryError>(e).s
	}

	public Temporary(): boolean {
		const e: temporaryError | $.VarRef<temporaryError> | null = this;
		return true
	}

	public Timeout(): boolean {
		const e: temporaryError | $.VarRef<temporaryError> | null = this;
		return false
	}

	static __typeInfo = $.registerStructType(
		"net.temporaryError",
		() => new temporaryError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		temporaryError,
		() => [{ name: "s", key: "s", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class DNSError {
	public declare UnwrapErr: $.GoError

	public declare Err: string

	public declare Name: string

	public declare Server: string

	public declare IsTimeout: boolean

	public declare IsTemporary: boolean

	// IsNotFound is set to true when the requested name does not
	// contain any records of the requested type (data not found),
	// or the name itself was not found (NXDOMAIN).
	public declare IsNotFound: boolean

	constructor(__goscriptValue?: boolean, UnwrapErr$?: $.GoError, Err$?: string, Name$?: string, Server$?: string, IsTimeout$?: boolean, IsTemporary$?: boolean, IsNotFound$?: boolean) {
		this.UnwrapErr = UnwrapErr$ ?? (null! as $.GoError)
		this.Err = Err$ ?? ""
		this.Name = Name$ ?? ""
		this.Server = Server$ ?? ""
		this.IsTimeout = IsTimeout$ ?? false
		this.IsTemporary = IsTemporary$ ?? false
		this.IsNotFound = IsNotFound$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): DNSError {
		return new DNSError(true, this.UnwrapErr, this.Err, this.Name, this.Server, this.IsTimeout, this.IsTemporary, this.IsNotFound)
	}

	public __goscriptAssign(source: DNSError): this {
		this.UnwrapErr = $.assignFieldValue(this.UnwrapErr, source.UnwrapErr)
		this.Err = source.Err
		this.Name = source.Name
		this.Server = source.Server
		this.IsTimeout = source.IsTimeout
		this.IsTemporary = source.IsTemporary
		this.IsNotFound = source.IsNotFound
		return this
	}

	public Error(): string {
		const e: DNSError | $.VarRef<DNSError> | null = this;
		const e$: DNSError = e == null ? $.pointerTarget<DNSError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<DNSError>(e)
		if (e == null) {
			return "<nil>"
		}
		let s = "lookup " + (e$ as DNSError).Name
		if (!$.stringEqual((e$ as DNSError).Server, "")) {
			s += " on " + (e$ as DNSError).Server
		}
		s += ": " + (e$ as DNSError).Err
		return s
	}

	public Temporary(): boolean {
		const e: DNSError | $.VarRef<DNSError> | null = this;
		const e$: DNSError = e == null ? $.pointerTarget<DNSError>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<DNSError>(e)
		return (e$ as DNSError).IsTimeout || (e$ as DNSError).IsTemporary
	}

	public Timeout(): boolean {
		const e: DNSError | $.VarRef<DNSError> | null = this;
		return $.pointerValue<DNSError>(e).IsTimeout
	}

	public Unwrap(): $.GoError {
		const e: DNSError | $.VarRef<DNSError> | null = this;
		return $.pointerValue<DNSError>(e).UnwrapErr
	}

	static __typeInfo = $.registerStructType(
		"net.DNSError",
		() => new DNSError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Temporary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Timeout", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Unwrap", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		DNSError,
		() => [{ name: "UnwrapErr", key: "UnwrapErr", type: "error" }, { name: "Err", key: "Err", type: /* @__PURE__ */ $.basicType("string") }, { name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string") }, { name: "Server", key: "Server", type: /* @__PURE__ */ $.basicType("string") }, { name: "IsTimeout", key: "IsTimeout", type: /* @__PURE__ */ $.basicType("bool") }, { name: "IsTemporary", key: "IsTemporary", type: /* @__PURE__ */ $.basicType("bool") }, { name: "IsNotFound", key: "IsNotFound", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export class noReadFrom {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): noReadFrom {
		return new noReadFrom(true)
	}

	public __goscriptAssign(source: noReadFrom): this {
		return this
	}

	public ReadFrom(_p0: io.Reader | null): [bigint, $.GoError] {
		$.panic("can't happen")
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"net.noReadFrom",
		() => new noReadFrom(),
		() => [{ name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }],
		noReadFrom
	)
}

export class tcpConnWithoutReadFrom {
	public declare noReadFrom: noReadFrom

	public declare TCPConn: __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null

	constructor(__goscriptValue?: boolean, noReadFrom$?: noReadFrom, TCPConn$?: __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null) {
		this.noReadFrom = noReadFrom$ ?? new noReadFrom(true)
		this.TCPConn = TCPConn$ ?? (null! as __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): tcpConnWithoutReadFrom {
		return new tcpConnWithoutReadFrom(true, this.noReadFrom.clone(), this.TCPConn)
	}

	public __goscriptAssign(source: tcpConnWithoutReadFrom): this {
		this.noReadFrom.__goscriptAssign(source.noReadFrom)
		this.TCPConn = source.TCPConn
		return this
	}

	public ReadFrom(_p0: any): any {
		return $.pointerValue<noReadFrom>(this.noReadFrom).ReadFrom(_p0)
	}

	public async Close(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.Close()
	}

	public async CloseRead(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).CloseRead()
	}

	public async CloseWrite(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).CloseWrite()
	}

	public File(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.File()
	}

	public LocalAddr(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.LocalAddr()
	}

	public MultipathTCP(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).MultipathTCP()
	}

	public async Read(b: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.Read(b)
	}

	public RemoteAddr(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.RemoteAddr()
	}

	public async SetDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetDeadline(t)
	}

	public SetKeepAlive(keepalive: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetKeepAlive(keepalive)
	}

	public SetKeepAliveConfig(config: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetKeepAliveConfig(config)
	}

	public SetKeepAlivePeriod(d: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetKeepAlivePeriod(d)
	}

	public async SetLinger(sec: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetLinger(sec)
	}

	public SetNoDelay(noDelay: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetNoDelay(noDelay)
	}

	public async SetReadBuffer(bytes: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetReadBuffer(bytes)
	}

	public async SetReadDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetReadDeadline(t)
	}

	public SetWriteBuffer(bytes: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetWriteBuffer(bytes)
	}

	public async SetWriteDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetWriteDeadline(t)
	}

	public SyscallConn(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SyscallConn()
	}

	public async Write(b: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.Write(b)
	}

	public async WriteTo(w: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).WriteTo(w)
	}

	public ok(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.ok()
	}

	public async readFrom(r: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).readFrom(r)
	}

	public async writeTo(w: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).writeTo(w)
	}

	static __typeInfo = $.registerStructType(
		"net.tcpConnWithoutReadFrom",
		() => new tcpConnWithoutReadFrom(),
		() => [{ name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "Close", args: [], returns: [{ type: "error" }] }, { name: "CloseRead", args: [], returns: [{ type: "error" }] }, { name: "CloseWrite", args: [], returns: [{ type: "error" }] }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }] }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetKeepAlive", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetKeepAliveConfig", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetKeepAlivePeriod", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetLinger", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetNoDelay", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }] }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }],
		tcpConnWithoutReadFrom,
		() => [{ name: "noReadFrom", key: "noReadFrom", type: "net.noReadFrom", anonymous: true }, { name: "TCPConn", key: "TCPConn", type: /* @__PURE__ */ $.pointerType("net.TCPConn"), anonymous: true }]
	)
}

export class noWriteTo {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): noWriteTo {
		return new noWriteTo(true)
	}

	public __goscriptAssign(source: noWriteTo): this {
		return this
	}

	public WriteTo(_p0: io.Writer | null): [bigint, $.GoError] {
		$.panic("can't happen")
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"net.noWriteTo",
		() => new noWriteTo(),
		() => [{ name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }],
		noWriteTo
	)
}

export class tcpConnWithoutWriteTo {
	public declare noWriteTo: noWriteTo

	public declare TCPConn: __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null

	constructor(__goscriptValue?: boolean, noWriteTo$?: noWriteTo, TCPConn$?: __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null) {
		this.noWriteTo = noWriteTo$ ?? new noWriteTo(true)
		this.TCPConn = TCPConn$ ?? (null! as __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): tcpConnWithoutWriteTo {
		return new tcpConnWithoutWriteTo(true, this.noWriteTo.clone(), this.TCPConn)
	}

	public __goscriptAssign(source: tcpConnWithoutWriteTo): this {
		this.noWriteTo.__goscriptAssign(source.noWriteTo)
		this.TCPConn = source.TCPConn
		return this
	}

	public WriteTo(_p0: any): any {
		return $.pointerValue<noWriteTo>(this.noWriteTo).WriteTo(_p0)
	}

	public async Close(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.Close()
	}

	public async CloseRead(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).CloseRead()
	}

	public async CloseWrite(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).CloseWrite()
	}

	public File(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.File()
	}

	public LocalAddr(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.LocalAddr()
	}

	public MultipathTCP(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).MultipathTCP()
	}

	public async Read(b: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.Read(b)
	}

	public async ReadFrom(r: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).ReadFrom(r)
	}

	public RemoteAddr(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.RemoteAddr()
	}

	public async SetDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetDeadline(t)
	}

	public SetKeepAlive(keepalive: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetKeepAlive(keepalive)
	}

	public SetKeepAliveConfig(config: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetKeepAliveConfig(config)
	}

	public SetKeepAlivePeriod(d: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetKeepAlivePeriod(d)
	}

	public async SetLinger(sec: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetLinger(sec)
	}

	public SetNoDelay(noDelay: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SetNoDelay(noDelay)
	}

	public async SetReadBuffer(bytes: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetReadBuffer(bytes)
	}

	public async SetReadDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetReadDeadline(t)
	}

	public SetWriteBuffer(bytes: any): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetWriteBuffer(bytes)
	}

	public async SetWriteDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.SetWriteDeadline(t)
	}

	public SyscallConn(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).SyscallConn()
	}

	public async Write(b: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.Write(b)
	}

	public ok(): any {
		return $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).conn.ok()
	}

	public async readFrom(r: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).readFrom(r)
	}

	public async writeTo(w: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_tcpsock.TCPConn>(this.TCPConn).writeTo(w)
	}

	static __typeInfo = $.registerStructType(
		"net.tcpConnWithoutWriteTo",
		() => new tcpConnWithoutWriteTo(),
		() => [{ name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "Close", args: [], returns: [{ type: "error" }] }, { name: "CloseRead", args: [], returns: [{ type: "error" }] }, { name: "CloseWrite", args: [], returns: [{ type: "error" }] }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }] }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetKeepAlive", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetKeepAliveConfig", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetKeepAlivePeriod", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetLinger", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetNoDelay", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }] }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }],
		tcpConnWithoutWriteTo,
		() => [{ name: "noWriteTo", key: "noWriteTo", type: "net.noWriteTo", anonymous: true }, { name: "TCPConn", key: "TCPConn", type: /* @__PURE__ */ $.pointerType("net.TCPConn"), anonymous: true }]
	)
}

export let listenerBacklogCache: $.VarRef<{"Once": sync.Once, "val": number}> = $.varRef($.anonymousStructValue({"Once": $.markAsStructValue(new sync.Once()), "val": 0}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Once", $.methodSignature("Do", [["f", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)]], [], true)), $.promotedMethod("Once", $.methodSignature("doSlow", [["f", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)]], [], true))], fields: [/* @__PURE__ */ $.structField("Once", "sync.Once", [0], 0, true, { anonymous: true, goSize: [12, 4] }), /* @__PURE__ */ $.structField("val", /* @__PURE__ */ $.basicType("int"), [1], 16, false, { pkgPath: "net" })] }))

export function __goscript_set_listenerBacklogCache(__goscriptValue: {"Once": sync.Once, "val": number}): void {
	$.assignStruct(listenerBacklogCache.value, __goscriptValue)
}

export function listenerBacklog(): number {
	listenerBacklogCache.value.Once.Do($.functionValue(() => {
		listenerBacklogCache.value.val = __goscript_sock_stub.maxListenerBacklog()
	}, __goscriptStatic3()))
	return listenerBacklogCache.value.val
}

export let errNoSuitableAddress: $.GoError = errors.New("no suitable address found")

export function __goscript_set_errNoSuitableAddress(__goscriptValue: $.GoError): void {
	errNoSuitableAddress = __goscriptValue
}

export let errMissingAddress: $.GoError = errors.New("missing address")

export function __goscript_set_errMissingAddress(__goscriptValue: $.GoError): void {
	errMissingAddress = __goscriptValue
}

export let errCanceled: canceledError = new canceledError(true)

export function __goscript_set_errCanceled(__goscriptValue: canceledError): void {
	$.assignStruct(errCanceled, __goscriptValue)
}

export let ErrWriteToConnected: $.GoError = errors.New("use of WriteTo with pre-connected connection")

export function __goscript_set_ErrWriteToConnected(__goscriptValue: $.GoError): void {
	ErrWriteToConnected = __goscriptValue
}

export function mapErr(err: $.GoError): $.GoError {
	{
		let __goscriptSwitch0 = err
		switch ((true as boolean)) {
			case $.comparableEqual(__goscriptSwitch0, context.Canceled):
			{
				return $.structInterfaceValue<$.GoError>((errCanceled).clone(), "net.canceledError", "net.canceledError")
				break
			}
			case $.comparableEqual(__goscriptSwitch0, context.DeadlineExceeded):
			{
				return errTimeout
				break
			}
			default:
			{
				return err
				break
			}
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export let aLongTimeAgo: time.Time = $.markAsStructValue($.cloneStructValue(time.Unix(1n, 0n)))

export function __goscript_set_aLongTimeAgo(__goscriptValue: time.Time): void {
	$.assignStruct(aLongTimeAgo, __goscriptValue)
}

export let noDeadline = $.markAsStructValue(new time.Time())

export function __goscript_set_noDeadline(__goscriptValue: time.Time): void {
	$.assignStruct(noDeadline, __goscriptValue)
}

export let noCancel: $.Channel<{}> | null = null

export function __goscript_set_noCancel(__goscriptValue: $.Channel<{}> | null): void {
	noCancel = __goscriptValue
}

export function UnknownNetworkError_Error(e: UnknownNetworkError): string {
	return "unknown network " + e
}

export function UnknownNetworkError_Timeout(e: UnknownNetworkError): boolean {
	return false
}

export function UnknownNetworkError_Temporary(e: UnknownNetworkError): boolean {
	return false
}

export function InvalidAddrError_Error(e: InvalidAddrError): string {
	return e
}

export function InvalidAddrError_Timeout(e: InvalidAddrError): boolean {
	return false
}

export function InvalidAddrError_Temporary(e: InvalidAddrError): boolean {
	return false
}

export let errTimeout: $.GoError = $.interfaceValue<$.GoError>(new timeoutError(), "*net.timeoutError", /* @__PURE__ */ $.pointerType("net.timeoutError"))

export function __goscript_set_errTimeout(__goscriptValue: $.GoError): void {
	errTimeout = __goscriptValue
}

export let errNoSuchHost: notFoundError | $.VarRef<notFoundError> | null = new notFoundError(false, "no such host")

export function __goscript_set_errNoSuchHost(__goscriptValue: notFoundError | $.VarRef<notFoundError> | null): void {
	errNoSuchHost = __goscriptValue
}

export let errUnknownPort: notFoundError | $.VarRef<notFoundError> | null = new notFoundError(false, "unknown port")

export function __goscript_set_errUnknownPort(__goscriptValue: notFoundError | $.VarRef<notFoundError> | null): void {
	errUnknownPort = __goscriptValue
}

export async function newDNSError(err: $.GoError, name: string, server: string): globalThis.Promise<DNSError | $.VarRef<DNSError> | null> {
	let isTimeout = false
	let isTemporary = false
	let unwrapErr: $.GoError = null! as $.GoError

	let __goscriptShadow2 = err
	{
		let __goscriptTuple3: any = $.typeAssertTuple<Error | null>(__goscriptShadow2, "net.Error")
		let __goscriptShadow3: Error | null = __goscriptTuple3[0]
		let ok: boolean = __goscriptTuple3[1]
		if (ok) {
			isTimeout = (__goscriptAwait = (__goscriptShadow3 !== null && (__goscriptShadow3 as any).__isVarRef !== true && ((__goscriptShadow3 as any).__goValue === undefined || (__goscriptShadow3 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow3 as Exclude<Error, null>) : $.pointerValue<Exclude<Error, null>>(__goscriptShadow3)).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			isTemporary = (__goscriptAwait = (__goscriptShadow3 !== null && (__goscriptShadow3 as any).__isVarRef !== true && ((__goscriptShadow3 as any).__goValue === undefined || (__goscriptShadow3 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow3 as Exclude<Error, null>) : $.pointerValue<Exclude<Error, null>>(__goscriptShadow3)).Temporary(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
	}

	// At this time, the only errors we wrap are context errors, to allow
	// users to check for canceled/timed out requests.
	if (errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(context.DeadlineExceeded)!) || errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(context.Canceled)!)) {
		unwrapErr = err
	}

	let [, isNotFound] = $.typeAssertTuple<notFoundError | $.VarRef<notFoundError> | null>(err, /* @__PURE__ */ $.pointerType("net.notFoundError"))
	return (await (async () => { const __goscriptLiteralField0 = (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new DNSError(false, unwrapErr, __goscriptLiteralField0, name, server, isTimeout, isTemporary, isNotFound) })())
}

export let errClosed: poll.errNetClosing = ($.pointerValue<poll.errNetClosing>(poll.ErrNetClosing)).clone()

export function __goscript_set_errClosed(__goscriptValue: poll.errNetClosing): void {
	$.assignStruct(errClosed, __goscriptValue)
}

export let ErrClosed: $.GoError = $.structInterfaceValue<$.GoError>((errClosed).clone(), "poll.errNetClosing", "poll.errNetClosing")

export function __goscript_set_ErrClosed(__goscriptValue: $.GoError): void {
	ErrClosed = __goscriptValue
}

export async function genericReadFrom(c: __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, r: io.Reader | null): globalThis.Promise<[bigint, $.GoError]> {
	let n = 0n
	let err: $.GoError = null! as $.GoError
	// Use wrapper to hide existing r.ReadFrom from io.Copy.
	return io.Copy($.structInterfaceValue<io.Writer | null>(new tcpConnWithoutReadFrom(true, undefined, c), "net.tcpConnWithoutReadFrom", "net.tcpConnWithoutReadFrom")!, $.pointerValueOrNil(r)!)
}

export async function genericWriteTo(c: __goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, w: io.Writer | null): globalThis.Promise<[bigint, $.GoError]> {
	let n = 0n
	let err: $.GoError = null! as $.GoError
	// Use wrapper to hide existing w.WriteTo from io.Copy.
	return io.Copy($.pointerValueOrNil(w)!, $.structInterfaceValue<io.Reader | null>(new tcpConnWithoutWriteTo(true, undefined, c), "net.tcpConnWithoutWriteTo", "net.tcpConnWithoutWriteTo")!)
}

export let threadLimit: $.Channel<{}> | null = null! as $.Channel<{}> | null

export function __goscript_set_threadLimit(__goscriptValue: $.Channel<{}> | null): void {
	threadLimit = __goscriptValue
}

export let threadOnce = $.varRef($.markAsStructValue(new sync.Once()))

export function __goscript_set_threadOnce(__goscriptValue: sync.Once): void {
	$.assignStruct(threadOnce.value, __goscriptValue)
}

export async function acquireThread(ctx: context.Context | null): globalThis.Promise<$.GoError> {
	threadOnce.value.Do($.functionValue(() => {
		threadLimit = $.makeChannel<{}>(__goscript_rlimit_js.concurrentThreadsLimit(), {}, "both")
	}, __goscriptStatic3()))
	const __goscriptSelect0 = await $.selectStatement([[threadLimit, {}], [((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null)]])
	switch (__goscriptSelect0.id) {
		case 0:
		{
			return null
			break
		}
		default:
		{
			return (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Err()
			break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function releaseThread(): globalThis.Promise<void> {
	await $.chanRecv(threadLimit)
}

export async function Buffers_WriteTo(v: $.VarRef<Buffers> | null, w: io.Writer | null): globalThis.Promise<[bigint, $.GoError]> {
	let n = 0n
	let err: $.GoError = null! as $.GoError
	{
		let [wv, ok] = $.typeAssertTuple<buffersWriter | null>(w, "net.buffersWriter")
		if (ok) {
			return (wv !== null && (wv as any).__isVarRef !== true && ((wv as any).__goValue === undefined || (wv as any).__goType?.charCodeAt(0) !== 42) ? (wv as Exclude<buffersWriter, null>) : $.pointerValue<Exclude<buffersWriter, null>>(wv)).writeBuffers(v)
		}
	}
	for (let __goscriptRangeTarget0 = $.pointerValue<Buffers>(v), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let b = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as $.Slice<number>)
		let [nb, __goscriptShadow4] = await (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(w)).Write(b)
		n = $.int64Add(n, $.int64(nb))
		if (__goscriptShadow4 != null) {
			Buffers_consume(v, n)
			return [n, __goscriptShadow4]
		}
	}
	Buffers_consume(v, n)
	return [n, null]
}

export function Buffers_Read(v: $.VarRef<Buffers> | null, p: $.Slice<number>): [number, $.GoError] {
	let n = 0
	let err: $.GoError = null! as $.GoError
	while (($.sliceLen(p) > 0) && ($.sliceLen(($.pointerValue<Buffers>(v) as Buffers)) > 0)) {
		let n0: number = $.copy(p, $.plainSliceIndex(($.pointerValue<Buffers>(v))!, 0))
		Buffers_consume(v, $.int64(n0))
		p = $.goSlice(p, n0, undefined)
		n += n0
	}
	if ($.sliceLen(($.pointerValue<Buffers>(v) as Buffers)) == 0) {
		err = io.EOF
	}
	return [n, err]
}

export function Buffers_consume(v: $.VarRef<Buffers> | null, n: bigint): void {
	while ($.sliceLen(($.pointerValue<Buffers>(v) as Buffers)) > 0) {
		let ln0 = $.int64($.sliceLen($.plainSliceIndex(($.pointerValue<Buffers>(v))!, 0)))
		if (ln0 > n) {
			$.sliceElems(($.pointerValue<Buffers>(v))!)[$.sliceSlot(($.pointerValue<Buffers>(v))!, 0)] = $.goSlice($.plainSliceIndex(($.pointerValue<Buffers>(v))!, 0), $.int64ToNumber(n), undefined)
			return
		}
		n = $.int64Sub(n, ln0)
		$.sliceElems(($.pointerValue<Buffers>(v))!)[$.sliceSlot(($.pointerValue<Buffers>(v))!, 0)] = null
		v!.value = ($.goSlice(($.pointerValue<Buffers>(v)), 1, undefined) as Buffers)
	}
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

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any
