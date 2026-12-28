// Generated file based on generic_typeparam_integer_ops.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type I64 = any

$.registerInterfaceType(
	"main.I64",
	null,
	[]
);

export type U64 = any

$.registerInterfaceType(
	"main.U64",
	null,
	[]
);

export type Integer = any

$.registerInterfaceType(
	"main.Integer",
	null,
	[]
);

export type Mixed = any

$.registerInterfaceType(
	"main.Mixed",
	null,
	[]
);

export type Ord = any

$.registerInterfaceType(
	"main.Ord",
	null,
	[]
);

export type Str = any

$.registerInterfaceType(
	"main.Str",
	null,
	[]
);

export type Millis = bigint

export class Box {
	public declare Val: any

	public declare Tag: string

	constructor(__goscriptValue?: boolean, Val$?: any, Tag$?: string) {
		this.Val = Val$ ?? (null! as any)
		this.Tag = Tag$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Box {
		return $.copyGenericInstance(this, new Box(true, this.Val, this.Tag))
	}

	public __goscriptAssign(source: Box): this {
		this.Val = $.assignFieldValue(this.Val, source.Val)
		this.Tag = source.Tag
		return this
	}

	public Add(__typeArgs: $.GenericTypeArgs | undefined, d: any): any {
		const b: Box | $.VarRef<Box> | null = this;
		const b$: Box = b == null ? $.pointerTarget<Box>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Box>(b);
		;(b$ as Box).Val = $.genericBinary(__typeArgs, "T", "+", (b$ as Box).Val, d)
		return (b$ as Box).Val
	}

	static __typeInfo = $.registerStructType(
		"main.Box",
		() => new Box(),
		() => [{ name: "Add", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }], pointerReceiver: true }],
		Box,
		() => [{ name: "Val", key: "Val", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "Tag", key: "Tag", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class boxed {
	public declare At: any

	constructor(__goscriptValue?: boolean, At$?: any) {
		this.At = At$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): boxed {
		return $.copyGenericInstance(this, new boxed(true, this.At))
	}

	public __goscriptAssign(source: boxed): this {
		this.At = $.assignFieldValue(this.At, source.At)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.boxed",
		() => new boxed(),
		[],
		boxed,
		() => [{ name: "At", key: "At", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export function add(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, d)
}

export function sub(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "-", v, d)
}

export function mul(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "*", v, d)
}

export function quo(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "/", v, d)
}

export function rem(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "%", v, d)
}

export function band(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "&", v, d)
}

export function bor(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "|", v, d)
}

export function bxor(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "^", v, d)
}

export function bandnot(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "&^", v, d)
}

export function shl(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, n)
}

export function shr(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function shlN(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, n)
}

export function shrN(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function neg(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "-", v)
}

export function compl(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "^", v)
}

export function plus(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "+", v)
}

export function less(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<", a, b)
}

export function lessEq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<=", a, b)
}

export function greater(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", ">", a, b)
}

export function eq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericEqual(__typeArgs, "T", a, b)
}

export function neq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return !$.genericEqual(__typeArgs, "T", a, b)
}

export function lit(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, 4)
}

export function litSub(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "-", 100, v)
}

export function litMul(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "*", v, 3)
}

export function litQuo(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "/", v, $.genericUnary(__typeArgs, "T", "-", 2))
}

export function litRem(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "%", v, $.genericUnary(__typeArgs, "T", "-", 2))
}

export function litShift(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, 4)
}

export function litCmp(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<", v, 1099511627776)
}

export function litEq(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	return $.genericEqual(__typeArgs, "T", v, 0)
}

export function uadd(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, d)
}

export function usub(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "-", v, d)
}

export function umul(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "*", v, d)
}

export function uquo(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "/", v, d)
}

export function urem(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "%", v, d)
}

export function uand(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "&", v, d)
}

export function uor(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "|", v, d)
}

export function uxor(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "^", v, d)
}

export function uandnot(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "&^", v, d)
}

export function ushl(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, n)
}

export function ushr(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function uneg(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "-", v)
}

export function ucompl(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "^", v)
}

export function uless(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<", a, b)
}

export function ulit(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, 4)
}

export function ulitCmp(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	return $.genericCompare(__typeArgs, "T", ">", v, 1099511627776)
}

export function ueq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericEqual(__typeArgs, "T", a, b)
}

export function iadd(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, d)
}

export function imul(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "*", v, d)
}

export function iquo(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "/", v, d)
}

export function irem(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "%", v, d)
}

export function ishl(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, n)
}

export function ishr(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function ishlN(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, n)
}

export function ishrN(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function ushrN(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function ineg(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "-", v)
}

export function icompl(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "^", v)
}

export function ixor(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "^", v, d)
}

export function iless(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<", a, b)
}

export function ilit(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, 4)
}

export function u2add(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, d)
}

export function u2sub(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "-", v, d)
}

export function u2xor(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "^", v, d)
}

export function u2shr(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, n)
}

export function u2shl(__typeArgs: $.GenericTypeArgs | undefined, v: any, n: number): any {
	return $.genericBinary(__typeArgs, "T", "<<", v, n)
}

export function u2compl(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericUnary(__typeArgs, "T", "^", v)
}

export function u2lit(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, 4)
}

export function mixAdd(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, d)
}

export function mixSub(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "-", v, d)
}

export function mixCmp(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<", a, b)
}

