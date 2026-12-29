// Generated file based on pointer_call_compound_assign.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type celsius = number

export type source = {
	pointer(i: number): $.VarRef<number> | null | globalThis.Promise<$.VarRef<number> | null>
}

$.registerInterfaceType(
	"main.source",
	null,
	() => [{ name: "pointer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }] }]
);

export class point {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.X, this.Y)
	}

	public __goscriptAssign(source: point): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	public self(dx: number): point | $.VarRef<point> | null {
		const p: point | $.VarRef<point> | null = this;
		const p$: point = p == null ? $.pointerTarget<point>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<point>(p)
		calls++;
		;(p$ as point).X += dx
		return p
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		() => [{ name: "self", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("main.point") }], pointerReceiver: true }],
		point,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class node {
	public declare next: node | $.VarRef<node> | null

	public declare hits: $.VarRef<number> | null

	public declare pt: point

	constructor(__goscriptValue?: boolean, next$?: node | $.VarRef<node> | null, hits$?: $.VarRef<number> | null, pt$?: point) {
		this.next = next$ ?? (null! as node | $.VarRef<node> | null)
		this.hits = hits$ ?? (null! as $.VarRef<number> | null)
		this.pt = pt$ ?? new point(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): node {
		return new node(true, this.next, this.hits, this.pt.clone())
	}

	public __goscriptAssign(source: node): this {
		this.next = source.next
		this.hits = source.hits
		this.pt.__goscriptAssign(source.pt)
		return this
	}

	public counter(): $.VarRef<number> | null {
		const n: node | $.VarRef<node> | null = this;
		calls++
		return $.pointerValue<node>(n).hits
	}

	static __typeInfo = $.registerStructType(
		"main.node",
		() => new node(),
		() => [{ name: "counter", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }], pointerReceiver: true }],
		node,
		() => [{ name: "next", key: "next", type: /* @__PURE__ */ $.pointerType("main.node") }, { name: "hits", key: "hits", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }, { name: "pt", key: "pt", type: "main.point" }]
	)
}

export class store {
	public declare values: $.Slice<number>

	constructor(__goscriptValue?: boolean, values$?: $.Slice<number>) {
		this.values = values$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): store {
		return new store(true, this.values)
	}

	public __goscriptAssign(source: store): this {
		this.values = source.values
		return this
	}

	public pointer(i: number): $.VarRef<number> | null {
		const s: store | $.VarRef<store> | null = this;
		calls++
		return $.indexRef($.pointerValue<store>(s).values!, i)
	}

