// Generated file based on nou.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

$.registerTypePackagePath("github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers/nou", ["nou.Leaf", "nou.Mid", "nou.Gen", "nou.Rower"])

export type Rower = {
	Elem(_p0: number): $.VarRef<number> | null
	LeafP(_p0: number): Leaf | $.VarRef<Leaf> | null
	Row(_p0: number): $.Slice<number>
}

$.registerInterfaceType(
	"nou.Rower",
	null,
	() => [$.methodSignature("Elem", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16"))]), $.methodSignature("LeafP", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.pointerType("nou.Leaf")]), $.methodSignature("Row", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))])]
);

export class Leaf {
	public declare X: number

	public declare V: number[][]

	constructor(__goscriptValue?: boolean, X$?: number, V$?: number[][]) {
		this.X = X$ ?? 0
		this.V = V$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Leaf {
		return new Leaf(true, this.X, $.cloneArrayValue(this.V, __goscriptStatic0()))
	}

	public __goscriptAssign(source: Leaf): this {
		this.X = source.X
		this.V = $.assignFieldValue(this.V, source.V, __goscriptStatic0())
		return this
	}

	static __typeInfo = $.registerStructType(
		"nou.Leaf",
		() => new Leaf(),
		[],
		Leaf,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2), [1], 2, true)]
	)
}

export class Gen {
	public declare A: any

	public declare B: any[]

	constructor(__goscriptValue?: boolean, A$?: any, B$?: any[]) {
		this.A = A$ ?? (null! as any)
		this.B = B$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<any>(2).fill(null))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Gen {
		return $.copyGenericInstance(this, new Gen(true, $.copyElement(this.A), $.cloneArrayValue(this.B, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2))))
	}

	public __goscriptAssign(source: Gen): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.B = $.assignFieldValue(this.B, source.B, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2))
		return this
	}

	static __typeInfo = $.registerStructType(
		"nou.Gen",
		() => new Gen(),
		[],
		Gen,
		() => [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), 2), [1], 0, true)]
	)
}

export class Mid {
	public declare N: number

	public declare Leaf: Leaf

	public declare L: Leaf[]

	public declare W: bigint[]

	public declare Z: string[]

	public declare G: Gen

	public declare U: {"A": number, "Q": number[]}

