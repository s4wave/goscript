// Generated file based on reflect_diamond_embedding.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export class Root {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Root {
		return new Root(true)
	}

	public __goscriptAssign(source: Root): this {
		return this
	}

	public M(): string {
		return "root"
	}

	static __typeInfo = $.registerStructType(
		"main.Root",
		() => new Root(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		Root
	)
}

export class Base {
	public declare Root: Root

	constructor(__goscriptValue?: boolean, Root$?: Root) {
		this.Root = Root$ ?? new Root(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Base {
		return new Base(true, this.Root.clone())
	}

	public __goscriptAssign(source: Base): this {
		this.Root.__goscriptAssign(source.Root)
		return this
	}

	public M(): any {
		return $.pointerValue<Root>(this.Root).M()
	}

	static __typeInfo = $.registerStructType(
		"main.Base",
		() => new Base(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		Base,
		() => [/* @__PURE__ */ $.structField("Root", "main.Root", [0], 0, true, { anonymous: true })]
	)
}

export class Mid {
	public declare Base: Base

	constructor(__goscriptValue?: boolean, Base$?: Base) {
		this.Base = Base$ ?? new Base(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mid {
		return new Mid(true, this.Base.clone())
	}

	public __goscriptAssign(source: Mid): this {
		this.Base.__goscriptAssign(source.Base)
		return this
	}

	public M(): any {
		return $.pointerValue<Base>(this.Base).Root.M()
	}

	static __typeInfo = $.registerStructType(
		"main.Mid",
		() => new Mid(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		Mid,
		() => [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true })]
	)
}

export class Deep {
	public declare Mid: Mid

	constructor(__goscriptValue?: boolean, Mid$?: Mid) {
		this.Mid = Mid$ ?? new Mid(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Deep {
		return new Deep(true, this.Mid.clone())
	}

	public __goscriptAssign(source: Deep): this {
		this.Mid.__goscriptAssign(source.Mid)
		return this
	}

	public M(): any {
		return $.pointerValue<Mid>(this.Mid).Base.Root.M()
	}

	static __typeInfo = $.registerStructType(
		"main.Deep",
		() => new Deep(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		Deep,
		() => [/* @__PURE__ */ $.structField("Mid", "main.Mid", [0], 0, true, { anonymous: true })]
	)
}

export class T {
	public declare Deep: Deep

	public declare Base: Base

	constructor(__goscriptValue?: boolean, Deep$?: Deep, Base$?: Base) {
		this.Deep = Deep$ ?? new Deep(true)
		this.Base = Base$ ?? new Base(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): T {
		return new T(true, this.Deep.clone(), this.Base.clone())
	}

	public __goscriptAssign(source: T): this {
		this.Deep.__goscriptAssign(source.Deep)
		this.Base.__goscriptAssign(source.Base)
		return this
	}

	public M(): any {
		return $.pointerValue<Deep>(this.Deep).Mid.Base.Root.M()
	}

	static __typeInfo = $.registerStructType(
		"main.T",
		() => new T(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		T,
		() => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]
	)
}

export class TG {
	public declare Deep: Deep

	public declare Base: Base

	constructor(__goscriptValue?: boolean, Deep$?: Deep, Base$?: Base) {
		this.Deep = Deep$ ?? new Deep(true)
		this.Base = Base$ ?? new Base(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): TG {
		return $.copyGenericInstance(this, new TG(true, this.Deep.clone(), this.Base.clone()))
	}

	public __goscriptAssign(source: TG): this {
		this.Deep.__goscriptAssign(source.Deep)
		this.Base.__goscriptAssign(source.Base)
		return this
	}

	public M(): any {
		return $.pointerValue<Deep>(this.Deep).Mid.Base.Root.M()
	}

	static __typeInfo = $.registerStructType(
		"main.TG",
		() => new TG(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		TG,
		() => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]
	)
}

export class TR {
	public declare Base: Base

	public declare Deep: Deep

	constructor(__goscriptValue?: boolean, Base$?: Base, Deep$?: Deep) {
		this.Base = Base$ ?? new Base(true)
		this.Deep = Deep$ ?? new Deep(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): TR {
		return $.copyGenericInstance(this, new TR(true, this.Base.clone(), this.Deep.clone()))
	}

	public __goscriptAssign(source: TR): this {
		this.Base.__goscriptAssign(source.Base)
		this.Deep.__goscriptAssign(source.Deep)
		return this
	}

	public M(): any {
		return $.pointerValue<Base>(this.Base).Root.M()
	}

	static __typeInfo = $.registerStructType(
		"main.TR",
		() => new TR(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		TR,
		() => [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Deep", "main.Deep", [1], 0, true, { anonymous: true })]
	)
}

export class V {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): V {
		return new V(true)
	}

	public __goscriptAssign(source: V): this {
		return this
	}

	public M(): string {
		return "v"
	}

	static __typeInfo = $.registerStructType(
		"main.V",
		() => new V(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		V
	)
}

export class UG {
	public declare V: V

	constructor(__goscriptValue?: boolean, V$?: V) {
		this.V = V$ ?? new V(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): UG {
		return $.copyGenericInstance(this, new UG(true, this.V.clone()))
	}

	public __goscriptAssign(source: UG): this {
		this.V.__goscriptAssign(source.V)
		return this
	}

	public M(): any {
		return $.pointerValue<V>(this.V).M()
	}

	static __typeInfo = $.registerStructType(
		"main.UG",
		() => new UG(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		UG,
		() => [/* @__PURE__ */ $.structField("V", "main.V", [0], 0, true, { anonymous: true })]
	)
}

export class U {
	public declare V: V

	constructor(__goscriptValue?: boolean, V$?: V) {
		this.V = V$ ?? new V(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): U {
		return new U(true, this.V.clone())
	}

	public __goscriptAssign(source: U): this {
		this.V.__goscriptAssign(source.V)
		return this
	}

	public M(): any {
		return $.pointerValue<V>(this.V).M()
	}

	static __typeInfo = $.registerStructType(
		"main.U",
		() => new U(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		U,
		() => [/* @__PURE__ */ $.structField("V", "main.V", [0], 0, true, { anonymous: true })]
	)
}

export class U3 {
	public declare U: U

	constructor(__goscriptValue?: boolean, U$?: U) {
		this.U = U$ ?? new U(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): U3 {
		return new U3(true, this.U.clone())
	}

	public __goscriptAssign(source: U3): this {
		this.U.__goscriptAssign(source.U)
		return this
	}

	public M(): any {
		return $.pointerValue<U>(this.U).V.M()
	}

	static __typeInfo = $.registerStructType(
		"main.U3",
		() => new U3(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		U3,
		() => [/* @__PURE__ */ $.structField("U", "main.U", [0], 0, true, { anonymous: true })]
	)
}

export async function main(): globalThis.Promise<void> {
	let show = $.functionValue(async (v: any) => {
		let ty = reflect.TypeOf(v)
		for (let __goscriptRangeCount0 = (__goscriptAwait = (ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).NumMethod(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), i = 0; i < __goscriptRangeCount0; i++) {
			fmt.Print(((__goscriptAwait = (ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).Method(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.Method).Name, " ", $.structInterfaceValue($.plainSliceIndex((await reflect.ValueOf(v).Method(i).Call(null))!, 0), "reflect.Value", __goscriptStatic0()), " ")
		}
		fmt.Println($.basicInterfaceValue((__goscriptAwait = (ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).NumMethod(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"))
	}, __goscriptStatic1())
	await show($.interfaceValue($.anonymousStructValue({TG: (new TG(true) as TG), UG: (new UG(true) as UG)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("UG", /* @__PURE__ */ $.genericStructType("main.UG", "main.UG[int]", () => [/* @__PURE__ */ $.structField("V", "main.V", [0], 0, true, { anonymous: true })]), [1], 0, true, { anonymous: true })] }), "struct{main.TG[int]; main.UG[int]}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("UG", /* @__PURE__ */ $.genericStructType("main.UG", "main.UG[int]", () => [/* @__PURE__ */ $.structField("V", "main.V", [0], 0, true, { anonymous: true })]), [1], 0, true, { anonymous: true })] }))
	await show($.interfaceValue($.anonymousStructValue({TG: (new TG(true) as TG), U: (new U(true) as U)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("U", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("U", "main.U", [1], 0, true, { anonymous: true })] }), "struct{main.TG[int]; main.U}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("U", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("U", "main.U", [1], 0, true, { anonymous: true })] }))
	await show($.interfaceValue($.anonymousStructValue({UG: (new UG(true) as UG), TR: (new TR(true) as TR)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("UG", /* @__PURE__ */ $.genericStructType("main.UG", "main.UG[int]", () => [/* @__PURE__ */ $.structField("V", "main.V", [0], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("TR", /* @__PURE__ */ $.genericStructType("main.TR", "main.TR[int]", () => [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Deep", "main.Deep", [1], 0, true, { anonymous: true })]), [1], 0, true, { anonymous: true })] }), "struct{main.UG[int]; main.TR[int]}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("UG", /* @__PURE__ */ $.genericStructType("main.UG", "main.UG[int]", () => [/* @__PURE__ */ $.structField("V", "main.V", [0], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("TR", /* @__PURE__ */ $.genericStructType("main.TR", "main.TR[int]", () => [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Deep", "main.Deep", [1], 0, true, { anonymous: true })]), [1], 0, true, { anonymous: true })] }))
	await show($.interfaceValue($.anonymousStructValue({TR: (new TR(true) as TR), U3: (new U3(true) as U3)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("TR", /* @__PURE__ */ $.genericStructType("main.TR", "main.TR[string]", () => [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Deep", "main.Deep", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("U3", "main.U3", [1], 0, true, { anonymous: true })] }), "struct{main.TR[string]; main.U3}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("TR", /* @__PURE__ */ $.genericStructType("main.TR", "main.TR[string]", () => [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Deep", "main.Deep", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("U3", "main.U3", [1], 0, true, { anonymous: true })] }))
	await show($.interfaceValue($.anonymousStructValue({TG: (new TG(true) as TG), Base: (new Base(true) as Base)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })] }), "struct{main.TG[int]; main.Base}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })] }))
	await show($.interfaceValue($.anonymousStructValue({TG: (new TG(true) as TG), V: (new V(true) as V)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("V", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("V", "main.V", [1], 0, true, { anonymous: true })] }), "struct{main.TG[int]; main.V}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("V", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("V", "main.V", [1], 0, true, { anonymous: true })] }))
	await show($.structInterfaceValue(new TG(true), "main.TG", /* @__PURE__ */ $.genericStructType("main.TG", "main.TG[int]", () => [/* @__PURE__ */ $.structField("Deep", "main.Deep", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })])))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
