// Generated file based on udpsock.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as strconv from "@goscript/internal/strconv/index.js"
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
import type * as __goscript_iprawsock from "./iprawsock.gs.ts"
import type * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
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
import type * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import type * as __goscript_unixsock from "./unixsock.gs.ts"
import type * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "./interface.gs.ts"
import "./lookup.gs.ts"

export class UDPAddr {
	public declare IP: __goscript_ip.IP

	public declare Port: number

	public declare Zone: string

	constructor(__goscriptValue?: boolean, IP$?: __goscript_ip.IP, Port$?: number, Zone$?: string) {
		this.IP = IP$ ?? (null! as __goscript_ip.IP)
		this.Port = Port$ ?? 0
		this.Zone = Zone$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): UDPAddr {
		return new UDPAddr(true, this.IP, this.Port, this.Zone)
	}

	public __goscriptAssign(source: UDPAddr): this {
		this.IP = source.IP
		this.Port = source.Port
		this.Zone = source.Zone
		return this
	}

	public AddrPort(): netip.AddrPort {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		const a$: UDPAddr = a == null ? $.pointerTarget<UDPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<UDPAddr>(a)
		if (a == null) {
			return new netip.AddrPort(true)
		}
		let [na, ] = netip.AddrFromSlice((a$ as UDPAddr).IP)
		na = na.__goscriptAssign($.markAsStructValue($.cloneStructValue(na)).WithZone((a$ as UDPAddr).Zone))
		return netip.AddrPortFrom(na, $.uint((a$ as UDPAddr).Port, 16))
	}

	public Network(): string {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		return "udp"
	}

	public String(): string {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		const a$: UDPAddr = a == null ? $.pointerTarget<UDPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<UDPAddr>(a)
		if (a == null) {
			return "<nil>"
		}
		let ip = __goscript_ip.ipEmptyString(((a$ as UDPAddr).IP as __goscript_ip.IP))
		if (!$.stringEqual((a$ as UDPAddr).Zone, "")) {
			return __goscript_ipsock.JoinHostPort(ip + "%" + (a$ as UDPAddr).Zone, strconv.Itoa((a$ as UDPAddr).Port))
		}
		return __goscript_ipsock.JoinHostPort(ip, strconv.Itoa((a$ as UDPAddr).Port))
	}

	public family(): number {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		const a$: UDPAddr = a == null ? $.pointerTarget<UDPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<UDPAddr>(a)
		if ((a == null) || ($.sliceLen(((a$ as UDPAddr).IP as __goscript_ip.IP)) <= 4)) {
			return 2
		}
		if (__goscript_ip.IP_To4((a$ as UDPAddr).IP) != null) {
			return 2
		}
		return 3
	}

	public isWildcard(): boolean {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		const a$: UDPAddr = a == null ? $.pointerTarget<UDPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<UDPAddr>(a)
		if ((a == null) || ((a$ as UDPAddr).IP == null)) {
			return true
		}
		return __goscript_ip.IP_IsUnspecified((a$ as UDPAddr).IP)
	}

