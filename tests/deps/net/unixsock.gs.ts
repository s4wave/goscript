// Generated file based on unixsock.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as sync from "@goscript/sync/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as time from "@goscript/time/index.js"
import * as errors from "@goscript/errors/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as singleflight from "@goscript/internal/singleflight/index.js"
import type * as netip from "@goscript/net/netip/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import type * as dnsmessage from "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import type * as __goscript__interface from "./interface.gs.ts"
import * as __goscript_dial from "./dial.gs.ts"
import type * as __goscript_dnsclient from "./dnsclient.gs.ts"
import type * as __goscript_dnsclient_unix from "./dnsclient_unix.gs.ts"
import type * as __goscript_dnsconfig from "./dnsconfig.gs.ts"
import * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import type * as __goscript_ip from "./ip.gs.ts"
import type * as __goscript_iprawsock from "./iprawsock.gs.ts"
import type * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
import type * as __goscript_ipsock from "./ipsock.gs.ts"
import type * as __goscript_lookup from "./lookup.gs.ts"
import type * as __goscript_lookup_unix from "./lookup_unix.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import type * as __goscript_mptcpsock_stub from "./mptcpsock_stub.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import * as __goscript_rawconn from "./rawconn.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import type * as __goscript_tcpsock from "./tcpsock.gs.ts"
import type * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import type * as __goscript_tcpsock_unix from "./tcpsock_unix.gs.ts"
import type * as __goscript_udpsock from "./udpsock.gs.ts"
import type * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import * as __goscript_unixsock_readmsg_other from "./unixsock_readmsg_other.gs.ts"
import "@goscript/io/index.js"
import "@goscript/os/index.js"
import "@goscript/time/index.js"
import "@goscript/errors/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/atomic/index.js"
import "./fd_fake.gs.ts"

export class UnixAddr {
	public declare Name: string

	public declare Net: string

	constructor(__goscriptValue?: boolean, Name$?: string, Net$?: string) {
		this.Name = Name$ ?? ""
		this.Net = Net$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): UnixAddr {
		return new UnixAddr(true, this.Name, this.Net)
	}

	public __goscriptAssign(source: UnixAddr): this {
		this.Name = source.Name
		this.Net = source.Net
		return this
	}

	public Network(): string {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		return $.pointerValue<UnixAddr>(a).Net
	}

	public String(): string {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		if (a == null) {
			return "<nil>"
		}
		return $.pointerValue<UnixAddr>(a).Name
	}

	public family(): number {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		return 1
	}

	public isWildcard(): boolean {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		return (a == null) || ($.stringEqual($.pointerValue<UnixAddr>(a).Name, ""))
	}