export function ordAdd(__typeArgs: $.GenericTypeArgs | undefined, v: any, d: any): any {
	return $.genericBinary(__typeArgs, "T", "+", v, d)
}

export function ordCmp(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericCompare(__typeArgs, "T", "<", a, b)
}

export function ordEq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.genericEqual(__typeArgs, "T", a, b)
}

export function strAdd(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): any {
	return (a as any) + (b as any)
}

export function strCmp(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return (a as any) < (b as any)
}

export function stepUp(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	v = $.genericBinary(__typeArgs, "T", "+", v, 1)
	v = $.genericBinary(__typeArgs, "T", "+", v, 2)
	v = $.genericBinary(__typeArgs, "T", "*", v, 3)
	v = $.genericBinary(__typeArgs, "T", "-", v, 1)
	v = $.genericBinary(__typeArgs, "T", "/", v, 2)
	v = $.genericBinary(__typeArgs, "T", "%", v, 100)
	v = $.genericBinary(__typeArgs, "T", "&", v, $.genericBinary(__typeArgs, "T", "&", v, v))
	v = $.genericBinary(__typeArgs, "T", "|", v, 1)
	v = $.genericBinary(__typeArgs, "T", "^", v, 0x10)
	v = $.genericBinary(__typeArgs, "T", "&^", v, 2)
	v = $.genericBinary(__typeArgs, "T", "<<", v, $.genericConvert<any>(__typeArgs, "T", 1))
	v = $.genericBinary(__typeArgs, "T", ">>", v, $.genericConvert<any>(__typeArgs, "T", 1))
	return v
}

export function stepDown(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	v = $.genericBinary(__typeArgs, "T", "-", v, 1)
	return v
}

export function widen(__typeArgs: $.GenericTypeArgs | undefined, v: any): bigint {
	return $.genericConvertFrom(__typeArgs, "T", "int64", v)
}

export function narrow(__typeArgs: $.GenericTypeArgs | undefined, v: any): number {
	return $.genericConvertFrom(__typeArgs, "T", "int32", v)
}

export function toByte(__typeArgs: $.GenericTypeArgs | undefined, v: any): number {
	return $.genericConvertFrom(__typeArgs, "T", "uint8", v)
}

export function toFloat(__typeArgs: $.GenericTypeArgs | undefined, v: any): number {
	return $.genericConvertFrom(__typeArgs, "T", "float64", v)
}

export function toRune(__typeArgs: $.GenericTypeArgs | undefined, v: any): string {
	return $.runeToString($.genericConvertFrom(__typeArgs, "T", "int32", v))
}

export function fromT(__typeArgs: $.GenericTypeArgs | undefined, v: any): number {
	return $.genericConvertFrom(__typeArgs, "T", "int", v)
}

export function toUint8(__typeArgs: $.GenericTypeArgs | undefined, v: any): number {
	return $.genericConvertFrom(__typeArgs, "T", "uint8", v)
}

export function zero(__typeArgs: $.GenericTypeArgs | undefined): any {
	let z: any = $.genericZero(__typeArgs, "T", null)
	return z
}

export function total<T>(__typeArgs: $.GenericTypeArgs | undefined, xs: $.Slice<T>): any {
	let sum: any = $.genericZero(__typeArgs, "T", null)
	for (let __goscriptRangeTarget0 = xs, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let x = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any)
		sum = $.genericBinary(__typeArgs, "T", "+", sum, x)
	}
	return sum
}

export function twice(__typeArgs: $.GenericTypeArgs | undefined, b: Box | $.VarRef<Box> | null): any {
	const b$: Box = b == null ? $.pointerTarget<Box>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Box>(b)
	return $.genericBinary(__typeArgs, "T", "+", (b$ as Box).Val, (b$ as Box).Val)
}

export function switchV(__typeArgs: $.GenericTypeArgs | undefined, v: any): string {
	{
		let __goscriptSwitch0 = v
		switch ((true as boolean)) {
			case $.genericEqual(__typeArgs, "T", __goscriptSwitch0, 0):
			{
				return "zero"
				break
			}
			case $.genericEqual(__typeArgs, "T", __goscriptSwitch0, 1099511627776):
			{
				return "forty"
				break
			}
		}
	}
	return "other"
}

