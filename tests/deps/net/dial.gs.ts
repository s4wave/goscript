// Generated file based on dial.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as bytealg from "@goscript/internal/bytealg/index.js"
import * as godebug from "@goscript/internal/godebug/index.js"
import * as nettrace from "@goscript/internal/nettrace/index.js"
import * as netip from "@goscript/net/netip/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as time from "@goscript/time/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as errors from "@goscript/errors/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as singleflight from "@goscript/internal/singleflight/index.js"
import * as sync from "@goscript/sync/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import type * as dnsmessage from "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import type * as __goscript__interface from "./interface.gs.ts"
import type * as __goscript_dnsclient from "./dnsclient.gs.ts"
import type * as __goscript_dnsclient_unix from "./dnsclient_unix.gs.ts"
import type * as __goscript_dnsconfig from "./dnsconfig.gs.ts"
import * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import * as __goscript_hook from "./hook.gs.ts"
import * as __goscript_ip from "./ip.gs.ts"
import * as __goscript_iprawsock from "./iprawsock.gs.ts"
import type * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
import * as __goscript_ipsock from "./ipsock.gs.ts"
import * as __goscript_ipsock_posix from "./ipsock_posix.gs.ts"
import * as __goscript_lookup from "./lookup.gs.ts"
import * as __goscript_lookup_unix from "./lookup_unix.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import type * as __goscript_mptcpsock_stub from "./mptcpsock_stub.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import type * as __goscript_net_fake from "./net_fake.gs.ts"
import * as __goscript_parse from "./parse.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import * as __goscript_tcpsock from "./tcpsock.gs.ts"
import * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import type * as __goscript_tcpsock_unix from "./tcpsock_unix.gs.ts"
import * as __goscript_udpsock from "./udpsock.gs.ts"
import * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import * as __goscript_unixsock from "./unixsock.gs.ts"
import * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/slices/index.js"
import "@goscript/internal/stringslite/index.js"
import "@goscript/io/fs/index.js"
import "@goscript/runtime/index.js"
import "@goscript/cmp/index.js"
import "@goscript/internal/strconv/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/net/netip/index.js"
import "@goscript/syscall/index.js"
import "@goscript/io/index.js"
import "@goscript/os/index.js"
import "@goscript/errors/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/sync/index.js"
import "@goscript/sync/atomic/index.js"
import "./fd_fake.gs.ts"
import "./lookup.gs.ts"

export type mptcpStatusDial = number

