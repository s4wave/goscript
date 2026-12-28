// Generated file based on reflect_embedded_depth.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type I = {
	M(): string
}

$.registerInterfaceType(
	"main.I",
	null,
	() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class C {
	public declare Z: number

	constructor(__goscriptValue?: boolean, Z$?: number) {
		this.Z = Z$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): C {
		return new C(true, this.Z)
	}

	public __goscriptAssign(source: C): this {
		this.Z = source.Z
		return this
	}

	public M(): string {
		return "C.M"
	}

	public N(): string {
		return "C.N"
	}

	static __typeInfo = $.registerStructType(
		"main.C",
		() => new C(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")])],
		C,
		() => [/* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class B {
	public declare C: C

	constructor(__goscriptValue?: boolean, C$?: C) {
		this.C = C$ ?? new C(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): B {
		return new B(true, this.C.clone())
	}

	public __goscriptAssign(source: B): this {
		this.C.__goscriptAssign(source.C)
		return this
	}

	public M(): any {
		return $.pointerValue<C>(this.C).M()
	}

	public N(): any {
		return $.pointerValue<C>(this.C).N()
	}

	static __typeInfo = $.registerStructType(
		"main.B",
		() => new B(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")])],
		B,
		() => [/* @__PURE__ */ $.structField("C", "main.C", [0], 0, true, { anonymous: true })]
	)
}

export class A {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): A {
		return new A(true)
	}

	public __goscriptAssign(source: A): this {
		return this
	}

	public M(): string {
		return "A.M"
	}

	static __typeInfo = $.registerStructType(
		"main.A",
		() => new A(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		A
	)
}

export class A2 {
	public declare C: C

	constructor(__goscriptValue?: boolean, C$?: C) {
		this.C = C$ ?? new C(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): A2 {
		return new A2(true, this.C.clone())
	}

	public __goscriptAssign(source: A2): this {
		this.C.__goscriptAssign(source.C)
		return this
	}

	public M(): string {
		return "A2.M"
	}

	public N(): any {
		return $.pointerValue<C>(this.C).N()
	}

	static __typeInfo = $.registerStructType(
		"main.A2",
		() => new A2(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")])],
		A2,
		() => [/* @__PURE__ */ $.structField("C", "main.C", [0], 0, true, { anonymous: true })]
	)
}

export class F {
	public declare M: number

	constructor(__goscriptValue?: boolean, M$?: number) {
		this.M = M$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): F {
		return new F(true, this.M)
	}

	public __goscriptAssign(source: F): this {
		this.M = source.M
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.F",
		() => new F(),
		[],
		F,
		() => [/* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class G {
	public declare F: F

	constructor(__goscriptValue?: boolean, F$?: F) {
		this.F = F$ ?? new F(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return new G(true, this.F.clone())
	}

	public __goscriptAssign(source: G): this {
		this.F.__goscriptAssign(source.F)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [/* @__PURE__ */ $.structField("F", "main.F", [0], 0, true, { anonymous: true })]
	)
}

export class PB {
	public declare B: B | $.VarRef<B> | null

	constructor(__goscriptValue?: boolean, B$?: B | $.VarRef<B> | null) {
		this.B = B$ ?? (null! as B | $.VarRef<B> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): PB {
		return new PB(true, this.B)
	}

	public __goscriptAssign(source: PB): this {
		this.B = source.B
		return this
	}

	public M(): any {
		return $.pointerValue<B>(this.B).C.M()
	}

	public N(): any {
		return $.pointerValue<B>(this.B).C.N()
	}

	static __typeInfo = $.registerStructType(
		"main.PB",
		() => new PB(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")])],
		PB,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.pointerType("main.B"), [0], 0, true, { anonymous: true })]
	)
}

export class IW {
	public declare I: I | null

	constructor(__goscriptValue?: boolean, I$?: I | null) {
		this.I = I$ ?? (null! as I | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): IW {
		return new IW(true, this.I)
	}

	public __goscriptAssign(source: IW): this {
		this.I = $.assignFieldValue(this.I, source.I)
		return this
	}

	public M(): any {
		return $.pointerValue<Exclude<I | null, null>>(this.I).M()
	}

	static __typeInfo = $.registerStructType(
		"main.IW",
		() => new IW(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])],
		IW,
		() => [/* @__PURE__ */ $.structField("I", "main.I", [0], 0, true, { anonymous: true })]
	)
}

export class P {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true)
	}

	public __goscriptAssign(source: P): this {
		return this
	}

	public M(): string {
		return "P.M"
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")], true)],
		P
	)
}

export async function show(name: string, v: any): globalThis.Promise<void> {
	let t = reflect.TypeOf(v)
	for (let i = 0; i < (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).NumMethod(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); i++) {
		let m = $.markAsStructValue($.cloneStructValue(((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Method(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.Method)))
		fmt.Println(name, $.basicInterfaceValue(i, "int"), m.Name, (m.Type as any), $.structInterfaceValue($.plainSliceIndex((await reflect.ValueOf(v).Method(i).Call(null))!, 0), "reflect.Value", __goscriptStatic0()))
	}
	let [, ok] = ((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).MethodByName("M"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.Method, boolean])
	let [, ok2] = ((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).MethodByName("N"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.Method, boolean])
	let [mi, isM] = $.typeAssertTuple<any>(v, __goscriptStatic1())
	fmt.Println(name, $.basicInterfaceValue((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).NumMethod(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), ok, ok2, isM)
	if (isM) {
		fmt.Println(name, (__goscriptAwait = (mi !== null && (mi as any).__isVarRef !== true && ((mi as any).__goValue === undefined || (mi as any).__goType?.charCodeAt(0) !== 42) ? (mi as any) : $.pointerValue<any>(mi)).M(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	}
	if ((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Kind(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) == 25) {
		let [f, __goscriptShadow0] = ((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).FieldByName("M"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.StructField, boolean])
		fmt.Println(name, "field", __goscriptShadow0, $.interfaceValue(f.Index, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	}
}

export async function testA(): globalThis.Promise<void> {
	await show("AB", $.interfaceValue($.anonymousStructValue({A: (new A(true) as A), B: (new B(true) as B)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 0, true, { anonymous: true })] }), "struct{main.A; main.B}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 0, true, { anonymous: true })] }))
	await show("BA", $.interfaceValue($.anonymousStructValue({B: (new B(true) as B), A: (new A(true) as A)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A", "main.A", [1], 8, true, { anonymous: true })] }), "struct{main.B; main.A}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A", "main.A", [1], 8, true, { anonymous: true })] }))
	await show("BA2", $.interfaceValue($.anonymousStructValue({B: (new B(true) as B), A2: (new A2(true) as A2)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A2", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A2", "main.A2", [1], 8, true, { anonymous: true })] }), "struct{main.B; main.A2}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A2", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A2", "main.A2", [1], 8, true, { anonymous: true })] }))
	await show("BC", $.interfaceValue($.anonymousStructValue({B: (new B(true) as B), C: (new C(true) as C)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("C", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("C", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", "main.C", [1], 8, true, { anonymous: true })] }), "struct{main.B; main.C}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("C", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("C", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", "main.C", [1], 8, true, { anonymous: true })] }))
	await show("A2C", $.interfaceValue($.anonymousStructValue({A2: (new A2(true) as A2), C: (new C(true) as C)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("C", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A2", "main.A2", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", "main.C", [1], 8, true, { anonymous: true })] }), "struct{main.A2; main.C}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("C", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A2", "main.A2", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", "main.C", [1], 8, true, { anonymous: true })] }))
	await show("A2PB", $.interfaceValue($.anonymousStructValue({A2: new A2(true), PB: new PB(false, new B())}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A2", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("A2", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A2", "main.A2", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("PB", /* @__PURE__ */ $.pointerType("main.PB"), [1], 8, true, { anonymous: true })] }), "struct{main.A2; *main.PB}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A2", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("A2", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A2", "main.A2", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("PB", /* @__PURE__ */ $.pointerType("main.PB"), [1], 8, true, { anonymous: true })] }))
	await show("AF", $.interfaceValue($.anonymousStructValue({A: (new A(true) as A), F: (new F(true) as F)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("F", "main.F", [1], 0, true, { anonymous: true })] }), "struct{main.A; main.F}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("F", "main.F", [1], 0, true, { anonymous: true })] }))
	await show("BF", $.interfaceValue($.anonymousStructValue({B: (new B(true) as B), F: (new F(true) as F)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("F", "main.F", [1], 8, true, { anonymous: true })] }), "struct{main.B; main.F}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("F", "main.F", [1], 8, true, { anonymous: true })] }))
	await show("AG", $.interfaceValue($.anonymousStructValue({A: (new A(true) as A), G: (new G(true) as G)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("G", "main.G", [1], 0, true, { anonymous: true })] }), "struct{main.A; main.G}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("G", "main.G", [1], 0, true, { anonymous: true })] }))
	await show("CG", $.interfaceValue($.anonymousStructValue({B: (new B(true) as B), G: (new G(true) as G)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("G", "main.G", [1], 8, true, { anonymous: true })] }), "struct{main.B; main.G}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("G", "main.G", [1], 8, true, { anonymous: true })] }))
	await show("IWB", $.interfaceValue($.anonymousStructValue({IW: new IW(true, $.structInterfaceValue<I | null>(new A(true), "main.A", "main.A")), B: new B(true)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("IW", "main.IW", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 16, true, { anonymous: true })] }), "struct{main.IW; main.B}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("IW", "main.IW", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 16, true, { anonymous: true })] }))
	await show("IB", $.interfaceValue($.anonymousStructValue({I: $.structInterfaceValue<I | null>(new A(true), "main.A", "main.A"), B: new B(true)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("I", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("I", "main.I", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 16, true, { anonymous: true })] }), "struct{main.I; main.B}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("I", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("I", "main.I", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 16, true, { anonymous: true })] }))
	await show("pBA", $.interfaceValue($.varRef($.anonymousStructValue({B: (new B(true) as B), A: (new A(true) as A)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A", "main.A", [1], 8, true, { anonymous: true })] })), "*struct{main.B; main.A}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A", "main.A", [1], 8, true, { anonymous: true })] })))
	await show("nest", $.interfaceValue($.anonymousStructValue({B: (new B(true) as B), X: ($.anonymousStructValue({"A": new A(true)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true })] }) as {"A": A})}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("X", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true })] }, [1], 8, true)] }), "struct{main.B; X struct{main.A}}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("B", "main.B", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("X", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("A", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("A", "main.A", [0], 0, true, { anonymous: true })] }, [1], 8, true)] }))
	await show("deep", $.interfaceValue($.anonymousStructValue({PB: new PB(true, new B()), B: new B(true)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("PB", "main.PB", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 8, true, { anonymous: true })] }), "struct{main.PB; main.B}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("B", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("PB", "main.PB", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 8, true, { anonymous: true })] }))
}

export async function testB(): globalThis.Promise<void> {
	await show("PB", $.interfaceValue($.anonymousStructValue({P: (new P(true) as P), B: (new B(true) as B)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("P", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")], true)), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 0, true, { anonymous: true })] }), "struct{main.P; main.B}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("P", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")], true)), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 0, true, { anonymous: true })] }))
	await show("pPB", $.interfaceValue($.varRef($.anonymousStructValue({P: (new P(true) as P), B: (new B(true) as B)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("P", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")], true)), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 0, true, { anonymous: true })] })), "*struct{main.P; main.B}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("P", $.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")], true)), $.promotedMethod("B", $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", "main.B", [1], 0, true, { anonymous: true })] })))
}

export async function main(): globalThis.Promise<void> {
	await testA()
	await testB()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "M", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