export async function everyTarget(__typeArgs: $.GenericTypeArgs | undefined, seed: any): globalThis.Promise<void> {
	let m = $.makeMap<string, any>([["a", seed], ["b", seed]])
	const __goscriptMap0 = m
	const __goscriptMapKey0 = "a"
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap0, __goscriptMapKey0, $.genericZero(__typeArgs, "T", null))[0], 3))
	const __goscriptMap1 = m
	const __goscriptMapKey1 = "a"
	$.mapSet(__goscriptMap1, __goscriptMapKey1, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap1, __goscriptMapKey1, $.genericZero(__typeArgs, "T", null))[0], 1))
	const __goscriptMap2 = m
	const __goscriptMapKey2 = "b"
	$.mapSet(__goscriptMap2, __goscriptMapKey2, $.genericBinary(__typeArgs, "T", "-", $.mapGet<string, any, any>(__goscriptMap2, __goscriptMapKey2, $.genericZero(__typeArgs, "T", null))[0], 1))
	$.mapSet(m, "c", seed)
	const __goscriptMap3 = m
	const __goscriptMapKey3 = "c"
	$.mapSet(__goscriptMap3, __goscriptMapKey3, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap3, __goscriptMapKey3, $.genericZero(__typeArgs, "T", null))[0], 1))
	await $.println("target map:", $.mapGet<string, any, any>(m, "a", $.genericZero(__typeArgs, "T", null))[0], $.mapGet<string, any, any>(m, "b", $.genericZero(__typeArgs, "T", null))[0], $.mapGet<string, any, any>(m, "c", $.genericZero(__typeArgs, "T", null))[0], $.len(m))
	await $.println("target map missing:", $.mapGet<string, any, any>(m, "zzz", $.genericZero(__typeArgs, "T", null))[0], $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(m, "zzz", $.genericZero(__typeArgs, "T", null))[0], 1))

	// A map inside a struct and a slice, and a map of maps.
	let outer = $.anonymousStructValue({Inner: $.makeMap<string, any>([["k", seed]])}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Inner", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }), [0], 0, true)] })
	const __goscriptMap4 = outer.Inner
	const __goscriptMapKey4 = "k"
	$.mapSet(__goscriptMap4, __goscriptMapKey4, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap4, __goscriptMapKey4, $.genericZero(__typeArgs, "T", null))[0], 1))
	await $.println("target struct map:", $.mapGet<string, any, any>(outer.Inner, "k", $.genericZero(__typeArgs, "T", null))[0])
	let list = $.arrayToSlice<globalThis.Map<string, any> | null>([$.makeMap<string, any>([["k", seed]])])
	const __goscriptMap5 = $.arrayIndex(list!, 0)
	const __goscriptMapKey5 = "k"
	$.mapSet(__goscriptMap5, __goscriptMapKey5, $.genericBinary(__typeArgs, "T", "-", $.mapGet<string, any, any>(__goscriptMap5, __goscriptMapKey5, $.genericZero(__typeArgs, "T", null))[0], 1))
	await $.println("target slice map:", $.mapGet<string, any, any>($.arrayIndex(list!, 0), "k", $.genericZero(__typeArgs, "T", null))[0])
	let nested = $.makeMap<string, globalThis.Map<string, any> | null>([["o", $.makeMap<string, any>([["i", seed]])]])
	const __goscriptMap6 = $.mapGet<string, globalThis.Map<string, any> | null, globalThis.Map<string, any> | null>(nested, "o", null)[0]
	const __goscriptMapKey6 = "i"
	$.mapSet(__goscriptMap6, __goscriptMapKey6, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap6, __goscriptMapKey6, $.genericZero(__typeArgs, "T", null))[0], 2))
	await $.println("target nested map:", $.mapGet<string, any, any>($.mapGet<string, globalThis.Map<string, any> | null, globalThis.Map<string, any> | null>(nested, "o", null)[0], "i", $.genericZero(__typeArgs, "T", null))[0])

	// A slice element, a struct field, a pointer dereference and a variable.
	let xs = $.arrayToSlice<any>([seed, seed])
	$.sliceElems(xs!)[$.sliceSlot(xs!, 1)] = $.genericBinary(__typeArgs, "T", "+", $.sliceElems(xs!)[$.sliceSlot(xs!, 1)], 5)
	$.sliceElems(xs!)[$.sliceSlot(xs!, 1)] = $.genericBinary(__typeArgs, "T", "+", $.sliceElems(xs!)[$.sliceSlot(xs!, 1)], 1)
	await $.println("target slice:", $.arrayIndex(xs!, 0), $.arrayIndex(xs!, 1))
	let bx = new boxed(false, seed)
	let bx$: boxed = bx == null ? $.pointerTarget<boxed>(bx) : (bx as any).__isVarRef === true ? (bx as any).value : (bx as any).__goValue === undefined ? (bx as any) : $.pointerTarget<boxed>(bx);
	;(bx$ as boxed).At = $.genericBinary(__typeArgs, "T", "+", (bx$ as boxed).At, 1);
	;(bx$ as boxed).At = $.genericBinary(__typeArgs, "T", "+", (bx$ as boxed).At, 4)
	await $.println("target field:", (bx$ as boxed).At)
	let ptr = $.fieldRef((bx$ as boxed), "At")
	$.genericPointerRef(ptr).value = $.genericBinary(__typeArgs, "T", "+", $.genericPointerRef(ptr).value, 1)
	await $.println("target deref:", (bx$ as boxed).At)
	let v: any = seed;
	;(v) = $.genericBinary(__typeArgs, "T", "+", (v), 1)
	v = $.genericBinary(__typeArgs, "T", "-", v, 1)
	await $.println("target paren:", v)

	// The map and key expressions of a map element step are read once.
	let calls = 0
	let pick = $.functionValue((): globalThis.Map<string, any> | null => {
		calls++
		return m
	}, ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })] } as $.FunctionTypeInfo))
	const __goscriptMap7 = m
	const __goscriptMapKey7 = "a"
	$.mapSet(__goscriptMap7, __goscriptMapKey7, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap7, __goscriptMapKey7, $.genericZero(__typeArgs, "T", null))[0], 1))
	const __goscriptMap8 = pick()
	const __goscriptMapKey8 = "a"
	$.mapSet(__goscriptMap8, __goscriptMapKey8, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap8, __goscriptMapKey8, $.genericZero(__typeArgs, "T", null))[0], 1))
	await $.println("target once:", calls, $.mapGet<string, any, any>(m, "a", $.genericZero(__typeArgs, "T", null))[0])
}

