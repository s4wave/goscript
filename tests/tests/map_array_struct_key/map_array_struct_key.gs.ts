// Generated file based on map_array_struct_key.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"

export class digestKey {
	public declare id: number

	public declare digest: Uint8Array

	constructor(__goscriptValue?: boolean, id$?: number, digest$?: Uint8Array) {
		this.id = id$ ?? 0
		this.digest = digest$ ?? $.arrayValue(new Uint8Array(32))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): digestKey {
		return new digestKey(true, this.id, $.cloneArrayValue(this.digest, __goscriptStatic0()))
	}

	public __goscriptAssign(source: digestKey): this {
		this.id = source.id
		this.digest = $.assignFieldValue(this.digest, source.digest, __goscriptStatic0())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.digestKey",
		() => new digestKey(),
		[],
		digestKey,
		() => [{ name: "id", key: "id", type: /* @__PURE__ */ $.basicType("int") }, { name: "digest", key: "digest", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32) }]
	)
}

export class splitKey {
	public declare A: Uint8Array

	public declare B: Uint8Array

	constructor(__goscriptValue?: boolean, A$?: Uint8Array, B$?: Uint8Array) {
		this.A = A$ ?? $.arrayValue(new Uint8Array(2))
		this.B = B$ ?? $.arrayValue(new Uint8Array(2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): splitKey {
		return new splitKey(true, $.cloneArrayValue(this.A, __goscriptStatic1()), $.cloneArrayValue(this.B, __goscriptStatic1()))
	}

	public __goscriptAssign(source: splitKey): this {
		this.A = $.assignFieldValue(this.A, source.A, __goscriptStatic1())
		this.B = $.assignFieldValue(this.B, source.B, __goscriptStatic1())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.splitKey",
		() => new splitKey(),
		[],
		splitKey,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2) }, { name: "B", key: "B", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2) }]
	)
}

export class shortKey {
	public declare A: Uint8Array

	public declare B: Uint8Array

	constructor(__goscriptValue?: boolean, A$?: Uint8Array, B$?: Uint8Array) {
		this.A = A$ ?? $.arrayValue(new Uint8Array(1))
		this.B = B$ ?? $.arrayValue(new Uint8Array(3))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): shortKey {
		return new shortKey(true, $.cloneArrayValue(this.A, __goscriptStatic2()), $.cloneArrayValue(this.B, __goscriptStatic3()))
	}

	public __goscriptAssign(source: shortKey): this {
		this.A = $.assignFieldValue(this.A, source.A, __goscriptStatic2())
		this.B = $.assignFieldValue(this.B, source.B, __goscriptStatic3())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.shortKey",
		() => new shortKey(),
		[],
		shortKey,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 1) }, { name: "B", key: "B", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3) }]
	)
}

export class pair {
	public declare A: number

	public declare B: string

	constructor(__goscriptValue?: boolean, A$?: number, B$?: string) {
		this.A = A$ ?? 0
		this.B = B$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pair {
		return new pair(true, this.A, this.B)
	}

	public __goscriptAssign(source: pair): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.pair",
		() => new pair(),
		[],
		pair,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int") }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class mixedKey {
	public declare name: string

	public declare words: string[]

	public declare grid: number[][]

	public declare pairs: pair[]

	constructor(__goscriptValue?: boolean, name$?: string, words$?: string[], grid$?: number[][], pairs$?: pair[]) {
		this.name = name$ ?? ""
		this.words = words$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => ""))
		this.grid = grid$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), 2))
		this.pairs = pairs$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new pair(true)), /* @__PURE__ */ $.arrayType("main.pair", 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): mixedKey {
		return new mixedKey(true, this.name, $.cloneArrayValue(this.words, __goscriptStatic4()), $.cloneArrayValue(this.grid, __goscriptStatic5()), $.cloneArrayValue(this.pairs, __goscriptStatic6()))
	}

	public __goscriptAssign(source: mixedKey): this {
		this.name = source.name
		this.words = $.assignFieldValue(this.words, source.words, __goscriptStatic4())
		this.grid = $.assignFieldValue(this.grid, source.grid, __goscriptStatic5())
		this.pairs = $.assignFieldValue(this.pairs, source.pairs, __goscriptStatic6())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.mixedKey",
		() => new mixedKey(),
		[],
		mixedKey,
		() => [{ name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }, { name: "words", key: "words", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2) }, { name: "grid", key: "grid", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), 2) }, { name: "pairs", key: "pairs", type: /* @__PURE__ */ $.arrayType("main.pair", 2) }]
	)
}

