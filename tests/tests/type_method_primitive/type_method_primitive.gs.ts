// Generated file based on type_method_primitive.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type MyInt = number

$.registerNamedValueType(
	"main.MyInt",
	{Double: (receiver: any) => (MyInt_Double as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Double", [], [/* @__PURE__ */ $.basicType("int")])]
);

$.registerNamedValueType(
	"*main.MyInt",
	{Double: (receiver: any) => (MyInt_Double as any)($.pointerValue(receiver))},
	[$.methodSignature("Double", [], [/* @__PURE__ */ $.basicType("int")])]
);

export type Doubler = {
	Double(): number
}

$.registerInterfaceType(
	"main.Doubler",
	null,
	() => [{ name: "Double", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }]
);

export type Stringer = {
	String(): string
}

$.registerInterfaceType(
	"main.Stringer",
	null,
	() => [{ name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

export type MyBool = boolean

$.registerNamedValueType(
	"*main.MyBool",
	{String: (receiver: any) => (MyBool_String as any)(receiver)},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

export function MyInt_Double(m: MyInt): number {
	return m * 2
}

export function MyBool_String(b: $.VarRef<MyBool> | null): string {
	if ($.pointerValue<MyBool>(b)) {
		return "true"
	}
	return "false"
}

export function asDoubler(v: MyInt): Doubler | null {
	return $.namedValueInterfaceValue<Doubler | null>(v, "main.MyInt", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function sumDoublers(vals: $.Slice<Doubler | null>): number {
	return $.pointerValue<Exclude<Doubler, null>>($.plainSliceIndex(vals!, 0)).Double() + $.pointerValue<Exclude<Doubler, null>>($.plainSliceIndex(vals!, 1)).Double()
}

export function assertDoubler(__typeArgs: $.GenericTypeArgs | undefined, v: Doubler | null): [any, boolean] {
	let [out, ok] = $.typeAssertTuple<any>(v, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("Double", [], [/* @__PURE__ */ $.basicType("int")])] })
	return [$.copyElement(out), ok]
}

export function assertStringer(__typeArgs: $.GenericTypeArgs | undefined, v: Stringer | null): [any, boolean] {
	let [out, ok] = $.typeAssertTuple<any>(v, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })
	return [$.copyElement(out), ok]
}

export function newMyBool(value: boolean, target: $.VarRef<boolean> | null): $.VarRef<MyBool> | null {
	target!.value = value
	return target
}

export async function main(): globalThis.Promise<void> {
	// Test direct method call on type conversion
	let result = MyInt_Double(5)
	await $.println("Direct call:", result)

	// Test storing method reference (this is the failing case)
	let fn: (() => number | globalThis.Promise<number>) | null = $.functionValue(((__receiver) => () => MyInt_Double(__receiver))(10), __goscriptStatic3(), "main.MyInt.Double-fm")
	await $.println("Method ref call:", (fn!() as number))

	let d: Doubler | null = __goscriptStatic4()
	await $.println("Interface method call:", (__goscriptAwait = (d !== null && (d as any).__isVarRef !== true && ((d as any).__goValue === undefined || (d as any).__goType?.charCodeAt(0) !== 42) ? (d as Exclude<Doubler, null>) : $.pointerValue<Exclude<Doubler, null>>(d)).Double(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	let ret = asDoubler(13)
	await $.println("Returned interface call:", (__goscriptAwait = (ret !== null && (ret as any).__isVarRef !== true && ((ret as any).__goValue === undefined || (ret as any).__goType?.charCodeAt(0) !== 42) ? (ret as Exclude<Doubler, null>) : $.pointerValue<Exclude<Doubler, null>>(ret)).Double(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	let [asserted, ok] = $.typeAssertTuple<MyInt>(ret, /* @__PURE__ */ $.basicType("int", "main.MyInt"))
	await $.println("Interface assertion:", asserted, ok)

	let vals: $.Slice<Doubler | null> = null! as $.Slice<Doubler | null>
	vals = $.appendValues(vals, $.appendZeros.nil, __goscriptStatic5(), __goscriptStatic6())
	await $.println("Interface slice append:", sumDoublers(vals))

	let __goscriptTuple0: any = assertDoubler(__goscriptStatic7(), ret)
	let genericAsserted: MyInt = (__goscriptTuple0[0] as MyInt)
	let genericOK: boolean = __goscriptTuple0[1]
	await $.println("Generic interface assertion:", genericAsserted, genericOK)

	let flag = $.varRef(false)
	let stringer: Stringer | null = $.namedValueInterfaceValue<Stringer | null>(newMyBool(true, flag), "*main.MyBool", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10())
	await $.println("Pointer primitive interface:", (__goscriptAwait = (stringer !== null && (stringer as any).__isVarRef !== true && ((stringer as any).__goValue === undefined || (stringer as any).__goType?.charCodeAt(0) !== 42) ? (stringer as Exclude<Stringer, null>) : $.pointerValue<Exclude<Stringer, null>>(stringer)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), flag.value)

	let __goscriptTuple1: any = assertStringer(__goscriptStatic11(), stringer)
	let genericPointer: $.VarRef<MyBool> | null = (__goscriptTuple1[0] as $.VarRef<MyBool> | null)
	let genericPointerOK: boolean = __goscriptTuple1[1]
	await $.println("Generic pointer interface assertion:", MyBool_String(genericPointer), genericPointerOK)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Double: (receiver: any) => (MyInt_Double as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("int", "main.MyInt"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Double", [], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.namedValueInterfaceValue<Doubler | null>(12, "main.MyInt", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ($.namedValueInterfaceValue<Doubler | null>(14, "main.MyInt", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.namedValueInterfaceValue<Doubler | null>(15, "main.MyInt", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int", "main.MyInt"), zero: () => 0, methods: {Double: (receiver: any) => (MyInt_Double as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature("Double", [], [/* @__PURE__ */ $.basicType("int")])] }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({String: (receiver: any) => (MyBool_String as any)(receiver)})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("bool", "main.MyBool")))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("bool", "main.MyBool")), zero: () => null, methods: {String: (receiver: any) => (MyBool_String as any)(receiver)}, methodSignatures: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
