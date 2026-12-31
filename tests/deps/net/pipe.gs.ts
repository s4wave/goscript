// Generated file based on pipe.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import * as __goscript_net from "./net.gs.ts"
import "@goscript/io/index.js"
import "@goscript/os/index.js"

export class pipeDeadline {
	public declare mu: sync.Mutex

	public declare timer: time.Timer | $.VarRef<time.Timer> | null

	public declare cancel: $.Channel<{}> | null

	constructor(__goscriptValue?: boolean, mu$?: sync.Mutex, timer$?: time.Timer | $.VarRef<time.Timer> | null, cancel$?: $.Channel<{}> | null) {
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.timer = timer$ ?? (null! as time.Timer | $.VarRef<time.Timer> | null)
		this.cancel = cancel$ ?? (null! as $.Channel<{}> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pipeDeadline {
		return new pipeDeadline(true, $.markAsStructValue($.cloneStructValue(this.mu)), this.timer, this.cancel)
	}

	public __goscriptAssign(source: pipeDeadline): this {
		$.assignStruct(this.mu, source.mu)
		this.timer = source.timer
		this.cancel = source.cancel
		return this
	}

	public async ["set"](t: time.Time): globalThis.Promise<void> {
		const d: pipeDeadline | $.VarRef<pipeDeadline> | null = this;
		using __defer = new $.DisposableStack()
		const d$: pipeDeadline = d == null ? $.pointerTarget<pipeDeadline>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<pipeDeadline>(d)
		await (d$ as pipeDeadline).mu.Lock()
		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef($.unsafePointer($.pointedPart<pipeDeadline>(d), __goscriptStatic0()), "mu")), __goscriptStatic1(), "sync.(*Mutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee0() })

		if (((d$ as pipeDeadline).timer != null) && !time.Timer.prototype.Stop.call($.pointerValue<time.Timer>((d$ as pipeDeadline).timer))) {
			await $.chanRecv((d$ as pipeDeadline).cancel)
		}
		;(d$ as pipeDeadline).timer = null

		// Time is zero, then there is no deadline.
		let closed = await isClosedChan((d$ as pipeDeadline).cancel)
		if ($.markAsStructValue($.cloneStructValue(t)).IsZero()) {
			if (closed) {
				;(d$ as pipeDeadline).cancel = $.makeChannel<{}>(0, {}, "both")
			}
			return
		}

		// Time in the future, setup a timer to cancel in the future.
		{
			let dur = time.Until($.markAsStructValue($.cloneStructValue(t)))
			if (dur > 0n) {
				if (closed) {
					;(d$ as pipeDeadline).cancel = $.makeChannel<{}>(0, {}, "both")
				}
				;(d$ as pipeDeadline).timer = time.AfterFunc(dur, $.functionValue(() => {
					$.closeChannel((d$ as pipeDeadline).cancel)
				}, __goscriptStatic1()))
				return
			}
		}

		// Time in the past, so close immediately.
		if (!closed) {
			$.closeChannel((d$ as pipeDeadline).cancel)
		}
	}

	public async wait(): globalThis.Promise<$.Channel<{}> | null> {
		const d: pipeDeadline | $.VarRef<pipeDeadline> | null = this;
		using __defer = new $.DisposableStack()
		const d$: pipeDeadline = d == null ? $.pointerTarget<pipeDeadline>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<pipeDeadline>(d)
		await (d$ as pipeDeadline).mu.Lock()
		const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef($.unsafePointer($.pointedPart<pipeDeadline>(d), __goscriptStatic0()), "mu")), __goscriptStatic1(), "sync.(*Mutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee1() })
		return (d$ as pipeDeadline).cancel
	}