	public opAddr(): __goscript_net.Addr | null {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		if (a == null) {
			return null
		}
		return $.interfaceValue<__goscript_net.Addr | null>(a, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
	}

	public sockaddr(family: number): [syscall.Sockaddr | null, $.GoError] {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		const a$: UDPAddr = a == null ? $.pointerTarget<UDPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<UDPAddr>(a)
		if (a == null) {
			return [null, null]
		}
		return __goscript_ipsock_posix.ipToSockaddr(family, ((a$ as UDPAddr).IP as __goscript_ip.IP), (a$ as UDPAddr).Port, (a$ as UDPAddr).Zone)
	}

	public toLocal(net: string): __goscript_sockaddr_posix.sockaddr | null {
		const a: UDPAddr | $.VarRef<UDPAddr> | null = this;
		const a$: UDPAddr = a == null ? $.pointerTarget<UDPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<UDPAddr>(a)
		return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>((() => { const __goscriptLiteralField0 = (__goscript_ipsock.loopbackIP(net) as __goscript_ip.IP); return new UDPAddr(false, __goscriptLiteralField0, (a$ as UDPAddr).Port, (a$ as UDPAddr).Zone) })(), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
	}

	static __typeInfo = $.registerStructType(
		"net.UDPAddr",
		() => new UDPAddr(),
		() => [{ name: "AddrPort", args: [], returns: [{ type: "netip.AddrPort" }], pointerReceiver: true }, { name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "family", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "isWildcard", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "opAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "sockaddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "toLocal", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.sockaddr" }], pointerReceiver: true }],
		UDPAddr,
		() => [{ name: "IP", key: "IP", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.IP") }, { name: "Port", key: "Port", type: /* @__PURE__ */ $.basicType("int") }, { name: "Zone", key: "Zone", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class addrPortUDPAddr {
	public declare AddrPort: netip.AddrPort

	constructor(__goscriptValue?: boolean, AddrPort$?: netip.AddrPort) {
		this.AddrPort = AddrPort$ ?? new netip.AddrPort(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): addrPortUDPAddr {
		return new addrPortUDPAddr(true, this.AddrPort.clone())
	}

	public __goscriptAssign(source: addrPortUDPAddr): this {
		this.AddrPort.__goscriptAssign(source.AddrPort)
		return this
	}

	public Network(): string {
		return "udp"
	}

	public Addr(): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).Addr()
	}

	public AppendBinary(b: any): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).AppendBinary(b)
	}

	public AppendText(b: any): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).AppendText(b)
	}

	public AppendTo(b: any): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).AppendTo(b)
	}

	public Compare(p2: any): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).Compare(p2)
	}

	public IsValid(): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).IsValid()
	}

	public MarshalBinary(): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).MarshalBinary()
	}

	public MarshalText(): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).MarshalText()
	}

	public Port(): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).Port()
	}

	public String(): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).String()
	}

	public UnmarshalBinary(b: any): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).UnmarshalBinary(b)
	}

	public UnmarshalText(text: any): any {
		return $.pointerValue<netip.AddrPort>(this.AddrPort).UnmarshalText(text)
	}

	static __typeInfo = $.registerStructType(
		"net.addrPortUDPAddr",
		() => new addrPortUDPAddr(),
		() => [{ name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Addr", args: [], returns: [{ type: "netip.Addr" }] }, { name: "AppendBinary", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "AppendText", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "AppendTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }] }, { name: "Compare", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "IsValid", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "MarshalBinary", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "MarshalText", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "Port", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint16") }] }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "UnmarshalBinary", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "UnmarshalText", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		addrPortUDPAddr,
		() => [{ name: "AddrPort", key: "AddrPort", type: "netip.AddrPort", anonymous: true }]
	)
}

export class UDPConn {
	public declare conn: __goscript_net.conn

