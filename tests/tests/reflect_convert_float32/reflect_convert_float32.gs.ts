// Generated file based on reflect_convert_float32.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export class T {
	public declare A: string

	public declare B: number

	constructor(__goscriptValue?: boolean, A$?: string, B$?: number) {
		this.A = A$ ?? ""
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): T {
		return new T(true, this.A, this.B)
	}

	public __goscriptAssign(source: T): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.T",
		() => new T(),
		[],
		T,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("string"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("float32"), [1], 16, true)]
	)
}

export async function main(): globalThis.Promise<void> {
	let f32 = reflect.TypeFor(__goscriptStatic0())
	let c = reflect.ValueOf($.basicInterfaceValue(3n, "int64")).Convert($.pointerValueOrNil(f32)!)
	let [f, ok] = $.typeAssertTuple<number>(c.Interface(), /* @__PURE__ */ $.basicType("float32"))
	await $.println(ok, f == 3, reflect.Kind_String(c.Kind()))

	await $.println(reflect.ValueOf($.basicInterfaceValue(3.9, "float64")).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic1()))!).Int())
	await $.println(reflect.ValueOf($.basicInterfaceValue(300, "int")).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic2()))!).Int())
	await $.println(reflect.ValueOf($.basicInterfaceValue(-1, "int")).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic3()))!).Uint())
	await $.println(reflect.ValueOf($.basicInterfaceValue(65, "int32")).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic4()))!).String())
	let b = $.mustTypeAssert<$.Slice<number>>(reflect.ValueOf("h\xc3\xa9").Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic5()))!).Interface(), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
	await $.println($.sliceLen(b))
	let r = $.mustTypeAssert<$.Slice<number>>(reflect.ValueOf("h\xc3\xa9").Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic6()))!).Interface(), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")))
	await $.println($.sliceLen(r))
	await $.println(reflect.ValueOf($.interfaceValue(new Uint8Array([111, 107]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic4()))!).String())

	// Setting a float32 rounds to float32 precision, as a Go assignment does.
	let x = 3.14
	let s = new T(false, "aaa", globalThis.Math.fround(x))
	let s$: T = s == null ? $.pointerTarget<T>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<T>(s)
	let d = new T()
	let d$: T = d == null ? $.pointerTarget<T>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<T>(d)
	let dv = reflect.ValueOf($.interfaceValue(d, "*main.T", /* @__PURE__ */ $.pointerType("main.T"))).Elem()
	dv.Field(0).SetString("aaa")
	dv.Field(1).SetFloat(x)
	await $.println((s$ as T).B == (d$ as T).B, $.stringEqual((s$ as T).A, (d$ as T).A))
	let d2 = new T()
	reflect.ValueOf($.interfaceValue(d2, "*main.T", /* @__PURE__ */ $.pointerType("main.T"))).Elem().Field(1).Set(reflect.ValueOf($.basicInterfaceValue(x, "float64")).Convert($.pointerValueOrNil(f32)!))
	await $.println((s$ as T).B == $.pointerValue<T>(d2).B)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")), zero: () => null }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
