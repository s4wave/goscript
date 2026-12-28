// Generated file based on reflect_elem_struct_pointer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type shape = {
	Area(): number
}

$.registerInterfaceType(
	"main.shape",
	null,
	() => [$.methodSignature("Area", [], [/* @__PURE__ */ $.basicType("int")])]
);

export type node = {
	AsBase(): base | $.VarRef<base> | null
}

$.registerInterfaceType(
	"main.node",
	null,
	() => [$.methodSignature("AsBase", [], [/* @__PURE__ */ $.pointerType("main.base")])]
);

export class T {
	// A is the string field.
	public declare A: string

	// B is the floating point field.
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

export class square {
	// Side is the length of an edge.
	public declare Side: number

	constructor(__goscriptValue?: boolean, Side$?: number) {
		this.Side = Side$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): square {
		return new square(true, this.Side)
	}

	public __goscriptAssign(source: square): this {
		this.Side = source.Side
		return this
	}

	public Area(): number {
		const s = this;
		return s.Side * s.Side
	}

	static __typeInfo = $.registerStructType(
		"main.square",
		() => new square(),
		() => [$.methodSignature("Area", [], [/* @__PURE__ */ $.basicType("int")])],
		square,
		() => [/* @__PURE__ */ $.structField("Side", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class holder {
	// S holds a shape interface.
	public declare S: shape | null

	// A holds any dynamic value.
	public declare A: any

	constructor(__goscriptValue?: boolean, S$?: shape | null, A$?: any) {
		this.S = S$ ?? (null! as shape | null)
		this.A = A$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.S, this.A)
	}

	public __goscriptAssign(source: holder): this {
		this.S = $.assignFieldValue(this.S, source.S)
		this.A = $.assignFieldValue(this.A, source.A)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [/* @__PURE__ */ $.structField("S", "main.shape", [0], 0, true), /* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, true)]
	)
}

export class base {
	// This points at the concrete node.
	public declare This: node | null

	// Name identifies the node.
	public declare Name: string

	constructor(__goscriptValue?: boolean, This$?: node | null, Name$?: string) {
		this.This = This$ ?? (null! as node | null)
		this.Name = Name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): base {
		return new base(true, this.This, this.Name)
	}

	public __goscriptAssign(source: base): this {
		this.This = $.assignFieldValue(this.This, source.This)
		this.Name = source.Name
		return this
	}

	public AsBase(): base | $.VarRef<base> | null {
		const b: base | $.VarRef<base> | null = this;
		return b
	}

	public NewInstance(): node | null {
		const b: base | $.VarRef<base> | null = this;
		return $.mustTypeAssert<node | null>(reflect.New($.pointerValueOrNil(($.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(($.pointerValue<base>(b).This as any))).Elem() as reflect.Type | null))!).Interface(), "main.node")
	}

	static __typeInfo = $.registerStructType(
		"main.base",
		() => new base(),
		() => [$.methodSignature("AsBase", [], [/* @__PURE__ */ $.pointerType("main.base")], true), $.methodSignature("NewInstance", [], ["main.node"], true)],
		base,
		() => [/* @__PURE__ */ $.structField("This", "main.node", [0], 0, true), /* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [1], 16, true)]
	)
}

export class widget {
	public declare base: base

	// X is a writable widget field.
	public declare X: number

	constructor(__goscriptValue?: boolean, base$?: base, X$?: number) {
		this.base = base$ ?? new base(true)
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): widget {
		return new widget(true, this.base.clone(), this.X)
	}

	public __goscriptAssign(source: widget): this {
		this.base.__goscriptAssign(source.base)
		this.X = source.X
		return this
	}

	public AsBase(): any {
		return base.prototype.AsBase.call($.fieldRef(this, "base"))
	}

	public NewInstance(): any {
		return $.pointerValue<base>(this.base).NewInstance()
	}

	static __typeInfo = $.registerStructType(
		"main.widget",
		() => new widget(),
		() => [$.methodSignature("AsBase", [], [/* @__PURE__ */ $.pointerType("main.base")], true), $.methodSignature("NewInstance", [], ["main.node"], true)],
		widget,
		() => [/* @__PURE__ */ $.structField("base", "main.base", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_elem_struct_pointer", anonymous: true }), /* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [1], 32, true)]
	)
}

export class body {
	public declare widget: widget