	static __typeInfo = $.registerStructType(
		"net.pipeDeadline",
		() => new pipeDeadline(),
		() => [{ name: "set", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "wait", args: [], returns: [{ type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both") }], pointerReceiver: true }],
		pipeDeadline,
		() => [{ name: "mu", key: "mu", type: "sync.Mutex", goSize: [8, 4] }, { name: "timer", key: "timer", type: /* @__PURE__ */ $.pointerType("time.Timer") }, { name: "cancel", key: "cancel", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both") }]
	)
}

export class pipeAddr {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pipeAddr {
		return new pipeAddr(true)
	}

	public __goscriptAssign(source: pipeAddr): this {
		return this
	}

	public Network(): string {
		return "pipe"
	}

	public String(): string {
		return "pipe"
	}

	static __typeInfo = $.registerStructType(
		"net.pipeAddr",
		() => new pipeAddr(),
		() => [{ name: "Network", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		pipeAddr
	)
}

export class pipe {
	public declare wrMu: sync.Mutex

	// Used by local Read to interact with remote Write.
	// Successful receive on rdRx is always followed by send on rdTx.
	public declare rdRx: $.Channel<$.Slice<number>> | null

	public declare rdTx: $.Channel<number> | null

	// Used by local Write to interact with remote Read.
	// Successful send on wrTx is always followed by receive on wrRx.
	public declare wrTx: $.Channel<$.Slice<number>> | null

	public declare wrRx: $.Channel<number> | null

	public declare once: sync.Once

	public declare localDone: $.Channel<{}> | null

	public declare remoteDone: $.Channel<{}> | null

	public declare readDeadline: pipeDeadline

	public declare writeDeadline: pipeDeadline

	constructor(__goscriptValue?: boolean, wrMu$?: sync.Mutex, rdRx$?: $.Channel<$.Slice<number>> | null, rdTx$?: $.Channel<number> | null, wrTx$?: $.Channel<$.Slice<number>> | null, wrRx$?: $.Channel<number> | null, once$?: sync.Once, localDone$?: $.Channel<{}> | null, remoteDone$?: $.Channel<{}> | null, readDeadline$?: pipeDeadline, writeDeadline$?: pipeDeadline) {
		this.wrMu = wrMu$ ?? $.markAsStructValue(new sync.Mutex())
		this.rdRx = rdRx$ ?? (null! as $.Channel<$.Slice<number>> | null)
		this.rdTx = rdTx$ ?? (null! as $.Channel<number> | null)
		this.wrTx = wrTx$ ?? (null! as $.Channel<$.Slice<number>> | null)
		this.wrRx = wrRx$ ?? (null! as $.Channel<number> | null)
		this.once = once$ ?? $.markAsStructValue(new sync.Once())
		this.localDone = localDone$ ?? (null! as $.Channel<{}> | null)
		this.remoteDone = remoteDone$ ?? (null! as $.Channel<{}> | null)
		this.readDeadline = readDeadline$ ?? new pipeDeadline(true)
		this.writeDeadline = writeDeadline$ ?? new pipeDeadline(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pipe {
		return new pipe(true, $.markAsStructValue($.cloneStructValue(this.wrMu)), this.rdRx, this.rdTx, this.wrTx, this.wrRx, $.markAsStructValue($.cloneStructValue(this.once)), this.localDone, this.remoteDone, this.readDeadline.clone(), this.writeDeadline.clone())
	}

	public __goscriptAssign(source: pipe): this {
		$.assignStruct(this.wrMu, source.wrMu)
		this.rdRx = source.rdRx
		this.rdTx = source.rdTx
		this.wrTx = source.wrTx
		this.wrRx = source.wrRx
		$.assignStruct(this.once, source.once)
		this.localDone = source.localDone
		this.remoteDone = source.remoteDone
		this.readDeadline.__goscriptAssign(source.readDeadline)
		this.writeDeadline.__goscriptAssign(source.writeDeadline)
		return this
	}

	public Close(): $.GoError {
		const p: pipe | $.VarRef<pipe> | null = this;
		const p$: pipe = p == null ? $.pointerTarget<pipe>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pipe>(p)
		void (p$ as pipe).once.Do($.functionValue(() => {
			$.closeChannel((p$ as pipe).localDone)
		}, __goscriptStatic1()))
		return null
	}

	public LocalAddr(): __goscript_net.Addr | null {
		return $.structInterfaceValue<__goscript_net.Addr | null>(new pipeAddr(true), "net.pipeAddr", "net.pipeAddr")
	}

	public async Read(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const p: pipe | $.VarRef<pipe> | null = this;
		let [n, err] = await (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as pipe).read(b) : pipe.prototype.read.call(p, b))
		if (((err != null) && (!$.comparableEqual(err, io.EOF))) && (!$.comparableEqual(err, io.ErrClosedPipe))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "read", "pipe", undefined, undefined, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public RemoteAddr(): __goscript_net.Addr | null {
		return $.structInterfaceValue<__goscript_net.Addr | null>(new pipeAddr(true), "net.pipeAddr", "net.pipeAddr")
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const p: pipe | $.VarRef<pipe> | null = this;
		const p$: pipe = p == null ? $.pointerTarget<pipe>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pipe>(p)
		if (await isClosedChan((p$ as pipe).localDone) || await isClosedChan((p$ as pipe).remoteDone)) {
			return io.ErrClosedPipe
		}
		await pipeDeadline.prototype["set"].call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "readDeadline"), t)
		await pipeDeadline.prototype["set"].call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "writeDeadline"), t)
		return null
	}

	public async SetReadDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const p: pipe | $.VarRef<pipe> | null = this;
		const p$: pipe = p == null ? $.pointerTarget<pipe>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pipe>(p)
		if (await isClosedChan((p$ as pipe).localDone) || await isClosedChan((p$ as pipe).remoteDone)) {
			return io.ErrClosedPipe
		}
		await pipeDeadline.prototype["set"].call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "readDeadline"), t)
		return null
	}

	public async SetWriteDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const p: pipe | $.VarRef<pipe> | null = this;
		const p$: pipe = p == null ? $.pointerTarget<pipe>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pipe>(p)
		if (await isClosedChan((p$ as pipe).localDone) || await isClosedChan((p$ as pipe).remoteDone)) {
			return io.ErrClosedPipe
		}
		await pipeDeadline.prototype["set"].call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "writeDeadline"), t)
		return null
	}

	public async Write(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const p: pipe | $.VarRef<pipe> | null = this;
		let [n, err] = await (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as pipe).write(b) : pipe.prototype.write.call(p, b))
		if ((err != null) && (!$.comparableEqual(err, io.ErrClosedPipe))) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "write", "pipe", undefined, undefined, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [n, err]
	}