	constructor(__goscriptValue?: boolean, conn$?: __goscript_net.conn) {
		this.conn = conn$ ?? new __goscript_net.conn(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): UDPConn {
		return new UDPConn(true, this.conn.clone())
	}

	public __goscriptAssign(source: UDPConn): this {
		this.conn.__goscriptAssign(source.conn)
		return this
	}

	public async ReadFrom(b: $.Slice<number>): globalThis.Promise<[number, __goscript_net.Addr | null, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let __goscriptTuple1: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).readFromUDP(b, new UDPAddr()) : UDPConn.prototype.readFromUDP.call(c, b, new UDPAddr()))
		let n: number = __goscriptTuple1[0]
		let addr: UDPAddr | $.VarRef<UDPAddr> | null = __goscriptTuple1[1]
		let err: $.GoError = __goscriptTuple1[2]
		if (addr == null) {
			// Return Addr(nil), not Addr(*UDPConn(nil)).
			return [n, null, err]
		}
		return [n, $.interfaceValue<__goscript_net.Addr | null>(addr, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")), err]
	}

	public async ReadFromUDP(b: $.Slice<number>): globalThis.Promise<[number, UDPAddr | $.VarRef<UDPAddr> | null, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let addr: UDPAddr | $.VarRef<UDPAddr> | null = null! as UDPAddr | $.VarRef<UDPAddr> | null
		let err: $.GoError = null! as $.GoError
		// This function is designed to allow the caller to control the lifetime
		// of the returned *UDPAddr and thereby prevent an allocation.
		// See https://blog.filippo.io/efficient-go-apis-with-the-inliner/.
		// The real work is done by readFromUDP, below.
		return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).readFromUDP(b, new UDPAddr()) : UDPConn.prototype.readFromUDP.call(c, b, new UDPAddr()))
	}

	public async ReadFromUDPAddrPort(b: $.Slice<number>): globalThis.Promise<[number, netip.AddrPort, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let addr: netip.AddrPort = new netip.AddrPort(true)
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, new netip.AddrPort(true), $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple2: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).readFromAddrPort(b) : UDPConn.prototype.readFromAddrPort.call(c, b))
		n = __goscriptTuple2[0]
		addr = addr.__goscriptAssign(__goscriptTuple2[1])
		err = __goscriptTuple2[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, addr, err]
	}

	public async ReadMsgUDP(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, UDPAddr | $.VarRef<UDPAddr> | null, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: UDPAddr | $.VarRef<UDPAddr> | null = null! as UDPAddr | $.VarRef<UDPAddr> | null
		let err: $.GoError = null! as $.GoError
		let ap: netip.AddrPort = new netip.AddrPort(true)
		let __goscriptTuple3: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).ReadMsgUDPAddrPort(b, oob) : UDPConn.prototype.ReadMsgUDPAddrPort.call(c, b, oob))
		n = __goscriptTuple3[0]
		oobn = __goscriptTuple3[1]
		flags = __goscriptTuple3[2]
		ap = ap.__goscriptAssign(__goscriptTuple3[3])
		err = __goscriptTuple3[4]
		if (ap.IsValid()) {
			addr = UDPAddrFromAddrPort(ap)
		}
		return [n, oobn, flags, addr, err]
	}

	public async ReadMsgUDPAddrPort(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, netip.AddrPort, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: netip.AddrPort = new netip.AddrPort(true)
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, 0, 0, new netip.AddrPort(true), $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple4: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).readMsg(b, oob) : UDPConn.prototype.readMsg.call(c, b, oob))
		n = __goscriptTuple4[0]
		oobn = __goscriptTuple4[1]
		flags = __goscriptTuple4[2]
		addr = addr.__goscriptAssign(__goscriptTuple4[3])
		err = __goscriptTuple4[4]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, flags, addr, err]
	}

	public SyscallConn(): [syscall.RawConn | null, $.GoError] {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		if (!$.pointerValue<UDPConn>(c).conn.ok()) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [$.interfaceValue<syscall.RawConn | null>(__goscript_rawconn.newRawConn($.pointerValue<UDPConn>(c).conn.fd), "*net.rawConn", /* @__PURE__ */ $.pointerType("net.rawConn")), null]
	}

	public async WriteMsgUDP(b: $.Slice<number>, oob: $.Slice<number>, addr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[number, number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple5: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).writeMsg(b, oob, addr) : UDPConn.prototype.writeMsg.call(c, b, oob, addr))
		n = __goscriptTuple5[0]
		oobn = __goscriptTuple5[1]
		err = __goscriptTuple5[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField4 = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(addr)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, __goscriptLiteralField4, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, err]
	}

	public async WriteMsgUDPAddrPort(b: $.Slice<number>, oob: $.Slice<number>, addr: netip.AddrPort): globalThis.Promise<[number, number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, 0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple6: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).writeMsgAddrPort(b, oob, addr) : UDPConn.prototype.writeMsgAddrPort.call(c, b, oob, addr))
		n = __goscriptTuple6[0]
		oobn = __goscriptTuple6[1]
		err = __goscriptTuple6[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, $.structInterfaceValue<__goscript_net.Addr | null>(new addrPortUDPAddr(true, (addr).clone()), "net.addrPortUDPAddr", "net.addrPortUDPAddr"), err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, oobn, err]
	}

	public async WriteTo(b: $.Slice<number>, addr: __goscript_net.Addr | null): globalThis.Promise<[number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple7: any = $.typeAssertTuple<UDPAddr | $.VarRef<UDPAddr> | null>(addr, /* @__PURE__ */ $.pointerType("net.UDPAddr"))
		let a: UDPAddr | $.VarRef<UDPAddr> | null = __goscriptTuple7[0]
		let ok: boolean = __goscriptTuple7[1]
		if (!ok) {
			return [0, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, addr, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).writeTo(b, a) : UDPConn.prototype.writeTo.call(c, b, a))
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField5 = (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(a)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, __goscriptLiteralField5, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async WriteToUDP(b: $.Slice<number>, addr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).writeTo(b, addr) : UDPConn.prototype.writeTo.call(c, b, addr))
		if (err != null) {
			err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField6 = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(addr)); return new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, __goscriptLiteralField6, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async WriteToUDPAddrPort(b: $.Slice<number>, addr: netip.AddrPort): globalThis.Promise<[number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).writeToAddrPort(b, addr) : UDPConn.prototype.writeToAddrPort.call(c, b, addr))
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "write", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, $.structInterfaceValue<__goscript_net.Addr | null>(new addrPortUDPAddr(true, (addr).clone()), "net.addrPortUDPAddr", "net.addrPortUDPAddr"), err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async readFrom(b: $.Slice<number>, addr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[number, UDPAddr | $.VarRef<UDPAddr> | null, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		let n = 0
		let err: $.GoError = null! as $.GoError
		switch ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) {
			case syscall.AF_INET:
			{
				let _from = $.varRef($.markAsStructValue(new syscall.SockaddrInet4()))
				let __goscriptTuple8: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).readFromInet4(b, _from)
				n = __goscriptTuple8[0]
				err = __goscriptTuple8[1]
				if (err == null) {
					let ip = $.cloneArrayValue(_from.value.Addr)
					$.pointerValue<UDPAddr>(addr).__goscriptAssign(new UDPAddr(true, ($.goSlice(ip, undefined, undefined) as __goscript_ip.IP), _from.value.Port))
				}
				break
			}
			case syscall.AF_INET6:
			{
				let _from = $.varRef($.markAsStructValue(new syscall.SockaddrInet6()))
				let __goscriptTuple9: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).readFromInet6(b, _from)
				n = __goscriptTuple9[0]
				err = __goscriptTuple9[1]
				if (err == null) {
					let ip = $.cloneArrayValue(_from.value.Addr)
					$.pointerValue<UDPAddr>(addr).__goscriptAssign((() => { const __goscriptLiteralField7 = $.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name(_from.value.ZoneId); return new UDPAddr(true, ($.goSlice(ip, undefined, undefined) as __goscript_ip.IP), _from.value.Port, __goscriptLiteralField7) })())
				}
				break
			}
		}
		if (err != null) {
			// No sockaddr, so don't return UDPAddr.
			addr = null
		}
		return [n, addr, err]
	}

	public async readFromAddrPort(b: $.Slice<number>): globalThis.Promise<[number, netip.AddrPort, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let addr: netip.AddrPort = new netip.AddrPort(true)
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		let ip: netip.Addr = new netip.Addr(true)
		let port = 0
		switch ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) {
			case syscall.AF_INET:
			{
				let _from = $.varRef($.markAsStructValue(new syscall.SockaddrInet4()))
				let __goscriptTuple10: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).readFromInet4(b, _from)
				n = __goscriptTuple10[0]
				err = __goscriptTuple10[1]
				if (err == null) {
					ip = ip.__goscriptAssign(netip.AddrFrom4($.cloneArrayValue(_from.value.Addr)))
					port = _from.value.Port
				}
				break
			}
			case syscall.AF_INET6:
			{
				let _from = $.varRef($.markAsStructValue(new syscall.SockaddrInet6()))
				let __goscriptTuple11: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).readFromInet6(b, _from)
				n = __goscriptTuple11[0]
				err = __goscriptTuple11[1]
				if (err == null) {
					ip = ip.__goscriptAssign($.markAsStructValue($.cloneStructValue(netip.AddrFrom16($.cloneArrayValue(_from.value.Addr)))).WithZone($.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name(_from.value.ZoneId)))
					port = _from.value.Port
				}
				break
			}
		}
		if (err == null) {
			addr = addr.__goscriptAssign(netip.AddrPortFrom(ip, $.uint(port, 16)))
		}
		return [n, addr, err]
	}

	public async readFromUDP(b: $.Slice<number>, addr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[number, UDPAddr | $.VarRef<UDPAddr> | null, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if (!(c$ as UDPConn).conn.ok()) {
			return [0, null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple12: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as UDPConn).readFrom(b, addr) : UDPConn.prototype.readFrom.call(c, b, addr))
		let n: number = __goscriptTuple12[0]
		addr = __goscriptTuple12[1]
		let err: $.GoError = __goscriptTuple12[2]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, addr, err]
	}

	public async readMsg(b: $.Slice<number>, oob: $.Slice<number>): globalThis.Promise<[number, number, number, netip.AddrPort, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let flags = 0
		let addr: netip.AddrPort = new netip.AddrPort(true)
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		switch ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) {
			case syscall.AF_INET:
			{
				let sa = $.varRef($.markAsStructValue(new syscall.SockaddrInet4()))
				let __goscriptTuple13: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).readMsgInet4(b, oob, 0, sa)
				n = __goscriptTuple13[0]
				oobn = __goscriptTuple13[1]
				flags = __goscriptTuple13[2]
				err = __goscriptTuple13[3]
				let ip = netip.AddrFrom4($.cloneArrayValue(sa.value.Addr))
				addr = addr.__goscriptAssign(netip.AddrPortFrom(ip, $.uint(sa.value.Port, 16)))
				break
			}
			case syscall.AF_INET6:
			{
				let sa = $.varRef($.markAsStructValue(new syscall.SockaddrInet6()))
				let __goscriptTuple14: any = await $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).readMsgInet6(b, oob, 0, sa)
				n = __goscriptTuple14[0]
				oobn = __goscriptTuple14[1]
				flags = __goscriptTuple14[2]
				err = __goscriptTuple14[3]
				let ip = $.markAsStructValue($.cloneStructValue(netip.AddrFrom16($.cloneArrayValue(sa.value.Addr)))).WithZone($.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name(sa.value.ZoneId))
				addr = addr.__goscriptAssign(netip.AddrPortFrom(ip, $.uint(sa.value.Port, 16)))
				break
			}
		}
		return [n, oobn, flags, addr, err]
	}

	public async writeMsg(b: $.Slice<number>, oob: $.Slice<number>, addr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[number, number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).isConnected && (addr != null)) {
			return [0, 0, __goscript_net.ErrWriteToConnected]
		}
		if (!$.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).isConnected && (addr == null)) {
			return [0, 0, __goscript_net.errMissingAddress]
		}
		let __goscriptTuple15: any = (addr !== null && (addr as any).__isVarRef !== true && (addr as any).__goValue === undefined ? ((addr as any) as UDPAddr).sockaddr($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) : UDPAddr.prototype.sockaddr.call(addr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family))
		let sa: syscall.Sockaddr | null = __goscriptTuple15[0]
		err = __goscriptTuple15[1]
		if (err != null) {
			return [0, 0, err]
		}
		return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeMsg(b, oob, sa)
	}

	public async writeMsgAddrPort(b: $.Slice<number>, oob: $.Slice<number>, addr: netip.AddrPort): globalThis.Promise<[number, number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).isConnected && addr.IsValid()) {
			return [0, 0, __goscript_net.ErrWriteToConnected]
		}
		if (!$.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).isConnected && !addr.IsValid()) {
			return [0, 0, __goscript_net.errMissingAddress]
		}

		switch ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) {
			case syscall.AF_INET:
			{
				let sap: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null = null! as syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null
				if (addr.IsValid()) {
					let __goscriptTuple16: any = __goscript_ipsock_posix.addrPortToSockaddrInet4(addr)
					let sa: $.VarRef<syscall.SockaddrInet4> = $.varRef(__goscriptTuple16[0])
					let __goscriptShadow0: $.GoError = __goscriptTuple16[1]
					if (__goscriptShadow0 != null) {
						return [0, 0, __goscriptShadow0]
					}
					sap = sa
				}
				return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeMsgInet4(b, oob, sap)
				break
			}
			case syscall.AF_INET6:
			{
				let sap: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null = null! as syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null
				if (addr.IsValid()) {
					let __goscriptTuple17: any = __goscript_ipsock_posix.addrPortToSockaddrInet6(addr)
					let sa: $.VarRef<syscall.SockaddrInet6> = $.varRef(__goscriptTuple17[0])
					let __goscriptShadow1: $.GoError = __goscriptTuple17[1]
					if (__goscriptShadow1 != null) {
						return [0, 0, __goscriptShadow1]
					}
					sap = sa
				}
				return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeMsgInet6(b, oob, sap)
				break
			}
			default:
			{
				return [0, 0, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField8 = $.markAsStructValue($.cloneStructValue(addr.Addr())).String(); return new __goscript_net.AddrError(false, "invalid address family", __goscriptLiteralField8) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))]
				break
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async writeTo(b: $.Slice<number>, addr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		const addr$: UDPAddr = addr == null ? $.pointerTarget<UDPAddr>(addr) : (addr as any).__isVarRef === true ? (addr as any).value : (addr as any).__goValue === undefined ? (addr as any) : $.pointerTarget<UDPAddr>(addr)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).isConnected) {
			return [0, __goscript_net.ErrWriteToConnected]
		}
		if (addr == null) {
			return [0, __goscript_net.errMissingAddress]
		}

		switch ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) {
			case syscall.AF_INET:
			{
				let __goscriptTuple18: any = __goscript_ipsock_posix.ipToSockaddrInet4(((addr$ as UDPAddr).IP as __goscript_ip.IP), (addr$ as UDPAddr).Port)
				let sa: $.VarRef<syscall.SockaddrInet4> = $.varRef(__goscriptTuple18[0])
				let err: $.GoError = __goscriptTuple18[1]
				if (err != null) {
					return [0, err]
				}
				return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeToInet4(b, sa)
				break
			}
			case syscall.AF_INET6:
			{
				let __goscriptTuple19: any = __goscript_ipsock_posix.ipToSockaddrInet6(((addr$ as UDPAddr).IP as __goscript_ip.IP), (addr$ as UDPAddr).Port, (addr$ as UDPAddr).Zone)
				let sa: $.VarRef<syscall.SockaddrInet6> = $.varRef(__goscriptTuple19[0])
				let err: $.GoError = __goscriptTuple19[1]
				if (err != null) {
					return [0, err]
				}
				return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeToInet6(b, sa)
				break
			}
			default:
			{
				return [0, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField9 = __goscript_ip.IP_String((addr$ as UDPAddr).IP); return new __goscript_net.AddrError(false, "invalid address family", __goscriptLiteralField9) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))]
				break
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async writeToAddrPort(b: $.Slice<number>, addr: netip.AddrPort): globalThis.Promise<[number, $.GoError]> {
		const c: UDPConn | $.VarRef<UDPConn> | null = this;
		const c$: UDPConn = c == null ? $.pointerTarget<UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<UDPConn>(c)
		if ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).isConnected) {
			return [0, __goscript_net.ErrWriteToConnected]
		}
		if (!addr.IsValid()) {
			return [0, __goscript_net.errMissingAddress]
		}

		switch ($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).family) {
			case syscall.AF_INET:
			{
				let __goscriptTuple20: any = __goscript_ipsock_posix.addrPortToSockaddrInet4(addr)
				let sa: $.VarRef<syscall.SockaddrInet4> = $.varRef(__goscriptTuple20[0])
				let err: $.GoError = __goscriptTuple20[1]
				if (err != null) {
					return [0, err]
				}
				return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeToInet4(b, sa)
				break
			}
			case syscall.AF_INET6:
			{
				let __goscriptTuple21: any = __goscript_ipsock_posix.addrPortToSockaddrInet6(addr)
				let sa: $.VarRef<syscall.SockaddrInet6> = $.varRef(__goscriptTuple21[0])
				let err: $.GoError = __goscriptTuple21[1]
				if (err != null) {
					return [0, err]
				}
				return $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((c$ as UDPConn).conn.fd).fakeNetFD).writeToInet6(b, sa)
				break
			}
			default:
			{
				return [0, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField10 = $.markAsStructValue($.cloneStructValue(addr.Addr())).String(); return new __goscript_net.AddrError(false, "invalid address family", __goscriptLiteralField10) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))]
				break
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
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
		"net.UDPConn",
		() => new UDPConn(),
		() => [{ name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "net.Addr" }, { type: "error" }], pointerReceiver: true }, { name: "ReadFromUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UDPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "ReadFromUDPAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "netip.AddrPort" }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsgUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UDPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsgUDPAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "netip.AddrPort" }, { type: "error" }], pointerReceiver: true }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsgUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsgUDPAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteToUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteToUDPAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UDPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "readFromAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "netip.AddrPort" }, { type: "error" }], pointerReceiver: true }, { name: "readFromUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.pointerType("net.UDPAddr") }, { type: "error" }], pointerReceiver: true }, { name: "readMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "netip.AddrPort" }, { type: "error" }], pointerReceiver: true }, { name: "writeMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeMsgAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeToAddrPort", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		UDPConn,
		() => [{ name: "conn", key: "conn", type: "net.conn", anonymous: true }]
	)
}