	// Title names the body.
	public declare Title: string

	constructor(__goscriptValue?: boolean, widget$?: widget, Title$?: string) {
		this.widget = widget$ ?? new widget(true)
		this.Title = Title$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): body {
		return new body(true, this.widget.clone(), this.Title)
	}

	public __goscriptAssign(source: body): this {
		this.widget.__goscriptAssign(source.widget)
		this.Title = source.Title
		return this
	}

	public AsBase(): any {
		return base.prototype.AsBase.call($.fieldRef(this.widget, "base"))
	}

	public NewInstance(): any {
		return $.pointerValue<widget>(this.widget).base.NewInstance()
	}

	static __typeInfo = $.registerStructType(
		"main.body",
		() => new body(),
		() => [$.methodSignature("AsBase", [], [/* @__PURE__ */ $.pointerType("main.base")], true), $.methodSignature("NewInstance", [], ["main.node"], true)],
		body,
		() => [/* @__PURE__ */ $.structField("widget", "main.widget", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_elem_struct_pointer", anonymous: true }), /* @__PURE__ */ $.structField("Title", /* @__PURE__ */ $.basicType("string"), [1], 40, true)]
	)
}

export function walk(v: reflect.Value): string {
	if (v.Kind() == 22) {
		if (v.IsNil()) {
			return "nil"
		}
		return "*" + walk(v.Elem())
	}
	return reflect.Kind_String(v.Kind())
}

export function underlying(v: reflect.Value): reflect.Value {
	while ((v.Kind() == 20) || (v.Kind() == 22)) {
		let e: reflect.Value = v.Elem()
		if (!e.IsValid()) {
			return v
		}
		v = e
	}
	return v
}

export async function structPointers(): globalThis.Promise<void> {
	// Preserve pointer identity through Interface and Addr.
	let b = new body(false, undefined, "body")
	$.pointerValue<body>(b).widget.base.This = $.interfaceValue<node | null>(b, "*main.body", /* @__PURE__ */ $.pointerType("main.body"))
	let [n, ok] = $.typeAssertTuple<node | null>(reflect.ValueOf($.interfaceValue(b, "*main.body", /* @__PURE__ */ $.pointerType("main.body"))).Interface(), "main.node")
	await $.println("valueof:", ok, ok && ($.pointerEqual(((n as any)?.__goType === "*main.body" && (n as any).__goValue === undefined && (n as any).__isTypedNil !== true ? ((n as any) as body | $.VarRef<body> | null) : $.mustTypeAssert<body | $.VarRef<body> | null>(n, /* @__PURE__ */ $.pointerType("main.body"))), b)))
	let __goscriptTuple0: any = $.typeAssertTuple<body | $.VarRef<body> | null>(reflect.ValueOf($.interfaceValue(b, "*main.body", /* @__PURE__ */ $.pointerType("main.body"))).Elem().Addr().Interface(), /* @__PURE__ */ $.pointerType("main.body"))
	let a: body | $.VarRef<body> | null = __goscriptTuple0[0]
	ok = __goscriptTuple0[1]
	await $.println("addr:", ok, (a === b || ($.pointerAliasesMade || (a as any)?.__goElementBacking !== undefined) && $.pointerEqual(a, b)))

	// Make a fresh instance with the same embedded methods.
	let __goscriptTuple1: any = $.typeAssertTuple<body | $.VarRef<body> | null>($.pointerValue<body>(b).widget.base.NewInstance(), /* @__PURE__ */ $.pointerType("main.body"))
	let nb: body | $.VarRef<body> | null = __goscriptTuple1[0]
	ok = __goscriptTuple1[1]
	await $.println("new:", ok, (nb !== b && !(($.pointerAliasesMade || (nb as any)?.__goElementBacking !== undefined) && $.pointerEqual(nb, b))), $.stringEqual($.pointerValue<body>(nb).Title, ""), base.prototype.AsBase.call($.fieldRef($.pointerValue<body>(nb).widget, "base")) != null)
	let nv = reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new widget(true), "main.widget", "main.widget")))!)
	nv.Elem().FieldByName("X").SetInt(7n)
	await $.println("new widget:", $.pointerValue<widget>($.mustTypeAssert<widget | $.VarRef<widget> | null>(nv.Interface(), /* @__PURE__ */ $.pointerType("main.widget"))).X)