	public async read(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const p: pipe | $.VarRef<pipe> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const p$: pipe = p == null ? $.pointerTarget<pipe>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pipe>(p)
		switch ((true as boolean)) {
			case await isClosedChan((p$ as pipe).localDone):
			{
				return [0, io.ErrClosedPipe]
				break
			}
			case await isClosedChan((p$ as pipe).remoteDone):
			{
				return [0, io.EOF]
				break
			}
			case await isClosedChan(await pipeDeadline.prototype.wait.call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "readDeadline"))):
			{
				return [0, os.ErrDeadlineExceeded]
				break
			}
		}

		const __goscriptSelect1 = await $.selectStatement([[(p$ as pipe).rdRx], [(p$ as pipe).localDone], [(p$ as pipe).remoteDone], [await pipeDeadline.prototype.wait.call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "readDeadline"))]])
		switch (__goscriptSelect1.id) {
			case 0:
			{
				let bw = __goscriptSelect1.value
				let nr = $.copy(b, bw)
				await $.chanSend((p$ as pipe).rdTx, nr)
				return [nr, null]
				break
			}
			case 1:
			{
				return [0, io.ErrClosedPipe]
				break
			}
			case 2:
			{
				return [0, io.EOF]
				break
			}
			default:
			{
				return [0, os.ErrDeadlineExceeded]
				break
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async write(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const p: pipe | $.VarRef<pipe> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		using __defer = new $.DisposableStack()
		const p$: pipe = p == null ? $.pointerTarget<pipe>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pipe>(p)
		switch ((true as boolean)) {
			case await isClosedChan((p$ as pipe).localDone):
			{
				return [0, io.ErrClosedPipe]
				break
			}
			case await isClosedChan((p$ as pipe).remoteDone):
			{
				return [0, io.ErrClosedPipe]
				break
			}
			case await isClosedChan(await pipeDeadline.prototype.wait.call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "writeDeadline"))):
			{
				return [0, os.ErrDeadlineExceeded]
				break
			}
		}

		await (p$ as pipe).wrMu.Lock()
		const __goscriptDeferCallee2 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "wrMu")), __goscriptStatic1(), "sync.(*Mutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee2() })
		for (let once = true; once || ($.sliceLen(b) > 0); once = false) {
			const __goscriptSelect2 = await $.selectStatement([[(p$ as pipe).wrTx, b], [(p$ as pipe).localDone], [(p$ as pipe).remoteDone], [await pipeDeadline.prototype.wait.call($.fieldRef($.unsafePointer($.pointedPart<pipe>(p), __goscriptStatic2()), "writeDeadline"))]])
			switch (__goscriptSelect2.id) {
				case 0:
				{
					let nw: number = await $.chanRecv((p$ as pipe).wrRx)
					b = $.goSlice(b, nw, undefined)
					n += nw
					break
				}
				case 1:
				{
					const __goscriptReturn0: [number, $.GoError] = [n, io.ErrClosedPipe]
					n = __goscriptReturn0[0]
					err = __goscriptReturn0[1]
					await __defer.dispose()
					return [n, err]
					break
				}
				case 2:
				{
					const __goscriptReturn1: [number, $.GoError] = [n, io.ErrClosedPipe]
					n = __goscriptReturn1[0]
					err = __goscriptReturn1[1]
					await __defer.dispose()
					return [n, err]
					break
				}
				default:
				{
					const __goscriptReturn2: [number, $.GoError] = [n, os.ErrDeadlineExceeded]
					n = __goscriptReturn2[0]
					err = __goscriptReturn2[1]
					await __defer.dispose()
					return [n, err]
					break
				}
			}
		}
		const __goscriptReturn3: [number, $.GoError] = [n, null]
		n = __goscriptReturn3[0]
		err = __goscriptReturn3[1]
		await __defer.dispose()
		return [n, err]
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"net.pipe",
		() => new pipe(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "LocalAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RemoteAddr", args: [], returns: [{ type: "net.Addr" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		pipe,
		() => [{ name: "wrMu", key: "wrMu", type: "sync.Mutex", goSize: [8, 4] }, { name: "rdRx", key: "rdRx", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "receive") }, { name: "rdTx", key: "rdTx", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "send") }, { name: "wrTx", key: "wrTx", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "send") }, { name: "wrRx", key: "wrRx", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive") }, { name: "once", key: "once", type: "sync.Once", goSize: [12, 4] }, { name: "localDone", key: "localDone", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both") }, { name: "remoteDone", key: "remoteDone", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive") }, { name: "readDeadline", key: "readDeadline", type: "net.pipeDeadline" }, { name: "writeDeadline", key: "writeDeadline", type: "net.pipeDeadline" }]
	)
}