export async function ResolveUDPAddr(network: string, address: string): globalThis.Promise<[UDPAddr | $.VarRef<UDPAddr> | null, $.GoError]> {
	switch (network) {
		case "udp":
		case "udp4":
		case "udp6":
		{
			break
		}
		case "":
		{
			network = "udp"
			break
		}
		default:
		{
			return [null, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
			break
		}
	}
	let __goscriptTuple0: any = await __goscript_lookup.Resolver.prototype.internetAddrList.call(__goscript_lookup.DefaultResolver, context.Background(), network, address)
	let addrs: __goscript_ipsock.addrList = (__goscriptTuple0[0] as __goscript_ipsock.addrList)
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		return [null, err]
	}
	return [$.mustTypeAssert<UDPAddr | $.VarRef<UDPAddr> | null>(await __goscript_ipsock.addrList_forResolve(addrs, network, address), /* @__PURE__ */ $.pointerType("net.UDPAddr")), null]
}

export function UDPAddrFromAddrPort(addr: netip.AddrPort): UDPAddr | $.VarRef<UDPAddr> | null {
	return (() => { const __goscriptLiteralField1 = ($.markAsStructValue($.cloneStructValue(addr.Addr())).AsSlice() as __goscript_ip.IP); const __goscriptLiteralField2 = $.markAsStructValue($.cloneStructValue(addr.Addr())).Zone(); const __goscriptLiteralField3 = addr.Port(); return new UDPAddr(false, __goscriptLiteralField1, __goscriptLiteralField3, __goscriptLiteralField2) })()
}

