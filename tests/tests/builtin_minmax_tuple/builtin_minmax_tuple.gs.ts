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

export function pair(s: string): [string, string] {
	return [s, "z"]
}

export function wordLen(s: string): number {
	return $.stringLen(s)
}

export function syncMinMax(): [string, string, number] {
	return [(() => { const __goscriptMinMax0 = "await "; const __goscriptMinMax1 = "z"; let __goscriptMinMax2 = __goscriptMinMax0; __goscriptMinMax2 = $.stringCompare(__goscriptMinMax2, __goscriptMinMax1) <= 0 ? __goscriptMinMax2 : __goscriptMinMax1; return __goscriptMinMax2 })(), (() => { const __goscriptTupleArg0 = pair("await "); return (() => { const __goscriptMinMax3 = __goscriptTupleArg0[0]; const __goscriptMinMax4 = __goscriptTupleArg0[1]; let __goscriptMinMax5 = __goscriptMinMax3; __goscriptMinMax5 = $.stringCompare(__goscriptMinMax5, __goscriptMinMax4) <= 0 ? __goscriptMinMax5 : __goscriptMinMax4; return __goscriptMinMax5 })() })(), (() => { const __goscriptMinMax6 = wordLen("await "); const __goscriptMinMax7 = 9; const __goscriptMinMax8 = 2; let __goscriptMinMax9 = __goscriptMinMax6; __goscriptMinMax9 = $.min(__goscriptMinMax9, __goscriptMinMax7); __goscriptMinMax9 = $.min(__goscriptMinMax9, __goscriptMinMax8); return __goscriptMinMax9 })()]
}

export async function slowWord(): globalThis.Promise<string> {
	await time.Sleep(1000000n)
	return "alpha"
}

export async function slow(): globalThis.Promise<[number, number]> {
	await time.Sleep(1000000n)
	return [7, 3]
}

