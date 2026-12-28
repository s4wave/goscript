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

export type StateA = (() => StateA | null | globalThis.Promise<StateA | null>) | null

export type StateB = (() => StateB | null | globalThis.Promise<StateB | null>) | null

export type Visit = (() => any | globalThis.Promise<any>) | null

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
		return $.arrayValue(new globalThis.Array<number>(2).fill(0))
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
		let self: any = $.namedValueInterfaceValue<any>(b, "*main.Box", {All: (receiver: any) => (Box.prototype.All as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), Get: (receiver: any) => (Box.prototype.Get as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), checkSelf: (receiver: any) => (Box.prototype.checkSelf as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }})}, /* @__PURE__ */ $.pointerType($.genericStructType("main.Box", $.genericTypeName("main.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }]), () => [/* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])), [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })], false, false), $.methodSignature("Get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }], false, false), $.methodSignature("checkSelf", [], [], false, false)])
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

export class IntGetter {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): IntGetter {
		return new IntGetter(true)
	}

	public __goscriptAssign(source: IntGetter): this {
		return this
	}

	public Get(): number {
		return 1
	}

	static __typeInfo = $.registerStructType(
		"main.IntGetter",
		() => new IntGetter(),
		() => [{ name: "Get", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }],
		IntGetter
	)
}

