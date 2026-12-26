// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as hash from "@goscript/hash/index.js"
import * as maphash from "@goscript/hash/maphash/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"
import "@goscript/hash/index.js"

export type Slice = $.Slice<number>

$.registerNamedType("main.Slice", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export type Celsius = number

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
		() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class key {
	public declare A: any

	public declare P: S | $.VarRef<S> | null

	constructor(__goscriptValue?: boolean, A$?: any, P$?: S | $.VarRef<S> | null) {
		this.A = A$ ?? (null! as any)
		this.P = P$ ?? (null! as S | $.VarRef<S> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): key {
		return new key(true, this.A, this.P)
	}

	public __goscriptAssign(source: key): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.P = source.P
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.key",
		() => new key(),
		[],
		key,
		() => [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.S"), [1], 16, true)]
	)
}

export class fkey {
	public declare F: number

	public declare S: string

	public declare arr: any[]

	constructor(__goscriptValue?: boolean, F$?: number, S$?: string, arr$?: any[]) {
		this.F = F$ ?? 0
		this.S = S$ ?? ""
		this.arr = arr$ ?? $.arrayValue(new globalThis.Array<any>(2).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): fkey {
		return new fkey(true, this.F, this.S, $.cloneArrayValue(this.arr, __goscriptStatic0()))
	}

	public __goscriptAssign(source: fkey): this {
		this.F = source.F
		this.S = source.S
		this.arr = $.assignFieldValue(this.arr, source.arr, __goscriptStatic0())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.fkey",
		() => new fkey(),
		[],
		fkey,
		() => [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [0], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [1], 8, true), /* @__PURE__ */ $.structField("arr", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), [2], 24, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/hash_maphash" })]
	)
}

export class blank {
	public declare _blank0: number

	public declare A: number

	constructor(__goscriptValue?: boolean, _blank0$?: number, A$?: number) {
		this._blank0 = _blank0$ ?? 0
		this.A = A$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): blank {
		return new blank(true, this._blank0, this.A)
	}

	public __goscriptAssign(source: blank): this {
		this._blank0 = source._blank0
		this.A = source.A
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.blank",
		() => new blank(),
		[],
		blank,
		() => [/* @__PURE__ */ $.structField("_", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { key: "_blank0", pkgPath: "github.com/s4wave/goscript/tests/tests/hash_maphash" }), /* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [1], 8, true)]
	)
}

export let stripeSeed: maphash.Seed = $.markAsStructValue($.cloneStructValue(maphash.MakeSeed()))

export function __goscript_set_stripeSeed(__goscriptValue: maphash.Seed): void {
	$.assignStruct(stripeSeed, __goscriptValue)
}

export function stripe(key: string): bigint {
	return $.uint64Mod(maphash.String($.markAsStructValue($.cloneStructValue(stripeSeed)), key), 4096n)
}

export function panics(f: (() => void) | null): string {
	let s = ""
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					s = (fmt.Sprint(r) as string)
				}
			}
		})() })
		f!()
		const __goscriptReturn0: string = "no panic"
		s = __goscriptReturn0
		__defer.dispose()
		return s
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return s
}

export function hashed(__typeArgs: $.GenericTypeArgs | undefined, seed: maphash.Seed, v: any): bigint {
	let h = $.varRef($.markAsStructValue(new maphash.Hash()))
	h.value.SetSeed($.markAsStructValue($.cloneStructValue(seed)))
	let hasher: maphash.ComparableHasher<any> = $.markAsStructValue(new maphash.ComparableHasher<any>())
	$.markAsStructValue($.cloneStructValue(hasher)).Hash(h, v)
	return h.value.Sum64()
}

export async function boxed(__typeArgs: $.GenericTypeArgs | undefined, name: string, seed: maphash.Seed, v: any): globalThis.Promise<void> {
	let h1 = hashed({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, seed, v)
	let h2 = maphash.Comparable({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.markAsStructValue($.cloneStructValue(seed)), v)
	$.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
	await $.println("boxed", name, h1 == hashed({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, seed, v), h2 == maphash.Comparable({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.markAsStructValue($.cloneStructValue(seed)), v))
}

export async function boxedValues(seed: maphash.Seed): globalThis.Promise<void> {
	let s = new S(false, 1)
	let h1 = hashed(__goscriptStatic1(), seed, s)
	let h2 = maphash.Comparable(__goscriptStatic2(), $.markAsStructValue($.cloneStructValue(seed)), $.interfaceValue($.arrayValue([s]), "[1]*main.S", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.pointerType("main.S"), 1)))
	$.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))
	await $.println("boxed *S", h1 == hashed(__goscriptStatic1(), seed, s), h2 == maphash.Comparable(__goscriptStatic2(), $.markAsStructValue($.cloneStructValue(seed)), $.interfaceValue($.arrayValue([s]), "[1]*main.S", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.pointerType("main.S"), 1))))
	await $.println("other *S", h1 == hashed(__goscriptStatic1(), seed, new S(false, 1)), h2 == maphash.Comparable(__goscriptStatic2(), $.markAsStructValue($.cloneStructValue(seed)), $.interfaceValue($.arrayValue([new S(false, 1)]), "[1]*main.S", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.pointerType("main.S"), 1))))
	let elems = $.arrayToSlice<S>([new S(true, 1), new S(true, 2)])
	let x = $.varRef(5)
	await boxed(__goscriptStatic1(), "ptr", seed, new S(false, 1))
	await boxed(__goscriptStatic1(), "elem ptr", seed, $.indexRef(elems!, 1))
	await boxed(__goscriptStatic3(), "int ptr", seed, x)
	await boxed(__goscriptStatic4(), "array ptr", seed, $.varRef($.arrayValue([4])))
	await boxed(__goscriptStatic5(), "chan", seed, $.makeChannel<number>(0, 0, "both"))
	await boxed(__goscriptStatic6(), "struct", seed, new S(true, 1))
	await boxed(__goscriptStatic7(), "nested struct", seed, new key(true, $.structInterfaceValue(new S(true, 1), "main.S", "main.S"), s))
	await boxed(__goscriptStatic8(), "ptr array", seed, $.arrayValue([s]))
	await boxed(__goscriptStatic10(), "struct array", seed, $.arrayValue([new S(true, 1)], __goscriptStatic9()))
	await boxed(__goscriptStatic11(), "any array", seed, $.arrayValue([$.structInterfaceValue(new S(true, 1), "main.S", "main.S"), $.basicInterfaceValue(2, "int")]))
	await boxed(__goscriptStatic2(), "any", seed, $.structInterfaceValue(new S(true, 1), "main.S", "main.S"))
}

export async function comparableValues(seed: maphash.Seed): globalThis.Promise<void> {
	let st = new S(false, 7)
	let x = $.varRef(5)
	let hashAny = $.functionValue((v: any): bigint => {
		return maphash.Comparable(__goscriptStatic2(), $.markAsStructValue($.cloneStructValue(seed)), v)
	}, ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.basicType("uint64")] } as $.FunctionTypeInfo))
	await $.println("int", hashAny($.basicInterfaceValue(1, "int")) == hashAny($.basicInterfaceValue(1, "int")), hashAny($.basicInterfaceValue(1, "int")) == hashAny($.basicInterfaceValue(2, "int")))
	await $.println("Celsius", hashAny($.namedValueInterfaceValue<any>(1, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius"))) == hashAny($.namedValueInterfaceValue<any>(1, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius"))), hashAny($.namedValueInterfaceValue<any>(1, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius"))) == hashAny($.namedValueInterfaceValue<any>(2, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius"))))
	await $.println("zero", hashAny($.basicInterfaceValue(0.0, "float64")) == hashAny($.basicInterfaceValue(math.Copysign(0, -1), "float64")), hashAny($.basicInterfaceValue(0, "float32")) == hashAny($.basicInterfaceValue(globalThis.Math.fround(math.Copysign(0, -1)), "float32")))
	await $.println("nan", hashAny($.basicInterfaceValue(math.NaN(), "float64")) == hashAny($.basicInterfaceValue(math.NaN(), "float64")), maphash.Comparable(__goscriptStatic12(), $.markAsStructValue($.cloneStructValue(seed)), math.NaN()) == maphash.Comparable(__goscriptStatic12(), $.markAsStructValue($.cloneStructValue(seed)), math.NaN()))
	await $.println("nested nan", hashAny($.structInterfaceValue((() => { const __goscriptLiteralField0 = math.NaN(); return new fkey(true, __goscriptLiteralField0) })(), "main.fkey", "main.fkey")) == hashAny($.structInterfaceValue((() => { const __goscriptLiteralField1 = math.NaN(); return new fkey(true, __goscriptLiteralField1) })(), "main.fkey", "main.fkey")), hashAny($.interfaceValue($.arrayValue([math.NaN()], __goscriptStatic13()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))) == hashAny($.interfaceValue($.arrayValue([math.NaN()], __goscriptStatic13()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))))
	await $.println("int64", hashAny($.basicInterfaceValue(1n, "int64")) == hashAny($.basicInterfaceValue(1n, "int64")), hashAny($.basicInterfaceValue(9223372036854775808, "uint64")) == hashAny($.basicInterfaceValue(9223372036854775808, "uint64")))
	await $.println("struct", hashAny($.structInterfaceValue(new S(true, 1), "main.S", "main.S")) == hashAny($.structInterfaceValue(new S(true, 1), "main.S", "main.S")), hashAny($.structInterfaceValue(new S(true, 1), "main.S", "main.S")) == hashAny($.structInterfaceValue(new S(true, 2), "main.S", "main.S")))
	await $.println("ptr", hashAny($.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) == hashAny($.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), hashAny($.interfaceValue(st, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) == hashAny($.interfaceValue(new S(false, 7), "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), hashAny($.interfaceValue(new S(false, 7), "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) == hashAny($.interfaceValue(new S(false, 7), "*main.S", /* @__PURE__ */ $.pointerType("main.S"))))
	await $.println("ptr int", hashAny($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) == hashAny($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))))
	let st2 = new S(false, 7)
	let h1 = hashAny($.interfaceValue(st2, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
	let h2 = maphash.Comparable(__goscriptStatic1(), $.markAsStructValue($.cloneStructValue(seed)), st2)
	$.pointerValue<S>(st2).N = 8
	await $.println("ptr mutate", h1 == hashAny($.interfaceValue(st2, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), h2 == maphash.Comparable(__goscriptStatic1(), $.markAsStructValue($.cloneStructValue(seed)), st2))
	let sv: $.VarRef<S> = $.varRef(new S(true))
	let pv = sv
	let h3 = hashAny($.interfaceValue(pv, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
	let h4 = maphash.Comparable(__goscriptStatic1(), $.markAsStructValue($.cloneStructValue(seed)), pv)
	$.pointerValue<S>(pv).N = 9
	await $.println("ptr var mutate", h3 == hashAny($.interfaceValue(pv, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), h4 == maphash.Comparable(__goscriptStatic1(), $.markAsStructValue($.cloneStructValue(seed)), pv), h3 == hashAny($.interfaceValue(sv, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))))
	await $.println("nil", hashAny(null) == hashAny(null), hashAny($.interfaceValue(null, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) == hashAny($.interfaceValue(null, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))))
	await $.println("arr", hashAny($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) == hashAny($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))), hashAny($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) == hashAny($.interfaceValue($.arrayValue([2, 1]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))), hashAny($.interfaceValue($.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))) == hashAny($.interfaceValue($.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))))
	await $.println("bytes", hashAny($.interfaceValue($.arrayValue(new Uint8Array([1, 2, 0])), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))) == hashAny($.interfaceValue($.arrayValue(new Uint8Array([1, 2, 0])), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))))
	await $.println("key", hashAny($.structInterfaceValue(new key(true, $.basicInterfaceValue(1, "int"), st), "main.key", "main.key")) == hashAny($.structInterfaceValue(new key(true, $.basicInterfaceValue(1, "int"), st), "main.key", "main.key")), hashAny($.structInterfaceValue(new key(true, $.basicInterfaceValue(1, "int"), st), "main.key", "main.key")) == hashAny($.structInterfaceValue(new key(true, $.basicInterfaceValue(1, "int"), st2), "main.key", "main.key")), hashAny($.structInterfaceValue(new key(true, $.namedValueInterfaceValue<any>(1, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius")), null), "main.key", "main.key")) == hashAny($.structInterfaceValue(new key(true, $.namedValueInterfaceValue<any>(1, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius")), null), "main.key", "main.key")))
	await $.println("key typed", maphash.Comparable(__goscriptStatic7(), $.markAsStructValue($.cloneStructValue(seed)), new key(true, $.basicInterfaceValue(1, "int"), st)) == maphash.Comparable(__goscriptStatic7(), $.markAsStructValue($.cloneStructValue(seed)), new key(true, $.basicInterfaceValue(1, "int"), st)), maphash.Comparable(__goscriptStatic7(), $.markAsStructValue($.cloneStructValue(seed)), new key(true, $.structInterfaceValue(new S(true, 1), "main.S", "main.S"), st)) == maphash.Comparable(__goscriptStatic7(), $.markAsStructValue($.cloneStructValue(seed)), new key(true, $.structInterfaceValue(new S(true, 2), "main.S", "main.S"), st)))
	await $.println("fkey", hashAny($.structInterfaceValue(new fkey(true, 1, "a", $.arrayValue([$.basicInterfaceValue(1, "int"), $.structInterfaceValue(new S(true, 2), "main.S", "main.S")])), "main.fkey", "main.fkey")) == hashAny($.structInterfaceValue(new fkey(true, 1, "a", $.arrayValue([$.basicInterfaceValue(1, "int"), $.structInterfaceValue(new S(true, 2), "main.S", "main.S")])), "main.fkey", "main.fkey")))
	await $.println("complex", hashAny($.basicInterfaceValue($.complex(1, 2), "complex128")) == hashAny($.basicInterfaceValue($.complex(1, 2), "complex128")), hashAny($.basicInterfaceValue($.complex(1, 2), "complex128")) == hashAny($.basicInterfaceValue($.complex(2, 1), "complex128")))
	await $.println("anon", hashAny($.interfaceValue($.anonymousStructValue({A: 1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), "struct{A int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })) == hashAny($.interfaceValue($.anonymousStructValue({A: 1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), "struct{A int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })), hashAny($.interfaceValue($.anonymousStructValue({A: 1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), "struct{A int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })) == hashAny($.interfaceValue($.anonymousStructValue({A: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), "struct{A int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })))
	await $.println("blank", hashAny($.structInterfaceValue(new blank(true, undefined, 1), "main.blank", "main.blank")) == hashAny($.structInterfaceValue(new blank(true, undefined, 1), "main.blank", "main.blank")))
	let ch = $.makeChannel<number>(0, 0, "both")
	await $.println("chan", hashAny($.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) == hashAny($.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))), hashAny($.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) == hashAny($.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))))
	await $.println("bool", hashAny(true) == hashAny(true), hashAny(true) == hashAny(false))
	await $.println("reflect.Type", hashAny((reflect.TypeOf($.basicInterfaceValue(1, "int")) as any)) == hashAny((reflect.TypeOf($.basicInterfaceValue(1, "int")) as any)))
	await $.println(panics($.functionValue(() => {
		hashAny($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		hashAny($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		hashAny($.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		hashAny($.interfaceValue($.functionValue(() => {
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		hashAny($.structInterfaceValue(new key(true, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), "main.key", "main.key"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		hashAny($.interfaceValue($.arrayValue([$.interfaceValue($.arrayToSlice<string>([]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		hashAny($.interfaceValue($.anonymousStructValue({F: (null as (() => void) | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [0], 0, true)] }), "struct{F func()}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [0], 0, true)] }))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(panics($.functionValue(() => {
		maphash.Comparable(__goscriptStatic7(), $.markAsStructValue($.cloneStructValue(seed)), new key(true, $.interfaceValue($.arrayToSlice<number>([]), "main.Slice", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.Slice"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	let w1 = $.varRef($.markAsStructValue(new maphash.Hash()))
	let w2 = $.varRef($.markAsStructValue(new maphash.Hash()))
	w1.value.SetSeed($.markAsStructValue($.cloneStructValue(seed)))
	w2.value.SetSeed($.markAsStructValue($.cloneStructValue(seed)))
	maphash.WriteComparable(__goscriptStatic2(), w1, $.namedValueInterfaceValue<any>(3, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius")))
	maphash.WriteComparable(__goscriptStatic2(), w2, $.namedValueInterfaceValue<any>(3, "main.Celsius", {}, /* @__PURE__ */ $.basicType("float64", "main.Celsius")))
	await $.println(w1.value.Sum64() == w2.value.Sum64())
	w1.value.Reset()
	w2.value.Reset()
	let ch1: maphash.ComparableHasher<any> = $.markAsStructValue(new maphash.ComparableHasher<any>())
	$.markAsStructValue($.cloneStructValue(ch1)).Hash(w1, $.basicInterfaceValue(5, "int"))
	$.markAsStructValue($.cloneStructValue(ch1)).Hash(w2, $.basicInterfaceValue(5, "int"))
	await $.println(w1.value.Sum64() == w2.value.Sum64(), $.markAsStructValue($.cloneStructValue(ch1)).Equal($.basicInterfaceValue(5, "int"), $.basicInterfaceValue(5, "int")))
}

export async function main(): globalThis.Promise<void> {
	let seed = $.markAsStructValue($.cloneStructValue(maphash.MakeSeed()))
	let whole = maphash.String($.markAsStructValue($.cloneStructValue(seed)), "hello world")
	await $.println(maphash.Bytes($.markAsStructValue($.cloneStructValue(seed)), new Uint8Array([104, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100])) == whole)

	let h = $.varRef($.markAsStructValue(new maphash.Hash()))
	h.value.SetSeed($.markAsStructValue($.cloneStructValue(seed)))
	h.value.WriteString("hello")
	h.value.WriteByte(32)
	h.value.Write(new Uint8Array([119, 111, 114, 108, 100]))
	await $.println(h.value.Sum64() == whole)

	let hh: hash.Hash64 | null = $.interfaceValue<hash.Hash64 | null>(h, "*maphash.Hash", __goscriptStatic14())
	await $.println((__goscriptAwait = (hh !== null && (hh as any).__isVarRef !== true && ((hh as any).__goValue === undefined || (hh as any).__goType?.charCodeAt(0) !== 42) ? (hh as Exclude<hash.Hash64, null>) : $.pointerValue<Exclude<hash.Hash64, null>>(hh)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (hh !== null && (hh as any).__isVarRef !== true && ((hh as any).__goValue === undefined || (hh as any).__goType?.charCodeAt(0) !== 42) ? (hh as Exclude<hash.Hash64, null>) : $.pointerValue<Exclude<hash.Hash64, null>>(hh)).BlockSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.sliceLen(((__goscriptAwait = (hh !== null && (hh as any).__isVarRef !== true && ((hh as any).__goValue === undefined || (hh as any).__goType?.charCodeAt(0) !== 42) ? (hh as Exclude<hash.Hash64, null>) : $.pointerValue<Exclude<hash.Hash64, null>>(hh)).Sum(null), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>)))

	h.value.Reset()
	await $.println(h.value.Sum64() == maphash.String($.markAsStructValue($.cloneStructValue(seed)), ""))
	await $.println(maphash.String($.markAsStructValue($.cloneStructValue(seed)), "a") != maphash.String($.markAsStructValue($.cloneStructValue(seed)), "b"))
	await $.println(maphash.Comparable(__goscriptStatic15(), $.markAsStructValue($.cloneStructValue(seed)), 42) == maphash.Comparable(__goscriptStatic15(), $.markAsStructValue($.cloneStructValue(seed)), 42))

	let zero = $.varRef($.markAsStructValue(new maphash.Hash()))
	zero.value.WriteString("abc")
	await $.println(zero.value.Sum64() == maphash.String($.markAsStructValue($.cloneStructValue(zero.value.Seed())), "abc"))

	await $.println(stripe("block") == stripe("block"), stripe("block") < 4096n)

	await comparableValues($.markAsStructValue($.cloneStructValue(seed)))
	await boxedValues(seed)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.S"), zero: () => null }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 1)), zero: () => null }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), zero: () => null }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.S", zero: () => new S(true) }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.key", zero: () => new key(true) }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.pointerType("main.S"), 1), zero: () => $.arrayValue(new globalThis.Array<S | $.VarRef<S> | null>(1).fill(null)) }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.arrayType("main.S", 1))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType("main.S", 1), zero: () => $.arrayValue(globalThis.Array.from({ length: 1 }, () => new S(true)), /* @__PURE__ */ $.arrayType("main.S", 1)) }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), zero: () => $.arrayValue(new globalThis.Array<any>(2).fill(null)) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("maphash.Hash"), "maphash.Hash", () => [$.methodSignature("BlockSize", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Clone", [], ["hash.Cloner", "error"], true), $.methodSignature("Reset", [], [], true), $.methodSignature("Seed", [], ["maphash.Seed"], true), $.methodSignature("SetSeed", [["seed", "maphash.Seed"]], [], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Sum", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Sum64", [], [/* @__PURE__ */ $.basicType("uint64")], true), $.methodSignature("Write", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteByte", [["b", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
