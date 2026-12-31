// Generated file based on json_unmarshal_errors.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as encoding from "@goscript/encoding/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as big from "@goscript/math/big/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import * as jsontext from "@goscript/encoding/json/jsontext/index.js"
import "@goscript/encoding/index.js"
import "@goscript/encoding/json/jsontext/index.js"

export type Color = number

$.registerNamedValueType(
	"main.Color",
	{MarshalText: (receiver: any) => (Color_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])]
);

$.registerNamedValueType(
	"*main.Color",
	{MarshalText: (receiver: any) => (Color_MarshalText as any)($.pointerValue(receiver)), UnmarshalText: (receiver: any, ...args: any[]) => (Color_UnmarshalText as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("UnmarshalText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"])]
);

export type ifc = {
	Foo(): void
}

$.registerInterfaceType(
	"main.ifc",
	null,
	() => [$.methodSignature("Foo")]
);

export class PJ {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): PJ {
		return new PJ(true, this.X)
	}

	public __goscriptAssign(source: PJ): this {
		this.X = source.X
		return this
	}

	public MarshalJSON(): [$.Slice<number>, $.GoError] {
		const p: PJ | $.VarRef<PJ> | null = this;
		if (p == null) {
			return [new Uint8Array([34, 110, 105, 108, 34]), null]
		}
		return [$.stringToBytes((fmt.Sprintf("[ %d ]", $.basicInterfaceValue($.pointerValue<PJ>(p).X, "int")) as string)), null]
	}

	public UnmarshalJSON(b: $.Slice<number>): $.GoError {
		const p: PJ | $.VarRef<PJ> | null = this;
		$.pointerValue<PJ>(p).X = $.sliceLen(b)
		return null
	}

	static __typeInfo = $.registerStructType(
		"main.PJ",
		() => new PJ(),
		() => [$.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("UnmarshalJSON", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true)],
		PJ,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class VJ {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): VJ {
		return new VJ(true, this.X)
	}

	public __goscriptAssign(source: VJ): this {
		this.X = source.X
		return this
	}

	public MarshalJSON(): [$.Slice<number>, $.GoError] {
		const p = this;
		if (p.X < 0) {
			return [null, errors.New("neg")]
		}
		if (p.X == 0) {
			return [new Uint8Array([123, 98, 97, 100]), null]
		}
		return [new Uint8Array([123, 34, 97, 34, 32, 58, 32, 34, 60, 62, 34, 125]), null]
	}

	static __typeInfo = $.registerStructType(
		"main.VJ",
		() => new VJ(),
		() => [$.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])],
		VJ,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class PText {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): PText {
		return new PText(true, this.s)
	}

	public __goscriptAssign(source: PText): this {
		this.s = source.s
		return this
	}

	public MarshalText(): [$.Slice<number>, $.GoError] {
		const p: PText | $.VarRef<PText> | null = this;
		if (p == null) {
			return [new Uint8Array([78, 73, 76]), null]
		}
		return [$.stringToBytes($.pointerValue<PText>(p).s), null]
	}

	static __typeInfo = $.registerStructType(
		"main.PText",
		() => new PText(),
		() => [$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true)],
		PText,
		() => [/* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_unmarshal_errors" })]
	)
}

export class Emb {
	public declare A: number

	public declare B: string

	constructor(__goscriptValue?: boolean, A$?: number, B$?: string) {
		this.A = A$ ?? 0
		this.B = B$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Emb {
		return new Emb(true, this.A, this.B)
	}

	public __goscriptAssign(source: Emb): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Emb",
		() => new Emb(),
		[],
		Emb,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true, { tag: "json:\"b,omitempty\"" })]
	)
}

export class EmbP {
	public declare C: number

	public declare A: number

	constructor(__goscriptValue?: boolean, C$?: number, A$?: number) {
		this.C = C$ ?? 0
		this.A = A$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): EmbP {
		return new EmbP(true, this.C, this.A)
	}

	public __goscriptAssign(source: EmbP): this {
		this.C = source.C
		this.A = source.A
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.EmbP",
		() => new EmbP(),
		[],
		EmbP,
		() => [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [1], 8, true)]
	)
}

export class All {
	public declare Emb: Emb

	public declare EmbP: EmbP | $.VarRef<EmbP> | null

	public declare I: number

	public declare PI: $.VarRef<number> | null

	public declare F: number

	public declare Bl: boolean

	public declare S: string

	public declare N: json.Number

	public declare NS: json.Number

	public declare By: $.Slice<number>

	public declare Ar: Uint8Array

	public declare M: globalThis.Map<string, number> | null

	public declare MI: globalThis.Map<number, string> | null

	public declare MC: globalThis.Map<Color, Color> | null

	public declare Any: any

	public declare Raw: json.RawMessage

	public declare T: time.Time

	public declare D: time.Duration

	public declare P: PJ | $.VarRef<PJ> | null

	public declare V: PJ

	public declare Sl: $.Slice<PJ>

	public declare Dash: number

	public declare Dsh2: number

	public declare un: number

	public declare U64: bigint

	public declare I64: bigint

	public declare F32: number

	public declare Z: {}

	public declare Pt: PText

	public declare PPt: PText | $.VarRef<PText> | null

	constructor(__goscriptValue?: boolean, Emb$?: Emb, EmbP$?: EmbP | $.VarRef<EmbP> | null, I$?: number, PI$?: $.VarRef<number> | null, F$?: number, Bl$?: boolean, S$?: string, N$?: json.Number, NS$?: json.Number, By$?: $.Slice<number>, Ar$?: Uint8Array, M$?: globalThis.Map<string, number> | null, MI$?: globalThis.Map<number, string> | null, MC$?: globalThis.Map<Color, Color> | null, Any$?: any, Raw$?: json.RawMessage, T$?: time.Time, D$?: time.Duration, P$?: PJ | $.VarRef<PJ> | null, V$?: PJ, Sl$?: $.Slice<PJ>, Dash$?: number, Dsh2$?: number, un$?: number, U64$?: bigint, I64$?: bigint, F32$?: number, Z$?: {}, Pt$?: PText, PPt$?: PText | $.VarRef<PText> | null) {
		this.Emb = Emb$ ?? new Emb(true)
		this.EmbP = EmbP$ ?? (null! as EmbP | $.VarRef<EmbP> | null)
		this.I = I$ ?? 0
		this.PI = PI$ ?? (null! as $.VarRef<number> | null)
		this.F = F$ ?? 0
		this.Bl = Bl$ ?? false
		this.S = S$ ?? ""
		this.N = N$ ?? ""
		this.NS = NS$ ?? ""
		this.By = By$ ?? (null! as $.Slice<number>)
		this.Ar = Ar$ ?? $.arrayValue(new Uint8Array(3))
		this.M = M$ ?? (null! as globalThis.Map<string, number> | null)
		this.MI = MI$ ?? (null! as globalThis.Map<number, string> | null)
		this.MC = MC$ ?? (null! as globalThis.Map<Color, Color> | null)
		this.Any = Any$ ?? (null! as any)
		this.Raw = Raw$ ?? (null! as json.RawMessage)
		this.T = T$ ?? $.markAsStructValue(new time.Time())
		this.D = D$ ?? 0n
		this.P = P$ ?? (null! as PJ | $.VarRef<PJ> | null)
		this.V = V$ ?? new PJ(true)
		this.Sl = Sl$ ?? (null! as $.Slice<PJ>)
		this.Dash = Dash$ ?? 0
		this.Dsh2 = Dsh2$ ?? 0
		this.un = un$ ?? 0
		this.U64 = U64$ ?? 0n
		this.I64 = I64$ ?? 0n
		this.F32 = F32$ ?? 0
		this.Z = Z$ ?? {}
		this.Pt = Pt$ ?? new PText(true)
		this.PPt = PPt$ ?? (null! as PText | $.VarRef<PText> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): All {
		return new All(true, this.Emb.clone(), this.EmbP, this.I, this.PI, this.F, this.Bl, this.S, this.N, this.NS, this.By, $.cloneArrayValue(this.Ar, __goscriptStatic0()), this.M, this.MI, this.MC, this.Any, this.Raw, $.markAsStructValue($.cloneStructValue(this.T)), this.D, this.P, this.V.clone(), this.Sl, this.Dash, this.Dsh2, this.un, this.U64, this.I64, this.F32, this.Z, this.Pt.clone(), this.PPt)
	}

	public __goscriptAssign(source: All): this {
		this.Emb.__goscriptAssign(source.Emb)
		this.EmbP = source.EmbP
		this.I = source.I
		this.PI = source.PI
		this.F = source.F
		this.Bl = source.Bl
		this.S = source.S
		this.N = source.N
		this.NS = source.NS
		this.By = source.By
		this.Ar = $.assignFieldValue(this.Ar, source.Ar, __goscriptStatic0())
		this.M = source.M
		this.MI = source.MI
		this.MC = source.MC
		this.Any = $.assignFieldValue(this.Any, source.Any)
		this.Raw = source.Raw
		$.assignStruct(this.T, source.T)
		this.D = source.D
		this.P = source.P
		this.V.__goscriptAssign(source.V)
		this.Sl = source.Sl
		this.Dash = source.Dash
		this.Dsh2 = source.Dsh2
		this.un = source.un
		this.U64 = source.U64
		this.I64 = source.I64
		this.F32 = source.F32
		this.Z = $.assignFieldValue(this.Z, source.Z, { kind: $.TypeKind.Struct, methods: [], fields: [] })
		this.Pt.__goscriptAssign(source.Pt)
		this.PPt = source.PPt
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.All",
		() => new All(),
		[],
		All,
		() => [/* @__PURE__ */ $.structField("Emb", "main.Emb", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("EmbP", /* @__PURE__ */ $.pointerType("main.EmbP"), [1], 24, true, { anonymous: true }), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [2], 32, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("PI", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [3], 40, true, { tag: "json:\"pi,string\"" }), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [4], 48, true, { tag: "json:\"f,string\"" }), /* @__PURE__ */ $.structField("Bl", /* @__PURE__ */ $.basicType("bool"), [5], 56, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [6], 64, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("string", "json.Number"), [7], 80, true, { tag: "json:\"n\"" }), /* @__PURE__ */ $.structField("NS", /* @__PURE__ */ $.basicType("string", "json.Number"), [8], 96, true, { tag: "json:\"ns,string\"" }), /* @__PURE__ */ $.structField("By", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [9], 112, true, { tag: "json:\"by\"" }), /* @__PURE__ */ $.structField("Ar", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3), [10], 136, true, { tag: "json:\"ar\"" }), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [11], 144, true, { tag: "json:\"m,omitempty\"" }), /* @__PURE__ */ $.structField("MI", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")), [12], 152, true, { tag: "json:\"mi\"" }), /* @__PURE__ */ $.structField("MC", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Color"), /* @__PURE__ */ $.basicType("int", "main.Color")), [13], 160, true, { tag: "json:\"mc\"" }), /* @__PURE__ */ $.structField("Any", { kind: $.TypeKind.Interface, methods: [] }, [14], 168, true, { tag: "json:\"any\"" }), /* @__PURE__ */ $.structField("Raw", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value"), [15], 184, true, { tag: "json:\"raw\"" }), /* @__PURE__ */ $.structField("T", __goscriptStatic1(), [16], 208, true, { tag: "json:\"t,omitzero\"", goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("int64", "time.Duration"), [17], 232, true, { tag: "json:\"d\"" }), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.PJ"), [18], 240, true, { tag: "json:\"p\"" }), /* @__PURE__ */ $.structField("V", "main.PJ", [19], 248, true, { tag: "json:\"v\"" }), /* @__PURE__ */ $.structField("Sl", /* @__PURE__ */ $.sliceType("main.PJ"), [20], 256, true, { tag: "json:\"sl\"" }), /* @__PURE__ */ $.structField("Dash", /* @__PURE__ */ $.basicType("int"), [21], 280, true, { tag: "json:\"-\"" }), /* @__PURE__ */ $.structField("Dsh2", /* @__PURE__ */ $.basicType("int"), [22], 288, true, { tag: "json:\"-,\"" }), /* @__PURE__ */ $.structField("un", /* @__PURE__ */ $.basicType("int"), [23], 296, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_unmarshal_errors" }), /* @__PURE__ */ $.structField("U64", /* @__PURE__ */ $.basicType("uint64"), [24], 304, true, { tag: "json:\"u64\"" }), /* @__PURE__ */ $.structField("I64", /* @__PURE__ */ $.basicType("int64"), [25], 312, true, { tag: "json:\"i64\"" }), /* @__PURE__ */ $.structField("F32", /* @__PURE__ */ $.basicType("float32"), [26], 320, true, { tag: "json:\"f32\"" }), /* @__PURE__ */ $.structField("Z", { kind: $.TypeKind.Struct, methods: [], fields: [] }, [27], 324, true, { tag: "json:\"z,omitzero\"" }), /* @__PURE__ */ $.structField("Pt", "main.PText", [28], 328, true, { tag: "json:\"pt\"" }), /* @__PURE__ */ $.structField("PPt", /* @__PURE__ */ $.pointerType("main.PText"), [29], 344, true, { tag: "json:\"ppt\"" })]
	)
}

