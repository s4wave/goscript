// Generated file based on net_fake.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as sync from "@goscript/sync/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as time from "@goscript/time/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import type * as fs from "@goscript/io/fs/index.js"
import type * as netip from "@goscript/net/netip/index.js"
import * as __goscript_fd_fake from "./fd_fake.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import * as __goscript_ip from "./ip.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import * as __goscript_tcpsock from "./tcpsock.gs.ts"
import type * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import * as __goscript_udpsock from "./udpsock.gs.ts"
import type * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import * as __goscript_unixsock from "./unixsock.gs.ts"
import type * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/slices/index.js"
import "@goscript/internal/bytealg/index.js"
import "@goscript/internal/godebug/index.js"
import "@goscript/internal/stringslite/index.js"
import "@goscript/runtime/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/internal/nettrace/index.js"
import "@goscript/cmp/index.js"
import "@goscript/internal/strconv/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import "@goscript/context/index.js"
import "@goscript/io/index.js"
import "@goscript/internal/poll/index.js"

export class fakeSockAddr {
	public declare family: number

	public declare address: string

	constructor(__goscriptValue?: boolean, family$?: number, address$?: string) {
		this.family = family$ ?? 0
		this.address = address$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): fakeSockAddr {
		return new fakeSockAddr(true, this.family, this.address)
	}

	public __goscriptAssign(source: fakeSockAddr): this {
		this.family = source.family
		this.address = source.address
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.fakeSockAddr",
		() => new fakeSockAddr(),
		[],
		fakeSockAddr,
		() => [{ name: "family", key: "family", type: /* @__PURE__ */ $.basicType("int") }, { name: "address", key: "address", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class fakeNetFD {
	public declare fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null

	public declare assignedPort: number

	public declare queue: packetQueue | $.VarRef<packetQueue> | null

	public declare peer: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null

	public declare readDeadline: atomic.Pointer<deadlineTimer>

	public declare writeDeadline: atomic.Pointer<deadlineTimer>

	public declare fakeAddr: fakeSockAddr

	// The incoming channels hold incoming connections that have not yet been accepted.
	// All of these channels are 1-buffered.
	public declare incoming: $.Channel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>> | null

	public declare incomingFull: $.Channel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>> | null

	public declare incomingEmpty: $.Channel<boolean> | null

	constructor(__goscriptValue?: boolean, fd$?: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, assignedPort$?: number, queue$?: packetQueue | $.VarRef<packetQueue> | null, peer$?: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, readDeadline$?: atomic.Pointer<deadlineTimer>, writeDeadline$?: atomic.Pointer<deadlineTimer>, fakeAddr$?: fakeSockAddr, incoming$?: $.Channel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>> | null, incomingFull$?: $.Channel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>> | null, incomingEmpty$?: $.Channel<boolean> | null) {
		this.fd = fd$ ?? (null! as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
		this.assignedPort = assignedPort$ ?? 0
		this.queue = queue$ ?? (null! as packetQueue | $.VarRef<packetQueue> | null)
		this.peer = peer$ ?? (null! as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
		this.readDeadline = readDeadline$ ?? $.markAsStructValue(new atomic.Pointer<deadlineTimer>())
		this.writeDeadline = writeDeadline$ ?? $.markAsStructValue(new atomic.Pointer<deadlineTimer>())
		this.fakeAddr = fakeAddr$ ?? new fakeSockAddr(true)
		this.incoming = incoming$ ?? (null! as $.Channel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>> | null)
		this.incomingFull = incomingFull$ ?? (null! as $.Channel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>> | null)
		this.incomingEmpty = incomingEmpty$ ?? (null! as $.Channel<boolean> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): fakeNetFD {
		return new fakeNetFD(true, this.fd, this.assignedPort, this.queue, this.peer, $.markAsStructValue($.cloneStructValue(this.readDeadline)), $.markAsStructValue($.cloneStructValue(this.writeDeadline)), this.fakeAddr.clone(), this.incoming, this.incomingFull, this.incomingEmpty)
	}

	public __goscriptAssign(source: fakeNetFD): this {
		this.fd = source.fd
		this.assignedPort = source.assignedPort
		this.queue = source.queue
		this.peer = source.peer
		$.assignStruct(this.readDeadline, source.readDeadline)
		$.assignStruct(this.writeDeadline, source.writeDeadline)
		this.fakeAddr.__goscriptAssign(source.fakeAddr)
		this.incoming = source.incoming
		this.incomingFull = source.incomingFull
		this.incomingEmpty = source.incomingEmpty
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		if (!$.structEqual((ffd$ as fakeNetFD).fakeAddr, (new fakeSockAddr(true)))) {
			sockets.value.CompareAndDelete($.structInterfaceValue(((ffd$ as fakeNetFD).fakeAddr).clone(), "net.fakeSockAddr", "net.fakeSockAddr"), $.interfaceValue((ffd$ as fakeNetFD).fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		}

		if ((ffd$ as fakeNetFD).queue != null) {
			{
				let closeErr = await packetQueue.prototype.closeRead.call((ffd$ as fakeNetFD).queue)
				if (err == null) {
					err = closeErr
				}
			}
		}
		if ((ffd$ as fakeNetFD).peer != null) {
			{
				let closeErr = await packetQueue.prototype.closeWrite.call($.pointerValue<fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).peer).fakeNetFD).queue)
				if (err == null) {
					err = closeErr
				}
			}
		}
		await deadlineTimer.prototype.Reset.call((ffd$ as fakeNetFD).readDeadline.Load(), $.markAsStructValue($.cloneStructValue(__goscript_net.noDeadline)))
		await deadlineTimer.prototype.Reset.call((ffd$ as fakeNetFD).writeDeadline.Load(), $.markAsStructValue($.cloneStructValue(__goscript_net.noDeadline)))

		if ((ffd$ as fakeNetFD).incoming != null) {
			let incoming: $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null> = null! as $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>
			let ok = false
			const __goscriptSelect0 = await $.selectStatement([[(ffd$ as fakeNetFD).incomingEmpty], [(ffd$ as fakeNetFD).incoming], [(ffd$ as fakeNetFD).incomingFull]])
			switch (__goscriptSelect0.id) {
				case 0:
				{
					ok = __goscriptSelect0.ok
					break
				}
				case 1:
				{
					incoming = __goscriptSelect0.value
					ok = __goscriptSelect0.ok
					break
				}
				default:
				{
					incoming = __goscriptSelect0.value
					ok = __goscriptSelect0.ok
					break
				}
			}
			if (ok) {
				// Sends on ffd.incoming require a receive first.
				// Since we successfully received, no other goroutine may
				// send on it at this point, and we may safely close it.
				$.closeChannel((ffd$ as fakeNetFD).incoming)

				for (let __goscriptRangeTarget0 = incoming, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
					let c = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null)
					await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as __goscript_fd_fake.netFD).Close() : __goscript_fd_fake.netFD.prototype.Close.call(c))
				}
			}
		}

		if ((ffd$ as fakeNetFD).assignedPort != 0) {
			fakePorts.value.CompareAndDelete($.basicInterfaceValue((ffd$ as fakeNetFD).assignedPort, "int"), $.interfaceValue((ffd$ as fakeNetFD).fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		}

		return err
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let __goscriptTuple3: any = await packetQueue.prototype.recvfrom.call((ffd$ as fakeNetFD).queue, (ffd$ as fakeNetFD).readDeadline.Load(), p, false, (null as ((_p0: __goscript_sockaddr_posix.sockaddr | null) => $.GoError | globalThis.Promise<$.GoError>) | null))
		n = __goscriptTuple3[0]
		err = __goscriptTuple3[2]
		return [n, err]
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let err1 = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).SetReadDeadline(t) : fakeNetFD.prototype.SetReadDeadline.call(ffd, t))
		let err2 = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).SetWriteDeadline(t) : fakeNetFD.prototype.SetWriteDeadline.call(ffd, t))
		if (err1 != null) {
			return err1
		}
		return err2
	}

	public async SetReadDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let dt = ((ffd$ as fakeNetFD).readDeadline.Load() as deadlineTimer | $.VarRef<deadlineTimer> | null)
		if (!await (dt !== null && (dt as any).__isVarRef !== true && (dt as any).__goValue === undefined ? ((dt as any) as deadlineTimer).Reset($.markAsStructValue($.cloneStructValue(t))) : deadlineTimer.prototype.Reset.call(dt, $.markAsStructValue($.cloneStructValue(t))))) {
			void (ffd$ as fakeNetFD).readDeadline.Store(await newDeadlineTimer($.markAsStructValue($.cloneStructValue(t))))
		}
		return null
	}

