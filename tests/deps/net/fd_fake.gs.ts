// Generated file based on fd_fake.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as poll from "@goscript/internal/poll/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as time from "@goscript/time/index.js"
import * as os from "@goscript/os/index.js"
import * as syscall from "@goscript/syscall/index.js"
import type * as netip from "@goscript/net/netip/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as __goscript_error_posix from "./error_posix.gs.ts"
import type * as __goscript_fd_js from "./fd_js.gs.ts"
import type * as __goscript_ip from "./ip.gs.ts"
import * as __goscript_iprawsock_posix from "./iprawsock_posix.gs.ts"
import type * as __goscript_net from "./net.gs.ts"
import * as __goscript_net_fake from "./net_fake.gs.ts"
import type * as __goscript_sockaddr_posix from "./sockaddr_posix.gs.ts"
import * as __goscript_tcpsock from "./tcpsock.gs.ts"
import * as __goscript_tcpsock_posix from "./tcpsock_posix.gs.ts"
import * as __goscript_udpsock from "./udpsock.gs.ts"
import * as __goscript_udpsock_posix from "./udpsock_posix.gs.ts"
import * as __goscript_unixsock_posix from "./unixsock_posix.gs.ts"
import "@goscript/time/index.js"
import "@goscript/syscall/index.js"
import "@goscript/sync/atomic/index.js"
import "./iprawsock_posix.gs.ts"
import "./net_fake.gs.ts"
import "./tcpsock_posix.gs.ts"
import "./udpsock_posix.gs.ts"
import "./unixsock_posix.gs.ts"

export class netFD {
	public declare pfd: poll.FD

	// immutable until Close
	public declare family: number

	public declare sotype: number

	public declare isConnected: boolean

	public declare net: string

	public declare laddr: __goscript_net.Addr | null

	public declare raddr: __goscript_net.Addr | null

	public declare fakeNetFD: __goscript_net_fake.fakeNetFD | $.VarRef<__goscript_net_fake.fakeNetFD> | null

	constructor(__goscriptValue?: boolean, pfd$?: poll.FD, family$?: number, sotype$?: number, isConnected$?: boolean, net$?: string, laddr$?: __goscript_net.Addr | null, raddr$?: __goscript_net.Addr | null, fakeNetFD$?: __goscript_net_fake.fakeNetFD | $.VarRef<__goscript_net_fake.fakeNetFD> | null) {
		this.pfd = pfd$ ?? new poll.FD(true)
		this.family = family$ ?? 0
		this.sotype = sotype$ ?? 0
		this.isConnected = isConnected$ ?? false
		this.net = net$ ?? ""
		this.laddr = laddr$ ?? (null! as __goscript_net.Addr | null)
		this.raddr = raddr$ ?? (null! as __goscript_net.Addr | null)
		this.fakeNetFD = fakeNetFD$ ?? (null! as __goscript_net_fake.fakeNetFD | $.VarRef<__goscript_net_fake.fakeNetFD> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): netFD {
		return new netFD(true, this.pfd.clone(), this.family, this.sotype, this.isConnected, this.net, this.laddr, this.raddr, this.fakeNetFD)
	}

	public __goscriptAssign(source: netFD): this {
		this.pfd.__goscriptAssign(source.pfd)
		this.family = source.family
		this.sotype = source.sotype
		this.isConnected = source.isConnected
		this.net = source.net
		this.laddr = $.assignFieldValue(this.laddr, source.laddr)
		this.raddr = $.assignFieldValue(this.raddr, source.raddr)
		this.fakeNetFD = source.fakeNetFD
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.Close.call((fd$ as netFD).fakeNetFD)
		}
		// TODO Replace with runtime.AddCleanup.
		runtime.SetFinalizer($.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")), null)
		return (fd$ as netFD).pfd.Close()
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.Read.call((fd$ as netFD).fakeNetFD, p)
		}
		let __goscriptTuple0: any = await poll.FD.prototype.Read.call($.fieldRef($.pointedPart<netFD>(fd), "pfd"), p)
		n = __goscriptTuple0[0]
		err = __goscriptTuple0[1]
		runtime.KeepAlive($.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		return [n, __goscript_error_posix.wrapSyscallError("fd_read", err)]
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.SetDeadline.call((fd$ as netFD).fakeNetFD, t)
		}
		return (fd$ as netFD).pfd.SetDeadline(t)
	}

