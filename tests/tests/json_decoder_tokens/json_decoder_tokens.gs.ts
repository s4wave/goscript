// Generated file based on json_decoder_tokens.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as encoding from "@goscript/encoding/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as math from "@goscript/math/index.js"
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
		() => [/* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_decoder_tokens" })]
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
		() => [/* @__PURE__ */ $.structField("Emb", "main.Emb", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("EmbP", /* @__PURE__ */ $.pointerType("main.EmbP"), [1], 24, true, { anonymous: true }), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [2], 32, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("PI", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [3], 40, true, { tag: "json:\"pi,string\"" }), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [4], 48, true, { tag: "json:\"f,string\"" }), /* @__PURE__ */ $.structField("Bl", /* @__PURE__ */ $.basicType("bool"), [5], 56, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [6], 64, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("string", "json.Number"), [7], 80, true, { tag: "json:\"n\"" }), /* @__PURE__ */ $.structField("NS", /* @__PURE__ */ $.basicType("string", "json.Number"), [8], 96, true, { tag: "json:\"ns,string\"" }), /* @__PURE__ */ $.structField("By", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [9], 112, true, { tag: "json:\"by\"" }), /* @__PURE__ */ $.structField("Ar", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3), [10], 136, true, { tag: "json:\"ar\"" }), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [11], 144, true, { tag: "json:\"m,omitempty\"" }), /* @__PURE__ */ $.structField("MI", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")), [12], 152, true, { tag: "json:\"mi\"" }), /* @__PURE__ */ $.structField("MC", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Color"), /* @__PURE__ */ $.basicType("int", "main.Color")), [13], 160, true, { tag: "json:\"mc\"" }), /* @__PURE__ */ $.structField("Any", { kind: $.TypeKind.Interface, methods: [] }, [14], 168, true, { tag: "json:\"any\"" }), /* @__PURE__ */ $.structField("Raw", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value"), [15], 184, true, { tag: "json:\"raw\"" }), /* @__PURE__ */ $.structField("T", __goscriptStatic1(), [16], 208, true, { tag: "json:\"t,omitzero\"", goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("int64", "time.Duration"), [17], 232, true, { tag: "json:\"d\"" }), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.PJ"), [18], 240, true, { tag: "json:\"p\"" }), /* @__PURE__ */ $.structField("V", "main.PJ", [19], 248, true, { tag: "json:\"v\"" }), /* @__PURE__ */ $.structField("Sl", /* @__PURE__ */ $.sliceType("main.PJ"), [20], 256, true, { tag: "json:\"sl\"" }), /* @__PURE__ */ $.structField("Dash", /* @__PURE__ */ $.basicType("int"), [21], 280, true, { tag: "json:\"-\"" }), /* @__PURE__ */ $.structField("Dsh2", /* @__PURE__ */ $.basicType("int"), [22], 288, true, { tag: "json:\"-,\"" }), /* @__PURE__ */ $.structField("un", /* @__PURE__ */ $.basicType("int"), [23], 296, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_decoder_tokens" }), /* @__PURE__ */ $.structField("U64", /* @__PURE__ */ $.basicType("uint64"), [24], 304, true, { tag: "json:\"u64\"" }), /* @__PURE__ */ $.structField("I64", /* @__PURE__ */ $.basicType("int64"), [25], 312, true, { tag: "json:\"i64\"" }), /* @__PURE__ */ $.structField("F32", /* @__PURE__ */ $.basicType("float32"), [26], 320, true, { tag: "json:\"f32\"" }), /* @__PURE__ */ $.structField("Z", { kind: $.TypeKind.Struct, methods: [], fields: [] }, [27], 324, true, { tag: "json:\"z,omitzero\"" }), /* @__PURE__ */ $.structField("Pt", "main.PText", [28], 328, true, { tag: "json:\"pt\"" }), /* @__PURE__ */ $.structField("PPt", /* @__PURE__ */ $.pointerType("main.PText"), [29], 344, true, { tag: "json:\"ppt\"" })]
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
		() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_decoder_tokens" })]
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

