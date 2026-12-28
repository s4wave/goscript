// Generated file based on slices_ops.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as cmp from "@goscript/cmp/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as maps from "@goscript/maps/index.js"
import * as math from "@goscript/math/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as slices from "@goscript/slices/index.js"
import * as strings from "@goscript/strings/index.js"
import type * as iter from "@goscript/iter/index.js"
import "@goscript/runtime/index.js"

export type MyS = $.Slice<number>

$.registerNamedType("main.MyS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export class P {
	public declare N: string

	public declare A: number

	constructor(__goscriptValue?: boolean, N$?: string, A$?: number) {
		this.N = N$ ?? ""
		this.A = A$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.N, this.A)
	}

	public __goscriptAssign(source: P): this {
		this.N = source.N
		this.A = source.A
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [{ name: "N", key: "N", type: /* @__PURE__ */ $.basicType("string") }, { name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function _try(name: string, f: (() => void) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			let r = $.recover()
			if (r == null) {
				return
			}
			let k = "other"
			{
				let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
				if (ok) {
					k = "runtime"
				} else {
					{
						let [, __goscriptShadow0] = $.typeAssertTuple<$.GoError>(r, "error")
						if (__goscriptShadow0) {
							k = "error"
						} else {
							{
								let [, __goscriptShadow1] = $.typeAssertTuple<string>(r, /* @__PURE__ */ $.basicType("string"))
								if (__goscriptShadow1) {
									k = "string"
								}
							}
						}
					}
				}
			}
			fmt.Println(name, "PANIC", k, r)
		})() })
		f!()
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export function d(__typeArgs: $.GenericTypeArgs | undefined, s: any): string {
	return (fmt.Sprintf("%v len=%d nil=%t", $.typeParamInterfaceValue<any>(s, __typeArgs?.["S"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }), $.basicInterfaceValue($.len(s), "int"), (s as any) == null) as string)
}

export let nan: number = math.NaN()

export function __goscript_set_nan(__goscriptValue: number): void {
	nan = __goscriptValue
}

