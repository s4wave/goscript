// Generated file based on compound_assign_side_effects.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type counter = {
	Next(): number | globalThis.Promise<number>
}

$.registerInterfaceType(
	"main.counter",
	null,
	() => [{ name: "Next", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }]
);

export class point {
	public declare X: number

	public declare S: string

	public declare U8: number

	public declare I64: bigint

	public declare U32: number

	public declare F32: number

	constructor(__goscriptValue?: boolean, X$?: number, S$?: string, U8$?: number, I64$?: bigint, U32$?: number, F32$?: number) {
		this.X = X$ ?? 0
		this.S = S$ ?? ""
		this.U8 = U8$ ?? 0
		this.I64 = I64$ ?? 0n
		this.U32 = U32$ ?? 0
		this.F32 = F32$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.X, this.S, this.U8, this.I64, this.U32, this.F32)
	}

	public __goscriptAssign(source: point): this {
		this.X = source.X
		this.S = source.S
		this.U8 = source.U8
		this.I64 = source.I64
		this.U32 = source.U32
		this.F32 = source.F32
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		[],
		point,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int") }, { name: "S", key: "S", type: /* @__PURE__ */ $.basicType("string") }, { name: "U8", key: "U8", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "I64", key: "I64", type: /* @__PURE__ */ $.basicType("int64") }, { name: "U32", key: "U32", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "F32", key: "F32", type: /* @__PURE__ */ $.basicType("float32") }]
	)
}

export class chanCounter {
	public declare ch: $.Channel<number> | null