$.registerNamedValueType(
	"*net.mptcpStatusDial",
	{get: (receiver: any) => (mptcpStatusDial__get as any)(receiver), set: (receiver: any, ...args: any[]) => (mptcpStatusDial__set as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("get", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("set", [["use", /* @__PURE__ */ $.basicType("bool")]])]
);

export type mptcpStatusListen = number

$.registerNamedValueType(
	"*net.mptcpStatusListen",
	{get: (receiver: any) => (mptcpStatusListen__get as any)(receiver), set: (receiver: any, ...args: any[]) => (mptcpStatusListen__set as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("get", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("set", [["use", /* @__PURE__ */ $.basicType("bool")]])]
);

export class Dialer {
	// Timeout is the maximum amount of time a dial will wait for
	// a connect to complete. If Deadline is also set, it may fail
	// earlier.
	//
	// The default is no timeout.
	//
	// When using TCP and dialing a host name with multiple IP
	// addresses, the timeout may be divided between them.
	//
	// With or without a timeout, the operating system may impose
	// its own earlier timeout. For instance, TCP timeouts are
	// often around 3 minutes.
	public declare Timeout: time.Duration

	// Deadline is the absolute point in time after which dials
	// will fail. If Timeout is set, it may fail earlier.
	// Zero means no deadline, or dependent on the operating system
	// as with the Timeout option.
	public declare Deadline: time.Time

	// LocalAddr is the local address to use when dialing an
	// address. The address must be of a compatible type for the
	// network being dialed.
	// If nil, a local address is automatically chosen.
	public declare LocalAddr: __goscript_net.Addr | null

	// DualStack previously enabled RFC 6555 Fast Fallback
	// support, also known as "Happy Eyeballs", in which IPv4 is
	// tried soon if IPv6 appears to be misconfigured and
	// hanging.
	//
	// Deprecated: Fast Fallback is enabled by default. To
	// disable, set FallbackDelay to a negative value.
	public declare DualStack: boolean

	// FallbackDelay specifies the length of time to wait before
	// spawning a RFC 6555 Fast Fallback connection.
	//
	// When dialing "tcp" and both IPv6 and IPv4 addresses are
	// available, the address family of the first resolved address
	// is treated as the primary. After FallbackDelay, a connection
	// attempt to the other address family is started if the primary
	// connection has not yet succeeded.
	//
	// If zero, a default delay of 300ms is used.
	// A negative value disables Fast Fallback support.
	public declare FallbackDelay: time.Duration

	// KeepAlive specifies the interval between keep-alive
	// probes for an active network connection.
	//
	// KeepAlive is ignored if KeepAliveConfig.Enable is true.
	//
	// If zero, keep-alive probes are sent with a default value
	// (currently 15 seconds), if supported by the protocol and operating
	// system. Network protocols or operating systems that do
	// not support keep-alive ignore this field.
	// If negative, keep-alive probes are disabled.
	public declare KeepAlive: time.Duration

	// KeepAliveConfig specifies the keep-alive probe configuration
	// for an active network connection, when supported by the
	// protocol and operating system.
	//
	// If KeepAliveConfig.Enable is true, keep-alive probes are enabled.
	// If KeepAliveConfig.Enable is false and KeepAlive is negative,
	// keep-alive probes are disabled.
	public declare KeepAliveConfig: __goscript_tcpsock.KeepAliveConfig

	// Resolver optionally specifies an alternate resolver to use.
	public declare Resolver: __goscript_lookup.Resolver | $.VarRef<__goscript_lookup.Resolver> | null

	// Cancel is an optional channel whose closure indicates that
	// the dial should be canceled. Not all types of dials support
	// cancellation.
	//
	// Deprecated: Use DialContext instead.
	public declare Cancel: $.Channel<{}> | null

	// If Control is not nil, it is called after creating the network
	// connection but before actually dialing.
	//
	// Network and address parameters passed to Control function are not
	// necessarily the ones passed to Dial. Calling Dial with TCP networks
	// will cause the Control function to be called with "tcp4" or "tcp6",
	// UDP networks become "udp4" or "udp6", IP networks become "ip4" or "ip6",
	// and other known networks are passed as-is.
	//
	// Control is ignored if ControlContext is not nil.
	public declare Control: ((network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null

	// If ControlContext is not nil, it is called after creating the network
	// connection but before actually dialing.
	//
	// Network and address parameters passed to ControlContext function are not
	// necessarily the ones passed to Dial. Calling Dial with TCP networks
	// will cause the ControlContext function to be called with "tcp4" or "tcp6",
	// UDP networks become "udp4" or "udp6", IP networks become "ip4" or "ip6",
	// and other known networks are passed as-is.
	//
	// If ControlContext is not nil, Control is ignored.
	public declare ControlContext: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null

	// If mptcpStatus is set to a value allowing Multipath TCP (MPTCP) to be
	// used, any call to Dial with "tcp(4|6)" as network will use MPTCP if
	// supported by the operating system.
	public declare mptcpStatus: mptcpStatusDial

	constructor(__goscriptValue?: boolean, Timeout$?: time.Duration, Deadline$?: time.Time, LocalAddr$?: __goscript_net.Addr | null, DualStack$?: boolean, FallbackDelay$?: time.Duration, KeepAlive$?: time.Duration, KeepAliveConfig$?: __goscript_tcpsock.KeepAliveConfig, Resolver$?: __goscript_lookup.Resolver | $.VarRef<__goscript_lookup.Resolver> | null, Cancel$?: $.Channel<{}> | null, Control$?: ((network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null, ControlContext$?: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null, mptcpStatus$?: mptcpStatusDial) {
		this.Timeout = Timeout$ ?? 0n
		this.Deadline = Deadline$ ?? $.markAsStructValue(new time.Time())
		this.LocalAddr = LocalAddr$ ?? (null! as __goscript_net.Addr | null)
		this.DualStack = DualStack$ ?? false
		this.FallbackDelay = FallbackDelay$ ?? 0n
		this.KeepAlive = KeepAlive$ ?? 0n
		this.KeepAliveConfig = KeepAliveConfig$ ?? new __goscript_tcpsock.KeepAliveConfig(true)
		this.Resolver = Resolver$ ?? (null! as __goscript_lookup.Resolver | $.VarRef<__goscript_lookup.Resolver> | null)
		this.Cancel = Cancel$ ?? (null! as $.Channel<{}> | null)
		this.Control = Control$ ?? (null! as ((network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null)
		this.ControlContext = ControlContext$ ?? (null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null)
		this.mptcpStatus = mptcpStatus$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Dialer {
		return new Dialer(true, this.Timeout, $.markAsStructValue($.cloneStructValue(this.Deadline)), this.LocalAddr, this.DualStack, this.FallbackDelay, this.KeepAlive, this.KeepAliveConfig.clone(), this.Resolver, this.Cancel, this.Control, this.ControlContext, this.mptcpStatus)
	}

	public __goscriptAssign(source: Dialer): this {
		this.Timeout = source.Timeout
		$.assignStruct(this.Deadline, source.Deadline)
		this.LocalAddr = $.assignFieldValue(this.LocalAddr, source.LocalAddr)
		this.DualStack = source.DualStack
		this.FallbackDelay = source.FallbackDelay
		this.KeepAlive = source.KeepAlive
		this.KeepAliveConfig.__goscriptAssign(source.KeepAliveConfig)
		this.Resolver = source.Resolver
		this.Cancel = source.Cancel
		this.Control = source.Control
		this.ControlContext = source.ControlContext
		this.mptcpStatus = source.mptcpStatus
		return this
	}

	public async Dial(network: string, address: string): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		return (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).DialContext(context.Background(), network, address) : Dialer.prototype.DialContext.call(d, context.Background(), network, address))
	}

	public async DialContext(ctx: context.Context | null, network: string, address: string): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		let __goscriptTuple0: any = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).dialCtx(ctx) : Dialer.prototype.dialCtx.call(d, ctx))
		ctx = __goscriptTuple0[0]
		let cancel: context.CancelFunc | null = __goscriptTuple0[1]
		const __goscriptDeferCallee0 = cancel
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee0!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })

		// Shadow the nettrace (if any) during resolve so Connect events don't fire for DNS lookups.
		let resolveCtx: context.Context | null = ctx
		{
			let __goscriptTuple1: any = $.typeAssertTuple<nettrace.Trace | $.VarRef<nettrace.Trace> | null>((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Value($.structInterfaceValue(new nettrace.TraceKey(true), "nettrace.TraceKey", "nettrace.TraceKey")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), /* @__PURE__ */ $.pointerType("nettrace.Trace"))
			let trace: nettrace.Trace | $.VarRef<nettrace.Trace> | null = __goscriptTuple1[0]
			if (trace != null) {
				let shadow = $.varRef(($.pointerValue<nettrace.Trace>(trace)).clone())
				shadow.value.ConnectStart = (null as ((network: string, addr: string) => void) | null)
				shadow.value.ConnectDone = (null as ((network: string, addr: string, err: $.GoError) => void) | null)
				resolveCtx = context.WithValue($.pointerValueOrNil(resolveCtx)!, $.structInterfaceValue(new nettrace.TraceKey(true), "nettrace.TraceKey", "nettrace.TraceKey"), $.interfaceValue(shadow, "*nettrace.Trace", /* @__PURE__ */ $.pointerType("nettrace.Trace")))
			}
		}

		let __goscriptTuple2: any = await __goscript_lookup.Resolver.prototype.resolveAddrList.call((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).resolver() : Dialer.prototype.resolver.call(d)), resolveCtx, "dial", network, address, $.pointerValue<Dialer>(d).LocalAddr)
		let addrs: __goscript_ipsock.addrList = (__goscriptTuple2[0] as __goscript_ipsock.addrList)
		let err: $.GoError = __goscriptTuple2[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "dial", network, null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}

		let sd = new sysDialer(false, ($.pointerValue<Dialer>(d)).clone(), network, address)

		let primaries: __goscript_ipsock.addrList = null! as __goscript_ipsock.addrList
		let fallbacks: __goscript_ipsock.addrList = null! as __goscript_ipsock.addrList
		if ((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).dualStack() : Dialer.prototype.dualStack.call(d)) && ($.stringEqual(network, "tcp"))) {
			let __goscriptTuple3: any = await __goscript_ipsock.addrList_partition(addrs, __goscript_ipsock.isIPv4)
			primaries = (__goscriptTuple3[0] as __goscript_ipsock.addrList)
			fallbacks = (__goscriptTuple3[1] as __goscript_ipsock.addrList)
		} else {
			primaries = (addrs as __goscript_ipsock.addrList)
		}

		return await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialParallel(ctx, (primaries as __goscript_ipsock.addrList), (fallbacks as __goscript_ipsock.addrList)) : sysDialer.prototype.dialParallel.call(sd, ctx, (primaries as __goscript_ipsock.addrList), (fallbacks as __goscript_ipsock.addrList)))
	}

	public async DialIP(ctx: context.Context | null, network: string, laddr: netip.Addr, raddr: netip.Addr): globalThis.Promise<[__goscript_iprawsock.IPConn | $.VarRef<__goscript_iprawsock.IPConn> | null, $.GoError]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		let __goscriptTuple4: any = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).dialCtx(ctx) : Dialer.prototype.dialCtx.call(d, ctx))
		ctx = __goscriptTuple4[0]
		let cancel: context.CancelFunc | null = __goscriptTuple4[1]
		const __goscriptDeferCallee1 = cancel
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee1!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let laddrIP: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null = null! as __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null
		let raddrIP: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null = null! as __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null
		if (laddr.IsValid()) {
			laddrIP = __goscript_iprawsock.ipAddrFromAddr(laddr)
		}
		if (raddr.IsValid()) {
			raddrIP = __goscript_iprawsock.ipAddrFromAddr(raddr)
		}
		return await __goscript_iprawsock.dialIP(ctx, d, network, laddrIP, raddrIP)
	}

	public async DialTCP(ctx: context.Context | null, network: string, laddr: netip.AddrPort, raddr: netip.AddrPort): globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		let __goscriptTuple5: any = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).dialCtx(ctx) : Dialer.prototype.dialCtx.call(d, ctx))
		ctx = __goscriptTuple5[0]
		let cancel: context.CancelFunc | null = __goscriptTuple5[1]
		const __goscriptDeferCallee2 = cancel
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee2!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let laddrTCP: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = null! as __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null
		let raddrTCP: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = null! as __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null
		if (laddr.IsValid()) {
			laddrTCP = __goscript_tcpsock.TCPAddrFromAddrPort(laddr)
		}
		if (raddr.IsValid()) {
			raddrTCP = __goscript_tcpsock.TCPAddrFromAddrPort(raddr)
		}
		return await __goscript_tcpsock.dialTCP(ctx, d, network, laddrTCP, raddrTCP)
	}

	public async DialUDP(ctx: context.Context | null, network: string, laddr: netip.AddrPort, raddr: netip.AddrPort): globalThis.Promise<[__goscript_udpsock.UDPConn | $.VarRef<__goscript_udpsock.UDPConn> | null, $.GoError]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		let __goscriptTuple6: any = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).dialCtx(ctx) : Dialer.prototype.dialCtx.call(d, ctx))
		ctx = __goscriptTuple6[0]
		let cancel: context.CancelFunc | null = __goscriptTuple6[1]
		const __goscriptDeferCallee3 = cancel
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee3!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let laddrUDP: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = null! as __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null
		let raddrUDP: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = null! as __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null
		if (laddr.IsValid()) {
			laddrUDP = __goscript_udpsock.UDPAddrFromAddrPort(laddr)
		}
		if (raddr.IsValid()) {
			raddrUDP = __goscript_udpsock.UDPAddrFromAddrPort(raddr)
		}
		return await __goscript_udpsock.dialUDP(ctx, d, network, laddrUDP, raddrUDP)
	}

	public async DialUnix(ctx: context.Context | null, network: string, laddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null, raddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null): globalThis.Promise<[__goscript_unixsock.UnixConn | $.VarRef<__goscript_unixsock.UnixConn> | null, $.GoError]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		let __goscriptTuple7: any = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).dialCtx(ctx) : Dialer.prototype.dialCtx.call(d, ctx))
		ctx = __goscriptTuple7[0]
		let cancel: context.CancelFunc | null = __goscriptTuple7[1]
		const __goscriptDeferCallee4 = cancel
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee4!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		return await __goscript_unixsock.dialUnix(ctx, d, network, laddr, raddr)
	}

	public MultipathTCP(): boolean {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		return mptcpStatusDial__get($.transientFieldRef($.unsafePointer($.pointedPart<Dialer>(d), __goscriptStatic0()), "mptcpStatus"))
	}

	public SetMultipathTCP(use: boolean): void {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		mptcpStatusDial__set($.transientFieldRef($.unsafePointer($.pointedPart<Dialer>(d), __goscriptStatic0()), "mptcpStatus"), use)
	}

	public async deadline(ctx: context.Context | null, now: time.Time): globalThis.Promise<time.Time> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		let earliest = $.markAsStructValue(new time.Time())
		const d$: Dialer = d == null ? $.pointerTarget<Dialer>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<Dialer>(d)
		if ((d$ as Dialer).Timeout != 0n) {
			earliest = $.assignStruct(earliest, $.markAsStructValue($.cloneStructValue(now)).Add((d$ as Dialer).Timeout))
		}
		{
			let [__goscriptShadow0, ok] = ((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Deadline(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [time.Time, boolean])
			if (ok) {
				earliest = $.assignStruct(earliest, minNonzeroTime(earliest, __goscriptShadow0))
			}
		}
		return minNonzeroTime(earliest, $.markAsStructValue($.cloneStructValue((d$ as Dialer).Deadline)))
	}

	public async dialCtx(ctx: context.Context | null): globalThis.Promise<[context.Context | null, context.CancelFunc | null]> {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		if (ctx == null) {
			$.panic("nil context")
		}
		let deadline = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as Dialer).deadline(ctx, $.markAsStructValue($.cloneStructValue(time.Now()))) : Dialer.prototype.deadline.call(d, ctx, $.markAsStructValue($.cloneStructValue(time.Now()))))
		let cancel1: context.CancelFunc | null = null! as context.CancelFunc | null
		let cancel2: context.CancelFunc | null = null! as context.CancelFunc | null
		if (!$.markAsStructValue($.cloneStructValue(deadline)).IsZero()) {
			void (__goscriptAwait = __goscript_hook.testHookStepTime!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			{
				let [__goscriptShadow1, ok] = ((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Deadline(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [time.Time, boolean])
				if (!ok || $.markAsStructValue($.cloneStructValue(deadline)).Before($.markAsStructValue($.cloneStructValue(__goscriptShadow1)))) {
					let subCtx: context.Context | null = null! as context.Context | null
					let __goscriptTuple8: any = context.WithDeadline($.pointerValueOrNil(ctx)!, deadline)
					subCtx = __goscriptTuple8[0]
					cancel1 = __goscriptTuple8[1]
					ctx = subCtx
				}
			}
		}
		{
			let oldCancel = $.pointerValue<Dialer>(d).Cancel
			if (oldCancel != null) {
				let subCtx: context.Context | null = null! as context.Context | null
				let __goscriptTuple9: any = context.WithCancel($.pointerValueOrNil(ctx)!)
				subCtx = __goscriptTuple9[0]
				cancel2 = __goscriptTuple9[1]
				$.go(async () => {
					const __goscriptSelect0 = await $.selectStatement([[oldCancel], [((__goscriptAwait = (subCtx !== null && (subCtx as any).__isVarRef !== true && ((subCtx as any).__goValue === undefined || (subCtx as any).__goType?.charCodeAt(0) !== 42) ? (subCtx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(subCtx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null)]])
					switch (__goscriptSelect0.id) {
						case 0:
						{
							void (__goscriptAwait = cancel2!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
							break
						}
						default:
						{
							break
						}
					}
				})
				ctx = subCtx
			}
		}
		return [ctx, $.functionValue(async () => {
			if (cancel1 != null) {
				void (__goscriptAwait = cancel1!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			}
			if (cancel2 != null) {
				void (__goscriptAwait = cancel2!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			}
		}, __goscriptStatic1())]
	}

	public dualStack(): boolean {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		return $.pointerValue<Dialer>(d).FallbackDelay >= 0n
	}

	public fallbackDelay(): time.Duration {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		const d$: Dialer = d == null ? $.pointerTarget<Dialer>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<Dialer>(d)
		if ((d$ as Dialer).FallbackDelay > 0n) {
			return (d$ as Dialer).FallbackDelay
		} else {
			return 300000000n
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public resolver(): __goscript_lookup.Resolver | $.VarRef<__goscript_lookup.Resolver> | null {
		const d: Dialer | $.VarRef<Dialer> | null = this;
		const d$: Dialer = d == null ? $.pointerTarget<Dialer>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<Dialer>(d)
		if ((d$ as Dialer).Resolver != null) {
			return (d$ as Dialer).Resolver
		}
		return __goscript_lookup.DefaultResolver
	}

	static __typeInfo = $.registerStructType(
		"net.Dialer",
		() => new Dialer(),
		() => [{ name: "Dial", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "DialContext", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "DialIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.IPConn") }, { type: "error" }], pointerReceiver: true }, { name: "DialTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "DialUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UDPConn") }, { type: "error" }], pointerReceiver: true }, { name: "DialUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixConn") }, { type: "error" }], pointerReceiver: true }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "SetMultipathTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "deadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "time.Time" }], pointerReceiver: true }, { name: "dialCtx", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "context.Context" }, { type: ({ kind: $.TypeKind.Function, name: "context.CancelFunc", params: [], results: [] } as $.FunctionTypeInfo) }], pointerReceiver: true }, { name: "dualStack", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "fallbackDelay", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }], pointerReceiver: true }, { name: "resolver", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.Resolver") }], pointerReceiver: true }],
		Dialer,
		() => [{ name: "Timeout", key: "Timeout", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "Deadline", key: "Deadline", type: "time.Time", goSize: [24, 8] }, { name: "LocalAddr", key: "LocalAddr", type: "net.Addr" }, { name: "DualStack", key: "DualStack", type: /* @__PURE__ */ $.basicType("bool") }, { name: "FallbackDelay", key: "FallbackDelay", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "KeepAlive", key: "KeepAlive", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "KeepAliveConfig", key: "KeepAliveConfig", type: "net.KeepAliveConfig" }, { name: "Resolver", key: "Resolver", type: /* @__PURE__ */ $.pointerType("net.Resolver") }, { name: "Cancel", key: "Cancel", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive") }, { name: "Control", key: "Control", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string"), "syscall.RawConn"], results: ["error"] } as $.FunctionTypeInfo) }, { name: "ControlContext", key: "ControlContext", type: ({ kind: $.TypeKind.Function, params: ["context.Context", /* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string"), "syscall.RawConn"], results: ["error"] } as $.FunctionTypeInfo) }, { name: "mptcpStatus", key: "mptcpStatus", type: /* @__PURE__ */ $.basicType("uint8", "net.mptcpStatusDial") }]
	)
}

export class sysDialer {
	public declare Dialer: Dialer

	public declare network: string

	public declare address: string

	public declare testHookDialTCP: ((ctx: context.Context | null, net: string, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null) => [__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError] | globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]>) | null

	constructor(__goscriptValue?: boolean, Dialer$?: Dialer, network$?: string, address$?: string, testHookDialTCP$?: ((ctx: context.Context | null, net: string, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null) => [__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError] | globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]>) | null) {
		this.Dialer = Dialer$ ?? new Dialer(true)
		this.network = network$ ?? ""
		this.address = address$ ?? ""
		this.testHookDialTCP = testHookDialTCP$ ?? (null! as ((ctx: context.Context | null, net: string, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null) => [__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError] | globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]>) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): sysDialer {
		return new sysDialer(true, this.Dialer.clone(), this.network, this.address, this.testHookDialTCP)
	}

	public __goscriptAssign(source: sysDialer): this {
		this.Dialer.__goscriptAssign(source.Dialer)
		this.network = source.network
		this.address = source.address
		this.testHookDialTCP = source.testHookDialTCP
		return this
	}

	public async dialIP(ctx: context.Context | null, laddr: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null, raddr: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null): globalThis.Promise<[__goscript_iprawsock.IPConn | $.VarRef<__goscript_iprawsock.IPConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		let __goscriptTuple11: any = await parseNetwork(ctx, (sd$ as sysDialer).network, true)
		let network: string = __goscriptTuple11[0]
		let proto: number = __goscriptTuple11[1]
		let err: $.GoError = __goscriptTuple11[2]
		if (err != null) {
			return [null, err]
		}
		switch (network) {
			case "ip":
			case "ip4":
			case "ip6":
			{
				break
			}
			default:
			{
				return [null, $.namedValueInterfaceValue<$.GoError>((sd$ as sysDialer).network, "net.UnknownNetworkError", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())]
				break
			}
		}
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = (sd$ as sysDialer).Dialer.ControlContext
		if ((ctrlCtxFn == null) && ((sd$ as sysDialer).Dialer.Control != null)) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sd$ as sysDialer).Dialer.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple12: any = await __goscript_ipsock_posix.internetSocket(ctx, network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.IPAddr", /* @__PURE__ */ $.pointerType("net.IPAddr")), $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(raddr, "*net.IPAddr", /* @__PURE__ */ $.pointerType("net.IPAddr")), 3, proto, "dial", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple12[0]
		err = __goscriptTuple12[1]
		if (err != null) {
			return [null, err]
		}
		return [__goscript_iprawsock.newIPConn(fd), null]
	}

	public async dialMPTCP(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null): globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		return (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialTCP(ctx, laddr, raddr) : sysDialer.prototype.dialTCP.call(sd, ctx, laddr, raddr))
	}

	public async dialParallel(ctx: context.Context | null, primaries: __goscript_ipsock.addrList, fallbacks: __goscript_ipsock.addrList): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		if ($.sliceLen((fallbacks as __goscript_ipsock.addrList)) == 0) {
			return await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialSerial(ctx, (primaries as __goscript_ipsock.addrList)) : sysDialer.prototype.dialSerial.call(sd, ctx, (primaries as __goscript_ipsock.addrList)))
		}

		let returned = $.makeChannel<{}>(0, {}, "both")
		const __goscriptDeferArg0 = returned
		__defer.defer(() => { __goscriptDeferArg0.close() })

		class dialResult {
			public declare Conn: __goscript_net.Conn | null

			public declare error: $.GoError

			public declare primary: boolean

			public declare done: boolean

			constructor(init?: Partial<{Conn?: __goscript_net.Conn | null, error?: $.GoError, primary?: boolean, done?: boolean}>, __goscriptValue?: boolean) {
				this.Conn = init?.Conn ?? (null! as __goscript_net.Conn | null)
				this.error = init?.error ?? (null! as $.GoError)
				this.primary = init?.primary ?? (false as boolean)
				this.done = init?.done ?? (false as boolean)
				;(this as any).__goStructValue = __goscriptValue === true
			}

			public clone(): dialResult {
				return new dialResult(this, true)
			}

			public __goscriptAssign(source: dialResult): this {
				this.Conn = $.assignFieldValue(this.Conn, source.Conn)
				this.error = $.assignFieldValue(this.error, source.error)
				this.primary = source.primary
				this.done = source.done
				return this
			}

			public async Close(): globalThis.Promise<any> {
				return await $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).Close()
			}

			public LocalAddr(): any {
				return $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).LocalAddr()
			}

			public async Read(b: any): globalThis.Promise<any> {
				return await $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).Read(b)
			}

			public RemoteAddr(): any {
				return $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).RemoteAddr()
			}

			public async SetDeadline(t: any): globalThis.Promise<any> {
				return await $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).SetDeadline(t)
			}

			public async SetReadDeadline(t: any): globalThis.Promise<any> {
				return await $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).SetReadDeadline(t)
			}

			public async SetWriteDeadline(t: any): globalThis.Promise<any> {
				return await $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).SetWriteDeadline(t)
			}

			public async Write(b: any): globalThis.Promise<any> {
				return await $.pointerValue<Exclude<__goscript_net.Conn | null, null>>(this.Conn).Write(b)
			}

			static __typeInfo = __goscriptType6 ??= $.registerStructType(
				"net.dialResult",
				() => new dialResult(),
				() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }] }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
				dialResult,
				() => [{ name: "Conn", key: "Conn", type: "net.Conn", anonymous: true }, { name: "error", key: "error", type: "error" }, { name: "primary", key: "primary", type: /* @__PURE__ */ $.basicType("bool") }, { name: "done", key: "done", type: /* @__PURE__ */ $.basicType("bool") }]
			)
		}
		let results = $.makeChannel<dialResult>(0, $.markAsStructValue(new dialResult()), "both")

		let startRacer = $.functionValue(async (ctx: context.Context | null, primary: boolean) => {
			let ras: __goscript_ipsock.addrList = (primaries as __goscript_ipsock.addrList)
			if (!primary) {
				ras = (fallbacks as __goscript_ipsock.addrList)
			}
			let [c, err] = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialSerial(ctx, (ras as __goscript_ipsock.addrList)) : sysDialer.prototype.dialSerial.call(sd, ctx, (ras as __goscript_ipsock.addrList)))
			const __goscriptSelect1 = await $.selectStatement([[results, $.markAsStructValue(new dialResult({Conn: c, error: err, primary: primary, done: true}))], [returned]])
			switch (__goscriptSelect1.id) {
				case 0:
				{
					break
				}
				default:
				{
					if (c != null) {
						void (__goscriptAwait = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<__goscript_net.Conn, null>) : $.pointerValue<Exclude<__goscript_net.Conn, null>>(c)).Close(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
					}
					break
				}
			}
		}, __goscriptStatic7())

		let primary = $.markAsStructValue(new dialResult())
		let fallback = $.markAsStructValue(new dialResult())

		// Start the main racer.
		let [primaryCtx, primaryCancel] = context.WithCancel($.pointerValueOrNil(ctx)!)
		const __goscriptDeferCallee5 = primaryCancel
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee5!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		const __goscriptDeferCallee6 = startRacer
		const __goscriptDeferArg1 = primaryCtx
		$.go(async () => { await __goscriptDeferCallee6(__goscriptDeferArg1, true) })

		// Start the timer for the fallback racer.
		let fallbackTimer = time.NewTimer($.pointerValue<sysDialer>(sd).Dialer.fallbackDelay())
		__defer.defer(() => { (fallbackTimer !== null && (fallbackTimer as any).__isVarRef !== true && (fallbackTimer as any).__goValue === undefined ? ((fallbackTimer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(fallbackTimer))) })

		while (true) {
			const __goscriptSelect2 = await $.selectStatement([[$.pointerValue<time.Timer>(fallbackTimer).C], [results]])
			switch (__goscriptSelect2.id) {
				case 0:
				{
					let [fallbackCtx, fallbackCancel] = context.WithCancel($.pointerValueOrNil(ctx)!)
					const __goscriptDeferCallee7 = fallbackCancel
					__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee7!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
					const __goscriptDeferCallee8 = startRacer
					const __goscriptDeferArg2 = fallbackCtx
					$.go(async () => { await __goscriptDeferCallee8(__goscriptDeferArg2, false) })
					break
				}
				default:
				{
					let res = __goscriptSelect2.value
					if (res.error == null) {
						return [res.Conn, null]
					}
					if (res.primary) {
						primary = $.assignStruct(primary, res)
					} else {
						fallback = $.assignStruct(fallback, res)
					}
					if (primary.done && fallback.done) {
						return [null, primary.error]
					}
					if (res.primary && (fallbackTimer !== null && (fallbackTimer as any).__isVarRef !== true && (fallbackTimer as any).__goValue === undefined ? ((fallbackTimer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(fallbackTimer)))) {
						// If we were able to stop the timer, that means it
						// was running (hadn't yet started the fallback), but
						// we just got an error on the primary path, so start
						// the fallback immediately (in 0 nanoseconds).
						void (fallbackTimer !== null && (fallbackTimer as any).__isVarRef !== true && (fallbackTimer as any).__goValue === undefined ? ((fallbackTimer as any) as time.Timer).Reset(0n) : time.Timer.prototype.Reset.call($.pointerValue<time.Timer>(fallbackTimer), 0n))
					}
					break
				}
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async dialSerial(ctx: context.Context | null, ras: __goscript_ipsock.addrList): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		let firstErr: $.GoError = null! as $.GoError

		for (let __goscriptRangeTarget0 = ras, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			let ra = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as __goscript_net.Addr | null)
			const __goscriptSelect3 = await $.selectStatement([[((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null)]], true)
			switch (__goscriptSelect3.id) {
				case 0:
				{
					return [null, $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField0 = __goscript_net.mapErr((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)); return new __goscript_net.OpError(false, "dial", (sd$ as sysDialer).network, (sd$ as sysDialer).Dialer.LocalAddr, ra, __goscriptLiteralField0) })()), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
					break
				}
				default:
				{
					break
				}
			}

			let dialCtx: context.Context | null = ctx
			{
				let [deadline, hasDeadline] = ((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Deadline(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [time.Time, boolean])
				if (hasDeadline) {
					let __goscriptShadow5 = partialDeadline
					let __goscriptTuple13: any = __goscriptShadow5($.markAsStructValue($.cloneStructValue(time.Now())), deadline, $.sliceLen((ras as __goscript_ipsock.addrList)) - i, true)
					let __goscriptShadow6: time.Time = __goscriptTuple13[0]
					let err: $.GoError = __goscriptTuple13[1]
					if (err != null) {
						// Ran out of time.
						if (firstErr == null) {
							firstErr = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "dial", (sd$ as sysDialer).network, (sd$ as sysDialer).Dialer.LocalAddr, ra, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
						}
						break
					}
					if ($.markAsStructValue($.cloneStructValue(__goscriptShadow6)).Before($.markAsStructValue($.cloneStructValue(deadline)))) {
						let cancel: context.CancelFunc | null = null! as context.CancelFunc | null
						let __goscriptTuple14: any = context.WithDeadline($.pointerValueOrNil(ctx)!, $.markAsStructValue($.cloneStructValue(__goscriptShadow6)))
						dialCtx = __goscriptTuple14[0]
						cancel = __goscriptTuple14[1]
						const __goscriptDeferCallee9 = cancel
						__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee9!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
					}
				}
			}

			let [c, err] = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialSingle(dialCtx, ra) : sysDialer.prototype.dialSingle.call(sd, dialCtx, ra))
			if (err == null) {
				return [c, null]
			}
			if (firstErr == null) {
				firstErr = err
			}
		}

		if (firstErr == null) {
			firstErr = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "dial", (sd$ as sysDialer).network, null, null, __goscript_net.errMissingAddress), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [null, firstErr]
	}

	public async dialSingle(ctx: context.Context | null, ra: __goscript_net.Addr | null): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		let c: __goscript_net.Conn | null = null! as __goscript_net.Conn | null
		let err: $.GoError = null! as $.GoError
		await using __defer = new $.AsyncDisposableStack()
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		let __goscriptTuple15: any = $.typeAssertTuple<nettrace.Trace | $.VarRef<nettrace.Trace> | null>((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Value($.structInterfaceValue(new nettrace.TraceKey(true), "nettrace.TraceKey", "nettrace.TraceKey")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), /* @__PURE__ */ $.pointerType("nettrace.Trace"))
		let trace: nettrace.Trace | $.VarRef<nettrace.Trace> | null = __goscriptTuple15[0]
		let trace$: nettrace.Trace = trace == null ? $.pointerTarget<nettrace.Trace>(trace) : (trace as any).__isVarRef === true ? (trace as any).value : (trace as any).__goValue === undefined ? (trace as any) : $.pointerTarget<nettrace.Trace>(trace)
		if (trace != null) {
			let raStr = (__goscriptAwait = (ra !== null && (ra as any).__isVarRef !== true && ((ra as any).__goValue === undefined || (ra as any).__goType?.charCodeAt(0) !== 42) ? (ra as Exclude<__goscript_net.Addr, null>) : $.pointerValue<Exclude<__goscript_net.Addr, null>>(ra)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			if ((trace$ as nettrace.Trace).ConnectStart != null) {
				void (__goscriptAwait = (trace$ as nettrace.Trace).ConnectStart!((sd$ as sysDialer).network, raStr), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			}
			if ((trace$ as nettrace.Trace).ConnectDone != null) {
				__defer.defer(async () => { await (async () => {
					void (__goscriptAwait = (trace$ as nettrace.Trace).ConnectDone!((sd$ as sysDialer).network, raStr, err), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
				})() })
			}
		}
		let la = (sd$ as sysDialer).Dialer.LocalAddr
		{
			const __goscriptTypeSwitchValue: any = ra
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic8())) {
				case 0:
					{
						let ra: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = $.typeAssert<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.TCPAddr")).value
						let __goscriptShadow7 = la
						let __goscriptTuple16: any = $.typeAssertTuple<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>(__goscriptShadow7, /* @__PURE__ */ $.pointerType("net.TCPAddr"))
						let __goscriptShadow8: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = __goscriptTuple16[0]
						if ((sd$ as sysDialer).Dialer.MultipathTCP()) {
							let __goscriptTuple17: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialMPTCP(ctx, __goscriptShadow8, ra) : sysDialer.prototype.dialMPTCP.call(sd, ctx, __goscriptShadow8, ra))
							c = $.interfaceValue<__goscript_net.Conn | null>(__goscriptTuple17[0], "*net.TCPConn", /* @__PURE__ */ $.pointerType("net.TCPConn"))
							err = __goscriptTuple17[1]
						} else {
							let __goscriptTuple18: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialTCP(ctx, __goscriptShadow8, ra) : sysDialer.prototype.dialTCP.call(sd, ctx, __goscriptShadow8, ra))
							c = $.interfaceValue<__goscript_net.Conn | null>(__goscriptTuple18[0], "*net.TCPConn", /* @__PURE__ */ $.pointerType("net.TCPConn"))
							err = __goscriptTuple18[1]
						}
					}
					break
				case 1:
					{
						let ra: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = $.typeAssert<__goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UDPAddr")).value
						let __goscriptShadow9 = la
						let __goscriptTuple19: any = $.typeAssertTuple<__goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null>(__goscriptShadow9, /* @__PURE__ */ $.pointerType("net.UDPAddr"))
						let __goscriptShadow10: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = __goscriptTuple19[0]
						let __goscriptTuple20: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialUDP(ctx, __goscriptShadow10, ra) : sysDialer.prototype.dialUDP.call(sd, ctx, __goscriptShadow10, ra))
						c = $.interfaceValue<__goscript_net.Conn | null>(__goscriptTuple20[0], "*net.UDPConn", /* @__PURE__ */ $.pointerType("net.UDPConn"))
						err = __goscriptTuple20[1]
					}
					break
				case 2:
					{
						let ra: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null = $.typeAssert<__goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.IPAddr")).value
						let __goscriptShadow11 = la
						let __goscriptTuple21: any = $.typeAssertTuple<__goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null>(__goscriptShadow11, /* @__PURE__ */ $.pointerType("net.IPAddr"))
						let __goscriptShadow12: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null = __goscriptTuple21[0]
						let __goscriptTuple22: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialIP(ctx, __goscriptShadow12, ra) : sysDialer.prototype.dialIP.call(sd, ctx, __goscriptShadow12, ra))
						c = $.interfaceValue<__goscript_net.Conn | null>(__goscriptTuple22[0], "*net.IPConn", /* @__PURE__ */ $.pointerType("net.IPConn"))
						err = __goscriptTuple22[1]
					}
					break
				case 3:
					{
						let ra: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = $.typeAssert<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UnixAddr")).value
						let __goscriptShadow13 = la
						let __goscriptTuple23: any = $.typeAssertTuple<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>(__goscriptShadow13, /* @__PURE__ */ $.pointerType("net.UnixAddr"))
						let __goscriptShadow14: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = __goscriptTuple23[0]
						let __goscriptTuple24: any = await (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).dialUnix(ctx, __goscriptShadow14, ra) : sysDialer.prototype.dialUnix.call(sd, ctx, __goscriptShadow14, ra))
						c = $.interfaceValue<__goscript_net.Conn | null>(__goscriptTuple24[0], "*net.UnixConn", /* @__PURE__ */ $.pointerType("net.UnixConn"))
						err = __goscriptTuple24[1]
					}
					break
				default:
					{
						let ra: any = __goscriptTypeSwitchValue
						const __goscriptReturn10: [__goscript_net.Conn | null, $.GoError] = [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "dial", (sd$ as sysDialer).network, la, ra, $.interfaceValue<$.GoError>(new __goscript_net.AddrError(false, "unexpected address type", (sd$ as sysDialer).address), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
						c = __goscriptReturn10[0]
						err = __goscriptReturn10[1]
						await __defer.dispose()
						return [c, err]
					}
					break
			}
		}
		if (err != null) {
			const __goscriptReturn11: [__goscript_net.Conn | null, $.GoError] = [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "dial", (sd$ as sysDialer).network, la, ra, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
			c = __goscriptReturn11[0]
			err = __goscriptReturn11[1]
			await __defer.dispose()
			return [c, err]
		}
		const __goscriptReturn12: [__goscript_net.Conn | null, $.GoError] = [c, null]
		c = __goscriptReturn12[0]
		err = __goscriptReturn12[1]
		await __defer.dispose()
		return [c, err]
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async dialTCP(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null): globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		{
			let h: ((ctx: context.Context | null, net: string, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null) => [__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError] | globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]>) | null = (sd$ as sysDialer).testHookDialTCP
			if (h != null) {
				return h!(ctx, (sd$ as sysDialer).network, laddr, raddr)
			}
		}
		{
			let h: ((ctx: context.Context | null, net: string, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null) => [__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError] | globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]>) | null = __goscript_hook.testHookDialTCP
			if (h != null) {
				return h!(ctx, (sd$ as sysDialer).network, laddr, raddr)
			}
		}
		return (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).doDialTCP(ctx, laddr, raddr) : sysDialer.prototype.doDialTCP.call(sd, ctx, laddr, raddr))
	}

	public async dialUDP(ctx: context.Context | null, laddr: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null, raddr: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null): globalThis.Promise<[__goscript_udpsock.UDPConn | $.VarRef<__goscript_udpsock.UDPConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = (sd$ as sysDialer).Dialer.ControlContext
		if ((ctrlCtxFn == null) && ((sd$ as sysDialer).Dialer.Control != null)) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sd$ as sysDialer).Dialer.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple25: any = await __goscript_ipsock_posix.internetSocket(ctx, (sd$ as sysDialer).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")), $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(raddr, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")), 2, 0, "dial", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple25[0]
		let err: $.GoError = __goscriptTuple25[1]
		if (err != null) {
			return [null, err]
		}
		return [__goscript_udpsock.newUDPConn(fd), null]
	}

	public async dialUnix(ctx: context.Context | null, laddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null, raddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null): globalThis.Promise<[__goscript_unixsock.UnixConn | $.VarRef<__goscript_unixsock.UnixConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = (sd$ as sysDialer).Dialer.ControlContext
		if ((ctrlCtxFn == null) && ((sd$ as sysDialer).Dialer.Control != null)) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sd$ as sysDialer).Dialer.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple26: any = await __goscript_unixsock_posix.unixSocket(ctx, (sd$ as sysDialer).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")), $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(raddr, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")), "dial", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple26[0]
		let err: $.GoError = __goscriptTuple26[1]
		if (err != null) {
			return [null, err]
		}
		return [__goscript_unixsock.newUnixConn(fd), null]
	}

	public async doDialTCP(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null): globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		return (sd !== null && (sd as any).__isVarRef !== true && (sd as any).__goValue === undefined ? ((sd as any) as sysDialer).doDialTCPProto(ctx, laddr, raddr, 0) : sysDialer.prototype.doDialTCPProto.call(sd, ctx, laddr, raddr, 0))
	}

	public async doDialTCPProto(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, raddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, proto: number): globalThis.Promise<[__goscript_tcpsock.TCPConn | $.VarRef<__goscript_tcpsock.TCPConn> | null, $.GoError]> {
		const sd: sysDialer | $.VarRef<sysDialer> | null = this;
		const sd$: sysDialer = sd == null ? $.pointerTarget<sysDialer>(sd) : (sd as any).__isVarRef === true ? (sd as any).value : (sd as any).__goValue === undefined ? (sd as any) : $.pointerTarget<sysDialer>(sd)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = (sd$ as sysDialer).Dialer.ControlContext
		if ((ctrlCtxFn == null) && ((sd$ as sysDialer).Dialer.Control != null)) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sd$ as sysDialer).Dialer.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple27: any = await __goscript_ipsock_posix.internetSocket(ctx, (sd$ as sysDialer).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")), $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(raddr, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")), 1, proto, "dial", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple27[0]
		let err: $.GoError = __goscriptTuple27[1]

		// TCP has a rarely used mechanism called a 'simultaneous connection' in
		// which Dial("tcp", addr1, addr2) run on the machine at addr1 can
		// connect to a simultaneous Dial("tcp", addr2, addr1) run on the machine
		// at addr2, without either machine executing Listen. If laddr == nil,
		// it means we want the kernel to pick an appropriate originating local
		// address. Some Linux kernels cycle blindly through a fixed range of
		// local ports, regardless of destination port. If a kernel happens to
		// pick local port 50001 as the source for a Dial("tcp", "", "localhost:50001"),
		// then the Dial will succeed, having simultaneously connected to itself.
		// This can only happen when we are letting the kernel pick a port (laddr == nil)
		// and when there is no listener for the destination address.
		// It's hard to argue this is anything other than a kernel bug. If we
		// see this happen, rather than expose the buggy effect to users, we
		// close the fd and try again. If it happens twice more, we relent and
		// use the result. See also:
		//	https://golang.org/issue/2690
		//	https://stackoverflow.com/questions/4949858/
		//
		// The opposite can also happen: if we ask the kernel to pick an appropriate
		// originating local address, sometimes it picks one that is already in use.
		// So if the error is EADDRNOTAVAIL, we have to try again too, just for
		// a different reason.
		//
		// The kernel socket code is no doubt enjoying watching us squirm.
		for (let i = 0; ((i < 2) && ((laddr == null) || ($.pointerValue<__goscript_tcpsock.TCPAddr>(laddr).Port == 0))) && (__goscript_tcpsock_posix.selfConnect(fd, err) || __goscript_tcpsock_posix.spuriousENOTAVAIL(err)); i++) {
			if (err == null) {
				await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as __goscript_fd_fake.netFD).Close() : __goscript_fd_fake.netFD.prototype.Close.call(fd))
			}
			let __goscriptTuple28: any = await __goscript_ipsock_posix.internetSocket(ctx, (sd$ as sysDialer).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")), $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(raddr, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")), 1, proto, "dial", ctrlCtxFn)
			fd = __goscriptTuple28[0]
			err = __goscriptTuple28[1]
		}

		if (err != null) {
			return [null, err]
		}
		return [await __goscript_tcpsock.newTCPConn(fd, (sd$ as sysDialer).Dialer.KeepAlive, ((sd$ as sysDialer).Dialer.KeepAliveConfig).clone(), __goscript_hook.__goscript_get_testPreHookSetKeepAlive(), __goscript_hook.__goscript_get_testHookSetKeepAlive()), null]
	}

	public async Dial(network: any, address: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).Dial(network, address)
	}

	public async DialContext(ctx: any, network: any, address: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).DialContext(ctx, network, address)
	}

	public async DialIP(ctx: any, network: any, laddr: any, raddr: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).DialIP(ctx, network, laddr, raddr)
	}

	public async DialTCP(ctx: any, network: any, laddr: any, raddr: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).DialTCP(ctx, network, laddr, raddr)
	}

	public async DialUDP(ctx: any, network: any, laddr: any, raddr: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).DialUDP(ctx, network, laddr, raddr)
	}

	public async DialUnix(ctx: any, network: any, laddr: any, raddr: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).DialUnix(ctx, network, laddr, raddr)
	}

	public MultipathTCP(): any {
		return $.pointerValue<Dialer>(this.Dialer).MultipathTCP()
	}

	public SetMultipathTCP(use: any): any {
		return $.pointerValue<Dialer>(this.Dialer).SetMultipathTCP(use)
	}

	public async deadline(ctx: any, now: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).deadline(ctx, now)
	}

	public async dialCtx(ctx: any): globalThis.Promise<any> {
		return await $.pointerValue<Dialer>(this.Dialer).dialCtx(ctx)
	}

	public dualStack(): any {
		return $.pointerValue<Dialer>(this.Dialer).dualStack()
	}

	public fallbackDelay(): any {
		return $.pointerValue<Dialer>(this.Dialer).fallbackDelay()
	}

	public resolver(): any {
		return $.pointerValue<Dialer>(this.Dialer).resolver()
	}

	static __typeInfo = $.registerStructType(
		"net.sysDialer",
		() => new sysDialer(),
		() => [{ name: "dialIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.IPConn") }, { type: "error" }], pointerReceiver: true }, { name: "dialMPTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "dialParallel", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "dialSerial", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "dialSingle", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "dialTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "dialUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UDPConn") }, { type: "error" }], pointerReceiver: true }, { name: "dialUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixConn") }, { type: "error" }], pointerReceiver: true }, { name: "doDialTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "doDialTCPProto", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "Dial", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "DialContext", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Conn" }, { type: "error" }], pointerReceiver: true }, { name: "DialIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.IPConn") }, { type: "error" }], pointerReceiver: true }, { name: "DialTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPConn") }, { type: "error" }], pointerReceiver: true }, { name: "DialUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UDPConn") }, { type: "error" }], pointerReceiver: true }, { name: "DialUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixConn") }, { type: "error" }], pointerReceiver: true }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "SetMultipathTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "deadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "time.Time" }], pointerReceiver: true }, { name: "dialCtx", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "context.Context" }, { type: ({ kind: $.TypeKind.Function, name: "context.CancelFunc", params: [], results: [] } as $.FunctionTypeInfo) }], pointerReceiver: true }, { name: "dualStack", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "fallbackDelay", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }], pointerReceiver: true }, { name: "resolver", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.Resolver") }], pointerReceiver: true }],
		sysDialer,
		() => [{ name: "Dialer", key: "Dialer", type: "net.Dialer", anonymous: true }, { name: "network", key: "network", type: /* @__PURE__ */ $.basicType("string") }, { name: "address", key: "address", type: /* @__PURE__ */ $.basicType("string") }, { name: "testHookDialTCP", key: "testHookDialTCP", type: ({ kind: $.TypeKind.Function, params: ["context.Context", /* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("net.TCPAddr"), /* @__PURE__ */ $.pointerType("net.TCPAddr")], results: [/* @__PURE__ */ $.pointerType("net.TCPConn"), "error"] } as $.FunctionTypeInfo) }]
	)
}

