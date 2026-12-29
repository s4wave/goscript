// Generated file based on comma_ok_value_copy.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type opaque = {
	opacity(): number
}

$.registerInterfaceType(
	"main.opaque",
	null,
	() => [{ name: "opacity", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }]
);

export class color {
	public declare red: number

	public declare alpha: number

	constructor(__goscriptValue?: boolean, red$?: number, alpha$?: number) {
		this.red = red$ ?? 0
		this.alpha = alpha$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): color {
		return new color(true, this.red, this.alpha)
	}

	public __goscriptAssign(source: color): this {
		this.red = source.red
		this.alpha = source.alpha
		return this
	}

	public opacity(): number {
		const c = this;
		return c.alpha
	}

	static __typeInfo = $.registerStructType(
		"main.color",
		() => new color(),
		() => [{ name: "opacity", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }],
		color,
		() => [{ name: "red", key: "red", type: /* @__PURE__ */ $.basicType("int") }, { name: "alpha", key: "alpha", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class box {
	public declare c: color

	constructor(__goscriptValue?: boolean, c$?: color) {
		this.c = c$ ?? new color(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return new box(true, this.c.clone())
	}

	public __goscriptAssign(source: box): this {
		this.c.__goscriptAssign(source.c)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		[],
		box,
		() => [{ name: "c", key: "c", type: "main.color" }]
	)
}

export class genericBox {
	public declare v: any

	constructor(__goscriptValue?: boolean, v$?: any) {
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): genericBox {
		return $.copyGenericInstance(this, new genericBox(true, $.copyElement(this.v)))
	}

	public __goscriptAssign(source: genericBox): this {
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.genericBox",
		() => new genericBox(),
		[],
		genericBox,
		() => [{ name: "v", key: "v", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export let global: $.VarRef<color> = $.varRef(new color(true))

export function __goscript_set_global(__goscriptValue: color): void {
	$.assignStruct(global.value, __goscriptValue)
}

export function unbox(v: opaque | null): color {
	{
		let [c, ok] = $.typeAssertTuple<color>(v, "main.color")
		if (ok) {
			return (c).clone()
		}
	}
	return new color(true)
}

export function lookup(m: globalThis.Map<string, color> | null, key: string): [color, boolean] {
	let [c, ok] = $.mapGet<string, color, color>(m, key, new color(true))
	return [(c).clone(), ok]
}

export function convert(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	let [t, ] = $.typeAssertTuple<any>(v, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
	return $.copyElement(t)
}

export function convertAssign(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	let t: any = $.genericZero(__typeArgs, "T", null)
	let __goscriptTuple0: any = $.typeAssertTuple<any>(v, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
	t = $.copyElement(__goscriptTuple0[0])
	return $.copyElement(t)
}

export function convertNamed(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	let t: any = $.genericZero(__typeArgs, "T", null)
	let __goscriptTuple1: any = $.typeAssertTuple<any>(v, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
	t = $.copyElement(__goscriptTuple1[0])
	return t
}

export function convertMapAssign(__typeArgs: $.GenericTypeArgs | undefined, m: globalThis.Map<string, any> | null, key: string): any {
	let t: any = $.genericZero(__typeArgs, "T", null)
	let __goscriptTuple2: any = $.mapGet<string, any, any>(m, key, $.genericZero(__typeArgs, "T", null))
	t = $.copyElement(__goscriptTuple2[0])
	return $.copyElement(t)
}

export function useGlobal(): number {
	let c = global
	let c$: color = c == null ? $.pointerTarget<color>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<color>(c);
	;(c$ as color).red++
	return (c$ as color).red
}

export async function main(): globalThis.Promise<void> {
	await fromInterface()
	await fromMap()
	await forClauses()
	await unchanged()
}

export async function fromInterface(): globalThis.Promise<void> {
	// A new variable, in an if statement and on its own.
	let v: opaque | null = $.structInterfaceValue<opaque | null>(new color(true, 1, 10), "main.color", "main.color")
	{
		let __goscriptTuple3: any = $.typeAssertTuple<color>(v, "main.color")
		let c: color = (__goscriptTuple3[0]).clone()
		let ok: boolean = __goscriptTuple3[1]
		if (ok) {
			c.alpha = 99
			await $.println("changed:", c.alpha)
		}
	}
	await $.println("if:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let __goscriptTuple4: any = $.typeAssertTuple<color>(v, "main.color")
	let c: color = (__goscriptTuple4[0]).clone()
	let ok: boolean = __goscriptTuple4[1]
	c.alpha = 98
	await $.println("define:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), ok)
	const __goscriptTuple5 = $.typeAssertTuple<color>(v, "main.color")
	let d: color = (__goscriptTuple5[0]).clone()
	let ok2: boolean = __goscriptTuple5[1]
	d.alpha = 97
	await $.println("var:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), ok2)

	// A variable, a field and a package variable that exist already.
	let __goscriptTuple6: any = $.typeAssertTuple<color>(v, "main.color")
	c = c.__goscriptAssign(__goscriptTuple6[0])
	ok = __goscriptTuple6[1]
	c.alpha = 96
	await $.println("assign:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), ok)
	let b: box = new box(true)
	let __goscriptTuple7: any = $.typeAssertTuple<color>(v, "main.color")
	b.c.__goscriptAssign(__goscriptTuple7[0])
	ok = __goscriptTuple7[1]
	b.c.alpha = 95
	await $.println("field:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), ok)
	let __goscriptTuple8: any = $.typeAssertTuple<color>(v, "main.color")
	global.value.__goscriptAssign(__goscriptTuple8[0])
	ok = __goscriptTuple8[1]
	global.value.alpha = 94
	await $.println("global:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), useGlobal(), ok)

	// A variable that a pointer or a closure changes.
	let __goscriptTuple9: any = $.typeAssertTuple<color>(v, "main.color")
	let e: $.VarRef<color> = $.varRef((__goscriptTuple9[0]).clone())
	ok = __goscriptTuple9[1]
	let p = e
	$.pointerValue<color>(p).alpha = 93
	await $.println("pointer:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), ok)
	let __goscriptTuple10: any = $.typeAssertTuple<color>(v, "main.color")
	let f: color = (__goscriptTuple10[0]).clone()
	ok = __goscriptTuple10[1]
	void (() => {
		f.alpha = 92
	})()
	await $.println("closure:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), f.alpha, ok)
	await (async () => {
		let __goscriptTuple11: any = $.typeAssertTuple<color>(v, "main.color")
		let __goscriptShadow0: color = (__goscriptTuple11[0]).clone()
		__goscriptShadow0.alpha = 89
		let [__goscriptShadow1, ] = $.typeAssertTuple<color>(v, "main.color")
		await $.println("in closure:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), __goscriptShadow0.alpha, __goscriptShadow1.alpha)
	})()

	// The results of functions that return what they read.
	let g = unbox(v)
	g.alpha = 91
	await $.println("returned:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let h = ((convert(__goscriptStatic0(), (v as any))).clone() as color)
	h.alpha = 90
	await $.println("generic:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let ha = ((convertAssign(__goscriptStatic0(), (v as any))).clone() as color)
	ha.alpha = 88
	let hn = ((convertNamed(__goscriptStatic0(), (v as any))).clone() as color)
	hn.alpha = 87
	await $.println("generic assign:", (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let gv: any = $.structInterfaceValue(new genericBox(true, new color(true, 1, 10)), "main.genericBox", /* @__PURE__ */ $.genericStructType("main.genericBox", "main.genericBox[main.color]", () => [/* @__PURE__ */ $.structField("v", "main.color", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/comma_ok_value_copy" })]))
	let gb: genericBox = new genericBox(true, new color(true))
	let __goscriptTuple12: any = $.typeAssertTuple<genericBox>(gv, /* @__PURE__ */ $.genericStructType("main.genericBox", "main.genericBox[main.color]", () => [/* @__PURE__ */ $.structField("v", "main.color", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/comma_ok_value_copy" })]))
	gb = $.assignStruct(gb, (__goscriptTuple12[0]).clone())
	gb.v.alpha = 86
	await $.println("generic struct:", $.mustTypeAssert<genericBox>(gv, /* @__PURE__ */ $.genericStructType("main.genericBox", "main.genericBox[main.color]", () => [/* @__PURE__ */ $.structField("v", "main.color", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/comma_ok_value_copy" })])).v.alpha)

	// An array.
	let a: any = $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))
	{
		let __goscriptTuple13: any = $.typeAssertTuple<number[]>(a, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))
		let arr: number[] = $.cloneArrayValue(__goscriptTuple13[0])
		let __goscriptShadow2: boolean = __goscriptTuple13[1]
		if (__goscriptShadow2) {
			arr[0] = 99
			await $.println("changed:", arr[0])
		}
	}
	await $.println("array:", ($.mustTypeAssert<number[]>(a, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)))[0])
}

export async function fromMap(): globalThis.Promise<void> {
	// A new variable, in an if statement and on its own.
	let m = $.makeMap<string, color>([["a", new color(true, 1, 10)]])
	{
		let __goscriptTuple14: any = $.mapGet<string, color, color>(m, "a", new color(true))
		let c: color = (__goscriptTuple14[0]).clone()
		let ok: boolean = __goscriptTuple14[1]
		if (ok) {
			c.alpha = 99
			await $.println("changed:", c.alpha)
		}
	}
	await $.println("map if:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha)
	let __goscriptTuple15: any = $.mapGet<string, color, color>(m, "a", new color(true))
	let c: color = (__goscriptTuple15[0]).clone()
	let ok: boolean = __goscriptTuple15[1]
	c.alpha = 98
	await $.println("map define:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha, ok)
	const __goscriptTuple16 = $.mapGet<string, color, color>(m, "a", new color(true))
	let d: color = (__goscriptTuple16[0]).clone()
	let ok2: boolean = __goscriptTuple16[1]
	d.alpha = 97
	await $.println("map var:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha, ok2)

	// A variable, a field and a package variable that exist already.
	let __goscriptTuple17: any = $.mapGet<string, color, color>(m, "a", new color(true))
	c = c.__goscriptAssign(__goscriptTuple17[0])
	ok = __goscriptTuple17[1]
	c.alpha = 96
	await $.println("map assign:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha, ok)
	let b: box = new box(true)
	let __goscriptTuple18: any = $.mapGet<string, color, color>(m, "a", new color(true))
	b.c.__goscriptAssign(__goscriptTuple18[0])
	ok = __goscriptTuple18[1]
	b.c.alpha = 95
	await $.println("map field:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha, ok)
	let __goscriptTuple19: any = $.mapGet<string, color, color>(m, "a", new color(true))
	global.value.__goscriptAssign(__goscriptTuple19[0])
	ok = __goscriptTuple19[1]
	global.value.alpha = 94
	await $.println("map global:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha, ok)

	// The result of a function that returns what it reads.
	let __goscriptTuple20: any = lookup(m, "a")
	let g: color = __goscriptTuple20[0]
	ok = __goscriptTuple20[1]
	g.alpha = 93
	await $.println("map returned:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha, ok)
	let gm = ((convertMapAssign(__goscriptStatic0(), m, "a")).clone() as color)
	gm.alpha = 92
	await $.println("map generic assign:", $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha)

	// A missing key, and an array.
	let __goscriptTuple21: any = $.mapGet<string, color, color>(m, "b", new color(true))
	let x: color = (__goscriptTuple21[0]).clone()
	ok = __goscriptTuple21[1]
	x.alpha = 92
	await $.println("missing:", $.mapGet<string, color, color>(m, "b", new color(true))[0].alpha, $.len(m), ok)
	let arrays = $.makeMap<number, number[]>([[1, $.arrayValue([1, 2])]])
	{
		let __goscriptTuple22: any = $.mapGet<number, number[], number[]>(arrays, 1, $.arrayValue(new globalThis.Array<number>(2).fill(0)))
		let arr: number[] = $.cloneArrayValue(__goscriptTuple22[0])
		let __goscriptShadow3: boolean = __goscriptTuple22[1]
		if (__goscriptShadow3) {
			arr[0] = 99
			await $.println("changed:", arr[0])
		}
	}
	await $.println("map array:", ($.mapGet<number, number[], number[]>(arrays, 1, $.arrayValue(new globalThis.Array<number>(2).fill(0)))[0])[0])
}

export async function forClauses(): globalThis.Promise<void> {
	let m = $.makeMap<number, color>([[0, new color(true, 1, 10)], [1, new color(true, 2, 20)]])
	let i = 0
	for (let __goscriptTuple23 = $.mapGet<number, color, color>(m, i, new color(true)), c: color = (__goscriptTuple23[0]).clone(), ok: boolean = __goscriptTuple23[1]; ok; (() => { let __goscriptTuple24: any = $.mapGet<number, color, color>(m, i, new color(true))
	c = c.__goscriptAssign(__goscriptTuple24[0])
	ok = __goscriptTuple24[1] })()) {
		c.alpha++
		await $.println("clause:", c.alpha)
		i++
	}
	let c: color = new color(true)
	let ok = false
	i = 0
	for ((() => { let __goscriptTuple25: any = $.mapGet<number, color, color>(m, i, new color(true))
	c = c.__goscriptAssign(__goscriptTuple25[0])
	ok = __goscriptTuple25[1] })(); ok; (() => { let __goscriptTuple26: any = $.mapGet<number, color, color>(m, i, new color(true))
	c = c.__goscriptAssign(__goscriptTuple26[0])
	ok = __goscriptTuple26[1] })()) {
		c.alpha++
		i++
	}
	await $.println("clauses:", $.mapGet<number, color, color>(m, 0, new color(true))[0].alpha, $.mapGet<number, color, color>(m, 1, new color(true))[0].alpha, c.alpha)
}

export async function unchanged(): globalThis.Promise<void> {
	let m = $.makeMap<string, color>([["a", new color(true, 1, 10)]])
	let [c, ] = $.mapGet<string, color, color>(m, "a", new color(true))
	$.mapSet(m, "a", new color(true, 2, 20))
	await $.println("replaced:", c.alpha, $.mapGet<string, color, color>(m, "a", new color(true))[0].alpha)
	let v: opaque | null = $.structInterfaceValue<opaque | null>((c).clone(), "main.color", "main.color")
	let [d, ] = $.typeAssertTuple<color>(v, "main.color")
	v = $.structInterfaceValue<opaque | null>(new color(true, 3, 30), "main.color", "main.color")
	await $.println("replaced:", d.alpha, (__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<opaque, null>) : $.pointerValue<Exclude<opaque, null>>(v)).opacity(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// A copy of the unchanged variable is a value of its own.
	let e = (d).clone()
	e.alpha = 99
	let list = $.arrayToSlice<color>([(d).clone()])
	$.plainSliceIndex(list!, 0).alpha = 98
	await $.println("copied:", d.alpha, e.alpha, $.plainSliceIndex(list!, 0).alpha)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.color", zero: () => new color(true), methods: {opacity: (receiver: any) => $.pointerValue(receiver).opacity()} }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
