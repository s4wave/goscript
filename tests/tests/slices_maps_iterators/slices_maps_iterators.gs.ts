// Generated file based on slices_maps_iterators.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as cmp from "@goscript/cmp/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as iter from "@goscript/iter/index.js"
import * as maps from "@goscript/maps/index.js"
import * as math from "@goscript/math/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as slices from "@goscript/slices/index.js"
import "@goscript/runtime/index.js"

export type MyS = $.Slice<number>

$.registerNamedType("main.MyS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export type MyM = globalThis.Map<string, number> | null

$.registerNamedType("main.MyM", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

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

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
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
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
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

export async function testIter(): globalThis.Promise<void> {
	let ni: $.Slice<number> = null! as $.Slice<number>
	let a = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	let __goscriptRangeReturn0 = false
	;await (async () => {
		await slices.All(a)!(async (i, v) => {
			if (i == 2) {
				return true
			}
			if (i == 4) {
				return false
			}
			fmt.Print($.basicInterfaceValue(i, "int"), $.basicInterfaceValue(v, "int"), " ")
			return true
		})
	})()
	if (__goscriptRangeReturn0) {
		return
	}
	let __goscriptRangeReturn1 = false
	;await (async () => {
		await slices.Backward(a)!(async (i, v) => {
			fmt.Print($.basicInterfaceValue(i, "int"), $.basicInterfaceValue(v, "int"), " ")
			return true
		})
	})()
	if (__goscriptRangeReturn1) {
		return
	}
	let __goscriptRangeReturn2 = false
	;await (async () => {
		await slices.Chunk(a, 2)!(async (c) => {
			fmt.Print($.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue($.sliceLen(c), "int"), $.basicInterfaceValue($.cap(c), "int"), " ")
			return true
		})
	})()
	if (__goscriptRangeReturn2) {
		return
	}
	let __goscriptRangeReturn3 = false
	;await (async () => {
		await slices.Chunk(ni, 2)!(async (c) => {
			fmt.Print("no", $.interfaceValue(c, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
			return true
		})
	})()
	if (__goscriptRangeReturn3) {
		return
	}
	fmt.Println()
	await _try("chunk0", $.functionValue(() => {
		slices.Chunk(a, 0)
	}, __goscriptStatic0()))
	let __goscriptTuple0: any = iter.Pull(__goscriptStatic1(), slices.Values(a))
	let next: (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null = (__goscriptTuple0[0] as (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null)
	let stop: (() => void) | null = __goscriptTuple0[1]
	fmt.Println(...(await (async () => { const __goscriptTupleArg0 = ((__goscriptAwait = next!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean]); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), __goscriptTupleArg0[1]] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg1 = ((__goscriptAwait = next!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean]); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int"), __goscriptTupleArg1[1]] as [any, any] })()))
	void (__goscriptAwait = stop!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	fmt.Println(...(await (async () => { const __goscriptTupleArg2 = ((__goscriptAwait = next!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean]); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "int"), __goscriptTupleArg2[1]] as [any, any] })()))
	let ps = $.arrayToSlice<P>([new P(true, "a", 1), new P(true, "b", 2)])
	let __goscriptRangeReturn4 = false
	;await (async () => {
		await slices.All(ps)!(async (__goscriptRange4_0, p) => {
			p.A = 9
			return true
		})
	})()
	if (__goscriptRangeReturn4) {
		return
	}
	let __goscriptRangeReturn5 = false
	;await (async () => {
		await slices.Values(ps)!(async (p) => {
			p.A = 9
			return true
		})
	})()
	if (__goscriptRangeReturn5) {
		return
	}
	fmt.Println($.interfaceValue(ps, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")))
	let __goscriptRangeReturn6 = false
	;await (async () => {
		await slices.All(a)!(async (i, __goscriptRange6_1) => {
			$.sliceElems(a!)[$.sliceSlot(a!, 4)] = 100
			if (i == 4) {
				fmt.Println($.basicInterfaceValue($.plainSliceIndex(a!, i), "int"))
			}
			return true
		})
	})()
	if (__goscriptRangeReturn6) {
		return
	}
	let cc = (slices.Collect(slices.Chunk(a, 3)) as $.Slice<$.Slice<number>>)
	fmt.Println($.interfaceValue(cc, "[][]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), $.basicInterfaceValue($.sliceLen(cc), "int"))
	$.sliceElems($.plainSliceIndex(cc!, 0)!)[$.sliceSlot($.plainSliceIndex(cc!, 0)!, 0)] = 77
	fmt.Println($.interfaceValue(a, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
}

export async function testMaps(): globalThis.Promise<void> {
	let n: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
	let e = $.makeMap<string, number>([])
	let m = $.makeMap<string, number>([["a", 1], ["b", 2], ["c", 3]])
	fmt.Println(maps.Clone(n) == null, maps.Clone(e) == null, $.interfaceValue(maps.Clone(m), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), maps.Equal(n, e), maps.Equal(m, maps.Clone(m)), maps.Equal(m, e))
	fmt.Println(maps.Equal($.makeMap<number, number>([[1, nan]]), $.makeMap<number, number>([[1, nan]])), maps.Equal($.makeMap<number, number>([[nan, 1]]), $.makeMap<number, number>([[nan, 1]])))
	let c = (maps.Clone(m) as globalThis.Map<string, number> | null)
	$.mapSet(c, "a", 9)
	$.deleteMapEntry(c, "b")
	fmt.Println($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	fmt.Println(maps.EqualFunc(m, $.makeMap<string, string>([["a", "1"], ["b", "2"], ["c", "3"]]), $.functionValue((x: number, s: string): boolean => {
		return $.stringEqual((fmt.Sprint($.basicInterfaceValue(x, "int")) as string), s)
	}, __goscriptStatic2())))
	maps.Copy(c, $.makeMap<string, number>([["z", 26], ["a", 0]]))
	fmt.Println($.interfaceValue(c, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	maps.Copy(n, e)
	await _try("copynil", $.functionValue(() => {
		maps.Copy(n, m)
	}, __goscriptStatic0()))
	maps.DeleteFunc(c, $.functionValue((k: string, v: number): boolean => {
		return (v == 0) || ($.stringEqual(k, "z"))
	}, __goscriptStatic3()))
	maps.DeleteFunc(n, $.functionValue((k: string, v: number): boolean => {
		return true
	}, __goscriptStatic3()))
	fmt.Println($.interfaceValue(c, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	fmt.Println($.interfaceValue(slices.Sorted(maps.Keys(m)), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(slices.Sorted(maps.Values(m)), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue($.sliceLen(slices.Collect(maps.Keys(n))), "int"))
	fmt.Println($.interfaceValue(maps.Collect(slices.All($.arrayToSlice<string>(["x", "y"]))), "map[int]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string"))), maps.Collect(maps.All(n)) == null)
	maps.Insert(e, maps.All(m))
	fmt.Println($.interfaceValue(e, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	await _try("insnil", $.functionValue(() => {
		maps.Insert(n, maps.All(m))
	}, __goscriptStatic0()))
	let k = $.makeMap<P, P>([[new P(true, "a", 1), new P(true, "b", 2)]])
	let k2 = (maps.Clone(k) as globalThis.Map<P, P> | null)
	$.mapSet(k2, new P(true, "a", 1), new P(true, "c", 3))
	fmt.Println($.interfaceValue(k, "map[main.P]main.P", /* @__PURE__ */ $.mapType("main.P", "main.P")), $.interfaceValue(k2, "map[main.P]main.P", /* @__PURE__ */ $.mapType("main.P", "main.P")), maps.Equal(k, $.makeMap<P, P>([[new P(true, "a", 1), new P(true, "b", 2)]])))
	let ki = $.makeMap<any, $.Slice<number>>([[$.basicInterfaceValue(1, "int"), $.arrayToSlice<number>([1])], ["a", $.arrayToSlice<number>([2])], [$.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), $.arrayToSlice<number>([3])]])
	let k3 = (maps.Clone(ki) as globalThis.Map<any, $.Slice<number>> | null)
	$.indexRef($.mapGet<any, $.Slice<number>, $.Slice<number>>(k3, "a", null)[0]!, 0).value = 5
	fmt.Println($.interfaceValue($.mapGet<any, $.Slice<number>, $.Slice<number>>(ki, "a", null)[0], "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.mapGet<any, $.Slice<number>, $.Slice<number>>(k3, $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), null)[0], "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue($.len(k3), "int"))
	fmt.Println(maps.EqualFunc(ki, k3, $.functionValue((a: $.Slice<number>, b: $.Slice<number>): boolean => {
		return slices.Equal(a, b)
	}, __goscriptStatic4())))
	let mm: MyM = maps.Clone($.makeMap<string, number>([["q", 1]]))
	fmt.Printf("%T %v\n", $.interfaceValue(mm, "main.MyM", "main.MyM"), $.interfaceValue(mm, "main.MyM", "main.MyM"))
	let __goscriptRangeReturn7 = false
	;await (async () => {
		await maps.All(m)!(async (k, v) => {
			if ($.stringEqual(k, "a")) {
				$.deleteMapEntry(m, "b")
				$.deleteMapEntry(m, "c")
			}
			v
			return true
		})
	})()
	if (__goscriptRangeReturn7) {
		return
	}
	let mu = $.makeMap<bigint, bigint>([[9223372036854775808n, -1n]])
	fmt.Println($.interfaceValue(maps.Clone(mu), "map[uint64]int64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("uint64"), /* @__PURE__ */ $.basicType("int64"))), $.interfaceValue(slices.Collect(maps.Keys(mu)), "[]uint64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint64"))), maps.Equal(mu, $.makeMap<bigint, bigint>([[9223372036854775808n, -1n]])))
	let __goscriptRangeReturn8 = false
	;await (async () => {
		await maps.Keys($.makeMap<string, number>([["only", 1]]))!(async (k) => {
			fmt.Println(k)
			return true
		})
	})()
	if (__goscriptRangeReturn8) {
		return
	}
	let ks = (await slices.SortedFunc(maps.Keys(k), $.functionValue((a: P, b: P): number => {
		return cmp.Compare(a.A, b.A)
	}, __goscriptStatic5())) as $.Slice<P>)
	fmt.Println($.interfaceValue(ks, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")))
}

export async function main(): globalThis.Promise<void> {
	await testIter()
	await testMaps()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: ["main.P", "main.P"], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