export class emptyKey {
	public declare none: Uint8Array

	public declare id: number

	constructor(__goscriptValue?: boolean, none$?: Uint8Array, id$?: number) {
		this.none = none$ ?? $.arrayValue(new Uint8Array(0))
		this.id = id$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): emptyKey {
		return new emptyKey(true, $.cloneArrayValue(this.none, __goscriptStatic7()), this.id)
	}

	public __goscriptAssign(source: emptyKey): this {
		this.none = $.assignFieldValue(this.none, source.none, __goscriptStatic7())
		this.id = source.id
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.emptyKey",
		() => new emptyKey(),
		[],
		emptyKey,
		() => [{ name: "none", key: "none", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 0) }, { name: "id", key: "id", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function digestOf(i: number): Uint8Array {
	let d: Uint8Array = $.arrayValue(new Uint8Array(32))
	let __goscriptAssign0_0: number = $.uint(i, 8)
	let __goscriptAssign0_1: number = $.uint($.intShr(i, 8), 8)
	let __goscriptAssign0_2: number = $.uint($.intShr(i, 4), 8)
	d[0] = __goscriptAssign0_0
	d[1] = __goscriptAssign0_1
	d[31] = __goscriptAssign0_2
	return d
}

export async function byteArrayKeys(): globalThis.Promise<void> {
	let m = $.makeMap<Uint8Array, number>()
	for (let i = 0; i < 300; i++) {
		$.mapSet(m, digestOf(i), i)
	}
	await $.println("bytes len:", $.len(m))
	let hits = 0
	for (let i = 0; i < 300; i++) {
		{
			let [v, ok] = $.mapGet<Uint8Array, number, number>(m, digestOf(i), 0)
			if (ok && (v == i)) {
				hits++
			}
		}
	}
	await $.println("bytes hits:", hits)
	let [, ok] = $.mapGet<Uint8Array, number, number>(m, digestOf(300), 0)
	await $.println("bytes miss:", ok)

	// Overwriting an equal key keeps one entry.
	$.mapSet(m, digestOf(7), 700)
	await $.println("bytes overwrite:", $.mapGet<Uint8Array, number, number>(m, digestOf(7), 0)[0], $.len(m))

	// The map holds its own copy of an array key.
	let k = $.arrayValue(new Uint8Array([1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
	$.mapSet(m, $.cloneArrayValue(k, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32)), 1)
	k[0] = 9
	let [, mutated] = $.mapGet<Uint8Array, number, number>(m, $.cloneArrayValue(k, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32)), 0)
	await $.println("bytes mutated lookup:", mutated)
	await $.println("bytes original lookup:", $.mapGet<Uint8Array, number, number>(m, $.arrayValue(new Uint8Array([1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), 0)[0])
	$.mapSet(m, k, 2)
	await $.println("bytes after mutation:", $.mapGet<Uint8Array, number, number>(m, $.arrayValue(new Uint8Array([1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), 0)[0], $.mapGet<Uint8Array, number, number>(m, $.arrayValue(new Uint8Array([9, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), 0)[0], $.len(m))

	$.deleteMapEntry(m, $.arrayValue(new Uint8Array([1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])))
	$.deleteMapEntry(m, $.arrayValue(new Uint8Array([1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])))
	let [, deleted] = $.mapGet<Uint8Array, number, number>(m, $.arrayValue(new Uint8Array([1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), 0)
	await $.println("bytes deleted:", deleted, $.len(m))

	let sum = 0
	let count = 0
	for (const [__goscriptRangeKey0, v] of m?.entries() ?? []) {
		let key = $.cloneArrayValue(__goscriptRangeKey0, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))
		if ($.mapGet<Uint8Array, number, number>(m, $.cloneArrayValue(key, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32)), 0)[0] != v) {
			await $.println("bytes range mismatch")
		}
		// A ranged key is a copy too.
		key[5] = 77
		sum += v
		count++
	}
	await $.println("bytes range:", count, sum)
	let [, ranged] = $.mapGet<Uint8Array, number, number>(m, digestOf(3), 0)
	await $.println("bytes after range:", ranged, $.len(m))

	for (let i = 0; i < 300; i++) {
		$.deleteMapEntry(m, digestOf(i))
	}
	await $.println("bytes drained:", $.len(m))
}

export async function structKeys(): globalThis.Promise<void> {
	let m = $.makeMap<digestKey, string>()
	for (let i = 0; i < 200; i++) {
		$.mapSet(m, (() => { const __goscriptLiteralField0 = digestOf(i); return new digestKey(true, i % 3, __goscriptLiteralField0) })(), "v")
	}
	await $.println("struct len:", $.len(m))
	let hits = 0
	for (let i = 0; i < 200; i++) {
		{
			let [, ok] = $.mapGet<digestKey, string, string>(m, (() => { const __goscriptLiteralField1 = digestOf(i); return new digestKey(true, i % 3, __goscriptLiteralField1) })(), "")
			if (ok) {
				hits++
			}
		}
	}
	await $.println("struct hits:", hits)
	let [, wrongID] = $.mapGet<digestKey, string, string>(m, (() => { const __goscriptLiteralField2 = digestOf(0); return new digestKey(true, 1, __goscriptLiteralField2) })(), "")
	let [, wrongDigest] = $.mapGet<digestKey, string, string>(m, (() => { const __goscriptLiteralField3 = digestOf(201); return new digestKey(true, 0, __goscriptLiteralField3) })(), "")
	await $.println("struct miss:", wrongID, wrongDigest)

	let k = new digestKey(true, 5, $.arrayValue(new Uint8Array([4, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])))
	$.mapSet(m, (k).clone(), "first")
	$.mapSet(m, (k).clone(), "second")
	await $.println("struct overwrite:", $.mapGet<digestKey, string, string>(m, k, "")[0], $.len(m))

	k.digest[0] = 8
	let [, mutated] = $.mapGet<digestKey, string, string>(m, k, "")
	await $.println("struct mutated lookup:", mutated)
	await $.println("struct original lookup:", $.mapGet<digestKey, string, string>(m, new digestKey(true, 5, $.arrayValue(new Uint8Array([4, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))), "")[0])
	$.mapSet(m, (k).clone(), "third")
	await $.println("struct after mutation:", $.mapGet<digestKey, string, string>(m, new digestKey(true, 5, $.arrayValue(new Uint8Array([4, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))), "")[0], $.mapGet<digestKey, string, string>(m, k, "")[0], $.len(m))

	$.deleteMapEntry(m, (k).clone())
	let [, deleted] = $.mapGet<digestKey, string, string>(m, k, "")
	await $.println("struct deleted:", deleted, $.len(m))

	let count = 0
	for (const [__goscriptRangeKey1, v] of m?.entries() ?? []) {
		let key = (__goscriptRangeKey1).clone()
		if (!$.stringEqual($.mapGet<digestKey, string, string>(m, key, "")[0], v)) {
			await $.println("struct range mismatch")
		}
		key.digest[9] = 1
		count++
	}
	await $.println("struct range:", count, $.len(m))
	await $.println("struct after range:", $.mapGet<digestKey, string, string>(m, new digestKey(true, 5, $.arrayValue(new Uint8Array([4, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))), "")[0])

	let zero: digestKey = new digestKey(true)
	let [, hasZero] = $.mapGet<digestKey, string, string>(m, zero, "")
	$.mapSet(m, zero, "zero")
	await $.println("struct zero:", hasZero, $.mapGet<digestKey, string, string>(m, new digestKey(true), "")[0], $.len(m))
}

export async function boundaries(): globalThis.Promise<void> {
	// Field boundaries: the same bytes split differently are other keys.
	let split = $.makeMap<splitKey, number>([])
	$.mapSet(split, new splitKey(true, $.arrayValue(new Uint8Array([1, 2])), $.arrayValue(new Uint8Array([3, 4]))), 1)
	$.mapSet(split, new splitKey(true, $.arrayValue(new Uint8Array([1, 0])), $.arrayValue(new Uint8Array([2, 3]))), 2)
	$.mapSet(split, new splitKey(true, $.arrayValue(new Uint8Array([0, 1])), $.arrayValue(new Uint8Array([2, 3]))), 3)
	await $.println("split:", $.len(split), $.mapGet<splitKey, number, number>(split, new splitKey(true, $.arrayValue(new Uint8Array([1, 2])), $.arrayValue(new Uint8Array([3, 4]))), 0)[0], $.mapGet<splitKey, number, number>(split, new splitKey(true, $.arrayValue(new Uint8Array([1, 0])), $.arrayValue(new Uint8Array([2, 3]))), 0)[0], $.mapGet<splitKey, number, number>(split, new splitKey(true, $.arrayValue(new Uint8Array([0, 1])), $.arrayValue(new Uint8Array([2, 3]))), 0)[0])
	let [, splitMiss] = $.mapGet<splitKey, number, number>(split, new splitKey(true, $.arrayValue(new Uint8Array([1, 2])), $.arrayValue(new Uint8Array([4, 3]))), 0)
	await $.println("split miss:", splitMiss)

	let short = $.makeMap<shortKey, number>([])
	$.mapSet(short, new shortKey(true, $.arrayValue(new Uint8Array([1])), $.arrayValue(new Uint8Array([2, 3, 4]))), 1)
	$.mapSet(short, new shortKey(true, $.arrayValue(new Uint8Array([12])), $.arrayValue(new Uint8Array([3, 4, 0]))), 2)
	await $.println("short:", $.len(short), $.mapGet<shortKey, number, number>(short, new shortKey(true, $.arrayValue(new Uint8Array([1])), $.arrayValue(new Uint8Array([2, 3, 4]))), 0)[0], $.mapGet<shortKey, number, number>(short, new shortKey(true, $.arrayValue(new Uint8Array([12])), $.arrayValue(new Uint8Array([3, 4, 0]))), 0)[0])

	// Element boundaries: delimiters inside strings stay inside them.
	let words = $.makeMap<string[], number>([])
	$.mapSet(words, $.arrayValue(["a,b", "c"]), 1)
	$.mapSet(words, $.arrayValue(["a", "b,c"]), 2)
	$.mapSet(words, $.arrayValue(["a|b", "c"]), 3)
	$.mapSet(words, $.arrayValue(["a", "b|c"]), 4)
	$.mapSet(words, $.arrayValue(["", "ab"]), 5)
	$.mapSet(words, $.arrayValue(["ab", ""]), 6)
	$.mapSet(words, $.arrayValue(["1:a", ""]), 7)
	$.mapSet(words, $.arrayValue(["", "1:a"]), 8)
	await $.println("words:", $.len(words), $.mapGet<string[], number, number>(words, $.arrayValue(["a,b", "c"]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["a", "b,c"]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["a|b", "c"]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["a", "b|c"]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["", "ab"]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["ab", ""]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["1:a", ""]), 0)[0], $.mapGet<string[], number, number>(words, $.arrayValue(["", "1:a"]), 0)[0])
	let [, wordsMiss] = $.mapGet<string[], number, number>(words, $.arrayValue(["a,b,c", ""]), 0)
	await $.println("words miss:", wordsMiss)

	// Numbers and their digits: 1,23 is not 12,3.
	let ints = $.makeMap<number[], string>([])
	$.mapSet(ints, $.arrayValue([1, 23]), "a")
	$.mapSet(ints, $.arrayValue([12, 3]), "b")
	$.mapSet(ints, $.arrayValue([-1, 23]), "c")
	$.mapSet(ints, $.arrayValue([1, -23]), "d")
	await $.println("ints:", $.len(ints), $.mapGet<number[], string, string>(ints, $.arrayValue([1, 23]), "")[0], $.mapGet<number[], string, string>(ints, $.arrayValue([12, 3]), "")[0], $.mapGet<number[], string, string>(ints, $.arrayValue([-1, 23]), "")[0], $.mapGet<number[], string, string>(ints, $.arrayValue([1, -23]), "")[0])

	let bools = $.makeMap<boolean[], number>([])
	$.mapSet(bools, $.arrayValue([true, false, true]), 1)
	$.mapSet(bools, $.arrayValue([false, true, true]), 2)
	$.mapSet(bools, $.arrayValue(globalThis.Array.from({ length: 3 }, () => false)), 3)
	await $.println("bools:", $.len(bools), $.mapGet<boolean[], number, number>(bools, $.arrayValue([true, false, true]), 0)[0], $.mapGet<boolean[], number, number>(bools, $.arrayValue([false, true, true]), 0)[0], $.mapGet<boolean[], number, number>(bools, $.arrayValue(globalThis.Array.from({ length: 3 }, () => false)), 0)[0])

	// Empty arrays are all equal.
	let empty = $.makeMap<Uint8Array, number>([])
	$.mapSet(empty, $.arrayValue(new Uint8Array(0)), 1)
	let none: Uint8Array = $.arrayValue(new Uint8Array(0))
	$.mapSet(empty, $.cloneArrayValue(none, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 0)), 2)
	await $.println("empty bytes:", $.len(empty), $.mapGet<Uint8Array, number, number>(empty, $.arrayValue(new Uint8Array(0)), 0)[0])
	$.deleteMapEntry(empty, none)
	await $.println("empty bytes deleted:", $.len(empty))

	let emptyInts = $.makeMap<number[], string>([])
	$.mapSet(emptyInts, $.arrayValue(globalThis.Array.from({ length: 0 }, () => 0)), "only")
	$.mapSet(emptyInts, $.arrayValue(globalThis.Array.from({ length: 0 }, () => 0)), "again")
	await $.println("empty ints:", $.len(emptyInts), $.mapGet<number[], string, string>(emptyInts, $.arrayValue(globalThis.Array.from({ length: 0 }, () => 0)), "")[0])

	let emptyField = $.makeMap<emptyKey, number>([])
	$.mapSet(emptyField, new emptyKey(true, undefined, 1), 1)
	$.mapSet(emptyField, new emptyKey(true, undefined, 2), 2)
	$.mapSet(emptyField, new emptyKey(true, undefined, 1), 3)
	await $.println("empty field:", $.len(emptyField), $.mapGet<emptyKey, number, number>(emptyField, new emptyKey(true, undefined, 1), 0)[0], $.mapGet<emptyKey, number, number>(emptyField, new emptyKey(true, undefined, 2), 0)[0])

	// An interface key keeps arrays of different types and lengths apart.
	let anyKeys = $.makeMap<any, number>([])
	$.mapSet(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array([1, 2])), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), 1)
	$.mapSet(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array([1, 2, 0])), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), 2)
	$.mapSet(anyKeys, $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), 3)
	$.mapSet(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array(0)), "[0]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 0)), 4)
	$.mapSet(anyKeys, $.interfaceValue($.arrayValue(globalThis.Array.from({ length: 0 }, () => 0)), "[0]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0)), 5)
	$.mapSet(anyKeys, "\x01\x02", 6)
	$.mapSet(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array([1, 2])), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), 7)
	await $.println("any keys:", $.len(anyKeys), $.mapGet<any, number, number>(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array([1, 2])), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), 0)[0], $.mapGet<any, number, number>(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array([1, 2, 0])), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), 0)[0], $.mapGet<any, number, number>(anyKeys, $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), 0)[0], $.mapGet<any, number, number>(anyKeys, $.interfaceValue($.arrayValue(new Uint8Array(0)), "[0]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 0)), 0)[0], $.mapGet<any, number, number>(anyKeys, $.interfaceValue($.arrayValue(globalThis.Array.from({ length: 0 }, () => 0)), "[0]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0)), 0)[0], $.mapGet<any, number, number>(anyKeys, "\x01\x02", 0)[0])
}

export async function floats(): globalThis.Promise<void> {
	let negZero = math.Copysign(0, -1)
	let m = $.makeMap<number[], number>([])
	$.mapSet(m, $.arrayValue([negZero, 1], __goscriptStatic8()), 1)
	$.mapSet(m, $.arrayValue([0, 1], __goscriptStatic8()), 2)
	await $.println("zeros:", $.len(m), $.mapGet<number[], number, number>(m, $.arrayValue([negZero, 1], __goscriptStatic8()), 0)[0], $.mapGet<number[], number, number>(m, $.arrayValue([0, 1], __goscriptStatic8()), 0)[0])
	$.mapSet(m, $.arrayValue([0.5, 1e300], __goscriptStatic8()), 3)
	$.mapSet(m, $.arrayValue([math.Inf(1), math.Inf(-1)], __goscriptStatic8()), 4)
	await $.println("floats:", $.len(m), $.mapGet<number[], number, number>(m, $.arrayValue([0.5, 1e300], __goscriptStatic8()), 0)[0], $.mapGet<number[], number, number>(m, $.arrayValue([math.Inf(1), math.Inf(-1)], __goscriptStatic8()), 0)[0])

	let nan = math.NaN()
	let n = $.makeMap<number[], number>([])
	$.mapSet(n, $.arrayValue([nan], __goscriptStatic9()), 1)
	$.mapSet(n, $.arrayValue([nan], __goscriptStatic9()), 2)
	let k = $.arrayValue([nan], __goscriptStatic9())
	$.mapSet(n, $.cloneArrayValue(k, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1)), 3)
	let [, ok] = $.mapGet<number[], number, number>(n, $.cloneArrayValue(k, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1)), 0)
	await $.println("nan:", $.len(n), ok)
	$.deleteMapEntry(n, k)
	await $.println("nan after delete:", $.len(n))
	let sum = 0
	for (const [key, v] of n?.entries() ?? []) {
		if (key[0] == key[0]) {
			await $.println("nan key is not nan")
		}
		sum += v
	}
	await $.println("nan range:", sum)
	$.mapSet(n, $.arrayValue([1], __goscriptStatic9()), 10)
	await $.println("nan with number:", $.len(n), $.mapGet<number[], number, number>(n, $.arrayValue([1], __goscriptStatic9()), 0)[0])
	$.clear(n)
	await $.println("nan cleared:", $.len(n))

	// A NaN key that is not in an array equals no key either.
	let f = $.makeMap<number, number>([[nan, 1]])
	$.mapSet(f, nan, 2)
	$.mapSet(f, negZero, 3)
	$.mapSet(f, 0, 4)
	let __goscriptTuple0: any = $.mapGet<number, number, number>(f, nan, 0)
	ok = __goscriptTuple0[1]
	$.deleteMapEntry(f, nan)
	await $.println("nan scalar:", $.len(f), $.mapGet<number, number, number>(f, nan, 0)[0], ok, $.mapGet<number, number, number>(f, negZero, 0)[0])
	let nans = 0
	let total = 0
	for (const [key, v] of f?.entries() ?? []) {
		if (key != key) {
			nans++
		}
		total += v
	}
	await $.println("nan scalar range:", nans, total)
	$.clear(f)
	await $.println("nan scalar cleared:", $.len(f))

	class point {
		public declare at: number[]

		constructor(init?: Partial<{at?: number[]}>, __goscriptValue?: boolean) {
			this.at = init?.at !== undefined ? $.cloneArrayValue(init.at, __goscriptStatic8()) : $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2))
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): point {
			return new point(this, true)
		}

		public __goscriptAssign(source: point): this {
			this.at = $.assignFieldValue(this.at, source.at, __goscriptStatic8())
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.point",
			() => new point(),
			[],
			point,
			() => [{ name: "at", key: "at", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2) }]
		)
	}
	let p = $.makeMap<point, number>([])
	$.mapSet(p, $.markAsStructValue(new point({at: $.arrayValue([nan, 1], __goscriptStatic8())})), 1)
	$.mapSet(p, $.markAsStructValue(new point({at: $.arrayValue([nan, 1], __goscriptStatic8())})), 2)
	$.mapSet(p, $.markAsStructValue(new point({at: $.arrayValue([negZero, 1], __goscriptStatic8())})), 3)
	$.mapSet(p, $.markAsStructValue(new point({at: $.arrayValue([0, 1], __goscriptStatic8())})), 4)
	let [, nanFound] = $.mapGet<point, number, number>(p, $.markAsStructValue(new point({at: $.arrayValue([nan, 1], __goscriptStatic8())})), 0)
	await $.println("nan field:", $.len(p), nanFound, $.mapGet<point, number, number>(p, $.markAsStructValue(new point({at: $.arrayValue([negZero, 1], __goscriptStatic8())})), 0)[0])
}

