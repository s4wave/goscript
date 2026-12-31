// Generated file based on package_import_context.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as time from "@goscript/time/index.js"

export type name = string

export type described = {
	String(): string
}

$.registerInterfaceType(
	"main.described",
	null,
	() => [{ name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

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

export class wrapped {
	public declare Context: context.Context | null

	constructor(__goscriptValue?: boolean, Context$?: context.Context | null) {
		this.Context = Context$ ?? (null! as context.Context | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): wrapped {
		return new wrapped(true, this.Context)
	}

	public __goscriptAssign(source: wrapped): this {
		this.Context = $.assignFieldValue(this.Context, source.Context)
		return this
	}

	public Deadline(): any {
		return $.pointerValue<Exclude<context.Context | null, null>>(this.Context).Deadline()
	}

	public Done(): any {
		return $.pointerValue<Exclude<context.Context | null, null>>(this.Context).Done()
	}

	public Err(): any {
		return $.pointerValue<Exclude<context.Context | null, null>>(this.Context).Err()
	}

	public Value(key: any): any {
		return $.pointerValue<Exclude<context.Context | null, null>>(this.Context).Value(key)
	}

	static __typeInfo = $.registerStructType(
		"main.wrapped",
		() => new wrapped(),
		() => [{ name: "Deadline", args: [], returns: [{ type: "time.Time" }, { type: /* @__PURE__ */ $.basicType("bool") }] }, { name: "Done", args: [], returns: [{ type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive") }] }, { name: "Err", args: [], returns: [{ type: "error" }] }, { name: "Value", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }],
		wrapped,
		() => [{ name: "Context", key: "Context", type: __goscriptStatic0(), anonymous: true }]
	)
}

export async function run(ctx: context.Context | null): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let [sctx, sctxCancel] = context.WithCancel($.pointerValueOrNil(ctx)!)
	const __goscriptDeferCallee0 = sctxCancel
	__defer.defer(() => { __goscriptDeferCallee0!() })

	let myCh = $.makeChannel<{}>(0, {}, "both")

	$.go(async () => {
		await $.chanRecv(((__goscriptAwait = (sctx !== null && (sctx as any).__isVarRef !== true && ((sctx as any).__goValue === undefined || (sctx as any).__goType?.charCodeAt(0) !== 42) ? (sctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(sctx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null))
		await $.chanSend(myCh, {})
	})

	// Check that myCh is not readable yet
	const __goscriptSelect0 = await $.selectStatement([[myCh]], true)
	switch (__goscriptSelect0.id) {
		case 0:
		{
			await $.println("myCh should not be readable yet")
			break
		}
		default:
		{
			await $.println("myCh is not be readable yet")
			break
		}
	}

	// Cancel context which should trigger the goroutine
	sctxCancel!()

	// Now myCh should become readable
	await $.chanRecv(myCh)

	await $.println("read successfully")
}

export async function main(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let ctx = context.Background()
	await run(ctx)

	let [deadlineCtx, cancel] = context.WithDeadline($.pointerValueOrNil(ctx)!, $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Now())).Add(3600000000000n))))
	const __goscriptDeferCallee1 = cancel
	__defer.defer(() => { __goscriptDeferCallee1!() })
	let [deadline, ok] = ((__goscriptAwait = (deadlineCtx !== null && (deadlineCtx as any).__isVarRef !== true && ((deadlineCtx as any).__goValue === undefined || (deadlineCtx as any).__goType?.charCodeAt(0) !== 42) ? (deadlineCtx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(deadlineCtx)).Deadline(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [time.Time, boolean])
	await $.println("deadline ok:", ok)
	await $.println("deadline zero:", $.markAsStructValue($.cloneStructValue(deadline)).IsZero())

	// A deadline is an absolute lower bound, including fractional milliseconds.
	let cause = errors.New("deadline cause")
	for (let __rangeIndex = 0; __rangeIndex < 8; __rangeIndex++) {
		let end = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Now())).Add(10250000n)))
		let [child, stop] = context.WithDeadlineCause($.pointerValueOrNil(ctx)!, $.markAsStructValue($.cloneStructValue(end)), $.pointerValueOrNil(cause)!)
		await $.chanRecv(((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null))
		if (($.markAsStructValue($.cloneStructValue(time.Now())).Before($.markAsStructValue($.cloneStructValue(end))) || (!$.comparableEqual((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), context.DeadlineExceeded))) || (!$.comparableEqual(context.Cause($.pointerValueOrNil(child)!), cause))) {
			$.panic("deadline fired early or lost its cause")
		}
		stop!()
	}
	await $.println("deadline timing and cause: true")

	// Manual cancellation keeps its own cause and stops the pending timer.
	let [manual, stop] = context.WithDeadlineCause($.pointerValueOrNil(ctx)!, $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Now())).Add(3600000000000n))), $.pointerValueOrNil(cause)!)
	stop!()
	if ((!$.comparableEqual((__goscriptAwait = (manual !== null && (manual as any).__isVarRef !== true && ((manual as any).__goValue === undefined || (manual as any).__goType?.charCodeAt(0) !== 42) ? (manual as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(manual)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), context.Canceled)) || (!$.comparableEqual(context.Cause($.pointerValueOrNil(manual)!), context.Canceled))) {
		$.panic("manual cancellation used the deadline cause")
	}
	let __goscriptTuple0: any = context.WithDeadlineCause($.pointerValueOrNil(manual)!, $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Now())).Add(3600000000000n))), $.pointerValueOrNil(cause)!)
	let child: context.Context | null = __goscriptTuple0[0]
	stop = __goscriptTuple0[1]
	const __goscriptDeferCallee2 = stop
	__defer.defer(() => { __goscriptDeferCallee2!() })
	if ((!$.comparableEqual((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), context.Canceled)) || (!$.comparableEqual(context.Cause($.pointerValueOrNil(child)!), context.Canceled))) {
		$.panic("canceled parent did not cancel its deadline child")
	}
	await $.println("deadline cancellation: true")

	// A context held as any asserts back to the interface, for each kind of
	// context, and another value does not.
	for (let __goscriptRangeTarget0 = $.arrayToSlice<any>([(ctx as any), (deadlineCtx as any), (context.WithValue($.pointerValueOrNil(ctx)!, $.structInterfaceValue(new key(true), "main.key", "main.key"), $.basicInterfaceValue(1, "int")) as any), (context.WithoutCancel($.pointerValueOrNil(ctx)!) as any)]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let held = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any)
		{
			let [got, __goscriptShadow0] = $.typeAssertTuple<context.Context | null>(held, "context.Context")
			if (!__goscriptShadow0 || ((__goscriptAwait = (got !== null && (got as any).__isVarRef !== true && ((got as any).__goValue === undefined || (got as any).__goType?.charCodeAt(0) !== 42) ? (got as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(got)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) != null)) {
				$.panic("a context is not a context.Context")
			}
		}
	}
	let __goscriptTuple1: any = $.typeAssertTuple<context.Context | null>((cause as any), "context.Context")
	ok = __goscriptTuple1[1]
	await $.println("error is a context:", ok)

	await describe()
	await misuse()
	await $.println("test finished")
}

export async function describe(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let [ctx, cancel] = context.WithCancelCause($.pointerValueOrNil(context.Background())!)
	let val = context.WithValue($.pointerValueOrNil(ctx)!, $.structInterfaceValue(new key(true), "main.key", "main.key"), "val")
	await $.println((__goscriptAwait = $.pointerValue<Exclude<described, null>>($.mustTypeAssert<described | null>(context.TODO(), "main.described")).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<described, null>>($.mustTypeAssert<described | null>(val, "main.described")).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<described, null>>($.mustTypeAssert<described | null>(context.WithValue($.pointerValueOrNil(ctx)!, $.namedValueInterfaceValue<any>("k", "main.name", {}, /* @__PURE__ */ $.basicType("string", "main.name")), $.basicInterfaceValue(5, "int")), "main.described")).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<described, null>>($.mustTypeAssert<described | null>(context.WithoutCancel($.pointerValueOrNil(val)!), "main.described")).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let [child, stop] = context.WithCancel($.structInterfaceValue<context.Context | null>(new wrapped(true, val), "main.wrapped", "main.wrapped")!)
	const __goscriptDeferCallee3 = stop
	__defer.defer(() => { __goscriptDeferCallee3!() })
	await $.println((__goscriptAwait = $.pointerValue<Exclude<described, null>>($.mustTypeAssert<described | null>(child, "main.described")).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// The cause is found through contexts of other types.
	cancel!(errors.New("why"))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>(context.Cause($.pointerValueOrNil(child)!)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>(context.Cause($.structInterfaceValue<context.Context | null>(new wrapped(true, val), "main.wrapped", "main.wrapped")!)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println($.mustTypeAssert<string>((__goscriptAwait = (child !== null && (child as any).__isVarRef !== true && ((child as any).__goValue === undefined || (child as any).__goType?.charCodeAt(0) !== 42) ? (child as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(child)).Value($.structInterfaceValue(new key(true), "main.key", "main.key")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), /* @__PURE__ */ $.basicType("string")), (__goscriptAwait = $.pointerValue<Exclude<context.Context, null>>(context.WithoutCancel($.pointerValueOrNil(child)!)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) == null)

	// A value in an interface can be asserted to a Context.
	let [asserted, ok] = $.typeAssertTuple<context.Context | null>((child as any), "context.Context")
	await $.println(ok, $.comparableEqual((__goscriptAwait = (asserted !== null && (asserted as any).__isVarRef !== true && ((asserted as any).__goValue === undefined || (asserted as any).__goType?.charCodeAt(0) !== 42) ? (asserted as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(asserted)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), context.Canceled))
	let __goscriptTuple2: any = $.typeAssertTuple<context.Context | null>($.structInterfaceValue(new wrapped(true, val), "main.wrapped", "main.wrapped"), "context.Context")
	ok = __goscriptTuple2[1]
	let [, not] = $.typeAssertTuple<context.Context | null>($.structInterfaceValue(new key(true), "main.key", "main.key"), "context.Context")
	await $.println(ok, not)
	let timeout: $.VarRef<any> = $.varRef(null! as any)
	await $.println(errors.As($.pointerValueOrNil(context.DeadlineExceeded)!, $.interfaceValue(timeout, "*interface{Timeout() bool}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [$.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])] }))) && (__goscriptAwait = $.pointerValue<any>(timeout.value).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

export async function misuse(): globalThis.Promise<void> {
	let _try = $.functionValue(async (f: (() => void) | null) => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				await $.println($.mustTypeAssert<string>($.recover(__goscriptPanic), /* @__PURE__ */ $.basicType("string")))
			})() })
			f!()
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	}, __goscriptStatic1())
	await _try($.functionValue(() => {
		context.WithValue($.pointerValueOrNil(context.Background())!, null, $.basicInterfaceValue(1, "int"))
	}, __goscriptStatic2()))
	await _try($.functionValue(() => {
		context.WithValue($.pointerValueOrNil(context.Background())!, $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue(1, "int"))
	}, __goscriptStatic2()))
	await _try($.functionValue(() => {
		context.WithCancel(null!)
	}, __goscriptStatic2()))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("context.Context", "context.Context", () => [$.methodSignature("Deadline", [], [["deadline", "time.Time"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Done", [], [/* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "receive")]), $.methodSignature("Err", [], ["error"]), $.methodSignature("Value", [["key", { kind: $.TypeKind.Interface, methods: [] }]], [{ kind: $.TypeKind.Interface, methods: [] }])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