	public async SetReadDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.SetReadDeadline.call((fd$ as netFD).fakeNetFD, t)
		}
		return (fd$ as netFD).pfd.SetReadDeadline(t)
	}

	public async SetWriteDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.SetWriteDeadline.call((fd$ as netFD).fakeNetFD, t)
		}
		return (fd$ as netFD).pfd.SetWriteDeadline(t)
	}

	public async Write(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		let nn = 0
		let err: $.GoError = null! as $.GoError
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.Write.call((fd$ as netFD).fakeNetFD, p)
		}
		let __goscriptTuple1: any = await poll.FD.prototype.Write.call($.fieldRef($.pointedPart<netFD>(fd), "pfd"), p)
		nn = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		runtime.KeepAlive($.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		return [nn, __goscript_error_posix.wrapSyscallError("fd_write", err)]
	}

	public async accept(): globalThis.Promise<[netFD | $.VarRef<netFD> | null, $.GoError]> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		let netfd: netFD | $.VarRef<netFD> | null = null! as netFD | $.VarRef<netFD> | null
		let err: $.GoError = null! as $.GoError
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.accept.call((fd$ as netFD).fakeNetFD, (fd$ as netFD).laddr)
		}
		let __goscriptTuple2: any = await poll.FD.prototype.Accept.call($.fieldRef($.pointedPart<netFD>(fd), "pfd"))
		let d: number = __goscriptTuple2[0]
		let errcall: string = __goscriptTuple2[2]
		err = __goscriptTuple2[3]
		if (err != null) {
			if (!$.stringEqual(errcall, "")) {
				err = __goscript_error_posix.wrapSyscallError(errcall, err)
			}
			return [null, err]
		}
		netfd = newFD("tcp", d)
		{
			err = (netfd !== null && (netfd as any).__isVarRef !== true && (netfd as any).__goValue === undefined ? ((netfd as any) as netFD).init() : netFD.prototype.init.call(netfd))
			if (err != null) {
				await (netfd !== null && (netfd as any).__isVarRef !== true && (netfd as any).__goValue === undefined ? ((netfd as any) as netFD).Close() : netFD.prototype.Close.call(netfd))
				return [null, err]
			}
		}
		return [netfd, null]
	}

	public addrFunc(): ((_p0: syscall.Sockaddr | null) => __goscript_net.Addr | null | globalThis.Promise<__goscript_net.Addr | null>) | null {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		switch ((fd$ as netFD).family) {
			case syscall.AF_INET:
			case syscall.AF_INET6:
			{
				switch ((fd$ as netFD).sotype) {
					case syscall.SOCK_STREAM:
					{
						return __goscript_tcpsock_posix.sockaddrToTCP
						break
					}
					case syscall.SOCK_DGRAM:
					{
						return __goscript_udpsock_posix.sockaddrToUDP
						break
					}
					case syscall.SOCK_RAW:
					{
						return __goscript_iprawsock_posix.sockaddrToIP
						break
					}
				}
				break
			}
			case syscall.AF_UNIX:
			{
				switch ((fd$ as netFD).sotype) {
					case syscall.SOCK_STREAM:
					{
						return __goscript_unixsock_posix.sockaddrToUnix
						break
					}
					case syscall.SOCK_DGRAM:
					{
						return __goscript_unixsock_posix.sockaddrToUnixgram
						break
					}
					case syscall.SOCK_SEQPACKET:
					{
						return __goscript_unixsock_posix.sockaddrToUnixpacket
						break
					}
				}
				break
			}
		}
		return $.functionValue((_p0: syscall.Sockaddr | null): __goscript_net.Addr | null => {
			return null
		}, __goscriptStatic0())
	}

	public async closeRead(): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.closeRead.call((fd$ as netFD).fakeNetFD)
		}
		return os.NewSyscallError("closeRead", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())!)
	}

	public async closeWrite(): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return __goscript_net_fake.fakeNetFD.prototype.closeWrite.call((fd$ as netFD).fakeNetFD)
		}
		return os.NewSyscallError("closeRead", $.namedValueInterfaceValue<$.GoError>(syscall.ENOTSUP, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())!)
	}

	public init(): $.GoError {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		return poll.FD.prototype.Init.call($.fieldRef($.pointedPart<netFD>(fd), "pfd"), (fd$ as netFD).net, true)
	}

	public name(): string {
		const fd: netFD | $.VarRef<netFD> | null = this;
		return "unknown"
	}

	public setAddr(laddr: __goscript_net.Addr | null, raddr: __goscript_net.Addr | null): void {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd);
		;(fd$ as netFD).laddr = laddr;
		;(fd$ as netFD).raddr = raddr
		// TODO Replace with runtime.AddCleanup.
		runtime.SetFinalizer($.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")), $.interfaceValue($.functionValue(async (fd: netFD | $.VarRef<netFD> | null): globalThis.Promise<$.GoError> => await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as netFD).Close() : netFD.prototype.Close.call(fd)), __goscriptStatic4()), "func(*net.netFD) error", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("net.netFD")], results: ["error"] } as $.FunctionTypeInfo)))
	}

	public async shutdown(how: number): globalThis.Promise<$.GoError> {
		const fd: netFD | $.VarRef<netFD> | null = this;
		const fd$: netFD = fd == null ? $.pointerTarget<netFD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<netFD>(fd)
		if ((fd$ as netFD).fakeNetFD != null) {
			return null
		}
		let err = await poll.FD.prototype.Shutdown.call($.fieldRef($.pointedPart<netFD>(fd), "pfd"), how)
		runtime.KeepAlive($.interfaceValue(fd, "*net.netFD", /* @__PURE__ */ $.pointerType("net.netFD")))
		return __goscript_error_posix.wrapSyscallError("shutdown", err)
	}

	public async assignFakeAddr(addr: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).assignFakeAddr(addr)
	}

	public dup(): any {
		return $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).dup()
	}

	public async readFrom(p: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).readFrom(p)
	}

	public async readFromInet4(p: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).readFromInet4(p, sa)
	}

	public async readFromInet6(p: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).readFromInet6(p, sa)
	}

	public async readMsg(p: any, oob: any, flags: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).readMsg(p, oob, flags)
	}

	public async readMsgInet4(p: any, oob: any, flags: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).readMsgInet4(p, oob, flags, sa)
	}

	public async readMsgInet6(p: any, oob: any, flags: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).readMsgInet6(p, oob, flags, sa)
	}

	public async setLinger(sec: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).setLinger(sec)
	}

	public async setReadBuffer(bytes: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).setReadBuffer(bytes)
	}

	public setWriteBuffer(bytes: any): any {
		return $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).setWriteBuffer(bytes)
	}

	public async writeMsg(p: any, oob: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).writeMsg(p, oob, sa)
	}

	public async writeMsgInet4(p: any, oob: any, sa4: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).writeMsgInet4(p, oob, sa4)
	}

	public async writeMsgInet6(p: any, oob: any, sa6: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).writeMsgInet6(p, oob, sa6)
	}

	public async writeTo(p: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).writeTo(p, sa)
	}

	public async writeToInet4(p: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).writeToInet4(p, sa)
	}

	public async writeToInet6(p: any, sa: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_net_fake.fakeNetFD>(this.fakeNetFD).writeToInet6(p, sa)
	}

	static __typeInfo = $.registerStructType(
		"net.netFD",
		() => new netFD(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "accept", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("net.netFD") }, { type: "error" }], pointerReceiver: true }, { name: "addrFunc", args: [], returns: [{ type: ({ kind: $.TypeKind.Function, params: ["syscall.Sockaddr"], results: ["net.Addr"] } as $.FunctionTypeInfo) }], pointerReceiver: true }, { name: "closeRead", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "closeWrite", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "init", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "name", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "setAddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "shutdown", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "assignFakeAddr", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "dup", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("os.File") }, { type: "error" }] }, { name: "readFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: "error" }] }, { name: "readFromInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "readFromInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "readMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: "error" }] }, { name: "readMsgInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "readMsgInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "setLinger", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "setReadBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "setWriteBuffer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "writeMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "writeMsgInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "writeMsgInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "writeTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "writeToInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "writeToInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		netFD,
		() => [{ name: "pfd", key: "pfd", type: "poll.FD" }, { name: "family", key: "family", type: /* @__PURE__ */ $.basicType("int") }, { name: "sotype", key: "sotype", type: /* @__PURE__ */ $.basicType("int") }, { name: "isConnected", key: "isConnected", type: /* @__PURE__ */ $.basicType("bool") }, { name: "net", key: "net", type: /* @__PURE__ */ $.basicType("string") }, { name: "laddr", key: "laddr", type: "net.Addr" }, { name: "raddr", key: "raddr", type: "net.Addr" }, { name: "fakeNetFD", key: "fakeNetFD", type: /* @__PURE__ */ $.pointerType("net.fakeNetFD"), anonymous: true }]
	)
}

