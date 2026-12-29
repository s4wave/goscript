// Generated file based on unsafe_pointer_equal.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class S {
	public declare A: number

	public declare N: string

	public declare B: Uint8Array

	public declare L: $.Slice<number>

	public declare R: number[][]

	public declare E: $.Slice<string>

	constructor(__goscriptValue?: boolean, A$?: number, N$?: string, B$?: Uint8Array, L$?: $.Slice<number>, R$?: number[][], E$?: $.Slice<string>) {
		this.A = A$ ?? 0
		this.N = N$ ?? ""
		this.B = B$ ?? $.arrayValue(new Uint8Array(6))
		this.L = L$ ?? (null! as $.Slice<number>)
		this.R = R$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2))
		this.E = E$ ?? (null! as $.Slice<string>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.A, this.N, $.cloneArrayValue(this.B, __goscriptStatic0()), this.L, $.cloneArrayValue(this.R, __goscriptStatic1()), this.E)
	}

	public __goscriptAssign(source: S): this {
		this.A = source.A
		this.N = source.N
		this.B = $.assignFieldValue(this.B, source.B, __goscriptStatic0())
		this.L = source.L
		this.R = $.assignFieldValue(this.R, source.R, __goscriptStatic1())
		this.E = source.E
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int32") }, { name: "N", key: "N", type: /* @__PURE__ */ $.basicType("string") }, { name: "B", key: "B", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 6) }, { name: "L", key: "L", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")) }, { name: "R", key: "R", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2) }, { name: "E", key: "E", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }]
	)
}

export class P {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.X, this.Y)
	}

	public __goscriptAssign(source: P): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int32") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.basicType("int32") }]
	)
}

export class hold {
	public declare p: any

	public declare n: number

	constructor(__goscriptValue?: boolean, p$?: any, n$?: number) {
		this.p = p$ ?? (null! as any)
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): hold {
		return new hold(true, this.p, this.n)
	}

