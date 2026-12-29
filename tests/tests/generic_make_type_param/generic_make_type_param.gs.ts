// Generated file based on generic_make_type_param.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type Names = $.Slice<string>

$.registerNamedType("main.Names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")));

export type Counts = globalThis.Map<string, number> | null

$.registerNamedType("main.Counts", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export function Filter(__typeArgs: $.GenericTypeArgs | undefined, coll: any, keep: ((_p0: any) => boolean | globalThis.Promise<boolean>) | null): any {
	let out = $.makeSlice<any>(0, $.len(coll), $.genericSliceTypeHint(__typeArgs, "E"), () => ($.genericZero(__typeArgs, "E", null) as any))
	for (let __goscriptRangeTarget0 = coll, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let v = $.copyElement((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any))
		if ((keep!($.copyElement(v)) as boolean)) {
			out = $.append(out, v)
		}
	}
	return out
}

export function Reverse(__typeArgs: $.GenericTypeArgs | undefined, coll: any): any {
	let out = $.makeSlice<any>($.len(coll), undefined, $.genericSliceTypeHint(__typeArgs, "E"), () => ($.genericZero(__typeArgs, "E", null) as any))
	for (let __goscriptRangeTarget1 = coll, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let v = $.copyElement((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as any))
		$.sliceElems(out!)[$.sliceSlot(out!, ($.len(coll) - 1) - i)] = $.copyElement(v)
	}
	return out
}

export function Concat<S>(__typeArgs: $.GenericTypeArgs | undefined, colls: $.Slice<S>): any {
	let size = 0
	for (let __goscriptRangeTarget2 = colls, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let c = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as any)
		size += $.len(c)
	}
	let out = $.makeSlice<any>(0, size, $.genericSliceTypeHint(__typeArgs, "E"), () => ($.genericZero(__typeArgs, "E", null) as any))
	for (let __goscriptRangeTarget3 = colls, __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let c = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as any)
		out = $.appendSlice(out, c)
	}
	return out
}

export function Index<K>(__typeArgs: $.GenericTypeArgs | undefined, keys: $.Slice<K>, val: any): any {
	let m = $.makeMap<any, any>(undefined, __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
	for (let __goscriptRangeTarget4 = keys, __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget4), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow4.length; __rangeIndex++) {
		let k = (__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + __rangeIndex] as any)
		$.mapSet(m, k, $.copyElement(val))
	}
	return m
}

export function Buffered(__typeArgs: $.GenericTypeArgs | undefined, n: number): any {
	return $.makeChannel<any>(n, $.genericZero(__typeArgs, "E", null), "both")
}

export function Changed(__typeArgs: $.GenericTypeArgs | undefined, m: any, _from: any): any {
	let changed: any = $.genericZero(__typeArgs, "M", null)
	for (const [k, v] of m?.entries() ?? []) {
		if (!$.comparableEqual($.mapGet<any, any, any>(_from, k, $.genericZero(__typeArgs, "V", null))[0], v)) {
			if ((changed as any) == null) {
				changed = $.makeMap<any, any>([], __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
			}
			$.mapSet(changed, k, v)
		}
	}
	return changed
}

export function Literals(__typeArgs: $.GenericTypeArgs | undefined, key: any, val: any): [any, any, any] {
	return [$.arrayToSlice<any>([]), $.arrayToSlice<any>([$.copyElement(val), $.copyElement(val)]), $.makeMap<any, any>([[key, $.copyElement(val)]], __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })]
}

export async function main(): globalThis.Promise<void> {
	let evens = (Filter(__goscriptStatic1(), $.arrayToSlice<number>([1, 2, 3, 4, 5, 6]), $.functionValue((v: number): boolean => {
		return (v % 2) == 0
	}, __goscriptStatic0())) as $.Slice<number>)
	await $.println($.sliceLen(evens), $.cap(evens), $.plainSliceIndex(evens!, 0), $.plainSliceIndex(evens!, 1), $.plainSliceIndex(evens!, 2))

	let names = ((Reverse(__goscriptStatic2(), ($.arrayToSlice<string>(["a", "b", "c"]) as Names)) as Names) as Names)
	await $.println($.sliceLen((names as Names)), $.plainSliceIndex(names!, 0), $.plainSliceIndex(names!, 1), $.plainSliceIndex(names!, 2))

	let all = ((Concat(__goscriptStatic2(), $.arrayToSlice<Names>([($.arrayToSlice<string>(["x"]) as Names), ($.arrayToSlice<string>(["y", "z"]) as Names)])) as Names) as Names)
	await $.println($.sliceLen((all as Names)), $.cap((all as Names)), $.plainSliceIndex(all!, 0), $.plainSliceIndex(all!, 2))

	let counts = (Index(__goscriptStatic3(), $.arrayToSlice<string>(["p", "q"]), 7) as Counts)
	await $.println($.len(counts), $.mapGet<string, number, number>(counts, "p", 0)[0], $.mapGet<string, number, number>(counts, "q", 0)[0])

	let changed = (Changed(__goscriptStatic3(), counts, $.makeMap<string, number>([["p", 7]])) as Counts)
	await $.println($.len(changed), $.mapGet<string, number, number>(changed, "q", 0)[0], Changed(__goscriptStatic3(), counts, counts) == null)

	let __goscriptTuple0: any = Literals(__goscriptStatic4(), "k", 5)
	let empty: $.Slice<number> = (__goscriptTuple0[0] as $.Slice<number>)
	let pair: $.Slice<number> = (__goscriptTuple0[1] as $.Slice<number>)
	let single: Counts = (__goscriptTuple0[2] as Counts)
	await $.println(empty == null, $.sliceLen(empty), $.sliceLen(pair), $.plainSliceIndex(pair!, 1), $.mapGet<string, number, number>(single, "k", 0)[0])

	let ch = (Buffered(__goscriptStatic5(), 2) as $.Channel<number> | null)
	await $.chanSend(ch, 4)
	await $.println($.len(ch), $.cap(ch), await $.chanRecv(ch))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"), "main.Names"), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, M: { type: "main.Counts", zero: () => null }, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, M: { type: "main.Counts", zero: () => null }, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, C: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
