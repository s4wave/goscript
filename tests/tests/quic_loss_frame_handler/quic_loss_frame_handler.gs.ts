// Generated file based on quic_loss_frame_handler.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type wireFrame = {
	Write(): void
}

$.registerInterfaceType(
	"main.wireFrame",
	null,
	() => [{ name: "Write", args: [], returns: [] }]
);

export type FrameHandler = {
	OnAcked(_p0: wireFrame | null): void
	OnLost(_p0: wireFrame | null): void
}

$.registerInterfaceType(
	"main.FrameHandler",
	null,
	() => [{ name: "OnAcked", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }, { name: "OnLost", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }]
);

export class pingFrame {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pingFrame {
		return new pingFrame(true)
	}

	public __goscriptAssign(source: pingFrame): this {
		return this
	}

	public Write(): void {
	}

	static __typeInfo = $.registerStructType(
		"main.pingFrame",
		() => new pingFrame(),
		() => [{ name: "Write", args: [], returns: [] }],
		pingFrame
	)
}

export class Frame {
	public declare Frame: wireFrame | null

	public declare Handler: FrameHandler | null

	constructor(__goscriptValue?: boolean, Frame$?: wireFrame | null, Handler$?: FrameHandler | null) {
		this.Frame = Frame$ ?? (null! as wireFrame | null)
		this.Handler = Handler$ ?? (null! as FrameHandler | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Frame {
		return new Frame(true, this.Frame, this.Handler)
	}

	public __goscriptAssign(source: Frame): this {
		this.Frame = $.assignFieldValue(this.Frame, source.Frame)
		this.Handler = $.assignFieldValue(this.Handler, source.Handler)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Frame",
		() => new Frame(),
		[],
		Frame,
		() => [{ name: "Frame", key: "Frame", type: "main.wireFrame" }, { name: "Handler", key: "Handler", type: "main.FrameHandler" }]
	)
}

export class packet {
	public declare Frames: $.Slice<Frame>

	constructor(__goscriptValue?: boolean, Frames$?: $.Slice<Frame>) {
		this.Frames = Frames$ ?? (null! as $.Slice<Frame>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): packet {
		return new packet(true, this.Frames)
	}

	public __goscriptAssign(source: packet): this {
		this.Frames = source.Frames
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.packet",
		() => new packet(),
		[],
		packet,
		() => [{ name: "Frames", key: "Frames", type: /* @__PURE__ */ $.sliceType("main.Frame") }]
	)
}

export class retransmissionQueue {
	public declare lost: number

	constructor(__goscriptValue?: boolean, lost$?: number) {
		this.lost = lost$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): retransmissionQueue {
		return new retransmissionQueue(true, this.lost)
	}

	public __goscriptAssign(source: retransmissionQueue): this {
		this.lost = source.lost
		return this
	}

	public AppDataAckHandler(): FrameHandler | null {
		const q: retransmissionQueue | $.VarRef<retransmissionQueue> | null = this;
		return $.interfaceValue<FrameHandler | null>($.unsafePointerCast<retransmissionQueueAppDataAckHandler | $.VarRef<retransmissionQueueAppDataAckHandler> | null>(q, retransmissionQueueAppDataAckHandler), "*main.retransmissionQueueAppDataAckHandler", /* @__PURE__ */ $.pointerType("main.retransmissionQueueAppDataAckHandler"))
	}

	public HandshakeAckHandler(): FrameHandler | null {
		const q: retransmissionQueue | $.VarRef<retransmissionQueue> | null = this;
		return $.interfaceValue<FrameHandler | null>($.unsafePointerCast<retransmissionQueueHandshakeAckHandler | $.VarRef<retransmissionQueueHandshakeAckHandler> | null>(q, retransmissionQueueHandshakeAckHandler), "*main.retransmissionQueueHandshakeAckHandler", /* @__PURE__ */ $.pointerType("main.retransmissionQueueHandshakeAckHandler"))
	}

	public InitialAckHandler(): FrameHandler | null {
		const q: retransmissionQueue | $.VarRef<retransmissionQueue> | null = this;
		return $.interfaceValue<FrameHandler | null>($.unsafePointerCast<retransmissionQueueInitialAckHandler | $.VarRef<retransmissionQueueInitialAckHandler> | null>(q, retransmissionQueueInitialAckHandler), "*main.retransmissionQueueInitialAckHandler", /* @__PURE__ */ $.pointerType("main.retransmissionQueueInitialAckHandler"))
	}

	static __typeInfo = $.registerStructType(
		"main.retransmissionQueue",
		() => new retransmissionQueue(),
		() => [{ name: "AppDataAckHandler", args: [], returns: [{ type: "main.FrameHandler" }], pointerReceiver: true }, { name: "HandshakeAckHandler", args: [], returns: [{ type: "main.FrameHandler" }], pointerReceiver: true }, { name: "InitialAckHandler", args: [], returns: [{ type: "main.FrameHandler" }], pointerReceiver: true }],
		retransmissionQueue,
		() => [{ name: "lost", key: "lost", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class retransmissionQueueInitialAckHandler {
	public declare lost: number

	constructor(__goscriptValue?: boolean, lost$?: number) {
		this.lost = lost$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): retransmissionQueueInitialAckHandler {
		return new retransmissionQueueInitialAckHandler(true, this.lost)
	}

	public __goscriptAssign(source: retransmissionQueueInitialAckHandler): this {
		this.lost = source.lost
		return this
	}

	public OnAcked(_p0: wireFrame | null): void {
		const q: retransmissionQueueInitialAckHandler | $.VarRef<retransmissionQueueInitialAckHandler> | null = this;
	}

	public async OnLost(_p0: wireFrame | null): globalThis.Promise<void> {
		const q: retransmissionQueueInitialAckHandler | $.VarRef<retransmissionQueueInitialAckHandler> | null = this;
		const q$: retransmissionQueueInitialAckHandler = q == null ? $.pointerTarget<retransmissionQueueInitialAckHandler>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<retransmissionQueueInitialAckHandler>(q);
		;(q$ as retransmissionQueueInitialAckHandler).lost++
		await $.println("initial")
	}

	static __typeInfo = $.registerStructType(
		"main.retransmissionQueueInitialAckHandler",
		() => new retransmissionQueueInitialAckHandler(),
		() => [{ name: "OnAcked", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "OnLost", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		retransmissionQueueInitialAckHandler,
		() => [{ name: "lost", key: "lost", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class retransmissionQueueHandshakeAckHandler {
	public declare lost: number

	constructor(__goscriptValue?: boolean, lost$?: number) {
		this.lost = lost$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): retransmissionQueueHandshakeAckHandler {
		return new retransmissionQueueHandshakeAckHandler(true, this.lost)
	}

	public __goscriptAssign(source: retransmissionQueueHandshakeAckHandler): this {
		this.lost = source.lost
		return this
	}

	public OnAcked(_p0: wireFrame | null): void {
		const q: retransmissionQueueHandshakeAckHandler | $.VarRef<retransmissionQueueHandshakeAckHandler> | null = this;
	}

	public async OnLost(_p0: wireFrame | null): globalThis.Promise<void> {
		const q: retransmissionQueueHandshakeAckHandler | $.VarRef<retransmissionQueueHandshakeAckHandler> | null = this;
		const q$: retransmissionQueueHandshakeAckHandler = q == null ? $.pointerTarget<retransmissionQueueHandshakeAckHandler>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<retransmissionQueueHandshakeAckHandler>(q);
		;(q$ as retransmissionQueueHandshakeAckHandler).lost++
		await $.println("handshake")
	}

	static __typeInfo = $.registerStructType(
		"main.retransmissionQueueHandshakeAckHandler",
		() => new retransmissionQueueHandshakeAckHandler(),
		() => [{ name: "OnAcked", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "OnLost", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		retransmissionQueueHandshakeAckHandler,
		() => [{ name: "lost", key: "lost", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class retransmissionQueueAppDataAckHandler {
	public declare lost: number

	constructor(__goscriptValue?: boolean, lost$?: number) {
		this.lost = lost$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): retransmissionQueueAppDataAckHandler {
		return new retransmissionQueueAppDataAckHandler(true, this.lost)
	}

	public __goscriptAssign(source: retransmissionQueueAppDataAckHandler): this {
		this.lost = source.lost
		return this
	}

	public OnAcked(_p0: wireFrame | null): void {
		const q: retransmissionQueueAppDataAckHandler | $.VarRef<retransmissionQueueAppDataAckHandler> | null = this;
	}

	public async OnLost(_p0: wireFrame | null): globalThis.Promise<void> {
		const q: retransmissionQueueAppDataAckHandler | $.VarRef<retransmissionQueueAppDataAckHandler> | null = this;
		const q$: retransmissionQueueAppDataAckHandler = q == null ? $.pointerTarget<retransmissionQueueAppDataAckHandler>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<retransmissionQueueAppDataAckHandler>(q);
		;(q$ as retransmissionQueueAppDataAckHandler).lost++
		await $.println("app")
	}

	static __typeInfo = $.registerStructType(
		"main.retransmissionQueueAppDataAckHandler",
		() => new retransmissionQueueAppDataAckHandler(),
		() => [{ name: "OnAcked", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "OnLost", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		retransmissionQueueAppDataAckHandler,
		() => [{ name: "lost", key: "lost", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export async function queueFramesForRetransmission(p: packet | $.VarRef<packet> | null): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.pointerValue<packet>(p).Frames, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let f = ((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as Frame)).clone()
		if (f.Handler != null) {
			void (__goscriptAwait = $.pointerValue<Exclude<FrameHandler, null>>(f.Handler).OnLost(f.Frame), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
	}
}

export async function main(): globalThis.Promise<void> {
	let q = new retransmissionQueue()
	let p = new packet(false, $.arrayToSlice<Frame>([(() => { const __goscriptLiteralField0 = (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as retransmissionQueue).InitialAckHandler() : retransmissionQueue.prototype.InitialAckHandler.call(q)); return new Frame(true, $.structInterfaceValue<wireFrame | null>(new pingFrame(true), "main.pingFrame", "main.pingFrame"), __goscriptLiteralField0) })(), (() => { const __goscriptLiteralField1 = (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as retransmissionQueue).HandshakeAckHandler() : retransmissionQueue.prototype.HandshakeAckHandler.call(q)); return new Frame(true, $.structInterfaceValue<wireFrame | null>(new pingFrame(true), "main.pingFrame", "main.pingFrame"), __goscriptLiteralField1) })(), (() => { const __goscriptLiteralField2 = (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as retransmissionQueue).AppDataAckHandler() : retransmissionQueue.prototype.AppDataAckHandler.call(q)); return new Frame(true, $.structInterfaceValue<wireFrame | null>(new pingFrame(true), "main.pingFrame", "main.pingFrame"), __goscriptLiteralField2) })()]))
	await queueFramesForRetransmission(p)
	await $.println("lost:", $.pointerValue<retransmissionQueue>(q).lost)
	await $.println("done")
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