	public opAddr(): __goscript_net.Addr | null {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		if (a == null) {
			return null
		}
		return $.interfaceValue<__goscript_net.Addr | null>(a, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr"))
	}

	public sockaddr(family: number): [syscall.Sockaddr | null, $.GoError] {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		if (a == null) {
			return [null, null]
		}
		return [$.interfaceValue<syscall.Sockaddr | null>(new syscall.SockaddrUnix({Name: $.pointerValue<UnixAddr>(a).Name}), "*syscall.SockaddrUnix", /* @__PURE__ */ $.pointerType("syscall.SockaddrUnix")), null]
	}

	public toLocal(net: string): __goscript_sockaddr_posix.sockaddr | null {
		const a: UnixAddr | $.VarRef<UnixAddr> | null = this;
		return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(a, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr"))
	}

	static __typeInfo = $.registerStructType(
		"net.UnixAddr",
		() => new UnixAddr(),
		() => [{ name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "family", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "isWildcard", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "opAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "sockaddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "toLocal", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.sockaddr" }], pointerReceiver: true }],
		UnixAddr,
		() => [{ name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string") }, { name: "Net", key: "Net", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class UnixConn {
	public declare conn: __goscript_net.conn

	constructor(__goscriptValue?: boolean, conn$?: __goscript_net.conn) {
		this.conn = conn$ ?? new __goscript_net.conn(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): UnixConn {
		return new UnixConn(true, this.conn.clone())
	}

	public __goscriptAssign(source: UnixConn): this {
		this.conn.__goscriptAssign(source.conn)
		return this
	}

	public async CloseRead(): globalThis.Promise<$.GoError> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.closeRead.call((c$ as UnixConn).conn.fd)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async CloseWrite(): globalThis.Promise<$.GoError> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.closeWrite.call((c$ as UnixConn).conn.fd)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async ReadFrom(b: $.Slice<number>): globalThis.Promise<[number, __goscript_net.Addr | null, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return [0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple0: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UnixConn).readFrom(b) : UnixConn.prototype.readFrom.call(c, b))
		let n: number = __goscriptTuple0[0]
		let addr: UnixAddr | $.VarRef<UnixAddr> | null = __goscriptTuple0[1]
		let err: $.GoError = __goscriptTuple0[2]
		if ((err != null) && (!$.comparableEqual(err, io.EOF))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		if (addr == null) {
			return [n, null, err]
		}
		return [n, $.interfaceValue<__goscript_net.Addr | null>(addr, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")), err]
	}

	public async ReadFromUnix(b: $.Slice<number>): globalThis.Promise<[number, UnixAddr | $.VarRef<UnixAddr> | null, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return [0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple1: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UnixConn).readFrom(b) : UnixConn.prototype.readFrom.call(c, b))
		let n: number = __goscriptTuple1[0]
		let addr: UnixAddr | $.VarRef<UnixAddr> | null = __goscriptTuple1[1]
		let err: $.GoError = __goscriptTuple1[2]
		if ((err != null) && (!$.comparableEqual(err, io.EOF))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, addr, err]
	}

	public async ReadMsgUnix(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, UnixAddr | $.VarRef<UnixAddr> | null, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: UnixAddr | $.VarRef<UnixAddr> | null = null! as UnixAddr | $.VarRef<UnixAddr> | null
		let err: $.GoError = null! as $.GoError
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return [0, 0, 0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple2: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UnixConn).readMsg(b, oob) : UnixConn.prototype.readMsg.call(c, b, oob))
		n = __goscriptTuple2[0]
		oobn = __goscriptTuple2[1]
		flags = __goscriptTuple2[2]
		addr = __goscriptTuple2[3]
		err = __goscriptTuple2[4]
		if ((err != null) && (!$.comparableEqual(err, io.EOF))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, flags, addr, err]
	}

	public SyscallConn(): [syscall.RawConn | null, $.GoError] {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		if (!$.pointerValue<UnixConn>(c).conn.ok()) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [$.interfaceValue<syscall.RawConn | null>(__goscript_rawconn.newRawConn($.pointerValue<UnixConn>(c).conn.fd), "*net.rawConn", /* @__PURE__ */ $.pointerType("net.rawConn")), null]
	}

	public async WriteMsgUnix(b: $.Slice<number>, oob: $.Slice<number>, addr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[number, number, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return [0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple3: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UnixConn).writeMsg(b, oob, addr) : UnixConn.prototype.writeMsg.call(c, b, oob, addr))
		n = __goscriptTuple3[0]
		oobn = __goscriptTuple3[1]
		err = __goscriptTuple3[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField0 = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(addr)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, __goscriptLiteralField0, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, err]
	}

	public async WriteTo(b: $.Slice<number>, addr: __goscript_net.Addr | null): globalThis.Promise<[number, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple4: any = $.typeAssertTuple<UnixAddr | $.VarRef<UnixAddr> | null>(addr, /* @__PURE__ */ $.pointerType("net.UnixAddr"))
		let a: UnixAddr | $.VarRef<UnixAddr> | null = __goscriptTuple4[0]
		let ok: boolean = __goscriptTuple4[1]
		if (!ok) {
			return [0, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, addr, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UnixConn).writeTo(b, a) : UnixConn.prototype.writeTo.call(c, b, a))
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField1 = (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(a)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, __goscriptLiteralField1, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async WriteToUnix(b: $.Slice<number>, addr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[number, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		if (!(c$ as UnixConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UnixConn).writeTo(b, addr) : UnixConn.prototype.writeTo.call(c, b, addr))
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField2 = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(addr)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).laddr, __goscriptLiteralField2, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async readFrom(b: $.Slice<number>): globalThis.Promise<[number, UnixAddr | $.VarRef<UnixAddr> | null, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		let addr: UnixAddr | $.VarRef<UnixAddr> | null = null! as UnixAddr | $.VarRef<UnixAddr> | null
		let [n, sa, err] = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).fakeNetFD).readFrom(b)
		{
			const __goscriptTypeSwitchValue: any = sa
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic6())) {
				case 0:
					{
						let sa: syscall.SockaddrUnix | $.VarRef<syscall.SockaddrUnix> | null = $.typeAssert<syscall.SockaddrUnix | $.VarRef<syscall.SockaddrUnix> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrUnix")).value
						if (!$.stringEqual($.pointerValue<syscall.SockaddrUnix>(sa).Name, "")) {
							addr = (() => { const __goscriptLiteralField3 = __goscript_unixsock_posix.sotypeToNet($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).sotype); return new UnixAddr(false, $.pointerValue<syscall.SockaddrUnix>(sa).Name, __goscriptLiteralField3) })()
						}
					}
					break
			}
		}
		return [n, addr, err]
	}

	public async readMsg(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, UnixAddr | $.VarRef<UnixAddr> | null, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: UnixAddr | $.VarRef<UnixAddr> | null = null! as UnixAddr | $.VarRef<UnixAddr> | null
		let err: $.GoError = null! as $.GoError
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		let __goscriptTuple5: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).fakeNetFD).readMsg(b, oob, 0)
		n = __goscriptTuple5[0]
		oobn = __goscriptTuple5[1]
		flags = __goscriptTuple5[2]
		sa = __goscriptTuple5[3]
		err = __goscriptTuple5[4]
		if ((((0 as number) == 0) && (err == null)) && (oobn > 0)) {
			__goscript_unixsock_readmsg_other.setReadMsgCloseOnExec($.goSlice(oob, undefined, oobn))
		}

		{
			const __goscriptTypeSwitchValue: any = sa
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic6())) {
				case 0:
					{
						let sa: syscall.SockaddrUnix | $.VarRef<syscall.SockaddrUnix> | null = $.typeAssert<syscall.SockaddrUnix | $.VarRef<syscall.SockaddrUnix> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrUnix")).value
						if (!$.stringEqual($.pointerValue<syscall.SockaddrUnix>(sa).Name, "")) {
							addr = (() => { const __goscriptLiteralField4 = __goscript_unixsock_posix.sotypeToNet($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).sotype); return new UnixAddr(false, $.pointerValue<syscall.SockaddrUnix>(sa).Name, __goscriptLiteralField4) })()
						}
					}
					break
			}
		}
		return [n, oobn, flags, addr, err]
	}

	public async writeMsg(b: $.Slice<number>, oob: $.Slice<number>, addr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[number, number, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		const addr$: UnixAddr = addr == null ? $.pointerTarget<UnixAddr>(addr) : (addr as any).__isVarRef === true ? (addr as any).value : (addr as any).__goValue === undefined ? (addr as any) : $.pointerTarget<UnixAddr>(addr)
		if (($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).sotype == 2) && $.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).isConnected) {
			return [0, 0, __goscript_net.ErrWriteToConnected]
		}
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		if (addr != null) {
			if (!$.stringEqual((addr$ as UnixAddr).Net, __goscript_unixsock_posix.sotypeToNet($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).sotype))) {
				return [0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.EAFNOSUPPORT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
			}
			sa = $.interfaceValue<syscall.Sockaddr | null>(new syscall.SockaddrUnix({Name: (addr$ as UnixAddr).Name}), "*syscall.SockaddrUnix", /* @__PURE__ */ $.pointerType("syscall.SockaddrUnix"))
		}
		return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).fakeNetFD).writeMsg(b, oob, sa)
	}

	public async writeTo(b: $.Slice<number>, addr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[number, $.GoError]> {
		const c: UnixConn | $.VarRef<UnixConn> | null = this;
		const c$: UnixConn = c == null ? $.pointerTarget<UnixConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UnixConn>(c)
		const addr$: UnixAddr = addr == null ? $.pointerTarget<UnixAddr>(addr) : (addr as any).__isVarRef === true ? (addr as any).value : (addr as any).__goValue === undefined ? (addr as any) : $.pointerTarget<UnixAddr>(addr)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).isConnected) {
			return [0, __goscript_net.ErrWriteToConnected]
		}
		if (addr == null) {
			return [0, __goscript_net.errMissingAddress]
		}
		if (!$.stringEqual((addr$ as UnixAddr).Net, __goscript_unixsock_posix.sotypeToNet($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).sotype))) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EAFNOSUPPORT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let sa = new syscall.SockaddrUnix({Name: (addr$ as UnixAddr).Name})
		return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UnixConn).conn.fd).fakeNetFD).writeTo(b, $.interfaceValue<syscall.Sockaddr | null>(sa, "*syscall.SockaddrUnix", /* @__PURE__ */ $.pointerType("syscall.SockaddrUnix")))
	}

	public async Close(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).Close()
	}

	public File(): any {
		return $.pointerValue<__goscript_net.conn>(this.conn).File()
	}

	public LocalAddr(): any {
		return $.pointerValue<__goscript_net.conn>(this.conn).LocalAddr()
	}

	public async Read(b: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).Read(b)
	}

	public RemoteAddr(): any {
		return $.pointerValue<__goscript_net.conn>(this.conn).RemoteAddr()
	}

	public async SetDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).SetDeadline(t)
	}

	public async SetReadBuffer(bytes: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).SetReadBuffer(bytes)
	}

	public async SetReadDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).SetReadDeadline(t)
	}

	public SetWriteBuffer(bytes: any): any {
		return $.pointerValue<__goscript_net.conn>(this.conn).SetWriteBuffer(bytes)
	}

	public async SetWriteDeadline(t: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).SetWriteDeadline(t)
	}

	public async Write(b: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net.conn>(this.conn).Write(b)
	}

	public ok(): any {
		return $.pointerValue<__goscript_net.conn>(this.conn).ok()
	}

	static __typeInfo = $.registerStructType(
		"net.UnixConn",
		() => new UnixConn(),
		() => [{ name: "CloseRead", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "CloseWrite", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "net.Addr" }, { type: "error" }], pointerReceiver: true }, { name: "ReadFromUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UnixAddr") }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsgUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UnixAddr") }, { type: "error" }], pointerReceiver: true }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsgUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteToUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UnixAddr") }, { type: "error" }], pointerReceiver: true }, { name: "readMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UnixAddr") }, { type: "error" }], pointerReceiver: true }, { name: "writeMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		UnixConn,
		() => [{ name: "conn", key: "conn", type: "net.conn", anonymous: true }]
	)
}