export async function typedConstants(__typeArgs: $.GenericTypeArgs | undefined): globalThis.Promise<any> {
	let mx: any = $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n)
	let mn: any = $.genericConvert<any>(__typeArgs, "T", -9223372036854775808n)
	await $.println("constant declared:", mx, mn, $.genericBinary(__typeArgs, "T", "+", mx, 1), $.genericBinary(__typeArgs, "T", "-", mn, 1), $.genericUnary(__typeArgs, "T", "-", mn))
	let m = $.makeMap<string, any>([["max", mx]])
	await $.println("constant map:", $.mapGet<string, any, any>(m, "max", $.genericZero(__typeArgs, "T", null))[0])
	let xs = $.arrayToSlice<any>([mx, mn])
	await $.println("constant slice:", $.arrayIndex(xs!, 0), $.arrayIndex(xs!, 1))
	let bx = new boxed(true, mx)
	await $.println("constant field:", bx.At)
	await $.println("constant typed:", $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n), $.genericConvert<any>(__typeArgs, "T", -9223372036854775808n))
	await $.println("constant compare:", $.genericEqual(__typeArgs, "T", mx, $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n)), $.genericCompare(__typeArgs, "T", "<", mx, $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n)), $.genericEqual(__typeArgs, "T", $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n), mx))
	await $.println("constant add:", $.genericBinary(__typeArgs, "T", "+", mx, $.genericConvert<any>(__typeArgs, "T", 9223372036854775806n)), $.genericBinary(__typeArgs, "T", "+", mn, $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n)))
	return (mint({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}) as any)
}

export function mint(__typeArgs: $.GenericTypeArgs | undefined): any {
	let v: any = $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n)
	return v
}

export async function typedIntConstants(__typeArgs: $.GenericTypeArgs | undefined): globalThis.Promise<any> {
	let mx: any = $.genericConvert<any>(__typeArgs, "T", 9223372036854775807n)
	let mn: any = $.genericConvert<any>(__typeArgs, "T", -9223372036854775808n)
	await $.println("iconstant declared:", mx, mn, $.genericBinary(__typeArgs, "T", "+", mx, 1), $.genericBinary(__typeArgs, "T", "-", mn, 1))
	return mx
}

export async function typedUintConstants(__typeArgs: $.GenericTypeArgs | undefined): globalThis.Promise<any> {
	let mx: any = $.genericConvert<any>(__typeArgs, "T", 18446744073709551615n)
	// A constant of the type parameter's type beyond any int enters as a
	// variable of the type; Go accepts it where the type set holds its value.
	let top: any = $.genericConvert<any>(__typeArgs, "T", 18446744073709551615n)
	await $.println("uconstant declared:", mx, $.genericBinary(__typeArgs, "T", "+", mx, 1), top)
	await $.println("uconstant compare:", $.genericEqual(__typeArgs, "T", mx, top), $.genericCompare(__typeArgs, "T", ">", mx, 0), $.genericEqual(__typeArgs, "T", $.genericBinary(__typeArgs, "T", "+", top, 1), 0))
	await $.println("uconstant add:", $.genericBinary(__typeArgs, "T", "+", mx, $.genericConvert<any>(__typeArgs, "T", 18446744073709551615n)), $.genericBinary(__typeArgs, "T", "+", mx, $.genericConvert<any>(__typeArgs, "T", 18446744073709551614n)))
	return top
}

export async function everyTargetU(__typeArgs: $.GenericTypeArgs | undefined, seed: any): globalThis.Promise<void> {
	let m = $.makeMap<string, any>([["a", seed]])
	const __goscriptMap9 = m
	const __goscriptMapKey9 = "a"
	$.mapSet(__goscriptMap9, __goscriptMapKey9, $.genericBinary(__typeArgs, "T", "-", $.mapGet<string, any, any>(__goscriptMap9, __goscriptMapKey9, $.genericZero(__typeArgs, "T", null))[0], 1))
	const __goscriptMap10 = m
	const __goscriptMapKey10 = "a"
	$.mapSet(__goscriptMap10, __goscriptMapKey10, $.genericBinary(__typeArgs, "T", "-", $.mapGet<string, any, any>(__goscriptMap10, __goscriptMapKey10, $.genericZero(__typeArgs, "T", null))[0], 8))
	await $.println("utarget map:", $.mapGet<string, any, any>(m, "a", $.genericZero(__typeArgs, "T", null))[0], $.mapGet<string, any, any>(m, "missing", $.genericZero(__typeArgs, "T", null))[0])
	let xs = $.arrayToSlice<any>([seed])
	$.sliceElems(xs!)[$.sliceSlot(xs!, 0)] = $.genericBinary(__typeArgs, "T", "-", $.sliceElems(xs!)[$.sliceSlot(xs!, 0)], 8)
	$.sliceElems(xs!)[$.sliceSlot(xs!, 0)] = $.genericBinary(__typeArgs, "T", "-", $.sliceElems(xs!)[$.sliceSlot(xs!, 0)], 1)
	await $.println("utarget slice:", $.arrayIndex(xs!, 0))
	let bx = new boxed(false, seed)
	let bx$: boxed = bx == null ? $.pointerTarget<boxed>(bx) : (bx as any).__isVarRef === true ? (bx as any).value : (bx as any).__goValue === undefined ? (bx as any) : $.pointerTarget<boxed>(bx);
	;(bx$ as boxed).At = $.genericBinary(__typeArgs, "T", "-", (bx$ as boxed).At, 1)
	await $.println("utarget field:", (bx$ as boxed).At)
}

