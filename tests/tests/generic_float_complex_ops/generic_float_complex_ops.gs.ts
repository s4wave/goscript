// Generated file based on generic_float_complex_ops.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"

export type Cx = any

$.registerInterfaceType(
	"main.Cx",
	null,
	[]
);

export type Num = any

$.registerInterfaceType(
	"main.Num",
	null,
	[]
);

export type Flt = any

$.registerInterfaceType(
	"main.Flt",
	null,
	[]
);

export type C = $.Complex

export type C6 = $.Complex

export type Int = any

$.registerInterfaceType(
	"main.Int",
	null,
	[]
);

export class Pt {
	public declare A: any

	public declare B: any

	constructor(__goscriptValue?: boolean, A$?: any, B$?: any) {
		this.A = A$ ?? (null! as any)
		this.B = B$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Pt {
		return $.copyGenericInstance(this, new Pt(true, this.A, this.B))
	}

	public __goscriptAssign(source: Pt): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.B = $.assignFieldValue(this.B, source.B)
		return this
	}

	public Dot(__typeArgs: $.GenericTypeArgs | undefined, q: Pt): any {
		const p = this;
		return $.genericBinary(__typeArgs, "T", "+", $.genericBinary(__typeArgs, "T", "*", p.A, q.A), $.genericBinary(__typeArgs, "T", "*", p.B, q.B))
	}

	public Mul(__typeArgs: $.GenericTypeArgs | undefined, x: any): void {
		const p: Pt | $.VarRef<Pt> | null = this;
		const p$: Pt = p == null ? $.pointerTarget<Pt>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Pt>(p);
		;(p$ as Pt).A = $.genericBinary(__typeArgs, "T", "*", (p$ as Pt).A, x);
		;(p$ as Pt).B = $.genericBinary(__typeArgs, "T", "*", (p$ as Pt).B, x)
	}

	public Sum(__typeArgs: $.GenericTypeArgs | undefined): any {
		const p = this;
		return $.genericBinary(__typeArgs, "T", "+", p.A, p.B)
	}