export async function main(): globalThis.Promise<void> {
	// The results of the call are the values that are compared.
	let g = new grid(false, 5, 3)
	let s: sizer | null = $.interfaceValue<sizer | null>(g, "*main.grid", /* @__PURE__ */ $.pointerType("main.grid"))
	let n = (await (async () => { const __goscriptTupleArg1 = ((__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<sizer, null>) : $.pointerValue<Exclude<sizer, null>>(s)).Dims(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number]); return $.min(__goscriptTupleArg1[0], __goscriptTupleArg1[1]) })())
	await $.println("method:", n, (await (async () => { const __goscriptTupleArg2 = ((__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<sizer, null>) : $.pointerValue<Exclude<sizer, null>>(s)).Dims(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number]); return $.max(__goscriptTupleArg2[0], __goscriptTupleArg2[1]) })()))
	await $.println("calls:", $.pointerValue<grid>(g).calls)

	// Calls can return more values, and values of other types.
	await $.println("three:", (() => { const __goscriptTupleArg3 = triple(); return (() => { const __goscriptMinMax10 = __goscriptTupleArg3[0]; const __goscriptMinMax11 = __goscriptTupleArg3[1]; const __goscriptMinMax12 = __goscriptTupleArg3[2]; let __goscriptMinMax13 = __goscriptMinMax10; __goscriptMinMax13 = $.min(__goscriptMinMax13, __goscriptMinMax11); __goscriptMinMax13 = $.min(__goscriptMinMax13, __goscriptMinMax12); return __goscriptMinMax13 })() })(), (() => { const __goscriptTupleArg4 = triple(); return (() => { const __goscriptMinMax14 = __goscriptTupleArg4[0]; const __goscriptMinMax15 = __goscriptTupleArg4[1]; const __goscriptMinMax16 = __goscriptTupleArg4[2]; let __goscriptMinMax17 = __goscriptMinMax14; __goscriptMinMax17 = $.max(__goscriptMinMax17, __goscriptMinMax15); __goscriptMinMax17 = $.max(__goscriptMinMax17, __goscriptMinMax16); return __goscriptMinMax17 })() })())
	await $.println("int64:", (() => { const __goscriptTupleArg5 = wide(); return $.min(__goscriptTupleArg5[0], __goscriptTupleArg5[1]) })(), (() => { const __goscriptTupleArg6 = wide(); return $.max(__goscriptTupleArg6[0], __goscriptTupleArg6[1]) })())
	await $.println("strings:", (() => { const __goscriptTupleArg7 = names(); return (() => { const __goscriptMinMax18 = __goscriptTupleArg7[0]; const __goscriptMinMax19 = __goscriptTupleArg7[1]; const __goscriptMinMax20 = __goscriptTupleArg7[2]; let __goscriptMinMax21 = __goscriptMinMax18; __goscriptMinMax21 = $.stringCompare(__goscriptMinMax21, __goscriptMinMax19) <= 0 ? __goscriptMinMax21 : __goscriptMinMax19; __goscriptMinMax21 = $.stringCompare(__goscriptMinMax21, __goscriptMinMax20) <= 0 ? __goscriptMinMax21 : __goscriptMinMax20; return __goscriptMinMax21 })() })(), (() => { const __goscriptTupleArg8 = names(); return (() => { const __goscriptMinMax22 = __goscriptTupleArg8[0]; const __goscriptMinMax23 = __goscriptTupleArg8[1]; const __goscriptMinMax24 = __goscriptTupleArg8[2]; let __goscriptMinMax25 = __goscriptMinMax22; __goscriptMinMax25 = $.stringCompare(__goscriptMinMax25, __goscriptMinMax23) >= 0 ? __goscriptMinMax25 : __goscriptMinMax23; __goscriptMinMax25 = $.stringCompare(__goscriptMinMax25, __goscriptMinMax24) >= 0 ? __goscriptMinMax25 : __goscriptMinMax24; return __goscriptMinMax25 })() })())
	await $.println("nan:", math.IsNaN((() => { const __goscriptTupleArg9 = floats(1, math.NaN()); return $.min(__goscriptTupleArg9[0], __goscriptTupleArg9[1]) })()), math.IsNaN((() => { const __goscriptTupleArg10 = floats(math.NaN(), 1); return $.max(__goscriptTupleArg10[0], __goscriptTupleArg10[1]) })()))
	await $.println("zero:", math.Signbit((() => { const __goscriptTupleArg11 = floats(0, math.Copysign(0, -1)); return $.min(__goscriptTupleArg11[0], __goscriptTupleArg11[1]) })()))

	// The result is a value for the expression around the call.
	await $.println("sum:", (() => { const __goscriptTupleArg12 = triple(); return (() => { const __goscriptMinMax26 = __goscriptTupleArg12[0]; const __goscriptMinMax27 = __goscriptTupleArg12[1]; const __goscriptMinMax28 = __goscriptTupleArg12[2]; let __goscriptMinMax29 = __goscriptMinMax26; __goscriptMinMax29 = $.min(__goscriptMinMax29, __goscriptMinMax27); __goscriptMinMax29 = $.min(__goscriptMinMax29, __goscriptMinMax28); return __goscriptMinMax29 })() })() + (() => { const __goscriptTupleArg13 = (triple()); return (() => { const __goscriptMinMax30 = __goscriptTupleArg13[0]; const __goscriptMinMax31 = __goscriptTupleArg13[1]; const __goscriptMinMax32 = __goscriptTupleArg13[2]; let __goscriptMinMax33 = __goscriptMinMax30; __goscriptMinMax33 = $.max(__goscriptMinMax33, __goscriptMinMax31); __goscriptMinMax33 = $.max(__goscriptMinMax33, __goscriptMinMax32); return __goscriptMinMax33 })() })(), $.plainSliceIndex($.makeSlice<number>((await (async () => { const __goscriptTupleArg14 = ((__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<sizer, null>) : $.pointerValue<Exclude<sizer, null>>(s)).Dims(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number]); return $.min(__goscriptTupleArg14[0], __goscriptTupleArg14[1]) })()), undefined, "number")!, 0))
	await $.println("slow:", (await (async () => { const __goscriptTupleArg15 = await slow(); return $.min(__goscriptTupleArg15[0], __goscriptTupleArg15[1]) })()), (await (async () => { const __goscriptTupleArg16 = await slow(); return $.max(__goscriptTupleArg16[0], __goscriptTupleArg16[1]) })()), (await (async () => { const __goscriptMinMax34 = await slowWord(); const __goscriptMinMax35 = "z"; let __goscriptMinMax36 = __goscriptMinMax34; __goscriptMinMax36 = $.stringCompare(__goscriptMinMax36, __goscriptMinMax35) <= 0 ? __goscriptMinMax36 : __goscriptMinMax35; return __goscriptMinMax36 })()))
	let [a, b, c] = syncMinMax()
	await $.println("sync:", a, b, c)
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