	static __typeInfo = $.registerStructType(
		"main.store",
		() => new store(),
		() => [{ name: "pointer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }], pointerReceiver: true }],
		store,
		() => [{ name: "values", key: "values", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export class waiter {
	public declare ch: $.Channel<$.VarRef<number> | null> | null

	constructor(__goscriptValue?: boolean, ch$?: $.Channel<$.VarRef<number> | null> | null) {
		this.ch = ch$ ?? (null! as $.Channel<$.VarRef<number> | null> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): waiter {
		return new waiter(true, this.ch)
	}

	public __goscriptAssign(source: waiter): this {
		this.ch = source.ch
		return this
	}

	public async pointer(i: number): globalThis.Promise<$.VarRef<number> | null> {
		const w: waiter | $.VarRef<waiter> | null = this;
		calls++
		return await $.chanRecv($.pointerValue<waiter>(w).ch)
	}

	static __typeInfo = $.registerStructType(
		"main.waiter",
		() => new waiter(),
		() => [{ name: "pointer", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }], pointerReceiver: true }],
		waiter,
		() => [{ name: "ch", key: "ch", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), "both") }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function ptr(p: $.VarRef<number> | null): $.VarRef<number> | null {
	calls++
	return p
}

export function ptrNone(): $.VarRef<number> | null {
	calls++
	return global
}

export function ptrTwo(p: $.VarRef<number> | null, q: $.VarRef<number> | null, first: boolean): $.VarRef<number> | null {
	calls++
	if (first) {
		return p
	}
	return q
}

export function same(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	calls++
	return p
}

export function addTo(__typeArgs: $.GenericTypeArgs | undefined, p: any, v: any): void {
	const __goscriptOperand0 = same({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, p)
	$.genericPointerRef(__goscriptOperand0).value = $.genericBinary(__typeArgs, "T", "+", $.genericPointerRef(__goscriptOperand0).value, v)
	const __goscriptOperand1 = same({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, p)
	$.genericPointerRef(__goscriptOperand1).value = $.genericBinary(__typeArgs, "T", "+", $.genericPointerRef(__goscriptOperand1).value, 1)
	const __goscriptOperand2 = same({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, p)
	$.genericPointerRef(__goscriptOperand2).value = $.genericBinary(__typeArgs, "T", "*", $.genericPointerRef(__goscriptOperand2).value, 2)
}

export async function value(n: number): globalThis.Promise<number> {
	await $.println("value", n, "after", calls, "calls")
	return n
}

export let global = $.varRef(10)

export function __goscript_set_global(__goscriptValue: number): void {
	global.value = __goscriptValue
}

export async function ints(): globalThis.Promise<void> {
	let v = $.varRef(1)
	const __goscriptOperand3 = ptr(v)
	__goscriptOperand3!.value += 5
	await $.println("+=", v.value)
	const __goscriptOperand4 = ptr(v)
	__goscriptOperand4!.value -= 2
	await $.println("-=", v.value)
	const __goscriptOperand5 = ptr(v)
	__goscriptOperand5!.value *= 21
	await $.println("*=", v.value)
	const __goscriptOperand6 = ptr(v)
	__goscriptOperand6!.value = globalThis.Math.trunc(__goscriptOperand6!.value / 4)
	await $.println("/=", v.value)
	const __goscriptOperand7 = ptr(v)
	__goscriptOperand7!.value %= 13
	await $.println("%=", v.value)
	const __goscriptOperand8 = ptr(v)
	__goscriptOperand8!.value = $.intShl(__goscriptOperand8!.value, 5)
	await $.println("<<=", v.value)
	const __goscriptOperand9 = ptr(v)
	__goscriptOperand9!.value = $.intShr(__goscriptOperand9!.value, 2)
	await $.println(">>=", v.value)
	const __goscriptOperand10 = ptr(v)
	__goscriptOperand10!.value = $.intOr(__goscriptOperand10!.value, 3)
	await $.println("|=", v.value)
	const __goscriptOperand11 = ptr(v)
	__goscriptOperand11!.value &= 0x5a
	await $.println("&=", v.value)
	const __goscriptOperand12 = ptr(v)
	__goscriptOperand12!.value = $.intXor(__goscriptOperand12!.value, 0xff)
	await $.println("^=", v.value)
	const __goscriptOperand13 = ptr(v)
	__goscriptOperand13!.value = $.intAndNot(__goscriptOperand13!.value, 0xf0)
	await $.println("&^=", v.value)
	ptr(v)!.value++
	await $.println("++", v.value)
	ptr(v)!.value--
	await $.println("--", v.value)
	ptr(v)!.value++
	const __goscriptOperand14 = (ptr(v))
	__goscriptOperand14!.value += 2
	await $.println("parens", v.value)
	ptr(v)!.value = 40
	await $.println("=", v.value)
	await $.println("calls", calls)
}

export async function kinds(): globalThis.Promise<void> {
	let u8 = $.varRef(250)
	const __goscriptOperand15 = same(__goscriptStatic0(), u8)
	__goscriptOperand15!.value = ((__goscriptOperand15!.value + 10) & 0xff)
	const __goscriptOperand16 = same(__goscriptStatic0(), u8)
	__goscriptOperand16!.value = ((__goscriptOperand16!.value - 1) & 0xff)
	const __goscriptOperand17 = same(__goscriptStatic0(), u8)
	__goscriptOperand17!.value = ((__goscriptOperand17!.value << 6) & 0xff)
	await $.println("uint8", u8.value)
	let i16 = $.varRef(32767)
	const __goscriptOperand18 = same(__goscriptStatic1(), i16)
	__goscriptOperand18!.value = ((__goscriptOperand18!.value + 1) << 16 >> 16)
	await $.println("int16", i16.value)
	let u32 = $.varRef(2147483648)
	const __goscriptOperand19 = same(__goscriptStatic2(), u32)
	__goscriptOperand19!.value = globalThis.Math.imul(__goscriptOperand19!.value, 3) >>> 0
	const __goscriptOperand20 = same(__goscriptStatic2(), u32)
	__goscriptOperand20!.value = (__goscriptOperand20!.value >>> 4) >>> 0
	await $.println("uint32", u32.value)
	let i64 = $.varRef(4611686018427387904n)
	const __goscriptOperand21 = same(__goscriptStatic3(), i64)
	__goscriptOperand21!.value = $.int64Add(__goscriptOperand21!.value, 2305843009213693952n)
	const __goscriptOperand22 = same(__goscriptStatic3(), i64)
	__goscriptOperand22!.value = $.int64Add(__goscriptOperand22!.value, 1n)
	const __goscriptOperand23 = same(__goscriptStatic3(), i64)
	__goscriptOperand23!.value = $.int64Or(__goscriptOperand23!.value, 8n)
	await $.println("int64", i64.value)
	let u64 = $.varRef(0n)
	const __goscriptOperand24 = same(__goscriptStatic4(), u64)
	__goscriptOperand24!.value = $.uint64Sub(__goscriptOperand24!.value, 1n)
	const __goscriptOperand25 = same(__goscriptStatic4(), u64)
	__goscriptOperand25!.value = $.uint64Xor(__goscriptOperand25!.value, 255n)
	await $.println("uint64", u64.value)
	let f = $.varRef(1.5)
	const __goscriptOperand26 = same(__goscriptStatic5(), f)
	__goscriptOperand26!.value += 1.25
	same(__goscriptStatic5(), f)!.value++
	await $.println("float64", $.int(f.value * 100))
	let f32 = $.varRef(1.5)
	const __goscriptOperand27 = same(__goscriptStatic6(), f32)
	__goscriptOperand27!.value = globalThis.Math.fround(__goscriptOperand27!.value * 3)
	await $.println("float32", $.int(globalThis.Math.fround(f32.value * 100)))
	let c = $.varRef($.complex(1, 2))
	const __goscriptOperand28 = same(__goscriptStatic7(), c)
	__goscriptOperand28!.value = $.complexMul(__goscriptOperand28!.value, c.value)
	const __goscriptOperand29 = same(__goscriptStatic7(), c)
	__goscriptOperand29!.value = $.complexAdd(__goscriptOperand29!.value, 1)
	await $.println("complex", $.int($.real(c.value)), $.int($.imag(c.value)))
	let s = $.varRef("go")
	const __goscriptOperand30 = same(__goscriptStatic8(), s)
	__goscriptOperand30!.value += "script"
	await $.println("string", s.value)
	let t: $.VarRef<celsius> = $.varRef(20)
	const __goscriptOperand31 = same(__goscriptStatic9(), t)
	__goscriptOperand31!.value -= 25
	await $.println("named", t.value)
	let array = $.varRef($.arrayValue([1, 2, 3]))
	$.assignFieldValue($.pointerValue<number[]>(same(__goscriptStatic10(), array)), $.arrayValue([4, 5, 6]), __goscriptStatic11())
	const __goscriptOperand32 = same(__goscriptStatic10(), array);
	;($.pointerValue<number[]>(__goscriptOperand32))[1] += 10
	await $.println("array", array.value[0], array.value[1], array.value[2])
	let pt = $.varRef(new point(true, 1, 2))
	$.pointerValue<point>(same(__goscriptStatic12(), pt)).__goscriptAssign(new point(true, 3, 4))
	const __goscriptOperand33 = same(__goscriptStatic12(), pt);
	;($.pointerValue<point>(__goscriptOperand33)).Y *= 5
	await $.println("struct", pt.value.X, pt.value.Y)
	let values: $.VarRef<$.Slice<number>> = $.varRef($.arrayToSlice<number>([1]))
	same(__goscriptStatic13(), values)!.value = $.appendOne($.pointerValue<$.Slice<number>>(same(__goscriptStatic13(), values)), 7)
	$.indexRef(($.pointerValue<$.Slice<number>>(same(__goscriptStatic13(), values)))!, 1).value++
	await $.println("slice", $.sliceLen(values.value), $.plainSliceIndex(values.value!, 1))
	let m: $.VarRef<globalThis.Map<string, number> | null> = $.varRef($.makeMap<string, number>([["a", 1]]))
	const __goscriptMap0 = ($.pointerValue<globalThis.Map<string, number> | null>(same(__goscriptStatic14(), m)))
	const __goscriptMapKey0 = "a"
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.mapGet<string, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0] + 4)
	await $.println("map", $.mapGet<string, number, number>(m.value, "a", 0)[0])
	await $.println("calls", calls)
}

export async function sources(): globalThis.Promise<void> {
	let a = $.varRef(1)
	let b = $.varRef(2)
	const __goscriptOperand34 = ptrNone()
	__goscriptOperand34!.value += 5
	const __goscriptOperand35 = ptrTwo(a, b, false)
	__goscriptOperand35!.value *= 8
	await $.println("arguments", global.value, a.value, b.value)
	let n = new node(false, undefined, a, new point(true, 1, 1))
	let n$: node = n == null ? $.pointerTarget<node>(n) : (n as any).__isVarRef === true ? (n as any).value : (n as any).__goValue === undefined ? (n as any) : $.pointerTarget<node>(n);
	;(n$ as node).next = n
	const __goscriptOperand36 = (n !== null && (n as any).__isVarRef !== true && (n as any).__goValue === undefined ? ((n as any) as node).counter() : node.prototype.counter.call(n))
	__goscriptOperand36!.value += 6
	node.prototype.counter.call($.pointerValue<node>((n$ as node).next).next)!.value++
	await $.println("method", a.value)
	const __goscriptOperand37 = ptr($.fieldRef($.fieldPart($.pointedPart<node>(n), "pt"), "Y"))
	__goscriptOperand37!.value += 3
	const __goscriptOperand38 = ptr($.fieldRef($.pointedPart<point>(point.prototype.self.call($.fieldRef($.pointedPart<node>(n), "pt"), 1)), "X"))
	__goscriptOperand38!.value -= 9
	await $.println("field", (n$ as node).pt.X, (n$ as node).pt.Y)
	let st = new store(false, $.arrayToSlice<number>([1, 2, 3]))
	let st$: store = st == null ? $.pointerTarget<store>(st) : (st as any).__isVarRef === true ? (st as any).value : (st as any).__goValue === undefined ? (st as any) : $.pointerTarget<store>(st)
	let src: source | null = $.interfaceValue<source | null>(st, "*main.store", /* @__PURE__ */ $.pointerType("main.store"))
	const __goscriptOperand39 = ((__goscriptAwait = (src !== null && (src as any).__isVarRef !== true && ((src as any).__goValue === undefined || (src as any).__goType?.charCodeAt(0) !== 42) ? (src as Exclude<source, null>) : $.pointerValue<Exclude<source, null>>(src)).pointer(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.VarRef<number> | null)
	__goscriptOperand39!.value += 40;
	;((__goscriptAwait = (src !== null && (src as any).__isVarRef !== true && ((src as any).__goValue === undefined || (src as any).__goType?.charCodeAt(0) !== 42) ? (src as Exclude<source, null>) : $.pointerValue<Exclude<source, null>>(src)).pointer(2), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.VarRef<number> | null)!.value--
	await $.println("interface", $.plainSliceIndex((st$ as store).values!, 0), $.plainSliceIndex((st$ as store).values!, 1), $.plainSliceIndex((st$ as store).values!, 2))
	let fn = $.functionValue((i: number): $.VarRef<number> | null => {
		calls++
		return $.indexRef((st$ as store).values!, i)
	}, __goscriptStatic15())
	const __goscriptOperand40 = fn(0)
	__goscriptOperand40!.value += 100
	const __goscriptOperand41 = ((p: $.VarRef<number> | null): $.VarRef<number> | null => {
		calls++
		return p
	})(b)
	__goscriptOperand41!.value -= 1
	await $.println("function value", $.plainSliceIndex((st$ as store).values!, 0), b.value)
	let pointers = $.arrayToSlice<$.VarRef<number> | null>([a, b])
	const __goscriptOperand42 = $.plainSliceIndex(pointers!, $.pointerValue<number>(ptr(b)) - 15)
	__goscriptOperand42!.value += 1000
	await $.println("element", a.value, b.value)
	let pp = $.indexRef(pointers!, 1)
	const __goscriptOperand43 = $.pointerValue<$.VarRef<number> | null>(same(__goscriptStatic16(), pp))
	__goscriptOperand43!.value += 7
	await $.println("pointer to pointer", b.value)
	let ch = $.makeChannel<$.VarRef<number> | null>(3, null! as $.VarRef<number> | null, "both")
	await $.chanSend(ch, a)
	await $.chanSend(ch, b)
	await $.chanSend(ch, b)
	const __goscriptOperand44 = await $.chanRecv(ch)
	__goscriptOperand44!.value += 1
	src = $.interfaceValue<source | null>(new waiter(false, ch), "*main.waiter", /* @__PURE__ */ $.pointerType("main.waiter"))
	const __goscriptOperand45 = ((__goscriptAwait = (src !== null && (src as any).__isVarRef !== true && ((src as any).__goValue === undefined || (src as any).__goType?.charCodeAt(0) !== 42) ? (src as Exclude<source, null>) : $.pointerValue<Exclude<source, null>>(src)).pointer(0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.VarRef<number> | null)
	__goscriptOperand45!.value += 2;
	;((__goscriptAwait = (src !== null && (src as any).__isVarRef !== true && ((src as any).__goValue === undefined || (src as any).__goType?.charCodeAt(0) !== 42) ? (src as Exclude<source, null>) : $.pointerValue<Exclude<source, null>>(src)).pointer(0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.VarRef<number> | null)!.value++
	await $.println("blocking", a.value, b.value, $.len(ch))
	const __goscriptOperand46 = ptr(ptr(ptr(a)))
	__goscriptOperand46!.value -= 1
	await $.println("nested", a.value)
	const __goscriptOperand47 = ptr(a)
	__goscriptOperand47!.value += $.pointerValue<number>(ptr(b)) * await value(2)
	await $.println("order", a.value)
	for (let i = $.varRef(0); i.value < 3; (() => { const __goscriptOperand48 = ptr(i)
	__goscriptOperand48!.value += 1 })()) {
		ptr(a)!.value = i.value
	}
	await $.println("for post", a.value)
	await $.println("calls", calls)
}

export function half(): $.VarRef<number> | null {
	calls++
	return fraction
}

export let fraction = $.varRef(0.5)

export function __goscript_set_fraction(__goscriptValue: number): void {
	fraction.value = __goscriptValue
}

export async function conversions(): globalThis.Promise<void> {
	let v = $.varRef(1)
	const __goscriptOperand49 = ptr(v)
	__goscriptOperand49!.value += 4
	ptr(v)!.value++
	await $.println("converted", v.value)
	const __goscriptOperand50 = half()
	$.unsafePointerRef<number>((__goscriptOperand50 as any), "float32").value = globalThis.Math.fround($.unsafePointerRef<number>((__goscriptOperand50 as any), "float32").value * 3)
	const __goscriptOperand51 = half()
	$.unsafePointerRef<number>((__goscriptOperand51 as any), "float32").value = globalThis.Math.fround($.unsafePointerRef<number>((__goscriptOperand51 as any), "float32").value - 1)
	await $.println("unsafe float", $.int(globalThis.Math.fround(fraction.value * 100)))
	await $.println("calls", calls)
}

export async function main(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		await ints()
		calls = 0
		await conversions()
		calls = 0
		await kinds()
		calls = 0
		await sources()
		calls = 0
		let i = $.varRef(1)
		let w = $.varRef(1n)
		let u = $.varRef(127)
		addTo(__goscriptStatic17(), i, 2)
		addTo(__goscriptStatic3(), w, 3n)
		addTo(__goscriptStatic0(), u, 4)
		await $.println("generic", i.value, w.value, u.value, calls)

		// A nil pointer panics after the call.
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("recovered", $.recover(__goscriptPanic) != null, calls)
		})() })
		const __goscriptOperand52 = ptr(null)
		__goscriptOperand52!.value += 1
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int16"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int", "main.celsius"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3), zero: () => $.arrayValue(new globalThis.Array<number>(3).fill(0)) }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.point", zero: () => new point(true) }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))] } as $.FunctionTypeInfo))
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
