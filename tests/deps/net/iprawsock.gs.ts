// Generated file based on iprawsock.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as netip from "@goscript/net/netip/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as singleflight from "@goscript/internal/singleflight/index.js"
import type * as io from "@goscript/io/index.js"
import type * as os from "@goscript/os/index.js"
import * as sync from "@goscript/sync/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import type * as dnsmessage from "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import * as __goscript__interface from "./interface.gs.ts"
import * as __goscript_dial from "./dial.gs.ts"
import type * as __goscript_dnsclient from "./dnsclient.gs.ts"
import type * as __goscript_dnsclient_unix from "./dnsclient_unix.gs.ts"
import type * as __goscript_dnsconfig from "./dnsconfig.gs.ts"
import type * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import * as __goscript_ip from "./ip.gs.ts"
import * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
import * as __goscript_ipsock from "./ipsock.gs.ts"
import * as __goscript_ipsock_posix from "./ipsock_posix.gs.ts"
import * as __goscript_lookup from "./lookup.gs.ts"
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
import type * as __goscript_unixsock from "./unixsock.gs.ts"
import type * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/net/netip/index.js"
import "@goscript/syscall/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "./interface.gs.ts"
import "./lookup.gs.ts"

export class IPAddr {
	public declare IP: __goscript_ip.IP

	public declare Zone: string

	constructor(__goscriptValue?: boolean, IP$?: __goscript_ip.IP, Zone$?: string) {
		this.IP = IP$ ?? (null! as __goscript_ip.IP)
		this.Zone = Zone$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): IPAddr {
		return new IPAddr(true, this.IP, this.Zone)
	}

	public __goscriptAssign(source: IPAddr): this {
		this.IP = source.IP
		this.Zone = source.Zone
		return this
	}

	public Network(): string {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		return "ip"
	}

	public String(): string {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		const a$: IPAddr = a == null ? $.pointerTarget<IPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<IPAddr>(a)
		if (a == null) {
			return "<nil>"
		}
		let ip = __goscript_ip.ipEmptyString(((a$ as IPAddr).IP as __goscript_ip.IP))
		if (!$.stringEqual((a$ as IPAddr).Zone, "")) {
			return ip + "%" + (a$ as IPAddr).Zone
		}
		return ip
	}

	public family(): number {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		const a$: IPAddr = a == null ? $.pointerTarget<IPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<IPAddr>(a)
		if ((a == null) || ($.sliceLen(((a$ as IPAddr).IP as __goscript_ip.IP)) <= 4)) {
			return 2
		}
		if (__goscript_ip.IP_To4((a$ as IPAddr).IP) != null) {
			return 2
		}
		return 3
	}

	public isWildcard(): boolean {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		const a$: IPAddr = a == null ? $.pointerTarget<IPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<IPAddr>(a)
		if ((a == null) || ((a$ as IPAddr).IP == null)) {
			return true
		}
		return __goscript_ip.IP_IsUnspecified((a$ as IPAddr).IP)
	}

	public opAddr(): __goscript_net.Addr | null {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		if (a == null) {
			return null
		}
		return $.interfaceValue<__goscript_net.Addr | null>(a, "*net.IPAddr", /* @__PURE__ */ $.pointerType("net.IPAddr"))
	}

	public sockaddr(family: number): [syscall.Sockaddr | null, $.GoError] {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		const a$: IPAddr = a == null ? $.pointerTarget<IPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<IPAddr>(a)
		if (a == null) {
			return [null, null]
		}
		return __goscript_ipsock_posix.ipToSockaddr(family, ((a$ as IPAddr).IP as __goscript_ip.IP), 0, (a$ as IPAddr).Zone)
	}

	public toLocal(net: string): __goscript_sockaddr_posix.sockaddr | null {
		const a: IPAddr | $.VarRef<IPAddr> | null = this;
		return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>((() => { const __goscriptLiteralField2 = (__goscript_ipsock.loopbackIP(net) as __goscript_ip.IP); return new IPAddr(false, __goscriptLiteralField2, $.pointerValue<IPAddr>(a).Zone) })(), "*net.IPAddr", /* @__PURE__ */ $.pointerType("net.IPAddr"))
	}