	// A typed nil pointer remains a non-nil interface.
	let np: body | $.VarRef<body> | null = null! as body | $.VarRef<body> | null
	let iv = reflect.ValueOf($.interfaceValue(np, "*main.body", /* @__PURE__ */ $.pointerType("main.body"))).Interface()
	await $.println("nil:", iv != null, ((iv as any)?.__goType === "*main.body" && (iv as any).__goValue === undefined && (iv as any).__isTypedNil !== true ? ((iv as any) as body | $.VarRef<body> | null) : $.mustTypeAssert<body | $.VarRef<body> | null>(iv, /* @__PURE__ */ $.pointerType("main.body"))) == null)

	// Taking the struct out of a pointer leaves the pointer a pointer, as an
	// API installer reading a schema object and its value does.
	let obj: any = reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new widget(true), "main.widget", "main.widget")))!).Interface()
	let elem = reflect.Indirect(reflect.ValueOf(obj)).Interface()
	await $.println("indirect:", reflect.Kind_String(reflect.ValueOf(obj).Kind()), reflect.Kind_String(reflect.ValueOf(elem).Kind()))
	let [, isPtr] = $.typeAssertTuple<widget | $.VarRef<widget> | null>(obj, /* @__PURE__ */ $.pointerType("main.widget"))
	let [, isElem] = $.typeAssertTuple<widget>(elem, "main.widget")
	await $.println("indirect types:", isPtr, isElem)
}