export class UnixListener {
	public declare fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null

	public declare path: string

	public declare unlink: boolean

	public declare unlinkOnce: sync.Once

	constructor(__goscriptValue?: boolean, fd$?: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, path$?: string, unlink$?: boolean, unlinkOnce$?: sync.Once) {
		this.fd = fd$ ?? (null! as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
		this.path = path$ ?? ""
		this.unlink = unlink$ ?? false
		this.unlinkOnce = unlinkOnce$ ?? $.markAsStructValue(new sync.Once())
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): UnixListener {
		return new UnixListener(true, this.fd, this.path, this.unlink, $.markAsStructValue($.cloneStructValue(this.unlinkOnce)))
	}

	public __goscriptAssign(source: UnixListener): this {
		this.fd = source.fd
		this.path = source.path
		this.unlink = source.unlink
		$.assignStruct(this.unlinkOnce, source.unlinkOnce)
		return this
	}

	public async Accept(): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		const l$: UnixListener = l == null ? $.pointerTarget<UnixListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<UnixListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).ok() : UnixListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple7: any = await (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).accept() : UnixListener.prototype.accept.call(l))
		let c: UnixConn | $.VarRef<UnixConn> | null = __goscriptTuple7[0]
		let err: $.GoError = __goscriptTuple7[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "accept", $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [$.interfaceValue<__goscript_net.Conn | null>(c, "*net.UnixConn", /* @__PURE__ */ $.pointerType("net.UnixConn")), null]
	}

	public async AcceptUnix(): globalThis.Promise<[UnixConn | $.VarRef<UnixConn> | null, $.GoError]> {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		const l$: UnixListener = l == null ? $.pointerTarget<UnixListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<UnixListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).ok() : UnixListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple8: any = await (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).accept() : UnixListener.prototype.accept.call(l))
		let c: UnixConn | $.VarRef<UnixConn> | null = __goscriptTuple8[0]
		let err: $.GoError = __goscriptTuple8[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "accept", $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [c, null]
	}

	public Addr(): __goscript_net.Addr | null {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		return $.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<UnixListener>(l).fd).laddr
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		const l$: UnixListener = l == null ? $.pointerTarget<UnixListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<UnixListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).ok() : UnixListener.prototype.ok.call(l))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).close() : UnixListener.prototype.close.call(l))
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public File(): [os.File | $.VarRef<os.File> | null, $.GoError] {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		let f: os.File | $.VarRef<os.File> | null = null! as os.File | $.VarRef<os.File> | null
		let err: $.GoError = null! as $.GoError
		const l$: UnixListener = l == null ? $.pointerTarget<UnixListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<UnixListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).ok() : UnixListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple9: any = (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).file() : UnixListener.prototype.file.call(l))
		f = __goscriptTuple9[0]
		err = __goscriptTuple9[1]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "file", $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as UnixListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [f, err]
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).ok() : UnixListener.prototype.ok.call(l))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		return __goscript_fd_fake.netFD.prototype.SetDeadline.call($.pointerValue<UnixListener>(l).fd, t)
	}

	public SetUnlinkOnClose(unlink: boolean): void {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		$.pointerValue<UnixListener>(l).unlink = unlink
	}

	public SyscallConn(): [syscall.RawConn | null, $.GoError] {
		const l: UnixListener | $.VarRef<UnixListener> | null = this;
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as UnixListener).ok() : UnixListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [$.interfaceValue<syscall.RawConn | null>(__goscript_rawconn.newRawListener($.pointerValue<UnixListener>(l).fd), "*net.rawListener", /* @__PURE__ */ $.pointerType("net.rawListener")), null]
	}

	public async accept(): globalThis.Promise<[UnixConn | $.VarRef<UnixConn> | null, $.GoError]> {
		const ln: UnixListener | $.VarRef<UnixListener> | null = this;
		let __goscriptTuple10: any = await __goscript_fd_fake.netFD.prototype.accept.call($.pointerValue<UnixListener>(ln).fd)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple10[0]
		let err: $.GoError = __goscriptTuple10[1]
		if (err != null) {
			return [null, err]
		}
		return [newUnixConn(fd), null]
	}

	public async close(): globalThis.Promise<$.GoError> {
		const ln: UnixListener | $.VarRef<UnixListener> | null = this;
		const ln$: UnixListener = ln == null ? $.pointerTarget<UnixListener>(ln) : (ln as any).__isVarRef === true ? (ln as any).value : (ln as any).__goValue === undefined ? (ln as any) : $.pointerTarget<UnixListener>(ln)
		// The operating system doesn't clean up
		// the file that announcing created, so
		// we have to clean it up ourselves.
		// There's a race here--we can't know for
		// sure whether someone else has come along
		// and replaced our socket name already--
		// but this sequence (remove then close)
		// is at least compatible with the auto-remove
		// sequence in ListenUnix. It's only non-Go
		// programs that can mess us up.
		// Even if there are racy calls to Close, we want to unlink only for the first one.
		void (ln$ as UnixListener).unlinkOnce.Do($.functionValue(() => {
			if (($.indexString((ln$ as UnixListener).path, 0) != 64) && (ln$ as UnixListener).unlink) {
				syscall.Unlink((ln$ as UnixListener).path)
			}
		}, __goscriptStatic7()))
		return __goscript_fd_fake.netFD.prototype.Close.call((ln$ as UnixListener).fd)
	}

	public file(): [os.File | $.VarRef<os.File> | null, $.GoError] {
		const ln: UnixListener | $.VarRef<UnixListener> | null = this;
		let __goscriptTuple11: any = $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<UnixListener>(ln).fd).fakeNetFD).dup()
		let f: os.File | $.VarRef<os.File> | null = __goscriptTuple11[0]
		let err: $.GoError = __goscriptTuple11[1]
		if (err != null) {
			return [null, err]
		}
		return [f, null]
	}

	public ok(): boolean {
		const ln: UnixListener | $.VarRef<UnixListener> | null = this;
		return (ln != null) && ($.pointerValue<UnixListener>(ln).fd != null)
	}

	static __typeInfo = $.registerStructType(
		"net.UnixListener",
		() => new UnixListener(),
		() => [{ name: "Accept", args: [], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "AcceptUnix", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixConn") }, { type: "error" }], pointerReceiver: true }, { name: "Addr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetUnlinkOnClose", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }], pointerReceiver: true }, { name: "accept", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixConn") }, { type: "error" }], pointerReceiver: true }, { name: "close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "file", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		UnixListener,
		() => [{ name: "fd", key: "fd", type: /* @__PURE__ */ $.pointerType("net.netFD") }, { name: "path", key: "path", type: /* @__PURE__ */ $.basicType("string") }, { name: "unlink", key: "unlink", type: /* @__PURE__ */ $.basicType("bool") }, { name: "unlinkOnce", key: "unlinkOnce", type: "sync.Once", goSize: [12, 4] }]
	)
}