export function newUDPConn(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null): UDPConn | $.VarRef<UDPConn> | null {
	return new UDPConn(false, new __goscript_net.conn(true, fd))
}

export async function DialUDP(network: string, laddr: UDPAddr | $.VarRef<UDPAddr> | null, raddr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[UDPConn | $.VarRef<UDPConn> | null, $.GoError]> {
	return dialUDP(context.Background(), null, network, laddr, raddr)
}

export async function dialUDP(ctx: context.Context | null, dialer: __goscript_dial.Dialer | $.VarRef<__goscript_dial.Dialer> | null, network: string, laddr: UDPAddr | $.VarRef<UDPAddr> | null, raddr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[UDPConn | $.VarRef<UDPConn> | null, $.GoError]> {
	switch (network) {
		case "udp":
		case "udp4":
		case "udp6":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField11 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField12 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField11, __goscriptLiteralField12, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if (raddr == null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField13 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField13, null, __goscript_net.errMissingAddress) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let sd = (() => { const __goscriptLiteralField14 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as UDPAddr).String() : UDPAddr.prototype.String.call(raddr)); return new __goscript_dial.sysDialer(false, undefined, network, __goscriptLiteralField14) })()
	if (dialer != null) {
		$.pointerValue<__goscript_dial.sysDialer>(sd).Dialer.__goscriptAssign($.pointerValue<__goscript_dial.Dialer>(dialer))
	}
	let __goscriptTuple22: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as __goscript_dial.sysDialer).dialUDP(ctx, laddr, raddr) : __goscript_dial.sysDialer.prototype.dialUDP.call(sd, ctx, laddr, raddr))
	let c: UDPConn | $.VarRef<UDPConn> | null = __goscriptTuple22[0]
	let err: $.GoError = __goscriptTuple22[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField15 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField16 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField15, __goscriptLiteralField16, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [c, null]
}

