// Generated file based on pipeline.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sync from "@goscript/sync/index.js"

$.registerTypePackagePath("net/textproto", ["textproto.Pipeline", "textproto.sequencer"])

export class sequencer {
	public declare mu: sync.Mutex

	public declare id: number

	public declare wait: globalThis.Map<number, $.Channel<{}> | null> | null

	constructor(__goscriptValue?: boolean, mu$?: sync.Mutex, id$?: number, wait$?: globalThis.Map<number, $.Channel<{}> | null> | null) {
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.id = id$ ?? 0
		this.wait = wait$ ?? (null! as globalThis.Map<number, $.Channel<{}> | null> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): sequencer {
		return new sequencer(true, $.markAsStructValue($.cloneStructValue(this.mu)), this.id, this.wait)
	}

	public __goscriptAssign(source: sequencer): this {
		$.assignStruct(this.mu, source.mu)
		this.id = source.id
		this.wait = source.wait
		return this
	}

	public End(id: number): void {
		const s: sequencer | $.VarRef<sequencer> | null = this;
		const s$: sequencer = s == null ? $.pointerTarget<sequencer>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<sequencer>(s)
		void (s$ as sequencer).mu.Lock()
		if ((s$ as sequencer).id != id) {
			void (s$ as sequencer).mu.Unlock()
			$.panic("out of sync")
		}
		id = $.wideUintAdd(id, 1);
		;(s$ as sequencer).id = id
		if ((s$ as sequencer).wait == null) {
			;(s$ as sequencer).wait = $.makeMap<number, $.Channel<{}> | null>()
		}
		let __goscriptTuple0: any = $.mapGet<number, $.Channel<{}> | null, $.Channel<{}> | null>((s$ as sequencer).wait, id, null)
		let c: $.Channel<{}> | null = __goscriptTuple0[0]
		let ok: boolean = __goscriptTuple0[1]
		if (ok) {
			$.deleteMapEntry((s$ as sequencer).wait, id)
		}
		void (s$ as sequencer).mu.Unlock()
		if (ok) {
			$.closeChannel(c)
		}
	}

	public async Start(id: number): globalThis.Promise<void> {
		const s: sequencer | $.VarRef<sequencer> | null = this;
		const s$: sequencer = s == null ? $.pointerTarget<sequencer>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<sequencer>(s)
		void (s$ as sequencer).mu.Lock()
		if ((s$ as sequencer).id == id) {
			void (s$ as sequencer).mu.Unlock()
			return
		}
		let c = $.makeChannel<{}>(0, {}, "both")
		if ((s$ as sequencer).wait == null) {
			;(s$ as sequencer).wait = $.makeMap<number, $.Channel<{}> | null>()
		}
		$.mapSet((s$ as sequencer).wait, id, c)
		void (s$ as sequencer).mu.Unlock()
		await $.chanRecv(c)
	}

	static __typeInfo = $.registerStructType(
		"textproto.sequencer",
		() => new sequencer(),
		() => [{ name: "End", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Start", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		sequencer,
		() => [{ name: "mu", key: "mu", type: "sync.Mutex", goSize: [8, 4] }, { name: "id", key: "id", type: /* @__PURE__ */ $.basicType("uint") }, { name: "wait", key: "wait", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("uint"), /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both")) }]
	)
}

export class Pipeline {
	public declare mu: sync.Mutex

	public declare id: number

	public declare request: sequencer

	public declare response: sequencer

	constructor(__goscriptValue?: boolean, mu$?: sync.Mutex, id$?: number, request$?: sequencer, response$?: sequencer) {
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.id = id$ ?? 0
		this.request = request$ ?? new sequencer(true)
		this.response = response$ ?? new sequencer(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Pipeline {
		return new Pipeline(true, $.markAsStructValue($.cloneStructValue(this.mu)), this.id, this.request.clone(), this.response.clone())
	}

	public __goscriptAssign(source: Pipeline): this {
		$.assignStruct(this.mu, source.mu)
		this.id = source.id
		this.request.__goscriptAssign(source.request)
		this.response.__goscriptAssign(source.response)
		return this
	}

	public EndRequest(id: number): void {
		const p: Pipeline | $.VarRef<Pipeline> | null = this;
		sequencer.prototype.End.call($.fieldRef($.unsafePointer($.pointedPart<Pipeline>(p), __goscriptStatic0()), "request"), id)
	}

	public EndResponse(id: number): void {
		const p: Pipeline | $.VarRef<Pipeline> | null = this;
		sequencer.prototype.End.call($.fieldRef($.unsafePointer($.pointedPart<Pipeline>(p), __goscriptStatic0()), "response"), id)
	}

	public Next(): number {
		const p: Pipeline | $.VarRef<Pipeline> | null = this;
		const p$: Pipeline = p == null ? $.pointerTarget<Pipeline>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Pipeline>(p)
		void (p$ as Pipeline).mu.Lock()
		let id = (p$ as Pipeline).id;
		;(p$ as Pipeline).id = $.wideUintAdd((p$ as Pipeline).id, 1)
		void (p$ as Pipeline).mu.Unlock()
		return id
	}

	public async StartRequest(id: number): globalThis.Promise<void> {
		const p: Pipeline | $.VarRef<Pipeline> | null = this;
		await sequencer.prototype.Start.call($.fieldRef($.unsafePointer($.pointedPart<Pipeline>(p), __goscriptStatic0()), "request"), id)
	}

	public async StartResponse(id: number): globalThis.Promise<void> {
		const p: Pipeline | $.VarRef<Pipeline> | null = this;
		await sequencer.prototype.Start.call($.fieldRef($.unsafePointer($.pointedPart<Pipeline>(p), __goscriptStatic0()), "response"), id)
	}

	static __typeInfo = $.registerStructType(
		"textproto.Pipeline",
		() => new Pipeline(),
		() => [{ name: "EndRequest", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "EndResponse", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Next", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint") }], pointerReceiver: true }, { name: "StartRequest", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "StartResponse", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		Pipeline,
		() => [{ name: "mu", key: "mu", type: "sync.Mutex", goSize: [8, 4] }, { name: "id", key: "id", type: /* @__PURE__ */ $.basicType("uint") }, { name: "request", key: "request", type: "textproto.sequencer" }, { name: "response", key: "response", type: "textproto.sequencer" }]
	)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 64, align: 8, kind: "struct", create: () => new Pipeline(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "id", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "uint" } }, { key: "request", offset: 16, layout: { size: 24, align: 8, kind: "struct", create: () => new sequencer(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "id", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "uint" } }, { key: "wait", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }] } }, { key: "response", offset: 40, layout: { size: 24, align: 8, kind: "struct", create: () => new sequencer(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "id", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "uint" } }, { key: "wait", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }] } }] })
}