	public __goscriptAssign(source: hold): this {
		this.p = source.p
		this.n = source.n
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.hold",
		() => new hold(),
		[],
		hold,
		() => [{ name: "p", key: "p", type: /* @__PURE__ */ $.basicType("unsafe.Pointer") }, { name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): void {
	fmt.Println(name, (f!() as any))
}

export async function main(): globalThis.Promise<void> {
	let s = new S()
	let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
	let a = $.varRef($.arrayValue(new globalThis.Array<number>(2).fill(0)))
	let i = $.varRef(5)
	let pi: $.VarRef<$.VarRef<number> | null> = $.varRef(i)
	let nilp: any = null! as any
	let f: $.VarRef<(() => number | globalThis.Promise<number>) | null> = $.varRef($.functionValue((): number => {
		return 1
	}, __goscriptStatic2()))
	let m: $.VarRef<globalThis.Map<number, number> | null> = $.varRef($.makeMap<number, number>([]))
	let c: $.VarRef<$.Channel<number> | null> = $.varRef($.makeChannel<number>(0, 0, "both"))
	let ps = $.arrayToSlice<any>([(s as any), $.unsafePointer($.fieldRef($.pointedPart<S>(s), "A"), __goscriptStatic3()), $.unsafePointer($.fieldRef($.pointedPart<S>(s), "N"), __goscriptStatic4()), $.unsafePointer(a, __goscriptStatic5()), $.unsafePointer($.indexRef(a.value, 0), __goscriptStatic6()), $.unsafePointer($.indexRef(a.value, 1), __goscriptStatic6()), $.unsafePointer(i, __goscriptStatic7()), $.unsafePointer(pi.value, __goscriptStatic7()), $.unsafePointer(pi, __goscriptStatic8()), nilp, null, $.unsafePointerRef<any>((m as any)).value, $.unsafePointer(m, __goscriptStatic9()), $.unsafePointer(c, __goscriptStatic10()), $.unsafePointer(f, __goscriptStatic11()), $.unsafePointer($.fieldRef($.pointedPart<S>(s), "B"), __goscriptStatic12()), $.unsafePointer($.indexRef($.fieldPart($.pointedPart<S>(s), "B"), 0), __goscriptStatic13()), unsafe.Add!(($.fieldRef($.pointedPart<S>(s), "B") as any), 1, __goscriptStatic12()), $.unsafePointer($.indexRef($.fieldPart($.pointedPart<S>(s), "B"), 1), __goscriptStatic13())])
	for (let __goscriptRangeTarget1 = ps, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), x = 0; x < __goscriptRangeWindow0.length; x++) {
		let p = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + x] as any)
		let r = ""
		for (let __goscriptRangeTarget0 = ps, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), y = 0; y < __goscriptRangeWindow1.length; y++) {
			let q = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + y] as any)
			if (($.unsafePointerEqual(p, q)) == (!$.unsafePointerEqual(p, q))) {
				r += "!"
			}
			if ($.unsafePointerEqual(p, q)) {
				r += (fmt.Sprint(" ", $.basicInterfaceValue(y, "int")) as string)
			}
		}
		fmt.Println("eq", $.basicInterfaceValue(x, "int"), r)
	}
	let x = new hold(true, (s as any), 1)
	let y = new hold(true, $.unsafePointer($.fieldRef($.pointedPart<S>(s), "A"), __goscriptStatic3()), 1)
	let z = new hold(true, $.unsafePointer($.fieldRef($.pointedPart<S>(s), "N"), __goscriptStatic4()), 1)
	fmt.Println(($.unsafePointerEqual(x.p, y.p) && x.n === y.n), ($.unsafePointerEqual(x.p, z.p) && x.n === z.n), $.structEqual(x, new hold(true)), !($.unsafePointerEqual(z.p, y.p) && z.n === y.n))
	fmt.Println("first field eq", ((): any => {
		let __goscriptShadow0 = new S()
		return $.unsafePointerEqual((__goscriptShadow0 as any), $.unsafePointer($.fieldRef($.pointedPart<S>(__goscriptShadow0), "A"), __goscriptStatic3()))
	})())
	fmt.Println("first elem eq", ((): any => {
		let __goscriptShadow1 = $.varRef($.arrayValue(new globalThis.Array<number>(2).fill(0)))
		return $.unsafePointerEqual($.unsafePointer(__goscriptShadow1, __goscriptStatic5()), $.unsafePointer($.indexRef(__goscriptShadow1.value, 0), __goscriptStatic6()))
	})())
	_try("first elem eq row", $.functionValue((): any => {
		let __goscriptShadow2 = $.varRef($.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), 2)))
		return ($.unsafePointerEqual($.unsafePointer(__goscriptShadow2, __goscriptStatic14()), $.unsafePointer($.indexRef($.elementPart(__goscriptShadow2.value, 0), 0), __goscriptStatic6()))) && ($.unsafePointerEqual($.unsafePointer($.indexRef(__goscriptShadow2.value, 1), __goscriptStatic5()), $.unsafePointer($.indexRef($.elementPart(__goscriptShadow2.value, 1), 0), __goscriptStatic6())))
	}, __goscriptStatic15()))
	fmt.Println("first elem struct eq", ((): any => {
		let __goscriptShadow3 = $.arrayToSlice<P>([new P(true)])
		return $.unsafePointerEqual(($.indexRef(__goscriptShadow3!, 0) as any), $.unsafePointer($.fieldRef($.elementPart(__goscriptShadow3!, 0), "X"), __goscriptStatic3()))
	})())
	fmt.Println("first ne", ((): any => {
		let __goscriptShadow4 = new S()
		return $.unsafePointerEqual((__goscriptShadow4 as any), $.unsafePointer($.fieldRef($.pointedPart<S>(__goscriptShadow4), "N"), __goscriptStatic4()))
	})())
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 6))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "int32" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 8, align: 8, kind: "reference", reference: "pointer" })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 8, align: 8, kind: "reference", reference: "map" })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 8, align: 8, kind: "reference", reference: "chan" })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ size: 8, align: 8, kind: "reference", reference: "func" })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 6, align: 1, kind: "array", length: 6, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({ size: 16, align: 4, kind: "array", length: 2, element: { size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } } })
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= (({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
