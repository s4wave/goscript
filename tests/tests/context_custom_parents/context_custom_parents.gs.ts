// Generated file based on context_custom_parents.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/time/index.js"

export class own {
	public declare Context: context.Context | null

	public declare done: $.Channel<{}> | null

	public declare mu: sync.Mutex

	public declare err: $.GoError

	constructor(__goscriptValue?: boolean, Context$?: context.Context | null, done$?: $.Channel<{}> | null, mu$?: sync.Mutex, err$?: $.GoError) {
		this.Context = Context$ ?? (null! as context.Context | null)
		this.done = done$ ?? (null! as $.Channel<{}> | null)
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.err = err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): own {
		return new own(true, this.Context, this.done, $.markAsStructValue($.cloneStructValue(this.mu)), this.err)
	}

	public __goscriptAssign(source: own): this {
		this.Context = $.assignFieldValue(this.Context, source.Context)
		this.done = source.done
		$.assignStruct(this.mu, source.mu)
		this.err = $.assignFieldValue(this.err, source.err)
		return this
	}

	public Done(): $.Channel<{}> | null {
		const o: own | $.VarRef<own> | null = this;
		return $.pointerValue<own>(o).done
	}

	public Err(): $.GoError {
		const o: own | $.VarRef<own> | null = this;
		using __defer = new $.DisposableStack()
		const o$: own = o == null ? $.pointerTarget<own>(o) : (o as any).__isVarRef === true ? (o as any).value : (o as any).__goValue === undefined ? (o as any) : $.pointerTarget<own>(o)
		void (o$ as own).mu.Lock()
		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef((o$ as own), "mu")), __goscriptStatic2(), "sync.(*Mutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee0() })
		return (o$ as own).err
	}

	public cancel(): void {
		const o: own | $.VarRef<own> | null = this;
		const o$: own = o == null ? $.pointerTarget<own>(o) : (o as any).__isVarRef === true ? (o as any).value : (o as any).__goValue === undefined ? (o as any) : $.pointerTarget<own>(o)
		void (o$ as own).mu.Lock();
		;(o$ as own).err = errors.New("own end")
		void (o$ as own).mu.Unlock()
		$.closeChannel((o$ as own).done)
	}

	public Deadline(): any {
		return $.pointerValue<Exclude<context.Context | null, null>>(this.Context).Deadline()
	}

	public Value(key: any): any {
		return $.pointerValue<Exclude<context.Context | null, null>>(this.Context).Value(key)
	}

	static __typeInfo = $.registerStructType(
		"main.own",
		() => new own(),
		() => [{ name: "Done", args: [], returns: [{ type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive") }], pointerReceiver: true }, { name: "Err", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "cancel", args: [], returns: [], pointerReceiver: true }, { name: "Deadline", args: [], returns: [{ type: "time.Time" }, { type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "Value", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }],
		own,
		() => [{ name: "Context", key: "Context", type: __goscriptStatic0(), anonymous: true }, { name: "done", key: "done", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both") }, { name: "mu", key: "mu", type: __goscriptStatic1(), goSize: [8, 4] }, { name: "err", key: "err", type: "error" }]
	)
}

export class calls {
	public declare own: own

	public declare fs: globalThis.Map<number, (() => void) | null> | null

	public declare n: number

	constructor(__goscriptValue?: boolean, own$?: own, fs$?: globalThis.Map<number, (() => void) | null> | null, n$?: number) {
		this.own = own$ ?? new own(true)
		this.fs = fs$ ?? (null! as globalThis.Map<number, (() => void) | null> | null)
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): calls {
		return new calls(true, this.own.clone(), this.fs, this.n)
	}

	public __goscriptAssign(source: calls): this {
		this.own.__goscriptAssign(source.own)
		this.fs = source.fs
		this.n = source.n
		return this
	}

	public AfterFunc(f: (() => void) | null): (() => boolean | globalThis.Promise<boolean>) | null {
		const c: calls | $.VarRef<calls> | null = this;
		const c$: calls = c == null ? $.pointerTarget<calls>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<calls>(c);
		;(c$ as calls).n++
		let n = (c$ as calls).n
		$.mapSet((c$ as calls).fs, n, f)
		return $.functionValue((): boolean => {
			let [, ok] = $.mapGet<number, (() => void) | null, (() => void) | null>((c$ as calls).fs, n, null)
			$.deleteMapEntry((c$ as calls).fs, n)
			return ok
		}, __goscriptStatic3())
	}

	public Deadline(): any {
		return $.pointerValue<any>($.pointerValue<own>(this.own).Context).Deadline()
	}

	public Done(): any {
		return $.pointerValue<own>(this.own).Done()
	}

	public Err(): any {
		return $.pointerValue<own>(this.own).Err()
	}

	public Value(key: any): any {
		return $.pointerValue<any>($.pointerValue<own>(this.own).Context).Value(key)
	}

	public cancel(): any {
		return $.pointerValue<own>(this.own).cancel()
	}

	static __typeInfo = $.registerStructType(
		"main.calls",
		() => new calls(),
		() => [{ name: "AfterFunc", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo) }], pointerReceiver: true }, { name: "Deadline", args: [], returns: [{ type: "time.Time" }, { type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "Done", args: [], returns: [{ type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive") }], pointerReceiver: true }, { name: "Err", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Value", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }, { name: "cancel", args: [], returns: [], pointerReceiver: true }],
		calls,
		() => [{ name: "own", key: "own", type: "main.own", anonymous: true }, { name: "fs", key: "fs", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)) }, { name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class key {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): key {
		return new key(true)
	}

	public __goscriptAssign(source: key): this {
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.key",
		() => new key(),
		[],
		key
	)
}

export async function testOwn(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let o = (() => { const __goscriptLiteralField0 = context.WithValue($.pointerValueOrNil(context.Background())!, $.structInterfaceValue(new key(true), "main.key", "main.key"), "v"); return new own(false, __goscriptLiteralField0, $.makeChannel<{}>(0, {}, "both")) })()
	let [child, cancel] = context.WithCancelCause($.pointerValueOrNil($.interfaceValue<context.Context | null>(o, "*main.own", /* @__PURE__ */ $.pointerType("main.own")))!)
	let [grand, stop] = context.WithTimeout($.pointerValueOrNil(child)!, 3600000000000n)
	const __goscriptDeferCallee1 = stop
	__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee1!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
	const __goscriptDeferCallee2 = cancel
	__defer.defer(() => { __goscriptDeferCallee2!(null) })
	fmt.Println(((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), (__goscriptAwait = (grand !== null && (grand as any).__isVarRef !== true && ((grand as any).__goValue === undefined || (grand as any).__goType?.charCodeAt(0) !== 42) ? (grand as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(grand)).Value($.structInterfaceValue(new key(true), "main.key", "main.key")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	void (o !== null && (o as any).__isVarRef !== true && (o as any).__goValue === undefined ? ((o as any) as own).cancel() : own.prototype.cancel.call(o))
	await $.chanRecv(((__goscriptAwait = (grand !== null && (grand as any).__isVarRef !== true && ((grand as any).__goValue === undefined || (grand as any).__goType?.charCodeAt(0) !== 42) ? (grand as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(grand)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null))
	fmt.Println(((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), ((__goscriptAwait = (grand !== null && (grand as any).__isVarRef !== true && ((grand as any).__goValue === undefined || (grand as any).__goType?.charCodeAt(0) !== 42) ? (grand as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(grand)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), (context.Cause($.pointerValueOrNil(child)!) as any))
	let [late, end] = context.WithCancel($.pointerValueOrNil($.interfaceValue<context.Context | null>(o, "*main.own", /* @__PURE__ */ $.pointerType("main.own")))!)
	const __goscriptDeferCallee3 = end
	__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee3!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
	await $.chanRecv(((__goscriptAwait = (late !== null && (late as any).__isVarRef !== true && ((late as any).__goValue === undefined || (late as any).__goType?.charCodeAt(0) !== 42) ? (late as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(late)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null))
	fmt.Println(((__goscriptAwait = (late !== null && (late as any).__isVarRef !== true && ((late as any).__goValue === undefined || (late as any).__goType?.charCodeAt(0) !== 42) ? (late as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(late)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
}

export async function testCalls(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let c = new calls(false, (() => { const __goscriptLiteralField1 = context.Background(); return new own(true, __goscriptLiteralField1, $.makeChannel<{}>(0, {}, "both")) })(), $.makeMap<number, (() => void) | null>([]))
	let c$: calls = c == null ? $.pointerTarget<calls>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<calls>(c)
	let [a, cancelA] = context.WithCancel($.pointerValueOrNil($.interfaceValue<context.Context | null>(c, "*main.calls", /* @__PURE__ */ $.pointerType("main.calls")))!)
	let [b, cancelB] = context.WithCancel($.pointerValueOrNil($.interfaceValue<context.Context | null>(c, "*main.calls", /* @__PURE__ */ $.pointerType("main.calls")))!)
	const __goscriptDeferCallee4 = cancelB
	__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee4!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
	fmt.Println($.basicInterfaceValue($.len((c$ as calls).fs), "int"))
	void (__goscriptAwait = cancelA!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	fmt.Println($.basicInterfaceValue($.len((c$ as calls).fs), "int"), ((__goscriptAwait = (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(a)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), ((__goscriptAwait = (b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(b)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
	void (c$ as calls).own.cancel()
	for (const [__rangeKey, f] of (c$ as calls).fs?.entries() ?? []) {
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}
	await $.chanRecv(((__goscriptAwait = (b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(b)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null))
	fmt.Println(((__goscriptAwait = (b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(b)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
}

export async function testAfterFunc(): globalThis.Promise<void> {
	let [ctx, cancel] = context.WithCancel($.pointerValueOrNil(context.Background())!)
	let ran = $.makeChannel<number>(4, 0, "both")
	let stop1: (() => boolean | globalThis.Promise<boolean>) | null = context.AfterFunc($.pointerValueOrNil(ctx)!, $.functionValue(async () => {
		await $.chanSend(ran, 1)
	}, __goscriptStatic2()))
	let stop2: (() => boolean | globalThis.Promise<boolean>) | null = context.AfterFunc($.pointerValueOrNil(ctx)!, $.functionValue(async () => {
		await $.chanSend(ran, 2)
	}, __goscriptStatic2()))
	fmt.Println((__goscriptAwait = stop1!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = stop1!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	void (__goscriptAwait = cancel!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	fmt.Println($.basicInterfaceValue(await $.chanRecv(ran), "int"), (__goscriptAwait = stop2!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.basicInterfaceValue($.len(ran), "int"))
	context.AfterFunc($.pointerValueOrNil(ctx)!, $.functionValue(async () => {
		await $.chanSend(ran, 3)
	}, __goscriptStatic2()))
	fmt.Println($.basicInterfaceValue(await $.chanRecv(ran), "int"))
	let free = context.WithoutCancel($.pointerValueOrNil(ctx)!)
	fmt.Println(((__goscriptAwait = (free !== null && (free as any).__isVarRef !== true && ((free as any).__goValue === undefined || (free as any).__goType?.charCodeAt(0) !== 42) ? (free as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(free)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), ((__goscriptAwait = (free !== null && (free as any).__isVarRef !== true && ((free as any).__goValue === undefined || (free as any).__goType?.charCodeAt(0) !== 42) ? (free as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(free)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null) == null, ((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
	fmt.Println((ctx as any), (free as any), (context.WithValue($.pointerValueOrNil(ctx)!, $.structInterfaceValue(new key(true), "main.key", "main.key"), $.basicInterfaceValue(1, "int")) as any))
}

export async function main(): globalThis.Promise<void> {
	await testOwn()
	await testCalls()
	await testAfterFunc()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("context.Context", "context.Context", () => [$.methodSignature("Deadline", [], [["deadline", "time.Time"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Done", [], [/* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive")]), $.methodSignature("Err", [], ["error"]), $.methodSignature("Value", [["key", { kind: $.TypeKind.Interface, methods: [] }]], [{ kind: $.TypeKind.Interface, methods: [] }])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("sync.Mutex", "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