	constructor(__goscriptValue?: boolean, ch$?: $.Channel<number> | null) {
		this.ch = ch$ ?? (null! as $.Channel<number> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): chanCounter {
		return new chanCounter(true, this.ch)
	}

	public __goscriptAssign(source: chanCounter): this {
		this.ch = source.ch
		return this
	}

	public async Next(): globalThis.Promise<number> {
		const c: chanCounter | $.VarRef<chanCounter> | null = this;
		calls++
		return await $.chanRecv($.pointerValue<chanCounter>(c).ch) % 3
	}

	static __typeInfo = $.registerStructType(
		"main.chanCounter",
		() => new chanCounter(),
		() => [{ name: "Next", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		chanCounter,
		() => [{ name: "ch", key: "ch", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both") }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function idx(): number {
	calls++
	return calls % 3
}

export function key(): string {
	calls++
	return "k"
}

export let pt: point | $.VarRef<point> | null = new point()

export function __goscript_set_pt(__goscriptValue: point | $.VarRef<point> | null): void {
	pt = __goscriptValue
}

export function ptr(): point | $.VarRef<point> | null {
	calls++
	return pt
}

export function arr(): $.VarRef<number[]> | null {
	calls++
	return backing
}

export let backing: $.VarRef<number[]> = $.varRef($.arrayValue(new globalThis.Array<number>(3).fill(0)))

export function __goscript_set_backing(__goscriptValue: number[]): void {
	backing.value = $.assignFieldValue(backing.value, __goscriptValue, __goscriptStatic0())
}

export async function fill(ch: $.Channel<number> | null): globalThis.Promise<void> {
	for (let i = 1; i <= 3; i++) {
		await $.chanSend(ch, i)
	}
}

export async function main(): globalThis.Promise<void> {
	let s = $.arrayToSlice<number>([10, 20, 30])

	// Slice index from a call.
	calls = 0
	const __goscriptOperand0 = idx()
	$.sliceElems(s!)[$.sliceSlot(s!, __goscriptOperand0)] += 5
	await $.println("slice +=", $.plainSliceIndex(s!, 0), $.plainSliceIndex(s!, 1), $.plainSliceIndex(s!, 2), calls)

	calls = 0
	$.sliceElems(s!)[$.sliceSlot(s!, idx())]++
	await $.println("slice ++", $.plainSliceIndex(s!, 0), $.plainSliceIndex(s!, 1), $.plainSliceIndex(s!, 2), calls)

	calls = 0
	const __goscriptOperand1 = idx()
	$.sliceElems(s!)[$.sliceSlot(s!, __goscriptOperand1)] = $.intShl($.sliceElems(s!)[$.sliceSlot(s!, __goscriptOperand1)], 1)
	await $.println("slice <<=", $.plainSliceIndex(s!, 0), $.plainSliceIndex(s!, 1), $.plainSliceIndex(s!, 2), calls)

	// Array index from a call.
	let a = $.arrayValue([1, 2, 3])
	calls = 0
	const __goscriptOperand2 = idx()
	a[$.checkArrayIndex(__goscriptOperand2, 3)] *= 7
	await $.println("array *=", a[0], a[1], a[2], calls)

	calls = 0
	a[$.checkArrayIndex(idx(), 3)]--
	await $.println("array --", a[0], a[1], a[2], calls)

	// Map index from a call.
	let m = $.makeMap<string, number>([["k", 1]])
	calls = 0
	const __goscriptMap0 = m
	const __goscriptMapKey0 = key()
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.mapGet<string, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0] + 4)
	await $.println("map +=", $.mapGet<string, number, number>(m, "k", 0)[0], calls)

	calls = 0
	const __goscriptMap1 = m
	const __goscriptMapKey1 = key()
	$.mapSet(__goscriptMap1, __goscriptMapKey1, $.mapGet<string, number, number>(__goscriptMap1, __goscriptMapKey1, 0)[0] + 1)
	await $.println("map ++", $.mapGet<string, number, number>(m, "k", 0)[0], calls)

	// Field of a pointer returned by a call.
	calls = 0
	const __goscriptOperand3 = ptr()
	$.pointerValue<point>(__goscriptOperand3).X += 3
	await $.println("field +=", $.pointerValue<point>(pt).X, calls)

	calls = 0
	$.pointerValue<point>(ptr()).X++
	await $.println("field ++", $.pointerValue<point>(pt).X, calls)

	calls = 0
	const __goscriptOperand4 = ptr()
	$.pointerValue<point>(__goscriptOperand4).S += "ab"
	await $.println("string field +=", $.pointerValue<point>(pt).S, calls)

	// Pointer to array from a call, indexed by a call.
	calls = 0
	const __goscriptOperand5 = arr()
	const __goscriptOperand6 = idx()
	$.pointerValue<number[]>(__goscriptOperand5)[$.checkArrayIndex(__goscriptOperand6, 3)] += 9
	await $.println("array ptr +=", backing.value[0], backing.value[1], backing.value[2], calls)

	// Narrow integer element.
	let b = new Uint8Array([250, 251, 252]) as $.Slice<number>
	calls = 0
	const __goscriptOperand7 = idx()
	$.sliceElems(b!)[$.sliceSlot(b!, __goscriptOperand7)] = (($.sliceElems(b!)[$.sliceSlot(b!, __goscriptOperand7)] + 10) & 0xff)
	await $.println("byte +=", $.typedSliceIndex(b!, 0), $.typedSliceIndex(b!, 1), $.typedSliceIndex(b!, 2), calls)

	// String element.
	let ss = $.arrayToSlice<string>(["a", "b", "c"])
	calls = 0
	const __goscriptOperand8 = idx()
	$.sliceElems(ss!)[$.sliceSlot(ss!, __goscriptOperand8)] += "z"
	await $.println("string +=", $.plainSliceIndex(ss!, 0), $.plainSliceIndex(ss!, 1), $.plainSliceIndex(ss!, 2), calls)

	// Dereference of a call result.
	calls = 0
	const __goscriptOperand9 = ptr();
	;($.fieldRef($.pointerValue<point>(__goscriptOperand9), "X"))!.value += 2
	await $.println("deref +=", $.pointerValue<point>(pt).X, calls)

	// Narrow, wide, unsigned and float32 fields.
	$.pointerValue<point>(pt).U8 = 255
	calls = 0
	const __goscriptOperand10 = ptr()
	$.pointerValue<point>(__goscriptOperand10).U8 = (($.pointerValue<point>(__goscriptOperand10).U8 + 1) & 0xff)
	await $.println("uint8 field ++", $.pointerValue<point>(pt).U8, calls)

	calls = 0
	const __goscriptOperand11 = ptr()
	$.pointerValue<point>(__goscriptOperand11).I64 = $.int64Sub($.pointerValue<point>(__goscriptOperand11).I64, 7n)
	await $.println("int64 field -=", $.pointerValue<point>(pt).I64, calls)

	$.pointerValue<point>(pt).U32 = 2147483648
	calls = 0
	const __goscriptOperand12 = ptr()
	$.pointerValue<point>(__goscriptOperand12).U32 = ($.pointerValue<point>(__goscriptOperand12).U32 >>> 3) >>> 0
	await $.println("uint32 field >>=", $.pointerValue<point>(pt).U32, calls)

	$.pointerValue<point>(pt).F32 = 1.5
	calls = 0
	const __goscriptOperand13 = ptr()
	$.pointerValue<point>(__goscriptOperand13).F32 = globalThis.Math.fround($.pointerValue<point>(__goscriptOperand13).F32 * 3)
	await $.println("float32 field *=", $.printNumber($.pointerValue<point>(pt).F32, "float32"), calls)

	// Integer division.
	let q = $.arrayToSlice<number>([7, -9, 11])
	calls = 0
	const __goscriptOperand14 = idx()
	$.sliceElems(q!)[$.sliceSlot(q!, __goscriptOperand14)] = globalThis.Math.trunc($.sliceElems(q!)[$.sliceSlot(q!, __goscriptOperand14)] / 2)
	await $.println("int /=", $.plainSliceIndex(q!, 0), $.plainSliceIndex(q!, 1), $.plainSliceIndex(q!, 2), calls)

	calls = 0
	const __goscriptOperand15 = idx()
	$.sliceElems(q!)[$.sliceSlot(q!, __goscriptOperand15)] %= 4
	await $.println("int %=", $.plainSliceIndex(q!, 0), $.plainSliceIndex(q!, 1), $.plainSliceIndex(q!, 2), calls)

	// A for loop post statement and an if statement init.
	let sum = $.arrayToSlice<number>([0, 0, 0])
	calls = 0
	for (let __goscriptSliceWindow0 = $.sliceRange(sum), n = 0; n < 3; (() => { const __goscriptOperand16 = idx();
	;(__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, __goscriptOperand16)] += n })()) {
		n++
	}
	await $.println("for post", $.plainSliceIndex(sum!, 0), $.plainSliceIndex(sum!, 1), $.plainSliceIndex(sum!, 2), calls)

	calls = 0
	for (let n = 0; n < 3; (() => { const __goscriptMap2 = m
	const __goscriptMapKey2 = key()
	$.mapSet(__goscriptMap2, __goscriptMapKey2, $.mapGet<string, number, number>(__goscriptMap2, __goscriptMapKey2, 0)[0] + 1) })()) {
		n++
	}
	await $.println("for post map", $.mapGet<string, number, number>(m, "k", 0)[0], calls)

	calls = 0
	{
		const __goscriptOperand17 = idx()
		$.sliceElems(s!)[$.sliceSlot(s!, __goscriptOperand17)] -= 1
		if ($.plainSliceIndex(s!, 1) > 0) {
			await $.println("if init", $.plainSliceIndex(s!, 0), $.plainSliceIndex(s!, 1), $.plainSliceIndex(s!, 2), calls)
		}
	}

	// A slice captured by a closure, indexed by a call.
	let captured = $.arrayToSlice<number>([1, 2, 3])
	let bump = $.functionValue(() => {
		const __goscriptOperand18 = idx()
		$.sliceElems(captured!)[$.sliceSlot(captured!, __goscriptOperand18)] += 100
	}, __goscriptStatic1())
	calls = 0
	bump()
	await $.println("closure +=", $.plainSliceIndex(captured!, 0), $.plainSliceIndex(captured!, 1), $.plainSliceIndex(captured!, 2), calls)

	// An index from an async interface method.
	let ch = $.makeChannel<number>(3, 0, "both")
	const __goscriptDeferArg0 = ch
	$.go(async () => { await fill(__goscriptDeferArg0) })
	let c: counter | null = $.interfaceValue<counter | null>(new chanCounter(false, ch), "*main.chanCounter", /* @__PURE__ */ $.pointerType("main.chanCounter"))
	let vals = $.arrayToSlice<number>([0, 0, 0])
	calls = 0
	const __goscriptOperand19 = (__goscriptAwait = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<counter, null>) : $.pointerValue<Exclude<counter, null>>(c)).Next(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	$.sliceElems(vals!)[$.sliceSlot(vals!, __goscriptOperand19)] += 5
	const __goscriptOperand20 = (__goscriptAwait = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<counter, null>) : $.pointerValue<Exclude<counter, null>>(c)).Next(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	$.sliceElems(vals!)[$.sliceSlot(vals!, __goscriptOperand20)] += 6
	await $.println("async index +=", $.plainSliceIndex(vals!, 0), $.plainSliceIndex(vals!, 1), $.plainSliceIndex(vals!, 2), calls)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
