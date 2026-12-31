// Generated file based on singleflight.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sync from "@goscript/sync/index.js"

$.registerTypePackagePath("internal/singleflight", ["singleflight.call", "singleflight.Group", "singleflight.Result"])

export class call {
	public declare wg: sync.WaitGroup

	// These fields are written once before the WaitGroup is done
	// and are only read after the WaitGroup is done.
	public declare val: any

	public declare err: $.GoError

	// These fields are read and written with the singleflight
	// mutex held before the WaitGroup is done, and are read but
	// not written after the WaitGroup is done.
	public declare dups: number

	public declare chans: $.Slice<$.Channel<Result> | null>

	constructor(__goscriptValue?: boolean, wg$?: sync.WaitGroup, val$?: any, err$?: $.GoError, dups$?: number, chans$?: $.Slice<$.Channel<Result> | null>) {
		this.wg = wg$ ?? $.markAsStructValue(new sync.WaitGroup())
		this.val = val$ ?? (null! as any)
		this.err = err$ ?? (null! as $.GoError)
		this.dups = dups$ ?? 0
		this.chans = chans$ ?? (null! as $.Slice<$.Channel<Result> | null>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): call {
		return new call(true, $.markAsStructValue($.cloneStructValue(this.wg)), this.val, this.err, this.dups, this.chans)
	}

	public __goscriptAssign(source: call): this {
		$.assignStruct(this.wg, source.wg)
		this.val = $.assignFieldValue(this.val, source.val)
		this.err = $.assignFieldValue(this.err, source.err)
		this.dups = source.dups
		this.chans = source.chans
		return this
	}

	static __typeInfo = $.registerStructType(
		"singleflight.call",
		() => new call(),
		[],
		call,
		() => [{ name: "wg", key: "wg", type: "sync.WaitGroup", goSize: [16, 8] }, { name: "val", key: "val", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "err", key: "err", type: "error" }, { name: "dups", key: "dups", type: /* @__PURE__ */ $.basicType("int") }, { name: "chans", key: "chans", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.channelType("singleflight.Result", "send")) }]
	)
}

export class Group {
	public declare mu: sync.Mutex

	public declare m: globalThis.Map<string, call | $.VarRef<call> | null> | null