export class StrGetter {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): StrGetter {
		return new StrGetter(true)
	}

	public __goscriptAssign(source: StrGetter): this {
		return this
	}

	public Get(): string {
		return "a"
	}

	static __typeInfo = $.registerStructType(
		"main.StrGetter",
		() => new StrGetter(),
		() => [{ name: "Get", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		StrGetter
	)
}

export class Machine {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Machine {
		return new Machine(true)
	}

	public __goscriptAssign(source: Machine): this {
		return this
	}

	public Log(args: $.Slice<number>): void {
	}

	public Logger(): ((args: $.Slice<number>) => void) | null {
		return (null as ((args: $.Slice<number>) => void) | null)
	}

	public Self(): Getter | null {
		return null
	}

	public Source(): any {
		return null
	}

	public Start(): StateA | null {
		return (null as StateA | null)
	}

	public Visit(): Visit | null {
		return (null as Visit | null)
	}

	public Visits(): Getter | null {
		return null
	}

	static __typeInfo = $.registerStructType(
		"main.Machine",
		() => new Machine(),
		() => [{ name: "Log", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], variadic: true }, { name: "Logger", args: [], returns: [{ type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [], isVariadic: true } as $.FunctionTypeInfo) }] }, { name: "Self", args: [], returns: [{ type: "main.Getter" }] }, { name: "Source", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])] } }] }, { name: "Start", args: [], returns: [{ type: ({ kind: $.TypeKind.Function, name: "main.StateA", params: [], results: [{ kind: $.TypeKind.Function, params: [], results: [], partial: true }] } as $.FunctionTypeInfo) }] }, { name: "Visit", args: [], returns: [{ type: ({ kind: $.TypeKind.Function, name: "main.Visit", params: [], results: [{ kind: $.TypeKind.Interface, methods: [$.methodSignature("Next", [], [{ kind: $.TypeKind.Function, params: [], results: [], partial: true }])] }] } as $.FunctionTypeInfo) }] }, { name: "Visits", args: [], returns: [{ type: "main.Getter" }] }],
		Machine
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

	let __goscriptTuple0: any = $.typeAssertTuple<$.VarRef<{"Name": string}> | null>(l, /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true)] }))
	let ptr: $.VarRef<{"Name": string}> | null = __goscriptTuple0[0]
	let ok6: boolean = __goscriptTuple0[1]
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
	return $.namedValueInterfaceValue<any>($.genericInstance(new Box(false, $.copyElement(v)), () => [{All: (receiver: any) => (Box.prototype.All as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), Get: (receiver: any) => (Box.prototype.Get as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), checkSelf: (receiver: any) => (Box.prototype.checkSelf as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }})}, [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })], true, false), $.methodSignature("Get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }], true, false), $.methodSignature("checkSelf", [], [], true, false)]]), "*main.Box", {All: (receiver: any) => (Box.prototype.All as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), Get: (receiver: any) => (Box.prototype.Get as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}), checkSelf: (receiver: any) => (Box.prototype.checkSelf as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }})}, /* @__PURE__ */ $.pointerType($.genericStructType("main.Box", $.genericTypeName("main.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }]), () => [/* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])), [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] })], false, false), $.methodSignature("Get", [], [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }], false, false), $.methodSignature("checkSelf", [], [], false, false)])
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

export async function assertSharedMethods(): globalThis.Promise<void> {
	for (let __rangeIndex = 0; __rangeIndex < 2; __rangeIndex++) {
		let g1: Getter | null = $.namedValueInterfaceValue<Getter | null>(new IntGetter(true), "main.IntGetter", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7())
		let g2: Getter | null = $.namedValueInterfaceValue<Getter | null>(new StrGetter(true), "main.StrGetter", __goscriptStatic5(), __goscriptStatic8(), __goscriptStatic9())
		let a1: any = (g1 as any)
		let a2: any = (g2 as any)
		let [, int1] = $.typeAssertTuple<any>(a1, __goscriptStatic3())
		let [, string1] = $.typeAssertTuple<any>(a1, __goscriptStatic10())
		let [, int2] = $.typeAssertTuple<any>(a2, __goscriptStatic3())
		let [, string2] = $.typeAssertTuple<any>(a2, __goscriptStatic10())
		await $.println("shared methods:", int1, string1, int2, string2)
	}
}

export async function assertRecursive(): globalThis.Promise<void> {
	let m: any = $.structInterfaceValue(new Machine(true), "main.Machine", "main.Machine")
	let [, stateA] = $.typeAssertTuple<any>(m, __goscriptStatic11())
	let [, stateB] = $.typeAssertTuple<any>(m, __goscriptStatic12())
	let [, stateFunc] = $.typeAssertTuple<any>(m, __goscriptStatic13())
	let [, visit] = $.typeAssertTuple<any>(m, __goscriptStatic14())
	let [, visitState] = $.typeAssertTuple<any>(m, __goscriptStatic15())
	await $.println("recursive:", stateA, stateB, stateFunc, visit, visitState)
	let [, log] = $.typeAssertTuple<any>(m, __goscriptStatic16())
	let [, logSlice] = $.typeAssertTuple<any>(m, __goscriptStatic17())
	let [, logger] = $.typeAssertTuple<any>(m, __goscriptStatic18())
	let [, loggerSlice] = $.typeAssertTuple<any>(m, __goscriptStatic19())
	await $.println("variadic:", log, logSlice, logger, loggerSlice)
	let [, source] = $.typeAssertTuple<any>(m, __goscriptStatic20())
	let [, sourceString] = $.typeAssertTuple<any>(m, __goscriptStatic21())
	let [, visits] = $.typeAssertTuple<any>(m, __goscriptStatic22())
	let [, self] = $.typeAssertTuple<any>(m, __goscriptStatic23())
	await $.println("interfaces:", source, sourceString, visits, self)
}

export async function assertSignatures(): globalThis.Promise<void> {
	let c: any = $.structInterfaceValue(new Counter(true), "main.Counter", "main.Counter")
	let [, _get] = $.typeAssertTuple<any>(c, __goscriptStatic3())
	let [, getString] = $.typeAssertTuple<any>(c, __goscriptStatic10())
	let [, getArg] = $.typeAssertTuple<any>(c, __goscriptStatic24())
	let [, pair] = $.typeAssertTuple<any>(c, __goscriptStatic25())
	let [, pairOne] = $.typeAssertTuple<any>(c, __goscriptStatic26())
	await $.println("results:", _get, getString, getArg, pair, pairOne)
	let [, bytes] = $.typeAssertTuple<any>(c, __goscriptStatic27())
	let [, bytesString] = $.typeAssertTuple<any>(c, __goscriptStatic28())
	let [, runeOK] = $.typeAssertTuple<any>(c, __goscriptStatic29())
	let [, runeInt] = $.typeAssertTuple<any>(c, __goscriptStatic30())
	await $.println("aliases:", bytes, bytesString, runeOK, runeInt)
	let [, fn] = $.typeAssertTuple<any>(c, __goscriptStatic31())
	let [, fnInt] = $.typeAssertTuple<any>(c, __goscriptStatic32())
	let [, table] = $.typeAssertTuple<any>(c, __goscriptStatic33())
	let [, tableValue] = $.typeAssertTuple<any>(c, __goscriptStatic34())
	let [, array] = $.typeAssertTuple<any>(c, __goscriptStatic35())
	let [, array3] = $.typeAssertTuple<any>(c, __goscriptStatic36())
	let [, named] = $.typeAssertTuple<any>(c, __goscriptStatic37())
	let [, namedString] = $.typeAssertTuple<any>(c, __goscriptStatic38())
	await $.println("composites:", fn, fnInt, table, tableValue, array, array3, named, namedString)

	// The type arguments of a generic interface and of a generic value count.
	await $.println("inline generic:", inlineGetter(__goscriptStatic39(), c), inlineGetter(__goscriptStatic40(), c), inlineGetter(__goscriptStatic39(), $.interfaceValue(new Counter(), "*main.Counter", /* @__PURE__ */ $.pointerType("main.Counter"))), inlineGetter(__goscriptStatic40(), $.interfaceValue(new Counter(), "*main.Counter", /* @__PURE__ */ $.pointerType("main.Counter"))))
	await $.println("named generic:", namedGetter(__goscriptStatic39(), c), namedGetter(__goscriptStatic40(), c))
	await $.println("local generic:", localGetter(__goscriptStatic39(), c), localGetter(__goscriptStatic40(), c))
	let box = $.genericInstance(new Box(false, new MyStringer(true)), __goscriptStatic41)
	await $.println("generic value:", inlineGetter(__goscriptStatic4(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic42(), __goscriptStatic43(), __goscriptStatic44())), inlineGetter(__goscriptStatic39(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic42(), __goscriptStatic43(), __goscriptStatic44())), namedGetter(__goscriptStatic4(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic42(), __goscriptStatic43(), __goscriptStatic44())), namedGetter(__goscriptStatic45(), $.namedValueInterfaceValue<any>(box, "*main.Box", __goscriptStatic42(), __goscriptStatic43(), __goscriptStatic44())))
	await $.println("promoted:", inlineGetter(__goscriptStatic4(), $.namedValueInterfaceValue<any>(new Wrapper(true, box), "main.Wrapper", __goscriptStatic46(), __goscriptStatic47(), __goscriptStatic44())), inlineGetter(__goscriptStatic39(), $.namedValueInterfaceValue<any>(new Wrapper(true, box), "main.Wrapper", __goscriptStatic46(), __goscriptStatic47(), __goscriptStatic44())))
	await (box !== null && (box as any).__isVarRef !== true && (box as any).__goValue === undefined ? ((box as any) as Box).checkSelf(__goscriptStatic4()) : Box.prototype.checkSelf.call(box, __goscriptStatic4()))
	let made = newBox(__goscriptStatic4(), new MyStringer(true))
	await $.println("made in generic code:", inlineGetter(__goscriptStatic4(), made), inlineGetter(__goscriptStatic45(), made))
	{
		const __goscriptTypeSwitchValue: any = c
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic50())) {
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
	await assertSharedMethods()
	await assertRecursive()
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
	return __goscriptStatic5$value ??= ({Get: (receiver: any) => $.pointerValue(receiver).Get()})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ("main.IntGetter")
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ("main.StrGetter")
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ([$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Start", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, name: "main.StateA", params: [], results: [{ kind: $.TypeKind.Function, params: [], results: [], partial: true }] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Start", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, name: "main.StateB", params: [], results: [{ kind: $.TypeKind.Function, params: [], results: [], partial: true }] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Start", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [], results: [({ kind: $.TypeKind.Function, name: "main.StateA", params: [], results: [{ kind: $.TypeKind.Function, params: [], results: [], partial: true }] } as $.FunctionTypeInfo)] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Visit", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, name: "main.Visit", params: [], results: [{ kind: $.TypeKind.Interface, methods: [{ name: "Next", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Function, params: [], results: [], partial: true } }] }] }] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Visit", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, name: "main.StateA", params: [], results: [{ kind: $.TypeKind.Function, params: [], results: [], partial: true }] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Log", args: [{ name: "_p0", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }], returns: [], variadic: true }] })
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Log", args: [{ name: "_p0", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }], returns: [] }] })
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Logger", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [], isVariadic: true } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Logger", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Source", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] } }] }] })
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Source", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] } }] }] })
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Visits", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, name: "main.Visit", params: [], results: [{ kind: $.TypeKind.Interface, methods: [{ name: "Next", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Function, params: [], results: [], partial: true } }] }] }] } as $.FunctionTypeInfo) }] }] } }] }] })
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Self", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: { kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] } }] }] } }] }] })
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [{ name: "_p0", type: /* @__PURE__ */ $.basicType("int") }], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Pair", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }, { name: "_r1", type: "error" }] }] })
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Pair", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Bytes", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }] }] })
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Bytes", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Rune", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int32") }] }] })
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Rune", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic31$value: any
function __goscriptStatic31(): any {
	return __goscriptStatic31$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Fn", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic32$value: any
function __goscriptStatic32(): any {
	return __goscriptStatic32$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Fn", args: [], returns: [{ name: "_r0", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo) }] }] })
}

var __goscriptStatic33$value: any
function __goscriptStatic33(): any {
	return __goscriptStatic33$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Table", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string", "main.Named"))) }] }] })
}

