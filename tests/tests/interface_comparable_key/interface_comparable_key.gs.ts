// Generated file based on interface_comparable_key.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as sync from "@goscript/sync/index.js"

export type ref = {
	Key(): any
}

$.registerInterfaceType(
	"main.ref",
	null,
	() => [$.methodSignature("Key", [], [{ kind: $.TypeKind.Interface, methods: [] }])]
);

export type valueHash = Uint8Array

$.registerNamedType("main.valueHash", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4));

$.registerNamedValueType(
	"main.valueHash",
	{Key: (receiver: any) => (valueHash_Key as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Key", [], [{ kind: $.TypeKind.Interface, methods: [] }])]
);

$.registerNamedValueType(
	"*main.valueHash",
	{Key: (receiver: any) => (valueHash_Key as any)($.pointerValue(receiver))},
	[$.methodSignature("Key", [], [{ kind: $.TypeKind.Interface, methods: [] }])]
);

export type count = number

export type box = any[]

$.registerNamedType("main.box", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1));

$.registerNamedValueType(
	"main.box",
	{M: (receiver: any) => (box_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("M")]
);

$.registerNamedValueType(
	"*main.box",
	{M: (receiver: any) => (box_M as any)($.pointerValue(receiver))},
	[$.methodSignature("M")]
);

export type vector = number[]

$.registerNamedType("main.vector", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2));

$.registerNamedValueType(
	"main.vector",
	{M: (receiver: any) => (vector_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("M")]
);

$.registerNamedValueType(
	"*main.vector",
	{M: (receiver: any) => (vector_M as any)($.pointerValue(receiver))},
	[$.methodSignature("M")]
);

export type celsius = number

$.registerNamedValueType(
	"main.celsius",
	{M: (receiver: any) => (celsius_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("M")]
);

$.registerNamedValueType(
	"*main.celsius",
	{M: (receiver: any) => (celsius_M as any)($.pointerValue(receiver))},
	[$.methodSignature("M")]
);

export type wave = $.Complex

export type ratio = number

export type label = string

export type flag = boolean

export type action = (() => void) | null

export type table = globalThis.Map<string, number> | null

$.registerNamedType("main.table", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export type sheet = globalThis.Map<string, number> | null

$.registerNamedType("main.sheet", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export type pair = number[]

$.registerNamedType("main.pair", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2));

export type couple = number[]

$.registerNamedType("main.couple", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2));

export type tally = number

export type counter = number

$.registerNamedValueType(
	"*main.counter",
	{Get: (receiver: any) => (counter_Get as any)(receiver)},
	[$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])]
);

export type getter = {
	Get(): number
}

$.registerInterfaceType(
	"main.getter",
	null,
	() => [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])]
);

export type handle = $.VarRef<number> | null

export type pipe = $.Channel<number> | null

export class holder {
	public declare v: any

	constructor(__goscriptValue?: boolean, v$?: any) {
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.v)
	}

	public __goscriptAssign(source: holder): this {
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [/* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/interface_comparable_key" })]
	)
}

export class loop {
	public declare next: loop | $.VarRef<loop> | null

	public declare v: any

	constructor(__goscriptValue?: boolean, next$?: loop | $.VarRef<loop> | null, v$?: any) {
		this.next = next$ ?? (null! as loop | $.VarRef<loop> | null)
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): loop {
		return new loop(true, this.next, this.v)
	}

	public __goscriptAssign(source: loop): this {
		this.next = source.next
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.loop",
		() => new loop(),
		[],
		loop,
		() => [/* @__PURE__ */ $.structField("next", /* @__PURE__ */ $.pointerType("main.loop"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/interface_comparable_key" }), /* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/interface_comparable_key" })]
	)
}

export function box_M(recv: box): void {
}

export function vector_M(recv: vector): void {
}

export function celsius_M(recv: celsius): void {
}

export function valueHash_Key(h: valueHash): any {
	return $.namedValueInterfaceValue<any>(h, "main.valueHash", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export function sameKey(a: ref | null, b: ref | null): boolean {
	return $.comparableEqual((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<ref, null>) : $.pointerValue<Exclude<ref, null>>(a)).Key(), (b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<ref, null>) : $.pointerValue<Exclude<ref, null>>(b)).Key())
}