export async function composites(): globalThis.Promise<void> {
	let grid = $.makeMap<number[][], string>([])
	$.mapSet(grid, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic5()), "a")
	$.mapSet(grid, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([4, 3])], __goscriptStatic5()), "b")
	$.mapSet(grid, $.arrayValue([$.arrayValue([12, 0]), $.arrayValue([3, 4])], __goscriptStatic5()), "c")
	$.mapSet(grid, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic5()), "d")
	await $.println("grid:", $.len(grid), $.mapGet<number[][], string, string>(grid, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic5()), "")[0], $.mapGet<number[][], string, string>(grid, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([4, 3])], __goscriptStatic5()), "")[0], $.mapGet<number[][], string, string>(grid, $.arrayValue([$.arrayValue([12, 0]), $.arrayValue([3, 4])], __goscriptStatic5()), "")[0])
	let g = $.arrayValue([$.arrayValue([5, 6]), $.arrayValue([7, 8])], __goscriptStatic5())
	$.mapSet(grid, $.cloneArrayValue(g, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), 2)), "g")
	g[1][0] = 70
	let [, mutated] = $.mapGet<number[][], string, string>(grid, g, "")
	await $.println("grid mutated:", mutated, $.mapGet<number[][], string, string>(grid, $.arrayValue([$.arrayValue([5, 6]), $.arrayValue([7, 8])], __goscriptStatic5()), "")[0])
	$.deleteMapEntry(grid, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic5()))
	await $.println("grid deleted:", $.len(grid))

	let pairs = $.makeMap<pair[], number>([])
	$.mapSet(pairs, $.arrayValue([new pair(true, 1, "a"), new pair(true, 2, "b")], __goscriptStatic6()), 1)
	$.mapSet(pairs, $.arrayValue([new pair(true, 1, "a"), new pair(true, 2, "c")], __goscriptStatic6()), 2)
	$.mapSet(pairs, $.arrayValue([new pair(true, 2, "b"), new pair(true, 1, "a")], __goscriptStatic6()), 3)
	$.mapSet(pairs, $.arrayValue([new pair(true, 1, "a"), new pair(true, 2, "b")], __goscriptStatic6()), 4)
	await $.println("pairs:", $.len(pairs), $.mapGet<pair[], number, number>(pairs, $.arrayValue([new pair(true, 1, "a"), new pair(true, 2, "b")], __goscriptStatic6()), 0)[0], $.mapGet<pair[], number, number>(pairs, $.arrayValue([new pair(true, 1, "a"), new pair(true, 2, "c")], __goscriptStatic6()), 0)[0], $.mapGet<pair[], number, number>(pairs, $.arrayValue([new pair(true, 2, "b"), new pair(true, 1, "a")], __goscriptStatic6()), 0)[0])
	let ps = $.arrayValue([new pair(true, 9, "x"), new pair(true, 8, "y")], __goscriptStatic6())
	$.mapSet(pairs, $.cloneArrayValue(ps, /* @__PURE__ */ $.arrayType("main.pair", 2)), 5)
	ps[0].A = 90
	let __goscriptTuple1: any = $.mapGet<pair[], number, number>(pairs, ps, 0)
	mutated = __goscriptTuple1[1]
	await $.println("pairs mutated:", mutated, $.mapGet<pair[], number, number>(pairs, $.arrayValue([new pair(true, 9, "x"), new pair(true, 8, "y")], __goscriptStatic6()), 0)[0])

	let anon = $.makeMap<{"A": number, "B": string}[], number>([])
	$.mapSet(anon, $.arrayValue([$.anonymousStructValue({A: 1, B: "a"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] }), $.anonymousStructValue({A: 2, B: "b"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] })], __goscriptStatic10()), 1)
	$.mapSet(anon, $.arrayValue([$.anonymousStructValue({A: 1, B: "a"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] }), $.anonymousStructValue({A: 2, B: "b"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] })], __goscriptStatic10()), 2)
	$.mapSet(anon, $.arrayValue([$.anonymousStructValue({A: 1, B: "a"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] }), $.anonymousStructValue({A: 3, B: "b"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] })], __goscriptStatic10()), 3)
	await $.println("anon:", $.len(anon), $.mapGet<{"A": number, "B": string}[], number, number>(anon, $.arrayValue([$.anonymousStructValue({A: 1, B: "a"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] }), $.anonymousStructValue({A: 2, B: "b"}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] })], __goscriptStatic10()), 0)[0])

	let mixed = $.makeMap<mixedKey, number>([])
	let key = new mixedKey(true, "n", $.arrayValue(["x", "y"]), $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic5()), $.arrayValue([new pair(true, 1, "p"), new pair(true, 2, "q")], __goscriptStatic6()))
	$.mapSet(mixed, (key).clone(), 1)
	let other = (key).clone()
	other.pairs[1].B = "r"
	$.mapSet(mixed, (other).clone(), 2)
	let third = (key).clone()
	third.grid[0][1] = 20
	$.mapSet(mixed, (third).clone(), 3)
	$.mapSet(mixed, (key).clone(), 4)
	await $.println("mixed:", $.len(mixed), $.mapGet<mixedKey, number, number>(mixed, key, 0)[0], $.mapGet<mixedKey, number, number>(mixed, other, 0)[0], $.mapGet<mixedKey, number, number>(mixed, third, 0)[0])

	// Pointer elements compare by identity.
	let x = $.varRef(1)
	let y = $.varRef(1)
	let ptrs = $.makeMap<($.VarRef<number> | null)[], number>([])
	$.mapSet(ptrs, $.arrayValue([x, y]), 1)
	$.mapSet(ptrs, $.arrayValue([y, x]), 2)
	$.mapSet(ptrs, $.arrayValue([x, null]), 3)
	$.mapSet(ptrs, $.arrayValue([x, y]), 4)
	x.value = 5
	await $.println("ptrs:", $.len(ptrs), $.mapGet<($.VarRef<number> | null)[], number, number>(ptrs, $.arrayValue([x, y]), 0)[0], $.mapGet<($.VarRef<number> | null)[], number, number>(ptrs, $.arrayValue([y, x]), 0)[0], $.mapGet<($.VarRef<number> | null)[], number, number>(ptrs, $.arrayValue([x, null]), 0)[0], $.mapGet<($.VarRef<number> | null)[], number, number>(ptrs, $.arrayValue(globalThis.Array.from({ length: 2 }, (): $.VarRef<number> | null => null)), 0)[0])
}

