// Generated file based on tcpsock.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as strconv from "@goscript/internal/strconv/index.js"
import * as io from "@goscript/io/index.js"
import * as netip from "@goscript/net/netip/index.js"
import * as os from "@goscript/os/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as time from "@goscript/time/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as singleflight from "@goscript/internal/singleflight/index.js"
import * as sync from "@goscript/sync/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import type * as dnsmessage from "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import type * as __goscript__interface from "./interface.gs.ts"
import * as __goscript_dial from "./dial.gs.ts"
import type * as __goscript_dnsclient from "./dnsclient.gs.ts"
import type * as __goscript_dnsclient_unix from "./dnsclient_unix.gs.ts"
import type * as __goscript_dnsconfig from "./dnsconfig.gs.ts"
import * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import * as __goscript_hook from "./hook.gs.ts"
import * as __goscript_ip from "./ip.gs.ts"
import type * as __goscript_iprawsock from "./iprawsock.gs.ts"
import type * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
import * as __goscript_ipsock from "./ipsock.gs.ts"
import * as __goscript_ipsock_posix from "./ipsock_posix.gs.ts"
import * as __goscript_lookup from "./lookup.gs.ts"
import type * as __goscript_lookup_unix from "./lookup_unix.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import * as __goscript_mptcpsock_stub from "./mptcpsock_stub.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import * as __goscript_rawconn from "./rawconn.gs.ts"
import * as __goscript_sendfile_stub from "./sendfile_stub.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import * as __goscript_sockopt_fake from "./sockopt_fake.gs.ts"
import * as __goscript_splice_stub from "./splice_stub.gs.ts"
import type * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import type * as __goscript_tcpsock_unix from "./tcpsock_unix.gs.ts"
import * as __goscript_tcpsockopt_stub from "./tcpsockopt_stub.gs.ts"
import type * as __goscript_udpsock from "./udpsock.gs.ts"
import type * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import type * as __goscript_unixsock from "./unixsock.gs.ts"
import type * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/io/index.js"
import "@goscript/os/index.js"
import "@goscript/syscall/index.js"
import "@goscript/time/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/index.js"
import "@goscript/sync/atomic/index.js"
import "./fd_fake.gs.ts"
import "./lookup.gs.ts"

export class TCPAddr {
	public declare IP: __goscript_ip.IP

	public declare Port: number

	public declare Zone: string

	constructor(__goscriptValue?: boolean, IP$?: __goscript_ip.IP, Port$?: number, Zone$?: string) {
		this.IP = IP$ ?? (null! as __goscript_ip.IP)
		this.Port = Port$ ?? 0
		this.Zone = Zone$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): TCPAddr {
		return new TCPAddr(true, this.IP, this.Port, this.Zone)
	}

	public __goscriptAssign(source: TCPAddr): this {
		this.IP = source.IP
		this.Port = source.Port
		this.Zone = source.Zone
		return this
	}

	public AddrPort(): netip.AddrPort {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		const a$: TCPAddr = a == null ? $.pointerTarget<TCPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<TCPAddr>(a)
		if (a == null) {
			return new netip.AddrPort(true)
		}
		let [na, ] = netip.AddrFromSlice((a$ as TCPAddr).IP)
		na = na.__goscriptAssign($.markAsStructValue($.cloneStructValue(na)).WithZone((a$ as TCPAddr).Zone))
		return netip.AddrPortFrom(na, $.uint((a$ as TCPAddr).Port, 16))
	}

	public Network(): string {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		return "tcp"
	}

	public String(): string {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		const a$: TCPAddr = a == null ? $.pointerTarget<TCPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<TCPAddr>(a)
		if (a == null) {
			return "<nil>"
		}
		let ip = __goscript_ip.ipEmptyString(((a$ as TCPAddr).IP as __goscript_ip.IP))
		if (!$.stringEqual((a$ as TCPAddr).Zone, "")) {
			return __goscript_ipsock.JoinHostPort(ip + "%" + (a$ as TCPAddr).Zone, strconv.Itoa((a$ as TCPAddr).Port))
		}
		return __goscript_ipsock.JoinHostPort(ip, strconv.Itoa((a$ as TCPAddr).Port))
	}

	public family(): number {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		const a$: TCPAddr = a == null ? $.pointerTarget<TCPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<TCPAddr>(a)
		if ((a == null) || ($.sliceLen(((a$ as TCPAddr).IP as __goscript_ip.IP)) <= 4)) {
			return 2
		}
		if (__goscript_ip.IP_To4((a$ as TCPAddr).IP) != null) {
			return 2
		}
		return 3
	}

