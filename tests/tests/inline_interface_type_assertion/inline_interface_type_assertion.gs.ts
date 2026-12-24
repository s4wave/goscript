// Generated file based on inline_interface_type_assertion.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type Stringer = {
	String(): string
}

$.registerInterfaceType(
	"main.Stringer",
	null,
	() => [{ name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

export type Named = string

export type Getter = {
	Get(__typeArgs: $.GenericTypeArgs | undefined): any
}

$.registerInterfaceType(
	"main.Getter",
	null,
	() => [{ name: "Get", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }]
);

export class Greeter {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Greeter {
		return new Greeter(true)
	}

	public __goscriptAssign(source: Greeter): this {
		return this
	}

	public Greet(): string {
		const g = this;
		return "Hello from Greeter"
	}

	static __typeInfo = $.registerStructType(
		"main.Greeter",
		() => new Greeter(),
		() => [{ name: "Greet", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		Greeter
	)
}

export class MyStringer {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): MyStringer {
		return new MyStringer(true)
	}

	public __goscriptAssign(source: MyStringer): this {
		return this
	}

	public String(): string {
		const ms = this;
		return "MyStringer implementation"
	}

	static __typeInfo = $.registerStructType(
		"main.MyStringer",
		() => new MyStringer(),
		() => [{ name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		MyStringer
	)
}

export class Counter {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Counter {
		return new Counter(true)
	}

	public __goscriptAssign(source: Counter): this {
		return this
	}

	public Array(): number[] {
		return $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0))
	}

	public Bytes(): $.Slice<number> {
		return null
	}

	public Fn(): ((_p0: number) => string | globalThis.Promise<string>) | null {
		return (null as ((_p0: number) => string | globalThis.Promise<string>) | null)
	}

	public Get(): number {
		return 7
	}

	public Named(): Named {
		return ""
	}

	public Pair(): [number, $.GoError] {
		return [1, null]
	}

	public Rune(): number {
		return 114
	}

	public Table(): globalThis.Map<string, $.VarRef<Named> | null> | null {
		return null
	}

	static __typeInfo = $.registerStructType(
		"main.Counter",
		() => new Counter(),
		() => [{ name: "Array", args: [], returns: [{ type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2) }] }, { name: "Bytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }] }, { name: "Fn", args: [], returns: [{ type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo) }] }, { name: "Get", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "Named", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string", "main.Named") }] }, { name: "Pair", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "Rune", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int32") }] }, { name: "Table", args: [], returns: [{ type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string", "main.Named"))) }] }],
		Counter
	)
}

export class Box {
	public declare v: any