export function makePipeDeadline(): pipeDeadline {
	return new pipeDeadline(true, undefined, undefined, $.makeChannel<{}>(0, {}, "both"))
}

export async function isClosedChan(c: $.Channel<{}> | null): globalThis.Promise<boolean> {
	const __goscriptSelect0 = await $.selectStatement([[c]], true)
	switch (__goscriptSelect0.id) {
		case 0:
		{
			return true
			break
		}
		default:
		{
			return false
			break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export function Pipe(): [__goscript_net.Conn | null, __goscript_net.Conn | null] {
	let cb1 = $.makeChannel<$.Slice<number>>(0, null! as $.Slice<number>, "both")
	let cb2 = $.makeChannel<$.Slice<number>>(0, null! as $.Slice<number>, "both")
	let cn1 = $.makeChannel<number>(0, 0, "both")
	let cn2 = $.makeChannel<number>(0, 0, "both")
	let done1 = $.makeChannel<{}>(0, {}, "both")
	let done2 = $.makeChannel<{}>(0, {}, "both")

	let p1 = (() => { const __goscriptLiteralField0 = makePipeDeadline(); const __goscriptLiteralField1 = makePipeDeadline(); return new pipe(false, undefined, cb1, cn1, cb2, cn2, undefined, done1, done2, __goscriptLiteralField0, __goscriptLiteralField1) })()
	let p2 = (() => { const __goscriptLiteralField2 = makePipeDeadline(); const __goscriptLiteralField3 = makePipeDeadline(); return new pipe(false, undefined, cb2, cn2, cb1, cn1, undefined, done2, done1, __goscriptLiteralField2, __goscriptLiteralField3) })()
	return [$.interfaceValue<__goscript_net.Conn | null>(p1, "*net.pipe", /* @__PURE__ */ $.pointerType("net.pipe")), $.interfaceValue<__goscript_net.Conn | null>(p2, "*net.pipe", /* @__PURE__ */ $.pointerType("net.pipe"))]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 24, align: 8, kind: "struct", create: () => new pipeDeadline(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "timer", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "cancel", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 120, align: 8, kind: "struct", create: () => new pipe(), fields: [{ key: "wrMu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "rdRx", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "rdTx", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "wrTx", offset: 24, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "wrRx", offset: 32, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "once", offset: 40, layout: { size: 12, align: 4, kind: "reference", reference: "sync.Once" } }, { key: "localDone", offset: 56, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "remoteDone", offset: 64, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }, { key: "readDeadline", offset: 72, layout: { size: 24, align: 8, kind: "struct", create: () => new pipeDeadline(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "timer", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "cancel", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }] } }, { key: "writeDeadline", offset: 96, layout: { size: 24, align: 8, kind: "struct", create: () => new pipeDeadline(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "timer", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "cancel", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "chan" } }] } }] })
}