export function testBasic(): void {
	let n: $.Slice<number> = null! as $.Slice<number>
	let e = $.arrayToSlice<number>([])
	let a = $.arrayToSlice<number>([3, 1, 2, 3, 1])
	fmt.Println(slices.Equal(n, e), slices.Equal(a, a), slices.Equal(($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>), ($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>)), slices.Equal(($.typedSliceOf(Float64Array, [0]) as $.Slice<number>), ($.typedSliceOf(Float64Array, [math.Copysign(0, -1)]) as $.Slice<number>)))
	fmt.Println($.basicInterfaceValue(slices.Compare(n, e), "int"), $.basicInterfaceValue(slices.Compare($.arrayToSlice<number>([1, 2]), $.arrayToSlice<number>([1])), "int"), $.basicInterfaceValue(slices.Compare($.arrayToSlice<number>([1]), $.arrayToSlice<number>([1, 2])), "int"), $.basicInterfaceValue(slices.Compare($.arrayToSlice<number>([2]), $.arrayToSlice<number>([1, 2])), "int"), $.basicInterfaceValue(slices.Compare(($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>), ($.typedSliceOf(Float64Array, [1]) as $.Slice<number>)), "int"), $.basicInterfaceValue(slices.Compare(($.typedSliceOf(Float64Array, [1]) as $.Slice<number>), ($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>)), "int"), $.basicInterfaceValue(slices.Compare(($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>), ($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>)), "int"), $.basicInterfaceValue(slices.Compare($.arrayToSlice<string>(["a\xff"]), $.arrayToSlice<string>(["a\xc3\xa9"])), "int"))
	fmt.Println($.basicInterfaceValue(slices.CompareFunc(a, $.arrayToSlice<string>(["3", "1", "9"]), $.functionValue((x: number, s: string): number => {
		return strings.Compare((fmt.Sprint($.basicInterfaceValue(x, "int")) as string), s)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), "int"))
	fmt.Println(slices.EqualFunc(a, $.arrayToSlice<string>(["3"]), $.functionValue((x: number, s: string): boolean => {
		return true
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))))
	fmt.Println($.basicInterfaceValue(slices.Index(a, 1), "int"), $.basicInterfaceValue(slices.Index(a, 9), "int"), $.basicInterfaceValue(slices.Index(($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>), nan), "int"), $.basicInterfaceValue(slices.Index($.arrayToSlice<P>([new P(true, "a", 1), new P(true, "b", 2)]), new P(true, "b", 2)), "int"), $.basicInterfaceValue(slices.Index($.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), "a", $.basicInterfaceValue(1.0, "float64")]), $.basicInterfaceValue(1.0, "float64")), "int"), $.basicInterfaceValue(slices.Index($.arrayToSlice<number[]>([$.arrayValue([1, 2]), $.arrayValue([3, 4])]), $.arrayValue([3, 4])), "int"), $.basicInterfaceValue(slices.Index($.arrayToSlice<$.Complex>([$.complex(0, 1), $.complex(2, 0)]), $.complex(2, 0)), "int"), $.basicInterfaceValue(slices.Index($.arrayToSlice<bigint>([9223372036854775808n]), 9223372036854775808n), "int"))
	fmt.Println($.basicInterfaceValue(slices.IndexFunc(a, $.functionValue((x: number): boolean => {
		return x < 3
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))), "int"), slices.Contains(a, 2), slices.ContainsFunc(n, $.functionValue((_p0: number): boolean => {
		return true
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))))
	_try("cmp unhash", $.functionValue(() => {
		fmt.Println($.basicInterfaceValue(slices.Index($.arrayToSlice<any>([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), "int"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	fmt.Println(d(__goscriptStatic0(), slices.Clone(n)), d(__goscriptStatic0(), slices.Clone(e)), d(__goscriptStatic0(), slices.Clone(a)), $.cap(slices.Clone(a)) >= 5)
	fmt.Println(d(__goscriptStatic0(), slices.Compact(n, () => (0 as number))), d(__goscriptStatic0(), slices.Compact(e, () => (0 as number))), d(__goscriptStatic0(), slices.Compact($.arrayToSlice<number>([1, 1, 2, 2, 2, 1]), () => (0 as number))), d(__goscriptStatic1(), slices.Compact(($.typedSliceOf(Float64Array, [nan, nan, 1, 1]) as $.Slice<number>), () => (0 as number))))
	let c = $.arrayToSlice<P>([new P(true, "a", 1), new P(true, "A", 2), new P(true, "b", 3)])
	let c2 = (slices.CompactFunc(c, $.functionValue((x: P, y: P): boolean => {
		return strings.EqualFold(x.N, y.N)
	}, ({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)), () => (new P(true) as P)) as $.Slice<P>)
	fmt.Println($.interfaceValue(c, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.interfaceValue(c2, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.basicInterfaceValue($.sliceLen(c2), "int"), $.basicInterfaceValue($.cap(c2), "int"))
	fmt.Println($.basicInterfaceValue(slices.Max(a), "int"), $.basicInterfaceValue(slices.Min(a), "int"), $.basicInterfaceValue(slices.Max(($.typedSliceOf(Float64Array, [1, nan, 2]) as $.Slice<number>)), "float64"), $.basicInterfaceValue(slices.Min(($.typedSliceOf(Float64Array, [1, nan, 2]) as $.Slice<number>)), "float64"), slices.Max($.arrayToSlice<string>(["a", "\xc3\xa9", "\xff"])), $.basicInterfaceValue(slices.Min(($.typedSliceOf(Float64Array, [0, math.Copysign(0, -1)]) as $.Slice<number>)), "float64"))
	_try("max", $.functionValue(() => {
		slices.Max(n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("min", $.functionValue(() => {
		slices.Min(n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("maxf", $.functionValue(() => {
		slices.MaxFunc(n, $.syncFunction(cmp.Compare))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("minf", $.functionValue(() => {
		slices.MinFunc(n, $.syncFunction(cmp.Compare))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let ps = $.arrayToSlice<P>([new P(true, "x", 2), new P(true, "y", 5), new P(true, "z", 5), new P(true, "w", 2)])
	fmt.Println($.structInterfaceValue((slices.MaxFunc(ps, $.functionValue((a: P, b: P): number => {
		return cmp.Compare(a.A, b.A)
	}, ({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))).clone(), "main.P", "main.P"), $.structInterfaceValue((slices.MinFunc(ps, $.functionValue((a: P, b: P): number => {
		return cmp.Compare(a.A, b.A)
	}, ({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))).clone(), "main.P", "main.P"))
	let r = (slices.Clone(a) as $.Slice<number>)
	slices.Reverse(r)
	fmt.Println($.interfaceValue(r, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	slices.Reverse(n)
	fmt.Println(d(__goscriptStatic0(), slices.Concat()), d(__goscriptStatic0(), slices.Concat(n, n)), d(__goscriptStatic0(), slices.Concat(e)), d(__goscriptStatic0(), slices.Concat(a, n, r)), d(__goscriptStatic2(), (slices.Concat(($.arrayToSlice<number>([1]) as MyS), ($.arrayToSlice<number>([2]) as MyS)) as MyS)))
	fmt.Println(d(__goscriptStatic0(), slices.Repeat($.goSlice(a, undefined, 2), 3)), d(__goscriptStatic0(), slices.Repeat(a, 0)), d(__goscriptStatic0(), slices.Repeat(n, 3)))
	_try("rep-", $.functionValue(() => {
		slices.Repeat(a, -1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("repo", $.functionValue(() => {
		slices.Repeat(a, $.int("9223372036854775807", 64))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let x: $.Slice<number> = (slices.Clip($.makeSlice<number>(2, 10, "number")) as $.Slice<number>)
	fmt.Println($.basicInterfaceValue($.sliceLen(x), "int"), $.basicInterfaceValue($.cap(x), "int"), d(__goscriptStatic0(), slices.Clip(n)))
	x = (slices.Grow(n, 0, () => (0 as number)) as $.Slice<number>)
	fmt.Println(d(__goscriptStatic0(), x))
	x = (slices.Grow(a, 10, () => (0 as number)) as $.Slice<number>)
	fmt.Println($.basicInterfaceValue($.sliceLen(x), "int"), ($.cap(x) - $.sliceLen(x)) >= 10, d(__goscriptStatic0(), slices.Grow(n, 5, () => (0 as number))))
	_try("grow-", $.functionValue(() => {
		slices.Grow(a, -1, () => (0 as number))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	fmt.Println(slices.Equal(($.arrayToSlice<number>([1]) as MyS), ($.arrayToSlice<number>([1]) as MyS)), (fmt.Sprintf("%T", $.interfaceValue(slices.Clone(($.arrayToSlice<number>([1]) as MyS)), "main.MyS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.MyS"))) as string), (fmt.Sprintf("%T", $.interfaceValue(slices.Insert(($.arrayToSlice<number>([1]) as MyS), 0, 2), "main.MyS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.MyS"))) as string))
}

export function testInsert(): void {
	let ni: $.Slice<number> = null! as $.Slice<number>
	let a = $.arrayToSlice<number>([1, 2, 3, 4])
	fmt.Println(d(__goscriptStatic0(), slices.Insert(a, 2, 9, 8)), $.interfaceValue(a, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), d(__goscriptStatic0(), slices.Insert(ni, 0)), d(__goscriptStatic0(), slices.Insert(ni, 0, 1)), d(__goscriptStatic0(), slices.Insert(a, 4, 5)), d(__goscriptStatic0(), slices.Insert(a, 0)))
	_try("ins5", $.functionValue(() => {
		slices.Insert(a, 5, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("ins5n", $.functionValue(() => {
		slices.Insert(a, 5)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("ins-1", $.functionValue(() => {
		slices.Insert(a, -1, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let b: $.Slice<number> = $.makeSlice<number>(4, 10, "number")
	$.copy(b, a)
	let c: $.Slice<number> = (slices.Insert(b, 1, ...($.goSlice(b, 2, 4) ?? [])) as $.Slice<number>)
	fmt.Println($.interfaceValue(b, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.goSlice(b, undefined, 6), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	b = $.makeSlice<number>(4, 10, "number")
	$.copy(b, a)
	c = (slices.Insert(b, 1, ...($.goSlice(b, 0, 3) ?? [])) as $.Slice<number>)
	fmt.Println($.interfaceValue(b, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	b = $.makeSlice<number>(4, 10, "number")
	$.copy(b, a)
	c = (slices.Insert(b, 0, ...(b ?? [])) as $.Slice<number>)
	fmt.Println($.interfaceValue(b, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	b = $.makeSlice<number>(4, 10, "number")
	$.copy(b, a)
	c = (slices.Insert(b, 2, ...($.goSlice(b, 2, 4) ?? [])) as $.Slice<number>)
	fmt.Println($.interfaceValue(b, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	b = $.makeSlice<number>(4, 10, "number")
	$.copy(b, a)
	c = (slices.Insert(b, 3, ...($.goSlice(b, 0, 1) ?? [])) as $.Slice<number>)
	fmt.Println($.interfaceValue(b, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	let dl = $.arrayToSlice<number>([0, 1, 2, 3, 4, 5])
	let e = (slices.Delete(dl, 1, 3, () => (0 as number)) as $.Slice<number>)
	fmt.Println($.interfaceValue(dl, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(e, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue($.sliceLen(e), "int"), $.basicInterfaceValue($.cap(e), "int"))
	fmt.Println($.interfaceValue(slices.Delete(dl, 2, 2, () => (0 as number)), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(dl, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	_try("del", $.functionValue(() => {
		slices.Delete(dl, 3, 2, () => (0 as number))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("del2", $.functionValue(() => {
		slices.Delete(dl, 0, 7, () => (0 as number))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("del3", $.functionValue(() => {
		slices.Delete(dl, -1, 2, () => (0 as number))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("del4", $.functionValue(() => {
		slices.Delete(dl, 7, 7, () => (0 as number))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("del5", $.functionValue(() => {
		fmt.Println(d(__goscriptStatic0(), slices.Delete(ni, 0, 0, () => (0 as number))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let ps = $.arrayToSlice<P | $.VarRef<P> | null>([new P(false, "a", 1), new P(false, "b", 2), new P(false, "c", 3)])
	let ps2 = (slices.DeleteFunc(ps, $.functionValue((p: P | $.VarRef<P> | null): boolean => {
		return $.pointerValue<P>(p).A == 2
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("main.P")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)), () => (null! as P | $.VarRef<P> | null as P | $.VarRef<P> | null)) as $.Slice<P | $.VarRef<P> | null>)
	fmt.Println($.basicInterfaceValue($.sliceLen(ps2), "int"), $.plainSliceIndex(ps!, 2) == null, $.pointerValue<P>($.plainSliceIndex(ps2!, 1)).N)
	let vs = $.arrayToSlice<P>([new P(true, "a", 1), new P(true, "b", 2), new P(true, "c", 3)])
	let vs2 = (slices.DeleteFunc(vs, $.functionValue((p: P): boolean => {
		return p.A < 3
	}, ({ kind: $.TypeKind.Function, params: ["main.P"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)), () => (new P(true) as P)) as $.Slice<P>)
	fmt.Println($.interfaceValue(vs, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.interfaceValue(vs2, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), d(__goscriptStatic0(), slices.DeleteFunc(ni, $.functionValue((_p0: number): boolean => {
		return true
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)), () => (0 as number))))
	let rp: $.Slice<number> = $.arrayToSlice<number>([0, 1, 2, 3, 4, 5])
	fmt.Println($.interfaceValue(slices.Replace(rp, 1, 3, 9), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(rp, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	rp = $.arrayToSlice<number>([0, 1, 2, 3, 4, 5])
	fmt.Println($.interfaceValue(slices.Replace(rp, 1, 3, 9, 8, 7, 6), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(rp, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	rp = $.appendValues($.makeSlice<number>(0, 20, "number"), undefined, 0, 1, 2, 3, 4, 5)
	fmt.Println($.interfaceValue(slices.Replace(rp, 1, 2, ...($.goSlice(rp, 2, 5) ?? [])), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(rp, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	rp = $.appendValues($.makeSlice<number>(0, 20, "number"), undefined, 0, 1, 2, 3, 4, 5)
	fmt.Println($.interfaceValue(slices.Replace(rp, 1, 1, ...($.goSlice(rp, 0, 3) ?? [])), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(rp, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	rp = $.appendValues($.makeSlice<number>(0, 20, "number"), undefined, 0, 1, 2, 3, 4, 5)
	fmt.Println($.interfaceValue(slices.Replace(rp, 2, 4, ...($.goSlice(rp, 1, 3) ?? [])), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(slices.Replace(rp, 0, 6), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(rp, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	rp = $.appendValues($.makeSlice<number>(0, 20, "number"), undefined, 0, 1, 2, 3, 4, 5)
	fmt.Println($.interfaceValue(slices.Replace(rp, 2, 3, ...($.goSlice(rp, 1, 5) ?? [])), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(rp, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	_try("repl", $.functionValue(() => {
		slices.Replace(rp, 3, 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("repl2", $.functionValue(() => {
		slices.Replace(rp, 3, 9, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("repl3", $.functionValue(() => {
		slices.Replace(rp, 9, 9)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let bs = new Uint8Array([104, 101, 108, 108, 111])
	fmt.Printf("%s %s\n", $.interfaceValue(slices.Insert(bs, 1, 88, 89), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(slices.Replace(bs, 0, 2, ...(new Uint8Array([90, 90, 90, 90]) ?? [])), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	let st = $.arrayToSlice<P>([new P(true, "a", 1), new P(true, "b", 2)])
	let _in = (slices.Insert(st, 1, new P(true, "n", 0)) as $.Slice<P>)
	$.plainSliceIndex(_in!, 0).A = 50
	fmt.Println($.interfaceValue(st, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.interfaceValue(_in, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")))
	let cl = (slices.Clone(st) as $.Slice<P>)
	$.plainSliceIndex(cl!, 0).A = 7
	fmt.Println($.interfaceValue(st, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.interfaceValue(cl, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")))
}

export async function testSort(): globalThis.Promise<void> {
	let ni: $.Slice<number> = null! as $.Slice<number>
	let f = ($.typedSliceOf(Float64Array, [3, nan, -1, math.Inf(1), nan, math.Inf(-1), 0]) as $.Slice<number>)
	fmt.Println(slices.IsSorted(f))
	slices.Sort(f)
	fmt.Println($.interfaceValue(f, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), slices.IsSorted(f))
	let [i, ok] = slices.BinarySearch(f, nan)
	fmt.Println($.basicInterfaceValue(i, "int"), ok)
	let __goscriptTuple0: any = slices.BinarySearch(f, 0.5)
	i = __goscriptTuple0[0]
	ok = __goscriptTuple0[1]
	fmt.Println($.basicInterfaceValue(i, "int"), ok)
	let s = $.arrayToSlice<string>(["b", "a", "\xff", "\xc3\xa9", "ab", ""])
	slices.Sort(s)
	fmt.Printf("%q\n", $.interfaceValue(s, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))
	let u = $.arrayToSlice<bigint>([9223372036854775808n, 5n, 18446744073709551615n, 0n])
	slices.Sort(u)
	fmt.Println($.interfaceValue(u, "[]uint64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint64"))), $.basicInterfaceValue(slices.Max(u), "uint64"), $.basicInterfaceValue(slices.Min(u), "uint64"))
	let i64 = $.arrayToSlice<bigint>([-9223372036854775808n, 5n, 9223372036854775807n, -1n])
	slices.Sort(i64)
	fmt.Println($.interfaceValue(i64, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64"))))
	let ps = $.arrayToSlice<P>([new P(true, "x", 2), new P(true, "y", 5), new P(true, "z", 5), new P(true, "w", 2), new P(true, "q", 1)])
	slices.SortStableFunc(ps, $.functionValue((a: P, b: P): number => {
		return cmp.Compare(b.A, a.A)
	}, ({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))
	fmt.Println($.interfaceValue(ps, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), slices.IsSortedFunc(ps, $.functionValue((a: P, b: P): number => {
		return cmp.Compare(b.A, a.A)
	}, ({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))))
	let __goscriptTuple1: any = slices.BinarySearchFunc(ps, 2, $.functionValue((p: P, k: number): number => {
		return cmp.Compare(k, p.A)
	}, ({ kind: $.TypeKind.Function, params: ["main.P", /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))
	i = __goscriptTuple1[0]
	ok = __goscriptTuple1[1]
	fmt.Println($.basicInterfaceValue(i, "int"), ok)
	let __goscriptTuple2: any = slices.BinarySearch(ni, 2)
	i = __goscriptTuple2[0]
	ok = __goscriptTuple2[1]
	fmt.Println($.basicInterfaceValue(i, "int"), ok)
	let __goscriptTuple3: any = slices.BinarySearch($.arrayToSlice<number>([1, 2, 2, 2, 3]), 2)
	i = __goscriptTuple3[0]
	ok = __goscriptTuple3[1]
	fmt.Println($.basicInterfaceValue(i, "int"), ok)
	fmt.Println($.interfaceValue(slices.Sorted(maps.Keys($.makeMap<string, number>([["b", 1], ["a", 2]]))), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(await slices.SortedFunc(slices.Values($.arrayToSlice<number>([1, 3, 2])), $.functionValue((a: number, b: number): number => {
		return b - a
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(await slices.SortedStableFunc(slices.Values(ps), $.functionValue((a: P, b: P): number => {
		return 0
	}, ({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), "[]main.P", /* @__PURE__ */ $.sliceType("main.P")))
	fmt.Println(d(__goscriptStatic0(), slices.Sorted(slices.Values(ni))), d(__goscriptStatic0(), slices.Collect(slices.Values($.arrayToSlice<number>([])))), d(__goscriptStatic0(), slices.AppendSeq($.arrayToSlice<number>([1]), slices.Values($.arrayToSlice<number>([2, 3])))), d(__goscriptStatic0(), slices.AppendSeq(ni, slices.Values(ni))))
}

export async function main(): globalThis.Promise<void> {
	testBasic()
	testInsert()
	await testSort()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.MyS"), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