export function differentKey(a: ref | null, b: ref | null): boolean {
	return !$.comparableEqual((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<ref, null>) : $.pointerValue<Exclude<ref, null>>(a)).Key(), (b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<ref, null>) : $.pointerValue<Exclude<ref, null>>(b)).Key())
}

export async function _catch(fn: (() => void) | null): globalThis.Promise<string> {
	let msg = ""
	const __defer = new $.DisposableStack()
	try {
		msg = "none"
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					msg = ($.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>(r, "error")).Error() as string)
				}
			}
		})() })
		void (__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await __defer.dispose()
		return msg
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return msg
}

export async function main(): globalThis.Promise<void> {
	let a = $.arrayValue(new Uint8Array([0, 7, 0, 0]))
	let b = $.arrayValue(new Uint8Array([0, 7, 0, 0]))
	let c = $.arrayValue(new Uint8Array([0, 0, 7, 0]))

	await $.println("same:", sameKey($.namedValueInterfaceValue<ref | null>(a, "main.valueHash", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()), $.namedValueInterfaceValue<ref | null>(b, "main.valueHash", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())))
	await $.println("different:", differentKey($.namedValueInterfaceValue<ref | null>(a, "main.valueHash", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()), $.namedValueInterfaceValue<ref | null>(c, "main.valueHash", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())))

	// Interfaces holding the same uncomparable dynamic type panic when
	// compared, even with themselves, and cannot be map keys.
	let x: any = $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	let s: any = "s"
	await $.println("self:", await _catch($.functionValue(async () => {
		await $.println($.comparableEqual(x, x))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("mixed:", await _catch($.functionValue(async () => {
		await $.println($.comparableEqual(x, s))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	let e1: any = $.interfaceValue($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1))
	let e2: any = $.interfaceValue($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1))
	await $.println("array:", await _catch($.functionValue(async () => {
		await $.println($.comparableEqual(e1, e2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	let m = $.makeMap<any, number>([])
	await $.println("map set:", await _catch($.functionValue(() => {
		$.mapSet(m, x, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("map get:", await _catch($.functionValue(() => {
		$.mapGet<any, number, number>(m, x, 0)[0]
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("map delete:", await _catch($.functionValue(() => {
		$.deleteMapEntry(m, x)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	let nilMap: globalThis.Map<any, number> | null = null! as globalThis.Map<any, number> | null
	await $.println("nil map get:", await _catch($.functionValue(() => {
		$.mapGet<any, number, number>(nilMap, x, 0)[0]
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("map len:", $.len(m))
	await valueKeys()
	await unhashableKeys()
	await nanKeys()
	await nanPointers()
	await nilFunctions()
	await reflectedFunctions()
	await reflectedNils()
	await unhashableNils()
}

export async function unhashableKeys(): globalThis.Promise<void> {
	let keys = $.arrayToSlice<any>([$.interfaceValue($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.namedValueInterfaceValue<any>($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), $.namedValueInterfaceValue<any>($.arrayValue([$.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), $.namedValueInterfaceValue<any>($.arrayValue([$.interfaceValue($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), $.namedValueInterfaceValue<any>($.arrayValue([$.namedValueInterfaceValue<any>($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), $.structInterfaceValue(new holder(true, $.namedValueInterfaceValue<any>($.arrayValue([$.interfaceValue($.arrayToSlice<string>(["a"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())), "main.holder", "main.holder"), $.interfaceValue($.arrayValue([$.basicInterfaceValue(1, "int"), $.namedValueInterfaceValue<any>($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))])
	for (let __goscriptRangeTarget0 = keys, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let k = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as any)
		let m = $.makeMap<any, number>([])
		let s = $.varRef($.markAsStructValue(new sync.Map()))
		await $.println(i, "set:", await _catch($.functionValue(() => {
			$.mapSet(m, k, 1)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "get:", await _catch($.functionValue(() => {
			$.mapGet<any, number, number>(m, k, 0)[0]
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "delete:", await _catch($.functionValue(() => {
			$.deleteMapEntry(m, k)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "store:", await _catch($.functionValue(() => {
			s.value.Store(k, $.basicInterfaceValue(1, "int"))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "load:", await _catch($.functionValue(() => {
			s.value.Load(k)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "equal:", await _catch($.functionValue(async () => {
			await $.println($.comparableEqual(k, k))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), $.len(m))
	}

	// A pointer to such a value is hashed by its address.
	let p = $.varRef($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]))
	let m = $.makeMap<any, number>([[$.namedValueInterfaceValue<any>(p, "*main.box", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic5()), 1], [$.namedValueInterfaceValue<any>($.arrayValue([$.basicInterfaceValue(1, "int")]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), 2]])
	await $.println("hashable:", $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(p, "*main.box", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic5()), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>($.arrayValue([$.basicInterfaceValue(1, "int")]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), 0)[0], $.len(m))
}

export async function nanKeys(): globalThis.Promise<void> {
	let nan = math.NaN()
	let keys = $.arrayToSlice<any>([$.basicInterfaceValue(nan, "float64"), $.basicInterfaceValue(globalThis.Math.fround(nan), "float32"), $.namedValueInterfaceValue<any>(nan, "main.celsius", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic5()), $.basicInterfaceValue($.complex(nan, 1), "complex128"), $.namedValueInterfaceValue<any>($.complex(1, nan), "main.wave", {}, /* @__PURE__ */ $.basicType("complex128", "main.wave")), $.namedValueInterfaceValue<any>($.arrayValue([1, nan], __goscriptStatic10()), "main.vector", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic5()), $.interfaceValue($.arrayValue([nan], __goscriptStatic13()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1)), $.namedValueInterfaceValue<any>($.arrayValue([$.basicInterfaceValue(nan, "float64")]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), $.structInterfaceValue(new holder(true, $.basicInterfaceValue(nan, "float64")), "main.holder", "main.holder"), $.structInterfaceValue(new holder(true, $.namedValueInterfaceValue<any>($.arrayValue([$.namedValueInterfaceValue<any>(nan, "main.celsius", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic5())]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())), "main.holder", "main.holder")])
	for (let __goscriptRangeTarget1 = keys, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let k = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as any)
		let m = $.makeMap<any, number>([])
		$.mapSet(m, k, 1)
		$.mapSet(m, k, 2)
		$.deleteMapEntry(m, k)
		let [, found] = $.mapGet<any, number, number>(m, k, 0)
		let s = $.varRef($.markAsStructValue(new sync.Map()))
		s.value.Store(k, $.basicInterfaceValue(1, "int"))
		let [, loaded] = s.value.LoadOrStore(k, $.basicInterfaceValue(2, "int"))
		let sum = 0
		let same = 0
		let stored = 0
		for (const [key, v] of m?.entries() ?? []) {
			sum += v
			if ($.comparableEqual(key, k)) {
				same++
			}
		}
		s.value.Range($.functionValue((_p0: any, _p1: any): boolean => {
			stored++
			return true
		}, ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }, { kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
		$.clear(m)
		await $.println("nan", i, $.comparableEqual(k, k), !$.comparableEqual(k, k), sum, same, found, loaded, stored, $.len(m))
	}

	// Values that are not in an interface compare as they do.
	let h = new holder(true, $.basicInterfaceValue(nan, "float64"))
	let v = $.arrayValue([nan, 1], __goscriptStatic10())
	let hm = $.makeMap<holder, number>([])
	$.mapSet(hm, (h).clone(), 1)
	$.mapSet(hm, (h).clone(), 2)
	await $.println("nan values:", ($.comparableEqual(h.v, h.v)), $.arrayEqual(v, v), $.len(hm))
}

export async function nanPointers(): globalThis.Promise<void> {
	let nan = $.varRef(math.NaN())
	let l = $.varRef(new loop(true, undefined, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))))
	l.value.next = l
	let p: any = $.interfaceValue(l, "*main.loop", /* @__PURE__ */ $.pointerType("main.loop"))
	let q: any = $.interfaceValue(nan, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64")))
	let m = $.makeMap<any, number>([])
	let __goscriptAssign0_0: number = 1
	let __goscriptAssign0_1: number = 1
	$.mapSet(m, p, __goscriptAssign0_0)
	$.mapSet(m, q, __goscriptAssign0_1)
	let __goscriptAssign1_0: number = 2
	let __goscriptAssign1_1: number = 3
	$.mapSet(m, p, __goscriptAssign1_0)
	$.mapSet(m, q, __goscriptAssign1_1)
	await $.println("pointers:", $.comparableEqual(p, p), $.comparableEqual(q, q), $.len(m), $.mapGet<any, number, number>(m, p, 0)[0], $.mapGet<any, number, number>(m, q, 0)[0])
	let n = new loop(true, l)
	n.v = $.interfaceValue(n.next, "*main.loop", /* @__PURE__ */ $.pointerType("main.loop"))
	let a: any = $.structInterfaceValue((n).clone(), "main.loop", "main.loop")
	let b: any = $.structInterfaceValue((n).clone(), "main.loop", "main.loop")
	await $.println("fields:", ($.pointerEqual(n.next, n.next) && $.comparableEqual(n.v, n.v)), $.comparableEqual(a, b), $.comparableEqual(a, a))
}

export async function valueKeys(): globalThis.Promise<void> {
	let negativeZero = 0.0
	negativeZero = -negativeZero
	let m = $.makeMap<any, number>([])
	for (let i = 0; i < 100; i++) {
		$.mapSet(m, $.basicInterfaceValue(i, "int"), i)
		$.mapSet(m, $.basicInterfaceValue($.int64(i), "int64"), i + 1000)
		$.mapSet(m, $.basicInterfaceValue($.uint(i, 8), "uint8"), i + 2000)
		$.mapSet(m, $.namedValueInterfaceValue<any>(i, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")), i + 3000)
		$.mapSet(m, $.basicInterfaceValue(i, "float64"), i + 4000)
		$.mapSet(m, $.namedValueInterfaceValue<any>(i, "main.ratio", {}, /* @__PURE__ */ $.basicType("float64", "main.ratio")), i + 5000)
	}
	await $.println("value keys:", $.len(m), $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "int"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue(7n, "int64"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "uint8"), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "float64"), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(7, "main.ratio", {}, /* @__PURE__ */ $.basicType("float64", "main.ratio")), 0)[0])
	let [, other] = $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "int32"), 0)
	let [, text] = $.mapGet<any, number, number>(m, "7", 0)
	await $.println("missing:", other, text, $.mapGet<any, number, number>(m, $.basicInterfaceValue(negativeZero, "float64"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue($.complex(7, 0), "complex128"), 0)[0])

	// A store replaces the value of an equal key, and a delete removes only
	// the key of its own type.
	const __goscriptMap0 = m
	const __goscriptMapKey0 = $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count"))
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.mapGet<any, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0] + 1)
	$.deleteMapEntry(m, $.basicInterfaceValue(7, "int"))
	$.deleteMapEntry(m, $.basicInterfaceValue(8, "int32"))
	let [, found] = $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "int"), 0)
	await $.println("after delete:", $.len(m), found, $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue(7n, "int64"), 0)[0], $.mapGet<any, number, number>(m, $.basicInterfaceValue(8, "int"), 0)[0])

	// The keys keep their types when the map is read back.
	let counts = 0
	for (const [key, __rangeValue] of m?.entries() ?? []) {
		{
			let [, ok] = $.typeAssertTuple<count>(key, /* @__PURE__ */ $.basicType("int", "main.count"))
			if (ok) {
				counts++
			}
		}
	}
	await $.println("counts:", counts)

	// A deleted key can be stored again, also as another type.
	$.mapSet(m, $.basicInterfaceValue(7, "int"), 1)
	$.deleteMapEntry(m, $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")))
	$.mapSet(m, $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")), 2)
	let __goscriptAssign2_0: number = 3
	let __goscriptAssign2_1: number = 4
	let __goscriptAssign2_2: number = 5
	let __goscriptAssign2_3: number = 6
	$.mapSet(m, $.namedValueInterfaceValue<any>("7", "main.label", {}, /* @__PURE__ */ $.basicType("string", "main.label")), __goscriptAssign2_0)
	$.mapSet(m, "7", __goscriptAssign2_1)
	$.mapSet(m, true, __goscriptAssign2_2)
	$.mapSet(m, $.namedValueInterfaceValue<any>(true, "main.flag", {}, /* @__PURE__ */ $.basicType("bool", "main.flag")), __goscriptAssign2_3)
	$.deleteMapEntry(m, $.namedValueInterfaceValue<any>(true, "main.flag", {}, /* @__PURE__ */ $.basicType("bool", "main.flag")))
	let __goscriptTuple0: any = $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(true, "main.flag", {}, /* @__PURE__ */ $.basicType("bool", "main.flag")), 0)
	found = __goscriptTuple0[1]
	await $.println("stored again:", $.len(m), $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "int"), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>("7", "main.label", {}, /* @__PURE__ */ $.basicType("string", "main.label")), 0)[0], $.mapGet<any, number, number>(m, "7", 0)[0], $.mapGet<any, number, number>(m, true, 0)[0], found)
	$.clear(m)
	const __goscriptMap1 = m
	const __goscriptMapKey1 = $.basicInterfaceValue(7, "int")
	$.mapSet(__goscriptMap1, __goscriptMapKey1, $.mapGet<any, number, number>(__goscriptMap1, __goscriptMapKey1, 0)[0] + 1)
	await $.println("after clear:", $.len(m), $.mapGet<any, number, number>(m, $.basicInterfaceValue(7, "int"), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(7, "main.count", {}, /* @__PURE__ */ $.basicType("int", "main.count")), 0)[0])
}

export async function nilFunctions(): globalThis.Promise<void> {
	let fn: any = $.interfaceValue($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
	let _null: any = $.interfaceValue(null, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
	let act: any = $.interfaceValue($.namedFunction($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))
	let nullAct: any = $.interfaceValue($.namedFunction(null, "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))
	let compare = $.functionValue(async (name: string, a: any, b: any) => {
		let equal = false
		await $.println(name, await _catch($.functionValue(() => {
			equal = $.comparableEqual(a, b)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), await _catch($.functionValue(() => {
			equal = $.comparableEqual(b, a)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), equal)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }, { kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo))
	await compare("function and nil:", fn, _null)
	await compare("named function and nil:", act, nullAct)
	await compare("nil functions:", _null, _null)
	await compare("function and named nil:", fn, nullAct)
	await compare("named function and nil function:", act, _null)
	await compare("function of another type:", $.interfaceValue($.functionValue((_p0: number) => {
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [] } as $.FunctionTypeInfo)), "func(int)", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [] } as $.FunctionTypeInfo)), _null)
	await compare("function and nil pointer:", fn, $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
	await compare("function and int:", _null, $.basicInterfaceValue(1, "int"))
	await compare("in structs:", $.structInterfaceValue(new holder(true, fn), "main.holder", "main.holder"), $.structInterfaceValue(new holder(true, _null), "main.holder", "main.holder"))
	await compare("in arrays:", $.interfaceValue($.arrayValue([act]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), $.interfaceValue($.arrayValue([nullAct]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)))
}

export async function reflectedFunctions(): globalThis.Promise<void> {
	let zero = $.functionValue((v: any): any => {
		return reflect.Zero($.pointerValueOrNil(reflect.TypeOf(v))!).Interface()
	}, ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	let compare = $.functionValue(async (name: string, a: any, b: any) => {
		let equal = false
		let reversed = false
		await $.println(name, await _catch($.functionValue(() => {
			equal = $.comparableEqual(a, b)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), equal)
		await $.println(name, await _catch($.functionValue(() => {
			reversed = $.comparableEqual(b, a)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), reversed)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }, { kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo))
	let fn: any = $.interfaceValue($.functionValue((_p0: any) => {
	}, ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo)), "func(any)", ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo))
	let _null: any = $.interfaceValue(null, "func(interface{})", ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo))
	await compare("function of any and nil:", fn, _null)
	await compare("function of any and zero:", fn, zero(fn))
	await compare("nil and zero:", _null, zero(fn))
	let act = $.namedFunction($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))
	await compare("named function and zero:", $.interfaceValue(act, "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), zero($.interfaceValue(act, "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))))
	let failing = $.functionValue((_p0: $.GoError, _p1: $.Slice<any>): [globalThis.Map<string, any> | null, $.GoError] => {
		return [null, null]
	}, ({ kind: $.TypeKind.Function, params: ["error", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }), "error"], isVariadic: true } as $.FunctionTypeInfo))
	await compare("function of error and zero:", $.interfaceValue(failing, "func(error, ...any) (map[string]any, error)", ({ kind: $.TypeKind.Function, params: ["error", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }), "error"], isVariadic: true } as $.FunctionTypeInfo)), zero($.interfaceValue(failing, "func(error, ...any) (map[string]any, error)", ({ kind: $.TypeKind.Function, params: ["error", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }), "error"], isVariadic: true } as $.FunctionTypeInfo))))
	await compare("other function and zero:", $.interfaceValue($.functionValue((_p0: number) => {
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [] } as $.FunctionTypeInfo)), "func(int)", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [] } as $.FunctionTypeInfo)), zero(fn))
	let made = reflect.MakeSlice($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.arrayToSlice<any>([]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))))!, 0, 0).Interface()
	await compare("slices of any:", $.interfaceValue($.arrayToSlice<any>([]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), made)
	await compare("nil pointers to any:", $.interfaceValue(null, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })), zero($.interfaceValue(null, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))))
	await compare("maps of two names:", $.interfaceValue($.makeMap<string, number>([]), "main.table", "main.table"), zero($.interfaceValue(null, "main.sheet", "main.sheet")))
	await compare("map and its named type:", $.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), zero($.interfaceValue(null, "main.table", "main.table")))
	await compare("slices of two named maps:", $.interfaceValue($.arrayToSlice<table>([]), "[]main.table", /* @__PURE__ */ $.sliceType("main.table")), zero($.interfaceValue(null, "[]main.sheet", /* @__PURE__ */ $.sliceType("main.sheet"))))
	await compare("functions of two named arrays:", $.interfaceValue($.functionValue((_p0: pair) => {
	}, ({ kind: $.TypeKind.Function, params: ["main.pair"], results: [] } as $.FunctionTypeInfo)), "func(main.pair)", ({ kind: $.TypeKind.Function, params: ["main.pair"], results: [] } as $.FunctionTypeInfo)), zero($.interfaceValue($.functionValue((_p0: couple) => {
	}, ({ kind: $.TypeKind.Function, params: ["main.couple"], results: [] } as $.FunctionTypeInfo)), "func(main.couple)", ({ kind: $.TypeKind.Function, params: ["main.couple"], results: [] } as $.FunctionTypeInfo))))
	await compare("arrays of two names:", $.interfaceValue($.arrayValue([1, 2]), "main.pair", "main.pair"), reflect.ValueOf($.interfaceValue($.arrayValue([1, 2]), "main.couple", "main.couple")).Interface())
	await compare("array and its named type:", $.interfaceValue($.arrayValue(new globalThis.Array<number>(2).fill(0)), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), zero($.interfaceValue($.arrayValue(new globalThis.Array<number>(2).fill(0)), "main.pair", "main.pair")))
	await $.println("zero function key:", await _catch($.functionValue(() => {
		$.makeMap<any, number>([[zero(fn), 1]])
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
}

export function counter_Get(c: $.VarRef<counter> | null): number {
	return 1
}

export async function reflectedNils(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget2 = $.arrayToSlice<any>([$.interfaceValue(null, "*main.tally", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.tally"))), $.namedValueInterfaceValue<any>(null, "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16()), $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(null, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), $.namedValueInterfaceValue<any>(null, "*main.box", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic5()), $.namedValueInterfaceValue<any>(null, "main.handle", {}, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.handle")), $.namedValueInterfaceValue<any>(null, "main.pipe", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe")), $.namedValueInterfaceValue<any>(null, "<-chan int", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"))]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as any)
		let zero = reflect.Zero($.pointerValueOrNil(reflect.TypeOf(v))!).Interface()
		let keys = $.makeMap<any, number>([[v, 1]])
		const __goscriptMap2 = keys
		const __goscriptMapKey2 = zero
		$.mapSet(__goscriptMap2, __goscriptMapKey2, $.mapGet<any, number, number>(__goscriptMap2, __goscriptMapKey2, 0)[0] + 1)
		let arrays = $.makeMap<any[], number>([[$.arrayValue([v]), 1]])
		const __goscriptMap3 = arrays
		const __goscriptMapKey3 = $.arrayValue([zero])
		$.mapSet(__goscriptMap3, __goscriptMapKey3, $.mapGet<any[], number, number>(__goscriptMap3, __goscriptMapKey3, 0)[0] + 1)
		await $.println("nil and zero:", (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(v)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.comparableEqual(v, zero), $.comparableEqual(zero, v), v == null, $.len(keys), $.mapGet<any, number, number>(keys, v, 0)[0], $.len(arrays), $.arrayEqual($.arrayValue([v]), $.arrayValue([zero])))
		$.deleteMapEntry(keys, zero)
		await $.println("deleted:", $.len(keys))
	}
	let g: getter | null = $.namedValueInterfaceValue<getter | null>(null, "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16())
	await $.println("nils with methods:", $.comparableEqual((g as any), $.namedValueInterfaceValue<any>(null, "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16())), $.comparableEqual(g, $.namedValueInterfaceValue<getter | null>(null, "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16())))
	await $.println("nils of two types:", $.comparableEqual($.interfaceValue(null, "*main.tally", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.tally"))), $.namedValueInterfaceValue<any>(null, "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16())), $.comparableEqual($.namedValueInterfaceValue<any>(null, "main.handle", {}, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.handle")), $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))))
	let n = $.varRef<tally>(0)
	await $.println("nil and pointer:", $.comparableEqual($.interfaceValue(n, "*main.tally", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.tally"))), $.interfaceValue(null, "*main.tally", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.tally")))), $.comparableEqual($.namedValueInterfaceValue<any>($.varRef<counter>(0), "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16()), $.namedValueInterfaceValue<any>(null, "*main.counter", __goscriptStatic14(), __goscriptStatic15(), __goscriptStatic16())), $.comparableEqual($.interfaceValue(n, "*main.tally", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.tally"))), reflect.ValueOf($.interfaceValue(n, "*main.tally", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.tally")))).Interface()))
}

export async function unhashableNils(): globalThis.Promise<void> {
	let zero = $.functionValue((v: any): any => {
		return reflect.Zero($.pointerValueOrNil(reflect.TypeOf(v))!).Interface()
	}, ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	let fn = $.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
	await $.println("array of zero function:", await _catch($.functionValue(() => {
		$.makeMap<any[], number>([[$.arrayValue([zero($.interfaceValue(fn, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))]), 1]])
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println("array of nil slice:", await _catch($.functionValue(() => {
		$.makeMap<any[], number>([[$.arrayValue([$.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]), 1]])
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	let a = $.arrayValue([$.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))])
	await $.println("array and itself:", await _catch($.functionValue(async () => {
		await $.println($.arrayEqual(a, a))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	for (let __goscriptRangeTarget3 = $.arrayToSlice<any>([$.interfaceValue(null, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), zero($.interfaceValue(fn, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), zero($.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), $.interfaceValue(null, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.namedFunction(null, "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), zero($.interfaceValue($.namedFunction(fn, "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))), $.interfaceValue(null, "main.table", "main.table"), zero($.interfaceValue($.makeMap<string, number>([]), "main.table", "main.table"))]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), i = 0; i < __goscriptRangeWindow3.length; i++) {
		let v = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + i] as any)
		let __goscriptShadow0 = $.arrayValue([v])
		let h = new holder(true, v)
		let arrays = $.makeMap<any[], number>([])
		let structs = $.makeMap<holder, number>([])
		let keys = $.makeMap<any, number>([])
		await $.println(i, "array set:", await _catch($.functionValue(() => {
			$.mapSet(arrays, $.cloneArrayValue(__goscriptShadow0, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), 1)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "array get:", await _catch($.functionValue(() => {
			$.mapGet<any[], number, number>(arrays, $.cloneArrayValue(__goscriptShadow0, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), 0)[0]
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "array delete:", await _catch($.functionValue(() => {
			$.deleteMapEntry(arrays, $.cloneArrayValue(__goscriptShadow0, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "struct set:", await _catch($.functionValue(() => {
			$.mapSet(structs, (h).clone(), 1)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "struct get:", await _catch($.functionValue(() => {
			$.mapGet<holder, number, number>(structs, h, 0)[0]
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "nested set:", await _catch($.functionValue(() => {
			$.mapSet(keys, $.interfaceValue($.arrayValue([$.namedValueInterfaceValue<any>($.arrayValue([$.structInterfaceValue((h).clone(), "main.holder", "main.holder")]), "main.box", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5())]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), 1)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "set:", await _catch($.functionValue(() => {
			$.mapSet(keys, v, 1)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), $.len(arrays), $.len(structs), $.len(keys))
		await $.println(i, "array equal:", await _catch($.functionValue(async () => {
			await $.println($.arrayEqual(__goscriptShadow0, __goscriptShadow0))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		await $.println(i, "struct equal:", await _catch($.functionValue(async () => {
			await $.println(($.comparableEqual(h.v, h.v)))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
		let x: any = $.interfaceValue($.cloneArrayValue(__goscriptShadow0, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1))
		await $.println(i, "interface equal:", await _catch($.functionValue(async () => {
			await $.println($.comparableEqual(x, x))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	}

	// A pointer to a value of such a type is comparable, and so is its nil.
	let s: $.VarRef<$.Slice<number>> = $.varRef(null)
	let b = $.varRef($.arrayValue([$.interfaceValue(s.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))]))
	for (let __goscriptRangeTarget4 = $.arrayToSlice<any>([$.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), $.interfaceValue(null, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), $.namedValueInterfaceValue<any>(b, "*main.box", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic5()), $.namedValueInterfaceValue<any>(null, "*main.box", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic5()), $.interfaceValue(null, "*func()", /* @__PURE__ */ $.pointerType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), $.interfaceValue(null, "chan []int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), "both"))]), __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget4), i = 0; i < __goscriptRangeWindow4.length; i++) {
		let v = (__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + i] as any)
		let __goscriptShadow1 = $.arrayValue([v])
		let m = $.makeMap<any[], number>([[$.cloneArrayValue(__goscriptShadow1, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), 1]])
		const __goscriptMap4 = m
		const __goscriptMapKey4 = $.cloneArrayValue(__goscriptShadow1, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1))
		$.mapSet(__goscriptMap4, __goscriptMapKey4, $.mapGet<any[], number, number>(__goscriptMap4, __goscriptMapKey4, 0)[0] + 1)
		await $.println(i, "pointer:", $.mapGet<any[], number, number>(m, $.cloneArrayValue(__goscriptShadow1, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)), 0)[0], $.len(m), $.arrayEqual(__goscriptShadow1, __goscriptShadow1), $.structEqual(new holder(true, v), new holder(true, v)))
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Key: (receiver: any) => (valueHash_Key as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ("main.valueHash")
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Key", [], [{ kind: $.TypeKind.Interface, methods: [] }])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({M: (receiver: any) => (box_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ("main.box")
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([$.methodSignature("M")])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({M: (receiver: any) => (box_M as any)($.pointerValue(receiver))})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.pointerType("main.box"))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({M: (receiver: any) => (celsius_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.basicType("float64", "main.celsius"))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({M: (receiver: any) => (vector_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ("main.vector")
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({Get: (receiver: any) => (counter_Get as any)(receiver)})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.counter")))
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ([$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