export class ListenConfig {
	// If Control is not nil, it is called after creating the network
	// connection but before binding it to the operating system.
	//
	// Network and address parameters passed to Control function are not
	// necessarily the ones passed to Listen. Calling Listen with TCP networks
	// will cause the Control function to be called with "tcp4" or "tcp6",
	// UDP networks become "udp4" or "udp6", IP networks become "ip4" or "ip6",
	// and other known networks are passed as-is.
	public declare Control: ((network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null

	// KeepAlive specifies the keep-alive period for network
	// connections accepted by this listener.
	//
	// KeepAlive is ignored if KeepAliveConfig.Enable is true.
	//
	// If zero, keep-alive are enabled if supported by the protocol
	// and operating system. Network protocols or operating systems
	// that do not support keep-alive ignore this field.
	// If negative, keep-alive are disabled.
	public declare KeepAlive: time.Duration

	// KeepAliveConfig specifies the keep-alive probe configuration
	// for an active network connection, when supported by the
	// protocol and operating system.
	//
	// If KeepAliveConfig.Enable is true, keep-alive probes are enabled.
	// If KeepAliveConfig.Enable is false and KeepAlive is negative,
	// keep-alive probes are disabled.
	public declare KeepAliveConfig: __goscript_tcpsock.KeepAliveConfig

	// If mptcpStatus is set to a value allowing Multipath TCP (MPTCP) to be
	// used, any call to Listen with "tcp(4|6)" as network will use MPTCP if
	// supported by the operating system.
	public declare mptcpStatus: mptcpStatusListen

	constructor(__goscriptValue?: boolean, Control$?: ((network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null, KeepAlive$?: time.Duration, KeepAliveConfig$?: __goscript_tcpsock.KeepAliveConfig, mptcpStatus$?: mptcpStatusListen) {
		this.Control = Control$ ?? (null! as ((network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null)
		this.KeepAlive = KeepAlive$ ?? 0n
		this.KeepAliveConfig = KeepAliveConfig$ ?? new __goscript_tcpsock.KeepAliveConfig(true)
		this.mptcpStatus = mptcpStatus$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): ListenConfig {
		return new ListenConfig(true, this.Control, this.KeepAlive, this.KeepAliveConfig.clone(), this.mptcpStatus)
	}

	public __goscriptAssign(source: ListenConfig): this {
		this.Control = source.Control
		this.KeepAlive = source.KeepAlive
		this.KeepAliveConfig.__goscriptAssign(source.KeepAliveConfig)
		this.mptcpStatus = source.mptcpStatus
		return this
	}

	public async Listen(ctx: context.Context | null, network: string, address: string): globalThis.Promise<[__goscript_net.Listener | null, $.GoError]> {
		const lc: ListenConfig | $.VarRef<ListenConfig> | null = this;
		let __goscriptTuple29: any = await __goscript_lookup.Resolver.prototype.resolveAddrList.call(__goscript_lookup.DefaultResolver, ctx, "listen", network, address, null)
		let addrs: __goscript_ipsock.addrList = (__goscriptTuple29[0] as __goscript_ipsock.addrList)
		let err: $.GoError = __goscriptTuple29[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", network, null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let sl = new sysListener(false, ($.pointerValue<ListenConfig>(lc)).clone(), network, address)
		let sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let l: __goscript_net.Listener | null = null! as __goscript_net.Listener | null
		let la = await __goscript_ipsock.addrList_first(addrs, __goscript_ipsock.isIPv4)
		{
			const __goscriptTypeSwitchValue: any = la
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic9())) {
				case 0:
					{
						let la: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = $.typeAssert<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.TCPAddr")).value
						if ((sl$ as sysListener).ListenConfig.MultipathTCP()) {
							let __goscriptTuple30: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenMPTCP(ctx, la) : sysListener.prototype.listenMPTCP.call(sl, ctx, la))
							l = $.interfaceValue<__goscript_net.Listener | null>(__goscriptTuple30[0], "*net.TCPListener", /* @__PURE__ */ $.pointerType("net.TCPListener"))
							err = __goscriptTuple30[1]
						} else {
							let __goscriptTuple31: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenTCP(ctx, la) : sysListener.prototype.listenTCP.call(sl, ctx, la))
							l = $.interfaceValue<__goscript_net.Listener | null>(__goscriptTuple31[0], "*net.TCPListener", /* @__PURE__ */ $.pointerType("net.TCPListener"))
							err = __goscriptTuple31[1]
						}
					}
					break
				case 1:
					{
						let la: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = $.typeAssert<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UnixAddr")).value
						let __goscriptTuple32: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenUnix(ctx, la) : sysListener.prototype.listenUnix.call(sl, ctx, la))
						l = $.interfaceValue<__goscript_net.Listener | null>(__goscriptTuple32[0], "*net.UnixListener", /* @__PURE__ */ $.pointerType("net.UnixListener"))
						err = __goscriptTuple32[1]
					}
					break
				default:
					{
						let la: any = __goscriptTypeSwitchValue
						return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", (sl$ as sysListener).network, null, la, $.interfaceValue<$.GoError>(new __goscript_net.AddrError(false, "unexpected address type", address), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
					}
					break
			}
		}
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", (sl$ as sysListener).network, null, la, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [l, null]
	}

	public async ListenPacket(ctx: context.Context | null, network: string, address: string): globalThis.Promise<[__goscript_net.PacketConn | null, $.GoError]> {
		const lc: ListenConfig | $.VarRef<ListenConfig> | null = this;
		let __goscriptTuple33: any = await __goscript_lookup.Resolver.prototype.resolveAddrList.call(__goscript_lookup.DefaultResolver, ctx, "listen", network, address, null)
		let addrs: __goscript_ipsock.addrList = (__goscriptTuple33[0] as __goscript_ipsock.addrList)
		let err: $.GoError = __goscriptTuple33[1]
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", network, null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let sl = new sysListener(false, ($.pointerValue<ListenConfig>(lc)).clone(), network, address)
		let sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let c: __goscript_net.PacketConn | null = null! as __goscript_net.PacketConn | null
		let la = await __goscript_ipsock.addrList_first(addrs, __goscript_ipsock.isIPv4)
		{
			const __goscriptTypeSwitchValue: any = la
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic10())) {
				case 0:
					{
						let la: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = $.typeAssert<__goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UDPAddr")).value
						let __goscriptTuple34: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenUDP(ctx, la) : sysListener.prototype.listenUDP.call(sl, ctx, la))
						c = $.interfaceValue<__goscript_net.PacketConn | null>(__goscriptTuple34[0], "*net.UDPConn", /* @__PURE__ */ $.pointerType("net.UDPConn"))
						err = __goscriptTuple34[1]
					}
					break
				case 1:
					{
						let la: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null = $.typeAssert<__goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.IPAddr")).value
						let __goscriptTuple35: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenIP(ctx, la) : sysListener.prototype.listenIP.call(sl, ctx, la))
						c = $.interfaceValue<__goscript_net.PacketConn | null>(__goscriptTuple35[0], "*net.IPConn", /* @__PURE__ */ $.pointerType("net.IPConn"))
						err = __goscriptTuple35[1]
					}
					break
				case 2:
					{
						let la: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = $.typeAssert<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UnixAddr")).value
						let __goscriptTuple36: any = await (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenUnixgram(ctx, la) : sysListener.prototype.listenUnixgram.call(sl, ctx, la))
						c = $.interfaceValue<__goscript_net.PacketConn | null>(__goscriptTuple36[0], "*net.UnixConn", /* @__PURE__ */ $.pointerType("net.UnixConn"))
						err = __goscriptTuple36[1]
					}
					break
				default:
					{
						let la: any = __goscriptTypeSwitchValue
						return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", (sl$ as sysListener).network, null, la, $.interfaceValue<$.GoError>(new __goscript_net.AddrError(false, "unexpected address type", address), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
					}
					break
			}
		}
		if (err != null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "listen", (sl$ as sysListener).network, null, la, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		return [c, null]
	}

	public MultipathTCP(): boolean {
		const lc: ListenConfig | $.VarRef<ListenConfig> | null = this;
		return mptcpStatusListen__get($.transientFieldRef($.pointedPart<ListenConfig>(lc), "mptcpStatus"))
	}

	public SetMultipathTCP(use: boolean): void {
		const lc: ListenConfig | $.VarRef<ListenConfig> | null = this;
		mptcpStatusListen__set($.transientFieldRef($.pointedPart<ListenConfig>(lc), "mptcpStatus"), use)
	}

	static __typeInfo = $.registerStructType(
		"net.ListenConfig",
		() => new ListenConfig(),
		() => [{ name: "Listen", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Listener" }, { type: "error" }], pointerReceiver: true }, { name: "ListenPacket", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.PacketConn" }, { type: "error" }], pointerReceiver: true }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "SetMultipathTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		ListenConfig,
		() => [{ name: "Control", key: "Control", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string"), "syscall.RawConn"], results: ["error"] } as $.FunctionTypeInfo) }, { name: "KeepAlive", key: "KeepAlive", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "KeepAliveConfig", key: "KeepAliveConfig", type: "net.KeepAliveConfig" }, { name: "mptcpStatus", key: "mptcpStatus", type: /* @__PURE__ */ $.basicType("uint8", "net.mptcpStatusListen") }]
	)
}

