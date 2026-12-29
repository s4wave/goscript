// Generated file based on generic_array_value_copy.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type Arr = any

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
		() => [{ name: "N", key: "N", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class Box {
	public declare A: any

	constructor(__goscriptValue?: boolean, A$?: any) {
		this.A = A$ ?? $.arrayValue(new globalThis.Array<any>(2).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Box {
		return $.copyGenericInstance(this, new Box(true, $.cloneArrayValue(this.A, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))))
	}

	public __goscriptAssign(source: Box): this {
		this.A = $.assignFieldValue(this.A, source.A, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Box",
		() => new Box(),
		[],
		Box,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2) }]
	)
}

export class Deep {
	public declare A: any[]

	constructor(__goscriptValue?: boolean, A$?: any[]) {
		this.A = A$ ?? $.arrayValue(globalThis.Array.from({ length: 1 }, () => $.arrayValue(new globalThis.Array<any>(2).fill(null))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 1))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Deep {
		return $.copyGenericInstance(this, new Deep(true, $.cloneArrayValue(this.A, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 1))))
	}

	public __goscriptAssign(source: Deep): this {
		this.A = $.assignFieldValue(this.A, source.A, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 1))
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Deep",
		() => new Deep(),
		[],
		Deep,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 1) }]
	)
}

export class BoxArr {
	public declare A: Arr

	constructor(__goscriptValue?: boolean, A$?: Arr) {
		this.A = A$ ?? $.arrayValue(new globalThis.Array<any>(2).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): BoxArr {
		return $.copyGenericInstance(this, new BoxArr(true, $.cloneArrayValue(this.A, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))))
	}

	public __goscriptAssign(source: BoxArr): this {
		this.A = $.assignFieldValue(this.A, source.A, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.BoxArr",
		() => new BoxArr(),
		[],
		BoxArr,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2, "main.Arr") }]
	)
}