	static __typeInfo = $.registerStructType(
		"net.IPAddr",
		() => new IPAddr(),
		() => [{ name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "family", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "isWildcard", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "opAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "sockaddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "toLocal", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.sockaddr" }], pointerReceiver: true }],
		IPAddr,
		() => [{ name: "IP", key: "IP", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.IP") }, { name: "Zone", key: "Zone", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class IPConn {
	public declare conn: __goscript_net.conn

	constructor(__goscriptValue?: boolean, conn$?: __goscript_net.conn) {
		this.conn = conn$ ?? new __goscript_net.conn(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): IPConn {
		return new IPConn(true, this.conn.clone())
	}

	public __goscriptAssign(source: IPConn): this {
		this.conn.__goscriptAssign(source.conn)
		return this
	}

	public async ReadFrom(b: $.Slice<number>): globalThis.Promise<[number, __goscript_net.Addr | null, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if (!(c$ as IPConn).conn.ok()) {
			return [0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple1: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as IPConn).readFrom(b) : IPConn.prototype.readFrom.call(c, b))
		let n: number = __goscriptTuple1[0]
		let addr: IPAddr | $.VarRef<IPAddr> | null = __goscriptTuple1[1]
		let err: $.GoError = __goscriptTuple1[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		if (addr == null) {
			return [n, null, err]
		}
		return [n, $.interfaceValue<__goscript_net.Addr | null>(addr, "*net.IPAddr", /* @__PURE__ */ $.pointerType("net.IPAddr")), err]
	}

	public async ReadFromIP(b: $.Slice<number>): globalThis.Promise<[number, IPAddr | $.VarRef<IPAddr> | null, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if (!(c$ as IPConn).conn.ok()) {
			return [0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple2: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as IPConn).readFrom(b) : IPConn.prototype.readFrom.call(c, b))
		let n: number = __goscriptTuple2[0]
		let addr: IPAddr | $.VarRef<IPAddr> | null = __goscriptTuple2[1]
		let err: $.GoError = __goscriptTuple2[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, addr, err]
	}

	public async ReadMsgIP(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, IPAddr | $.VarRef<IPAddr> | null, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: IPAddr | $.VarRef<IPAddr> | null = null! as IPAddr | $.VarRef<IPAddr> | null
		let err: $.GoError = null! as $.GoError
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if (!(c$ as IPConn).conn.ok()) {
			return [0, 0, 0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple3: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as IPConn).readMsg(b, oob) : IPConn.prototype.readMsg.call(c, b, oob))
		n = __goscriptTuple3[0]
		oobn = __goscriptTuple3[1]
		flags = __goscriptTuple3[2]
		addr = __goscriptTuple3[3]
		err = __goscriptTuple3[4]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, flags, addr, err]
	}

	public SyscallConn(): [syscall.RawConn | null, $.GoError] {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		if (!$.pointerValue<IPConn>(c).conn.ok()) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [$.interfaceValue<syscall.RawConn | null>(__goscript_rawconn.newRawConn($.pointerValue<IPConn>(c).conn.fd), "*net.rawConn", /* @__PURE__ */ $.pointerType("net.rawConn")), null]
	}

	public async WriteMsgIP(b: $.Slice<number>, oob: $.Slice<number>, addr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[number, number, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if (!(c$ as IPConn).conn.ok()) {
			return [0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple4: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as IPConn).writeMsg(b, oob, addr) : IPConn.prototype.writeMsg.call(c, b, oob, addr))
		n = __goscriptTuple4[0]
		oobn = __goscriptTuple4[1]
		err = __goscriptTuple4[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField3 = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(addr)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, __goscriptLiteralField3, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, err]
	}

	public async WriteTo(b: $.Slice<number>, addr: __goscript_net.Addr | null): globalThis.Promise<[number, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if (!(c$ as IPConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple5: any = $.typeAssertTuple<IPAddr | $.VarRef<IPAddr> | null>(addr, /* @__PURE__ */ $.pointerType("net.IPAddr"))
		let a: IPAddr | $.VarRef<IPAddr> | null = __goscriptTuple5[0]
		let ok: boolean = __goscriptTuple5[1]
		if (!ok) {
			return [0, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, addr, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as IPConn).writeTo(b, a) : IPConn.prototype.writeTo.call(c, b, a))
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField4 = (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(a)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, __goscriptLiteralField4, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async WriteToIP(b: $.Slice<number>, addr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[number, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if (!(c$ as IPConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as IPConn).writeTo(b, addr) : IPConn.prototype.writeTo.call(c, b, addr))
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField5 = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(addr)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).laddr, __goscriptLiteralField5, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async readFrom(b: $.Slice<number>): globalThis.Promise<[number, IPAddr | $.VarRef<IPAddr> | null, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		// TODO(cw,rsc): consider using readv if we know the family
		// type to avoid the header trim/copy
		let addr: IPAddr | $.VarRef<IPAddr> | null = null! as IPAddr | $.VarRef<IPAddr> | null
		let [n, sa, err] = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<IPConn>(c).conn.fd).fakeNetFD).readFrom(b)
		{
			const __goscriptTypeSwitchValue: any = sa
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic8())) {
				case 0:
					{
						let sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null = $.typeAssert<syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4")).value
						addr = new IPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet4>(sa), __goscriptStatic6()), "Addr"), 0, undefined) as __goscript_ip.IP))
						n = __goscript_iprawsock_posix.stripIPv4Header(n, b)
					}
					break
				case 1:
					{
						let sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null = $.typeAssert<syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")).value
						addr = (() => { const __goscriptLiteralField6 = $.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name($.pointerValue<syscall.SockaddrInet6>(sa).ZoneId); return new IPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet6>(sa), __goscriptStatic7()), "Addr"), 0, undefined) as __goscript_ip.IP), __goscriptLiteralField6) })()
					}
					break
			}
		}
		return [n, addr, err]
	}

	public async readMsg(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, IPAddr | $.VarRef<IPAddr> | null, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: IPAddr | $.VarRef<IPAddr> | null = null! as IPAddr | $.VarRef<IPAddr> | null
		let err: $.GoError = null! as $.GoError
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		let __goscriptTuple6: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<IPConn>(c).conn.fd).fakeNetFD).readMsg(b, oob, 0)
		n = __goscriptTuple6[0]
		oobn = __goscriptTuple6[1]
		flags = __goscriptTuple6[2]
		sa = __goscriptTuple6[3]
		err = __goscriptTuple6[4]
		{
			const __goscriptTypeSwitchValue: any = sa
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic8())) {
				case 0:
					{
						let sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null = $.typeAssert<syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4")).value
						addr = new IPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet4>(sa), __goscriptStatic6()), "Addr"), 0, undefined) as __goscript_ip.IP))
					}
					break
				case 1:
					{
						let sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null = $.typeAssert<syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")).value
						addr = (() => { const __goscriptLiteralField7 = $.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name($.pointerValue<syscall.SockaddrInet6>(sa).ZoneId); return new IPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet6>(sa), __goscriptStatic7()), "Addr"), 0, undefined) as __goscript_ip.IP), __goscriptLiteralField7) })()
					}
					break
			}
		}
		return [n, oobn, flags, addr, err]
	}

	public async writeMsg(b: $.Slice<number>, oob: $.Slice<number>, addr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[number, number, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).isConnected) {
			return [0, 0, __goscript_net.ErrWriteToConnected]
		}
		if (addr == null) {
			return [0, 0, __goscript_net.errMissingAddress]
		}
		let __goscriptTuple7: any = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as IPAddr).sockaddr($.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).family) : IPAddr.prototype.sockaddr.call(addr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).family))
		let sa: syscall.Sockaddr | null = __goscriptTuple7[0]
		err = __goscriptTuple7[1]
		if (err != null) {
			return [0, 0, err]
		}
		return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).fakeNetFD).writeMsg(b, oob, sa)
	}

	public async writeTo(b: $.Slice<number>, addr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[number, $.GoError]> {
		const c: IPConn | $.VarRef<IPConn> | null = this;
		const c$: IPConn = c == null ? $.pointerTarget<IPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<IPConn>(c)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).isConnected) {
			return [0, __goscript_net.ErrWriteToConnected]
		}
		if (addr == null) {
			return [0, __goscript_net.errMissingAddress]
		}
		let [sa, err] = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as IPAddr).sockaddr($.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).family) : IPAddr.prototype.sockaddr.call(addr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).family))
		if (err != null) {
			return [0, err]
		}
		return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as IPConn).conn.fd).fakeNetFD).writeTo(b, sa)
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
		"net.IPConn",
		() => new IPConn(),
		() => [{ name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "net.Addr" }, { type: "error" }], pointerReceiver: true }, { name: "ReadFromIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.IPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsgIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.IPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsgIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteToIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.IPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "readMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.IPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "writeMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		IPConn,
		() => [{ name: "conn", key: "conn", type: "net.conn", anonymous: true }]
	)
}

