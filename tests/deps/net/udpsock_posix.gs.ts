// Generated file based on udpsock_posix.go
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
import type * as __goscript_dial from "./dial.gs.ts"
import type * as __goscript_dnsclient from "./dnsclient.gs.ts"
import type * as __goscript_dnsclient_unix from "./dnsclient_unix.gs.ts"
import type * as __goscript_dnsconfig from "./dnsconfig.gs.ts"
import type * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import type * as __goscript_ip from "./ip.gs.ts"
import type * as __goscript_iprawsock from "./iprawsock.gs.ts"
import type * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
import type * as __goscript_ipsock from "./ipsock.gs.ts"
import type * as __goscript_ipsock_posix from "./ipsock_posix.gs.ts"
import type * as __goscript_lookup from "./lookup.gs.ts"
import type * as __goscript_lookup_unix from "./lookup_unix.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import type * as __goscript_mptcpsock_stub from "./mptcpsock_stub.gs.ts"
import type * as __goscript_net from "./net.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import * as __goscript_sockoptip_stub from "./sockoptip_stub.gs.ts"
import type * as __goscript_tcpsock from "./tcpsock.gs.ts"
import type * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import type * as __goscript_tcpsock_unix from "./tcpsock_unix.gs.ts"
import * as __goscript_udpsock from "./udpsock.gs.ts"
import type * as __goscript_unixsock from "./unixsock.gs.ts"
import type * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/context/index.js"
import "@goscript/net/netip/index.js"
import "@goscript/syscall/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "./interface.gs.ts"

export function sockaddrToUDP(sa: syscall.Sockaddr | null): __goscript_net.Addr | null {
	{
		const __goscriptTypeSwitchValue: any = sa
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic2())) {
			case 0:
				{
					let sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null = $.typeAssert<syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4")).value
					return $.interfaceValue<__goscript_net.Addr | null>(new __goscript_udpsock.UDPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet4>(sa), __goscriptStatic0()), "Addr"), 0, undefined) as __goscript_ip.IP), $.pointerValue<syscall.SockaddrInet4>(sa).Port), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
				}
				break
			case 1:
				{
					let sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null = $.typeAssert<syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")).value
					return $.interfaceValue<__goscript_net.Addr | null>((() => { const __goscriptLiteralField0 = $.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name($.pointerValue<syscall.SockaddrInet6>(sa).ZoneId); return new __goscript_udpsock.UDPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet6>(sa), __goscriptStatic1()), "Addr"), 0, undefined) as __goscript_ip.IP), $.pointerValue<syscall.SockaddrInet6>(sa).Port, __goscriptLiteralField0) })(), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
				}
				break
		}
	}
	return null
}

export function listenIPv4MulticastUDP(c: __goscript_udpsock.UDPConn | $.VarRef<__goscript_udpsock.UDPConn> | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null, ip: __goscript_ip.IP): $.GoError {
	const c$: __goscript_udpsock.UDPConn = c == null ? $.pointerTarget<__goscript_udpsock.UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<__goscript_udpsock.UDPConn>(c)
	if (ifi != null) {
		{
			let err = __goscript_sockoptip_stub.setIPv4MulticastInterface((c$ as __goscript_udpsock.UDPConn).conn.fd, ifi)
			if (err != null) {
				return err
			}
		}
	}
	{
		let err = __goscript_sockoptip_stub.setIPv4MulticastLoopback((c$ as __goscript_udpsock.UDPConn).conn.fd, false)
		if (err != null) {
			return err
		}
	}
	{
		let err = __goscript_sockoptip_stub.joinIPv4Group((c$ as __goscript_udpsock.UDPConn).conn.fd, ifi, (ip as __goscript_ip.IP))
		if (err != null) {
			return err
		}
	}
	return null
}

export function listenIPv6MulticastUDP(c: __goscript_udpsock.UDPConn | $.VarRef<__goscript_udpsock.UDPConn> | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null, ip: __goscript_ip.IP): $.GoError {
	const c$: __goscript_udpsock.UDPConn = c == null ? $.pointerTarget<__goscript_udpsock.UDPConn>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<__goscript_udpsock.UDPConn>(c)
	if (ifi != null) {
		{
			let err = __goscript_sockoptip_stub.setIPv6MulticastInterface((c$ as __goscript_udpsock.UDPConn).conn.fd, ifi)
			if (err != null) {
				return err
			}
		}
	}
	{
		let err = __goscript_sockoptip_stub.setIPv6MulticastLoopback((c$ as __goscript_udpsock.UDPConn).conn.fd, false)
		if (err != null) {
			return err
		}
	}
	{
		let err = __goscript_sockoptip_stub.joinIPv6Group((c$ as __goscript_udpsock.UDPConn).conn.fd, ifi, (ip as __goscript_ip.IP))
		if (err != null) {
			return err
		}
	}
	return null
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 16, align: 8, kind: "reference", reference: "syscall.SockaddrInet4" })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 32, align: 8, kind: "reference", reference: "syscall.SockaddrInet6" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("syscall.SockaddrInet4"), /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")]))
}