export class sysListener {
	public declare ListenConfig: ListenConfig

	public declare network: string

	public declare address: string

	constructor(__goscriptValue?: boolean, ListenConfig$?: ListenConfig, network$?: string, address$?: string) {
		this.ListenConfig = ListenConfig$ ?? new ListenConfig(true)
		this.network = network$ ?? ""
		this.address = address$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): sysListener {
		return new sysListener(true, this.ListenConfig.clone(), this.network, this.address)
	}

	public __goscriptAssign(source: sysListener): this {
		this.ListenConfig.__goscriptAssign(source.ListenConfig)
		this.network = source.network
		this.address = source.address
		return this
	}

	public async listenIP(ctx: context.Context | null, laddr: __goscript_iprawsock.IPAddr | $.VarRef<__goscript_iprawsock.IPAddr> | null): globalThis.Promise<[__goscript_iprawsock.IPConn | $.VarRef<__goscript_iprawsock.IPConn> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		const sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let __goscriptTuple37: any = await parseNetwork(ctx, (sl$ as sysListener).network, true)
		let network: string = __goscriptTuple37[0]
		let proto: number = __goscriptTuple37[1]
		let err: $.GoError = __goscriptTuple37[2]
		if (err != null) {
			return [null, err]
		}
		switch (network) {
			case "ip":
			case "ip4":
			case "ip6":
			{
				break
			}
			default:
			{
				return [null, $.namedValueInterfaceValue<$.GoError>((sl$ as sysListener).network, "net.UnknownNetworkError", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())]
				break
			}
		}
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null
		if ((sl$ as sysListener).ListenConfig.Control != null) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sl$ as sysListener).ListenConfig.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple38: any = await __goscript_ipsock_posix.internetSocket(ctx, network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.IPAddr", /* @__PURE__ */ $.pointerType("net.IPAddr")), null, 3, proto, "listen", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple38[0]
		err = __goscriptTuple38[1]
		if (err != null) {
			return [null, err]
		}
		return [__goscript_iprawsock.newIPConn(fd), null]
	}

