// Generated file based on package_import_iter_pull_sync_seq.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as iter from "@goscript/iter/index.js"
import * as maps from "@goscript/maps/index.js"
import * as slices from "@goscript/slices/index.js"

export class point {
	public declare x: number

	public declare y: number

	constructor(__goscriptValue?: boolean, x$?: number, y$?: number) {
		this.x = x$ ?? 0
		this.y = y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.x, this.y)
	}

	public __goscriptAssign(source: point): this {
		this.x = source.x
		this.y = source.y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		[],
		point,
		() => [{ name: "x", key: "x", type: /* @__PURE__ */ $.basicType("int") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function numbers(n: number): iter.Seq<number> | null {
	return $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		for (let __goscriptRangeCount0 = n, i = 0; i < __goscriptRangeCount0; i++) {
			if (!(__goscriptAwait = _yield!(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				return
			}
		}
	}, __goscriptStatic0())
}

export function points(n: number): iter.Seq2<string, point> | null {
	return $.functionValue(async (_yield: ((_p0: string, _p1: point) => boolean | globalThis.Promise<boolean>) | null) => {
		let names = $.arrayToSlice<string>(["a", "b", "c"])
		for (let __goscriptRangeCount1 = n, i = 0; i < __goscriptRangeCount1; i++) {
			if (!(__goscriptAwait = _yield!($.plainSliceIndex(names!, i), new point(true, i, i * 10)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				return
			}
		}
	}, __goscriptStatic1())
}

export async function words(_yield: ((_p0: string) => boolean | globalThis.Promise<boolean>) | null): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["b", "a"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let w = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		if (!(__goscriptAwait = _yield!(w), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			return
		}
	}
}

export function sortedKeys(m: globalThis.Map<string, number> | null): string {
	let out = ""
	for (let __goscriptRangeTarget1 = slices.Sorted(maps.Keys(m)), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let k = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		out += k
	}
	return out
}

export async function sum(seq: ((_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null): globalThis.Promise<number> {
	let total = 0
	let __goscriptRangeReturn0 = false
	let __goscriptRangeReturnValue0: number | undefined
	;await (async () => {
		await seq!(async (v) => {
			total += v
			return true
		})
	})()
	if (__goscriptRangeReturn0) {
		return __goscriptRangeReturnValue0!
	}
	return total
}

export async function pullAll(seq: ((_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null): globalThis.Promise<$.Slice<number>> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let __goscriptTuple0: any = iter.Pull(__goscriptStatic2(), seq)
		let next: (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null = (__goscriptTuple0[0] as (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null)
		let stop: (() => void) | null = __goscriptTuple0[1]
		const __goscriptDeferCallee0 = stop
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee0!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let out: $.Slice<number> = null! as $.Slice<number>
		while (true) {
			let [v, ok] = ((__goscriptAwait = next!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean])
			if (!ok) {
				return out
			}
			out = $.appendOne(out, v)
		}
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return null! as $.Slice<number>
}

export async function zip(a: ((_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null, b: ((_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null): globalThis.Promise<$.Slice<number[]>> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let __goscriptTuple1: any = iter.Pull(__goscriptStatic2(), a)
		let nextA: (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null = (__goscriptTuple1[0] as (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null)
		let stopA: (() => void) | null = __goscriptTuple1[1]
		const __goscriptDeferCallee1 = stopA
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee1!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let __goscriptTuple2: any = iter.Pull(__goscriptStatic2(), b)
		let nextB: (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null = (__goscriptTuple2[0] as (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null)
		let stopB: (() => void) | null = __goscriptTuple2[1]
		const __goscriptDeferCallee2 = stopB
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee2!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let out: $.Slice<number[]> = null! as $.Slice<number[]>
		while (true) {
			let [va, okA] = ((__goscriptAwait = nextA!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean])
			let [vb, okB] = ((__goscriptAwait = nextB!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean])
			if (!okA || !okB) {
				return out
			}
			out = $.appendOne(out, $.arrayValue([va, vb]))
		}
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return null! as $.Slice<number[]>
}

export async function main(): globalThis.Promise<void> {
	// A pulled sequence returns its values in order.
	for (let __goscriptRangeTarget2 = await pullAll(numbers(4)), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as number)
		await $.println("pulled:", v)
	}
	await $.println("sum:", await sum(numbers(4)))
	for (let __goscriptRangeTarget3 = await zip(numbers(3), numbers(5)), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let pair = $.cloneArrayValue((__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as number[]))
		await $.println("zip:", pair[0], pair[1])
	}

	// Collecting a sequence that suspends at yield waits for it.
	await $.println("collect:", $.sliceLen(await slices.Collect(numbers(3))))
	await $.println("sorted:", $.plainSliceIndex((await slices.Sorted(numbers(3)))!, 2))
	await $.println("append:", $.sliceLen(await slices.AppendSeq($.arrayToSlice<number>([9]), numbers(2))))
	let m = (await maps.Collect(points(3)) as globalThis.Map<string, point> | null)
	await $.println("map:", $.len(m), $.mapGet<string, point, point>(m, "c", new point(true))[0].y)
	await maps.Insert(m, points(1))
	await $.println("insert:", $.len(m))
	let sortedWords = (await slices.Sorted(words) as $.Slice<string>)
	await $.println("words:", $.plainSliceIndex(sortedWords!, 0), $.plainSliceIndex(sortedWords!, 1))
	await $.println("keys:", sortedKeys($.makeMap<string, number>([["b", 1], ["a", 2]])))

	// Pull2 returns zero values of its element types at the end.
	let __goscriptTuple3: any = iter.Pull2(__goscriptStatic3(), points(2))
	let next: (() => [string, point, boolean] | globalThis.Promise<[string, point, boolean]>) | null = (__goscriptTuple3[0] as (() => [string, point, boolean] | globalThis.Promise<[string, point, boolean]>) | null)
	let stop: (() => void) | null = __goscriptTuple3[1]
	while (true) {
		let [name, p, ok] = ((__goscriptAwait = next!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [string, point, boolean])
		await $.println("point:", name, p.x, p.y, ok)
		if (!ok) {
			break
		}
	}
	void (__goscriptAwait = stop!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)

	// An explicit instantiation and a function value of Pull work too.
	let __goscriptTuple4: any = iter.Pull(__goscriptStatic2(), numbers(2))
	let nextInt: (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null = (__goscriptTuple4[0] as (() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null)
	let stopInt: (() => void) | null = __goscriptTuple4[1]
	let [v, ok] = ((__goscriptAwait = nextInt!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean])
	await $.println("explicit:", v, ok)
	void (__goscriptAwait = stopInt!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let pull: ((seq: ((_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null) => [(() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null, (() => void) | null] | globalThis.Promise<[(() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null, (() => void) | null]>) | null = $.functionValue((seq: iter.Seq<any> | null): [(() => [any, boolean] | globalThis.Promise<[any, boolean]>) | null, (() => void) | null] => iter.Pull(__goscriptStatic2(), seq), __goscriptStatic4())
	let [nextValue, stopValue] = (pull!(numbers(2)) as [(() => [number, boolean] | globalThis.Promise<[number, boolean]>) | null, (() => void) | null])
	let __goscriptTuple5: any = ((__goscriptAwait = nextValue!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean])
	v = __goscriptTuple5[0]
	ok = __goscriptTuple5[1]
	await $.println("value:", v, ok)
	void (__goscriptAwait = stopValue!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let __goscriptTuple6: any = ((__goscriptAwait = nextValue!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, boolean])
	ok = __goscriptTuple6[1]
	await $.println("value after stop:", ok)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), "main.point"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, V: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: { type: "main.point", zero: () => new point(true) }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)], results: [({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