var __goscriptStatic34$value: any
function __goscriptStatic34(): any {
	return __goscriptStatic34$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Table", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string", "main.Named")) }] }] })
}

var __goscriptStatic35$value: any
function __goscriptStatic35(): any {
	return __goscriptStatic35$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Array", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2) }] }] })
}

var __goscriptStatic36$value: any
function __goscriptStatic36(): any {
	return __goscriptStatic36$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Array", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3) }] }] })
}

var __goscriptStatic37$value: any
function __goscriptStatic37(): any {
	return __goscriptStatic37$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Named", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string", "main.Named") }] }] })
}

var __goscriptStatic38$value: any
function __goscriptStatic38(): any {
	return __goscriptStatic38$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Named", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic39$value: any
function __goscriptStatic39(): any {
	return __goscriptStatic39$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic40$value: any
function __goscriptStatic40(): any {
	return __goscriptStatic40$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic41$value: any
function __goscriptStatic41(): any {
	return __goscriptStatic41$value ??= ([{All: (receiver: any) => (Box.prototype.All as any).call($.pointerValueOrNil(receiver), __goscriptStatic4()), Get: (receiver: any) => (Box.prototype.Get as any).call($.pointerValueOrNil(receiver), __goscriptStatic4()), checkSelf: (receiver: any) => (Box.prototype.checkSelf as any).call($.pointerValueOrNil(receiver), __goscriptStatic4())}, [$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType("main.MyStringer")], true, false), $.methodSignature("Get", [], ["main.MyStringer"], true, false), $.methodSignature("checkSelf", [], [], true, false)]])
}

var __goscriptStatic42$value: any
function __goscriptStatic42(): any {
	return __goscriptStatic42$value ??= ({All: (receiver: any) => (Box.prototype.All as any).call($.pointerValueOrNil(receiver), __goscriptStatic4()), Get: (receiver: any) => (Box.prototype.Get as any).call($.pointerValueOrNil(receiver), __goscriptStatic4()), checkSelf: (receiver: any) => (Box.prototype.checkSelf as any).call($.pointerValueOrNil(receiver), __goscriptStatic4())})
}

var __goscriptStatic43$value: any
function __goscriptStatic43(): any {
	return __goscriptStatic43$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.Box", "main.Box[main.MyStringer]", () => [/* @__PURE__ */ $.structField("v", "main.MyStringer", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/inline_interface_type_assertion" })])))
}

