// Generated file based on named_error_methods.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import "@goscript/io/index.js"

export type code = number

$.registerNamedValueType(
	"main.code",
	{As: (receiver: any, ...args: any[]) => (code_As as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Error: (receiver: any) => (code_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (code_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Timeout: (receiver: any) => (code_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("As", [["t", { kind: $.TypeKind.Interface, methods: [] }]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["t", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])]
);

$.registerNamedValueType(
	"*main.code",
	{As: (receiver: any, ...args: any[]) => (code_As as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Error: (receiver: any) => (code_Error as any)($.pointerValue(receiver)), Is: (receiver: any, ...args: any[]) => (code_Is as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Timeout: (receiver: any) => (code_Timeout as any)($.pointerValue(receiver))},
	[$.methodSignature("As", [["t", { kind: $.TypeKind.Interface, methods: [] }]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["t", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])]
);

export type msg = string

$.registerNamedValueType(
	"main.msg",
	{Error: (receiver: any) => (msg_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Unwrap: (receiver: any) => (msg_Unwrap as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Unwrap", [], ["error"])]
);

$.registerNamedValueType(
	"*main.msg",
	{Error: (receiver: any) => (msg_Error as any)($.pointerValue(receiver)), Unwrap: (receiver: any) => (msg_Unwrap as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Unwrap", [], ["error"])]
);

export function code_Error(c: code): string {
	return (fmt.Sprintf("code %d", $.basicInterfaceValue(c, "int")) as string)
}

export function code_Is(c: code, t: $.GoError): boolean {
	return (c == 1) && ($.comparableEqual(t, io.EOF))
}

export function code_Timeout(c: code): boolean {
	return c == 2
}

export function code_As(c: code, t: any): boolean {
	let __goscriptTuple0: any = $.typeAssertTuple<$.VarRef<string> | null>(t, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))
	let p: $.VarRef<string> | null = __goscriptTuple0[0]
	let ok: boolean = __goscriptTuple0[1]
	if (ok) {
		p!.value = "as"
	}
	return ok
}

export function msg_Error(m: msg): string {
	return m
}

export function msg_Unwrap(m: msg): $.GoError {
	return __goscriptStatic3()
}

export function _get(i: number): $.GoError {
	if (i == 0) {
		return __goscriptStatic3()
	}
	return __goscriptStatic7()
}

export function two(): [number, $.GoError] {
	return [1, __goscriptStatic8()]
}

export async function testX(): globalThis.Promise<void> {
	let e: $.GoError = __goscriptStatic3()
	fmt.Println(errors.Is($.pointerValueOrNil(e)!, $.pointerValueOrNil(io.EOF)!), errors.Is($.pointerValueOrNil(_get(0))!, $.pointerValueOrNil(io.EOF)!), errors.Is($.pointerValueOrNil(_get(1))!, $.pointerValueOrNil(io.EOF)!), (errors.Unwrap($.pointerValueOrNil(_get(1))!) as any))
	let [, e2] = two()
	let [to, ok] = $.typeAssertTuple<any>(e2, __goscriptStatic9())
	fmt.Println(ok, ok && (__goscriptAwait = (to !== null && (to as any).__isVarRef !== true && ((to as any).__goValue === undefined || (to as any).__goType?.charCodeAt(0) !== 42) ? (to as any) : $.pointerValue<any>(to)).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let a: any = (e2 as any)
	let __goscriptTuple1: any = $.typeAssertTuple<any>(a, __goscriptStatic9())
	ok = __goscriptTuple1[1]
	fmt.Println(ok, $.comparableEqual(a, e2), $.comparableEqual(e2, __goscriptStatic8()), $.mustTypeAssert<code>(e2, /* @__PURE__ */ $.basicType("int", "main.code")) == 2)
	let es = $.arrayToSlice<$.GoError>([__goscriptStatic3(), __goscriptStatic10(), null])
	for (let __goscriptRangeTarget0 = es, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let x = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as $.GoError)
		fmt.Printf("%T %v %t\n", (x as any), (x as any), errors.Is($.pointerValueOrNil(x)!, $.pointerValueOrNil(io.EOF)!))
	}
	let w = fmt.Errorf("w %w", __goscriptStatic11())
	let c: $.VarRef<code> = $.varRef(0)
	fmt.Println(errors.As($.pointerValueOrNil(w)!, $.namedValueInterfaceValue<any>(c, "*main.code", __goscriptStatic12(), __goscriptStatic13(), __goscriptStatic2())), $.basicInterfaceValue(c.value, "int"))
	let s = $.anonymousStructValue({err: __goscriptStatic3()}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("err", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/named_error_methods" })] })
	fmt.Println(errors.Is($.pointerValueOrNil(s.err)!, $.pointerValueOrNil(io.EOF)!))
	let ch = $.makeChannel<$.GoError>(1, null! as $.GoError, "both")
	await $.chanSend(ch, __goscriptStatic3())
	fmt.Println(errors.Is($.pointerValueOrNil(await $.chanRecv(ch))!, $.pointerValueOrNil(io.EOF)!))
	fmt.Println(errors.Is($.pointerValueOrNil(errors.Join(__goscriptStatic14()!, __goscriptStatic15()!))!, $.pointerValueOrNil(io.EOF)!))
	let m = $.makeMap<string, $.GoError>([["a", __goscriptStatic3()]])
	fmt.Println(errors.Is($.pointerValueOrNil($.mapGet<string, $.GoError, $.GoError>(m, "a", null)[0])!, $.pointerValueOrNil(io.EOF)!), errors.Is(__goscriptStatic3()!, $.pointerValueOrNil(io.EOF)!))
}

export async function main(): globalThis.Promise<void> {
	await testX()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({As: (receiver: any, ...args: any[]) => (code_As as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Error: (receiver: any) => (code_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (code_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Timeout: (receiver: any) => (code_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("int", "main.code"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("As", [["t", { kind: $.TypeKind.Interface, methods: [] }]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["t", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.namedValueInterfaceValue<$.GoError>(1, "main.code", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({Error: (receiver: any) => (msg_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Unwrap: (receiver: any) => (msg_Unwrap as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.basicType("string", "main.msg"))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Unwrap", [], ["error"])])
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.namedValueInterfaceValue<$.GoError>("m", "main.msg", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.namedValueInterfaceValue<$.GoError>(2, "main.code", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Timeout", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("bool") }] }] })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ($.namedValueInterfaceValue<$.GoError>("x", "main.msg", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ($.namedValueInterfaceValue<any>(2, "main.code", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({As: (receiver: any, ...args: any[]) => (code_As as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Error: (receiver: any) => (code_Error as any)($.pointerValue(receiver)), Is: (receiver: any, ...args: any[]) => (code_Is as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Timeout: (receiver: any) => (code_Timeout as any)($.pointerValue(receiver))})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.code")))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ($.namedValueInterfaceValue<$.GoError>("a", "main.msg", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ($.namedValueInterfaceValue<$.GoError>(3, "main.code", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