export function ipAddrFromAddr(addr: netip.Addr): IPAddr | $.VarRef<IPAddr> | null {
	return (() => { const __goscriptLiteralField0 = (addr.AsSlice() as __goscript_ip.IP); const __goscriptLiteralField1 = addr.Zone(); return new IPAddr(false, __goscriptLiteralField0, __goscriptLiteralField1) })()
}

export async function ResolveIPAddr(network: string, address: string): globalThis.Promise<[IPAddr | $.VarRef<IPAddr> | null, $.GoError]> {
	if ($.stringEqual(network, "")) {
		network = "ip"
	}
	let [afnet, , err] = await __goscript_dial.parseNetwork(context.Background(), network, false)
	if (err != null) {
		return [null, err]
	}
	switch (afnet) {
		case "ip":
		case "ip4":
		case "ip6":
		{
			break
		}
		default:
		{
			return [null, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
			break
		}
	}
	let __goscriptTuple0: any = await __goscript_lookup.Resolver.prototype.internetAddrList.call(__goscript_lookup.DefaultResolver, context.Background(), afnet, address)
	let addrs: __goscript_ipsock.addrList = (__goscriptTuple0[0] as __goscript_ipsock.addrList)
	err = __goscriptTuple0[1]
	if (err != null) {
		return [null, err]
	}
	return [$.mustTypeAssert<IPAddr | $.VarRef<IPAddr> | null>(await __goscript_ipsock.addrList_forResolve(addrs, network, address), /* @__PURE__ */ $.pointerType("net.IPAddr")), null]
}

export function newIPConn(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null): IPConn | $.VarRef<IPConn> | null {
	return new IPConn(false, new __goscript_net.conn(true, fd))
}

export async function DialIP(network: string, laddr: IPAddr | $.VarRef<IPAddr> | null, raddr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[IPConn | $.VarRef<IPConn> | null, $.GoError]> {
	return dialIP(context.Background(), null, network, laddr, raddr)
}

export async function dialIP(ctx: context.Context | null, dialer: __goscript_dial.Dialer | $.VarRef<__goscript_dial.Dialer> | null, network: string, laddr: IPAddr | $.VarRef<IPAddr> | null, raddr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[IPConn | $.VarRef<IPConn> | null, $.GoError]> {
	if (raddr == null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField8 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField8, null, __goscript_net.errMissingAddress) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let sd = (() => { const __goscriptLiteralField9 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as IPAddr).String() : IPAddr.prototype.String.call(raddr)); return new __goscript_dial.sysDialer(false, undefined, network, __goscriptLiteralField9) })()
	if (dialer != null) {
		$.pointerValue<__goscript_dial.sysDialer>(sd).Dialer.__goscriptAssign($.pointerValue<__goscript_dial.Dialer>(dialer))
	}
	let __goscriptTuple8: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as __goscript_dial.sysDialer).dialIP(ctx, laddr, raddr) : __goscript_dial.sysDialer.prototype.dialIP.call(sd, ctx, laddr, raddr))
	let c: IPConn | $.VarRef<IPConn> | null = __goscriptTuple8[0]
	let err: $.GoError = __goscriptTuple8[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField10 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField11 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField10, __goscriptLiteralField11, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [c, null]
}

export async function ListenIP(network: string, laddr: IPAddr | $.VarRef<IPAddr> | null): globalThis.Promise<[IPConn | $.VarRef<IPConn> | null, $.GoError]> {
	if (laddr == null) {
		laddr = new IPAddr()
	}
	let sl = (() => { const __goscriptLiteralField12 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as IPAddr).String() : IPAddr.prototype.String.call(laddr)); return new __goscript_dial.sysListener(false, undefined, network, __goscriptLiteralField12) })()
	let __goscriptTuple9: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenIP(context.Background(), laddr) : __goscript_dial.sysListener.prototype.listenIP.call(sl, context.Background(), laddr))
	let c: IPConn | $.VarRef<IPConn> | null = __goscriptTuple9[0]
	let err: $.GoError = __goscriptTuple9[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField13 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as IPAddr).opAddr() : IPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField13, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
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
	return __goscriptStatic6$value ??= ({ size: 16, align: 8, kind: "reference", reference: "syscall.SockaddrInet4" })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 32, align: 8, kind: "reference", reference: "syscall.SockaddrInet6" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("syscall.SockaddrInet4"), /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")]))
}