export class Rec {
	public declare V: number

	public declare N: Rec | $.VarRef<Rec> | null

	public declare L: $.Slice<Rec>

	public declare M: globalThis.Map<string, Rec | $.VarRef<Rec> | null> | null

	constructor(__goscriptValue?: boolean, V$?: number, N$?: Rec | $.VarRef<Rec> | null, L$?: $.Slice<Rec>, M$?: globalThis.Map<string, Rec | $.VarRef<Rec> | null> | null) {
		this.V = V$ ?? 0
		this.N = N$ ?? (null! as Rec | $.VarRef<Rec> | null)
		this.L = L$ ?? (null! as $.Slice<Rec>)
		this.M = M$ ?? (null! as globalThis.Map<string, Rec | $.VarRef<Rec> | null> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Rec {
		return new Rec(true, this.V, this.N, this.L, this.M)
	}

	public __goscriptAssign(source: Rec): this {
		this.V = source.V
		this.N = source.N
		this.L = source.L
		this.M = source.M
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Rec",
		() => new Rec(),
		[],
		Rec,
		() => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.pointerType("main.Rec"), [1], 8, true), /* @__PURE__ */ $.structField("L", /* @__PURE__ */ $.sliceType("main.Rec"), [2], 16, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Rec")), [3], 40, true)]
	)
}

export class nested {
	public declare In: {"X": $.Slice<{"Y": number}>}

	public declare Q: globalThis.Map<string, Emb> | null

	constructor(__goscriptValue?: boolean, In$?: {"X": $.Slice<{"Y": number}>}, Q$?: globalThis.Map<string, Emb> | null) {
		this.In = In$ ?? $.anonymousStructValue({"X": null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), [0], 0, true)] })
		this.Q = Q$ ?? (null! as globalThis.Map<string, Emb> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nested {
		return new nested(true, $.markAsStructValue($.cloneStructValue(this.In)), this.Q)
	}

	public __goscriptAssign(source: nested): this {
		$.assignStruct(this.In, source.In)
		this.Q = source.Q
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.nested",
		() => new nested(),
		[],
		nested,
		() => [/* @__PURE__ */ $.structField("In", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), [0], 0, true)] }, [0], 0, true), /* @__PURE__ */ $.structField("Q", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Emb"), [1], 24, true)]
	)
}