	constructor(__goscriptValue?: boolean, mu$?: sync.Mutex, m$?: globalThis.Map<string, call | $.VarRef<call> | null> | null) {
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.m = m$ ?? (null! as globalThis.Map<string, call | $.VarRef<call> | null> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Group {
		return new Group(true, $.markAsStructValue($.cloneStructValue(this.mu)), this.m)
	}

	public __goscriptAssign(source: Group): this {
		$.assignStruct(this.mu, source.mu)
		this.m = source.m
		return this
	}

	public async Do(key: string, fn: (() => [any, $.GoError] | globalThis.Promise<[any, $.GoError]>) | null): globalThis.Promise<[any, $.GoError, boolean]> {
		const g: Group | $.VarRef<Group> | null = this;
		let v: any = null! as any
		let err: $.GoError = null! as $.GoError
		let shared = false
		const g$: Group = g == null ? $.pointerTarget<Group>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<Group>(g)
		await (g$ as Group).mu.Lock()
		if ((g$ as Group).m == null) {
			;(g$ as Group).m = $.makeMap<string, call | $.VarRef<call> | null>()
		}
		{
			let __goscriptTuple0: any = $.mapGet<string, call | $.VarRef<call> | null, call | $.VarRef<call> | null>((g$ as Group).m, key, null)
			let c: call | $.VarRef<call> | null = __goscriptTuple0[0]
			let ok: boolean = __goscriptTuple0[1]
			if (ok) {
				$.pointerValue<call>(c).dups++
				void (g$ as Group).mu.Unlock()
				await $.pointerValue<call>(c).wg.Wait()
				return [$.pointerValue<call>(c).val, $.pointerValue<call>(c).err, true]
			}
		}
		let c = new call()
		let c$: call = c == null ? $.pointerTarget<call>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<call>(c)
		void (c$ as call).wg.Add(1)
		$.mapSet((g$ as Group).m, key, c)
		void (g$ as Group).mu.Unlock()

		await (g !== null && (g as any).__isVarRef !== true && (g as any).__goValue === undefined ? ((g as any) as Group).doCall(c, key, fn) : Group.prototype.doCall.call(g, c, key, fn))
		return [(c$ as call).val, (c$ as call).err, (c$ as call).dups > 0]
	}

	public async DoChan(key: string, fn: (() => [any, $.GoError] | globalThis.Promise<[any, $.GoError]>) | null): globalThis.Promise<$.Channel<Result> | null> {
		const g: Group | $.VarRef<Group> | null = this;
		const g$: Group = g == null ? $.pointerTarget<Group>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<Group>(g)
		let ch = $.makeChannel<Result>(1, new Result(true), "both")
		await (g$ as Group).mu.Lock()
		if ((g$ as Group).m == null) {
			;(g$ as Group).m = $.makeMap<string, call | $.VarRef<call> | null>()
		}
		{
			let __goscriptTuple1: any = $.mapGet<string, call | $.VarRef<call> | null, call | $.VarRef<call> | null>((g$ as Group).m, key, null)
			let c: call | $.VarRef<call> | null = __goscriptTuple1[0]
			let ok: boolean = __goscriptTuple1[1]
			if (ok) {
				$.pointerValue<call>(c).dups++
				$.pointerValue<call>(c).chans = $.appendOne($.pointerValue<call>(c).chans, ch, $.appendZeros.nil)
				void (g$ as Group).mu.Unlock()
				return ch
			}
		}
		let c = new call(false, undefined, undefined, undefined, undefined, $.arrayToSlice<$.Channel<Result> | null>([ch]))
		$.pointerValue<call>(c).wg.Add(1)
		$.mapSet((g$ as Group).m, key, c)
		void (g$ as Group).mu.Unlock()

		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => (c: call | $.VarRef<call> | null, key: string, fn: (() => [any, $.GoError] | globalThis.Promise<[any, $.GoError]>) | null) => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as Group).doCall(c, key, fn) : Group.prototype.doCall.call(__receiver, c, key, fn)))(g), __goscriptStatic0(), "internal/singleflight.(*Group).doCall-fm")
		const __goscriptDeferArg0 = c
		const __goscriptDeferArg1 = key
		const __goscriptDeferArg2 = fn
		$.go(async () => { await __goscriptDeferCallee0(__goscriptDeferArg0, __goscriptDeferArg1, __goscriptDeferArg2) })

		return ch
	}

	public async ForgetUnshared(key: string): globalThis.Promise<boolean> {
		const g: Group | $.VarRef<Group> | null = this;
		using __defer = new $.DisposableStack()
		const g$: Group = g == null ? $.pointerTarget<Group>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<Group>(g)
		await (g$ as Group).mu.Lock()
		const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef((g$ as Group), "mu")), __goscriptStatic1(), "sync.(*Mutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee1() })
		let __goscriptTuple2: any = $.mapGet<string, call | $.VarRef<call> | null, call | $.VarRef<call> | null>((g$ as Group).m, key, null)
		let c: call | $.VarRef<call> | null = __goscriptTuple2[0]
		let ok: boolean = __goscriptTuple2[1]
		if (!ok) {
			return true
		}
		if ($.pointerValue<call>(c).dups == 0) {
			$.deleteMapEntry((g$ as Group).m, key)
			return true
		}
		return false
	}

	public async doCall(c: call | $.VarRef<call> | null, key: string, fn: (() => [any, $.GoError] | globalThis.Promise<[any, $.GoError]>) | null): globalThis.Promise<void> {
		const g: Group | $.VarRef<Group> | null = this;
		const g$: Group = g == null ? $.pointerTarget<Group>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<Group>(g)
		const c$: call = c == null ? $.pointerTarget<call>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<call>(c)
		let __goscriptTuple3: any = ((__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [any, $.GoError]);
		;(c$ as call).val = __goscriptTuple3[0];
		;(c$ as call).err = __goscriptTuple3[1]

		await (g$ as Group).mu.Lock()
		void (c$ as call).wg.Done()
		if ($.pointerEqual($.mapGet<string, call | $.VarRef<call> | null, call | $.VarRef<call> | null>((g$ as Group).m, key, null)[0], c)) {
			$.deleteMapEntry((g$ as Group).m, key)
		}
		for (let __goscriptRangeTarget0 = (c$ as call).chans, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let ch = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as $.Channel<Result> | null)
			await $.chanSend(ch, new Result(true, (c$ as call).val, (c$ as call).err, (c$ as call).dups > 0))
		}
		void (g$ as Group).mu.Unlock()
	}

	static __typeInfo = $.registerStructType(
		"singleflight.Group",
		() => new Group(),
		() => [{ name: "Do", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }, { type: "error" }, { type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "DoChan", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.channelType("singleflight.Result", "receive") }], pointerReceiver: true }, { name: "ForgetUnshared", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "doCall", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		Group,
		() => [{ name: "mu", key: "mu", type: "sync.Mutex", goSize: [8, 4] }, { name: "m", key: "m", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("singleflight.call")) }]
	)
}

export class Result {
	public declare Val: any

	public declare Err: $.GoError

	public declare Shared: boolean

	constructor(__goscriptValue?: boolean, Val$?: any, Err$?: $.GoError, Shared$?: boolean) {
		this.Val = Val$ ?? (null! as any)
		this.Err = Err$ ?? (null! as $.GoError)
		this.Shared = Shared$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Result {
		return new Result(true, this.Val, this.Err, this.Shared)
	}

	public __goscriptAssign(source: Result): this {
		this.Val = $.assignFieldValue(this.Val, source.Val)
		this.Err = $.assignFieldValue(this.Err, source.Err)
		this.Shared = source.Shared
		return this
	}

	static __typeInfo = $.registerStructType(
		"singleflight.Result",
		() => new Result(),
		[],
		Result,
		() => [{ name: "Val", key: "Val", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "Err", key: "Err", type: "error" }, { name: "Shared", key: "Shared", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("singleflight.call"), /* @__PURE__ */ $.basicType("string"), ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }, "error"] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any