	public isWildcard(): boolean {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		const a$: TCPAddr = a == null ? $.pointerTarget<TCPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<TCPAddr>(a)
		if ((a == null) || ((a$ as TCPAddr).IP == null)) {
			return true
		}
		return __goscript_ip.IP_IsUnspecified((a$ as TCPAddr).IP)
	}

	public opAddr(): __goscript_net.Addr | null {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		if (a == null) {
			return null
		}
		return $.interfaceValue<__goscript_net.Addr | null>(a, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
	}

	public sockaddr(family: number): [syscall.Sockaddr | null, $.GoError] {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		const a$: TCPAddr = a == null ? $.pointerTarget<TCPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<TCPAddr>(a)
		if (a == null) {
			return [null, null]
		}
		return __goscript_ipsock_posix.ipToSockaddr(family, ((a$ as TCPAddr).IP as __goscript_ip.IP), (a$ as TCPAddr).Port, (a$ as TCPAddr).Zone)
	}

	public toLocal(net: string): __goscript_sockaddr_posix.sockaddr | null {
		const a: TCPAddr | $.VarRef<TCPAddr> | null = this;
		const a$: TCPAddr = a == null ? $.pointerTarget<TCPAddr>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<TCPAddr>(a)
		return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>((() => { const __goscriptLiteralField0 = (__goscript_ipsock.loopbackIP(net) as __goscript_ip.IP); return new TCPAddr(false, __goscriptLiteralField0, (a$ as TCPAddr).Port, (a$ as TCPAddr).Zone) })(), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
	}

	static __typeInfo = $.registerStructType(
		"net.TCPAddr",
		() => new TCPAddr(),
		() => [{ name: "AddrPort", args: [], returns: [{ type: "netip.AddrPort" }], pointerReceiver: true }, { name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "family", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "isWildcard", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "opAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "sockaddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "toLocal", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.sockaddr" }], pointerReceiver: true }],
		TCPAddr,
		() => [{ name: "IP", key: "IP", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.IP") }, { name: "Port", key: "Port", type: /* @__PURE__ */ $.basicType("int") }, { name: "Zone", key: "Zone", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class TCPConn {
	public declare conn: __goscript_net.conn

	constructor(__goscriptValue?: boolean, conn$?: __goscript_net.conn) {
		this.conn = conn$ ?? new __goscript_net.conn(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): TCPConn {
		return new TCPConn(true, this.conn.clone())
	}

	public __goscriptAssign(source: TCPConn): this {
		this.conn.__goscriptAssign(source.conn)
		return this
	}

	public async CloseRead(): globalThis.Promise<$.GoError> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.closeRead.call((c$ as TCPConn).conn.fd)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async CloseWrite(): globalThis.Promise<$.GoError> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await __goscript_fd_fake.netFD.prototype.closeWrite.call((c$ as TCPConn).conn.fd)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public MultipathTCP(): [boolean, $.GoError] {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		if (!$.pointerValue<TCPConn>(c).conn.ok()) {
			return [false, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [__goscript_mptcpsock_stub.isUsingMultipathTCP($.pointerValue<TCPConn>(c).conn.fd), null]
	}

	public async ReadFrom(r: io.Reader | null): globalThis.Promise<[bigint, $.GoError]> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return [0n, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as TCPConn).readFrom(r) : TCPConn.prototype.readFrom.call(c, r))
		if ((err != null) && (!$.comparableEqual(err, io.EOF))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "readfrom", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public SetKeepAlive(keepalive: boolean): $.GoError {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = __goscript_sockopt_fake.setKeepAlive((c$ as TCPConn).conn.fd, keepalive)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public SetKeepAliveConfig(config: KeepAliveConfig): $.GoError {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}

		{
			let err = __goscript_sockopt_fake.setKeepAlive((c$ as TCPConn).conn.fd, config.Enable)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		{
			let err = __goscript_tcpsockopt_stub.setKeepAliveIdle((c$ as TCPConn).conn.fd, config.Idle)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		{
			let err = __goscript_tcpsockopt_stub.setKeepAliveInterval((c$ as TCPConn).conn.fd, config.Interval)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		{
			let err = __goscript_tcpsockopt_stub.setKeepAliveCount((c$ as TCPConn).conn.fd, config.Count)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}

		return null
	}

	public SetKeepAlivePeriod(d: time.Duration): $.GoError {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = __goscript_tcpsockopt_stub.setKeepAliveIdle((c$ as TCPConn).conn.fd, d)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public async SetLinger(sec: number): globalThis.Promise<$.GoError> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await __goscript_sockopt_fake.setLinger((c$ as TCPConn).conn.fd, sec)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public SetNoDelay(noDelay: boolean): $.GoError {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = __goscript_tcpsockopt_stub.setNoDelay((c$ as TCPConn).conn.fd, noDelay)
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "set", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public SyscallConn(): [syscall.RawConn | null, $.GoError] {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		if (!$.pointerValue<TCPConn>(c).conn.ok()) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [$.interfaceValue<syscall.RawConn | null>(__goscript_rawconn.newRawConn($.pointerValue<TCPConn>(c).conn.fd), "*net.rawConn", /* @__PURE__ */ $.pointerType("net.rawConn")), null]
	}

	public async WriteTo(w: io.Writer | null): globalThis.Promise<[bigint, $.GoError]> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		if (!(c$ as TCPConn).conn.ok()) {
			return [0n, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let [n, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as TCPConn).writeTo(w) : TCPConn.prototype.writeTo.call(c, w))
		if ((err != null) && (!$.comparableEqual(err, io.EOF))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "writeto", $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).net, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).laddr, $.pointerValue<__goscript_fd_fake.netFD>((c$ as TCPConn).conn.fd).raddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async readFrom(r: io.Reader | null): globalThis.Promise<[bigint, $.GoError]> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		const c$: TCPConn = c == null ? $.pointerTarget<TCPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<TCPConn>(c)
		{
			let [n, err, handled] = __goscript_splice_stub.spliceFrom((c$ as TCPConn).conn.fd, r)
			if (handled) {
				return [n, err]
			}
		}
		{
			let [n, err, handled] = __goscript_sendfile_stub.sendFile((c$ as TCPConn).conn.fd, r)
			if (handled) {
				return [n, err]
			}
		}
		return __goscript_net.genericReadFrom(c, r)
	}

	public async writeTo(w: io.Writer | null): globalThis.Promise<[bigint, $.GoError]> {
		const c: TCPConn | $.VarRef<TCPConn> | null = this;
		{
			let [n, err, handled] = __goscript_splice_stub.spliceTo(w, $.pointerValue<TCPConn>(c).conn.fd)
			if (handled) {
				return [n, err]
			}
		}
		return __goscript_net.genericWriteTo(c, w)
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
		"net.TCPConn",
		() => new TCPConn(),
		() => [{ name: "CloseRead", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "CloseWrite", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }], pointerReceiver: true }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "SetKeepAlive", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetKeepAliveConfig", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetKeepAlivePeriod", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetLinger", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetNoDelay", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }], pointerReceiver: true }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		TCPConn,
		() => [{ name: "conn", key: "conn", type: "net.conn", anonymous: true }]
	)
}

export class KeepAliveConfig {
	// If Enable is true, keep-alive probes are enabled.
	public declare Enable: boolean

	// Idle is the time that the connection must be idle before
	// the first keep-alive probe is sent.
	// If zero, a default value of 15 seconds is used.
	public declare Idle: time.Duration

	// Interval is the time between keep-alive probes.
	// If zero, a default value of 15 seconds is used.
	public declare Interval: time.Duration

	// Count is the maximum number of keep-alive probes that
	// can go unanswered before dropping a connection.
	// If zero, a default value of 9 is used.
	public declare Count: number

	constructor(__goscriptValue?: boolean, Enable$?: boolean, Idle$?: time.Duration, Interval$?: time.Duration, Count$?: number) {
		this.Enable = Enable$ ?? false
		this.Idle = Idle$ ?? 0n
		this.Interval = Interval$ ?? 0n
		this.Count = Count$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): KeepAliveConfig {
		return new KeepAliveConfig(true, this.Enable, this.Idle, this.Interval, this.Count)
	}

	public __goscriptAssign(source: KeepAliveConfig): this {
		this.Enable = source.Enable
		this.Idle = source.Idle
		this.Interval = source.Interval
		this.Count = source.Count
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.KeepAliveConfig",
		() => new KeepAliveConfig(),
		[],
		KeepAliveConfig,
		() => [{ name: "Enable", key: "Enable", type: /* @__PURE__ */ $.basicType("bool") }, { name: "Idle", key: "Idle", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "Interval", key: "Interval", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "Count", key: "Count", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class TCPListener {
	public declare fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null

	public declare lc: __goscript_dial.ListenConfig

	constructor(__goscriptValue?: boolean, fd$?: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, lc$?: __goscript_dial.ListenConfig) {
		this.fd = fd$ ?? (null! as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
		this.lc = lc$ ?? new __goscript_dial.ListenConfig(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): TCPListener {
		return new TCPListener(true, this.fd, this.lc.clone())
	}

	public __goscriptAssign(source: TCPListener): this {
		this.fd = source.fd
		this.lc.__goscriptAssign(source.lc)
		return this
	}

	public async Accept(): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		const l$: TCPListener = l == null ? $.pointerTarget<TCPListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<TCPListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).ok() : TCPListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple3: any = await (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).accept() : TCPListener.prototype.accept.call(l))
		let c: TCPConn | $.VarRef<TCPConn> | null = __goscriptTuple3[0]
		let err: $.GoError = __goscriptTuple3[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "accept", $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [$.interfaceValue<__goscript_net.Conn | null>(c, "*net.TCPConn", /* @__PURE__ */ $.pointerType("net.TCPConn")), null]
	}

	public async AcceptTCP(): globalThis.Promise<[TCPConn | $.VarRef<TCPConn> | null, $.GoError]> {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		const l$: TCPListener = l == null ? $.pointerTarget<TCPListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<TCPListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).ok() : TCPListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple4: any = await (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).accept() : TCPListener.prototype.accept.call(l))
		let c: TCPConn | $.VarRef<TCPConn> | null = __goscriptTuple4[0]
		let err: $.GoError = __goscriptTuple4[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "accept", $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [c, null]
	}

	public Addr(): __goscript_net.Addr | null {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		return $.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<TCPListener>(l).fd).laddr
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		const l$: TCPListener = l == null ? $.pointerTarget<TCPListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<TCPListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).ok() : TCPListener.prototype.ok.call(l))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		{
			let err = await (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).close() : TCPListener.prototype.close.call(l))
			if (err != null) {
				return $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "close", $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
			}
		}
		return null
	}

	public File(): [os.File | $.VarRef<os.File> | null, $.GoError] {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		let f: os.File | $.VarRef<os.File> | null = null! as os.File | $.VarRef<os.File> | null
		let err: $.GoError = null! as $.GoError
		const l$: TCPListener = l == null ? $.pointerTarget<TCPListener>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<TCPListener>(l)
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).ok() : TCPListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		let __goscriptTuple5: any = (l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).file() : TCPListener.prototype.file.call(l))
		f = __goscriptTuple5[0]
		err = __goscriptTuple5[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "file", $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).net, null, $.pointerValue<__goscript_fd_fake.netFD>((l$ as TCPListener).fd).laddr, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [f, err]
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).ok() : TCPListener.prototype.ok.call(l))) {
			return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())
		}
		return __goscript_fd_fake.netFD.prototype.SetDeadline.call($.pointerValue<TCPListener>(l).fd, t)
	}

	public SyscallConn(): [syscall.RawConn | null, $.GoError] {
		const l: TCPListener | $.VarRef<TCPListener> | null = this;
		if (!(l !== null && (l as any).__isVarRef !== true && (l as any).__goValue === undefined ? ((l as any) as TCPListener).ok() : TCPListener.prototype.ok.call(l))) {
			return [null, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]
		}
		return [$.interfaceValue<syscall.RawConn | null>(__goscript_rawconn.newRawListener($.pointerValue<TCPListener>(l).fd), "*net.rawListener", /* @__PURE__ */ $.pointerType("net.rawListener")), null]
	}

	public async accept(): globalThis.Promise<[TCPConn | $.VarRef<TCPConn> | null, $.GoError]> {
		const ln: TCPListener | $.VarRef<TCPListener> | null = this;
		const ln$: TCPListener = ln == null ? $.pointerTarget<TCPListener>(ln) : (ln as any).__isVarRef === true ? (ln as any).value : (ln as any).__goValue === undefined ? (ln as any) : $.pointerTarget<TCPListener>(ln)
		let __goscriptTuple6: any = await __goscript_fd_fake.netFD.prototype.accept.call((ln$ as TCPListener).fd)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple6[0]
		let err: $.GoError = __goscriptTuple6[1]
		if (err != null) {
			return [null, err]
		}
		return [await newTCPConn(fd, (ln$ as TCPListener).lc.KeepAlive, ((ln$ as TCPListener).lc.KeepAliveConfig).clone(), __goscript_hook.__goscript_get_testPreHookSetKeepAlive(), __goscript_hook.__goscript_get_testHookSetKeepAlive()), null]
	}

	public async close(): globalThis.Promise<$.GoError> {
		const ln: TCPListener | $.VarRef<TCPListener> | null = this;
		return __goscript_fd_fake.netFD.prototype.Close.call($.pointerValue<TCPListener>(ln).fd)
	}

	public file(): [os.File | $.VarRef<os.File> | null, $.GoError] {
		const ln: TCPListener | $.VarRef<TCPListener> | null = this;
		let __goscriptTuple7: any = $.pointerValue<__goscript_net_fake.fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>($.pointerValue<TCPListener>(ln).fd).fakeNetFD).dup()
		let f: os.File | $.VarRef<os.File> | null = __goscriptTuple7[0]
		let err: $.GoError = __goscriptTuple7[1]
		if (err != null) {
			return [null, err]
		}
		return [f, null]
	}

	public ok(): boolean {
		const ln: TCPListener | $.VarRef<TCPListener> | null = this;
		return (ln != null) && ($.pointerValue<TCPListener>(ln).fd != null)
	}

	static __typeInfo = $.registerStructType(
		"net.TCPListener",
		() => new TCPListener(),
		() => [{ name: "Accept", args: [], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "AcceptTCP", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "Addr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "File", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SyscallConn", args: [], returns: [{ type: "syscall.RawConn" }, { type: "error" }], pointerReceiver: true }, { name: "accept", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "file", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "ok", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		TCPListener,
		() => [{ name: "fd", key: "fd", type: /* @__PURE__ */ $.pointerType("net.netFD") }, { name: "lc", key: "lc", type: "net.ListenConfig" }]
	)
}

export async function ResolveTCPAddr(network: string, address: string): globalThis.Promise<[TCPAddr | $.VarRef<TCPAddr> | null, $.GoError]> {
	switch (network) {
		case "tcp":
		case "tcp4":
		case "tcp6":
		{
			break
		}
		case "":
		{
			network = "tcp"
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
	return [$.mustTypeAssert<TCPAddr | $.VarRef<TCPAddr> | null>(await __goscript_ipsock.addrList_forResolve(addrs, network, address), /* @__PURE__ */ $.pointerType("net.TCPAddr")), null]
}

export function TCPAddrFromAddrPort(addr: netip.AddrPort): TCPAddr | $.VarRef<TCPAddr> | null {
	return (() => { const __goscriptLiteralField1 = ($.markAsStructValue($.cloneStructValue(addr.Addr())).AsSlice() as __goscript_ip.IP); const __goscriptLiteralField2 = $.markAsStructValue($.cloneStructValue(addr.Addr())).Zone(); const __goscriptLiteralField3 = addr.Port(); return new TCPAddr(false, __goscriptLiteralField1, __goscriptLiteralField3, __goscriptLiteralField2) })()
}

export async function newTCPConn(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, keepAliveIdle: time.Duration, keepAliveCfg: KeepAliveConfig, preKeepAliveHook: ((_p0: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null) => void) | null, keepAliveHook: ((_p0: KeepAliveConfig) => void) | null): globalThis.Promise<TCPConn | $.VarRef<TCPConn> | null> {
	__goscript_tcpsockopt_stub.setNoDelay(fd, true)
	if (!keepAliveCfg.Enable && (keepAliveIdle >= 0n)) {
		keepAliveCfg = keepAliveCfg.__goscriptAssign(new KeepAliveConfig(true, true, keepAliveIdle))
	}
	let c = new TCPConn(false, new __goscript_net.conn(true, fd))
	if (keepAliveCfg.Enable) {
		if (preKeepAliveHook != null) {
			void (__goscriptAwait = preKeepAliveHook!(fd), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
		void (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as TCPConn).SetKeepAliveConfig(keepAliveCfg) : TCPConn.prototype.SetKeepAliveConfig.call(c, keepAliveCfg))
		if (keepAliveHook != null) {
			void (__goscriptAwait = keepAliveHook!((keepAliveCfg).clone()), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
	}
	return c
}

export async function DialTCP(network: string, laddr: TCPAddr | $.VarRef<TCPAddr> | null, raddr: TCPAddr | $.VarRef<TCPAddr> | null): globalThis.Promise<[TCPConn | $.VarRef<TCPConn> | null, $.GoError]> {
	return dialTCP(context.Background(), null, network, laddr, raddr)
}

export async function dialTCP(ctx: context.Context | null, dialer: __goscript_dial.Dialer | $.VarRef<__goscript_dial.Dialer> | null, network: string, laddr: TCPAddr | $.VarRef<TCPAddr> | null, raddr: TCPAddr | $.VarRef<TCPAddr> | null): globalThis.Promise<[TCPConn | $.VarRef<TCPConn> | null, $.GoError]> {
	switch (network) {
		case "tcp":
		case "tcp4":
		case "tcp6":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField4 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField5 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField4, __goscriptLiteralField5, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if (raddr == null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField6 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField6, null, __goscript_net.errMissingAddress) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let sd = (() => { const __goscriptLiteralField7 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as TCPAddr).String() : TCPAddr.prototype.String.call(raddr)); return new __goscript_dial.sysDialer(false, undefined, network, __goscriptLiteralField7) })()
	let c: TCPConn | $.VarRef<TCPConn> | null = null! as TCPConn | $.VarRef<TCPConn> | null
	let err: $.GoError = null! as $.GoError
	if (dialer != null) {
		$.pointerValue<__goscript_dial.sysDialer>(sd).Dialer.__goscriptAssign($.pointerValue<__goscript_dial.Dialer>(dialer))
	}
	if ($.pointerValue<__goscript_dial.sysDialer>(sd).Dialer.MultipathTCP()) {
		let __goscriptTuple1: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as __goscript_dial.sysDialer).dialMPTCP(ctx, laddr, raddr) : __goscript_dial.sysDialer.prototype.dialMPTCP.call(sd, ctx, laddr, raddr))
		c = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
	} else {
		let __goscriptTuple2: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as __goscript_dial.sysDialer).dialTCP(ctx, laddr, raddr) : __goscript_dial.sysDialer.prototype.dialTCP.call(sd, ctx, laddr, raddr))
		c = __goscriptTuple2[0]
		err = __goscriptTuple2[1]
	}
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField8 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(laddr)); const __goscriptLiteralField9 = (raddr !== null && (raddr as any).__isVarRef !== true && (raddr as any).__goValue === undefined ? ((raddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(raddr)); return new __goscript_net.OpError(false, "dial", network, __goscriptLiteralField8, __goscriptLiteralField9, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [c, null]
}

export async function ListenTCP(network: string, laddr: TCPAddr | $.VarRef<TCPAddr> | null): globalThis.Promise<[TCPListener | $.VarRef<TCPListener> | null, $.GoError]> {
	switch (network) {
		case "tcp":
		case "tcp4":
		case "tcp6":
		{
			break
		}
		default:
		{
			return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField10 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField10, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			break
		}
	}
	if (laddr == null) {
		laddr = new TCPAddr()
	}
	let sl = (() => { const __goscriptLiteralField11 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as TCPAddr).String() : TCPAddr.prototype.String.call(laddr)); return new __goscript_dial.sysListener(false, undefined, network, __goscriptLiteralField11) })()
	let ln: TCPListener | $.VarRef<TCPListener> | null = null! as TCPListener | $.VarRef<TCPListener> | null
	let err: $.GoError = null! as $.GoError
	if ($.pointerValue<__goscript_dial.sysListener>(sl).ListenConfig.MultipathTCP()) {
		let __goscriptTuple8: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenMPTCP(context.Background(), laddr) : __goscript_dial.sysListener.prototype.listenMPTCP.call(sl, context.Background(), laddr))
		ln = __goscriptTuple8[0]
		err = __goscriptTuple8[1]
	} else {
		let __goscriptTuple9: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as __goscript_dial.sysListener).listenTCP(context.Background(), laddr) : __goscript_dial.sysListener.prototype.listenTCP.call(sl, context.Background(), laddr))
		ln = __goscriptTuple9[0]
		err = __goscriptTuple9[1]
	}
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField12 = (laddr !== null && (laddr as any).__isVarRef !== true && (laddr as any).__goValue === undefined ? ((laddr as any) as TCPAddr).opAddr() : TCPAddr.prototype.opAddr.call(laddr)); return new __goscript_net.OpError(false, "listen", network, null, __goscriptLiteralField12, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	return [ln, null]
}

export function roundDurationUp(d: time.Duration, to: time.Duration): time.Duration {
	return $.int64Div(($.int64Sub(($.int64Add(d, to)), 1n)), to)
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

var __goscriptAwait: any