	public async listenMPTCP(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null): globalThis.Promise<[__goscript_tcpsock.TCPListener | $.VarRef<__goscript_tcpsock.TCPListener> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		return (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenTCP(ctx, laddr) : sysListener.prototype.listenTCP.call(sl, ctx, laddr))
	}

	public async listenMulticastUDP(ctx: context.Context | null, ifi: __goscript__interface.Interface | $.VarRef<__goscript__interface.Interface> | null, gaddr: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null): globalThis.Promise<[__goscript_udpsock.UDPConn | $.VarRef<__goscript_udpsock.UDPConn> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		const sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		const gaddr$: __goscript_udpsock.UDPAddr = gaddr == null ? $.pointerTarget<__goscript_udpsock.UDPAddr>(gaddr) : (gaddr as any).__isVarRef === true ? (gaddr as any).value : (gaddr as any).__goValue === undefined ? (gaddr as any) : $.pointerTarget<__goscript_udpsock.UDPAddr>(gaddr)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null
		if ((sl$ as sysListener).ListenConfig.Control != null) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sl$ as sysListener).ListenConfig.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple39: any = await __goscript_ipsock_posix.internetSocket(ctx, (sl$ as sysListener).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(gaddr, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")), null, 2, 0, "listen", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple39[0]
		let err: $.GoError = __goscriptTuple39[1]
		if (err != null) {
			return [null, err]
		}
		let c = __goscript_udpsock.newUDPConn(fd)
		{
			let ip4 = (__goscript_ip.IP_To4((gaddr$ as __goscript_udpsock.UDPAddr).IP) as __goscript_ip.IP)
			if (ip4 != null) {
				{
					let __goscriptShadow15 = __goscript_udpsock_posix.listenIPv4MulticastUDP(c, ifi, (ip4 as __goscript_ip.IP))
					if (__goscriptShadow15 != null) {
						await $.pointerValue<__goscript_udpsock.UDPConn>(c).conn.Close()
						return [null, __goscriptShadow15]
					}
				}
			} else {
				{
					let __goscriptShadow16 = __goscript_udpsock_posix.listenIPv6MulticastUDP(c, ifi, ((gaddr$ as __goscript_udpsock.UDPAddr).IP as __goscript_ip.IP))
					if (__goscriptShadow16 != null) {
						await $.pointerValue<__goscript_udpsock.UDPConn>(c).conn.Close()
						return [null, __goscriptShadow16]
					}
				}
			}
		}
		return [c, null]
	}

	public async listenTCP(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null): globalThis.Promise<[__goscript_tcpsock.TCPListener | $.VarRef<__goscript_tcpsock.TCPListener> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		return (sl !== null && (sl as any).__isVarRef !== true && (sl as any).__goValue === undefined ? ((sl as any) as sysListener).listenTCPProto(ctx, laddr, 0) : sysListener.prototype.listenTCPProto.call(sl, ctx, laddr, 0))
	}

	public async listenTCPProto(ctx: context.Context | null, laddr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null, proto: number): globalThis.Promise<[__goscript_tcpsock.TCPListener | $.VarRef<__goscript_tcpsock.TCPListener> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		const sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null
		if ((sl$ as sysListener).ListenConfig.Control != null) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sl$ as sysListener).ListenConfig.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple40: any = await __goscript_ipsock_posix.internetSocket(ctx, (sl$ as sysListener).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")), null, 1, proto, "listen", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple40[0]
		let err: $.GoError = __goscriptTuple40[1]
		if (err != null) {
			return [null, err]
		}
		return [new __goscript_tcpsock.TCPListener(false, fd, ((sl$ as sysListener).ListenConfig).clone()), null]
	}

	public async listenUDP(ctx: context.Context | null, laddr: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null): globalThis.Promise<[__goscript_udpsock.UDPConn | $.VarRef<__goscript_udpsock.UDPConn> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		const sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null
		if ((sl$ as sysListener).ListenConfig.Control != null) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sl$ as sysListener).ListenConfig.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple41: any = await __goscript_ipsock_posix.internetSocket(ctx, (sl$ as sysListener).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")), null, 2, 0, "listen", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple41[0]
		let err: $.GoError = __goscriptTuple41[1]
		if (err != null) {
			return [null, err]
		}
		return [__goscript_udpsock.newUDPConn(fd), null]
	}

	public async listenUnix(ctx: context.Context | null, laddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null): globalThis.Promise<[__goscript_unixsock.UnixListener | $.VarRef<__goscript_unixsock.UnixListener> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		const sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null
		if ((sl$ as sysListener).ListenConfig.Control != null) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sl$ as sysListener).ListenConfig.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple42: any = await __goscript_unixsock_posix.unixSocket(ctx, (sl$ as sysListener).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")), null, "listen", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple42[0]
		let err: $.GoError = __goscriptTuple42[1]
		if (err != null) {
			return [null, err]
		}
		return [(await (async () => { const __goscriptLiteralField1 = (__goscriptAwait = $.pointerValue<Exclude<__goscript_net.Addr, null>>($.pointerValue<__goscript_fd_fake.netFD>(fd).laddr).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_unixsock.UnixListener(false, fd, __goscriptLiteralField1, true) })()), null]
	}

	public async listenUnixgram(ctx: context.Context | null, laddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null): globalThis.Promise<[__goscript_unixsock.UnixConn | $.VarRef<__goscript_unixsock.UnixConn> | null, $.GoError]> {
		const sl: sysListener | $.VarRef<sysListener> | null = this;
		const sl$: sysListener = sl == null ? $.pointerTarget<sysListener>(sl) : (sl as any).__isVarRef === true ? (sl as any).value : (sl as any).__goValue === undefined ? (sl as any) : $.pointerTarget<sysListener>(sl)
		let ctrlCtxFn: ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null = null! as ((ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null
		if ((sl$ as sysListener).ListenConfig.Control != null) {
			ctrlCtxFn = $.functionValue(async (ctx: context.Context | null, network: string, address: string, c: syscall.RawConn | null): globalThis.Promise<$.GoError> => {
				return (sl$ as sysListener).ListenConfig.Control!(network, address, c)
			}, __goscriptStatic5())
		}
		let __goscriptTuple43: any = await __goscript_unixsock_posix.unixSocket(ctx, (sl$ as sysListener).network, $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(laddr, "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")), null, "listen", ctrlCtxFn)
		let fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = __goscriptTuple43[0]
		let err: $.GoError = __goscriptTuple43[1]
		if (err != null) {
			return [null, err]
		}
		return [__goscript_unixsock.newUnixConn(fd), null]
	}

	public async Listen(ctx: any, network: any, address: any): globalThis.Promise<any> {
		return await $.pointerValue<ListenConfig>(this.ListenConfig).Listen(ctx, network, address)
	}

	public async ListenPacket(ctx: any, network: any, address: any): globalThis.Promise<any> {
		return await $.pointerValue<ListenConfig>(this.ListenConfig).ListenPacket(ctx, network, address)
	}

	public MultipathTCP(): any {
		return $.pointerValue<ListenConfig>(this.ListenConfig).MultipathTCP()
	}

	public SetMultipathTCP(use: any): any {
		return $.pointerValue<ListenConfig>(this.ListenConfig).SetMultipathTCP(use)
	}

	static __typeInfo = $.registerStructType(
		"net.sysListener",
		() => new sysListener(),
		() => [{ name: "listenIP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.IPConn") }, { type: "error" }], pointerReceiver: true }, { name: "listenMPTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPListener") }, { type: "error" }], pointerReceiver: true }, { name: "listenMulticastUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UDPConn") }, { type: "error" }], pointerReceiver: true }, { name: "listenTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPListener") }, { type: "error" }], pointerReceiver: true }, { name: "listenTCPProto", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.TCPListener") }, { type: "error" }], pointerReceiver: true }, { name: "listenUDP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UDPConn") }, { type: "error" }], pointerReceiver: true }, { name: "listenUnix", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixListener") }, { type: "error" }], pointerReceiver: true }, { name: "listenUnixgram", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.UnixConn") }, { type: "error" }], pointerReceiver: true }, { name: "Listen", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.Listener" }, { type: "error" }], pointerReceiver: true }, { name: "ListenPacket", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "net.PacketConn" }, { type: "error" }], pointerReceiver: true }, { name: "MultipathTCP", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "SetMultipathTCP", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		sysListener,
		() => [{ name: "ListenConfig", key: "ListenConfig", type: "net.ListenConfig", anonymous: true }, { name: "network", key: "network", type: /* @__PURE__ */ $.basicType("string") }, { name: "address", key: "address", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export const defaultTCPKeepAliveIdle: time.Duration = 15000000000n

export const defaultTCPKeepAliveInterval: time.Duration = 15000000000n

export const defaultTCPKeepAliveCount: number = 9

export const defaultMPTCPEnabledListen: boolean = true

export const defaultMPTCPEnabledDial: boolean = false

export const mptcpUseDefaultDial: mptcpStatusDial = 0

export const mptcpEnabledDial: mptcpStatusDial = 1

export const mptcpDisabledDial: mptcpStatusDial = 2

export const mptcpUseDefaultListen: mptcpStatusListen = 0

export const mptcpEnabledListen: mptcpStatusListen = 1

export const mptcpDisabledListen: mptcpStatusListen = 2

export let multipathtcp: godebug.Setting | $.VarRef<godebug.Setting> | null = godebug.New("multipathtcp")

export function __goscript_set_multipathtcp(__goscriptValue: godebug.Setting | $.VarRef<godebug.Setting> | null): void {
	multipathtcp = __goscriptValue
}

export function mptcpStatusDial__get(m: $.VarRef<mptcpStatusDial> | null): boolean {
	switch ($.pointerValue<mptcpStatusDial>(m)) {
		case 1:
		{
			return true
			break
		}
		case 2:
		{
			return false
			break
		}
	}

	// If MPTCP is forced via GODEBUG=multipathtcp=1
	if (($.stringEqual((multipathtcp !== null && (multipathtcp as any).__isVarRef !== true && (multipathtcp as any).__goValue === undefined ? ((multipathtcp as any) as godebug.Setting).Value() : godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(multipathtcp))), "1")) || ($.stringEqual((multipathtcp !== null && (multipathtcp as any).__isVarRef !== true && (multipathtcp as any).__goValue === undefined ? ((multipathtcp as any) as godebug.Setting).Value() : godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(multipathtcp))), "3"))) {
		void (multipathtcp !== null && (multipathtcp as any).__isVarRef !== true && (multipathtcp as any).__goValue === undefined ? ((multipathtcp as any) as godebug.Setting).IncNonDefault() : godebug.Setting.prototype.IncNonDefault.call($.pointerValue<godebug.Setting>(multipathtcp)))

		return true
	}

	return false
}

export function mptcpStatusDial__set(m: $.VarRef<mptcpStatusDial> | null, use: boolean): void {
	if (use) {
		m!.value = 1
	} else {
		m!.value = 2
	}
}

export function mptcpStatusListen__get(m: $.VarRef<mptcpStatusListen> | null): boolean {
	switch ($.pointerValue<mptcpStatusListen>(m)) {
		case 1:
		{
			return true
			break
		}
		case 2:
		{
			return false
			break
		}
	}

	// If MPTCP is disabled via GODEBUG=multipathtcp=0 or only
	// enabled on dialers, but not on listeners.
	if (($.stringEqual((multipathtcp !== null && (multipathtcp as any).__isVarRef !== true && (multipathtcp as any).__goValue === undefined ? ((multipathtcp as any) as godebug.Setting).Value() : godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(multipathtcp))), "0")) || ($.stringEqual((multipathtcp !== null && (multipathtcp as any).__isVarRef !== true && (multipathtcp as any).__goValue === undefined ? ((multipathtcp as any) as godebug.Setting).Value() : godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(multipathtcp))), "3"))) {
		void (multipathtcp !== null && (multipathtcp as any).__isVarRef !== true && (multipathtcp as any).__goValue === undefined ? ((multipathtcp as any) as godebug.Setting).IncNonDefault() : godebug.Setting.prototype.IncNonDefault.call($.pointerValue<godebug.Setting>(multipathtcp)))

		return false
	}

	return true
}

