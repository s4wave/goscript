// Generated file based on package_import_dot_generic.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as maps from "@goscript/maps/index.js"
import * as slices from "@goscript/slices/index.js"
import type * as iter from "@goscript/iter/index.js"

export type names = $.Slice<string>

$.registerNamedType("main.names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")));

export type counts = globalThis.Map<string, number> | null

$.registerNamedType("main.counts", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export async function main(): globalThis.Promise<void> {
	// Dot imported generic functions infer their types.
	let a = $.arrayToSlice<number>([3, 1, 2])
	slices.Sort(a)
	fmt.Println($.interfaceValue(a, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), slices.Contains(a, 2), $.basicInterfaceValue(slices.Index(a, 3), "int"), $.basicInterfaceValue(slices.Max(a), "int"), $.interfaceValue(Reversed(__goscriptStatic0(), a), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	slices.SortFunc(a, $.functionValue((x: number, y: number): number => {
		return y - x
	}, __goscriptStatic1()))
	fmt.Println($.interfaceValue(a, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue(slices.IndexFunc(a, $.functionValue((x: number): boolean => {
		return x < 3
	}, __goscriptStatic2())), "int"))
	let g = (slices.Grow(null, 4, () => (0 as number)) as $.Slice<number>)
	fmt.Println($.basicInterfaceValue($.sliceLen(g), "int"), $.cap(g) >= 4)

	// So do explicit instantiations, called or used as values.
	let n = ((slices.Clone(($.arrayToSlice<string>(["b", "a"]) as names)) as names) as names)
	slices.Sort((n as names))
	fmt.Println($.interfaceValue(n, "main.names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"), "main.names")), slices.Equal((n as names), ($.arrayToSlice<string>(["a", "b"]) as names)))
	let m = (Copied(__goscriptStatic3(), $.makeMap<string, number>([["a", 1]])) as counts)
	fmt.Println($.interfaceValue(m, "main.counts", "main.counts"), $.basicInterfaceValue($.sliceLen(slices.Sorted(maps.Keys(m))), "int"))
	let max: ((x: $.Slice<number>) => number | globalThis.Promise<number>) | null = slices.Max
	let eq: ((s1: $.Slice<string>, s2: $.Slice<string>) => boolean | globalThis.Promise<boolean>) | null = slices.Equal
	fmt.Println($.basicInterfaceValue((max!(a) as number), "int"), (eq!(n, $.arrayToSlice<string>(["a", "b"])) as boolean))
}

export function Reversed(__typeArgs: $.GenericTypeArgs | undefined, s: any): any {
	let r = (slices.Clone(s) as any)
	slices.Reverse(r)
	return r
}

export function Copied(__typeArgs: $.GenericTypeArgs | undefined, m: any): any {
	let c = $.makeMap<any, any>(undefined, __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
	maps.Copy(c, m)
	return c
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, M: { type: "main.counts", zero: () => null }, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