export class badKey {
	public declare a: number

	constructor(__goscriptValue?: boolean, a$?: number) {
		this.a = a$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): badKey {
		return new badKey(true, this.a)
	}

	public __goscriptAssign(source: badKey): this {
		this.a = source.a
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.badKey",
		() => new badKey(),
		[],
		badKey,
		() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_unmarshal_errors" })]
	)
}

export class tm {
	public declare A: number

	public declare B: number

	constructor(__goscriptValue?: boolean, A$?: number, B$?: number) {
		this.A = A$ ?? 0
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): tm {
		return new tm(true, this.A, this.B)
	}

	public __goscriptAssign(source: tm): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	public MarshalText(): [$.Slice<number>, $.GoError] {
		const t = this;
		return [$.stringToBytes((fmt.Sprint($.basicInterfaceValue(t.A, "int"), "-", $.basicInterfaceValue(t.B, "int")) as string)), null]
	}

	public UnmarshalText(b: $.Slice<number>): $.GoError {
		const t: tm | $.VarRef<tm> | null = this;
		const t$: tm = t == null ? $.pointerTarget<tm>(t) : (t as any).__isVarRef === true ? (t as any).value : (t as any).__goValue === undefined ? (t as any) : $.pointerTarget<tm>(t)
		let [, e] = fmt.Sscanf($.bytesToString(b), "%d-%d", $.interfaceValue($.fieldRef((t$ as tm), "A"), "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.fieldRef((t$ as tm), "B"), "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
		return e
	}

	static __typeInfo = $.registerStructType(
		"main.tm",
		() => new tm(),
		() => [$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("UnmarshalText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true)],
		tm,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("int"), [1], 8, true)]
	)
}

export function Color_MarshalText(c: Color): [$.Slice<number>, $.GoError] {
	return [$.stringToBytes((fmt.Sprintf("c%d", $.basicInterfaceValue(c, "int")) as string)), null]
}

export function Color_UnmarshalText(c: $.VarRef<Color> | null, b: $.Slice<number>): $.GoError {
	let [, e] = fmt.Sscanf($.bytesToString(b), "c%d", $.interfaceValue(c, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
	return e
}

export function sh(tag: string, v: any): void {
	let __goscriptTuple0: any = (json.Marshal(v) as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple0[0]
	let e: $.GoError = __goscriptTuple0[1]
	fmt.Printf("%s: %s | %v | %T\n", tag, $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (e as any), (e as any))
	let me: $.VarRef<json.MarshalerError | $.VarRef<json.MarshalerError> | null> = $.varRef(null! as json.MarshalerError | $.VarRef<json.MarshalerError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(me, "**json.MarshalerError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.MarshalerError"))))) {
		fmt.Println("  me", ($.pointerValue<json.MarshalerError>(me.value).Type as any), ($.pointerValue<json.MarshalerError>(me.value).Err as any), (errors.Unwrap($.pointerValueOrNil($.interfaceValue<$.GoError>(me.value, "*json.MarshalerError", __goscriptStatic2()))!) as any))
	}
	let ut: $.VarRef<json.UnsupportedTypeError | $.VarRef<json.UnsupportedTypeError> | null> = $.varRef(null! as json.UnsupportedTypeError | $.VarRef<json.UnsupportedTypeError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(ut, "**json.UnsupportedTypeError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnsupportedTypeError"))))) {
		fmt.Println("  ut", ($.pointerValue<json.UnsupportedTypeError>(ut.value).Type as any), $.namedValueInterfaceValue<any>(($.pointerValue<Exclude<reflect.Type, null>>($.pointerValue<json.UnsupportedTypeError>(ut.value).Type).Kind() as reflect.Kind), "reflect.Kind", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()))
	}
	let uv: $.VarRef<json.UnsupportedValueError | $.VarRef<json.UnsupportedValueError> | null> = $.varRef(null! as json.UnsupportedValueError | $.VarRef<json.UnsupportedValueError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(uv, "**json.UnsupportedValueError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnsupportedValueError"))))) {
		fmt.Println("  uv", $.pointerValue<json.UnsupportedValueError>(uv.value).Str)
	}
}