	static __typeInfo = $.registerStructType(
		"main.Pt",
		() => new Pt(),
		() => [{ name: "Dot", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }, { name: "Mul", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Sum", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }],
		Pt,
		() => [{ name: "A", key: "A", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "B", key: "B", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export function arith<T>(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): $.Slice<T> {
	let r: $.Slice<T> = $.arrayToSlice<T>([$.genericBinary(__typeArgs, "T", "+", a, b), $.genericBinary(__typeArgs, "T", "-", a, b), $.genericBinary(__typeArgs, "T", "*", a, b), $.genericBinary(__typeArgs, "T", "/", a, b), $.genericUnary(__typeArgs, "T", "-", a), $.genericUnary(__typeArgs, "T", "+", a)])
	let c: any = a
	c = $.genericBinary(__typeArgs, "T", "+", c, b)
	c = $.genericBinary(__typeArgs, "T", "*", c, b)
	c = $.genericBinary(__typeArgs, "T", "-", c, a)
	c = $.genericBinary(__typeArgs, "T", "/", c, b)
	c = $.genericBinary(__typeArgs, "T", "+", c, 1)
	c = $.genericBinary(__typeArgs, "T", "-", c, 1)
	r = $.append(r, c, $.appendZero(() => ($.genericZero(__typeArgs, "T", null) as T)))
	$.sliceElems(r!)[$.sliceSlot(r!, 0)] = $.genericBinary(__typeArgs, "T", "+", $.sliceElems(r!)[$.sliceSlot(r!, 0)], 1)
	$.sliceElems(r!)[$.sliceSlot(r!, 1)] = $.genericBinary(__typeArgs, "T", "*", $.sliceElems(r!)[$.sliceSlot(r!, 1)], $.complex(0, 2))
	return r
}

export function num<T>(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): $.Slice<T> {
	let c: any = a
	c = $.genericBinary(__typeArgs, "T", "+", c, b)
	c = $.genericBinary(__typeArgs, "T", "*", c, b)
	c = $.genericBinary(__typeArgs, "T", "-", c, a)
	c = $.genericBinary(__typeArgs, "T", "+", c, 1)
	return $.arrayToSlice<T>([$.genericBinary(__typeArgs, "T", "+", a, b), $.genericBinary(__typeArgs, "T", "-", a, b), $.genericBinary(__typeArgs, "T", "*", a, b), $.genericBinary(__typeArgs, "T", "/", a, b), $.genericUnary(__typeArgs, "T", "-", a), c, $.genericBinary(__typeArgs, "T", "+", a, 1), $.genericBinary(__typeArgs, "T", "*", 2, b)])
}

export function fl<T>(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): $.Slice<T> {
	let c: any = a
	c = $.genericFloat(__typeArgs, "T", (c as any) + (b as any))
	c = $.genericFloat(__typeArgs, "T", (c as any) * (b as any))
	c = $.genericFloat(__typeArgs, "T", (c as any) / (3 as any))
	c = $.genericFloat(__typeArgs, "T", (c as any) - (a as any))
	c = $.genericFloat(__typeArgs, "T", (c as any) + (1 as any))
	return $.arrayToSlice<T>([$.genericFloat(__typeArgs, "T", (a as any) + (b as any)), $.genericFloat(__typeArgs, "T", (a as any) - (b as any)), $.genericFloat(__typeArgs, "T", (a as any) * (b as any)), $.genericFloat(__typeArgs, "T", (a as any) / (b as any)), -a, c, $.genericFloat(__typeArgs, "T", (a as any) + (1 as any)), $.genericFloat(__typeArgs, "T", (2 as any) * (b as any)), $.genericFloat(__typeArgs, "T", (a as any) * ($.genericConvert<T>(__typeArgs, "T", 0.1) as any))])
}

export function eq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): [boolean, boolean, boolean] {
	return [$.genericEqual(__typeArgs, "T", a, b), !$.genericEqual(__typeArgs, "T", a, b), $.genericEqual(__typeArgs, "T", a, 1)]
}

export function zero(__typeArgs: $.GenericTypeArgs | undefined): any {
	let z: any = $.genericZero(__typeArgs, "T", null)
	return z
}

export function conv(__typeArgs: $.GenericTypeArgs | undefined, x: $.Complex): any {
	return $.genericConvert<any>(__typeArgs, "T", x)
}

export function back(__typeArgs: $.GenericTypeArgs | undefined, x: any): $.Complex {
	return $.genericConvertFrom(__typeArgs, "T", "complex128", x)
}

export function lit(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericConvert<any>(__typeArgs, "T", $.complex(1, 2))
}

export function sum(__typeArgs: $.GenericTypeArgs | undefined, s: any): any {
	let t: any = $.genericZero(__typeArgs, "E", null)
	for (let __goscriptRangeTarget0 = s, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		t = $.genericBinary(__typeArgs, "E", "+", t, ((__goscriptRangeWindow0.backing as any[])[__goscriptRangeWindow0.offset + i] as any))
	}
	return t
}

export function mp(__typeArgs: $.GenericTypeArgs | undefined, m: globalThis.Map<any, any> | null, k: any, v: any): any {
	const __goscriptMap0 = m
	const __goscriptMapKey0 = k
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.genericBinary(__typeArgs, "V", "+", $.mapGet<any, any, any>(__goscriptMap0, __goscriptMapKey0, $.genericZero(__typeArgs, "V", null))[0], v))
	const __goscriptMap1 = m
	const __goscriptMapKey1 = k
	$.mapSet(__goscriptMap1, __goscriptMapKey1, $.genericBinary(__typeArgs, "V", "*", $.mapGet<any, any, any>(__goscriptMap1, __goscriptMapKey1, $.genericZero(__typeArgs, "V", null))[0], v))
	return $.mapGet<any, any, any>(m, k, $.genericZero(__typeArgs, "V", null))[0]
}

export function testGen(): void {
	fmt.Println($.interfaceValue(arith(__goscriptStatic0(), $.complex(1, 2), $.complex(3, -1)), "[]complex128", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex128"))), $.interfaceValue(arith(__goscriptStatic1(), $.complex64($.complex(0.10000000149011612, 2)), $.complex64($.complex(3, -1))), "[]complex64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex64"))), $.interfaceValue(arith(__goscriptStatic2(), $.complex(0, 1), $.complex(2, 0)), "[]main.C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex128", "main.C"))), $.interfaceValue(arith(__goscriptStatic3(), $.complex64($.complex(0.10000000149011612, 0)), $.complex64($.complex(2, 0))), "[]main.C6", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex64", "main.C6"))))
	fmt.Println($.interfaceValue(num(__goscriptStatic0(), $.complex(1, 2), $.complex(3, -1)), "[]complex128", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex128"))), $.interfaceValue(num(__goscriptStatic1(), $.complex64($.complex(0.10000000149011612, 2)), $.complex64($.complex(3, -1))), "[]complex64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex64"))), $.interfaceValue(num(__goscriptStatic2(), $.complex(0, 1), $.complex(2, 0)), "[]main.C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex128", "main.C"))), $.interfaceValue(num(__goscriptStatic3(), $.complex64($.complex(0.10000000149011612, 0)), $.complex64($.complex(2, 0))), "[]main.C6", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex64", "main.C6"))), $.interfaceValue(num(__goscriptStatic4(), 7, 2), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(num(__goscriptStatic5(), 1.5, 0.1), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(num(__goscriptStatic6(), 1.5, 0.10000000149011612), "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))))
	fmt.Println($.interfaceValue(fl(__goscriptStatic5(), 1.1, 0.3), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(fl(__goscriptStatic6(), 1.100000023841858, 0.30000001192092896), "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))))
	fmt.Println(...(() => { const __goscriptTupleArg0 = eq(__goscriptStatic0(), $.complex(0, 1), $.complex(0, 1)); return [__goscriptTupleArg0[0], __goscriptTupleArg0[1], __goscriptTupleArg0[2]] as [any, any, any] })())
	let [a, b, c] = eq(__goscriptStatic1(), $.complex64($.complex(1, 0)), $.complex64($.complex(1, 0)))
	fmt.Println(a, b, c, $.basicInterfaceValue(zero(__goscriptStatic1()), "complex64"), $.namedValueInterfaceValue<any>(zero(__goscriptStatic2()), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")))
	fmt.Println($.basicInterfaceValue(conv(__goscriptStatic1(), $.complex(0.1, 1)), "complex64"), $.namedValueInterfaceValue<any>(conv(__goscriptStatic3(), $.complex(0.1, 0)), "main.C6", {}, /* @__PURE__ */ $.basicType("complex64", "main.C6")), $.basicInterfaceValue(conv(__goscriptStatic0(), $.complex(0.1, 0)), "complex128"), $.basicInterfaceValue(back(__goscriptStatic3(), $.complex64($.complex(0.10000000149011612, 0))), "complex128"), $.basicInterfaceValue(lit(__goscriptStatic1()), "complex64"), $.namedValueInterfaceValue<any>(lit(__goscriptStatic2()), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")))
	let p = $.varRef($.genericInstance(new Pt(true, $.complex64($.complex(0.10000000149011612, 0)), $.complex64($.complex(0, 2))), __goscriptStatic7))
	p.value.Mul(__goscriptStatic1(), $.complex64($.complex(0.10000000149011612, 1)))
	fmt.Println($.namedValueInterfaceValue<any>((p.value).clone(), "main.Pt", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10()), $.basicInterfaceValue(p.value.Sum(__goscriptStatic1()), "complex64"), $.basicInterfaceValue(p.value.Dot(__goscriptStatic1(), $.genericInstance(new Pt(true, $.complex64($.complex(0, 1)), $.complex64($.complex(2, 0))), __goscriptStatic7)), "complex64"))
	let q = $.varRef($.genericInstance(new Pt(true, $.complex(1, 0), $.complex(0, 2)), __goscriptStatic11))
	q.value.Mul(__goscriptStatic2(), $.complex(2, 0))
	fmt.Println($.namedValueInterfaceValue<any>((q.value).clone(), "main.Pt", __goscriptStatic12(), __goscriptStatic13(), __goscriptStatic14()), $.namedValueInterfaceValue<any>(q.value.Sum(__goscriptStatic2()), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")), $.namedValueInterfaceValue<any>(q.value.Dot(__goscriptStatic2(), q.value), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")), $.structEqual(q.value, $.genericInstance(new Pt(true, $.complex(2, 0), $.complex(0, 4)), __goscriptStatic11)))
	fmt.Println($.basicInterfaceValue(sum(__goscriptStatic15(), $.arrayToSlice<$.Complex>([$.complex(1, 0), $.complex(0, 2)])), "complex128"), $.basicInterfaceValue(sum(__goscriptStatic16(), $.arrayToSlice<$.Complex>([$.complex64($.complex(0.10000000149011612, 0)), $.complex64($.complex(0, 0.20000000298023224))])), "complex64"), $.basicInterfaceValue(sum(__goscriptStatic17(), $.arrayToSlice<number>([1, 2])), "int"), $.basicInterfaceValue(sum(__goscriptStatic18(), ($.typedSliceOf(Float32Array, [0.10000000149011612, 0.20000000298023224]) as $.Slice<number>)), "float32"), $.namedValueInterfaceValue<any>(sum(__goscriptStatic19(), null), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")))
	fmt.Println($.basicInterfaceValue(mp(__goscriptStatic20(), $.makeMap<string, $.Complex>([]), "a", $.complex(0, 2)), "complex128"), $.basicInterfaceValue(mp(__goscriptStatic21(), $.makeMap<$.Complex, $.Complex>([[$.complex64($.complex(1, 0)), $.complex64($.complex(2, 0))]]), $.complex64($.complex(1, 0)), $.complex64($.complex(0.10000000149011612, 0))), "complex64"), $.basicInterfaceValue(mp(__goscriptStatic22(), $.makeMap<number, number>([]), 1, 3), "int"))
	fmt.Printf("%T %T %v\n", $.namedValueInterfaceValue<any>(conv(__goscriptStatic3(), $.complex(1, 0)), "main.C6", {}, /* @__PURE__ */ $.basicType("complex64", "main.C6")), $.namedValueInterfaceValue<any>(lit(__goscriptStatic2()), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")), $.comparableEqual($.namedValueInterfaceValue<any>(lit(__goscriptStatic2()), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")), $.namedValueInterfaceValue<any>($.complex(1, 2), "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C"))))
}

export function one(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericConvert<any>(__typeArgs, "T", 1)
}

export function two2<T>(__typeArgs: $.GenericTypeArgs | undefined): $.Slice<T> {
	return $.arrayToSlice<T>([$.genericConvert<T>(__typeArgs, "T", 1), $.genericConvert<T>(__typeArgs, "T", 2)])
}

export function cv(__typeArgs: $.GenericTypeArgs | undefined, x: number): any {
	return $.genericConvert<any>(__typeArgs, "T", x)
}

export function half(__typeArgs: $.GenericTypeArgs | undefined): any {
	return $.genericConvert<any>(__typeArgs, "T", 0.1)
}

export function mapk(__typeArgs: $.GenericTypeArgs | undefined): globalThis.Map<any, any> | null {
	return $.makeMap<any, any>([[$.genericConvert<any>(__typeArgs, "T", 1), $.genericConvert<any>(__typeArgs, "T", 2)]], __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })
}

export function vr(__typeArgs: $.GenericTypeArgs | undefined): [any, any] {
	let x: $.VarRef<any> = $.varRef($.genericConvert<any>(__typeArgs, "T", 3))
	let a: any = $.typeParamInterfaceValue<any>($.genericConvert<any>(__typeArgs, "T", 4), __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
	x.value = $.genericConvert<any>(__typeArgs, "T", 5)
	let p = x
	$.genericPointerRef(p).value = $.genericConvert<any>(__typeArgs, "T", 6)
	return [x.value, a]
}

export function cmp1(__typeArgs: $.GenericTypeArgs | undefined, a: any): [boolean, boolean, boolean] {
	return [$.comparableEqual(a, $.genericConvert<any>(__typeArgs, "T", 0.1)), (a as any) < ($.genericConvert<any>(__typeArgs, "T", 0.1) as any), (a as any) >= ($.genericConvert<any>(__typeArgs, "T", 0.1) as any)]
}

export function sw(__typeArgs: $.GenericTypeArgs | undefined, a: any): string {
	{
		let __goscriptSwitch0 = a
		switch ((true as boolean)) {
			case $.genericEqual(__typeArgs, "T", __goscriptSwitch0, 1):
			{
				return "one"
				break
			}
			case $.genericEqual(__typeArgs, "T", __goscriptSwitch0, 2):
			{
				return "two"
				break
			}
		}
	}
	return "other"
}

export function args<T>(__typeArgs: $.GenericTypeArgs | undefined, xs: $.Slice<T>): number {
	return $.sliceLen(xs)
}

export function testConst(): void {
	fmt.Println($.basicInterfaceValue(one(__goscriptStatic23()), "int64"), one(__goscriptStatic24()) == 1n, $.comparableEqual($.basicInterfaceValue(one(__goscriptStatic23()), "int64"), $.basicInterfaceValue(1n, "int64")), $.interfaceValue(two2(__goscriptStatic23()), "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64"))), $.comparableEqual($.basicInterfaceValue($.plainSliceIndex((two2(__goscriptStatic24()) as $.Slice<bigint>)!, 0), "uint64"), $.basicInterfaceValue(1n, "uint64")))
	fmt.Println($.basicInterfaceValue($.wideUintAdd(cv(__goscriptStatic25(), 3), 4), "uintptr"), $.basicInterfaceValue(cv(__goscriptStatic23(), -1), "int64"), $.basicInterfaceValue(cv(__goscriptStatic24(), -1), "uint64"), $.basicInterfaceValue(cv(__goscriptStatic25(), -1), "uintptr"), $.comparableEqual($.basicInterfaceValue(cv(__goscriptStatic25(), 3), "uintptr"), $.basicInterfaceValue(3, "uintptr")))
	fmt.Println(half(__goscriptStatic6()) == 0.10000000149011612, half(__goscriptStatic5()) == 0.1, $.basicInterfaceValue(half(__goscriptStatic6()), "float64"), $.comparableEqual($.basicInterfaceValue(half(__goscriptStatic6()), "float32"), $.basicInterfaceValue(0.10000000149011612, "float32")))
	fmt.Println($.interfaceValue(mapk(__goscriptStatic23()), "map[int64]int64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int64"), /* @__PURE__ */ $.basicType("int64"))), $.basicInterfaceValue($.mapGet<bigint, bigint, bigint>((mapk(__goscriptStatic23()) as globalThis.Map<bigint, bigint> | null), 1n, 0n)[0], "int64"), $.basicInterfaceValue($.mapGet<bigint, bigint, bigint>((mapk(__goscriptStatic24()) as globalThis.Map<bigint, bigint> | null), 1n, 0n)[0], "uint64"))
	fmt.Println(...(() => { const __goscriptTupleArg1 = vr(__goscriptStatic4()); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int"), __goscriptTupleArg1[1]] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg2 = vr(__goscriptStatic1()); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "complex64"), __goscriptTupleArg2[1]] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg3 = vr(__goscriptStatic2()); return [$.namedValueInterfaceValue<any>(__goscriptTupleArg3[0], "main.C", {}, /* @__PURE__ */ $.basicType("complex128", "main.C")), __goscriptTupleArg3[1]] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg4 = cmp1(__goscriptStatic6(), 0.10000000149011612); return [__goscriptTupleArg4[0], __goscriptTupleArg4[1], __goscriptTupleArg4[2]] as [any, any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg5 = cmp1(__goscriptStatic5(), 0.1); return [__goscriptTupleArg5[0], __goscriptTupleArg5[1], __goscriptTupleArg5[2]] as [any, any, any] })())
	fmt.Println(sw(__goscriptStatic4(), 1), sw(__goscriptStatic5(), 2.0), sw(__goscriptStatic0(), $.complex(0, 1)), sw(__goscriptStatic1(), $.complex64($.complex(1, 0))), sw(__goscriptStatic2(), $.complex(2, 0)))
	fmt.Println($.basicInterfaceValue(args(__goscriptStatic1(), $.arrayToSlice<$.Complex>([$.complex64($.complex(1, 0)), $.complex64($.complex(2, 0))])), "int"), $.basicInterfaceValue(args(__goscriptStatic4(), $.arrayToSlice<number>([1, 2, 3])), "int"))
	fmt.Println($.basicInterfaceValue($.max(half(__goscriptStatic6()), 0.10000000149011612), "float32"), $.basicInterfaceValue($.min(half(__goscriptStatic6()), 0.20000000298023224), "float32"))
}

export async function main(): globalThis.Promise<void> {
	testGen()
	testConst()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex128", "main.C"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex64", "main.C6"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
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
	return __goscriptStatic7$value ??= ([{Dot: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Dot(__goscriptStatic1(), ...$.stripGenericTypeArgs(args)), Mul: (receiver: any, ...args: any[]) => (Pt.prototype.Mul as any).call($.pointerValueOrNil(receiver), __goscriptStatic1(), ...$.stripGenericTypeArgs(args)), Sum: (receiver: any) => $.pointerValue(receiver).Sum(__goscriptStatic1())}, [$.methodSignature("Dot", [/* @__PURE__ */ $.genericStructType("main.Pt", "main.Pt[complex64]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("complex64"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("complex64"), [1], 8, true)])], [/* @__PURE__ */ $.basicType("complex64")], false, false), $.methodSignature("Mul", [/* @__PURE__ */ $.basicType("complex64")], [], true, false), $.methodSignature("Sum", [], [/* @__PURE__ */ $.basicType("complex64")], false, false)]])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({Dot: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Dot(__goscriptStatic1(), ...$.stripGenericTypeArgs(args)), Sum: (receiver: any) => $.pointerValue(receiver).Sum(__goscriptStatic1())})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.genericStructType("main.Pt", "main.Pt[complex64]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("complex64"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("complex64"), [1], 8, true)]))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ([$.methodSignature("Dot", [["q", /* @__PURE__ */ $.genericStructType("main.Pt", "main.Pt[complex64]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("complex64"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("complex64"), [1], 8, true)])]], [/* @__PURE__ */ $.basicType("complex64")]), $.methodSignature("Sum", [], [/* @__PURE__ */ $.basicType("complex64")])])
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ([{Dot: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Dot(__goscriptStatic2(), ...$.stripGenericTypeArgs(args)), Mul: (receiver: any, ...args: any[]) => (Pt.prototype.Mul as any).call($.pointerValueOrNil(receiver), __goscriptStatic2(), ...$.stripGenericTypeArgs(args)), Sum: (receiver: any) => $.pointerValue(receiver).Sum(__goscriptStatic2())}, [$.methodSignature("Dot", [/* @__PURE__ */ $.genericStructType("main.Pt", "main.Pt[main.C]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("complex128", "main.C"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("complex128", "main.C"), [1], 16, true)])], [/* @__PURE__ */ $.basicType("complex128", "main.C")], false, false), $.methodSignature("Mul", [/* @__PURE__ */ $.basicType("complex128", "main.C")], [], true, false), $.methodSignature("Sum", [], [/* @__PURE__ */ $.basicType("complex128", "main.C")], false, false)]])
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({Dot: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Dot(__goscriptStatic2(), ...$.stripGenericTypeArgs(args)), Sum: (receiver: any) => $.pointerValue(receiver).Sum(__goscriptStatic2())})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.genericStructType("main.Pt", "main.Pt[main.C]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("complex128", "main.C"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("complex128", "main.C"), [1], 16, true)]))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ([$.methodSignature("Dot", [["q", /* @__PURE__ */ $.genericStructType("main.Pt", "main.Pt[main.C]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("complex128", "main.C"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("complex128", "main.C"), [1], 16, true)])]], [/* @__PURE__ */ $.basicType("complex128", "main.C")]), $.methodSignature("Sum", [], [/* @__PURE__ */ $.basicType("complex128", "main.C")])])
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex128")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex64")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex128", "main.C")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("complex128", "main.C"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }, V: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uintptr"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