export function mptcpStatusListen__set(m: $.VarRef<mptcpStatusListen> | null, use: boolean): void {
	if (use) {
		m!.value = 1
	} else {
		m!.value = 2
	}
}

export function minNonzeroTime(a: time.Time, b: time.Time, __goscriptBorrow?: boolean): time.Time {
	if ($.markAsStructValue($.cloneStructValue(a)).IsZero()) {
		return (__goscriptBorrow === true ? b : $.markAsStructValue($.cloneStructValue(b)))
	}
	if ($.markAsStructValue($.cloneStructValue(b)).IsZero() || $.markAsStructValue($.cloneStructValue(a)).Before($.markAsStructValue($.cloneStructValue(b)))) {
		return $.markAsStructValue($.cloneStructValue(a))
	}
	return (__goscriptBorrow === true ? b : $.markAsStructValue($.cloneStructValue(b)))
}

export function partialDeadline(now: time.Time, deadline: time.Time, addrsRemaining: number, __goscriptBorrow?: boolean): [time.Time, $.GoError] {
	if ($.markAsStructValue($.cloneStructValue(deadline)).IsZero()) {
		return [(__goscriptBorrow === true ? deadline : $.markAsStructValue($.cloneStructValue(deadline))), null]
	}
	let timeRemaining = $.markAsStructValue($.cloneStructValue(deadline)).Sub($.markAsStructValue($.cloneStructValue(now)))
	if (timeRemaining <= 0n) {
		return [$.markAsStructValue(new time.Time()), __goscript_net.errTimeout]
	}
	// Tentatively allocate equal time to each remaining address.
	let __goscriptShadow2 = $.int64Div(timeRemaining, $.int64(addrsRemaining))
	// If the time per address is too short, steal from the end of the list.
	const saneMinimum: time.Duration = 2000000000n
	if (__goscriptShadow2 < 2000000000n) {
		if (timeRemaining < 2000000000n) {
			__goscriptShadow2 = timeRemaining
		} else {
			__goscriptShadow2 = 2000000000n
		}
	}
	return [$.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(now)).Add(__goscriptShadow2))), null]
}