export function un(tag: string, s: string, p: any): void {
	let e = (json.Unmarshal($.stringToBytes(s), p) as $.GoError)
	fmt.Printf("%s: %s => %+v | %v | %T\n", tag, s, reflect.ValueOf(p).Elem().Interface(), (e as any), (e as any))
	let te: $.VarRef<json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null> = $.varRef(null! as json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(te, "**json.UnmarshalTypeError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnmarshalTypeError"))))) {
		fmt.Printf("  te %q %v %d %q %q %v\n", $.pointerValue<json.UnmarshalTypeError>(te.value).Value, ($.pointerValue<json.UnmarshalTypeError>(te.value).Type as any), $.basicInterfaceValue($.pointerValue<json.UnmarshalTypeError>(te.value).Offset, "int64"), $.pointerValue<json.UnmarshalTypeError>(te.value).Struct, $.pointerValue<json.UnmarshalTypeError>(te.value).Field, ($.pointerValue<json.UnmarshalTypeError>(te.value).Err as any))
		fmt.Println("  k", $.namedValueInterfaceValue<any>(($.pointerValue<Exclude<reflect.Type, null>>($.pointerValue<json.UnmarshalTypeError>(te.value).Type).Kind() as reflect.Kind), "reflect.Kind", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()))
	}
	let se: $.VarRef<json.SyntaxError | $.VarRef<json.SyntaxError> | null> = $.varRef(null! as json.SyntaxError | $.VarRef<json.SyntaxError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(se, "**json.SyntaxError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.SyntaxError"))))) {
		fmt.Println("  se", $.basicInterfaceValue($.pointerValue<json.SyntaxError>(se.value).Offset, "int64"))
	}
}

