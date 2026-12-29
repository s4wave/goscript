// Generated file based on generic_array_type_arg.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type num = any

$.registerInterfaceType(
	"main.num",
	null,
	[]
);

export type B = number

export class G {
	public declare A: any

	public declare B: any

	public declare C: any[]

	public declare D: globalThis.Map<string, any> | null

	public declare E: $.Slice<any>

	public declare F: $.VarRef<any> | null

	constructor(__goscriptValue?: boolean, A$?: any, B$?: any, C$?: any[], D$?: globalThis.Map<string, any> | null, E$?: $.Slice<any>, F$?: $.VarRef<any> | null) {
		this.A = A$ ?? (null! as any)
		this.B = B$ ?? $.arrayValue(new globalThis.Array<any>(3).fill(null))
		this.C = C$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<any>(2).fill(null))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2))
		this.D = D$ ?? (null! as globalThis.Map<string, any> | null)
		this.E = E$ ?? (null! as $.Slice<any>)
		this.F = F$ ?? (null! as $.VarRef<any> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.A), $.cloneArrayValue(this.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3)), $.cloneArrayValue(this.C, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2)), this.D, this.E, this.F))
	}

	public __goscriptAssign(source: G): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.B = $.assignFieldValue(this.B, source.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3))
		this.C = $.assignFieldValue(this.C, source.C, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2))
		this.D = source.D
		this.E = source.E
		this.F = source.F
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3), [1], 0, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2), [2], 0, true), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2)), [3], 0, true), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2)), [4], 0, true), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2)), [5], 0, true)]
	)
}

export class M {
	public declare rows: any[]