export class unknownAddr {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): unknownAddr {
		return new unknownAddr(true)
	}

	public __goscriptAssign(source: unknownAddr): this {
		return this
	}

	public Network(): string {
		return "unknown"
	}

	public String(): string {
		return "unknown"
	}

	static __typeInfo = $.registerStructType(
		"net.unknownAddr",
		() => new unknownAddr(),
		() => [{ name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		unknownAddr
	)
}

export const readSyscallName: string = "fd_read"

export const writeSyscallName: string = "fd_write"

export function newFD(net: string, sysfd: number): netFD | $.VarRef<netFD> | null {
	return newPollFD(net, new poll.FD(true, undefined, sysfd, undefined, undefined, undefined, undefined, true, true))
}

export function newPollFD(net: string, pfd: poll.FD): netFD | $.VarRef<netFD> | null {
	let laddr: __goscript_net.Addr | null = null! as __goscript_net.Addr | null
	let raddr: __goscript_net.Addr | null = null! as __goscript_net.Addr | null
	// WASI preview 1 does not have functions like getsockname/getpeername,
	// so we cannot get access to the underlying IP address used by connections.
	//
	// However, listeners created by FileListener are of type *TCPListener,
	// which can be asserted by a Go program. The (*TCPListener).Addr method
	// documents that the returned value will be of type *TCPAddr, we satisfy
	// the documented behavior by creating addresses of the expected type here.
	switch (net) {
		case "tcp":
		{
			laddr = $.interfaceValue<__goscript_net.Addr | null>(new __goscript_tcpsock.TCPAddr(), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
			raddr = $.interfaceValue<__goscript_net.Addr | null>(new __goscript_tcpsock.TCPAddr(), "*net.TCPAddr", /* @__PURE__ */ $.pointerType("net.TCPAddr"))
			break
		}
		case "udp":
		{
			laddr = $.interfaceValue<__goscript_net.Addr | null>(new __goscript_udpsock.UDPAddr(), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
			raddr = $.interfaceValue<__goscript_net.Addr | null>(new __goscript_udpsock.UDPAddr(), "*net.UDPAddr", /* @__PURE__ */ $.pointerType("net.UDPAddr"))
			break
		}
		default:
		{
			laddr = $.structInterfaceValue<__goscript_net.Addr | null>(new unknownAddr(true), "net.unknownAddr", "net.unknownAddr")
			raddr = $.structInterfaceValue<__goscript_net.Addr | null>(new unknownAddr(true), "net.unknownAddr", "net.unknownAddr")
			break
		}
	}
	return new netFD(false, (pfd).clone(), undefined, undefined, undefined, net, laddr, raddr)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: ["syscall.Sockaddr"], results: ["net.Addr"] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["target", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("net.netFD")], results: ["error"] } as $.FunctionTypeInfo))
}