export function testUnmarshal(): void {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["null", "true", "1", "-1.5", "300", "\"a\"", "\"12\"", "\"c5\"", "[1,2]", "[1,\"a\",3]", "{}", "{\"A\":1,\"b\":\"x\"}", "{\"A\":\"x\"}", "", "[1,", "{\"a\":", "{\"a\":1,}", "trux", "1 2", "01", "\"\\x\"", "\"\\ud800\"", "[1}", "\"aGV5\"", "\"2020-01-02T03:04:05Z\""]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let i = $.varRef(0)
		un("int", s, $.interfaceValue(i, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
		let i8 = $.varRef(3)
		un("int8", s, $.interfaceValue(i8, "*int8", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int8"))))
		let u = $.varRef(0)
		un("uint", s, $.interfaceValue(u, "*uint", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint"))))
		let f = $.varRef(0)
		un("float", s, $.interfaceValue(f, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64"))))
		let f32 = $.varRef(0)
		un("f32", s, $.interfaceValue(f32, "*float32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32"))))
		let str = $.varRef("old")
		un("string", s, $.interfaceValue(str, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))))
		let b = $.varRef(false)
		un("bool", s, $.interfaceValue(b, "*bool", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("bool"))))
		let a: $.VarRef<any> = $.varRef(null! as any)
		un("any", s, $.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })))
		let sl: $.VarRef<$.Slice<number>> = $.varRef($.arrayToSlice<number>([9, 8, 7]))
		un("slice", s, $.interfaceValue(sl, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))))
		let ar = $.varRef($.arrayValue([9, 8]))
		un("array", s, $.interfaceValue(ar, "*[2]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))))
		let m: $.VarRef<globalThis.Map<string, number> | null> = $.varRef($.makeMap<string, number>([["z", 1]]))
		un("map", s, $.interfaceValue(m, "*map[string]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))))
		let mi: $.VarRef<globalThis.Map<number, number> | null> = $.varRef($.makeMap<number, number>([]))
		un("mapi", s, $.interfaceValue(mi, "*map[int]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))))
		let st = $.varRef(new Emb(true, 5, "k"))
		un("struct", s, $.interfaceValue(st, "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb")))
		let p: $.VarRef<$.VarRef<number> | null> = $.varRef(null! as $.VarRef<number> | null)
		let e: $.GoError = (json.Unmarshal($.stringToBytes(s), $.interfaceValue(p, "**int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))) as $.GoError)
		fmt.Println("ptr", p.value == null, (e as any))
		let by: $.VarRef<$.Slice<number>> = $.varRef(new Uint8Array([122, 122]))
		un("bytes", s, $.interfaceValue(by, "*[]byte", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))))
		let n: $.VarRef<json.Number> = $.varRef("")
		un("number", s, $.namedValueInterfaceValue<any>(n, "*json.Number", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic8()))
		let r: $.VarRef<json.RawMessage> = $.varRef(null! as json.RawMessage)
		un("raw", s, $.namedValueInterfaceValue<any>(r, "*jsontext.Value", __goscriptStatic9(), __goscriptStatic10(), __goscriptStatic11()))
		let c: $.VarRef<Color> = $.varRef(0)
		un("color", s, $.namedValueInterfaceValue<any>(c, "*main.Color", __goscriptStatic12(), __goscriptStatic13(), __goscriptStatic14()))
		let pj: $.VarRef<PJ> = $.varRef(new PJ(true))
		un("pj", s, $.interfaceValue(pj, "*main.PJ", /* @__PURE__ */ $.pointerType("main.PJ")))
		let t = $.varRef($.markAsStructValue(new time.Time()))
		un("time", s, $.interfaceValue(t, "*time.Time", __goscriptStatic15()))
		let x: $.VarRef<ifc | null> = $.varRef(null! as ifc | null)
		un("ifc", s, $.interfaceValue(x, "*main.ifc", /* @__PURE__ */ $.pointerType("main.ifc")))
		let z = $.varRef($.markAsStructValue(new big.Int()))
		e = (json.Unmarshal($.stringToBytes(s), $.interfaceValue(z, "*big.Int", __goscriptStatic16())) as $.GoError)
		fmt.Println("big", z.value.String(), (e as any))
		let sts: $.VarRef<$.Slice<Emb>> = $.varRef($.arrayToSlice<Emb>([new Emb(true, 1, "q")]))
		un("structs", s, $.interfaceValue(sts, "*[]main.Emb", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType("main.Emb"))))
		fmt.Println("valid", json.Valid($.stringToBytes(s)))
		let bf = $.varRef($.markAsStructValue(new bytes.Buffer()))
		e = json.Compact(bf, $.stringToBytes(s))
		fmt.Println("compact", bf.value.String(), (e as any))
		bf.value.Reset()
		e = json.Indent(bf, $.stringToBytes(s), ">", "  ")
		fmt.Println("indent", bf.value.String(), (e as any))
	}
	un("nested", "{\"In\":{\"X\":[{\"Y\":1},{\"Y\":\"a\"}]},\"Q\":{\"k\":{\"A\":true}}}", $.interfaceValue(new nested(), "*main.nested", /* @__PURE__ */ $.pointerType("main.nested")))
	un("nested2", "{\"Q\":{\"k\":{\"A\":true}}}", $.interfaceValue(new nested(), "*main.nested", /* @__PURE__ */ $.pointerType("main.nested")))
	un("nested3", "{\"In\":[1]}", $.interfaceValue(new nested(), "*main.nested", /* @__PURE__ */ $.pointerType("main.nested")))
	un("nested4", "{\"in\":{\"x\":[{\"y\":4}]}}", $.interfaceValue(new nested(), "*main.nested", /* @__PURE__ */ $.pointerType("main.nested")))
	un("nocolon", "{\"In\" 1}", $.interfaceValue(new nested(), "*main.nested", /* @__PURE__ */ $.pointerType("main.nested")))
	un("rec", "{\"V\":1,\"N\":{\"V\":2,\"L\":[{\"V\":3}]},\"M\":{\"a\":{\"V\":4},\"b\":null}}", $.interfaceValue($.varRef<{"V": number}>($.anonymousStructValue({"V": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })), "*struct{V int}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })))
	un("tm", "{\"1-2\":3,\"4-5\":6}", $.interfaceValue($.varRef<globalThis.Map<tm, number> | null>(null! as globalThis.Map<tm, number> | null), "*map[main.tm]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType("main.tm", /* @__PURE__ */ $.basicType("int")))))
	un("tmbad", "{\"x\":3}", $.interfaceValue($.varRef<globalThis.Map<tm, number> | null>(null! as globalThis.Map<tm, number> | null), "*map[main.tm]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType("main.tm", /* @__PURE__ */ $.basicType("int")))))
	un("mb", "{\"true\":3}", $.interfaceValue($.varRef<globalThis.Map<boolean, number> | null>(null! as globalThis.Map<boolean, number> | null), "*map[bool]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("bool"), /* @__PURE__ */ $.basicType("int")))))
	un("mi8", "{\"300\":3}", $.interfaceValue($.varRef<globalThis.Map<number, number> | null>(null! as globalThis.Map<number, number> | null), "*map[int8]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int8"), /* @__PURE__ */ $.basicType("int")))))
	un("dup", "{\"A\":1,\"A\":2,\"a\":3}", $.interfaceValue(new Emb(), "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb")))
	un("caseless", "{\"a\":3,\"B\":\"up\"}", $.interfaceValue(new Emb(), "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb")))
	un("numstr", "{\"I\":\"12x\"}", $.interfaceValue($.varRef<{"I": number}>($.anonymousStructValue({"I": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\",string\"" })] })), "*struct{I int \"json:\\\",string\\\"\"}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\",string\"" })] })))
	un("numstr2", "{\"I\":12}", $.interfaceValue($.varRef<{"I": number}>($.anonymousStructValue({"I": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\",string\"" })] })), "*struct{I int \"json:\\\",string\\\"\"}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\",string\"" })] })))
	un("numstr3", "{\"I\":null,\"S\":\"\\\"a\\\"\",\"B\":\"true\",\"F\":\"1.5\",\"P\":\"3\"}", $.interfaceValue($.varRef<{"I": number, "S": string, "B": boolean, "F": number}>($.anonymousStructValue({"I": 0, "S": "", "B": false, "F": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [1], 8, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("bool"), [2], 24, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [3], 32, true, { tag: "json:\",string\"" })] })), "*struct{I int \"json:\\\",string\\\"\"; S string \"json:\\\",string\\\"\"; B bool \"json:\\\",string\\\"\"; F float64 \"json:\\\",string\\\"\"}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [1], 8, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("bool"), [2], 24, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [3], 32, true, { tag: "json:\",string\"" })] })))
	un("strbad", "{\"S\":\"a\"}", $.interfaceValue($.varRef<{"S": string}>($.anonymousStructValue({"S": ""}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [0], 0, true, { tag: "json:\",string\"" })] })), "*struct{S string \"json:\\\",string\\\"\"}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [0], 0, true, { tag: "json:\",string\"" })] })))
	fmt.Println(((json.Unmarshal(new Uint8Array([49]), null) as $.GoError) as any), ((json.Unmarshal(new Uint8Array([49]), $.basicInterfaceValue(3, "int")) as $.GoError) as any), ((json.Unmarshal(new Uint8Array([49]), $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as $.GoError) as any), ((json.Unmarshal(new Uint8Array([49]), {}) as $.GoError) as any))
	let any1: $.VarRef<any> = $.varRef($.interfaceValue(new Emb(false, 1), "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb")))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 98, 34, 58, 34, 122, 34, 125]), $.interfaceValue(any1, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as $.GoError) as any), $.pointerValue<Emb>(((any1.value as any)?.__goType === "*main.Emb" && (any1.value as any).__goValue === undefined && (any1.value as any).__isTypedNil !== true ? ((any1.value as any) as Emb | $.VarRef<Emb> | null) : $.mustTypeAssert<Emb | $.VarRef<Emb> | null>(any1.value, /* @__PURE__ */ $.pointerType("main.Emb")))).B, $.basicInterfaceValue($.pointerValue<Emb>(((any1.value as any)?.__goType === "*main.Emb" && (any1.value as any).__goValue === undefined && (any1.value as any).__isTypedNil !== true ? ((any1.value as any) as Emb | $.VarRef<Emb> | null) : $.mustTypeAssert<Emb | $.VarRef<Emb> | null>(any1.value, /* @__PURE__ */ $.pointerType("main.Emb")))).A, "int"))
	let any2: $.VarRef<any> = $.varRef($.structInterfaceValue(new Emb(true, 1), "main.Emb", "main.Emb"))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 98, 34, 58, 34, 122, 34, 125]), $.interfaceValue(any2, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as $.GoError) as any), any2.value)
	let mp: $.VarRef<globalThis.Map<string, Emb> | null> = $.varRef($.makeMap<string, Emb>([["a", new Emb(true, 1, "x")]]))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 97, 34, 58, 123, 34, 65, 34, 58, 50, 125, 125]), $.interfaceValue(mp, "*map[string]main.Emb", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Emb")))) as $.GoError) as any), $.interfaceValue(mp.value, "map[string]main.Emb", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Emb")))
	let mpp: $.VarRef<globalThis.Map<string, Emb | $.VarRef<Emb> | null> | null> = $.varRef($.makeMap<string, Emb | $.VarRef<Emb> | null>([["a", new Emb(false, 1, "x")]]))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 97, 34, 58, 123, 34, 65, 34, 58, 50, 125, 125]), $.interfaceValue(mpp, "*map[string]*main.Emb", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Emb"))))) as $.GoError) as any), $.structInterfaceValue(($.pointerValue<Emb>($.mapGet<string, Emb | $.VarRef<Emb> | null, Emb | $.VarRef<Emb> | null>(mpp.value, "a", null)[0])).clone(), "main.Emb", "main.Emb"))
	let deep = strings.Repeat("[", 10001) + strings.Repeat("]", 10001)
	let da: $.VarRef<any> = $.varRef(null! as any)
	fmt.Println(((json.Unmarshal($.stringToBytes(deep), $.interfaceValue(da, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as $.GoError) as any))
	let h = $.varRef($.markAsStructValue(new bytes.Buffer()))
	json.HTMLEscape(h, new Uint8Array([123, 34, 97, 34, 58, 34, 60, 98, 62, 38, 226, 128, 168, 34, 125]))
	fmt.Println(h.value.String())
	let __goscriptTuple1: any = (json.MarshalIndent($.interfaceValue($.makeMap<string, any>([["a", $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))], ["b", $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))], ["c", $.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))], ["d", $.interfaceValue($.makeMap<string, any>([["e", null]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })), "p", "\t") as [$.Slice<number>, $.GoError])
	let bi: $.Slice<number> = __goscriptTuple1[0]
	let e: $.GoError = __goscriptTuple1[1]
	fmt.Println($.bytesToString(bi), (e as any))
}