export async function everyNarrow(__typeArgs: $.GenericTypeArgs | undefined, seed: any): globalThis.Promise<void> {
	let m = $.makeMap<string, any>([["a", seed]])
	const __goscriptMap11 = m
	const __goscriptMapKey11 = "a"
	$.mapSet(__goscriptMap11, __goscriptMapKey11, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap11, __goscriptMapKey11, $.genericZero(__typeArgs, "T", null))[0], 3))
	const __goscriptMap12 = m
	const __goscriptMapKey12 = "a"
	$.mapSet(__goscriptMap12, __goscriptMapKey12, $.genericBinary(__typeArgs, "T", "+", $.mapGet<string, any, any>(__goscriptMap12, __goscriptMapKey12, $.genericZero(__typeArgs, "T", null))[0], 1))
	const __goscriptMap13 = m
	const __goscriptMapKey13 = "b"
	$.mapSet(__goscriptMap13, __goscriptMapKey13, $.genericBinary(__typeArgs, "T", "-", $.mapGet<string, any, any>(__goscriptMap13, __goscriptMapKey13, $.genericZero(__typeArgs, "T", null))[0], 1))
	await $.println("ntarget map:", $.mapGet<string, any, any>(m, "a", $.genericZero(__typeArgs, "T", null))[0], $.mapGet<string, any, any>(m, "b", $.genericZero(__typeArgs, "T", null))[0], $.mapGet<string, any, any>(m, "missing", $.genericZero(__typeArgs, "T", null))[0])
	let xs = $.arrayToSlice<any>([seed])
	$.sliceElems(xs!)[$.sliceSlot(xs!, 0)] = $.genericBinary(__typeArgs, "T", "*", $.sliceElems(xs!)[$.sliceSlot(xs!, 0)], 3)
	$.sliceElems(xs!)[$.sliceSlot(xs!, 0)] = $.genericBinary(__typeArgs, "T", "-", $.sliceElems(xs!)[$.sliceSlot(xs!, 0)], 1)
	await $.println("ntarget slice:", $.arrayIndex(xs!, 0))
	let bx = new boxed(false, seed)
	let bx$: boxed = bx == null ? $.pointerTarget<boxed>(bx) : (bx as any).__isVarRef === true ? (bx as any).value : (bx as any).__goValue === undefined ? (bx as any) : $.pointerTarget<boxed>(bx);
	;(bx$ as boxed).At = $.genericBinary(__typeArgs, "T", "+", (bx$ as boxed).At, 1)
	await $.println("ntarget field:", (bx$ as boxed).At)
	let v: any = seed;
	;(v) = $.genericBinary(__typeArgs, "T", "-", (v), 1)
	await $.println("ntarget paren:", v)
}

export function smallConstants(__typeArgs: $.GenericTypeArgs | undefined): any {
	let v: any = 100
	let xs = $.arrayToSlice<any>([100])
	return $.genericBinary(__typeArgs, "T", "+", $.genericBinary(__typeArgs, "T", "+", v, $.arrayIndex(xs!, 0)), 1)
}

export function makeLen(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	return $.sliceLen($.makeSlice<number>($.genericIndexNumber(__typeArgs, "T", n), undefined, "number"))
}

export function makeCap(__typeArgs: $.GenericTypeArgs | undefined, n: any, c: any): number {
	let s = $.makeSlice<number>($.genericIndexNumber(__typeArgs, "T", n), $.genericIndexNumber(__typeArgs, "T", c), "number")
	return $.sliceLen(s) + $.cap(s)
}

export function makeChanCap(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	return $.cap($.makeChannel<number>($.genericIndexNumber(__typeArgs, "T", n), 0, "both"))
}

export function makeMapLen(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let m = $.makeMap<number, number>()
	$.mapSet(m, 1, 2)
	return $.len(m)
}

export function makeBytes(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	return $.sliceLen($.makeSlice<number>($.genericIndexNumber(__typeArgs, "T", n), undefined, "byte"))
}

export function makeBytesCap(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	return $.cap($.makeSlice<number>(0, $.genericIndexNumber(__typeArgs, "T", n), "byte"))
}

export function makeFloats(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	return $.sliceLen($.makeSlice<number>($.genericIndexNumber(__typeArgs, "T", n), undefined, "float64"))
}

export function indexSlice(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let s = $.arrayToSlice<number>([4, 5, 6, 7])
	return $.plainSliceIndex(s!, $.genericIndexNumber(__typeArgs, "T", n))
}

export function setSlice(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let s = $.arrayToSlice<number>([1, 2, 3, 4])
	$.sliceElems(s!)[$.sliceSlot(s!, $.genericIndexNumber(__typeArgs, "T", n))] = 99
	return $.plainSliceIndex(s!, $.genericIndexNumber(__typeArgs, "T", n))
}

export function indexWindow(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let s = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	let w = $.goSlice(s, 1, undefined)
	return $.plainSliceIndex(w!, $.genericIndexNumber(__typeArgs, "T", n))
}

export function setWindow(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let s = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	let w = $.goSlice(s, 1, 4)
	$.sliceElems(w!)[$.sliceSlot(w!, $.genericIndexNumber(__typeArgs, "T", n))] = 99
	return $.plainSliceIndex(s!, $.genericIndexNumber(__typeArgs, "T", $.genericBinary(__typeArgs, "T", "+", 1, n)))
}

