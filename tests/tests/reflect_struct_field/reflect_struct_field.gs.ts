// Generated file based on reflect_struct_field.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export class inner {
	public declare A: number

	public declare B: string

	constructor(__goscriptValue?: boolean, A$?: number, B$?: string) {
		this.A = A$ ?? 0
		this.B = B$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): inner {
		return new inner(true, this.A, this.B)
	}

	public __goscriptAssign(source: inner): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.inner",
		() => new inner(),
		[],
		inner,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)]
	)
}

export class outer {
	public declare X: number

	public declare In: inner

	public declare P: inner | $.VarRef<inner> | null

	constructor(__goscriptValue?: boolean, X$?: number, In$?: inner, P$?: inner | $.VarRef<inner> | null) {
		this.X = X$ ?? 0
		this.In = In$ ?? new inner(true)
		this.P = P$ ?? (null! as inner | $.VarRef<inner> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): outer {
		return new outer(true, this.X, this.In.clone(), this.P)
	}

	public __goscriptAssign(source: outer): this {
		this.X = source.X
		this.In.__goscriptAssign(source.In)
		this.P = source.P
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.outer",
		() => new outer(),
		[],
		outer,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true), /* @__PURE__ */ $.structField("In", "main.inner", [1], 8, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.inner"), [2], 32, true)]
	)
}

export class middle {
	public declare inner: inner

	constructor(__goscriptValue?: boolean, inner$?: inner) {
		this.inner = inner$ ?? new inner(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): middle {
		return new middle(true, this.inner.clone())
	}

	public __goscriptAssign(source: middle): this {
		this.inner.__goscriptAssign(source.inner)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.middle",
		() => new middle(),
		[],
		middle,
		() => [/* @__PURE__ */ $.structField("inner", "main.inner", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_struct_field", anonymous: true })]
	)
}

export class nested {
	public declare u: middle

	public declare middle: middle

	constructor(__goscriptValue?: boolean, u$?: middle, middle$?: middle) {
		this.u = u$ ?? new middle(true)
		this.middle = middle$ ?? new middle(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nested {
		return new nested(true, this.u.clone(), this.middle.clone())
	}

	public __goscriptAssign(source: nested): this {
		this.u.__goscriptAssign(source.u)
		this.middle.__goscriptAssign(source.middle)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.nested",
		() => new nested(),
		[],
		nested,
		() => [/* @__PURE__ */ $.structField("u", "main.middle", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_struct_field" }), /* @__PURE__ */ $.structField("middle", "main.middle", [1], 24, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_struct_field", anonymous: true })]
	)
}

export class pointed {
	public declare inner: inner | $.VarRef<inner> | null

	public declare p: inner | $.VarRef<inner> | null

	constructor(__goscriptValue?: boolean, inner$?: inner | $.VarRef<inner> | null, p$?: inner | $.VarRef<inner> | null) {
		this.inner = inner$ ?? (null! as inner | $.VarRef<inner> | null)
		this.p = p$ ?? (null! as inner | $.VarRef<inner> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pointed {
		return new pointed(true, this.inner, this.p)
	}

	public __goscriptAssign(source: pointed): this {
		this.inner = source.inner
		this.p = source.p
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.pointed",
		() => new pointed(),
		[],
		pointed,
		() => [/* @__PURE__ */ $.structField("inner", /* @__PURE__ */ $.pointerType("main.inner"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_struct_field", anonymous: true }), /* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.pointerType("main.inner"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_struct_field" })]
	)
}

export async function access(name: string, v: reflect.Value): globalThis.Promise<void> {
	await $.println(name, v.CanSet(), v.CanInterface())
}

export async function main(): globalThis.Promise<void> {
	// Test creating a StructField value
	let field = (() => { const __goscriptLiteralField0 = reflect.TypeFor(__goscriptStatic0()); return $.markAsStructValue(new reflect.StructField({Name: "TestField", Type: __goscriptLiteralField0})) })()
	await $.println("StructField Name:", field.Name)
	await $.println("StructField Type:", (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(field.Type).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Type.FieldByIndex selects nested fields, following pointers to structs
	let typ = reflect.TypeOf($.structInterfaceValue(new outer(true), "main.outer", "main.outer"))
	let f = $.markAsStructValue($.cloneStructValue(((__goscriptAwait = (typ !== null && (typ as any).__isVarRef !== true && ((typ as any).__goValue === undefined || (typ as any).__goType?.charCodeAt(0) !== 42) ? (typ as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(typ)).FieldByIndex($.arrayToSlice<number>([0])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField)))
	await $.println("FieldByIndex 0:", f.Name, (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(f.Type).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	f = $.assignStruct(f, ((__goscriptAwait = (typ !== null && (typ as any).__isVarRef !== true && ((typ as any).__goValue === undefined || (typ as any).__goType?.charCodeAt(0) !== 42) ? (typ as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(typ)).FieldByIndex($.arrayToSlice<number>([1, 1])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField))
	await $.println("FieldByIndex 1,1:", f.Name, (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(f.Type).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	f = $.assignStruct(f, ((__goscriptAwait = (typ !== null && (typ as any).__isVarRef !== true && ((typ as any).__goValue === undefined || (typ as any).__goType?.charCodeAt(0) !== 42) ? (typ as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(typ)).FieldByIndex($.arrayToSlice<number>([2, 0])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField))
	await $.println("FieldByIndex 2,0:", f.Name, (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(f.Type).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// A field of an unexported field is read only, however deep, but an
	// exported field of an embedded one is not.
	let v = reflect.ValueOf($.interfaceValue(new nested(), "*main.nested", /* @__PURE__ */ $.pointerType("main.nested"))).Elem()
	await access("unexported, embedded:", v.Field(0).Field(0))
	await access("unexported, embedded, exported:", v.Field(0).Field(0).Field(0))
	await access("the same by index:", v.FieldByIndex($.arrayToSlice<number>([0, 0, 0])))
	await access("embedded, embedded, exported:", v.Field(1).Field(0).Field(0))

	v = reflect.ValueOf($.interfaceValue(new pointed(false, new inner(), new inner()), "*main.pointed", /* @__PURE__ */ $.pointerType("main.pointed"))).Elem()
	await access("embedded pointer:", v.Field(0))
	await access("embedded pointer, element:", v.Field(0).Elem())
	await access("embedded pointer, exported:", v.Field(0).Elem().Field(0))
	await access("the same by index:", v.FieldByIndex($.arrayToSlice<number>([0, 0])))
	await access("unexported pointer, exported:", v.Field(1).Elem().Field(0))
	v.FieldByIndex($.arrayToSlice<number>([0, 0])).SetInt(7n)
	await $.println("set through the embedded pointer:", v.Field(0).Elem().Field(0).Int())
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