export async function parseNetwork(ctx: context.Context | null, network: string, needsProto: boolean): globalThis.Promise<[string, number, $.GoError]> {
	let afnet = ""
	let proto = 0
	let err: $.GoError = null! as $.GoError
	let i = bytealg.LastIndexByteString(network, 58)
	if (i < 0) {
		switch (network) {
			case "tcp":
			case "tcp4":
			case "tcp6":
			{
				break
			}
			case "udp":
			case "udp4":
			case "udp6":
			{
				break
			}
			case "ip":
			case "ip4":
			case "ip6":
			{
				if (needsProto) {
					return ["", 0, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())]
				}
				break
			}
			case "unix":
			case "unixgram":
			case "unixpacket":
			{
				break
			}
			default:
			{
				return ["", 0, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())]
				break
			}
		}
		return [network, 0, null]
	}
	afnet = $.sliceStringOrBytes(network, undefined, i)
	switch (afnet) {
		case "ip":
		case "ip4":
		case "ip6":
		{
			let protostr = $.sliceStringOrBytes(network, i + 1, undefined)
			let [__goscriptShadow3, __goscriptShadow4, ok] = __goscript_parse.dtoi(protostr)
			if (!ok || (__goscriptShadow4 != $.stringLen(protostr))) {
				let __goscriptTuple10: any = await __goscript_lookup_unix.lookupProtocol(ctx, protostr)
				__goscriptShadow3 = __goscriptTuple10[0]
				err = __goscriptTuple10[1]
				if (err != null) {
					return ["", 0, err]
				}
			}
			return [afnet, __goscriptShadow3, null]
			break
		}
	}
	return ["", 0, $.namedValueInterfaceValue<$.GoError>(network, "net.UnknownNetworkError", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())]
}

