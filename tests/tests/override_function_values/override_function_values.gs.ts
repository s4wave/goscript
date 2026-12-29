// Generated file based on override_function_values.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as slices from "@goscript/slices/index.js"
import * as strings from "@goscript/strings/index.js"
import * as unicode from "@goscript/unicode/index.js"
import "@goscript/bytes/index.js"
import "@goscript/slices/index.js"
import "@goscript/strings/index.js"
import "@goscript/unicode/index.js"

export class trimmer {
	public declare trim: ((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null

	constructor(__goscriptValue?: boolean, trim$?: ((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null) {
		this.trim = trim$ ?? (null! as ((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): trimmer {
		return new trimmer(true, this.trim)
	}

	public __goscriptAssign(source: trimmer): this {
		this.trim = source.trim
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.trimmer",
		() => new trimmer(),
		[],
		trimmer,
		() => [{ name: "trim", key: "trim", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo) }]
	)
}

export function apply(f: ((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null, s: string): string {
	return (f!(s, unicode.IsDigit) as string)
}

export async function main(): globalThis.Promise<void> {
	// They go through a variable, a slice, a struct field and a parameter.
	let index: ((s: string, f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => number | globalThis.Promise<number>) | null = ((__goscriptFn: typeof strings.IndexFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.IndexFunc)
	fmt.Println($.basicInterfaceValue((index!("abC", unicode.IsUpper) as number), "int"))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null>([((__goscriptFn: typeof strings.TrimFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.TrimFunc), ((__goscriptFn: typeof strings.TrimLeftFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.TrimLeftFunc)]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as ((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null)
		fmt.Printf("%q %q\n", (f!("12ab3", unicode.IsDigit) as string), apply(f, "4c4"))
	}
	let t = new trimmer(true, ((__goscriptFn: typeof strings.TrimRightFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.TrimRightFunc))
	fmt.Printf("%q\n", (t.trim!("ab12", $.functionValue((r: number): boolean => {
		return r < 97
	}, __goscriptStatic0())) as string))

	// So do functions on bytes and generic ones.
	let fields: ((s: $.Slice<number>, f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => $.Slice<$.Slice<number>> | globalThis.Promise<$.Slice<$.Slice<number>>>) | null = ((__goscriptFn: typeof bytes.FieldsFunc) => (__goscriptArg0: $.Slice<number>, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(bytes.FieldsFunc)
	fmt.Printf("%q\n", $.interfaceValue((fields!(new Uint8Array([97, 49, 98, 50]), unicode.IsDigit) as $.Slice<$.Slice<number>>), "[][]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))))
	let sort: ((x: $.Slice<number>, cmp: ((a: number, b: number) => number | globalThis.Promise<number>) | null) => void) | null = (slices.SortFunc as ((x: $.Slice<number>, cmp: ((a: number, b: number) => number | globalThis.Promise<number>) | null) => void) | null)
	let s = $.arrayToSlice<number>([1, 3, 2])
	void (__goscriptAwait = sort!(s, $.functionValue((a: number, b: number): number => {
		return b - a
	}, __goscriptStatic1())), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	fmt.Println($.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