export function indexBytes(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let b = new Uint8Array([97, 98, 99, 100])
	return $.typedSliceIndex(b!, $.genericIndexNumber(__typeArgs, "T", n))
}

export function indexString(__typeArgs: $.GenericTypeArgs | undefined, n: any): number {
	let s = "abcd"
	return $.indexString(s, $.genericIndexNumber(__typeArgs, "T", n))
}

export function sliceBounds(__typeArgs: $.GenericTypeArgs | undefined, lo: any, hi: any): number {
	let s = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	let t = $.goSlice(s, $.genericIndexNumber(__typeArgs, "T", lo), $.genericIndexNumber(__typeArgs, "T", hi))
	return $.sliceLen(t) + $.cap(t)
}

export function sliceThree(__typeArgs: $.GenericTypeArgs | undefined, lo: any, hi: any, mx: any): number {
	let s = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	let t = $.goSlice(s, $.genericIndexNumber(__typeArgs, "T", lo), $.genericIndexNumber(__typeArgs, "T", hi), $.genericIndexNumber(__typeArgs, "T", mx))
	return $.sliceLen(t) + $.cap(t)
}

export async function _catch(fn: (() => void) | null): globalThis.Promise<string> {
	let msg = ""
	msg = "no panic"
	await (async () => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				{
					let r = $.recover()
					if (r != null) {
						{
							let [err, ok] = $.typeAssertTuple<$.GoError>(r, "error")
							if (ok) {
								msg = ((err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error() as string)
							} else {
								msg = "non-error panic"
							}
						}
					}
				}
			})() })
			void (__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	return msg
}