	constructor(__goscriptValue?: boolean, N$?: number, Leaf$?: Leaf, L$?: Leaf[], W$?: bigint[], Z$?: string[], G$?: Gen, U$?: {"A": number, "Q": number[]}) {
		this.N = N$ ?? 0
		this.Leaf = Leaf$ ?? new Leaf(true)
		this.L = L$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new Leaf(true)), /* @__PURE__ */ $.arrayType("nou.Leaf", 2))
		this.W = W$ ?? $.arrayValue(new globalThis.Array<bigint>(3).fill(0n))
		this.Z = Z$ ?? $.arrayValue(new globalThis.Array<string>(2).fill(""))
		this.G = G$ ?? new Gen(true, 0, $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2)))
		this.U = U$ ?? $.anonymousStructValue({"A": 0, "Q": $.arrayValue(new globalThis.Array<number>(2).fill(0))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Q", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), [1], 4, true)] })
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mid {
		return new Mid(true, this.N, this.Leaf.clone(), $.cloneArrayValue(this.L, __goscriptStatic1()), $.cloneArrayValue(this.W, __goscriptStatic2()), $.cloneArrayValue(this.Z, __goscriptStatic3()), this.G.clone(), $.markAsStructValue($.cloneStructValue(this.U)))
	}

	public __goscriptAssign(source: Mid): this {
		this.N = source.N
		this.Leaf.__goscriptAssign(source.Leaf)
		this.L = $.assignFieldValue(this.L, source.L, __goscriptStatic1())
		this.W = $.assignFieldValue(this.W, source.W, __goscriptStatic2())
		this.Z = $.assignFieldValue(this.Z, source.Z, __goscriptStatic3())
		this.G.__goscriptAssign(source.G)
		$.assignStruct(this.U, source.U)
		return this
	}

	public Anon(): $.VarRef<number> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.indexRef($.pointerValue<Mid>(m).U.Q, 1)
	}

	public Elem(i: number): $.VarRef<number> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.indexRef((($.pointerValue<Mid>(m).L)[1].V)[$.checkArrayIndex(i, 2)], 1)
	}

	public Emb(): Leaf | $.VarRef<Leaf> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.fieldRef($.pointerValue<Mid>(m), "Leaf")
	}

	public GenP(): Gen | $.VarRef<Gen> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.fieldRef($.pointerValue<Mid>(m), "G")
	}

	public GenRow(i: number): $.Slice<number> {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.goSlice(($.pointerValue<Mid>(m).G.B)[$.checkArrayIndex(i, 2)], undefined, undefined)
	}

	public LeafP(i: number): Leaf | $.VarRef<Leaf> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.indexRef($.pointerValue<Mid>(m).L, i)
	}

	public Num(): $.VarRef<number> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.fieldRef($.pointerValue<Mid>(m), "N")
	}

	public Row(i: number): $.Slice<number> {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.goSlice((($.pointerValue<Mid>(m).L)[1].V)[$.checkArrayIndex(i, 2)], undefined, undefined)
	}

	public RowP(i: number): $.VarRef<number[]> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.indexRef(($.pointerValue<Mid>(m).L)[1].V, i)
	}

	public Str(i: number): $.VarRef<string> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.indexRef($.pointerValue<Mid>(m).Z, i)
	}

	public W64(i: number): $.VarRef<bigint> | null {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.indexRef($.pointerValue<Mid>(m).W, i)
	}

	public WS(): $.Slice<bigint> {
		const m: Mid | $.VarRef<Mid> | null = this;
		return $.goSlice($.pointerValue<Mid>(m).W, 1, undefined)
	}

	static __typeInfo = $.registerStructType(
		"nou.Mid",
		() => new Mid(),
		() => [$.methodSignature("Anon", [], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32"))], true), $.methodSignature("Elem", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16"))], true), $.methodSignature("Emb", [], [/* @__PURE__ */ $.pointerType("nou.Leaf")], true), $.methodSignature("GenP", [], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("nou.Gen", "nou.Gen[uint16]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint16"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2), [1], 2, true)]))], true), $.methodSignature("GenRow", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))], true), $.methodSignature("LeafP", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType("nou.Leaf")], true), $.methodSignature("Num", [], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32"))], true), $.methodSignature("Row", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))], true), $.methodSignature("RowP", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2))], true), $.methodSignature("Str", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))], true), $.methodSignature("W64", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64"))], true), $.methodSignature("WS", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64"))], true)],
		Mid,
		() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("uint32"), [0], 0, true), /* @__PURE__ */ $.structField("Leaf", "nou.Leaf", [1], 4, true, { anonymous: true }), /* @__PURE__ */ $.structField("L", /* @__PURE__ */ $.arrayType("nou.Leaf", 2), [2], 14, true), /* @__PURE__ */ $.structField("W", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 3), [3], 40, true), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), [4], 64, true), /* @__PURE__ */ $.structField("G", /* @__PURE__ */ $.genericStructType("nou.Gen", "nou.Gen[uint16]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint16"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2), [1], 2, true)]), [5], 96, true), /* @__PURE__ */ $.structField("U", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Q", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), [1], 4, true)] }, [6], 108, true)]
	)
}

export function Of(s: $.Slice<Mid>, i: number): Mid | $.VarRef<Mid> | null {
	return $.indexRef(s!, i)
}

export function RowOf(s: $.Slice<Mid>, i: number): $.Slice<number> {
	return $.goSlice(($.plainSliceIndex(s!, i).Leaf.V)[1], undefined, undefined)
}

export function ArrRow(a: $.VarRef<number[][]> | null, i: number): $.Slice<number> {
	return $.goSlice($.arrayIndex($.pointerValue<number[][]>(a), i), 1, undefined)
}

export function ArrRow64(a: $.VarRef<bigint[][]> | null, i: number): $.Slice<bigint> {
	return $.goSlice($.arrayIndex($.pointerValue<bigint[][]>(a), i), 1, undefined)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType("nou.Leaf", 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 3))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2))
}
