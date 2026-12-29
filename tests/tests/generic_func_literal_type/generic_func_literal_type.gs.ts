// Generated file based on generic_func_literal_type.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type mapper = ((_p0: any) => any | globalThis.Promise<any>) | null

export class box {
	public declare v: any

	constructor(__goscriptValue?: boolean, v$?: any) {
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return $.copyGenericInstance(this, new box(true, $.copyElement(this.v)))
	}

	public __goscriptAssign(source: box): this {
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	public ["get"](__typeArgs: $.GenericTypeArgs | undefined): any {
		const b: box | $.VarRef<box> | null = this;
		return $.copyElement($.pointerValue<box>(b).v)
	}

	public getter(__typeArgs: $.GenericTypeArgs | undefined): any {
		const b: box | $.VarRef<box> | null = this;
		return $.genericInterfaceValue($.functionValue((): any => {
			return $.copyElement($.pointerValue<box>(b).v)
		}, ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "func() T", ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		() => [$.methodSignature("get", [], [{ kind: $.TypeKind.Interface, methods: [] }], true), $.methodSignature("getter", [], [{ kind: $.TypeKind.Interface, methods: [] }], true)],
		box,
		() => [/* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })]
	)
}

export function constant(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericInterfaceValue($.functionValue((): any => {
		return $.copyElement(v)
	}, ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "func() T", ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function nested(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	let outer = $.functionValue((): any => {
		return $.genericInterfaceValue($.functionValue((_p0: any): $.Slice<any> => {
			return $.arrayToSlice<any>([$.copyElement(v)])
		}, ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })] } as $.FunctionTypeInfo)), "func(T) []T", ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })] } as $.FunctionTypeInfo))
	}, __goscriptStatic0())
	return outer()
}

export function lookup(__typeArgs: $.GenericTypeArgs | undefined, m: globalThis.Map<any, any> | null): any {
	return $.genericInterfaceValue($.functionValue((k: any): [any, boolean] => {
		let [v, ok] = $.mapGet<any, any, any>(m, k, $.genericZero(__typeArgs, "V", null))
		return [$.copyElement(v), ok]
	}, ({ kind: $.TypeKind.Function, params: [__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)), "func(k K) (V, bool)", ({ kind: $.TypeKind.Function, params: [__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

export function variadic(__typeArgs: $.GenericTypeArgs | undefined, n: number): any {
	return $.genericInterfaceValue($.functionValue((vs: $.Slice<any>): number => {
		return $.sliceLen(vs) + n
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })], results: [/* @__PURE__ */ $.basicType("int")], isVariadic: true } as $.FunctionTypeInfo)), "func(vs ...T) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })], results: [/* @__PURE__ */ $.basicType("int")], isVariadic: true } as $.FunctionTypeInfo))
}

export function bound(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	let b = $.genericInstance(new box(false, $.copyElement(v)), () => [{get: (receiver: any) => (box.prototype.get as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), getter: (receiver: any) => (box.prototype.getter as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})}, [$.methodSignature("get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], true, false), $.methodSignature("getter", [], [{ kind: $.TypeKind.Interface, methods: [] }], true, false)]])
	return $.genericInterfaceValue($.functionValue(((__receiver) => () => box.prototype.get.call(__receiver, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}))(b), ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo), "main.(*box[...]).get-fm"), "func() T", ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function expr(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericInterfaceValue($.functionValue((b: box | $.VarRef<box> | null): any => box.prototype.get.call(b, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType($.genericStructType("main.box", $.genericTypeName("main.box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })]))], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "func(*main.box[T]) T", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType($.genericStructType("main.box", $.genericTypeName("main.box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })]))], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function identity(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.copyElement(v)
}

export function instance(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericInterfaceValue($.functionValue((v: any): any => identity({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, v), ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "func(v T) T", ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function apply(__typeArgs: $.GenericTypeArgs | undefined, v: any, f: ((_p0: any) => any | globalThis.Promise<any>) | null): any {
	return (f!($.copyElement(v)) as any)
}

export function swapped(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericInterfaceValue($.functionValue((v: any, f: ((_p0: any) => any | globalThis.Promise<any>) | null): any => apply({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["U"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }, U: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, v, f), ({ kind: $.TypeKind.Function, params: [__typeArgs?.["U"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, ({ kind: $.TypeKind.Function, params: [__typeArgs?.["U"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "func(v U, f func(U) T) T", ({ kind: $.TypeKind.Function, params: [__typeArgs?.["U"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, ({ kind: $.TypeKind.Function, params: [__typeArgs?.["U"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function named(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericInterfaceValue($.namedFunction($.functionValue((v: any): any => {
		return $.copyElement(v)
	}, ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "main.mapper", ({ kind: $.TypeKind.Function, name: "main.mapper", params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)), "main.mapper", ({ kind: $.TypeKind.Function, name: "main.mapper", params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

export function isGetter(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	let [, ok] = $.typeAssertTuple<(() => any | globalThis.Promise<any>) | null>(v, ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	return ok
}

export async function main(): globalThis.Promise<void> {
	// The type of a value has the type argument in place of T.
	let s = constant(__goscriptStatic1(), "a")
	let [f, ok] = $.typeAssertTuple<(() => string | globalThis.Promise<string>) | null>(s, ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
	let [, isInt] = $.typeAssertTuple<(() => number | globalThis.Promise<number>) | null>(s, ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	let [, isAny] = $.typeAssertTuple<(() => any | globalThis.Promise<any>) | null>(s, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	await $.println((f!() as string), ok, isInt, isAny)
	await $.println(isGetter(__goscriptStatic1(), s), isGetter(__goscriptStatic2(), s), isGetter(__goscriptStatic2(), constant(__goscriptStatic2(), 1)))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(constant(__goscriptStatic2(), 1))).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(constant(__goscriptStatic3(), $.arrayToSlice<string>([])))).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println($.comparableEqual(reflect.TypeOf(constant(__goscriptStatic2(), 1)), reflect.TypeOf(constant(__goscriptStatic2(), 2))), $.comparableEqual(reflect.TypeOf(constant(__goscriptStatic2(), 1)), reflect.TypeOf(constant(__goscriptStatic1(), "a"))))

	// Types that are made of type parameters, also within another literal.
	let __goscriptTuple0: any = $.typeAssertTuple<((_p0: number) => $.Slice<number> | globalThis.Promise<$.Slice<number>>) | null>(nested(__goscriptStatic4(), 2.5), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))] } as $.FunctionTypeInfo))
	let g: ((_p0: number) => $.Slice<number> | globalThis.Promise<$.Slice<number>>) | null = __goscriptTuple0[0]
	ok = __goscriptTuple0[1]
	await $.println(ok, $.sliceLen((g!(1) as $.Slice<number>)))
	let __goscriptTuple1: any = $.typeAssertTuple<((_p0: string) => [number, boolean] | globalThis.Promise<[number, boolean]>) | null>(lookup(__goscriptStatic5(), $.makeMap<string, number>([["a", 1]])), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
	let l: ((_p0: string) => [number, boolean] | globalThis.Promise<[number, boolean]>) | null = __goscriptTuple1[0]
	ok = __goscriptTuple1[1]
	let [n, found] = (l!("a") as [number, boolean])
	await $.println(ok, n, found)
	let __goscriptTuple2: any = $.typeAssertTuple<((_p0: $.Slice<boolean>) => number | globalThis.Promise<number>) | null>(variadic(__goscriptStatic6(), 1), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("bool"))], results: [/* @__PURE__ */ $.basicType("int")], isVariadic: true } as $.FunctionTypeInfo))
	let v: ((_p0: $.Slice<boolean>) => number | globalThis.Promise<number>) | null = __goscriptTuple2[0]
	ok = __goscriptTuple2[1]
	let [, isSlice] = $.typeAssertTuple<((_p0: $.Slice<boolean>) => number | globalThis.Promise<number>) | null>(variadic(__goscriptStatic6(), 1), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("bool"))], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	await $.println(ok, (v!($.arrayToSlice<boolean>([true, false])) as number), isSlice)

	// Literals in methods, method values and method expressions.
	let __goscriptTuple3: any = $.typeAssertTuple<(() => number | globalThis.Promise<number>) | null>(box.prototype.getter.call(($.genericInstance(new box(false, 1), __goscriptStatic7)), __goscriptStatic2()), ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	ok = __goscriptTuple3[1]
	let [, isString] = $.typeAssertTuple<(() => string | globalThis.Promise<string>) | null>(box.prototype.getter.call(($.genericInstance(new box(false, 1), __goscriptStatic7)), __goscriptStatic2()), ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
	await $.println(ok, isString)
	let __goscriptTuple4: any = $.typeAssertTuple<(() => string | globalThis.Promise<string>) | null>(bound(__goscriptStatic1(), "b"), ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
	let b: (() => string | globalThis.Promise<string>) | null = __goscriptTuple4[0]
	ok = __goscriptTuple4[1]
	await $.println(ok, (b!() as string))
	let __goscriptTuple5: any = $.typeAssertTuple<((_p0: box | $.VarRef<box> | null) => number | globalThis.Promise<number>) | null>(expr(__goscriptStatic2()), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.box", "main.box[int]", () => [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })]))], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	ok = __goscriptTuple5[1]
	await $.println(ok)

	// Instances of generic functions and function types.
	let __goscriptTuple6: any = $.typeAssertTuple<((_p0: number) => number | globalThis.Promise<number>) | null>(instance(__goscriptStatic2()), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	let id: ((_p0: number) => number | globalThis.Promise<number>) | null = __goscriptTuple6[0]
	ok = __goscriptTuple6[1]
	await $.println(ok, (id!(3) as number))
	let __goscriptTuple7: any = $.typeAssertTuple<((_p0: number, _p1: ((_p0: number) => string | globalThis.Promise<string>) | null) => string | globalThis.Promise<string>) | null>($.interfaceValue($.functionValue((v: any, f: ((_p0: any) => any | globalThis.Promise<any>) | null): any => apply(__goscriptStatic8(), v, f), __goscriptStatic9()), "func(v int, f func(int) string) string", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
	ok = __goscriptTuple7[1]
	await $.println(ok, (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf($.interfaceValue($.functionValue((v: any, f: ((_p0: any) => any | globalThis.Promise<any>) | null): any => apply(__goscriptStatic8(), v, f), __goscriptStatic9()), "func(v int, f func(int) string) string", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)))).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(swapped(__goscriptStatic10()))).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let __goscriptTuple8: any = $.typeAssertTuple<((_p0: number) => number | globalThis.Promise<number>) | null>(named(__goscriptStatic2()), ({ kind: $.TypeKind.Function, name: "main.mapper", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	let m: mapper | null = __goscriptTuple8[0]
	ok = __goscriptTuple8[1]
	let [, isOther] = $.typeAssertTuple<((_p0: string) => string | globalThis.Promise<string>) | null>(named(__goscriptStatic2()), ({ kind: $.TypeKind.Function, name: "main.mapper", params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
	await $.println(ok, (m!(4) as number), isOther)

	// A struct type argument, and a type switch.
	{
		const __goscriptTypeSwitchValue: any = constant(__goscriptStatic11(), $.genericInstance(new box(true, 5), __goscriptStatic7))
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic12())) {
			case 0:
				{
					await $.println("int")
				}
				break
			case 1:
				{
					await $.println("box[string]")
				}
				break
			case 2:
				{
					await $.println("box[int]")
				}
				break
			default:
				{
					await $.println("other")
				}
				break
		}
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")), zero: () => null }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("bool"), zero: () => false }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([{get: (receiver: any) => (box.prototype.get as any).call($.pointerValueOrNil(receiver), __goscriptStatic2()), getter: (receiver: any) => (box.prototype.getter as any).call($.pointerValueOrNil(receiver), __goscriptStatic2())}, [$.methodSignature("get", [], [/* @__PURE__ */ $.basicType("int")], true, false), $.methodSignature("getter", [], [{ kind: $.TypeKind.Interface, methods: [] }], true, false)]])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }, U: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, U: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.genericStructType("main.box", "main.box[int]", () => [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })]), zero: () => $.genericInstance(new box(true, 0), __goscriptStatic7) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ($.typeSwitchSite([({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo), ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.genericStructType("main.box", "main.box[string]", () => [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })])] } as $.FunctionTypeInfo), ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.genericStructType("main.box", "main.box[int]", () => [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_func_literal_type" })])] } as $.FunctionTypeInfo)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