export async function main(): globalThis.Promise<void> {
	let maxi = 9223372036854775807n
	let mini = -9223372036854775808n
	await $.println("int64 add wrap", add(__goscriptStatic0(), maxi, 1n))
	await $.println("int64 sub wrap", sub(__goscriptStatic0(), mini, 1n))
	await $.println("int64 mul wrap", mul(__goscriptStatic0(), 4611686018427387904n, 4n))
	await $.println("int64 div", quo(__goscriptStatic0(), -9n, 2n), quo(__goscriptStatic0(), mini, -1n))
	await $.println("int64 rem", rem(__goscriptStatic0(), -9n, 2n), rem(__goscriptStatic0(), mini, -1n))
	await $.println("int64 bits", band(__goscriptStatic0(), -1n, 4660n), bor(__goscriptStatic0(), 1099511627776n, 1n), bxor(__goscriptStatic0(), 5n, -1n), bandnot(__goscriptStatic0(), 255n, 15n))
	await $.println("int64 shifts", shl(__goscriptStatic0(), 1n, 40), shl(__goscriptStatic0(), 1n, 63), shl(__goscriptStatic0(), 1n, 64), shr(__goscriptStatic0(), mini, 63), shr(__goscriptStatic0(), -16n, 2))
	await $.println("int64 unary", neg(__goscriptStatic0(), 1n), neg(__goscriptStatic0(), mini), compl(__goscriptStatic0(), 5n), plus(__goscriptStatic0(), 7n))
	await $.println("int64 compare", less(__goscriptStatic0(), mini, 0n), lessEq(__goscriptStatic0(), maxi, maxi), greater(__goscriptStatic0(), 1n, 2n), eq(__goscriptStatic0(), maxi, maxi), neq(__goscriptStatic0(), maxi, maxi))

	await $.println("int64 literals", lit(__goscriptStatic0(), 1099511627776n), litSub(__goscriptStatic0(), 1099511627776n), litMul(__goscriptStatic0(), 4611686018427387904n), litQuo(__goscriptStatic0(), maxi), litRem(__goscriptStatic0(), -9n), litShift(__goscriptStatic0(), 1n))
	await $.println("int64 literal compare", litCmp(__goscriptStatic0(), 1099511627776n), litCmp(__goscriptStatic0(), 2199023255552n), litEq(__goscriptStatic0(), zero(__goscriptStatic0())), litEq(__goscriptStatic0(), 1n))

	await $.println("uint64 add wrap", uadd(__goscriptStatic1(), 18446744073709551615n, 1n))
	await $.println("uint64 sub wrap", usub(__goscriptStatic1(), 0n, 1n))
	await $.println("uint64 mul wrap", umul(__goscriptStatic1(), 9223372036854775808n, 2n))
	await $.println("uint64 div", uquo(__goscriptStatic1(), 18446744073709551615n, 3n), urem(__goscriptStatic1(), 18446744073709551615n, 3n))
	await $.println("uint64 bits", uand(__goscriptStatic1(), 9223372036854776063n, 15n), uor(__goscriptStatic1(), 9223372036854775808n, 1n), uxor(__goscriptStatic1(), 18446744073709551615n, 15n), uandnot(__goscriptStatic1(), 255n, 15n))
	await $.println("uint64 shifts", ushl(__goscriptStatic1(), 1n, 63), ushl(__goscriptStatic1(), 1n, 64), ushr(__goscriptStatic1(), 9223372036854775808n, 63), ushr(__goscriptStatic1(), 18446744073709551615n, 1))
	await $.println("uint64 unary", uneg(__goscriptStatic1(), 1n), uneg(__goscriptStatic1(), 0n), ucompl(__goscriptStatic1(), 0n))
	await $.println("uint64 compare", uless(__goscriptStatic1(), 1n, 9223372036854775808n), ulit(__goscriptStatic1(), 9223372036854775808n), ulitCmp(__goscriptStatic1(), 2199023255552n), ueq(__goscriptStatic1(), 9223372036854775808n, 9223372036854775808n))

	await $.println("int narrow", iadd(__goscriptStatic2(), 120, 120), iadd(__goscriptStatic3(), 32767, 1), iadd(__goscriptStatic4(), 2147483647, 1), iadd(__goscriptStatic5(), -1, 1))
	await $.println("int narrow mul", imul(__goscriptStatic2(), 100, 2), imul(__goscriptStatic4(), 1048576, 4096))
	await $.println("int narrow div", iquo(__goscriptStatic2(), -128, -1), irem(__goscriptStatic2(), -128, -1), iquo(__goscriptStatic4(), -9, 2))
	await $.println("int narrow shifts", ishl(__goscriptStatic2(), 1, 7), ishl(__goscriptStatic2(), 1, 8), ishr(__goscriptStatic2(), -16, 1), ishl(__goscriptStatic5(), 1, 40), ishr(__goscriptStatic5(), -16, 2))
	await $.println("int narrow unary", ineg(__goscriptStatic2(), -128), ineg(__goscriptStatic4(), -2147483648), icompl(__goscriptStatic2(), 5), ixor(__goscriptStatic3(), 255, -1))
	await $.println("int narrow compare", iless(__goscriptStatic2(), -1, 1), ilit(__goscriptStatic2(), 127))
	await $.println("uint narrow", u2add(__goscriptStatic6(), 250, 10), u2sub(__goscriptStatic7(), 1, 2), u2xor(__goscriptStatic8(), 255, 15))
	await $.println("uint narrow shifts", u2shr(__goscriptStatic6(), 250, 1), u2shl(__goscriptStatic6(), 200, 1), u2shr(__goscriptStatic9(), $.uint("9223372036854775808", 64), 63), u2compl(__goscriptStatic6(), 5))
	await $.println("uint narrow literal", u2lit(__goscriptStatic9(), 1099511627776))

	await $.println("mixed", mixAdd(__goscriptStatic0(), 4611686018427387904n, 4611686018427387904n), mixSub(__goscriptStatic1(), 0n, 1n), mixCmp(__goscriptStatic1(), 9223372036854775808n, 1n), mixCmp(__goscriptStatic0(), -1n, 1n))
	await $.println("ordered", ordAdd(__goscriptStatic0(), 1n, 2n), ordCmp(__goscriptStatic10(), "a", "b"), ordEq(__goscriptStatic11(), 1.5, 1.5), ordEq(__goscriptStatic0(), 1n, 1n))
	await $.println("strings", strAdd(__goscriptStatic10(), "a", "b"), strCmp(__goscriptStatic10(), "a", "b"))

	await $.println("named", add(__goscriptStatic12(), 1000n, 500n))

	await $.println("steps", stepUp(__goscriptStatic0(), 4611686018427387904n), stepUp(__goscriptStatic2(), 100), stepUp(__goscriptStatic6(), 250), stepUp(__goscriptStatic5(), 1099511627776), stepUp(__goscriptStatic9(), 1099511627776))
	await $.println("steps down", stepDown(__goscriptStatic0(), mini), stepDown(__goscriptStatic6(), 0), stepDown(__goscriptStatic4(), -2147483648))

	await $.println("convert", widen(__goscriptStatic2(), -5), widen(__goscriptStatic1(), 9223372036854775808n), narrow(__goscriptStatic0(), 1099511627776n), toByte(__goscriptStatic0(), 300n), toByte(__goscriptStatic3(), -1))
	await $.println("convert float", toFloat(__goscriptStatic0(), 1099511627776n) == 1099511627776.0, toFloat(__goscriptStatic0(), -5n) == -5.0, toFloat(__goscriptStatic1(), 9223372036854775808n) == 9223372036854775808.0)
	await $.println("convert rune", toRune(__goscriptStatic0(), 65n))
	await $.println("convert from T", fromT(__goscriptStatic0(), 1099511627776n), toUint8(__goscriptStatic0(), 300n))

	await $.println("slice element", total(__goscriptStatic0(), $.arrayToSlice<bigint>([1n, 2n, 3n])), total(__goscriptStatic2(), ($.typedSliceOf(Int8Array, [120, 120]) as $.Slice<number>)), total(__goscriptStatic1(), $.arrayToSlice<bigint>([9223372036854775808n, 9223372036854775808n])))
	let b = $.genericInstance(new Box(false, 1099511627776n, "x"), __goscriptStatic13)
	await $.println("struct field", (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Box).Add(__goscriptStatic0(), 1n) : Box.prototype.Add.call(b, __goscriptStatic0(), 1n)), twice(__goscriptStatic0(), b), $.pointerValue<Box>(b).Tag)

	await $.println("zero", zero(__goscriptStatic0()), zero(__goscriptStatic2()), zero(__goscriptStatic1()))
	await $.println("switch", switchV(__goscriptStatic0(), 0n), switchV(__goscriptStatic0(), 1099511627776n), switchV(__goscriptStatic0(), 2n))

	let z8 = 0
	let zi = 0n
	let zu = 0n
	let n = -1
	await $.println("targets int64")
	await everyTarget(__goscriptStatic0(), -7n)
	await $.println("targets uint64")
	await everyTargetU(__goscriptStatic1(), 7n)
	await $.println("targets narrow")
	await everyNarrow(__goscriptStatic2(), -7)
	await everyNarrow(__goscriptStatic4(), -7)
	await $.println("constants int64")
	await $.println(await typedConstants(__goscriptStatic0()))
	await $.println("constants uint64")
	await $.println(await typedUintConstants(__goscriptStatic1()))
	await $.println("constants int64")
	await $.println(await typedIntConstants(__goscriptStatic0()))
	await $.println("constants small")
	await $.println(smallConstants(__goscriptStatic5()), smallConstants(__goscriptStatic0()), smallConstants(__goscriptStatic6()))
	await $.println("constants narrow")
	let c8 = 127
	let cmin = -128
	await $.println($.int(((c8 + 1) << 24 >> 24), 8), $.int(((cmin - 1) << 24 >> 24), 8))
	await $.println("divide by zero", await _catch($.functionValue(async () => {
		await $.println(quo(__goscriptStatic0(), 1n, zi))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("divide by zero narrow", await _catch($.functionValue(async () => {
		await $.println(iquo(__goscriptStatic2(), 1, z8))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("divide by zero uint", await _catch($.functionValue(async () => {
		await $.println(uquo(__goscriptStatic1(), 1n, zu))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("remainder by zero", await _catch($.functionValue(async () => {
		await $.println(rem(__goscriptStatic0(), 1n, zi))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative shift", await _catch($.functionValue(async () => {
		await $.println(ishl(__goscriptStatic5(), 1, 0))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative shift right", await _catch($.functionValue(async () => {
		await $.println(ishr(__goscriptStatic5(), -16, 0))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative count", await _catch($.functionValue(async () => {
		await $.println(ishl(__goscriptStatic5(), 1, $.uint(n, 64)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative signed narrow", await _catch($.functionValue(async () => {
		await $.println(ishlN(__goscriptStatic2(), 1, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative signed narrow right", await _catch($.functionValue(async () => {
		await $.println(ishrN(__goscriptStatic2(), -16, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative signed int", await _catch($.functionValue(async () => {
		await $.println(ishlN(__goscriptStatic5(), 1, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("negative signed uint64", await _catch($.functionValue(async () => {
		await $.println(ushrN(__goscriptStatic1(), 1n, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))

	// A value of the type parameter that a length, capacity, index or bound
	// consumes as a number converts for a bigint type argument.
	await $.println("make len", makeLen(__goscriptStatic5(), 4), makeLen(__goscriptStatic2(), 3), makeLen(__goscriptStatic0(), 4n), makeLen(__goscriptStatic1(), 4n))
	await $.println("make cap", makeCap(__goscriptStatic5(), 2, 5), makeCap(__goscriptStatic0(), 2n, 5n), makeCap(__goscriptStatic1(), 2n, 5n))
	await $.println("make chan cap", makeChanCap(__goscriptStatic5(), 3), makeChanCap(__goscriptStatic0(), 3n), makeChanCap(__goscriptStatic1(), 3n))
	await $.println("make map len", makeMapLen(__goscriptStatic5(), 1), makeMapLen(__goscriptStatic0(), 8n), makeMapLen(__goscriptStatic1(), 8n))
	await $.println("make bytes", makeBytes(__goscriptStatic5(), 3), makeBytes(__goscriptStatic0(), 3n))
	await $.println("make bytes cap", makeBytesCap(__goscriptStatic5(), 5), makeBytesCap(__goscriptStatic0(), 5n))
	await $.println("make floats", makeFloats(__goscriptStatic5(), 4), makeFloats(__goscriptStatic0(), 4n))
	await $.println("index slice", indexSlice(__goscriptStatic5(), 2), indexSlice(__goscriptStatic0(), 2n), indexSlice(__goscriptStatic1(), 2n))
	await $.println("set slice", setSlice(__goscriptStatic5(), 2), setSlice(__goscriptStatic0(), 2n), setSlice(__goscriptStatic1(), 2n))
	await $.println("index window", indexWindow(__goscriptStatic5(), 2), indexWindow(__goscriptStatic0(), 2n), indexWindow(__goscriptStatic1(), 2n))
	await $.println("set window", setWindow(__goscriptStatic5(), 1), setWindow(__goscriptStatic0(), 1n), setWindow(__goscriptStatic1(), 1n))
	await $.println("index bytes", indexBytes(__goscriptStatic5(), 1), indexBytes(__goscriptStatic0(), 1n), indexBytes(__goscriptStatic1(), 1n))
	await $.println("index string", indexString(__goscriptStatic5(), 1), indexString(__goscriptStatic0(), 1n), indexString(__goscriptStatic1(), 1n))
	await $.println("slice bounds", sliceBounds(__goscriptStatic5(), 1, 3), sliceBounds(__goscriptStatic0(), 1n, 3n), sliceBounds(__goscriptStatic1(), 1n, 3n))
	await $.println("slice three", sliceThree(__goscriptStatic5(), 1, 2, 3), sliceThree(__goscriptStatic0(), 1n, 2n, 3n), sliceThree(__goscriptStatic1(), 1n, 2n, 3n))
	n
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int16"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64", "main.Millis"), zero: () => 0n }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ([{Add: (receiver: any, ...args: any[]) => (Box.prototype.Add as any).call($.pointerValueOrNil(receiver), __goscriptStatic0(), ...$.stripGenericTypeArgs(args))}, [$.methodSignature("Add", [/* @__PURE__ */ $.basicType("int64")], [/* @__PURE__ */ $.basicType("int64")], true, false)]])
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
