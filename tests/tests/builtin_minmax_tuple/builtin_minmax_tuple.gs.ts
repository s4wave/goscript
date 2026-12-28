// Generated file based on builtin_minmax_tuple.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"
import * as time from "@goscript/time/index.js"

export type sizer = {
	Dims(): [number, number]
}

$.registerInterfaceType(
	"main.sizer",
	null,
	() => [{ name: "Dims", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }] }]
);

export class grid {
	public declare rows: number

	public declare cols: number

	public declare calls: number

	constructor(__goscriptValue?: boolean, rows$?: number, cols$?: number, calls$?: number) {
		this.rows = rows$ ?? 0
		this.cols = cols$ ?? 0
		this.calls = calls$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): grid {
		return new grid(true, this.rows, this.cols, this.calls)
	}

	public __goscriptAssign(source: grid): this {
		this.rows = source.rows
		this.cols = source.cols
		this.calls = source.calls
		return this
	}

	public Dims(): [number, number] {
		const g: grid | $.VarRef<grid> | null = this;
		let rows = 0
		let cols = 0
		const g$: grid = g == null ? $.pointerTarget<grid>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<grid>(g);
		;(g$ as grid).calls++
		return [(g$ as grid).rows, (g$ as grid).cols]
	}

	static __typeInfo = $.registerStructType(
		"main.grid",
		() => new grid(),
		() => [{ name: "Dims", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		grid,
		() => [{ name: "rows", key: "rows", type: /* @__PURE__ */ $.basicType("int") }, { name: "cols", key: "cols", type: /* @__PURE__ */ $.basicType("int") }, { name: "calls", key: "calls", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function triple(): [number, number, number] {
	return [4, 9, 2]
}

export function wide(): [bigint, bigint] {
	return [9223372036854775807n, 9223372036854775806n]
}

export function names(): [string, string, string] {
	return ["moon", "aardvark", "zebra"]
}

export function floats(x: number, y: number): [number, number] {
	return [x, y]
}

export async function slow(): globalThis.Promise<[number, number]> {
	await time.Sleep(1000000n)
	return [7, 3]
}

export async function main(): globalThis.Promise<void> {
	// The results of the call are the values that are compared.
	let g = new grid(false, 5, 3)
	let s: sizer | null = $.interfaceValue<sizer | null>(g, "*main.grid", /* @__PURE__ */ $.pointerType("main.grid"))
	let n = (await (async () => { const __goscriptTupleArg0 = ((__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<sizer, null>) : $.pointerValue<Exclude<sizer, null>>(s)).Dims(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number]); return $.min(__goscriptTupleArg0[0], __goscriptTupleArg0[1]) })())
	await $.println("method:", n, (await (async () => { const __goscriptTupleArg1 = ((__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<sizer, null>) : $.pointerValue<Exclude<sizer, null>>(s)).Dims(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number]); return $.max(__goscriptTupleArg1[0], __goscriptTupleArg1[1]) })()))
	await $.println("calls:", $.pointerValue<grid>(g).calls)

	// Calls can return more values, and values of other types.
	await $.println("three:", (() => { const __goscriptTupleArg2 = triple(); return (() => { const __goscriptMinMax0 = __goscriptTupleArg2[0]; const __goscriptMinMax1 = __goscriptTupleArg2[1]; const __goscriptMinMax2 = __goscriptTupleArg2[2]; let __goscriptMinMax3 = __goscriptMinMax0; __goscriptMinMax3 = $.min(__goscriptMinMax3, __goscriptMinMax1); __goscriptMinMax3 = $.min(__goscriptMinMax3, __goscriptMinMax2); return __goscriptMinMax3 })() })(), (() => { const __goscriptTupleArg3 = triple(); return (() => { const __goscriptMinMax4 = __goscriptTupleArg3[0]; const __goscriptMinMax5 = __goscriptTupleArg3[1]; const __goscriptMinMax6 = __goscriptTupleArg3[2]; let __goscriptMinMax7 = __goscriptMinMax4; __goscriptMinMax7 = $.max(__goscriptMinMax7, __goscriptMinMax5); __goscriptMinMax7 = $.max(__goscriptMinMax7, __goscriptMinMax6); return __goscriptMinMax7 })() })())
	await $.println("int64:", (() => { const __goscriptTupleArg4 = wide(); return $.min(__goscriptTupleArg4[0], __goscriptTupleArg4[1]) })(), (() => { const __goscriptTupleArg5 = wide(); return $.max(__goscriptTupleArg5[0], __goscriptTupleArg5[1]) })())
	await $.println("strings:", (() => { const __goscriptTupleArg6 = names(); return (() => { const __goscriptMinMax8 = __goscriptTupleArg6[0]; const __goscriptMinMax9 = __goscriptTupleArg6[1]; const __goscriptMinMax10 = __goscriptTupleArg6[2]; let __goscriptMinMax11 = __goscriptMinMax8; __goscriptMinMax11 = $.stringCompare(__goscriptMinMax11, __goscriptMinMax9) <= 0 ? __goscriptMinMax11 : __goscriptMinMax9; __goscriptMinMax11 = $.stringCompare(__goscriptMinMax11, __goscriptMinMax10) <= 0 ? __goscriptMinMax11 : __goscriptMinMax10; return __goscriptMinMax11 })() })(), (() => { const __goscriptTupleArg7 = names(); return (() => { const __goscriptMinMax12 = __goscriptTupleArg7[0]; const __goscriptMinMax13 = __goscriptTupleArg7[1]; const __goscriptMinMax14 = __goscriptTupleArg7[2]; let __goscriptMinMax15 = __goscriptMinMax12; __goscriptMinMax15 = $.stringCompare(__goscriptMinMax15, __goscriptMinMax13) >= 0 ? __goscriptMinMax15 : __goscriptMinMax13; __goscriptMinMax15 = $.stringCompare(__goscriptMinMax15, __goscriptMinMax14) >= 0 ? __goscriptMinMax15 : __goscriptMinMax14; return __goscriptMinMax15 })() })())
	await $.println("nan:", math.IsNaN((() => { const __goscriptTupleArg8 = floats(1, math.NaN()); return $.min(__goscriptTupleArg8[0], __goscriptTupleArg8[1]) })()), math.IsNaN((() => { const __goscriptTupleArg9 = floats(math.NaN(), 1); return $.max(__goscriptTupleArg9[0], __goscriptTupleArg9[1]) })()))
	await $.println("zero:", math.Signbit((() => { const __goscriptTupleArg10 = floats(0, math.Copysign(0, -1)); return $.min(__goscriptTupleArg10[0], __goscriptTupleArg10[1]) })()))

	// The result is a value for the expression around the call.
	await $.println("sum:", (() => { const __goscriptTupleArg11 = triple(); return (() => { const __goscriptMinMax16 = __goscriptTupleArg11[0]; const __goscriptMinMax17 = __goscriptTupleArg11[1]; const __goscriptMinMax18 = __goscriptTupleArg11[2]; let __goscriptMinMax19 = __goscriptMinMax16; __goscriptMinMax19 = $.min(__goscriptMinMax19, __goscriptMinMax17); __goscriptMinMax19 = $.min(__goscriptMinMax19, __goscriptMinMax18); return __goscriptMinMax19 })() })() + (() => { const __goscriptTupleArg12 = (triple()); return (() => { const __goscriptMinMax20 = __goscriptTupleArg12[0]; const __goscriptMinMax21 = __goscriptTupleArg12[1]; const __goscriptMinMax22 = __goscriptTupleArg12[2]; let __goscriptMinMax23 = __goscriptMinMax20; __goscriptMinMax23 = $.max(__goscriptMinMax23, __goscriptMinMax21); __goscriptMinMax23 = $.max(__goscriptMinMax23, __goscriptMinMax22); return __goscriptMinMax23 })() })(), $.plainSliceIndex($.makeSlice<number>((await (async () => { const __goscriptTupleArg13 = ((__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<sizer, null>) : $.pointerValue<Exclude<sizer, null>>(s)).Dims(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number]); return $.min(__goscriptTupleArg13[0], __goscriptTupleArg13[1]) })()), undefined, "number")!, 0))
	await $.println("slow:", (await (async () => { const __goscriptTupleArg14 = await slow(); return $.min(__goscriptTupleArg14[0], __goscriptTupleArg14[1]) })()), (await (async () => { const __goscriptTupleArg15 = await slow(); return $.max(__goscriptTupleArg15[0], __goscriptTupleArg15[1]) })()))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
