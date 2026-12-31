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

export class words {
	public declare _blank0: any[]

	public declare tag: any

	public declare data: any

	constructor(__goscriptValue?: boolean, _blank0$?: any[], tag$?: any, data$?: any) {
		this._blank0 = _blank0$ ?? $.arrayValue(new globalThis.Array<any>(0).fill(null))
		this.tag = tag$ ?? (null! as any)
		this.data = data$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): words {
		return new words(true, $.cloneArrayValue(this._blank0, __goscriptStatic0()), this.tag, this.data)
	}

	public __goscriptAssign(source: words): this {
		this._blank0 = $.assignFieldValue(this._blank0, source._blank0, __goscriptStatic0())
		this.tag = source.tag
		this.data = source.data
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.words",
		() => new words(),
		[],
		words,
		() => [/* @__PURE__ */ $.structField("_", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 0), [0], 0, false, { key: "_blank0", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" }), /* @__PURE__ */ $.structField("tag", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" }), /* @__PURE__ */ $.structField("data", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [2], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" })]
	)
}

export class fields {
	public declare n: number

	public declare value: any

	public declare m: globalThis.Map<string, string> | null

	public declare s: $.Slice<number>

	constructor(__goscriptValue?: boolean, n$?: number, value$?: any, m$?: globalThis.Map<string, string> | null, s$?: $.Slice<number>) {
		this.n = n$ ?? 0
		this.value = value$ ?? (null! as any)
		this.m = m$ ?? (null! as globalThis.Map<string, string> | null)
		this.s = s$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): fields {
		return new fields(true, this.n, this.value, this.m, this.s)
	}