export async function main(): globalThis.Promise<void> {
	testUnmarshal()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("json.MarshalerError"), "json.MarshalerError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Unwrap", [], ["error"], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({String: (receiver: any) => (reflect.Kind_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.basicType("uint", "reflect.Kind"))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({Float64: (receiver: any) => (json.Number_Float64 as any)($.pointerValue(receiver)), Int64: (receiver: any) => (json.Number_Int64 as any)($.pointerValue(receiver)), MarshalJSONTo: (receiver: any, ...args: any[]) => (json.Number_MarshalJSONTo as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), String: (receiver: any) => (json.Number_String as any)($.pointerValue(receiver)), UnmarshalJSONFrom: (receiver: any, ...args: any[]) => (json.Number_UnmarshalJSONFrom as any)(receiver, ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string", "json.Number")))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ([$.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), "error"]), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64"), "error"]), $.methodSignature("MarshalJSONTo", [["enc", /* @__PURE__ */ $.pointerType("jsontext.Encoder")]], ["error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("UnmarshalJSONFrom", [["dec", /* @__PURE__ */ $.pointerType("jsontext.Decoder")]], ["error"])])
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({Canonicalize: (receiver: any, ...args: any[]) => (jsontext.Value_Canonicalize as any)(receiver, ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (jsontext.Value_Clone as any)($.pointerValue(receiver)), Compact: (receiver: any, ...args: any[]) => (jsontext.Value_Compact as any)(receiver, ...$.stripGenericTypeArgs(args)), Format: (receiver: any, ...args: any[]) => (jsontext.Value_Format as any)(receiver, ...$.stripGenericTypeArgs(args)), Indent: (receiver: any, ...args: any[]) => (jsontext.Value_Indent as any)(receiver, ...$.stripGenericTypeArgs(args)), IsValid: (receiver: any, ...args: any[]) => (jsontext.Value_IsValid as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Kind: (receiver: any) => (jsontext.Value_Kind as any)($.pointerValue(receiver)), MarshalJSON: (receiver: any) => (jsontext.Value_MarshalJSON as any)($.pointerValue(receiver)), String: (receiver: any) => (jsontext.Value_String as any)($.pointerValue(receiver)), UnmarshalJSON: (receiver: any, ...args: any[]) => (jsontext.Value_UnmarshalJSON as any)(receiver, ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value")))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ([$.methodSignature("Canonicalize", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], ["error"], false, true), $.methodSignature("Clone", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value")]), $.methodSignature("Compact", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], ["error"], false, true), $.methodSignature("Format", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], ["error"], false, true), $.methodSignature("Indent", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], ["error"], false, true), $.methodSignature("IsValid", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], [/* @__PURE__ */ $.basicType("bool")], false, true), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint8", "jsontext.Kind")]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("UnmarshalJSON", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"]), $.methodSignature("format", [["opts1", /* @__PURE__ */ $.sliceType("jsonopts.Options")], ["opts2", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], ["error"])])
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({MarshalText: (receiver: any) => (Color_MarshalText as any)($.pointerValue(receiver)), UnmarshalText: (receiver: any, ...args: any[]) => (Color_UnmarshalText as any)(receiver, ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.Color")))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ([$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("UnmarshalText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"])])
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("time.Time"), "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("big.Int"), "big.Int", () => [$.methodSignature("Abs", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Add", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("And", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("AndNot", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Append", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("Binomial", [["n", /* @__PURE__ */ $.basicType("int64")], ["k", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Bit", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("BitLen", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Bits", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cmp", [["y", /* @__PURE__ */ $.pointerType("big.Int")]], [["r", /* @__PURE__ */ $.basicType("int")]], true), $.methodSignature("CmpAbs", [["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Div", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("DivMod", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["m", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Divide", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["r", /* @__PURE__ */ $.pointerType("big.Int")], ["mode", /* @__PURE__ */ $.basicType("uint8", "big.RoundingMode")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Exp", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["m", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("FillBytes", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Format", [["s", "fmt.State"], ["ch", /* @__PURE__ */ $.basicType("int32")]], [], true), $.methodSignature("GCD", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["a", /* @__PURE__ */ $.pointerType("big.Int")], ["b", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("GobDecode", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("IsInt64", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("IsUint64", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Lsh", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("MarshalText", [], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("Mod", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ModInverse", [["g", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ModSqrt", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["p", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Mul", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("MulRange", [["a", /* @__PURE__ */ $.basicType("int64")], ["b", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Neg", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Not", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Or", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ProbablyPrime", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Quo", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("QuoRem", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["r", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rand", [["rnd", /* @__PURE__ */ $.pointerType("rand.Rand")], ["n", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rem", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rsh", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Scan", [["s", "fmt.ScanState"], ["ch", /* @__PURE__ */ $.basicType("int32")]], ["error"], true), $.methodSignature("Set", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBit", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["i", /* @__PURE__ */ $.basicType("int")], ["b", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBits", [["abs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"))]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBytes", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetInt64", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetString", [["s", /* @__PURE__ */ $.basicType("string")], ["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("SetUint64", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Sign", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Sqrt", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Sub", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Text", [["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("TrailingZeroBits", [], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("Uint64", [], [/* @__PURE__ */ $.basicType("uint64")], true), $.methodSignature("UnmarshalJSON", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Xor", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true)]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