export function ResolveUnixAddr(network: string, address: string): [UnixAddr | $.VarRef<UnixAddr> | null, $.GoError] {
	switch (network) {
		case "unix":
		case "unixgram":
		case "unixpacket":
		{
			return [new UnixAddr(false, address, network), null]
			break
		}
		default:
		{
			return [null, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
			break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export function newUnixConn(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null): UnixConn | $.VarRef<UnixConn> | null {
	return new UnixConn(false, new __goscript_net.conn(true, fd))
}

export async function DialUnix(network: string, laddr: UnixAddr | $.VarRef<UnixAddr> | null, raddr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[UnixConn | $.VarRef<UnixConn> | null, $.GoError]> {
	return dialUnix(context.Background(), null, network, laddr, raddr)
}

export async function dialUnix(ctx: context.Context | null, dialer: __goscript_dial.Dialer | $.VarRef<__goscript_dial.Dialer> | null, network: string, laddr: UnixAddr | $.VarRef<UnixAddr> | null, raddr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[UnixConn | $.VarRef<UnixConn> | null, $.GoError]> {
	switch (network) {
		case "unix":
		case "unixgram":
		case "unixpacket":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField5 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField6 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField5, __goscriptLiteralField6, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	let sd = (() => { const __goscriptLiteralField7 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as UnixAddr).String() : UnixAddr.prototype.String.call(raddr)); return new __goscript_dial.sysDialer(false, undefined, network, __goscriptLiteralField7) })()
	if (dialer != null) {
		$.pointerValue<__goscript_dial.sysDialer>(sd).Dialer.__goscriptAssign($.pointerValue<__goscript_dial.Dialer>(dialer))
	}
	let __goscriptTuple6: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as __goscript_dial.sysDialer).dialUnix(ctx, laddr, raddr) : __goscript_dial.sysDialer.prototype.dialUnix.call(sd, ctx, laddr, raddr))
	let c: UnixConn | $.VarRef<UnixConn> | null = __goscriptTuple6[0]
	let err: $.GoError = __goscriptTuple6[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField8 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField9 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField8, __goscriptLiteralField9, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [c, null]
}

export async function ListenUnix(network: string, laddr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[UnixListener | $.VarRef<UnixListener> | null, $.GoError]> {
	switch (network) {
		case "unix":
		case "unixpacket":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField10 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField10, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if (laddr == null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField11 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField11, __goscript_net.errMissingAddress) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let sl = (() => { const __goscriptLiteralField12 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).String() : UnixAddr.prototype.String.call(laddr)); return new __goscript_dial.sysListener(false, undefined, network, __goscriptLiteralField12) })()
	let __goscriptTuple12: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenUnix(context.Background(), laddr) : __goscript_dial.sysListener.prototype.listenUnix.call(sl, context.Background(), laddr))
	let ln: UnixListener | $.VarRef<UnixListener> | null = __goscriptTuple12[0]
	let err: $.GoError = __goscriptTuple12[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField13 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField13, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [ln, null]
}

export async function ListenUnixgram(network: string, laddr: UnixAddr | $.VarRef<UnixAddr> | null): globalThis.Promise<[UnixConn | $.VarRef<UnixConn> | null, $.GoError]> {
	switch (network) {
		case "unixgram":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField14 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField14, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if (laddr == null) {
		return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", network, null, null, __goscript_net.errMissingAddress), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let sl = (() => { const __goscriptLiteralField15 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).String() : UnixAddr.prototype.String.call(laddr)); return new __goscript_dial.sysListener(false, undefined, network, __goscriptLiteralField15) })()
	let __goscriptTuple13: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenUnixgram(context.Background(), laddr) : __goscript_dial.sysListener.prototype.listenUnixgram.call(sl, context.Background(), laddr))
	let c: UnixConn | $.VarRef<UnixConn> | null = __goscriptTuple13[0]
	let err: $.GoError = __goscriptTuple13[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField16 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UnixAddr).opAddr() : UnixAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField16, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [c, null]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (__goscript_net.UnknownNetworkError_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Temporary: (receiver: any) => (__goscript_net.UnknownNetworkError_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (__goscript_net.UnknownNetworkError_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("string", "net.UnknownNetworkError"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["target", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("syscall.SockaddrUnix")]))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}
