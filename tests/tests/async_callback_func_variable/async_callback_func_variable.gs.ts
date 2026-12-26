// Generated file based on async_callback_func_variable.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"

export type step = ((ch: $.Channel<number> | null) => number | globalThis.Promise<number>) | null

export class stepper {
	public declare run: ((ch: $.Channel<number> | null) => number | globalThis.Promise<number>) | null

	constructor(__goscriptValue?: boolean, run$?: ((ch: $.Channel<number> | null) => number | globalThis.Promise<number>) | null) {
		this.run = run$ ?? (null! as ((ch: $.Channel<number> | null) => number | globalThis.Promise<number>) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): stepper {
		return new stepper(true, this.run)
	}

	public __goscriptAssign(source: stepper): this {
		this.run = source.run
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.stepper",
		() => new stepper(),
		[],
		stepper,
		() => [{ name: "run", key: "run", type: ({ kind: $.TypeKind.Function, name: "main.step", params: [/* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo) }]
	)
}

export async function receive(ch: $.Channel<number> | null): globalThis.Promise<number> {
	return await $.chanRecv(ch)
}

export async function receiveTwo(ch: $.Channel<number> | null): globalThis.Promise<number> {
	let a: number = await $.chanRecv(ch)
	let b: number = await $.chanRecv(ch)
	return (a * 10) + b
}

export function choose(two: boolean): step | null {
	if (two) {
		return receiveTwo
	}
	return receive
}

export async function signal(ch: $.Channel<number> | null): globalThis.Promise<void> {
	await $.println("signaled:", await $.chanRecv(ch))
}

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<number>(0, 0, "both")
	let done = $.makeChannel<number>(1, 0, "both")

	// A go statement calls the literal itself.
	$.go(async () => {
		let run = choose(true)
		let got = (__goscriptAwait = run!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.chanSend(done, got)
	})
	await $.chanSend(ch, 1)
	await $.chanSend(ch, 2)
	await $.println("go:", await $.chanRecv(done))

	// WaitGroup.Go starts the literal, which calls a variable or a field.
	let wg = $.varRef($.markAsStructValue(new sync.WaitGroup()))
	let sums = $.makeSlice<number>(2, undefined, "number")
	let s = (() => { const __goscriptLiteralField0 = choose(false); return new stepper(true, __goscriptLiteralField0) })()
	wg.value.Go($.functionValue(async () => {
		let run: ((ch: $.Channel<number> | null) => number | globalThis.Promise<number>) | null = receive
		if ($.sliceLen(sums) == 2) {
			run = receiveTwo
		}
		let got = (__goscriptAwait = run!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		$.sliceElems(sums!)[$.sliceSlot(sums!, 0)] = got
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.chanSend(ch, 3)
	await $.chanSend(ch, 4)
	await wg.value.Wait()
	wg.value.Go($.functionValue(async () => {
		let got = (__goscriptAwait = s.run!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		$.sliceElems(sums!)[$.sliceSlot(sums!, 1)] = got
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.chanSend(ch, 5)
	await wg.value.Wait()
	await $.println("wait group:", $.plainSliceIndex(sums!, 0), $.plainSliceIndex(sums!, 1))

	// Wait also waits for a call without results.
	wg.value.Go($.functionValue(async () => {
		let wait: ((ch: $.Channel<number> | null) => void) | null = signal
		void (__goscriptAwait = wait!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.chanSend(ch, 6)
	await wg.value.Wait()
	await $.println("signal done")

	// A timer and a context run their functions as goroutines.
	time.AfterFunc(1000000n, $.functionValue(async () => {
		let run = choose(false)
		let got = (__goscriptAwait = run!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.chanSend(done, got)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.chanSend(ch, 7)
	await $.println("timer:", await $.chanRecv(done))

	let [ctx, cancel] = context.WithCancel($.pointerValueOrNil(context.Background())!)
	context.AfterFunc($.pointerValueOrNil(ctx)!, $.functionValue(async () => {
		let run = choose(true)
		let got = (__goscriptAwait = run!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.chanSend(done, got)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	void (__goscriptAwait = cancel!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	await $.chanSend(ch, 8)
	await $.chanSend(ch, 9)
	await $.println("context:", await $.chanRecv(done))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