	constructor(__goscriptValue?: boolean, v$?: any) {
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Box {
		return $.copyGenericInstance(this, new Box(true, $.copyElement(this.v)))
	}

	public __goscriptAssign(source: Box): this {
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	public All(__typeArgs: $.GenericTypeArgs | undefined): $.Slice<any> {
		const b: Box | $.VarRef<Box> | null = this;
		return $.arrayToSlice<any>([$.copyElement($.pointerValue<Box>(b).v)])
	}

	public Get(__typeArgs: $.GenericTypeArgs | undefined): any {
		const b: Box | $.VarRef<Box> | null = this;
		return $.copyElement($.pointerValue<Box>(b).v)
	}

	public async checkSelf(__typeArgs: $.GenericTypeArgs | undefined): globalThis.Promise<void> {
		const b: Box | $.VarRef<Box> | null = this;
		let self: any = $.namedValueInterfaceValue<any>(b, "*main.Box", {All: (receiver: any) => $.pointerValue(receiver).All({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), Get: (receiver: any) => $.pointerValue(receiver).Get({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }})}, /* @__PURE__ */ $.pointerType($.genericStructType("main.Box", $.genericTypeName("main.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }]), () => [/* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])), [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })], false, false), $.methodSignature("Get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }], false, false), $.methodSignature("checkSelf", [], [], false, false)])
		let [, _get] = $.typeAssertTuple<any>(self, { kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] } }] }] })
		let [, getInt] = $.typeAssertTuple<any>(self, __goscriptStatic3())
		let [, all] = $.typeAssertTuple<any>(self, { kind: $.TypeKind.Interface, methods: [{ name: "All", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }) }] }] })
		await $.println("generic receiver:", _get, getInt, all)
	}

	static __typeInfo = $.registerStructType(
		"main.Box",
		() => new Box(),
		() => [{ name: "All", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }) }], pointerReceiver: true }, { name: "Get", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }], pointerReceiver: true }, { name: "checkSelf", args: [], returns: [], pointerReceiver: true }],
		Box,
		() => [{ name: "v", key: "v", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export class Wrapper {
	public declare Box: Box | $.VarRef<Box> | null

	constructor(__goscriptValue?: boolean, Box$?: Box | $.VarRef<Box> | null) {
		this.Box = Box$ ?? (null! as Box | $.VarRef<Box> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Wrapper {
		return new Wrapper(true, this.Box)
	}

	public __goscriptAssign(source: Wrapper): this {
		this.Box = source.Box
		return this
	}

	public All(): any {
		return $.pointerValue<Box>(this.Box).All(__goscriptStatic4())
	}

	public Get(): any {
		return $.pointerValue<Box>(this.Box).Get(__goscriptStatic4())
	}

	public async checkSelf(): globalThis.Promise<any> {
		return await $.pointerValue<Box>(this.Box).checkSelf(__goscriptStatic4())
	}

	static __typeInfo = $.registerStructType(
		"main.Wrapper",
		() => new Wrapper(),
		() => [{ name: "All", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType("main.MyStringer") }] }, { name: "Get", args: [], returns: [{ type: "main.MyStringer" }] }, { name: "checkSelf", args: [], returns: [] }],
		Wrapper,
		() => [{ name: "Box", key: "Box", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.Box", "main.Box[main.MyStringer]", () => [/* @__PURE__ */ $.structField("v", "main.MyStringer", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])), anonymous: true }]
	)
}

export async function main(): globalThis.Promise<void> {
	let i: any = null! as any
	i = $.structInterfaceValue(new Greeter(true), "main.Greeter", "main.Greeter")

	// Successful type assertion to an inline interface
	let [g, ok] = $.typeAssertTuple<any>(i, __goscriptStatic0())
	if (ok) {
		await $.println("Greet assertion successful:", (__goscriptAwait = (g !== null && (g as any).__isVarRef !== true && ((g as any).__goValue === undefined || (g as any).__goType?.charCodeAt(0) !== 42) ? (g as any) : $.pointerValue<any>(g)).Greet(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		await $.println("Greet assertion failed")
	}

	// Failing type assertion to a different inline interface
	let [s, ok2] = $.typeAssertTuple<any>(i, __goscriptStatic1())
	if (ok2) {
		await $.println("NonExistentMethod assertion successful (unexpected):", (__goscriptAwait = (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as any) : $.pointerValue<any>(s)).NonExistentMethod(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		await $.println("NonExistentMethod assertion failed as expected")
	}

	// Successful type assertion to a named interface, where the asserted value also implements an inline interface method
	let j: any = null! as any
	j = $.structInterfaceValue(new MyStringer(true), "main.MyStringer", "main.MyStringer")

	// Assert 'j' (which holds MyStringer) to an inline interface that MyStringer satisfies.
	let [inlineMs, ok4] = $.typeAssertTuple<any>(j, __goscriptStatic2())
	if (ok4) {
		await $.println("Inline String assertion successful:", (__goscriptAwait = (inlineMs !== null && (inlineMs as any).__isVarRef !== true && ((inlineMs as any).__goValue === undefined || (inlineMs as any).__goType?.charCodeAt(0) !== 42) ? (inlineMs as any) : $.pointerValue<any>(inlineMs)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		await $.println("Inline String assertion failed")
	}

	// Test case: variable of named interface type, asserted to inline interface
	let k: Stringer | null = null! as Stringer | null
	k = $.structInterfaceValue<Stringer | null>(new MyStringer(true), "main.MyStringer", "main.MyStringer")

	let [inlineK, ok5] = $.typeAssertTuple<any>(k, __goscriptStatic2())
	if (ok5) {
		await $.println("k.(interface{ String() string }) successful:", (__goscriptAwait = (inlineK !== null && (inlineK as any).__isVarRef !== true && ((inlineK as any).__goValue === undefined || (inlineK as any).__goType?.charCodeAt(0) !== 42) ? (inlineK as any) : $.pointerValue<any>(inlineK)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		await $.println("k.(interface{ String() string }) failed")
	}

	// Test case: nil value of an inline interface type assigned to interface{}
	let l: any = $.interfaceValue(null, "*struct{Name string}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true)] }))

	let [ptr, ok6] = $.typeAssertTuple<$.VarRef<{"Name": string}> | null>(l, /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true)] }))
	if (ok6) {
		if (ptr == null) {
			await $.println("l.(*struct{ Name string }) successful, ptr is nil as expected")
		} else {
			await $.println("l.(*struct{ Name string }) successful, but ptr is not nil (unexpected)")
		}
	} else {
		await $.println("l.(*struct{ Name string }) failed (unexpected)")
	}

	await assertSignatures()
}

export function newBox(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.namedValueInterfaceValue<any>($.genericInstance(new Box(false, $.copyElement(v)), () => [{All: (receiver: any) => $.pointerValue(receiver).All({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), Get: (receiver: any) => $.pointerValue(receiver).Get({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }})}, [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })], true, false), $.methodSignature("Get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }], true, false), $.methodSignature("checkSelf", [], [], true, false)]]), "*main.Box", {All: (receiver: any) => $.pointerValue(receiver).All({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), Get: (receiver: any) => $.pointerValue(receiver).Get({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }})}, /* @__PURE__ */ $.pointerType($.genericStructType("main.Box", $.genericTypeName("main.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }]), () => [/* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])), [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })], false, false), $.methodSignature("Get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }], false, false), $.methodSignature("checkSelf", [], [], false, false)])
}

export function inlineGetter(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	let [, ok] = $.typeAssertTuple<any>(v, { kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }] }] })
	return ok
}

export function namedGetter(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	let [, ok] = $.typeAssertTuple<Getter | null>(v, { kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }] }] })
	return ok
}

export function localGetter(__typeArgs: $.GenericTypeArgs | undefined, v: any): boolean {
	type getter = {
		Get(): any
	}

	$.registerInterfaceType(
		"main.getter",
		null,
		() => [{ name: "Get", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }]
	);
	let [, ok] = $.typeAssertTuple<getter | null>(v, { kind: $.TypeKind.Interface, name: "main.getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }] }] })
	return ok
}

export async function assertSignatures(): globalThis.Promise<void> {
	let c: any = $.structInterfaceValue(new Counter(true), "main.Counter", "main.Counter")
	let [, _get] = $.typeAssertTuple<any>(c, __goscriptStatic3())
	let [, getString] = $.typeAssertTuple<any>(c, __goscriptStatic5())
	let [, getArg] = $.typeAssertTuple<any>(c, __goscriptStatic6())
	let [, pair] = $.typeAssertTuple<any>(c, __goscriptStatic7())
	let [, pairOne] = $.typeAssertTuple<any>(c, __goscriptStatic8())
	await $.println("results:", _get, getString, getArg, pair, pairOne)
	let [, bytes] = $.typeAssertTuple<any>(c, __goscriptStatic9())
	let [, bytesString] = $.typeAssertTuple<any>(c, __goscriptStatic10())
	let [, runeOK] = $.typeAssertTuple<any>(c, __goscriptStatic11())
	let [, runeInt] = $.typeAssertTuple<any>(c, __goscriptStatic12())
	await $.println("aliases:", bytes, bytesString, runeOK, runeInt)
	let [, fn] = $.typeAssertTuple<any>(c, __goscriptStatic13())
	let [, fnInt] = $.typeAssertTuple<any>(c, __goscriptStatic14())
	let [, table] = $.typeAssertTuple<any>(c, __goscriptStatic15())
	let [, tableValue] = $.typeAssertTuple<any>(c, __goscriptStatic16())
	let [, array] = $.typeAssertTuple<any>(c, __goscriptStatic17())
	let [, array3] = $.typeAssertTuple<any>(c, __goscriptStatic18())
	let [, named] = $.typeAssertTuple<any>(c, __goscriptStatic19())
	let [, namedString] = $.typeAssertTuple<any>(c, __goscriptStatic20())
	await $.println("composites:", fn, fnInt, table, tableValue, array, array3, named, namedString)

	// The type arguments of a generic interface and of a generic value count.
	await $.println("inline generic:", inlineGetter(__goscriptStatic21(), c), inlineGetter(__goscriptStatic22(), c), inlineGetter(__goscriptStatic21(), $.interfaceValue(new Counter(), "*main.Counter", /* @__PURE__ */ $.pointerType("main.Counter"))), inlineGetter(__goscriptStatic22(), $.interfaceValue(new Counter(), "*main.Counter", /* @__PURE__ */ $.pointerType("main.Counter"))))
	await $.println("named generic:", namedGetter(__goscriptStatic21(), c), namedGetter(__goscriptStatic22(), c))
	await $.println("local generic:", localGetter(__goscriptStatic21(), c), localGetter(__goscriptStatic22(), c))
	let box = $.genericInstance(new Box(false, new MyStringer(true)), __goscriptStatic23)
	await $.println("generic value:", inlineGetter(__goscriptStatic4(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic24(), __goscriptStatic25(), __goscriptStatic26())), inlineGetter(__goscriptStatic21(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic24(), __goscriptStatic25(), __goscriptStatic26())), namedGetter(__goscriptStatic4(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic24(), __goscriptStatic25(), __goscriptStatic26())), namedGetter(__goscriptStatic27(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic24(), __goscriptStatic25(), __goscriptStatic26())))
	await $.println("promoted:", inlineGetter(__goscriptStatic4(), $.namedValueInterfaceValue<any>(new Wrapper(true, box), "main.Wrapper", __goscriptStatic28(), __goscriptStatic29(), __goscriptStatic26())), inlineGetter(__goscriptStatic21(), $.namedValueInterfaceValue<any>(new Wrapper(true, box), "main.Wrapper", __goscriptStatic28(), __goscriptStatic29(), __goscriptStatic26())))
	await (box !== null && (box as any).__isVarRef !== true && (box as any).__goValue === undefined ? ((box as any) as Box).checkSelf(__goscriptStatic4()) : Box.prototype.checkSelf.call(box, __goscriptStatic4()))
	let made = newBox(__goscriptStatic4(), new MyStringer(true))
	await $.println("made in generic code:", inlineGetter(__goscriptStatic4(), made), inlineGetter(__goscriptStatic27(), made))
	{
		const __goscriptTypeSwitchValue = c
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic32())) {
			case 0:
				{
					await $.println("switch: string getter")
				}
				break
			case 1:
				{
					await $.println("switch: int getter")
				}
				break
		}
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Greet", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "NonExistentMethod", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "String", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.MyStringer", zero: () => new MyStringer(true), methods: {String: (receiver: any) => $.pointerValue(receiver).String()} }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [{ name: "_p0", type: /* @__PURE__ */ $.basicType("int") }], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Pair", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }, { name: "_r1", type: "error" }] }] })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Pair", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Bytes", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }] }] })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Bytes", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Rune", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int32") }] }] })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Rune", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Fn", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Fn", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Table", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string", "main.Named"))) }] }] })
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Table", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string", "main.Named")) }] }] })
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Array", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2) }] }] })
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Array", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3) }] }] })
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Named", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string", "main.Named") }] }] })
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Named", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ([{All: (receiver: any) => $.pointerValue(receiver).All(__goscriptStatic4()), Get: (receiver: any) => $.pointerValue(receiver).Get(__goscriptStatic4()), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf(__goscriptStatic4())}, [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType("main.MyStringer")], true, false), $.methodSignature("Get", [], ["main.MyStringer"], true, false), $.methodSignature("checkSelf", [], [], true, false)]])
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({All: (receiver: any) => $.pointerValue(receiver).All(__goscriptStatic4()), Get: (receiver: any) => $.pointerValue(receiver).Get(__goscriptStatic4()), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf(__goscriptStatic4())})
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.Box", "main.Box[main.MyStringer]", () => [/* @__PURE__ */ $.structField("v", "main.MyStringer", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])))
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ([$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType("main.MyStringer")]), $.methodSignature("Get", [], ["main.MyStringer"]), $.methodSignature("checkSelf")])
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.Stringer", zero: () => null, methods: {String: (receiver: any) => receiver.String()} }})
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({All: (receiver: any) => $.pointerValue(receiver).All(), Get: (receiver: any) => $.pointerValue(receiver).Get(), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf()})
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ("main.Wrapper")
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({ kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic31$value: any
function __goscriptStatic31(): any {
	return __goscriptStatic31$value ??= ({ kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic32$value: any
function __goscriptStatic32(): any {
	return __goscriptStatic32$value ??= ($.typeSwitchSite([__goscriptStatic30(), __goscriptStatic31()]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}
