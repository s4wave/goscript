// Generated file based on tcpsock_posix.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as singleflight from "@goscript/internal/singleflight/index.js"
import type * as netip from "@goscript/net/netip/index.js"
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
import type * as __goscript_hook from "./hook.gs.ts"
import * as __goscript_ip from "./ip.gs.ts"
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
import type * as __goscript_sendfile_stub from "./sendfile_stub.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import type * as __goscript_splice_stub from "./splice_stub.gs.ts"
import * as __goscript_tcpsock from "./tcpsock.gs.ts"
import type * as __goscript_tcpsock_unix from "./tcpsock_unix.gs.ts"
import type * as __goscript_udpsock from "./udpsock.gs.ts"
import type * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import type * as __goscript_unixsock from "./unixsock.gs.ts"
import type * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/context/index.js"
import "@goscript/io/index.js"
import "@goscript/os/index.js"
import "@goscript/syscall/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "./interface.gs.ts"

export function sockaddrToTCP(sa: syscall.Sockaddr | null): __goscript_net.Addr | null {
	{
		const __goscriptTypeSwitchValue: any = sa
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic2())) {
			case 0:
				{
					let sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null = $.typeAssert<syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4")).value
					return $.interfaceValue<__goscript_net.Addr | null>(new __goscript_tcpsock.TCPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet4>(sa), __goscriptStatic0()), "Addr"), 0, undefined) as __goscript_ip.IP), $.pointerValue<syscall.SockaddrInet4>(sa).Port), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
				}
				break
			case 1:
				{
					let sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null = $.typeAssert<syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")).value
					return $.interfaceValue<__goscript_net.Addr | null>((() => { const __goscriptLiteralField0 = $.pointerValue<__goscript__interface.ipv6ZoneCache>(__goscript__interface.zoneCache).name($.pointerValue<syscall.SockaddrInet6>(sa).ZoneId); return new __goscript_tcpsock.TCPAddr(false, ($.goSlice($.fieldPart($.unsafePointer($.pointedPart<syscall.SockaddrInet6>(sa), __goscriptStatic1()), "Addr"), 0, undefined) as __goscript_ip.IP), $.pointerValue<syscall.SockaddrInet6>(sa).Port, __goscriptLiteralField0) })(), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
				}
				break
		}
	}
	return null
}

export function selfConnect(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, err: $.GoError): boolean {
	const fd$: __goscript_fd_fake.netFD = fd == null ? $.pointerTarget<__goscript_fd_fake.netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<__goscript_fd_fake.netFD>(fd)
	// If the connect failed, we clearly didn't connect to ourselves.
	if (err != null) {
		return false
	}

	// The socket constructor can return an fd with raddr nil under certain
	// unknown conditions. The errors in the calls there to Getpeername
	// are discarded, but we can't catch the problem there because those
	// calls are sometimes legally erroneous with a "socket not connected".
	// Since this code (selfConnect) is already trying to work around
	// a problem, we make sure if this happens we recognize trouble and
	// ask the DialTCP routine to try again.
	// TODO: try to understand what's really going on.
	if (((fd$ as __goscript_fd_fake.netFD).laddr == null) || ((fd$ as __goscript_fd_fake.netFD).raddr == null)) {
		return true
	}
	let l = $.mustTypeAssert<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>((fd$ as __goscript_fd_fake.netFD).laddr, /* @__PURE__ */ $.pointerType("net.TCPAddr"))
	let l$: __goscript_tcpsock.TCPAddr = l == null ? $.pointerTarget<__goscript_tcpsock.TCPAddr>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<__goscript_tcpsock.TCPAddr>(l)
	let r = $.mustTypeAssert<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>((fd$ as __goscript_fd_fake.netFD).raddr, /* @__PURE__ */ $.pointerType("net.TCPAddr"))
	let r$: __goscript_tcpsock.TCPAddr = r == null ? $.pointerTarget<__goscript_tcpsock.TCPAddr>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<__goscript_tcpsock.TCPAddr>(r)
	return ((l$ as __goscript_tcpsock.TCPAddr).Port == (r$ as __goscript_tcpsock.TCPAddr).Port) && __goscript_ip.IP_Equal((l$ as __goscript_tcpsock.TCPAddr).IP, ((r$ as __goscript_tcpsock.TCPAddr).IP as __goscript_ip.IP))
}

export function spuriousENOTAVAIL(err: $.GoError): boolean {
	{
		let __goscriptTuple0: any = $.typeAssertTuple<__goscript_net.OpError | $.VarRef<__goscript_net.OpError> | null>(err, /* @__PURE__ */ $.pointerType("net.OpError"))
		let op: __goscript_net.OpError | $.VarRef<__goscript_net.OpError> | null = __goscriptTuple0[0]
		let ok: boolean = __goscriptTuple0[1]
		if (ok) {
			err = $.pointerValue<__goscript_net.OpError>(op).Err
		}
	}
	{
		let __goscriptTuple1: any = $.typeAssertTuple<os.SyscallError | $.VarRef<os.SyscallError> | null>(err, /* @__PURE__ */ $.pointerType("os.SyscallError"))
		let sys: os.SyscallError | $.VarRef<os.SyscallError> | null = __goscriptTuple1[0]
		let ok: boolean = __goscriptTuple1[1]
		if (ok) {
			err = $.pointerValue<os.SyscallError>(sys).Err
		}
	}
	return $.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EADDRNOTAVAIL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()))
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