	public async SetWriteDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let dt = ((ffd$ as fakeNetFD).writeDeadline.Load() as deadlineTimer | $.VarRef<deadlineTimer> | null)
		if (!await (dt !== null && (dt as any).__isVarRef !== true && (dt as any).__goValue === undefined ? ((dt as any) as deadlineTimer).Reset($.markAsStructValue($.cloneStructValue(t))) : deadlineTimer.prototype.Reset.call(dt, $.markAsStructValue($.cloneStructValue(t))))) {
			void (ffd$ as fakeNetFD).writeDeadline.Store(await newDeadlineTimer($.markAsStructValue($.cloneStructValue(t))))
		}
		return null
	}

	public async Write(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let nn = 0
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let peer: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null = (ffd$ as fakeNetFD).peer
		if (peer == null) {
			if ($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).raddr == null) {
				return [0, os.NewSyscallError("write", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTCONN, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
			}
			let [peeri, ] = sockets.value.Load($.structInterfaceValue(await fakeAddr($.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).raddr, "net.sockaddr")), "net.fakeSockAddr", "net.fakeSockAddr"))
			if (peeri == null) {
				return [0, os.NewSyscallError("write", $.namedValueInterfaceValue<$.GoError>(syscall.ECONNRESET, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
			}
			peer = ((peeri as any)?.__goType === "*net.netFD" && (peeri as any).__goValue === undefined && (peeri as any).__isTypedNil !== true ? ((peeri as any) as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null) : $.mustTypeAssert<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>(peeri, /* @__PURE__ */ $.pointerType("net.netFD")))
			if ($.pointerValue<fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>(peer).fakeNetFD).queue == null) {
				return [0, os.NewSyscallError("write", $.namedValueInterfaceValue<$.GoError>(syscall.ECONNRESET, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
			}
		}

		if ($.pointerValue<__goscript_fd_fake.netFD>(peer).fakeNetFD == null) {
			return [0, os.NewSyscallError("write", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		return packetQueue.prototype.write.call($.pointerValue<fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>(peer).fakeNetFD).queue, (ffd$ as fakeNetFD).writeDeadline.Load(), p, $.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).laddr, "net.sockaddr"))
	}

	public async accept(laddr: __goscript_net.Addr | null): globalThis.Promise<[__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		if ((ffd$ as fakeNetFD).incoming == null) {
			return [null, os.NewSyscallError("accept", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}

		let incoming: $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null> = null! as $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>
		let ok = false
		let expired = $.pointerValue<deadlineTimer>((ffd$ as fakeNetFD).readDeadline.Load()).expired
		const __goscriptSelect1 = await $.selectStatement([[expired], [(ffd$ as fakeNetFD).incoming], [(ffd$ as fakeNetFD).incomingFull]])
		switch (__goscriptSelect1.id) {
			case 0:
			{
				return [null, os.ErrDeadlineExceeded]
				break
			}
			case 1:
			{
				incoming = __goscriptSelect1.value
				ok = __goscriptSelect1.ok
				if (!ok) {
					return [null, __goscript_net.ErrClosed]
				}
				const __goscriptSelect2 = await $.selectStatement([[expired]], true)
				switch (__goscriptSelect2.id) {
					case 0:
					{
						await $.chanSend((ffd$ as fakeNetFD).incoming, incoming)
						return [null, os.ErrDeadlineExceeded]
						break
					}
					default:
					{
						break
					}
				}
				break
			}
			default:
			{
				incoming = __goscriptSelect1.value
				ok = __goscriptSelect1.ok
				const __goscriptSelect3 = await $.selectStatement([[expired]], true)
				switch (__goscriptSelect3.id) {
					case 0:
					{
						await $.chanSend((ffd$ as fakeNetFD).incomingFull, incoming)
						return [null, os.ErrDeadlineExceeded]
						break
					}
					default:
					{
						break
					}
				}
				break
			}
		}

		let peer = $.plainSliceIndex(incoming!, 0)
		incoming = $.goSlice(incoming, 1, undefined)
		if ($.sliceLen(incoming) == 0) {
			await $.chanSend((ffd$ as fakeNetFD).incomingEmpty, true)
		} else {
			await $.chanSend((ffd$ as fakeNetFD).incoming, incoming)
		}
		return [peer, null]
	}

	public async assignFakeAddr(addr: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let validate = $.functionValue(async (sa: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<$.GoError> => {
			{
				let err = await validateResolvedAddr($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net, $.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).family, sa)
				if (err != null) {
					return err
				}
			}
			$.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).laddr = (sa as __goscript_net.Addr | null)
			return null
		}, __goscriptStatic7())

		let assignIP = $.functionValue(async (addr: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<$.GoError> => {
			let ip: __goscript_ip.IP = null! as __goscript_ip.IP
			let port = 0
			let zone = ""
			{
				const __goscriptTypeSwitchValue: any = addr
				switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic5())) {
					case 0:
						{
							let addr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = $.typeAssert<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.TCPAddr")).value
							if (addr != null) {
								ip = ($.pointerValue<__goscript_tcpsock.TCPAddr>(addr).IP as __goscript_ip.IP)
								port = $.pointerValue<__goscript_tcpsock.TCPAddr>(addr).Port
								zone = $.pointerValue<__goscript_tcpsock.TCPAddr>(addr).Zone
							}
						}
						break
					case 1:
						{
							let addr: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = $.typeAssert<__goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UDPAddr")).value
							if (addr != null) {
								ip = ($.pointerValue<__goscript_udpsock.UDPAddr>(addr).IP as __goscript_ip.IP)
								port = $.pointerValue<__goscript_udpsock.UDPAddr>(addr).Port
								zone = $.pointerValue<__goscript_udpsock.UDPAddr>(addr).Zone
							}
						}
						break
					default:
						{
							let addr: any = __goscriptTypeSwitchValue
							return validate(addr)
						}
						break
				}
			}

			if (ip == null) {
				ip = (__goscript_ip.IPv4(127, 0, 0, 1) as __goscript_ip.IP)
			}
			switch ($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).family) {
				case syscall.AF_INET:
				{
					{
						let ip4: __goscript_ip.IP = (__goscript_ip.IP_To4(ip) as __goscript_ip.IP)
						if (ip4 != null) {
							ip = (ip4 as __goscript_ip.IP)
						}
					}
					break
				}
				case syscall.AF_INET6:
				{
					{
						let ip16: __goscript_ip.IP = (__goscript_ip.IP_To16(ip) as __goscript_ip.IP)
						if (ip16 != null) {
							ip = (ip16 as __goscript_ip.IP)
						}
					}
					break
				}
			}
			if (ip == null) {
				return $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
			}

			if (port == 0) {
				let prevPort = 0
				let portWrapped = false
				let nextPort = $.functionValue((): [number, boolean] => {
					while (true) {
						let __goscriptShadow6 = nextPortCounter.value.Add(1)
						if ((__goscriptShadow6 <= 0) || (__goscriptShadow6 >= 65536)) {
							// nextPortCounter ran off the end of the port space.
							// Bump it back into range.
							while (true) {
								if (nextPortCounter.value.CompareAndSwap(__goscriptShadow6, 0)) {
									break
								}
								{
									__goscriptShadow6 = nextPortCounter.value.Load()
									if ((__goscriptShadow6 >= 0) && (__goscriptShadow6 < 65536)) {
										break
									}
								}
							}
							if (portWrapped) {
								// This is the second wraparound, so we've scanned the whole port space
								// at least once already and it's time to give up.
								return [0, false]
							}
							portWrapped = true
							prevPort = 0
							continue
						}

						if (__goscriptShadow6 <= prevPort) {
							// nextPortCounter has wrapped around since the last time we read it.
							if (portWrapped) {
								// This is the second wraparound, so we've scanned the whole port space
								// at least once already and it's time to give up.
								return [0, false]
							} else {
								portWrapped = true
							}
						}

						prevPort = __goscriptShadow6
						return [__goscriptShadow6, true]
					}
				}, __goscriptStatic8())

				while (true) {
					let ok = false
					let __goscriptTuple4: any = nextPort()
					port = __goscriptTuple4[0]
					ok = __goscriptTuple4[1]
					if (!ok) {
						;(ffd$ as fakeNetFD).assignedPort = 0
						return $.namedValueInterfaceValue<$.GoError>(syscall.EADDRINUSE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
					}

					;(ffd$ as fakeNetFD).assignedPort = port
					{
						let [, dup] = fakePorts.value.LoadOrStore($.basicInterfaceValue((ffd$ as fakeNetFD).assignedPort, "int"), $.interfaceValue((ffd$ as fakeNetFD).fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
						if (!dup) {
							break
						}
					}
				}
			}

			{
				const __goscriptTypeSwitchValue: any = addr
				switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic5())) {
					case 0:
						{
							return validate($.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_tcpsock.TCPAddr(false, (ip as __goscript_ip.IP), port, zone), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")))
						}
						break
					case 1:
						{
							return validate($.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_udpsock.UDPAddr(false, (ip as __goscript_ip.IP), port, zone), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")))
						}
						break
					default:
						{
							$.panic("unreachable")
						}
						break
				}
			}
		}, __goscriptStatic7())

		switch ($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net) {
			case "tcp":
			case "tcp4":
			case "tcp6":
			{
				if (addr == null) {
					return assignIP($.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_tcpsock.TCPAddr(), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr")))
				}
				return assignIP(addr)
				break
			}
			case "udp":
			case "udp4":
			case "udp6":
			{
				if (addr == null) {
					return assignIP($.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_udpsock.UDPAddr(), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr")))
				}
				return assignIP(addr)
				break
			}
			case "unix":
			case "unixgram":
			case "unixpacket":
			{
				let __goscriptTuple5: any = $.typeAssertTuple<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>(addr, /* @__PURE__ */ $.pointerType("net.UnixAddr"))
				let uaddr: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = __goscriptTuple5[0]
				let ok: boolean = __goscriptTuple5[1]
				if (!ok && (addr != null)) {
					return $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField12 = (__goscriptAwait = (addr !== null && (addr as any).__isVarRef !== true && ((addr as any).__goValue === undefined || (addr as any).__goType?.charCodeAt(0) !== 42) ? (addr as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(addr)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_net.AddrError(false, "non-Unix address for " + $.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net + " network", __goscriptLiteralField12) })()), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
				}
				if (uaddr == null) {
					return validate($.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_unixsock.UnixAddr(false, undefined, $.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net), "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")))
				}
				return validate($.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_unixsock.UnixAddr(false, $.pointerValue<__goscript_unixsock.UnixAddr>(uaddr).Name, $.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net), "*net.UnixAddr", /* @__PURE__ */ $.pointerType("net.UnixAddr")))
				break
			}
			default:
			{
				return $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField13 = syscall.Errno_Error(syscall.EAFNOSUPPORT); const __goscriptLiteralField14 = (__goscriptAwait = (addr !== null && (addr as any).__isVarRef !== true && ((addr as any).__goValue === undefined || (addr as any).__goType?.charCodeAt(0) !== 42) ? (addr as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(addr)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_net.AddrError(false, __goscriptLiteralField13, __goscriptLiteralField14) })()), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
				break
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async closeRead(): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		return packetQueue.prototype.closeRead.call($.pointerValue<fakeNetFD>(ffd).queue)
	}

	public async closeWrite(): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		if ((ffd$ as fakeNetFD).peer == null) {
			return os.NewSyscallError("closeWrite", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTCONN, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
		}
		return packetQueue.prototype.closeWrite.call($.pointerValue<fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).peer).fakeNetFD).queue)
	}

	public dup(): [os.File | $.VarRef<os.File> | null, $.GoError] {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let f: os.File | $.VarRef<os.File> | null = null! as os.File | $.VarRef<os.File> | null
		let err: $.GoError = null! as $.GoError
		return [null, os.NewSyscallError("dup", $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
	}

	public async readFrom(p: $.Slice<number>): globalThis.Promise<[number, syscall.Sockaddr | null, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		if ((ffd$ as fakeNetFD).queue == null) {
			return [0, null, os.NewSyscallError("readFrom", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}

		let __goscriptTuple6: any = await packetQueue.prototype.recvfrom.call((ffd$ as fakeNetFD).queue, (ffd$ as fakeNetFD).readDeadline.Load(), p, true, (null as ((_p0: __goscript_sockaddr_posix.sockaddr | null) => $.GoError | globalThis.Promise<$.GoError>) | null))
		n = __goscriptTuple6[0]
		let _from: __goscript_sockaddr_posix.sockaddr | null = __goscriptTuple6[1]
		err = __goscriptTuple6[2]

		if (_from != null) {
			// Convert the net.sockaddr to a syscall.Sockaddr type.
			let saErr: $.GoError = null! as $.GoError
			let __goscriptTuple7: any = ((__goscriptAwait = (_from !== null && (_from as any).__isVarRef !== true && ((_from as any).__goValue === undefined || (_from as any).__goType?.charCodeAt(0) !== 42) ? (_from as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(_from)).sockaddr($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).family), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [syscall.Sockaddr | null, $.GoError])
			sa = __goscriptTuple7[0]
			saErr = __goscriptTuple7[1]
			if (err == null) {
				err = saErr
			}
		}

		return [n, sa, err]
	}

	public async readFromInet4(p: $.Slice<number>, sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let __goscriptTuple8: any = await packetQueue.prototype.recvfrom.call((ffd$ as fakeNetFD).queue, (ffd$ as fakeNetFD).readDeadline.Load(), p, true, $.functionValue((_from: __goscript_sockaddr_posix.sockaddr | null): $.GoError => {
			let [fromSA, __goscriptShadow7] = (_from !== null && (_from as any).__isVarRef !== true && ((_from as any).__goValue === undefined || (_from as any).__goType?.charCodeAt(0) !== 42) ? (_from as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(_from)).sockaddr(2)
			if (__goscriptShadow7 != null) {
				return __goscriptShadow7
			}
			if (fromSA == null) {
				return os.NewSyscallError("readFromInet4", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
			}
			$.assignStruct($.pointerValue<syscall.SockaddrInet4>(sa), $.pointerValue<syscall.SockaddrInet4>((((fromSA as any)?.__goType === "*syscall.SockaddrInet4" && (fromSA as any).__goValue === undefined && (fromSA as any).__isTypedNil !== true ? ((fromSA as any) as syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null) : $.mustTypeAssert<syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null>(fromSA, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4"))))))
			return null
		}, __goscriptStatic7()))
		n = __goscriptTuple8[0]
		err = __goscriptTuple8[2]
		return [n, err]
	}

	public async readFromInet6(p: $.Slice<number>, sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let __goscriptTuple9: any = await packetQueue.prototype.recvfrom.call((ffd$ as fakeNetFD).queue, (ffd$ as fakeNetFD).readDeadline.Load(), p, true, $.functionValue((_from: __goscript_sockaddr_posix.sockaddr | null): $.GoError => {
			let [fromSA, __goscriptShadow8] = (_from !== null && (_from as any).__isVarRef !== true && ((_from as any).__goValue === undefined || (_from as any).__goType?.charCodeAt(0) !== 42) ? (_from as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(_from)).sockaddr(3)
			if (__goscriptShadow8 != null) {
				return __goscriptShadow8
			}
			if (fromSA == null) {
				return os.NewSyscallError("readFromInet6", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
			}
			$.assignStruct($.pointerValue<syscall.SockaddrInet6>(sa), $.pointerValue<syscall.SockaddrInet6>((((fromSA as any)?.__goType === "*syscall.SockaddrInet6" && (fromSA as any).__goValue === undefined && (fromSA as any).__isTypedNil !== true ? ((fromSA as any) as syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null) : $.mustTypeAssert<syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null>(fromSA, /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6"))))))
			return null
		}, __goscriptStatic7()))
		n = __goscriptTuple9[0]
		err = __goscriptTuple9[2]
		return [n, err]
	}

	public async readMsg(p: $.Slice<number>, oob: $.Slice<number>, flags: number): globalThis.Promise<[number, number, number, syscall.Sockaddr | null, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let oobn = 0
		let retflags = 0
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		let err: $.GoError = null! as $.GoError
		if (flags != 0) {
			return [0, 0, 0, null, os.NewSyscallError("readMsg", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		let __goscriptTuple10: any = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).readFrom(p) : fakeNetFD.prototype.readFrom.call(ffd, p))
		n = __goscriptTuple10[0]
		sa = __goscriptTuple10[1]
		err = __goscriptTuple10[2]
		return [n, 0, 0, sa, err]
	}

	public async readMsgInet4(p: $.Slice<number>, oob: $.Slice<number>, flags: number, sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, number, number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let oobn = 0
		let retflags = 0
		let err: $.GoError = null! as $.GoError
		if (flags != 0) {
			return [0, 0, 0, os.NewSyscallError("readMsgInet4", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		let __goscriptTuple11: any = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).readFromInet4(p, sa) : fakeNetFD.prototype.readFromInet4.call(ffd, p, sa))
		n = __goscriptTuple11[0]
		err = __goscriptTuple11[1]
		return [n, 0, 0, err]
	}

	public async readMsgInet6(p: $.Slice<number>, oob: $.Slice<number>, flags: number, sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, number, number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let oobn = 0
		let retflags = 0
		let err: $.GoError = null! as $.GoError
		if (flags != 0) {
			return [0, 0, 0, os.NewSyscallError("readMsgInet6", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		let __goscriptTuple12: any = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).readFromInet6(p, sa) : fakeNetFD.prototype.readFromInet6.call(ffd, p, sa))
		n = __goscriptTuple12[0]
		err = __goscriptTuple12[1]
		return [n, 0, 0, err]
	}

	public async setLinger(sec: number): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		if ((sec < 0) || ((ffd$ as fakeNetFD).peer == null)) {
			return os.NewSyscallError("setLinger", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
		}
		await packetQueue.prototype.setLinger.call($.pointerValue<fakeNetFD>($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).peer).fakeNetFD).queue, sec > 0)
		return null
	}

	public async setReadBuffer(bytes: number): globalThis.Promise<$.GoError> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		if ((ffd$ as fakeNetFD).queue == null) {
			return os.NewSyscallError("setReadBuffer", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
		}
		await packetQueue.prototype.setReadBuffer.call((ffd$ as fakeNetFD).queue, bytes)
		return null
	}

	public setWriteBuffer(bytes: number): $.GoError {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		return os.NewSyscallError("setWriteBuffer", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
	}

	public async writeMsg(p: $.Slice<number>, oob: $.Slice<number>, sa: syscall.Sockaddr | null): globalThis.Promise<[number, number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		if ($.sliceLen(oob) > 0) {
			return [0, 0, os.NewSyscallError("writeMsg", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		let __goscriptTuple13: any = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).writeTo(p, sa) : fakeNetFD.prototype.writeTo.call(ffd, p, sa))
		n = __goscriptTuple13[0]
		err = __goscriptTuple13[1]
		return [n, 0, err]
	}

	public async writeMsgInet4(p: $.Slice<number>, oob: $.Slice<number>, sa4: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		if (sa4 != null) {
			sa = $.interfaceValue<syscall.Sockaddr | null>(sa4, "*syscall.SockaddrInet4", /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4"))
		}
		return (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).writeMsg(p, oob, sa) : fakeNetFD.prototype.writeMsg.call(ffd, p, oob, sa))
	}

	public async writeMsgInet6(p: $.Slice<number>, oob: $.Slice<number>, sa6: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let oobn = 0
		let err: $.GoError = null! as $.GoError
		let sa: syscall.Sockaddr | null = null! as syscall.Sockaddr | null
		if (sa6 != null) {
			sa = $.interfaceValue<syscall.Sockaddr | null>(sa6, "*syscall.SockaddrInet6", /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6"))
		}
		return (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).writeMsg(p, oob, sa) : fakeNetFD.prototype.writeMsg.call(ffd, p, oob, sa))
	}

	public async writeTo(p: $.Slice<number>, sa: syscall.Sockaddr | null): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
		let raddr = $.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).raddr
		if (sa != null) {
			if ($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).isConnected) {
				return [0, os.NewSyscallError("writeTo", $.namedValueInterfaceValue<$.GoError>(syscall.EISCONN, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
			}
			raddr = (__goscriptAwait = __goscript_fd_fake.netFD.prototype.addrFunc.call((ffd$ as fakeNetFD).fd)!(sa), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
		if (raddr == null) {
			return [0, os.NewSyscallError("writeTo", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}

		let [peeri, ] = sockets.value.Load($.structInterfaceValue(await fakeAddr($.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>(raddr, "net.sockaddr")), "net.fakeSockAddr", "net.fakeSockAddr"))
		if (peeri == null) {
			if (($.stringLen($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net) >= 3) && ($.sliceStringEqual($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net, undefined, 3, "udp"))) {
				return [$.sliceLen(p), null]
			}
			return [0, os.NewSyscallError("writeTo", $.namedValueInterfaceValue<$.GoError>(syscall.ECONNRESET, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		let peer = ((peeri as any)?.__goType === "*net.netFD" && (peeri as any).__goValue === undefined && (peeri as any).__isTypedNil !== true ? ((peeri as any) as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null) : $.mustTypeAssert<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>(peeri, /* @__PURE__ */ $.pointerType("net.netFD")))
		let peer$: __goscript_fd_fake.netFD = peer == null ? $.pointerTarget<__goscript_fd_fake.netFD>(peer) : (peer as any).__isVarRef === true ? (peer as any).value : (peer as any).__goValue === undefined ? (peer as any) : $.pointerTarget<__goscript_fd_fake.netFD>(peer)
		if ($.pointerValue<fakeNetFD>((peer$ as __goscript_fd_fake.netFD).fakeNetFD).queue == null) {
			if (($.stringLen($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net) >= 3) && ($.sliceStringEqual($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net, undefined, 3, "udp"))) {
				return [$.sliceLen(p), null]
			}
			return [0, os.NewSyscallError("writeTo", $.namedValueInterfaceValue<$.GoError>(syscall.ECONNRESET, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}

		let block = true
		if (($.stringLen($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net) >= 3) && ($.sliceStringEqual($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).net, undefined, 3, "udp"))) {
			block = false
		}
		return packetQueue.prototype.send.call($.pointerValue<fakeNetFD>((peer$ as __goscript_fd_fake.netFD).fakeNetFD).queue, (ffd$ as fakeNetFD).writeDeadline.Load(), p, $.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>($.pointerValue<__goscript_fd_fake.netFD>((ffd$ as fakeNetFD).fd).laddr, "net.sockaddr"), block)
	}

	public async writeToInet4(p: $.Slice<number>, sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		return fakeNetFD.prototype.writeTo.call(ffd, p, $.interfaceValue<syscall.Sockaddr | null>(sa, "*syscall.SockaddrInet4", /* @__PURE__ */ $.pointerType("syscall.SockaddrInet4")))
	}

	public async writeToInet6(p: $.Slice<number>, sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, $.GoError]> {
		const ffd: fakeNetFD | $.VarRef<fakeNetFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		return fakeNetFD.prototype.writeTo.call(ffd, p, $.interfaceValue<syscall.Sockaddr | null>(sa, "*syscall.SockaddrInet6", /* @__PURE__ */ $.pointerType("syscall.SockaddrInet6")))
	}

	static __typeInfo = $.registerStructType(
		"net.fakeNetFD",
		() => new fakeNetFD(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "accept", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("net.netFD") }, { type: "error" }], pointerReceiver: true }, { name: "assignFakeAddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "closeRead", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "closeWrite", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "dup", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }], pointerReceiver: true }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "readFromInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "readFromInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "readMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "readMsgInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "readMsgInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "setLinger", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "setReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "setWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "writeMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeMsgInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeMsgInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeToInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "writeToInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		fakeNetFD,
		() => [{ name: "fd", key: "fd", type: /* @__PURE__ */ $.pointerType("net.netFD") }, { name: "assignedPort", key: "assignedPort", type: /* @__PURE__ */ $.basicType("int") }, { name: "queue", key: "queue", type: /* @__PURE__ */ $.pointerType("net.packetQueue") }, { name: "peer", key: "peer", type: /* @__PURE__ */ $.pointerType("net.netFD") }, { name: "readDeadline", key: "readDeadline", type: "atomic.Pointer", goSize: [8, 8] }, { name: "writeDeadline", key: "writeDeadline", type: "atomic.Pointer", goSize: [8, 8] }, { name: "fakeAddr", key: "fakeAddr", type: "net.fakeSockAddr" }, { name: "incoming", key: "incoming", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("net.netFD")), "both") }, { name: "incomingFull", key: "incomingFull", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("net.netFD")), "both") }, { name: "incomingEmpty", key: "incomingEmpty", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("bool"), "both") }]
	)
}

export class packet {
	public declare buf: $.Slice<number>

	public declare bufOffset: number

	public declare next: packet | $.VarRef<packet> | null

	public declare _from: __goscript_sockaddr_posix.sockaddr | null

	constructor(__goscriptValue?: boolean, buf$?: $.Slice<number>, bufOffset$?: number, next$?: packet | $.VarRef<packet> | null, _from$?: __goscript_sockaddr_posix.sockaddr | null) {
		this.buf = buf$ ?? (null! as $.Slice<number>)
		this.bufOffset = bufOffset$ ?? 0
		this.next = next$ ?? (null! as packet | $.VarRef<packet> | null)
		this._from = _from$ ?? (null! as __goscript_sockaddr_posix.sockaddr | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): packet {
		return new packet(true, this.buf, this.bufOffset, this.next, this._from)
	}

	public __goscriptAssign(source: packet): this {
		this.buf = source.buf
		this.bufOffset = source.bufOffset
		this.next = source.next
		this._from = $.assignFieldValue(this._from, source._from)
		return this
	}

	public clear(): void {
		const p: packet | $.VarRef<packet> | null = this;
		const p$: packet = p == null ? $.pointerTarget<packet>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<packet>(p);
		;(p$ as packet).buf = $.goSlice((p$ as packet).buf, undefined, 0);
		;(p$ as packet).bufOffset = 0;
		;(p$ as packet).next = null;
		;(p$ as packet)._from = null
	}

	static __typeInfo = $.registerStructType(
		"net.packet",
		() => new packet(),
		() => [{ name: "clear", args: [], returns: [], pointerReceiver: true }],
		packet,
		() => [{ name: "buf", key: "buf", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "bufOffset", key: "bufOffset", type: /* @__PURE__ */ $.basicType("int") }, { name: "next", key: "next", type: /* @__PURE__ */ $.pointerType("net.packet") }, { name: "from", key: "_from", type: "net.sockaddr" }]
	)
}

export class packetQueueState {
	public declare head: packet | $.VarRef<packet> | null

	public declare tail: packet | $.VarRef<packet> | null

	public declare nBytes: number

	public declare readBufferBytes: number

	public declare readClosed: boolean

	public declare writeClosed: boolean

	public declare noLinger: boolean

	constructor(__goscriptValue?: boolean, head$?: packet | $.VarRef<packet> | null, tail$?: packet | $.VarRef<packet> | null, nBytes$?: number, readBufferBytes$?: number, readClosed$?: boolean, writeClosed$?: boolean, noLinger$?: boolean) {
		this.head = head$ ?? (null! as packet | $.VarRef<packet> | null)
		this.tail = tail$ ?? (null! as packet | $.VarRef<packet> | null)
		this.nBytes = nBytes$ ?? 0
		this.readBufferBytes = readBufferBytes$ ?? 0
		this.readClosed = readClosed$ ?? false
		this.writeClosed = writeClosed$ ?? false
		this.noLinger = noLinger$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): packetQueueState {
		return new packetQueueState(true, this.head, this.tail, this.nBytes, this.readBufferBytes, this.readClosed, this.writeClosed, this.noLinger)
	}

	public __goscriptAssign(source: packetQueueState): this {
		this.head = source.head
		this.tail = source.tail
		this.nBytes = source.nBytes
		this.readBufferBytes = source.readBufferBytes
		this.readClosed = source.readClosed
		this.writeClosed = source.writeClosed
		this.noLinger = source.noLinger
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.packetQueueState",
		() => new packetQueueState(),
		[],
		packetQueueState,
		() => [{ name: "head", key: "head", type: /* @__PURE__ */ $.pointerType("net.packet") }, { name: "tail", key: "tail", type: /* @__PURE__ */ $.pointerType("net.packet") }, { name: "nBytes", key: "nBytes", type: /* @__PURE__ */ $.basicType("int") }, { name: "readBufferBytes", key: "readBufferBytes", type: /* @__PURE__ */ $.basicType("int") }, { name: "readClosed", key: "readClosed", type: /* @__PURE__ */ $.basicType("bool") }, { name: "writeClosed", key: "writeClosed", type: /* @__PURE__ */ $.basicType("bool") }, { name: "noLinger", key: "noLinger", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export class packetQueue {
	public declare empty: $.Channel<packetQueueState> | null

	public declare ready: $.Channel<packetQueueState> | null

	public declare full: $.Channel<packetQueueState> | null

	constructor(__goscriptValue?: boolean, empty$?: $.Channel<packetQueueState> | null, ready$?: $.Channel<packetQueueState> | null, full$?: $.Channel<packetQueueState> | null) {
		this.empty = empty$ ?? (null! as $.Channel<packetQueueState> | null)
		this.ready = ready$ ?? (null! as $.Channel<packetQueueState> | null)
		this.full = full$ ?? (null! as $.Channel<packetQueueState> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): packetQueue {
		return new packetQueue(true, this.empty, this.ready, this.full)
	}

	public __goscriptAssign(source: packetQueue): this {
		this.empty = source.empty
		this.ready = source.ready
		this.full = source.full
		return this
	}

	public async closeRead(): globalThis.Promise<$.GoError> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		let q = await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue)["get"]() : packetQueue.prototype.get.call(pq))
		q.readClosed = true
		await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put(q) : packetQueue.prototype.put.call(pq, q))
		return null
	}

	public async closeWrite(): globalThis.Promise<$.GoError> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		let q = await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue)["get"]() : packetQueue.prototype.get.call(pq))
		q.writeClosed = true
		await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put(q) : packetQueue.prototype.put.call(pq, q))
		return null
	}

	public async ["get"](): globalThis.Promise<packetQueueState> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		const pq$: packetQueue = pq == null ? $.pointerTarget<packetQueue>(pq) : (pq as any).__isVarRef === true ? (pq as any).value : (pq as any).__goValue === undefined ? (pq as any) : $.pointerTarget<packetQueue>(pq)
		let q: packetQueueState = new packetQueueState(true)
		const __goscriptSelect4 = await $.selectStatement([[(pq$ as packetQueue).empty], [(pq$ as packetQueue).ready], [(pq$ as packetQueue).full]])
		switch (__goscriptSelect4.id) {
			case 0:
			{
				q = __goscriptSelect4.value
				break
			}
			case 1:
			{
				q = __goscriptSelect4.value
				break
			}
			default:
			{
				q = __goscriptSelect4.value
				break
			}
		}
		return q
	}

	public async put(q: packetQueueState): globalThis.Promise<void> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		using __defer = new $.DisposableStack()
		const pq$: packetQueue = pq == null ? $.pointerTarget<packetQueue>(pq) : (pq as any).__isVarRef === true ? (pq as any).value : (pq as any).__goValue === undefined ? (pq as any) : $.pointerTarget<packetQueue>(pq)
		switch ((true as boolean)) {
			case q.readClosed || q.writeClosed:
			{
				await $.chanSend((pq$ as packetQueue).ready, (q).clone())
				break
			}
			case q.nBytes >= q.readBufferBytes:
			{
				await $.chanSend((pq$ as packetQueue).full, (q).clone())
				break
			}
			case q.head == null:
			{
				if (q.nBytes > 0) {
					__defer.defer(() => { $.panic("net: put with nil packet list and nonzero nBytes") })
				}
				await $.chanSend((pq$ as packetQueue).empty, (q).clone())
				break
			}
			default:
			{
				await $.chanSend((pq$ as packetQueue).ready, (q).clone())
				break
			}
		}
	}

	public async recvfrom(dt: deadlineTimer | $.VarRef<deadlineTimer> | null, b: $.Slice<number>, wholePacket: boolean, checkFrom: ((_p0: __goscript_sockaddr_posix.sockaddr | null) => $.GoError | globalThis.Promise<$.GoError>) | null): globalThis.Promise<[number, __goscript_sockaddr_posix.sockaddr | null, $.GoError]> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		let n = 0
		let _from: __goscript_sockaddr_posix.sockaddr | null = null! as __goscript_sockaddr_posix.sockaddr | null
		let err: $.GoError = null! as $.GoError
		await using __defer = new $.AsyncDisposableStack()
		const pq$: packetQueue = pq == null ? $.pointerTarget<packetQueue>(pq) : (pq as any).__isVarRef === true ? (pq as any).value : (pq as any).__goValue === undefined ? (pq as any) : $.pointerTarget<packetQueue>(pq)
		const dt$: deadlineTimer = dt == null ? $.pointerTarget<deadlineTimer>(dt) : (dt as any).__isVarRef === true ? (dt as any).value : (dt as any).__goValue === undefined ? (dt as any) : $.pointerTarget<deadlineTimer>(dt)
		let q: packetQueueState = new packetQueueState(true)
		let empty: $.Channel<packetQueueState> | null = null! as $.Channel<packetQueueState> | null
		if ($.sliceLen(b) == 0) {
			// For consistency with the implementation on Unix platforms,
			// allow a zero-length Read to proceed if the queue is empty.
			// (Without this, TestZeroByteRead deadlocks.)
			empty = (pq$ as packetQueue).empty
		}

		const __goscriptSelect5 = await $.selectStatement([[(dt$ as deadlineTimer).expired], [empty], [(pq$ as packetQueue).ready], [(pq$ as packetQueue).full]])
		switch (__goscriptSelect5.id) {
			case 0:
			{
				return [0, null, os.ErrDeadlineExceeded]
				break
			}
			case 1:
			{
				q = __goscriptSelect5.value
				break
			}
			case 2:
			{
				q = __goscriptSelect5.value
				break
			}
			default:
			{
				q = __goscriptSelect5.value
				break
			}
		}
		__defer.defer(async () => { await (async () => {
			await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put((q).clone()) : packetQueue.prototype.put.call(pq, (q).clone()))
		})() })

		if (q.readClosed) {
			const __goscriptReturn6: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [0, null, __goscript_net.ErrClosed]
			n = __goscriptReturn6[0]
			_from = __goscriptReturn6[1]
			err = __goscriptReturn6[2]
			await __defer.dispose()
			return [n, _from, err]
		}

		let p = q.head
		let p$: packet = p == null ? $.pointerTarget<packet>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<packet>(p)
		if (p == null) {
			switch ((true as boolean)) {
				case q.writeClosed:
				{
					if (q.noLinger) {
						const __goscriptReturn7: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [0, null, os.NewSyscallError("recvfrom", $.namedValueInterfaceValue<$.GoError>(syscall.ECONNRESET, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
						n = __goscriptReturn7[0]
						_from = __goscriptReturn7[1]
						err = __goscriptReturn7[2]
						await __defer.dispose()
						return [n, _from, err]
					}
					const __goscriptReturn8: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [0, null, io.EOF]
					n = __goscriptReturn8[0]
					_from = __goscriptReturn8[1]
					err = __goscriptReturn8[2]
					await __defer.dispose()
					return [n, _from, err]
					break
				}
				case $.sliceLen(b) == 0:
				{
					const __goscriptReturn9: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [0, null, null]
					n = __goscriptReturn9[0]
					_from = __goscriptReturn9[1]
					err = __goscriptReturn9[2]
					await __defer.dispose()
					return [n, _from, err]
					break
				}
				default:
				{
					$.panic("net: nil packet list from non-closed packetQueue")
					break
				}
			}
		}

		const __goscriptSelect6 = await $.selectStatement([[(dt$ as deadlineTimer).expired]], true)
		switch (__goscriptSelect6.id) {
			case 0:
			{
				const __goscriptReturn10: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [0, null, os.ErrDeadlineExceeded]
				n = __goscriptReturn10[0]
				_from = __goscriptReturn10[1]
				err = __goscriptReturn10[2]
				await __defer.dispose()
				return [n, _from, err]
				break
			}
			default:
			{
				break
			}
		}

		if (checkFrom != null) {
			{
				let __goscriptShadow9 = (__goscriptAwait = checkFrom!((p$ as packet)._from), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
				if (__goscriptShadow9 != null) {
					const __goscriptReturn11: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [0, null, __goscriptShadow9]
					n = __goscriptReturn11[0]
					_from = __goscriptReturn11[1]
					err = __goscriptReturn11[2]
					await __defer.dispose()
					return [n, _from, err]
				}
			}
		}

		n = $.copy(b, $.goSlice((p$ as packet).buf, (p$ as packet).bufOffset, undefined))
		_from = (p$ as packet)._from
		if (wholePacket || (((p$ as packet).bufOffset + n) == $.sliceLen((p$ as packet).buf))) {
			q.head = (p$ as packet).next
			q.nBytes -= $.sliceLen((p$ as packet).buf)
			void (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as packet).clear() : packet.prototype.clear.call(p))
			packetPool.value.Put($.interfaceValue(p, "*net.packet", /* @__PURE__ */ $.pointerType("net.packet")))
		} else {
			;(p$ as packet).bufOffset += n
		}

		const __goscriptReturn12: [number, __goscript_sockaddr_posix.sockaddr | null, $.GoError] = [n, _from, null]
		n = __goscriptReturn12[0]
		_from = __goscriptReturn12[1]
		err = __goscriptReturn12[2]
		await __defer.dispose()
		return [n, _from, err]
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async send(dt: deadlineTimer | $.VarRef<deadlineTimer> | null, b: $.Slice<number>, _from: __goscript_sockaddr_posix.sockaddr | null, block: boolean): globalThis.Promise<[number, $.GoError]> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		await using __defer = new $.AsyncDisposableStack()
		const pq$: packetQueue = pq == null ? $.pointerTarget<packetQueue>(pq) : (pq as any).__isVarRef === true ? (pq as any).value : (pq as any).__goValue === undefined ? (pq as any) : $.pointerTarget<packetQueue>(pq)
		const dt$: deadlineTimer = dt == null ? $.pointerTarget<deadlineTimer>(dt) : (dt as any).__isVarRef === true ? (dt as any).value : (dt as any).__goValue === undefined ? (dt as any) : $.pointerTarget<deadlineTimer>(dt)
		if (_from == null) {
			return [0, os.NewSyscallError("send", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}
		if ($.sliceLen(b) > 65535) {
			return [0, os.NewSyscallError("send", $.namedValueInterfaceValue<$.GoError>(syscall.EMSGSIZE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
		}

		let q: packetQueueState = new packetQueueState(true)
		let full: $.Channel<packetQueueState> | null = null! as $.Channel<packetQueueState> | null
		if (!block) {
			full = (pq$ as packetQueue).full
		}

		const __goscriptSelect7 = await $.selectStatement([[(dt$ as deadlineTimer).expired], [full], [(pq$ as packetQueue).empty], [(pq$ as packetQueue).ready]])
		switch (__goscriptSelect7.id) {
			case 0:
			{
				return [0, os.ErrDeadlineExceeded]
				break
			}
			case 1:
			{
				q = __goscriptSelect7.value
				await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put((q).clone()) : packetQueue.prototype.put.call(pq, (q).clone()))
				return [0, os.NewSyscallError("send", $.namedValueInterfaceValue<$.GoError>(syscall.ENOBUFS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
				break
			}
			case 2:
			{
				q = __goscriptSelect7.value
				break
			}
			default:
			{
				q = __goscriptSelect7.value
				break
			}
		}
		__defer.defer(async () => { await (async () => {
			await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put((q).clone()) : packetQueue.prototype.put.call(pq, (q).clone()))
		})() })

		// Don't allow a packet to be sent if the deadline has expired,
		// even if the select above chose a different branch.
		const __goscriptSelect8 = await $.selectStatement([[(dt$ as deadlineTimer).expired]], true)
		switch (__goscriptSelect8.id) {
			case 0:
			{
				const __goscriptReturn13: [number, $.GoError] = [0, os.ErrDeadlineExceeded]
				n = __goscriptReturn13[0]
				err = __goscriptReturn13[1]
				await __defer.dispose()
				return [n, err]
				break
			}
			default:
			{
				break
			}
		}
		if (q.writeClosed) {
			const __goscriptReturn14: [number, $.GoError] = [0, __goscript_net.ErrClosed]
			n = __goscriptReturn14[0]
			err = __goscriptReturn14[1]
			await __defer.dispose()
			return [n, err]
		} else {
			if (q.readClosed && (q.nBytes >= q.readBufferBytes)) {
				const __goscriptReturn15: [number, $.GoError] = [0, os.NewSyscallError("send", $.namedValueInterfaceValue<$.GoError>(syscall.ECONNRESET, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
				n = __goscriptReturn15[0]
				err = __goscriptReturn15[1]
				await __defer.dispose()
				return [n, err]
			}
		}

		let p = $.mustTypeAssert<packet | $.VarRef<packet> | null>(await packetPool.value.Get(), /* @__PURE__ */ $.pointerType("net.packet"))
		let p$: packet = p == null ? $.pointerTarget<packet>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<packet>(p);
		;(p$ as packet).buf = $.appendSlice($.goSlice((p$ as packet).buf, undefined, 0), b, $.byteSliceHint);
		;(p$ as packet)._from = _from

		if (q.head == null) {
			q.head = p
		} else {
			$.pointerValue<packet>(q.tail).next = p
		}
		q.tail = p
		q.nBytes += $.sliceLen((p$ as packet).buf)

		const __goscriptReturn16: [number, $.GoError] = [$.sliceLen(b), null]
		n = __goscriptReturn16[0]
		err = __goscriptReturn16[1]
		await __defer.dispose()
		return [n, err]
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async setLinger(linger: boolean): globalThis.Promise<$.GoError> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		let q = await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue)["get"]() : packetQueue.prototype.get.call(pq))
		__defer.defer(async () => { await (async () => {
			await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put((q).clone()) : packetQueue.prototype.put.call(pq, (q).clone()))
		})() })

		if (q.writeClosed) {
			return __goscript_net.ErrClosed
		}
		q.noLinger = !linger
		return null
	}

	public async setReadBuffer(bytes: number): globalThis.Promise<$.GoError> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		if (bytes <= 0) {
			return os.NewSyscallError("setReadBuffer", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
		}
		let q = await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue)["get"]() : packetQueue.prototype.get.call(pq))
		q.readBufferBytes = bytes
		await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put(q) : packetQueue.prototype.put.call(pq, q))
		return null
	}

	public async write(dt: deadlineTimer | $.VarRef<deadlineTimer> | null, b: $.Slice<number>, _from: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<[number, $.GoError]> {
		const pq: packetQueue | $.VarRef<packetQueue> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		while (true) {
			let dn: number = $.sliceLen(b)
			if (dn > 65535) {
				dn = 65535
			}

			let __goscriptTuple14: any = await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).send(dt, $.goSlice(b, undefined, dn), _from, true) : packetQueue.prototype.send.call(pq, dt, $.goSlice(b, undefined, dn), _from, true))
			dn = __goscriptTuple14[0]
			err = __goscriptTuple14[1]
			n += dn
			if (err != null) {
				return [n, err]
			}

			b = $.goSlice(b, dn, undefined)
			if ($.sliceLen(b) == 0) {
				return [n, null]
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"net.packetQueue",
		() => new packetQueue(),
		() => [{ name: "closeRead", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "closeWrite", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "get", args: [], returns: [{ type: "net.packetQueueState" }], pointerReceiver: true }, { name: "put", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "recvfrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "net.sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "send", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "setLinger", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "setReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		packetQueue,
		() => [{ name: "empty", key: "empty", type: /* @__PURE__ */ $.channelType("net.packetQueueState", "both") }, { name: "ready", key: "ready", type: /* @__PURE__ */ $.channelType("net.packetQueueState", "both") }, { name: "full", key: "full", type: /* @__PURE__ */ $.channelType("net.packetQueueState", "both") }]
	)
}

export class deadlineTimer {
	public declare timer: $.Channel<time.Timer | $.VarRef<time.Timer> | null> | null

	public declare expired: $.Channel<{}> | null

	constructor(__goscriptValue?: boolean, timer$?: $.Channel<time.Timer | $.VarRef<time.Timer> | null> | null, expired$?: $.Channel<{}> | null) {
		this.timer = timer$ ?? (null! as $.Channel<time.Timer | $.VarRef<time.Timer> | null> | null)
		this.expired = expired$ ?? (null! as $.Channel<{}> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): deadlineTimer {
		return new deadlineTimer(true, this.timer, this.expired)
	}

	public __goscriptAssign(source: deadlineTimer): this {
		this.timer = source.timer
		this.expired = source.expired
		return this
	}

	public async Reset(deadline: time.Time): globalThis.Promise<boolean> {
		const dt: deadlineTimer | $.VarRef<deadlineTimer> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const dt$: deadlineTimer = dt == null ? $.pointerTarget<deadlineTimer>(dt) : (dt as any).__isVarRef === true ? (dt as any).value : (dt as any).__goValue === undefined ? (dt as any) : $.pointerTarget<deadlineTimer>(dt)
		let timer: time.Timer | $.VarRef<time.Timer> | null = await $.chanRecv((dt$ as deadlineTimer).timer)
		__defer.defer(async () => { await (async () => {
			await $.chanSend((dt$ as deadlineTimer).timer, timer)
		})() })

		if ($.markAsStructValue($.cloneStructValue(deadline)).Equal($.markAsStructValue($.cloneStructValue(__goscript_net.noDeadline)))) {
			if ((timer != null) && (timer !== null && (timer as any).__isVarRef !== true && (timer as any).__goValue === undefined ? ((timer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(timer)))) {
				timer = null
			}
			return timer == null
		}

		let d = time.Until($.markAsStructValue($.cloneStructValue(deadline)))
		if (d < 0n) {
			// Ensure that a deadline in the past takes effect immediately.
			__defer.defer(async () => { await (async () => {
				await $.chanRecv((dt$ as deadlineTimer).expired)
			})() })
		}

		if (timer == null) {
			timer = time.AfterFunc(d, $.functionValue(() => {
				$.closeChannel((dt$ as deadlineTimer).expired)
			}, __goscriptStatic9()))
			return true
		}
		if (!(timer !== null && (timer as any).__isVarRef !== true && (timer as any).__goValue === undefined ? ((timer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(timer)))) {
			return false
		}
		void (timer !== null && (timer as any).__isVarRef !== true && (timer as any).__goValue === undefined ? ((timer as any) as time.Timer).Reset(d) : time.Timer.prototype.Reset.call($.pointerValue<time.Timer>(timer), d))
		return true
	}

	static __typeInfo = $.registerStructType(
		"net.deadlineTimer",
		() => new deadlineTimer(),
		() => [{ name: "Reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		deadlineTimer,
		() => [{ name: "timer", key: "timer", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.pointerType("time.Timer"), "both") }, { name: "expired", key: "expired", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both") }]
	)
}

export const defaultBuffer: number = 65535

export const maxPacketSize: number = 65535

export let sockets = $.varRef($.markAsStructValue(new sync.Map()))

export function __goscript_set_sockets(__goscriptValue: sync.Map): void {
	$.assignStruct(sockets.value, __goscriptValue)
}

export let fakePorts = $.varRef($.markAsStructValue(new sync.Map()))

export function __goscript_set_fakePorts(__goscriptValue: sync.Map): void {
	$.assignStruct(fakePorts.value, __goscriptValue)
}

export let nextPortCounter = $.varRef($.markAsStructValue(new atomic.Int32()))

export function __goscript_set_nextPortCounter(__goscriptValue: atomic.Int32): void {
	$.assignStruct(nextPortCounter.value, __goscriptValue)
}

export async function fakeAddr(sa: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<fakeSockAddr> {
	return (await (async () => { const __goscriptLiteralField0 = (__goscriptAwait = (sa !== null && (sa as any).__isVarRef !== true && ((sa as any).__goValue === undefined || (sa as any).__goType?.charCodeAt(0) !== 42) ? (sa as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(sa)).family(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); const __goscriptLiteralField1 = (__goscriptAwait = (sa !== null && (sa as any).__isVarRef !== true && ((sa as any).__goValue === undefined || (sa as any).__goType?.charCodeAt(0) !== 42) ? (sa as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(sa)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new fakeSockAddr(true, __goscriptLiteralField0, __goscriptLiteralField1) })())
}

export async function socket(ctx: context.Context | null, net: string, family: number, sotype: number, proto: number, ipv6only: boolean, laddr: __goscript_sockaddr_posix.sockaddr | null, raddr: __goscript_sockaddr_posix.sockaddr | null, ctrlCtxFn: ((_p0: context.Context | null, _p1: string, _p2: string, _p3: syscall.RawConn | null) => $.GoError | globalThis.Promise<$.GoError>) | null): globalThis.Promise<[__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, $.GoError]> {
	if ((raddr != null) && (ctrlCtxFn != null)) {
		return [null, os.NewSyscallError("socket", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
	}
	switch (sotype) {
		case syscall.SOCK_STREAM:
		case syscall.SOCK_SEQPACKET:
		case syscall.SOCK_DGRAM:
		{
			break
		}
		default:
		{
			return [null, os.NewSyscallError("socket", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
			break
		}
	}

	let fd = new __goscript_fd_fake.netFD(false, undefined, family, sotype, undefined, net)
	$.pointerValue<__goscript_fd_fake.netFD>(fd).fakeNetFD = await newFakeNetFD(fd)

	if (raddr == null) {
		{
			let err = await fakeListen(fd, laddr)
			if (err != null) {
				await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as __goscript_fd_fake.netFD).Close() : __goscript_fd_fake.netFD.prototype.Close.call(fd))
				return [null, err]
			}
		}
		return [fd, null]
	}

	{
		let err = await fakeConnect(ctx, fd, laddr, raddr)
		if (err != null) {
			await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as __goscript_fd_fake.netFD).Close() : __goscript_fd_fake.netFD.prototype.Close.call(fd))
			return [null, err]
		}
	}
	return [fd, null]
}

export async function validateResolvedAddr(net: string, family: number, sa: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<$.GoError> {
	let validateIP = $.functionValue((ip: __goscript_ip.IP): $.GoError => {
		switch (family) {
			case syscall.AF_INET:
			{
				if ($.sliceLen((ip as __goscript_ip.IP)) != 4) {
					return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField2 = __goscript_ip.IP_String(ip); return new __goscript_net.AddrError(false, "non-IPv4 address", __goscriptLiteralField2) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
				}
				break
			}
			case syscall.AF_INET6:
			{
				if ($.sliceLen((ip as __goscript_ip.IP)) != 16) {
					return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField3 = __goscript_ip.IP_String(ip); return new __goscript_net.AddrError(false, "non-IPv6 address", __goscriptLiteralField3) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
				}
				break
			}
			default:
			{
				$.panic("net: unexpected address family in validateResolvedAddr")
				break
			}
		}
		return null
	}, __goscriptStatic3())

	switch (net) {
		case "tcp":
		case "tcp4":
		case "tcp6":
		{
			let __goscriptShadow0 = sa
			let __goscriptTuple0: any = $.typeAssertTuple<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>(__goscriptShadow0, /* @__PURE__ */ $.pointerType("net.TCPAddr"))
			let __goscriptShadow1: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = __goscriptTuple0[0]
			let ok: boolean = __goscriptTuple0[1]
			if (!ok) {
				return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField4 = (__goscriptShadow1 !== null && (__goscriptShadow1 as any).__isVarRef !== true && (__goscriptShadow1 as any).__goValue === undefined ? ((__goscriptShadow1 as any) as __goscript_tcpsock.TCPAddr).String() : __goscript_tcpsock.TCPAddr.prototype.String.call(__goscriptShadow1)); return new __goscript_net.AddrError(false, "non-TCP address for " + net + " network", __goscriptLiteralField4) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
			}
			{
				let err = validateIP(($.pointerValue<__goscript_tcpsock.TCPAddr>(__goscriptShadow1).IP as __goscript_ip.IP))
				if (err != null) {
					return err
				}
			}
			if (($.pointerValue<__goscript_tcpsock.TCPAddr>(__goscriptShadow1).Port <= 0) || ($.pointerValue<__goscript_tcpsock.TCPAddr>(__goscriptShadow1).Port >= 65536)) {
				return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField5 = (__goscriptShadow1 !== null && (__goscriptShadow1 as any).__isVarRef !== true && (__goscriptShadow1 as any).__goValue === undefined ? ((__goscriptShadow1 as any) as __goscript_tcpsock.TCPAddr).String() : __goscript_tcpsock.TCPAddr.prototype.String.call(__goscriptShadow1)); return new __goscript_net.AddrError(false, "port out of range", __goscriptLiteralField5) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
			}
			return null
			break
		}
		case "udp":
		case "udp4":
		case "udp6":
		{
			let __goscriptShadow2 = sa
			let __goscriptTuple1: any = $.typeAssertTuple<__goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null>(__goscriptShadow2, /* @__PURE__ */ $.pointerType("net.UDPAddr"))
			let __goscriptShadow3: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = __goscriptTuple1[0]
			let ok: boolean = __goscriptTuple1[1]
			if (!ok) {
				return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField6 = (__goscriptShadow3 !== null && (__goscriptShadow3 as any).__isVarRef !== true && (__goscriptShadow3 as any).__goValue === undefined ? ((__goscriptShadow3 as any) as __goscript_udpsock.UDPAddr).String() : __goscript_udpsock.UDPAddr.prototype.String.call(__goscriptShadow3)); return new __goscript_net.AddrError(false, "non-UDP address for " + net + " network", __goscriptLiteralField6) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
			}
			{
				let err = validateIP(($.pointerValue<__goscript_udpsock.UDPAddr>(__goscriptShadow3).IP as __goscript_ip.IP))
				if (err != null) {
					return err
				}
			}
			if (($.pointerValue<__goscript_udpsock.UDPAddr>(__goscriptShadow3).Port <= 0) || ($.pointerValue<__goscript_udpsock.UDPAddr>(__goscriptShadow3).Port >= 65536)) {
				return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField7 = (__goscriptShadow3 !== null && (__goscriptShadow3 as any).__isVarRef !== true && (__goscriptShadow3 as any).__goValue === undefined ? ((__goscriptShadow3 as any) as __goscript_udpsock.UDPAddr).String() : __goscript_udpsock.UDPAddr.prototype.String.call(__goscriptShadow3)); return new __goscript_net.AddrError(false, "port out of range", __goscriptLiteralField7) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
			}
			return null
			break
		}
		case "unix":
		case "unixgram":
		case "unixpacket":
		{
			let __goscriptShadow4 = sa
			let __goscriptTuple2: any = $.typeAssertTuple<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>(__goscriptShadow4, /* @__PURE__ */ $.pointerType("net.UnixAddr"))
			let __goscriptShadow5: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = __goscriptTuple2[0]
			let ok: boolean = __goscriptTuple2[1]
			if (!ok) {
				return $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField8 = (__goscriptShadow5 !== null && (__goscriptShadow5 as any).__isVarRef !== true && (__goscriptShadow5 as any).__goValue === undefined ? ((__goscriptShadow5 as any) as __goscript_unixsock.UnixAddr).String() : __goscript_unixsock.UnixAddr.prototype.String.call(__goscriptShadow5)); return new __goscript_net.AddrError(false, "non-Unix address for " + net + " network", __goscriptLiteralField8) })(), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
			}
			if (!$.stringEqual($.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name, "")) {
				let i = $.stringLen($.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name) - 1
				while ((i > 0) && !os.IsPathSeparator($.indexString($.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name, i))) {
					i--
				}
				while ((i > 0) && os.IsPathSeparator($.indexString($.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name, i))) {
					i--
				}
				if (i <= 0) {
					return $.interfaceValue<$.GoError>(new __goscript_net.AddrError(false, "unix socket name missing path component", $.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
				}
				{
					let [, err] = await os.Stat($.sliceStringOrBytes($.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name, undefined, i + 1))
					if (err != null) {
						return $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField9 = (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_net.AddrError(false, __goscriptLiteralField9, $.pointerValue<__goscript_unixsock.UnixAddr>(__goscriptShadow5).Name) })()), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
					}
				}
			}
			return null
			break
		}
		default:
		{
			return $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField10 = syscall.Errno_Error(syscall.EAFNOSUPPORT); const __goscriptLiteralField11 = (__goscriptAwait = (sa !== null && (sa as any).__isVarRef !== true && ((sa as any).__goValue === undefined || (sa as any).__goType?.charCodeAt(0) !== 42) ? (sa as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(sa)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_net.AddrError(false, __goscriptLiteralField10, __goscriptLiteralField11) })()), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
			break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function matchIPFamily(family: number, addr: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<__goscript_sockaddr_posix.sockaddr | null> {
	let convertIP = $.functionValue((ip: __goscript_ip.IP): __goscript_ip.IP => {
		switch (family) {
			case syscall.AF_INET:
			{
				return (__goscript_ip.IP_To4(ip) as __goscript_ip.IP)
				break
			}
			case syscall.AF_INET6:
			{
				return (__goscript_ip.IP_To16(ip) as __goscript_ip.IP)
				break
			}
			default:
			{
				return (ip as __goscript_ip.IP)
				break
			}
		}
	}, __goscriptStatic4())

	{
		const __goscriptTypeSwitchValue: any = addr
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic5())) {
			case 0:
				{
					let addr: __goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null = $.typeAssert<__goscript_tcpsock.TCPAddr | $.VarRef<__goscript_tcpsock.TCPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.TCPAddr")).value
					let ip = (convertIP(($.pointerValue<__goscript_tcpsock.TCPAddr>(addr).IP as __goscript_ip.IP)) as __goscript_ip.IP)
					if ((ip == null) || ($.sliceLen((ip as __goscript_ip.IP)) == $.sliceLen(($.pointerValue<__goscript_tcpsock.TCPAddr>(addr).IP as __goscript_ip.IP)))) {
						return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(addr, "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
					}
					return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_tcpsock.TCPAddr(false, (ip as __goscript_ip.IP), $.pointerValue<__goscript_tcpsock.TCPAddr>(addr).Port, $.pointerValue<__goscript_tcpsock.TCPAddr>(addr).Zone), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
				}
				break
			case 1:
				{
					let addr: __goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null = $.typeAssert<__goscript_udpsock.UDPAddr | $.VarRef<__goscript_udpsock.UDPAddr> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("net.UDPAddr")).value
					let ip = (convertIP(($.pointerValue<__goscript_udpsock.UDPAddr>(addr).IP as __goscript_ip.IP)) as __goscript_ip.IP)
					if ((ip == null) || ($.sliceLen((ip as __goscript_ip.IP)) == $.sliceLen(($.pointerValue<__goscript_udpsock.UDPAddr>(addr).IP as __goscript_ip.IP)))) {
						return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(addr, "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
					}
					return $.interfaceValue<__goscript_sockaddr_posix.sockaddr | null>(new __goscript_udpsock.UDPAddr(false, (ip as __goscript_ip.IP), $.pointerValue<__goscript_udpsock.UDPAddr>(addr).Port, $.pointerValue<__goscript_udpsock.UDPAddr>(addr).Zone), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
				}
				break
			default:
				{
					let addr: any = __goscriptTypeSwitchValue
					return addr
				}
				break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function newFakeNetFD(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null): globalThis.Promise<fakeNetFD | $.VarRef<fakeNetFD> | null> {
	let ffd = new fakeNetFD(false, fd)
	let ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
	void (ffd$ as fakeNetFD).readDeadline.Store(await newDeadlineTimer($.markAsStructValue($.cloneStructValue(__goscript_net.noDeadline))))
	void (ffd$ as fakeNetFD).writeDeadline.Store(await newDeadlineTimer($.markAsStructValue($.cloneStructValue(__goscript_net.noDeadline))))
	return ffd
}

export let packetPool: $.VarRef<sync.Pool> = $.varRef($.markAsStructValue(new sync.Pool({New: $.functionValue((): any => {
	return $.interfaceValue(new packet(), "*net.packet", /* @__PURE__ */ $.pointerType("net.packet"))
}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))})))

export function __goscript_set_packetPool(__goscriptValue: sync.Pool): void {
	$.assignStruct(packetPool.value, __goscriptValue)
}

export async function newPacketQueue(readBufferBytes: number): globalThis.Promise<packetQueue | $.VarRef<packetQueue> | null> {
	let pq = new packetQueue(false, $.makeChannel<packetQueueState>(1, new packetQueueState(true), "both"), $.makeChannel<packetQueueState>(1, new packetQueueState(true), "both"), $.makeChannel<packetQueueState>(1, new packetQueueState(true), "both"))
	await (pq !== null && (pq as any).__isVarRef !== true && (pq as any).__goValue === undefined ? ((pq as any) as packetQueue).put(new packetQueueState(true, undefined, undefined, undefined, readBufferBytes)) : packetQueue.prototype.put.call(pq, new packetQueueState(true, undefined, undefined, undefined, readBufferBytes)))
	return pq
}

export async function newDeadlineTimer(deadline: time.Time): globalThis.Promise<deadlineTimer | $.VarRef<deadlineTimer> | null> {
	let dt = new deadlineTimer(false, $.makeChannel<time.Timer | $.VarRef<time.Timer> | null>(1, null! as time.Timer | $.VarRef<time.Timer> | null, "both"), $.makeChannel<{}>(0, {}, "both"))
	await $.chanSend($.pointerValue<deadlineTimer>(dt).timer, null)
	await (dt !== null && (dt as any).__isVarRef !== true && (dt as any).__goValue === undefined ? ((dt as any) as deadlineTimer).Reset($.markAsStructValue($.cloneStructValue(deadline))) : deadlineTimer.prototype.Reset.call(dt, $.markAsStructValue($.cloneStructValue(deadline))))
	return dt
}

export function sysSocket(family: number, sotype: number, proto: number): [number, $.GoError] {
	return [0, os.NewSyscallError("sysSocket", $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)]
}

export async function fakeListen(fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, laddr: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<$.GoError> {
	let err: $.GoError = null! as $.GoError
	await using __defer = new $.AsyncDisposableStack()
	const fd$: __goscript_fd_fake.netFD = fd == null ? $.pointerTarget<__goscript_fd_fake.netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<__goscript_fd_fake.netFD>(fd)
	let wrapErr = $.functionValue(async (err: $.GoError): globalThis.Promise<$.GoError> => {
		{
			let [errno, ok] = $.typeAssertTuple<syscall.Errno>(err, /* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
			if (ok) {
				err = os.NewSyscallError("listen", $.namedValueInterfaceValue<$.GoError>(errno, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
			}
		}
		if (errors.Is($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<$.GoError>(syscall.EADDRINUSE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)) {
			return err
		}
		if (laddr != null) {
			{
				let [, ok] = $.typeAssertTuple<__goscript_net.AddrError | $.VarRef<__goscript_net.AddrError> | null>(err, /* @__PURE__ */ $.pointerType("net.AddrError"))
				if (!ok) {
					err = $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField15 = (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); const __goscriptLiteralField16 = (__goscriptAwait = (laddr !== null && (laddr as any).__isVarRef !== true && ((laddr as any).__goValue === undefined || (laddr as any).__goType?.charCodeAt(0) !== 42) ? (laddr as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(laddr)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_net.AddrError(false, __goscriptLiteralField15, __goscriptLiteralField16) })()), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
				}
			}
		}
		return err
	}, __goscriptStatic10())

	let ffd = await newFakeNetFD(fd)
	let ffd$: fakeNetFD = ffd == null ? $.pointerTarget<fakeNetFD>(ffd) : (ffd as any).__isVarRef === true ? (ffd as any).value : (ffd as any).__goValue === undefined ? (ffd as any) : $.pointerTarget<fakeNetFD>(ffd)
	__defer.defer(async () => { await (async () => {
		if (((fd$ as __goscript_fd_fake.netFD).fakeNetFD !== ffd && !(($.pointerAliasesMade || ((fd$ as __goscript_fd_fake.netFD).fakeNetFD as any)?.__goElementBacking !== undefined) && $.pointerEqual((fd$ as __goscript_fd_fake.netFD).fakeNetFD, ffd)))) {
			// Failed to register listener; clean up.
			await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).Close() : fakeNetFD.prototype.Close.call(ffd))
		}
	})() })

	{
		let __goscriptShadow10 = await (ffd !== null && (ffd as any).__isVarRef !== true && (ffd as any).__goValue === undefined ? ((ffd as any) as fakeNetFD).assignFakeAddr(await matchIPFamily((fd$ as __goscript_fd_fake.netFD).family, laddr)) : fakeNetFD.prototype.assignFakeAddr.call(ffd, await matchIPFamily((fd$ as __goscript_fd_fake.netFD).family, laddr)))
		if (__goscriptShadow10 != null) {
			const __goscriptReturn17: $.GoError = await wrapErr(__goscriptShadow10)
			err = __goscriptReturn17
			await __defer.dispose()
			return err
		}
	}

	;(ffd$ as fakeNetFD).fakeAddr.__goscriptAssign(await fakeAddr($.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>((fd$ as __goscript_fd_fake.netFD).laddr, "net.sockaddr")))
	switch ((fd$ as __goscript_fd_fake.netFD).sotype) {
		case syscall.SOCK_STREAM:
		case syscall.SOCK_SEQPACKET:
		{
			;(ffd$ as fakeNetFD).incoming = $.makeChannel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>>(1, null! as $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>, "both");
			;(ffd$ as fakeNetFD).incomingFull = $.makeChannel<$.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>>(1, null! as $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>, "both");
			;(ffd$ as fakeNetFD).incomingEmpty = $.makeChannel<boolean>(1, false, "both")
			await $.chanSend((ffd$ as fakeNetFD).incomingEmpty, true)
			break
		}
		case syscall.SOCK_DGRAM:
		{
			;(ffd$ as fakeNetFD).queue = await newPacketQueue(65535)
			break
		}
		default:
		{
			const __goscriptReturn18: $.GoError = await wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
			err = __goscriptReturn18
			await __defer.dispose()
			return err
			break
		}
	}

	;(fd$ as __goscript_fd_fake.netFD).fakeNetFD = ffd
	{
		let [, dup] = sockets.value.LoadOrStore($.structInterfaceValue(((ffd$ as fakeNetFD).fakeAddr).clone(), "net.fakeSockAddr", "net.fakeSockAddr"), $.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		if (dup) {
			;(fd$ as __goscript_fd_fake.netFD).fakeNetFD = null
			const __goscriptReturn19: $.GoError = await wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.EADDRINUSE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
			err = __goscriptReturn19
			await __defer.dispose()
			return err
		}
	}

	const __goscriptReturn20: $.GoError = null
	err = __goscriptReturn20
	await __defer.dispose()
	return err
	throw new globalThis.Error("goscript: unreachable return")
}

export async function fakeConnect(ctx: context.Context | null, fd: __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null, laddr: __goscript_sockaddr_posix.sockaddr | null, raddr: __goscript_sockaddr_posix.sockaddr | null): globalThis.Promise<$.GoError> {
	await using __defer = new $.AsyncDisposableStack()
	const fd$: __goscript_fd_fake.netFD = fd == null ? $.pointerTarget<__goscript_fd_fake.netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<__goscript_fd_fake.netFD>(fd)
	let wrapErr = $.functionValue(async (err: $.GoError): globalThis.Promise<$.GoError> => {
		{
			let [errno, ok] = $.typeAssertTuple<syscall.Errno>(err, /* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
			if (ok) {
				err = os.NewSyscallError("connect", $.namedValueInterfaceValue<$.GoError>(errno, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)
			}
		}
		if (errors.Is($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<$.GoError>(syscall.EADDRINUSE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())!)) {
			return err
		}
		{
			let [terr, ok] = $.typeAssertTuple<any>(err, __goscriptStatic11())
			if (!ok || !(__goscriptAwait = (terr !== null && (terr as any).__isVarRef !== true && ((terr as any).__goValue === undefined || (terr as any).__goType?.charCodeAt(0) !== 42) ? (terr as any) : $.pointerValue<any>(terr)).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				// For consistency with the net implementation on other platforms,
				// if we don't need to preserve the Timeout-ness of err we should
				// wrap it in an AddrError. (Unfortunately we can't wrap errors
				// that convey structured information, because AddrError reduces
				// the wrapped Err to a flat string.)
				{
					let [, __goscriptShadow11] = $.typeAssertTuple<__goscript_net.AddrError | $.VarRef<__goscript_net.AddrError> | null>(err, /* @__PURE__ */ $.pointerType("net.AddrError"))
					if (!__goscriptShadow11) {
						err = $.interfaceValue<$.GoError>((await (async () => { const __goscriptLiteralField17 = (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); const __goscriptLiteralField18 = (__goscriptAwait = (raddr !== null && (raddr as any).__isVarRef !== true && ((raddr as any).__goValue === undefined || (raddr as any).__goType?.charCodeAt(0) !== 42) ? (raddr as Exclude<__goscript_sockaddr_posix.sockaddr, null>) : $.pointerValue<Exclude<__goscript_sockaddr_posix.sockaddr, null>>(raddr)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); return new __goscript_net.AddrError(false, __goscriptLiteralField17, __goscriptLiteralField18) })()), "*net.AddrError", /* @__PURE__ */ $.pointerType("net.AddrError"))
					}
				}
			}
		}
		return err
	}, __goscriptStatic10())

	if ((fd$ as __goscript_fd_fake.netFD).isConnected) {
		return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.EISCONN, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	}
	if ((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) != null) {
		return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.ETIMEDOUT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	}

	;(fd$ as __goscript_fd_fake.netFD).raddr = (await matchIPFamily((fd$ as __goscript_fd_fake.netFD).family, raddr) as __goscript_net.Addr | null)
	{
		let err = await validateResolvedAddr((fd$ as __goscript_fd_fake.netFD).net, (fd$ as __goscript_fd_fake.netFD).family, $.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>((fd$ as __goscript_fd_fake.netFD).raddr, "net.sockaddr"))
		if (err != null) {
			return wrapErr(err)
		}
	}

	{
		let err = await fakeNetFD.prototype.assignFakeAddr.call((fd$ as __goscript_fd_fake.netFD).fakeNetFD, laddr)
		if (err != null) {
			return wrapErr(err)
		}
	}
	$.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).queue = await newPacketQueue(65535)

	switch ((fd$ as __goscript_fd_fake.netFD).sotype) {
		case syscall.SOCK_DGRAM:
		{
			{
				let __goscriptTuple15: any = $.typeAssertTuple<__goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null>((fd$ as __goscript_fd_fake.netFD).laddr, /* @__PURE__ */ $.pointerType("net.UnixAddr"))
				let ua: __goscript_unixsock.UnixAddr | $.VarRef<__goscript_unixsock.UnixAddr> | null = __goscriptTuple15[0]
				let ok: boolean = __goscriptTuple15[1]
				if (!ok || (!$.stringEqual($.pointerValue<__goscript_unixsock.UnixAddr>(ua).Name, ""))) {
					$.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).fakeAddr.__goscriptAssign(await fakeAddr($.mustTypeAssert<__goscript_sockaddr_posix.sockaddr | null>((fd$ as __goscript_fd_fake.netFD).laddr, "net.sockaddr")))
					{
						let [, dup] = sockets.value.LoadOrStore($.structInterfaceValue(($.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).fakeAddr).clone(), "net.fakeSockAddr", "net.fakeSockAddr"), $.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
						if (dup) {
							return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.EADDRINUSE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
						}
					}
				}
			}
			;(fd$ as __goscript_fd_fake.netFD).isConnected = true
			return null
			break
		}
		case syscall.SOCK_STREAM:
		case syscall.SOCK_SEQPACKET:
		{
			break
		}
		default:
		{
			return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
			break
		}
	}

	let fa = await fakeAddr(raddr)
	let [lni, ok] = sockets.value.Load($.structInterfaceValue((fa).clone(), "net.fakeSockAddr", "net.fakeSockAddr"))
	if (!ok) {
		return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.ECONNREFUSED, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	}
	let ln = ((lni as any)?.__goType === "*net.netFD" && (lni as any).__goValue === undefined && (lni as any).__isTypedNil !== true ? ((lni as any) as __goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null) : $.mustTypeAssert<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>(lni, /* @__PURE__ */ $.pointerType("net.netFD")))
	let ln$: __goscript_fd_fake.netFD = ln == null ? $.pointerTarget<__goscript_fd_fake.netFD>(ln) : (ln as any).__isVarRef === true ? (ln as any).value : (ln as any).__goValue === undefined ? (ln as any) : $.pointerTarget<__goscript_fd_fake.netFD>(ln)
	if ((ln$ as __goscript_fd_fake.netFD).sotype != (fd$ as __goscript_fd_fake.netFD).sotype) {
		return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.EPROTOTYPE, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	}
	if ($.pointerValue<fakeNetFD>((ln$ as __goscript_fd_fake.netFD).fakeNetFD).incoming == null) {
		return wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.ECONNREFUSED, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	}

	let peer = new __goscript_fd_fake.netFD(false, undefined, (ln$ as __goscript_fd_fake.netFD).family, (ln$ as __goscript_fd_fake.netFD).sotype, true, (ln$ as __goscript_fd_fake.netFD).net, (ln$ as __goscript_fd_fake.netFD).laddr, (fd$ as __goscript_fd_fake.netFD).laddr)
	let peer$: __goscript_fd_fake.netFD = peer == null ? $.pointerTarget<__goscript_fd_fake.netFD>(peer) : (peer as any).__isVarRef === true ? (peer as any).value : (peer as any).__goValue === undefined ? (peer as any) : $.pointerTarget<__goscript_fd_fake.netFD>(peer);
	;(peer$ as __goscript_fd_fake.netFD).fakeNetFD = await newFakeNetFD(fd)
	$.pointerValue<fakeNetFD>((peer$ as __goscript_fd_fake.netFD).fakeNetFD).queue = await newPacketQueue(65535)
	__defer.defer(async () => { await (async () => {
		if (($.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).peer !== peer && !(($.pointerAliasesMade || ($.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).peer as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).peer, peer)))) {
			// Failed to connect; clean up.
			await (peer !== null && (peer as any).__isVarRef !== true && (peer as any).__goValue === undefined ? ((peer as any) as __goscript_fd_fake.netFD).Close() : __goscript_fd_fake.netFD.prototype.Close.call(peer))
		}
	})() })

	let incoming: $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null> = null! as $.Slice<__goscript_fd_fake.netFD | $.VarRef<__goscript_fd_fake.netFD> | null>
	const __goscriptSelect9 = await $.selectStatement([[((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null)], [$.pointerValue<fakeNetFD>((ln$ as __goscript_fd_fake.netFD).fakeNetFD).incomingEmpty], [$.pointerValue<fakeNetFD>((ln$ as __goscript_fd_fake.netFD).fakeNetFD).incoming]])
	switch (__goscriptSelect9.id) {
		case 0:
		{
			return await wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.ETIMEDOUT, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
			break
		}
		case 1:
		{
			ok = __goscriptSelect9.value
			break
		}
		default:
		{
			incoming = __goscriptSelect9.value
			ok = __goscriptSelect9.ok
			break
		}
	}
	if (!ok) {
		return await wrapErr($.namedValueInterfaceValue<$.GoError>(syscall.ECONNREFUSED, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	}

	;(fd$ as __goscript_fd_fake.netFD).isConnected = true
	$.pointerValue<fakeNetFD>((fd$ as __goscript_fd_fake.netFD).fakeNetFD).peer = peer
	$.pointerValue<fakeNetFD>((peer$ as __goscript_fd_fake.netFD).fakeNetFD).peer = fd

	incoming = $.appendOne(incoming, peer, $.appendZeros.nil)
	if ($.sliceLen(incoming) >= __goscript_net.listenerBacklog()) {
		await $.chanSend($.pointerValue<fakeNetFD>((ln$ as __goscript_fd_fake.netFD).fakeNetFD).incomingFull, incoming)
	} else {
		await $.chanSend($.pointerValue<fakeNetFD>((ln$ as __goscript_fd_fake.netFD).fakeNetFD).incoming, incoming)
	}
	return null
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
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.IP")], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.IP")], results: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.IP")] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType("net.TCPAddr"), /* @__PURE__ */ $.pointerType("net.UDPAddr")]))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "net.deadlineTimer", zero: () => new deadlineTimer(true) }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (({ kind: $.TypeKind.Function, params: ["net.sockaddr"], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (({ kind: $.TypeKind.Function, params: ["error"], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Timeout", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("bool") }] }] })
}

var __goscriptAwait: any