	constructor(__goscriptValue?: boolean, rows$?: any[]) {
		this.rows = rows$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<any>(3).fill(null))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3), 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): M {
		return $.copyGenericInstance(this, new M(true, $.cloneArrayValue(this.rows, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3), 2))))
	}

	public __goscriptAssign(source: M): this {
		this.rows = $.assignFieldValue(this.rows, source.rows, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3), 2))
		return this
	}

	public each(__typeArgs: $.GenericTypeArgs | undefined, f: ((_p0: number, _p1: any) => void) | null): void {
		const m = this;
		for (let __goscriptRangeTarget1 = $.cloneArrayValue(m.rows, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), 2)), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let r = $.cloneArrayValue((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))
			for (let __goscriptRangeTarget0 = r, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), j = 0; j < __goscriptRangeWindow1.length; j++) {
				let v = $.copyElement((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + j] as any))
				f!(j, $.copyElement(v))
			}
		}
	}

	public ptr(__typeArgs: $.GenericTypeArgs | undefined, i: number, j: number): any {
		const m: M | $.VarRef<M> | null = this;
		return $.indexRef(($.pointerValue<M>(m).rows)[$.checkArrayIndex(i, 2)], j)
	}

	public row(__typeArgs: $.GenericTypeArgs | undefined, i: number): any {
		const m: M | $.VarRef<M> | null = this;
		return $.cloneArrayValue(($.pointerValue<M>(m).rows)[$.checkArrayIndex(i, 2)], /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))
	}

	public ["set"](__typeArgs: $.GenericTypeArgs | undefined, i: number, j: number, v: any): void {
		const m: M | $.VarRef<M> | null = this;
		;($.pointerValue<M>(m).rows)[$.checkArrayIndex(i, 2)][$.checkArrayIndex(j, 3)] = $.copyElement(v)
	}

	public slice(__typeArgs: $.GenericTypeArgs | undefined, i: number): $.Slice<any> {
		const m: M | $.VarRef<M> | null = this;
		return ($.goSlice((($.pointerValue<M>(m).rows)[$.checkArrayIndex(i, 2)] as any[]), undefined, undefined) as $.Slice<any>)
	}

	static __typeInfo = $.registerStructType(
		"main.M",
		() => new M(),
		() => [$.methodSignature("each", [["f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), { kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo)]]), $.methodSignature("ptr", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })], true), $.methodSignature("row", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3)], true), $.methodSignature("set", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["v", { kind: $.TypeKind.Interface, methods: [] }]], [], true), $.methodSignature("slice", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], true)],
		M,
		() => [/* @__PURE__ */ $.structField("rows", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3), 2), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_array_type_arg" })]
	)
}

export function arr(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): any {
	return $.genericArrayValue(__typeArgs, "T", [$.copyElement(a), $.copyElement(b)], /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
}

export function zero(__typeArgs: $.GenericTypeArgs | undefined): any {
	let z: any = $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	return z
}

export function mk(__typeArgs: $.GenericTypeArgs | undefined): $.VarRef<any> | null {
	return $.varRef<any>($.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
}

export function ptr(__typeArgs: $.GenericTypeArgs | undefined, a: $.VarRef<any> | null, v: any): any {
	$.pointerValue<any>(a)[1] = $.copyElement(v)
	return $.cloneArrayValue($.pointerValue<any>(a), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
}

export function eq(__typeArgs: $.GenericTypeArgs | undefined, a: any, b: any): boolean {
	return $.arrayEqual(a, b)
}

export function sum(__typeArgs: $.GenericTypeArgs | undefined, a: any): any {
	let t: any = $.genericZero(__typeArgs, "T", null)
	for (let __goscriptRangeTarget2 = a, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as any)
		t = $.genericBinary(__typeArgs, "T", "+", t, v)
	}
	return t
}

export function pass(__typeArgs: $.GenericTypeArgs | undefined, a: any): any {
	let b: any = $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	b = $.assignFieldValue(b, $.cloneArrayValue(a, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	return b
}

export function conv<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): any {
	return $.cloneArrayValue($.sliceToArray<any>(s, 2), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
}

export function convp<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): $.VarRef<any> | null {
	return $.sliceToArrayPointer<any>(s, 2)
}

export function slc<T>(__typeArgs: $.GenericTypeArgs | undefined, a: any): $.Slice<T> {
	return ($.goSlice((a as any[]), 1, undefined) as $.Slice<T>)
}

export function variadic(__typeArgs: $.GenericTypeArgs | undefined, a: $.Slice<any>): number {
	return $.sliceLen(a)
}

export function fill(__typeArgs: $.GenericTypeArgs | undefined, g: G | $.VarRef<G> | null): void {
	const g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
	for (let __goscriptRangeTarget3 = (g$ as G).B, __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), i = 0; i < __goscriptRangeWindow3.length; i++) {
		;(g$ as G).B[$.checkArrayIndex(i, 3)] = $.genericBinary(__typeArgs, "T", "+", $.genericConvert<any>(__typeArgs, "T", i), 254)
	}
	;((g$ as G).C)[1][0] = 7;
	;(g$ as G).D = $.makeMap<string, any>([["a", $.genericArrayValue(__typeArgs, "T", [1, 2])]]);
	;(g$ as G).E = $.appendOne((g$ as G).E, $.genericArrayValue(__typeArgs, "T", [3, 4]), $.appendZero(() => ($.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null))) as any)));
	;(g$ as G).F = $.varRef($.genericArrayValue(__typeArgs, "T", [5, 6]))
}

export function show(__typeArgs: $.GenericTypeArgs | undefined, g: G | $.VarRef<G> | null): string {
	const g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
	return (fmt.Sprint($.typeParamInterfaceValue<any>((g$ as G).A, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }), $.genericInterfaceValue($.cloneArrayValue((g$ as G).B), "[3]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3)), $.genericInterfaceValue($.cloneArrayValue((g$ as G).C, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 2)), "[2][2]T", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 2)), $.genericInterfaceValue((g$ as G).D, "map[string][2]T", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))), $.genericInterfaceValue((g$ as G).E, "[][2]T", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))), $.genericInterfaceValue($.cloneArrayValue($.pointerValue<any>((g$ as G).F)), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))) as string)
}

export function run(__typeArgs: $.GenericTypeArgs | undefined, name: string, v: any): void {
	let g = new G(false, v, $.genericArrayValue(__typeArgs, "T", [1, 2, v]), $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 2)))
	let g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
	fmt.Println(name, $.genericInterfaceValue($.cloneArrayValue((g$ as G).B), "[3]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3)), $.basicInterfaceValue(3, "int"))
	fill({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, g)
	let h = $.varRef(((g$ as G)).clone())
	h.value.B[0] = 9
	h.value.C[0][0] = 8
	fmt.Println(show({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, g), show({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, h))
	let m = $.genericInstance(new M(false, $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 3 }, () => $.genericZero(__typeArgs, "T", null)))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), 2))), () => [{each: (receiver: any, ...args: any[]) => $.pointerValue(receiver).each({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, ...$.stripGenericTypeArgs(args)), ptr: (receiver: any, ...args: any[]) => (M.prototype.ptr as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, ...$.stripGenericTypeArgs(args)), row: (receiver: any, ...args: any[]) => (M.prototype.row as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, ...$.stripGenericTypeArgs(args)), set: (receiver: any, ...args: any[]) => (M.prototype.set as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, ...$.stripGenericTypeArgs(args)), slice: (receiver: any, ...args: any[]) => (M.prototype.slice as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, ...$.stripGenericTypeArgs(args))}, [$.methodSignature("each", [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo)], [], false, false), $.methodSignature("ptr", [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.pointerType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })], true, false), $.methodSignature("row", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3)], true, false), $.methodSignature("set", [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"), __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], [], true, false), $.methodSignature("slice", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })], true, false)]])
	M.prototype.set.call(m, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, 1, 2, v)
	M.prototype.set.call(m, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, 0, 1, $.genericBinary(__typeArgs, "T", "+", v, 1))
	let r = (M.prototype.row.call(m, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, 1) as any)
	r[0] = 5
	let s = (M.prototype.slice.call(m, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, 0) as $.Slice<any>)
	$.sliceElems(s!)[$.sliceSlot(s!, 0)] = 6
	const __goscriptOperand0 = M.prototype.ptr.call(m, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, 1, 1)
	$.genericPointerRef(__goscriptOperand0).value = $.genericBinary(__typeArgs, "T", "+", $.genericPointerRef(__goscriptOperand0).value, 250)
	const __goscriptOperand1 = M.prototype.ptr.call(m, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, 1, 1)
	$.genericPointerRef(__goscriptOperand1).value = $.genericBinary(__typeArgs, "T", "+", $.genericPointerRef(__goscriptOperand1).value, 10)
	fmt.Println($.genericInterfaceValue($.cloneArrayValue($.pointerValue<M>(m).rows, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), 2)), "[2][3]T", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), 2)), $.genericInterfaceValue(r, "[3]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3)), $.genericInterfaceValue(s, "[]T", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })))
	let n = 0
	$.markAsStructValue($.cloneStructValue($.pointerValue<M>(m))).each({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.functionValue((i: number, x: any) => {
		n += i * $.genericConvertFrom(__typeArgs, "T", "int", x)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo)))
	fmt.Println($.basicInterfaceValue(n, "int"))
	let a = $.varRef((arr({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, v, 1) as any))
	let b = $.cloneArrayValue(a.value)
	b[0] = $.genericBinary(__typeArgs, "T", "+", b[0], 1)
	fmt.Println($.genericInterfaceValue($.cloneArrayValue(a.value), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), $.genericInterfaceValue($.cloneArrayValue(b), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), $.genericInterfaceValue(zero({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), $.genericInterfaceValue($.cloneArrayValue($.pointerValue<any>(mk({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}))), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), eq({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.cloneArrayValue(a.value), $.cloneArrayValue(b)), eq({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.cloneArrayValue(a.value), $.cloneArrayValue(a.value)), $.genericInterfaceValue(pass({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.cloneArrayValue(b)), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	fmt.Println($.genericInterfaceValue(conv({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.arrayToSlice<any>([1, 2, 3])), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), $.genericInterfaceValue(slc({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.genericArrayValue(__typeArgs, "T", [1, 2, 3])), "[]T", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] })), $.basicInterfaceValue(variadic({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.arrayToSlice<any>([$.cloneArrayValue(a.value), b])), "int"))
	ptr({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, a, 7)
	fmt.Println($.genericInterfaceValue($.cloneArrayValue(a.value), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	let p = (convp({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.arrayToSlice<any>([1, 2, 3])) as $.VarRef<any> | null)
	$.pointerValue<any>(p)[0] = 9
	fmt.Println($.genericInterfaceValue($.cloneArrayValue($.pointerValue<any>(p)), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), (reflect.TypeOf($.genericInterfaceValue($.cloneArrayValue(a.value), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))) as any), (reflect.TypeOf($.genericInterfaceValue($.cloneArrayValue((g$ as G).B), "[3]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))) as any), $.structInterfaceValue(reflect.ValueOf($.genericInterfaceValue(g, "*main.G", /* @__PURE__ */ $.pointerType($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [1], 0, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 2), [2], 0, true), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), [3], 0, true), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), [4], 0, true), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), [5], 0, true)])))).Elem().Field(1).Index(1), "reflect.Value", __goscriptStatic0()))
}

export async function main(): globalThis.Promise<void> {
	run(__goscriptStatic1(), "u8", 200)
	run(__goscriptStatic2(), "int", 200)
	run(__goscriptStatic3(), "B", 200)
	fmt.Println($.basicInterfaceValue(sum(__goscriptStatic1(), $.arrayValue(new Uint8Array([200, 50, 10]))), "uint8"), $.basicInterfaceValue(sum(__goscriptStatic4(), $.arrayValue([1, 2, 3])), "uint16"), $.interfaceValue(arr(__goscriptStatic5(), "a", "b"), "[2]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)), $.interfaceValue(zero(__goscriptStatic5()), "[2]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)))
	let g = new G(true, 0, $.arrayValue(new Uint8Array([1, 2, 3])), $.arrayValue([$.arrayValue(new Uint8Array([1, 0])), $.arrayValue(new Uint8Array([2, 0]))], __goscriptStatic6()))
	let k = (g).clone()
	k.B[1] = 8
	$.assignFieldValue(g.B, $.arrayValue(new Uint8Array([4, 5, 6])), __goscriptStatic7())
	fmt.Println($.interfaceValue($.cloneArrayValue(g.B), "[3]uint8", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.interfaceValue(k.B, "[3]uint8", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.interfaceValue($.cloneArrayValue(g.C, __goscriptStatic6()), "[2][2]uint8", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2), 2)))
	let x: Uint8Array = $.cloneArrayValue(g.B)
	x[0] = 0
	fmt.Println($.interfaceValue(x, "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.interfaceValue($.cloneArrayValue(g.B), "[3]uint8", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.bytesToString($.goSlice(g.B, undefined, undefined)))
	let q = $.varRef($.genericInstance(new M(true, $.arrayValue([$.arrayValue(new Uint8Array([1, 2, 3])), $.arrayValue(new Uint8Array(3))], __goscriptStatic8())), __goscriptStatic9))
	fmt.Println($.interfaceValue($.cloneArrayValue(q.value.rows, __goscriptStatic8()), "[2][3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3), 2)), $.interfaceValue(q.value.row(__goscriptStatic1(), 0), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.interfaceValue($.cloneArrayValue($.genericInstance(new M(true, $.arrayValue([$.arrayValue(["a", "", ""]), $.arrayValue(new globalThis.Array<string>(3).fill(""))], __goscriptStatic10())), __goscriptStatic11).rows, __goscriptStatic10()), "[2][3]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 3), 2)))
	let m = $.makeMap<Uint8Array, number>([[arr(__goscriptStatic1(), 1, 2), 3]])
	fmt.Println($.basicInterfaceValue($.mapGet<Uint8Array, number, number>(m, $.arrayValue(new Uint8Array([1, 2])), 0)[0], "int"))
	let y = (arr(__goscriptStatic1(), 65, 66) as Uint8Array)
	let z = (zero(__goscriptStatic1()) as Uint8Array)
	$.copy($.goSlice(z, undefined, undefined), $.goSlice(y, undefined, undefined))
	fmt.Println($.bytesToString($.goSlice(y, undefined, undefined)), $.bytesToString($.goSlice(z, undefined, undefined)), $.arrayEqual(y, z), $.arrayEqual(y, $.arrayValue(new Uint8Array([65, 66]))), $.arrayEqual(arr(__goscriptStatic3(), 1, 2), $.arrayValue(new Uint8Array([1, 2]))))
	let i: any = $.interfaceValue(arr(__goscriptStatic1(), 1, 2), "[2]uint8", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))
	let [, ok] = $.typeAssertTuple<Uint8Array>(i, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))
	fmt.Println(ok, $.comparableEqual(i, $.interfaceValue($.arrayValue(new Uint8Array([1, 2])), "[2]uint8", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8", "main.B"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2), 2))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3), 2))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ([{each: (receiver: any, ...args: any[]) => $.pointerValue(receiver).each(__goscriptStatic1(), ...$.stripGenericTypeArgs(args)), ptr: (receiver: any, ...args: any[]) => (M.prototype.ptr as any).call($.pointerValueOrNil(receiver), __goscriptStatic1(), ...$.stripGenericTypeArgs(args)), row: (receiver: any, ...args: any[]) => (M.prototype.row as any).call($.pointerValueOrNil(receiver), __goscriptStatic1(), ...$.stripGenericTypeArgs(args)), set: (receiver: any, ...args: any[]) => (M.prototype.set as any).call($.pointerValueOrNil(receiver), __goscriptStatic1(), ...$.stripGenericTypeArgs(args)), slice: (receiver: any, ...args: any[]) => (M.prototype.slice as any).call($.pointerValueOrNil(receiver), __goscriptStatic1(), ...$.stripGenericTypeArgs(args))}, [$.methodSignature("each", [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("uint8")], results: [] } as $.FunctionTypeInfo)], [], false, false), $.methodSignature("ptr", [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint8"))], true, false), $.methodSignature("row", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)], true, false), $.methodSignature("set", [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("uint8")], [], true, false), $.methodSignature("slice", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true, false)]])
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 3), 2))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ([{each: (receiver: any, ...args: any[]) => $.pointerValue(receiver).each(__goscriptStatic5(), ...$.stripGenericTypeArgs(args)), ptr: (receiver: any, ...args: any[]) => (M.prototype.ptr as any).call($.pointerValueOrNil(receiver), __goscriptStatic5(), ...$.stripGenericTypeArgs(args)), row: (receiver: any, ...args: any[]) => (M.prototype.row as any).call($.pointerValueOrNil(receiver), __goscriptStatic5(), ...$.stripGenericTypeArgs(args)), set: (receiver: any, ...args: any[]) => (M.prototype.set as any).call($.pointerValueOrNil(receiver), __goscriptStatic5(), ...$.stripGenericTypeArgs(args)), slice: (receiver: any, ...args: any[]) => (M.prototype.slice as any).call($.pointerValueOrNil(receiver), __goscriptStatic5(), ...$.stripGenericTypeArgs(args))}, [$.methodSignature("each", [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")], results: [] } as $.FunctionTypeInfo)], [], false, false), $.methodSignature("ptr", [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))], true, false), $.methodSignature("row", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 3)], true, false), $.methodSignature("set", [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")], [], true, false), $.methodSignature("slice", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], true, false)]])
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
