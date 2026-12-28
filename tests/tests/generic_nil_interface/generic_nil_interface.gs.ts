// Generated file based on generic_nil_interface.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type Namer = {
	Name(): string
}

$.registerInterfaceType(
	"main.Namer",
	null,
	() => [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])]
);

export type PS = S | $.VarRef<S> | null

export type Slice = $.Slice<number>

$.registerNamedType("main.Slice", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export type M = globalThis.Map<string, number> | null

$.registerNamedType("main.M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export type F = (() => void) | null

export type C = $.Channel<number> | null

export type UP = any

export type Celsius = number

export type NS = $.Slice<number>

$.registerNamedType("main.NS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

$.registerNamedValueType(
	"main.NS",
	{Name: (receiver: any) => (NS_Name as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.NS",
	{Name: (receiver: any) => (NS_Name as any)($.pointerValue(receiver))},
	[$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])]
);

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

	public Name(): string {
		const s: S | $.VarRef<S> | null = this;
		if (s == null) {
			return "nil S"
		}
		return "S"
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		() => [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true)],
		S,
		() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class G {
	public declare v: any

	constructor(__goscriptValue?: boolean, v$?: any) {
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.v)))
	}

	public __goscriptAssign(source: G): this {
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	public Any(__typeArgs: $.GenericTypeArgs | undefined): any {
		const g = this;
		return $.typeParamInterfaceValue<any>(g.v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
	}

	public Name(__typeArgs: $.GenericTypeArgs | undefined): string {
		const g: G | $.VarRef<G> | null = this;
		return "G"
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		() => [$.methodSignature("Any", [], [{ kind: $.TypeKind.Interface, methods: [] }]), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true)],
		G,
		() => [/* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_nil_interface" })]
	)
}

export function NS_Name(n: NS): string {
	return (fmt.Sprint("NS", $.basicInterfaceValue($.sliceLen((n as NS)), "int")) as string)
}

export function box(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
}

export function box2(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return box({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.copyElement(v))
}

export function zero(__typeArgs: $.GenericTypeArgs | undefined): any {
	let v: any = $.genericZero(__typeArgs, "T", null)
	return $.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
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
		switch (true) {
			case __goscriptTypeSwitchValue == null:
				{
					return "nil"
				}
				break
			case $.typeAssert<S | $.VarRef<S> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("main.S")).ok:
				{
					return "*S"
				}
				break
			case $.typeAssert<$.Slice<number>>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))).ok:
				{
					return "[]int"
				}
				break
			case $.typeAssert<globalThis.Map<string, number> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))).ok:
				{
					return "map"
				}
				break
			case $.typeAssert<(() => void) | null>(__goscriptTypeSwitchValue, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)).ok:
				{
					return "func"
				}
				break
			case $.typeAssert<$.Channel<number> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")).ok:
				{
					return "chan"
				}
				break
			case $.typeAssert<any>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("unsafe.Pointer")).ok:
				{
					return "unsafe.Pointer"
				}
				break
			case $.typeAssert<$.VarRef<number> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))).ok:
				{
					return "*int"
				}
				break
			case $.typeAssert<any>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")).ok:
				{
					return "UP"
				}
				break
			case $.typeAssert<Slice>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.Slice")).ok:
				{
					return "Slice"
				}
				break
			case $.typeAssert<M>(__goscriptTypeSwitchValue, "main.M").ok:
				{
					return "M"
				}
				break
			case $.typeAssert<F | null>(__goscriptTypeSwitchValue, ({ kind: $.TypeKind.Function, name: "main.F", params: [], results: [] } as $.FunctionTypeInfo)).ok:
				{
					return "F"
				}
				break
			case $.typeAssert<C>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.C")).ok:
				{
					return "C"
				}
				break
			case $.typeAssert<PS>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("main.S", "main.PS")).ok:
				{
					return "PS"
				}
				break
			case $.typeAssert<$.GoError>(__goscriptTypeSwitchValue, "error").ok:
				{
					return "error"
				}
				break
		}
	}
	return "other"
}

export function _is(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	let [, ok] = $.typeAssertTuple<any>(v, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
	return ok
}

export async function check(__typeArgs: $.GenericTypeArgs | undefined, name: string, v: any): globalThis.Promise<void> {
	await desc(name, box({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.copyElement(v)))
	await desc(name + " twice", box2({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.copyElement(v)))
	await desc(name + " zero", zero({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}))
	await desc(name + " field", $.genericInstance(new G(true, $.copyElement(v)), () => [{Any: (receiver: any) => $.pointerValue(receiver).Any({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), Name: (receiver: any) => (G.prototype.Name as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})}, [$.methodSignature("Any", [], [{ kind: $.TypeKind.Interface, methods: [] }], false, false), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true, false)]]).Any({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}))
	await $.println(name, sw($.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })), sw(zero({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})), $.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }) == null, _is({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })))
}

export function callName(__typeArgs: $.GenericTypeArgs | undefined, v: any): string {
	return $.callGenericMethod(__typeArgs, "T", "Name", v)
}

export function name(__typeArgs: $.GenericTypeArgs | undefined, v: any): string {
	return $.pointerValue<Exclude<Namer, null>>($.mustTypeAssert<Namer | null>($.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }), "main.Namer")).Name() + "/" + $.pointerValue<Exclude<Namer, null>>($.typeParamInterfaceValue<Namer | null>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null })).Name()
}

export let global: $.VarRef<S> = $.varRef(new S(true))

export function __goscript_set_global(__goscriptValue: S): void {
	$.assignStruct(global.value, __goscriptValue)
}

export async function main(): globalThis.Promise<void> {
	// A nil of each type argument keeps its type in an interface.
	await check(__goscriptStatic0(), "ptr", null)
	await check(__goscriptStatic1(), "ptrint", null)
	await check(__goscriptStatic2(), "slice", null)
	await check(__goscriptStatic3(), "map", null)
	await check(__goscriptStatic4(), "func", (null as (() => void) | null))
	await check(__goscriptStatic5(), "chan", null)
	await check(__goscriptStatic6(), "rchan", null)
	await check(__goscriptStatic7(), "up", null)
	await check(__goscriptStatic8(), "UP", null)
	await check(__goscriptStatic9(), "PS", null)
	await check(__goscriptStatic11(), "G", null)
	await check(__goscriptStatic12(), "pp", null)
	await check(__goscriptStatic13(), "error", null)
	await check(__goscriptStatic14(), "any", null)

	// So do other values, and zero values of their types.
	await check(__goscriptStatic0(), "ptrv", new S(false, 1))
	let x = $.varRef(5)
	await check(__goscriptStatic1(), "ptrintv", x)
	await check(__goscriptStatic7(), "upv", $.unsafePointer(x, __goscriptStatic15()))
	await check(__goscriptStatic8(), "UPv", ((x as any) as any))
	await check(__goscriptStatic16(), "complex64", $.complex64($.complex(1, 0)))
	await check(__goscriptStatic17(), "rune", 120)
	await check(__goscriptStatic18(), "celsius", 2)
	await check(__goscriptStatic19(), "array", $.arrayValue([1, 0]))
	await check(__goscriptStatic20(), "struct", $.anonymousStructValue({X: 3}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }))
	await check(__goscriptStatic21(), "named struct", new S(true, 3))
	await check(__goscriptStatic22(), "ptr methods", null)
	let ns: $.VarRef<NS> = $.varRef(($.arrayToSlice<number>([1]) as NS))
	await check(__goscriptStatic23(), "slice methods", (ns.value as NS))
	await check(__goscriptStatic22(), "ptr methods value", ns)

	// Methods with a pointer receiver run on nil pointers.
	await $.println((__goscriptAwait = $.pointerValue<Exclude<Namer, null>>($.mustTypeAssert<Namer | null>($.namedValueInterfaceValue<any>(null, "*main.G", __goscriptStatic24(), __goscriptStatic25(), __goscriptStatic26()), "main.Namer")).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), callName(__goscriptStatic0(), null), callName(__goscriptStatic11(), null), callName(__goscriptStatic0(), new S()), callName(__goscriptStatic0(), global))
	await $.println(name(__goscriptStatic0(), null), name(__goscriptStatic11(), null), name(__goscriptStatic23(), (ns.value as NS)))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<Namer, null>>($.mustTypeAssert<Namer | null>(box(__goscriptStatic23(), (ns.value as NS)), "main.Namer")).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<Namer, null>>($.mustTypeAssert<Namer | null>(box(__goscriptStatic22(), ns), "main.Namer")).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<Namer, null>>($.mustTypeAssert<Namer | null>(box(__goscriptStatic23(), (null as NS)), "main.Namer")).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println((fmt.Sprintf("%T %T %v", box(__goscriptStatic0(), null), box(__goscriptStatic7(), null), box(__goscriptStatic0(), null)) as string))

	// Named types of nils are told from their underlying types.
	await $.println(sw(box(__goscriptStatic27(), (null as Slice))), sw(box(__goscriptStatic28(), null)), sw(box(__goscriptStatic29(), (null as F | null))), sw(box(__goscriptStatic30(), null)))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.S"), zero: () => null, methods: {Name: (receiver: any) => (S.prototype.Name as any).call($.pointerValueOrNil(receiver))} }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), zero: () => null }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"), zero: () => null }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer"), zero: () => null }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP"), zero: () => null }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.S", "main.PS"), zero: () => null }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_nil_interface" })])), zero: () => null, methods: {Any: (receiver: any) => $.pointerValue(receiver).Any(__goscriptStatic10()), Name: (receiver: any) => (G.prototype.Name as any).call($.pointerValueOrNil(receiver), __goscriptStatic10())} }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.S")), zero: () => null }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "error", zero: () => null, methods: {Error: (receiver: any) => receiver.Error()} }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64", "main.Celsius"), zero: () => 0 }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, zero: () => $.anonymousStructValue({"X": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }) }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.S", zero: () => new S(true) }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.NS")), zero: () => null, methods: {Name: (receiver: any) => (NS_Name as any)($.pointerValue(receiver))}, methodSignatures: [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])] }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.NS"), zero: () => null, methods: {Name: (receiver: any) => (NS_Name as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])] }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({Any: (receiver: any) => $.pointerValue(receiver).Any(__goscriptStatic10()), Name: (receiver: any) => (G.prototype.Name as any).call($.pointerValueOrNil(receiver), __goscriptStatic10())})
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_nil_interface" })])))
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ([$.methodSignature("Any", [], [{ kind: $.TypeKind.Interface, methods: [] }]), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.Slice"), zero: () => null }})
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.M", zero: () => null }})
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: ({ kind: $.TypeKind.Function, name: "main.F", params: [], results: [] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.C"), zero: () => null }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