export async function interfaces(): globalThis.Promise<void> {
	let m = $.makeMap<any[], number>([])
	$.mapSet(m, $.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), 1)
	$.mapSet(m, $.arrayValue(["1", "a"]), 2)
	$.mapSet(m, $.arrayValue([$.basicInterfaceValue(1n, "int64"), "a"]), 3)
	$.mapSet(m, $.arrayValue([null, null]), 4)
	$.mapSet(m, $.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), 5)
	await $.println("any:", $.len(m), $.mapGet<any[], number, number>(m, $.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), 0)[0], $.mapGet<any[], number, number>(m, $.arrayValue(["1", "a"]), 0)[0], $.mapGet<any[], number, number>(m, $.arrayValue([$.basicInterfaceValue(1n, "int64"), "a"]), 0)[0], $.mapGet<any[], number, number>(m, $.arrayValue(globalThis.Array.from({ length: 2 }, (): any => null)), 0)[0])
	$.mapSet(m, $.arrayValue([$.interfaceValue($.arrayValue(new Uint8Array([1, 2])), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), $.structInterfaceValue(new pair(true, 1, "a"), "main.pair", "main.pair")]), 6)
	await $.println("any composite:", $.len(m), $.mapGet<any[], number, number>(m, $.arrayValue([$.interfaceValue($.arrayValue(new Uint8Array([1, 2])), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), $.structInterfaceValue(new pair(true, 1, "a"), "main.pair", "main.pair")]), 0)[0])

	// A slice in an array of interfaces cannot be hashed.
	await (async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				await $.println("any insert recovered:", $.recover(__goscriptPanic) != null, $.len(m))
			})() })
			$.mapSet(m, $.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), "a"]), 7)
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	})()
	await (async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				await $.println("any lookup recovered:", $.recover(__goscriptPanic) != null, $.len(m))
			})() })
			$.mapGet<any[], number, number>(m, $.arrayValue([$.basicInterfaceValue(1, "int"), $.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))]), 0)[0]
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	})()
	await $.println("any intact:", $.len(m), $.mapGet<any[], number, number>(m, $.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), 0)[0], $.mapGet<any[], number, number>(m, $.arrayValue(["1", "a"]), 0)[0])
}

export async function main(): globalThis.Promise<void> {
	await byteArrayKeys()
	await structKeys()
	await boundaries()
	await floats()
	await composites()
	await interfaces()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 1))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), 2))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType("main.pair", 2))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 0))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)] }, 2))
}

if ($.isMainScript(import.meta)) {
	await main()
}
