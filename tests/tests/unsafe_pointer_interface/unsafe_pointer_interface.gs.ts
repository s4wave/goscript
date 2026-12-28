// Generated file based on unsafe_pointer_interface.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type UP = any

export class S {
	public declare N: number

	constructor(__goscriptValue?: boolean, N$?: number) {
		this.N = N$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.N)
	}

	public __goscriptAssign(source: S): this {
		this.N = source.N
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export async function desc(name: string, v: any): globalThis.Promise<void> {
	if (v == null) {
		await $.println(name, "untyped nil")
		return
	}
	let t = reflect.TypeOf(v)
	let rv = reflect.ValueOf(v)
	let isNil = false
	switch ((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Kind(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
		case reflect.Pointer:
		case reflect.Slice:
		case reflect.Map:
		case reflect.Func:
		case reflect.Chan:
		case reflect.UnsafePointer:
		{
			isNil = rv.IsNil()
			break
		}
	}
	await $.println(name, (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), reflect.Kind_String((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Kind(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)), isNil)
}

export function sw(v: any): string {
	{
		const __goscriptTypeSwitchValue: any = v
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic0())) {
			case 0:
				{
					return "nil"
				}
				break
			case 1:
				{
					return "*S"
				}
				break
			case 2:
				{
					return "*int"
				}
				break
			case 3:
				{
					return "unsafe.Pointer"
				}
				break
			case 4:
				{
					return "UP"
				}
				break
		}
	}
	return "other"
}

export async function main(): globalThis.Promise<void> {
	let x = $.varRef(5)
	let up: any = null! as any
	let a: any = $.basicInterfaceValue<any>(up, "unsafe.Pointer")
	await desc("any up", a)
	await desc("any nil up", $.basicInterfaceValue<any>((null as any), "unsafe.Pointer"))
	await $.println(a == null, $.comparableEqual(a, $.basicInterfaceValue<any>((null as any), "unsafe.Pointer")), $.comparableEqual(a, $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))), sw(a))
	let [p, ok] = $.typeAssertTuple<any>(a, /* @__PURE__ */ $.basicType("unsafe.Pointer"))
	await $.println(p == null, ok)
	let __goscriptTuple0: any = $.typeAssertTuple<$.VarRef<number> | null>(a, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))
	ok = __goscriptTuple0[1]
	await $.println(ok)
	let b: any = $.basicInterfaceValue<any>($.unsafePointer(x, __goscriptStatic1()), "unsafe.Pointer")
	await desc("any up x", b)
	await $.println($.comparableEqual(b, $.basicInterfaceValue<any>((x as any), "unsafe.Pointer")), $.comparableEqual(b, $.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))), $.comparableEqual(b, a), sw(b))
	let q = $.mustTypeAssert<any>(b, /* @__PURE__ */ $.basicType("unsafe.Pointer"))
	await $.println($.unsafeByteView<$.VarRef<number> | null>(q, __goscriptStatic1())!.value)
	let __goscriptTuple1: any = $.typeAssertTuple<$.VarRef<number> | null>(b, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))
	ok = __goscriptTuple1[1]
	await $.println("as *int", ok)
	let st = new S(false, 7)
	let c: any = $.basicInterfaceValue<any>((st as any), "unsafe.Pointer")
	await desc("any up st", c)
	let cp = $.mustTypeAssert<any>(c, /* @__PURE__ */ $.basicType("unsafe.Pointer"))
	await $.println($.pointerEqual($.unsafeByteView<S | $.VarRef<S> | null>(cp, S), st), $.comparableEqual(c, $.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), sw($.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), sw(c))
	await desc("st after", $.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
	let m = $.makeMap<any, number>([[a, 1], [b, 2], [c, 3]])
	await $.println($.mapGet<any, number, number>(m, $.basicInterfaceValue<any>((null as any), "unsafe.Pointer"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue<any>($.unsafePointer(x, __goscriptStatic1()), "unsafe.Pointer"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue<any>((st as any), "unsafe.Pointer"), 0)[0], $.mapGet<any, number, number>(m, $.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S")), 0)[0], $.len(m))
	await $.println((fmt.Sprintf("%T %v %p", a, a, a) as string))
	await $.println((fmt.Sprint(a) as string))
	let rv = reflect.ValueOf(a)
	await $.println(rv.Pointer() == 0, rv.UnsafePointer() == null, rv.IsZero())
	let iface = $.arrayToSlice<any>([$.basicInterfaceValue<any>((null as any), "unsafe.Pointer"), $.basicInterfaceValue<any>(up, "unsafe.Pointer")])
	await desc("elem", $.plainSliceIndex(iface!, 0))
	await $.println(reflect.DeepEqual($.plainSliceIndex(iface!, 0), $.plainSliceIndex(iface!, 1)))

	// A named type and reflection keep the type too.
	await desc("named", $.namedValueInterfaceValue<any>($.unsafePointer(x, __goscriptStatic1()), "main.UP", {}, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")))
	await $.println(sw($.namedValueInterfaceValue<any>((null as any), "main.UP", {}, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP"))), $.comparableEqual($.namedValueInterfaceValue<any>((null as any), "main.UP", {}, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")), $.basicInterfaceValue<any>(up, "unsafe.Pointer")))
	let field = $.anonymousStructValue({P: $.unsafePointer(x, __goscriptStatic1())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [0], 0, true)] })
	let pi = reflect.ValueOf($.interfaceValue(field, "struct{P unsafe.Pointer}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [0], 0, true)] })).Field(0).Interface()
	await desc("field", pi)
	await $.println($.unsafePointerEqual($.mustTypeAssert<any>(pi, /* @__PURE__ */ $.basicType("unsafe.Pointer")), $.unsafePointer(x, __goscriptStatic1())), sw($.basicInterfaceValue<any>(reflect.ValueOf($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).UnsafePointer(), "unsafe.Pointer")))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeFor(__goscriptStatic2())).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeFor(__goscriptStatic3())).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.typeSwitchSite([null, /* @__PURE__ */ $.pointerType("main.S"), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), /* @__PURE__ */ $.basicType("unsafe.Pointer"), /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer"), zero: () => null }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP"), zero: () => null }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