export async function Dial(network: string, address: string): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
	let d: $.VarRef<Dialer> = $.varRef(new Dialer(true))
	return d.value.Dial(network, address)
}

export async function DialTimeout(network: string, address: string, timeout: time.Duration): globalThis.Promise<[__goscript_net.Conn | null, $.GoError]> {
	let d = $.varRef(new Dialer(true, timeout))
	return d.value.Dial(network, address)
}

export async function Listen(network: string, address: string): globalThis.Promise<[__goscript_net.Listener | null, $.GoError]> {
	let lc: $.VarRef<ListenConfig> = $.varRef(new ListenConfig(true))
	return lc.value.Listen(context.Background(), network, address)
}

export async function ListenPacket(network: string, address: string): globalThis.Promise<[__goscript_net.PacketConn | null, $.GoError]> {
	let lc: $.VarRef<ListenConfig> = $.varRef(new ListenConfig(true))
	return lc.value.ListenPacket(context.Background(), network, address)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 144, align: 8, kind: "struct", create: () => new Dialer(), fields: [{ key: "Timeout", offset: 0, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "Deadline", offset: 8, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "LocalAddr", offset: 32, layout: { size: 16, align: 8, kind: "reference", reference: "interface" } }, { key: "DualStack", offset: 48, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "FallbackDelay", offset: 56, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "KeepAlive", offset: 64, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "KeepAliveConfig", offset: 72, layout: { size: 32, align: 8, kind: "struct", create: () => new __goscript_tcpsock.KeepAliveConfig(), fields: [{ key: "Enable", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "Idle", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "Interval", offset: 16, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "Count", offset: 24, layout: { size: 8, align: 8, kind: "scalar", scalar: "int" } }] } }, { key: "Resolver", offset: 104, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "Cancel", offset: 112, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "Control", offset: 120, layout: { size: 8, align: 8, kind: "reference", reference: "func" } }, { key: "ControlContext", offset: 128, layout: { size: 8, align: 8, kind: "reference", reference: "func" } }, { key: "mptcpStatus", offset: 136, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({Error: (receiver: any) => (__goscript_net.UnknownNetworkError_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Temporary: (receiver: any) => (__goscript_net.UnknownNetworkError_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (__goscript_net.UnknownNetworkError_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.basicType("string", "net.UnknownNetworkError"))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: ["context.Context", /* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string"), "syscall.RawConn"], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptType6: any

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (({ kind: $.TypeKind.Function, params: ["context.Context", /* @__PURE__ */ $.basicType("bool")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("net.TCPAddr"), /* @__PURE__ */ $.pointerType("net.UDPAddr"), /* @__PURE__ */ $.pointerType("net.IPAddr"), /* @__PURE__ */ $.pointerType("net.UnixAddr")]))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("net.TCPAddr"), /* @__PURE__ */ $.pointerType("net.UnixAddr")]))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("net.UDPAddr"), /* @__PURE__ */ $.pointerType("net.IPAddr"), /* @__PURE__ */ $.pointerType("net.UnixAddr")]))
}

var __goscriptAwait: any