export function Arr__set(__goscriptReceiver0: Arr, __typeArgs: $.GenericTypeArgs | undefined, f: ((_p0: any) => void) | null): void {
	let a: Arr = $.cloneArrayValue(__goscriptReceiver0, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	let b: Arr = $.cloneArrayValue(a, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	f!($.indexRef(b, 0))
	a = $.assignFieldValue(a, $.cloneArrayValue(b, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
}

export async function fill(__typeArgs: $.GenericTypeArgs | undefined, v: any, w: any, f: ((_p0: any) => void) | null, _get: ((_p0: any) => number | globalThis.Promise<number>) | null): globalThis.Promise<void> {
	let a: any = $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	await $.println("zero", (_get!($.copyElement(a[0])) as number), (_get!($.copyElement(a[1])) as number))
	let __goscriptAssign0_0: any = $.copyElement(v)
	let __goscriptAssign0_1: any = $.copyElement(w)
	a[0] = __goscriptAssign0_0
	a[1] = __goscriptAssign0_1
	let b = $.cloneArrayValue(a, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	f!($.indexRef(b, 0))
	await $.println("var", (_get!($.copyElement(a[0])) as number), (_get!($.copyElement(b[0])) as number))
	let c = $.genericArrayValue(__typeArgs, "T", [$.copyElement(v), $.copyElement(w)], /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	let d = $.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	f!($.indexRef(d, 0))
	await $.println("lit", (_get!($.copyElement(c[0])) as number), (_get!($.copyElement(d[0])) as number), (_get!($.copyElement(v)) as number))
	let e: any = $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	let pe = $.indexRef(e, 0)
	e = $.assignFieldValue(e, $.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	f!($.indexRef(e, 0))
	await $.println("assign", (_get!($.copyElement(c[0])) as number), (_get!($.copyElement(e[0])) as number), (_get!($.copyElement($.pointerValue<any>(pe))) as number))
	let k = $.genericArrayValue(__typeArgs, "T", [$.genericZero(__typeArgs, "T", null), $.copyElement(v), $.genericZero(__typeArgs, "T", null)], /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))
	let k2 = $.cloneArrayValue(k, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))
	f!($.indexRef(k2, 1))
	f!($.indexRef(k2, 0))
	await $.println("keyed", (_get!($.copyElement(k[0])) as number), (_get!($.copyElement(k[1])) as number), (_get!($.copyElement(k2[0])) as number), (_get!($.copyElement(k2[1])) as number))
	void ((g: any) => {
		f!($.indexRef(g, 0))
	})($.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	await $.println("arg", (_get!($.copyElement(c[0])) as number))
	let x = new Box(true, $.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	let y = (x).clone()
	f!($.indexRef(y.A, 0))
	await $.println("box", (_get!($.copyElement(c[0])) as number), (_get!($.copyElement(x.A[0])) as number), (_get!($.copyElement(y.A[0])) as number))
	let z: Box = new Box(true, $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	z.A[0] = $.copyElement(v)
	let z2 = (z).clone()
	f!($.indexRef(z2.A, 0))
	await $.println("zero box", (_get!($.copyElement(z.A[0])) as number), (_get!($.copyElement(z.A[1])) as number), (_get!($.copyElement(z2.A[0])) as number))
	let pz = $.indexRef(z.A, 1)
	z = $.assignStruct(z, (x).clone())
	await $.println("assign box", (_get!($.copyElement($.pointerValue<any>(pz))) as number))
	f!($.indexRef(z.A, 1))
	await $.println("assign box", (_get!($.copyElement(x.A[1])) as number), (_get!($.copyElement($.pointerValue<any>(pz))) as number))
	let q = new Box(true, $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	let q2 = (q).clone()
	f!($.indexRef(q2.A, 0))
	await $.println("empty box", (_get!($.copyElement(q.A[0])) as number), (_get!($.copyElement(q2.A[0])) as number))
	let dd: Deep = new Deep(true, $.arrayValue(globalThis.Array.from({ length: 1 }, () => $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 1)))
	dd.A[0][0] = $.copyElement(v)
	let dd2 = (dd).clone()
	f!($.indexRef(dd2.A[0], 0))
	await $.println("deep", (_get!($.copyElement((dd.A[0])[0])) as number), (_get!($.copyElement((dd2.A[0])[0])) as number))
	let n = $.genericArrayValue(__typeArgs, "T", [$.copyElement(v), $.copyElement(w)], /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	Arr__set(n, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, f)
	let n2 = $.cloneArrayValue(n, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	f!($.indexRef(n2, 1))
	await $.println("named", (_get!($.copyElement(n[0])) as number), (_get!($.copyElement(n[1])) as number))
	let na = $.arrayValue([n], /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2, "main.Arr"), 1))
	let na2 = $.cloneArrayValue(na, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2, "main.Arr"), 1))
	f!($.indexRef(na2[0], 0))
	await $.println("nested named", (_get!($.copyElement((na[0])[0])) as number), (_get!($.copyElement((na2[0])[0])) as number))
	let ba: BoxArr = new BoxArr(true, $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))
	ba.A[0] = $.copyElement(v)
	let ba2 = (ba).clone()
	f!($.indexRef(ba2.A, 0))
	await $.println("box named", (_get!($.copyElement(ba.A[0])) as number), (_get!($.copyElement(ba.A[1])) as number), (_get!($.copyElement(ba2.A[0])) as number))
	let m = $.arrayValue([$.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))], /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 1))
	let o = $.cloneArrayValue(m, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), 1))
	f!($.indexRef(o[0], 0))
	await $.println("nested", (_get!($.copyElement((m[0])[0])) as number), (_get!($.copyElement((o[0])[0])) as number), (_get!($.copyElement(c[0])) as number))
	let i: any = $.genericInterfaceValue($.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)), "[2]T", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	f!($.indexRef(c, 0))
	await $.println("any", (_get!($.copyElement(($.mustTypeAssert<any>(i, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))[0])) as number), (_get!($.copyElement(c[0])) as number))
	let s = $.arrayToSlice<any>([$.cloneArrayValue(c, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))])
	for (let __goscriptRangeTarget0 = s, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let r = $.cloneArrayValue((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
		f!($.indexRef(r, 1))
	}
	await $.println("range", (_get!($.copyElement(($.arrayIndex(s!, 0))[1])) as number))
}

export async function main(): globalThis.Promise<void> {
	await fill(__goscriptStatic2(), new S(true, 1), new S(true, 2), $.functionValue((p: S | $.VarRef<S> | null) => {
		$.pointerValue<S>(p).N = 9
	}, __goscriptStatic0()), $.functionValue((s: S): number => {
		return s.N
	}, __goscriptStatic1()))
	await fill(__goscriptStatic5(), $.arrayValue([1]), $.arrayValue([2]), $.functionValue((p: $.VarRef<number[]> | null) => {
		$.pointerValue<number[]>(p)[0] = 9
	}, __goscriptStatic3()), $.functionValue((a: number[]): number => {
		return a[0]
	}, __goscriptStatic4()))
	await fill(__goscriptStatic9(), $.arrayValue([new S(true, 1)], __goscriptStatic6()), $.arrayValue([new S(true, 2)], __goscriptStatic6()), $.functionValue((p: $.VarRef<S[]> | null) => {
		$.arrayIndex($.pointerValue<S[]>(p), 0).N = 9
	}, __goscriptStatic7()), $.functionValue((a: S[]): number => {
		return a[0].N
	}, __goscriptStatic8()))
	await fill(__goscriptStatic12(), 1, 2, $.functionValue((p: $.VarRef<number> | null) => {
		p!.value = 9
	}, __goscriptStatic10()), $.functionValue((a: number): number => {
		return a
	}, __goscriptStatic11()))
	await fill(__goscriptStatic16(), $.basicInterfaceValue(1, "int"), $.basicInterfaceValue(2, "int"), $.functionValue((p: $.VarRef<any> | null) => {
		p!.value = $.structInterfaceValue(new S(true, 9), "main.S", "main.S")
	}, __goscriptStatic13()), $.functionValue((a: any): number => {
		{
			const __goscriptTypeSwitchValue: any = a
			switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic14())) {
				case 0:
					{
						let a: number = $.typeAssert<number>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("int")).value
						return a
					}
					break
				case 1:
					{
						let a: S = $.markAsStructValue($.cloneStructValue($.typeAssert<S>(__goscriptTypeSwitchValue, "main.S").value))
						return a.N
					}
					break
			}
		}
		return -1
	}, __goscriptStatic15()))
	let n = $.arrayValue([new S(true, 1), new S(true, 2)], __goscriptStatic17())
	let n2 = $.cloneArrayValue(n, __goscriptStatic17())
	n2[0].N = 9
	await $.println("Arr[S]", n[0].N, n2[0].N)
	let x = new Box(true, $.arrayValue([new S(true, 1), new S(true, 2)], __goscriptStatic17()))
	let y = (x).clone()
	y.A[0].N = 9
	let z: Box = new Box(true, $.arrayValue(globalThis.Array.from({ length: 2 }, () => new S(true)), /* @__PURE__ */ $.arrayType("main.S", 2)))
	z.A[0].N = 3
	let z2 = (z).clone()
	z2.A[0].N = 4
	await $.println("Box[S]", x.A[0].N, y.A[0].N, z.A[0].N, z2.A[0].N)
	let naS = $.arrayValue([n], __goscriptStatic18())
	let naS2 = $.cloneArrayValue(naS, __goscriptStatic18());
	;(naS2[0])[0].N = 9
	await $.println("[1]Arr[S]", (naS[0])[0].N, (naS2[0])[0].N)
	let baS: BoxArr = new BoxArr(true, $.arrayValue(globalThis.Array.from({ length: 2 }, () => new S(true)), /* @__PURE__ */ $.arrayType("main.S", 2)))
	baS.A[0].N = 5
	let baS2 = (baS).clone()
	baS2.A[0].N = 6
	await $.println("BoxArr[S]", baS.A[0].N, baS.A[1].N, baS2.A[0].N)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("main.S")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: ["main.S"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.S", zero: () => new S(true) }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 1))], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 1)], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 1), zero: () => $.arrayValue(new globalThis.Array<number>(1).fill(0)) }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType("main.S", 1))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType("main.S", 1))], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.arrayType("main.S", 1)], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType("main.S", 1), zero: () => $.arrayValue(globalThis.Array.from({ length: 1 }, () => new S(true)), /* @__PURE__ */ $.arrayType("main.S", 1)) }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.basicType("int"), "main.S"]))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= (({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= (/* @__PURE__ */ $.arrayType("main.S", 2))
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType("main.S", 2, "main.Arr"), 1))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