export async function ListenUDP(network: string, laddr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[UDPConn | $.VarRef<UDPConn> | null, $.GoError]> {
	switch (network) {
		case "udp":
		case "udp4":
		case "udp6":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField17 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField17, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if (laddr == null) {
		laddr = new UDPAddr()
	}
	let sl = (() => { const __goscriptLiteralField18 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UDPAddr).String() : UDPAddr.prototype.String.call(laddr)); return new __goscript_dial.sysListener(false, undefined, network, __goscriptLiteralField18) })()
	let __goscriptTuple23: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenUDP(context.Background(), laddr) : __goscript_dial.sysListener.prototype.listenUDP.call(sl, context.Background(), laddr))
	let c: UDPConn | $.VarRef<UDPConn> | null = __goscriptTuple23[0]
	let err: $.GoError = __goscriptTuple23[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField19 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField19, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [c, null]
}

export async function ListenMulticastUDP(network: string, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null, gaddr: UDPAddr | $.VarRef<UDPAddr> | null): globalThis.Promise<[UDPConn | $.VarRef<UDPConn> | null, $.GoError]> {
	switch (network) {
		case "udp":
		case "udp4":
		case "udp6":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField20 = (gaddr !== null && (gaddr as any).__isVarRef !== true && (gaddr as any).__goValue === undefined ? ((gaddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(gaddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField20, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if ((gaddr == null) || ($.pointerValue<UDPAddr>(gaddr).IP == null)) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField21 = (gaddr !== null && (gaddr as any).__isVarRef !== true && (gaddr as any).__goValue === undefined ? ((gaddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(gaddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField21, __goscript_net.errMissingAddress) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let sl = (() => { const __goscriptLiteralField22 = (gaddr !== null && (gaddr as any).__isVarRef !== true && (gaddr as any).__goValue === undefined ? ((gaddr as any) as UDPAddr).String() : UDPAddr.prototype.String.call(gaddr)); return new __goscript_dial.sysListener(false, undefined, network, __goscriptLiteralField22) })()
	let __goscriptTuple24: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenMulticastUDP(context.Background(), ifi, gaddr) : __goscript_dial.sysListener.prototype.listenMulticastUDP.call(sl, context.Background(), ifi, gaddr))
	let c: UDPConn | $.VarRef<UDPConn> | null = __goscriptTuple24[0]
	let err: $.GoError = __goscriptTuple24[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField23 = (gaddr !== null && (gaddr as any).__isVarRef !== true && (gaddr as any).__goValue === undefined ? ((gaddr as any) as UDPAddr).opAddr() : UDPAddr.prototype.opAddr.call(gaddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField23, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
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