export async function testStream(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["{\"a\":[1,\"x\",null,true,{\"b\":1.5}]} 5 \"z\"", "[1 2]", "{\"a\" 1}", "[1,", "{\"a\":1]", "", "{1:2}", "]", "[,1]", "nulx", "{\"a\":,}", "1,2", "\"abc", "[tru]"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let d: json.Decoder | $.VarRef<json.Decoder> | null = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic2()))!)
		for (let i = 0; i < 30; i++) {
			let m = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).More() : json.Decoder.prototype.More.call($.pointerValue<json.Decoder>(d)))
			let [t, e] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Token() : json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(d)))
			fmt.Printf("%T %v %v %d %v %T\n", (t as any), (t as any), (e as any), $.basicInterfaceValue((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).InputOffset() : json.Decoder.prototype.InputOffset.call($.pointerValue<json.Decoder>(d))), "int64"), m, (e as any))
			if (e != null) {
				break
			}
		}
		d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic2()))!)
		void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).UseNumber() : json.Decoder.prototype.UseNumber.call($.pointerValue<json.Decoder>(d)))
		for (let i = 0; i < 10; i++) {
			let v: $.VarRef<any> = $.varRef(null! as any)
			let e = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))))
			let __goscriptTuple0: any = await io.ReadAll($.pointerValueOrNil((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Buffered() : json.Decoder.prototype.Buffered.call($.pointerValue<json.Decoder>(d))))!)
			let rest: $.Slice<number> = __goscriptTuple0[0]
			fmt.Printf("%T %v %v %q %d\n", v.value, v.value, (e as any), $.interfaceValue(rest, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).InputOffset() : json.Decoder.prototype.InputOffset.call($.pointerValue<json.Decoder>(d))), "int64"))
			if (e != null) {
				break
			}
		}
	}
	let d: json.Decoder | $.VarRef<json.Decoder> | null = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"A\":1,\"Zed\":2} {\"A\":3} [1,2"), "*strings.Reader", __goscriptStatic2()))!)
	void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).DisallowUnknownFields() : json.Decoder.prototype.DisallowUnknownFields.call($.pointerValue<json.Decoder>(d)))
	for (let i = 0; i < 4; i++) {
		let v: $.VarRef<Emb> = $.varRef(new Emb(true))
		fmt.Println((await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(v, "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb"))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(v, "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb")))) as any), $.structInterfaceValue((v.value).clone(), "main.Emb", "main.Emb"))
	}
	d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("[{\"A\":1},{\"A\":\"x\"},{\"A\":3}]"), "*strings.Reader", __goscriptStatic2()))!)
	fmt.Println(...(await (async () => { const __goscriptTupleArg0 = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Token() : json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(d))); return [(__goscriptTupleArg0[0] as any), (__goscriptTupleArg0[1] as any)] as [any, any] })()))
	while (await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).More() : json.Decoder.prototype.More.call($.pointerValue<json.Decoder>(d)))) {
		let v: $.VarRef<Emb> = $.varRef(new Emb(true))
		let e = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(v, "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb"))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(v, "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb"))))
		fmt.Println((e as any), $.structInterfaceValue((v.value).clone(), "main.Emb", "main.Emb"), $.basicInterfaceValue((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).InputOffset() : json.Decoder.prototype.InputOffset.call($.pointerValue<json.Decoder>(d))), "int64"))
		let te: $.VarRef<json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null> = $.varRef(null! as json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null)
		if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(te, "**json.UnmarshalTypeError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnmarshalTypeError"))))) {
			fmt.Println($.basicInterfaceValue($.pointerValue<json.UnmarshalTypeError>(te.value).Offset, "int64"), $.pointerValue<json.UnmarshalTypeError>(te.value).Field, $.pointerValue<json.UnmarshalTypeError>(te.value).Struct)
		}
	}
	fmt.Println(...(await (async () => { const __goscriptTupleArg1 = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Token() : json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(d))); return [(__goscriptTupleArg1[0] as any), (__goscriptTupleArg1[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg2 = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Token() : json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(d))); return [(__goscriptTupleArg2[0] as any), (__goscriptTupleArg2[1] as any)] as [any, any] })()))
	let b = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let en = json.NewEncoder($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic3()))!)
	void (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).SetEscapeHTML(false) : json.Encoder.prototype.SetEscapeHTML.call($.pointerValue<json.Encoder>(en), false))
	fmt.Println((await (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).Encode("<a>") : json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), "<a>")) as any), (await json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), $.interfaceValue($.makeMap<string, string>([["<", "&"]]), "map[string]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string")))) as any), (await (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).Encode($.structInterfaceValue(new VJ(true, 1), "main.VJ", "main.VJ")) : json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), $.structInterfaceValue(new VJ(true, 1), "main.VJ", "main.VJ"))) as any), (await (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).Encode($.basicInterfaceValue(math.NaN(), "float64")) : json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), $.basicInterfaceValue(math.NaN(), "float64"))) as any))
	void (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).SetIndent("", " ") : json.Encoder.prototype.SetIndent.call($.pointerValue<json.Encoder>(en), "", " "))
	fmt.Println((await (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).Encode($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) : json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as any), (await (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).Encode({}) : json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), {})) as any))
	void (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).SetIndent("", "") : json.Encoder.prototype.SetIndent.call($.pointerValue<json.Encoder>(en), "", ""))
	fmt.Println((await (en !== null && (en as any).__isVarRef !== true && (en as any).__goValue === undefined ? ((en as any) as json.Encoder).Encode($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) : json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(en), $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as any))
	fmt.Print(b.value.String())
	let n = globalThis.String("12")
	let [i, e] = json.Number_Int64(n)
	let [f, e2] = json.Number_Float64(n)
	fmt.Println($.basicInterfaceValue(i, "int64"), (e as any), $.basicInterfaceValue(f, "float64"), (e2 as any), json.Number_String(n))
	let __goscriptTuple1: any = json.Number_Int64(globalThis.String("1.5"))
	e = __goscriptTuple1[1]
	fmt.Println((e as any))
	fmt.Println(json.InvalidUnmarshalError.prototype.Error.call($.pointerValue<json.InvalidUnmarshalError>((new json.InvalidUnmarshalError()))), json.UnmarshalTypeError.prototype.Error.call($.pointerValue<json.UnmarshalTypeError>(((() => { const __goscriptLiteralField0 = reflect.TypeOf($.basicInterfaceValue(1, "int")); return new json.UnmarshalTypeError({Value: "x", Type: __goscriptLiteralField0}) })()))), json.UnmarshalTypeError.prototype.Error.call($.pointerValue<json.UnmarshalTypeError>(((() => { const __goscriptLiteralField1 = reflect.TypeOf(""); return new json.UnmarshalTypeError({Value: "x", Type: __goscriptLiteralField1, Struct: "S", Field: "f"}) })()))), json.UnsupportedTypeError.prototype.Error.call($.pointerValue<json.UnsupportedTypeError>(((() => { const __goscriptLiteralField2 = reflect.TypeOf($.basicInterfaceValue(1, "int")); return new json.UnsupportedTypeError({Type: __goscriptLiteralField2}) })()))), $.basicInterfaceValue($.pointerValue<json.SyntaxError>((new json.SyntaxError({Offset: 3n}))).Offset, "int64"))
}

export async function main(): globalThis.Promise<void> {
	await testStream()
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
	return __goscriptStatic2$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