var __goscriptStatic44$value: any
function __goscriptStatic44(): any {
	return __goscriptStatic44$value ??= ([$.methodSignature("All", [], [/* @__PURE__ */ $.sliceType("main.MyStringer")]), $.methodSignature("Get", [], ["main.MyStringer"]), $.methodSignature("checkSelf")])
}

var __goscriptStatic45$value: any
function __goscriptStatic45(): any {
	return __goscriptStatic45$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.Stringer", zero: () => null, methods: {String: (receiver: any) => receiver.String()} }})
}

var __goscriptStatic46$value: any
function __goscriptStatic46(): any {
	return __goscriptStatic46$value ??= ({All: (receiver: any) => $.pointerValue(receiver).All(), Get: (receiver: any) => $.pointerValue(receiver).Get(), checkSelf: (receiver: any) => $.pointerValue(receiver).checkSelf()})
}

var __goscriptStatic47$value: any
function __goscriptStatic47(): any {
	return __goscriptStatic47$value ??= ("main.Wrapper")
}

var __goscriptStatic48$value: any
function __goscriptStatic48(): any {
	return __goscriptStatic48$value ??= ({ kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }] }] })
}

var __goscriptStatic49$value: any
function __goscriptStatic49(): any {
	return __goscriptStatic49$value ??= ({ kind: $.TypeKind.Interface, name: "main.Getter", methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic50$value: any
function __goscriptStatic50(): any {
	return __goscriptStatic50$value ??= ($.typeSwitchSite([__goscriptStatic48(), __goscriptStatic49()]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
