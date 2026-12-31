// Generated file based on generic_function_instantiation_value.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function identity(__typeArgs: $.GenericTypeArgs | undefined, value: any): any {
	return $.copyElement(value)
}

export function choose(__typeArgs: $.GenericTypeArgs | undefined): ((_p0: any) => any | globalThis.Promise<any>) | null {
	return $.functionValue((value: any): any => identity({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, value), ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function apply(f: ((_p0: number) => number | globalThis.Promise<number>) | null): number {
	return (f!(17) as number)
}

export let fixed: ((_p0: number) => number | globalThis.Promise<number>) | null = $.functionValue((value: any): any => identity(__goscriptStatic0(), value), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))

export function __goscript_set_fixed(__goscriptValue: ((_p0: number) => number | globalThis.Promise<number>) | null): void {
	fixed = __goscriptValue
}

export async function main(): globalThis.Promise<void> {
	await $.println((fixed!(11) as number), (choose(__goscriptStatic1())!("chosen") as string), apply($.functionValue((value: any): any => identity(__goscriptStatic0(), value), __goscriptStatic2())))
	let fn: ((value: number) => number | globalThis.Promise<number>) | null = $.functionValue((value: any): any => identity(__goscriptStatic0(), value), __goscriptStatic2())
	await $.println((fn!(7) as number))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