export async function main(): globalThis.Promise<void> {
	// Follow ordinary pointers and pointers to pointers.
	let s: $.VarRef<T | $.VarRef<T> | null> = $.varRef(new T(false, "aaa", 3.140000104904175))
	let v = reflect.ValueOf($.interfaceValue(s.value, "*main.T", /* @__PURE__ */ $.pointerType("main.T")))
	await $.println(reflect.Kind_String(v.Kind()), reflect.Kind_String(v.Elem().Kind()), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(v.Elem().Type()).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println(walk(v), walk(reflect.ValueOf($.interfaceValue(s, "**main.T", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.T"))))))

	// A nil pointer has no reflected element.
	let np: T | $.VarRef<T> | null = null! as T | $.VarRef<T> | null
	await $.println(walk(reflect.ValueOf($.interfaceValue(np, "*main.T", /* @__PURE__ */ $.pointerType("main.T")))), reflect.ValueOf($.interfaceValue(np, "*main.T", /* @__PURE__ */ $.pointerType("main.T"))).Elem().IsValid())

	// Equality walkers use UnsafeAddr to identify addressable structs before
	// comparing their fields. The address is the same as the original pointer.
	let e = v.Elem()
	await $.println("struct address:", e.UnsafeAddr() == v.Pointer(), e.UnsafeAddr() == e.UnsafeAddr())
	let fresh = reflect.New($.pointerValueOrNil(v.Elem().Type())!)
	await $.println("new struct address:", fresh.Elem().UnsafeAddr() == fresh.Pointer(), fresh.Pointer() != v.Pointer())

	// Writes through struct fields reach the original pointer.
	await $.println(e.NumField(), e.Field(0).String(), e.CanSet())
	e.Field(0).SetString("bbb")
	e.FieldByName("B").SetFloat(2.5)
	await $.println($.pointerValue<T>(s.value).A, $.printNumber($.pointerValue<T>(s.value).B, "float32"))

	// Field Values copied into a slice read back what was set through them.
	let fields = $.arrayToSlice<reflect.Value>([e.Field(0), e.Field(1)])
	$.plainSliceIndex(fields!, 0).SetString("ccc")
	$.plainSliceIndex(fields!, 1).SetFloat(1.5)
	await $.println($.plainSliceIndex(fields!, 0).String(), $.printNumber($.plainSliceIndex(fields!, 1).Float(), "float64"), $.pointerValue<T>(s.value).A, $.printNumber($.pointerValue<T>(s.value).B, "float32"))

	// Values made by New read back what was set through them, as decoders
	// building map keys do.
	let name = reflect.New($.pointerValueOrNil(reflect.TypeOf(""))!).Elem()
	name.SetString("a")
	await $.println(name.String(), $.mustTypeAssert<string>(name.Interface(), /* @__PURE__ */ $.basicType("string")))
	name.SetString("\xc3\xa9")
	await $.println(name.Len())

	// Reflected integer writes preserve their width.
	let n = reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0, "int")))!).Elem()
	n.SetInt(7n)
	let big = reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0n, "int64")))!).Elem()
	big.SetInt(1099511627776n)
	await $.println(n.Int(), big.Int())

	// Reflected floats and booleans read back their new values.
	let f = reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0.0, "float64")))!).Elem()
	f.SetFloat(2.5)
	let b = reflect.New($.pointerValueOrNil(reflect.TypeOf(false))!).Elem()
	b.SetBool(true)
	await $.println($.printNumber(f.Float(), "float64"), b.Bool())

	// Assign a slice through its reflected storage.
	let sl = reflect.New($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.arrayToSlice<string>([]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))))!).Elem()
	sl.Set(reflect.ValueOf($.interfaceValue($.arrayToSlice<string>(["x", "y"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))))
	await $.println(sl.Len())

	// The element of a nil interface is the zero Value.
	let empty: $.VarRef<holder> = $.varRef(new holder(true))
	let ev = reflect.ValueOf($.interfaceValue(empty, "*main.holder", /* @__PURE__ */ $.pointerType("main.holder"))).Elem()
	let sf = ev.Field(0)
	await $.println(reflect.Kind_String(sf.Kind()), sf.IsNil(), sf.Elem().IsValid())
	await $.println(reflect.Kind_String(underlying(sf).Kind()), reflect.Kind_String(underlying(ev.Field(1)).Kind()))

	// Unwrap both interface kinds to their concrete values.
	let full = $.varRef(new holder(true, $.structInterfaceValue<shape | null>(new square(true, 3), "main.square", "main.square"), $.interfaceValue(new square(false, 2), "*main.square", /* @__PURE__ */ $.pointerType("main.square"))))
	let fv = reflect.ValueOf($.interfaceValue(full, "*main.holder", /* @__PURE__ */ $.pointerType("main.holder"))).Elem()
	let u = underlying(fv.Field(0))
	await $.println(reflect.Kind_String(u.Kind()), u.Field(0).Int())
	u = underlying(fv.Field(1))
	await $.println(reflect.Kind_String(u.Kind()), u.Field(0).Int())

	// A nil empty interface also has no reflected element.
	let nilAny: $.VarRef<any> = $.varRef(null! as any)
	await $.println(reflect.ValueOf($.interfaceValue(nilAny, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))).Elem().Elem().IsValid())

	// Check embedded interfaces and dynamically allocated structs.
	await structPointers()
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