	public __goscriptAssign(source: fields): this {
		this.n = source.n
		this.value = $.assignFieldValue(this.value, source.value)
		this.m = source.m
		this.s = source.s
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.fields",
		() => new fields(),
		[],
		fields,
		() => [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" }), /* @__PURE__ */ $.structField("value", { kind: $.TypeKind.Interface, methods: [] }, [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" }), /* @__PURE__ */ $.structField("m", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string")), [2], 24, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" }), /* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [3], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_pointer_interface" })]
	)
}

export function header(__goscriptParam0: any): words {
	let x: $.VarRef<any> = $.varRef(__goscriptParam0)
	return ($.pointerValue<words>($.unsafeByteView<words | $.VarRef<words> | null>((x as any), words, __goscriptStatic1()))).clone()
}

export function unpack(w: words): any {
	let v: $.VarRef<any> = $.varRef(null! as any)
	$.pointerValue<words>($.unsafeByteView<words | $.VarRef<words> | null>((v as any), words, __goscriptStatic1())).__goscriptAssign(w)
	return v.value
}

export function word(p: any, offset: number): any {
	return $.unsafeByteView<$.VarRef<any> | null>(unsafe.Add!(p, offset), __goscriptStatic2())!.value
}

export async function headerWords(): globalThis.Promise<void> {
	let f = new fields()
	let f$: fields = f == null ? $.pointerTarget<fields>(f) : (f as any).__isVarRef === true ? (f as any).value : (f as any).__goValue === undefined ? (f as any) : $.pointerTarget<fields>(f)
	let p = (f as any)
	let a = 8
	let b = 24
	let c = 32
	await $.println("zero words", word(p, a) == null, word(p, b) == null, word(p, c) == null)
	let __goscriptAssign0_0: any = $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))
	let __goscriptAssign0_1: globalThis.Map<string, string> | null = $.makeMap<string, string>()
	let __goscriptAssign0_2: $.Slice<number> = $.arrayToSlice<number>([8]);
	;(f$ as fields).value = __goscriptAssign0_0;
	;(f$ as fields).m = __goscriptAssign0_1;
	;(f$ as fields).s = __goscriptAssign0_2
	await $.println("words", word(p, a) != null, word(p, b) != null, $.unsafePointerEqual(word(p, c), $.unsafePointer($.indexRef((f$ as fields).s!, 0), __goscriptStatic3())))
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
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic4())) {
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
	await headerWords()
	let zero = header(null)
	let first = header($.basicInterfaceValue(3, "int32"))
	let second = header($.basicInterfaceValue(4, "int32"))
	await $.println("types", zero.tag == null, zero.data == null, first.tag != null, $.unsafePointerEqual(first.tag, second.tag), $.unsafePointerEqual(first.tag, header($.basicInterfaceValue(3, "uint32")).tag))
	await $.println("round trip", $.int($.mustTypeAssert<number>(unpack(first), /* @__PURE__ */ $.basicType("int32")), 32), $.int($.mustTypeAssert<number>(unpack(second), /* @__PURE__ */ $.basicType("int32")), 32), unpack(zero) == null)
	await $.println("typed nil", header($.interfaceValue(null, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))).tag != null, header($.interfaceValue(null, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))).data == null)
	// Pointer data occupies the interface's second word directly.
	let stored = new S(false, 3)
	let h = header($.interfaceValue(stored, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
	$.pointerValue<S>($.unsafeByteView<S | $.VarRef<S> | null>(h.data, S)).N++
	await $.println("struct pointer", $.unsafePointerEqual(h.data, (stored as any)), $.pointerEqual($.mustTypeAssert<S | $.VarRef<S> | null>(unpack(h), /* @__PURE__ */ $.pointerType("main.S")), stored), $.pointerValue<S>(stored).N)
	let x = $.varRef(5)
	let _number = header($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
	await $.println("int pointer", $.unsafePointerEqual(_number.data, $.unsafePointer(x, __goscriptStatic3())), $.pointerEqual($.mustTypeAssert<$.VarRef<number> | null>(unpack(_number), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), x))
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
	let b: any = $.basicInterfaceValue<any>($.unsafePointer(x, __goscriptStatic3()), "unsafe.Pointer")
	await desc("any up x", b)
	await $.println($.comparableEqual(b, $.basicInterfaceValue<any>((x as any), "unsafe.Pointer")), $.comparableEqual(b, $.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))), $.comparableEqual(b, a), sw(b))
	let q = $.mustTypeAssert<any>(b, /* @__PURE__ */ $.basicType("unsafe.Pointer"))
	await $.println($.unsafeByteView<$.VarRef<number> | null>(q, __goscriptStatic3())!.value)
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
	await $.println($.mapGet<any, number, number>(m, $.basicInterfaceValue<any>((null as any), "unsafe.Pointer"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue<any>($.unsafePointer(x, __goscriptStatic3()), "unsafe.Pointer"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue<any>((st as any), "unsafe.Pointer"), 0)[0], $.mapGet<any, number, number>(m, $.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S")), 0)[0], $.len(m))
	await $.println((fmt.Sprintf("%T %v %p", a, a, a) as string))
	await $.println((fmt.Sprint(a) as string))
	let rv = reflect.ValueOf(a)
	await $.println(rv.Pointer() == 0, rv.UnsafePointer() == null, rv.IsZero())
	let iface = $.arrayToSlice<any>([$.basicInterfaceValue<any>((null as any), "unsafe.Pointer"), $.basicInterfaceValue<any>(up, "unsafe.Pointer")])
	await desc("elem", $.plainSliceIndex(iface!, 0))
	await $.println(reflect.DeepEqual($.plainSliceIndex(iface!, 0), $.plainSliceIndex(iface!, 1)))

	// A named type and reflection keep the type too.
	await desc("named", $.namedValueInterfaceValue<any>($.unsafePointer(x, __goscriptStatic3()), "main.UP", {}, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")))
	await $.println(sw($.namedValueInterfaceValue<any>((null as any), "main.UP", {}, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP"))), $.comparableEqual($.namedValueInterfaceValue<any>((null as any), "main.UP", {}, /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")), $.basicInterfaceValue<any>(up, "unsafe.Pointer")))
	let field = $.anonymousStructValue({P: $.unsafePointer(x, __goscriptStatic3())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [0], 0, true)] })
	let pi = reflect.ValueOf($.interfaceValue(field, "struct{P unsafe.Pointer}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [0], 0, true)] })).Field(0).Interface()
	await desc("field", pi)
	await $.println($.unsafePointerEqual($.mustTypeAssert<any>(pi, /* @__PURE__ */ $.basicType("unsafe.Pointer")), $.unsafePointer(x, __goscriptStatic3())), sw($.basicInterfaceValue<any>(reflect.ValueOf($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).UnsafePointer(), "unsafe.Pointer")))
	await $.println((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeFor(__goscriptStatic5())).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeFor(__goscriptStatic6())).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 0))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 16, align: 8, kind: "reference", reference: "interface" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 8, align: 8, kind: "reference", reference: "pointer" })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.typeSwitchSite([null, /* @__PURE__ */ $.pointerType("main.S"), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), /* @__PURE__ */ $.basicType("unsafe.Pointer"), /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP")]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer"), zero: () => null }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer", "main.UP"), zero: () => null }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
