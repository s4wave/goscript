// Generated file based on json_marshal_values.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as encoding from "@goscript/encoding/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"
import * as big from "@goscript/math/big/index.js"
import * as netip from "@goscript/net/netip/index.js"
import * as url from "@goscript/net/url/index.js"
import * as reflect from "@goscript/reflect/index.js"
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
		() => [/* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values" })]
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
		() => [/* @__PURE__ */ $.structField("Emb", "main.Emb", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("EmbP", /* @__PURE__ */ $.pointerType("main.EmbP"), [1], 24, true, { anonymous: true }), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [2], 32, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("PI", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [3], 40, true, { tag: "json:\"pi,string\"" }), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [4], 48, true, { tag: "json:\"f,string\"" }), /* @__PURE__ */ $.structField("Bl", /* @__PURE__ */ $.basicType("bool"), [5], 56, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [6], 64, true, { tag: "json:\",string\"" }), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("string", "json.Number"), [7], 80, true, { tag: "json:\"n\"" }), /* @__PURE__ */ $.structField("NS", /* @__PURE__ */ $.basicType("string", "json.Number"), [8], 96, true, { tag: "json:\"ns,string\"" }), /* @__PURE__ */ $.structField("By", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [9], 112, true, { tag: "json:\"by\"" }), /* @__PURE__ */ $.structField("Ar", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3), [10], 136, true, { tag: "json:\"ar\"" }), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [11], 144, true, { tag: "json:\"m,omitempty\"" }), /* @__PURE__ */ $.structField("MI", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")), [12], 152, true, { tag: "json:\"mi\"" }), /* @__PURE__ */ $.structField("MC", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Color"), /* @__PURE__ */ $.basicType("int", "main.Color")), [13], 160, true, { tag: "json:\"mc\"" }), /* @__PURE__ */ $.structField("Any", { kind: $.TypeKind.Interface, methods: [] }, [14], 168, true, { tag: "json:\"any\"" }), /* @__PURE__ */ $.structField("Raw", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value"), [15], 184, true, { tag: "json:\"raw\"" }), /* @__PURE__ */ $.structField("T", "time.Time", [16], 208, true, { tag: "json:\"t,omitzero\"", goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("int64", "time.Duration"), [17], 232, true, { tag: "json:\"d\"" }), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.PJ"), [18], 240, true, { tag: "json:\"p\"" }), /* @__PURE__ */ $.structField("V", "main.PJ", [19], 248, true, { tag: "json:\"v\"" }), /* @__PURE__ */ $.structField("Sl", /* @__PURE__ */ $.sliceType("main.PJ"), [20], 256, true, { tag: "json:\"sl\"" }), /* @__PURE__ */ $.structField("Dash", /* @__PURE__ */ $.basicType("int"), [21], 280, true, { tag: "json:\"-\"" }), /* @__PURE__ */ $.structField("Dsh2", /* @__PURE__ */ $.basicType("int"), [22], 288, true, { tag: "json:\"-,\"" }), /* @__PURE__ */ $.structField("un", /* @__PURE__ */ $.basicType("int"), [23], 296, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values" }), /* @__PURE__ */ $.structField("U64", /* @__PURE__ */ $.basicType("uint64"), [24], 304, true, { tag: "json:\"u64\"" }), /* @__PURE__ */ $.structField("I64", /* @__PURE__ */ $.basicType("int64"), [25], 312, true, { tag: "json:\"i64\"" }), /* @__PURE__ */ $.structField("F32", /* @__PURE__ */ $.basicType("float32"), [26], 320, true, { tag: "json:\"f32\"" }), /* @__PURE__ */ $.structField("Z", { kind: $.TypeKind.Struct, methods: [], fields: [] }, [27], 324, true, { tag: "json:\"z,omitzero\"" }), /* @__PURE__ */ $.structField("Pt", "main.PText", [28], 328, true, { tag: "json:\"pt\"" }), /* @__PURE__ */ $.structField("PPt", /* @__PURE__ */ $.pointerType("main.PText"), [29], 344, true, { tag: "json:\"ppt\"" })]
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
		() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values" })]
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
		fmt.Println("  me", ($.pointerValue<json.MarshalerError>(me.value).Type as any), ($.pointerValue<json.MarshalerError>(me.value).Err as any), (errors.Unwrap($.pointerValueOrNil($.interfaceValue<$.GoError>(me.value, "*json.MarshalerError", __goscriptStatic1()))!) as any))
	}
	let ut: $.VarRef<json.UnsupportedTypeError | $.VarRef<json.UnsupportedTypeError> | null> = $.varRef(null! as json.UnsupportedTypeError | $.VarRef<json.UnsupportedTypeError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(ut, "**json.UnsupportedTypeError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnsupportedTypeError"))))) {
		fmt.Println("  ut", ($.pointerValue<json.UnsupportedTypeError>(ut.value).Type as any), $.namedValueInterfaceValue<any>(($.pointerValue<Exclude<reflect.Type, null>>($.pointerValue<json.UnsupportedTypeError>(ut.value).Type).Kind() as reflect.Kind), "reflect.Kind", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4()))
	}
	let uv: $.VarRef<json.UnsupportedValueError | $.VarRef<json.UnsupportedValueError> | null> = $.varRef(null! as json.UnsupportedValueError | $.VarRef<json.UnsupportedValueError> | null)
	if (errors.As($.pointerValueOrNil(e)!, $.interfaceValue(uv, "**json.UnsupportedValueError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnsupportedValueError"))))) {
		fmt.Println("  uv", $.pointerValue<json.UnsupportedValueError>(uv.value).Str)
	}
}

export function testMarshal(): void {
	let n = $.varRef(7)
	sh("zero", $.structInterfaceValue(new All(true), "main.All", "main.All"))
	sh("zerop", $.interfaceValue(new All(), "*main.All", /* @__PURE__ */ $.pointerType("main.All")))
	let a = $.varRef((() => { const __goscriptLiteralField0 = $.markAsStructValue($.cloneStructValue(time.Date(2020, 1, 2, 3, 4, 5, 600, time.UTC))); return new All(true, new Emb(true, 1, "x"), new EmbP(false, 2, 3), 5, n, 1.5, true, "q\"", "1e3", "46", new Uint8Array([104, 101, 121]), $.arrayValue(new Uint8Array([1, 2, 3])), $.makeMap<string, number>([["z", 1], ["a", 2]]), $.makeMap<number, string>([[10, "a"], [9, "b"]]), $.makeMap<Color, Color>([[3, 4]]), $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), "a", null, $.basicInterfaceValue(1.5, "float64"), $.interfaceValue($.makeMap<string, any>([["x", $.basicInterfaceValue(1, "int")]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), (new Uint8Array([32, 123, 34, 97, 34, 32, 58, 32, 91, 49, 44, 32, 50, 93, 32, 125, 32]) as json.RawMessage), __goscriptLiteralField0, 1000000000n, new PJ(false, 1), new PJ(true, 2), $.arrayToSlice<PJ>([new PJ(true, 1), new PJ(true, 2)]), 1, 2, undefined, 9223372036854775808n, -9223372036854775808n, 3.4000000953674316, undefined, new PText(true, "pt"), new PText(false, "ppt")) })())
	sh("all", $.structInterfaceValue((a.value).clone(), "main.All", "main.All"))
	sh("allp", $.interfaceValue(a, "*main.All", /* @__PURE__ */ $.pointerType("main.All")))
	let __goscriptTuple1: any = (json.Marshal($.interfaceValue(a, "*main.All", /* @__PURE__ */ $.pointerType("main.All"))) as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple1[0]
	let c: $.VarRef<All> = $.varRef(new All(true))
	let e: $.GoError = (json.Unmarshal(b, $.interfaceValue(c, "*main.All", /* @__PURE__ */ $.pointerType("main.All"))) as $.GoError)
	fmt.Println((e as any), $.structInterfaceValue((c.value.Emb).clone(), "main.Emb", "main.Emb"), $.interfaceValue(c.value.EmbP, "*main.EmbP", /* @__PURE__ */ $.pointerType("main.EmbP")), $.basicInterfaceValue(c.value.I, "int"), $.basicInterfaceValue(c.value.F, "float64"), c.value.Bl, c.value.S, $.namedValueInterfaceValue<any>(c.value.N, "json.Number", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()), $.namedValueInterfaceValue<any>(c.value.NS, "json.Number", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()), $.interfaceValue(c.value.By, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue($.cloneArrayValue(c.value.Ar), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.interfaceValue(c.value.M, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue(c.value.MI, "map[int]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string"))), $.interfaceValue(c.value.MC, "map[main.Color]main.Color", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Color"), /* @__PURE__ */ $.basicType("int", "main.Color"))), c.value.Any, $.bytesToString(c.value.Raw), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(c.value.T)), "time.Time", __goscriptStatic8()), $.namedValueInterfaceValue<any>(c.value.D, "time.Duration", __goscriptStatic9(), __goscriptStatic10(), __goscriptStatic11()), $.structInterfaceValue(($.pointerValue<PJ>(c.value.P)).clone(), "main.PJ", "main.PJ"), $.structInterfaceValue((c.value.V).clone(), "main.PJ", "main.PJ"), $.interfaceValue(c.value.Sl, "[]main.PJ", /* @__PURE__ */ $.sliceType("main.PJ")), $.basicInterfaceValue(c.value.Dsh2, "int"), $.basicInterfaceValue(c.value.U64, "uint64"), $.basicInterfaceValue(c.value.I64, "int64"), $.basicInterfaceValue(c.value.F32, "float32"))
	for (let __goscriptRangeTarget0 = ($.typedSliceOf(Float64Array, [0, math.Copysign(0, -1), 1, 1e20, 1e21, 1.5e21, 123456789012345680000, 1e-6, 1e-7, 1.234e-9, 1e100, 5e-324, math.MaxFloat64, 0.1, 100, 1e5, -1e-10, 1.0e-10]) as $.Slice<number>), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		sh("f", $.basicInterfaceValue(f, "float64"))
		sh("f32", $.basicInterfaceValue(globalThis.Math.fround(f), "float32"))
	}
	sh("nan", $.basicInterfaceValue(math.NaN(), "float64"))
	sh("inf", $.interfaceValue(($.typedSliceOf(Float64Array, [math.Inf(1)]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))))
	sh("inf32", $.interfaceValue($.makeMap<string, number>([["a", globalThis.Math.fround(math.Inf(-1))]]), "map[string]float32", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float32"))))
	for (let __goscriptRangeTarget1 = $.arrayToSlice<any>([null, true, "a<b>&c\xe2\x80\xa8\xe2\x80\xa9\x00\x1f\x7f\"\\/\x08\x0c\n\r\t", "\xff\xfeabc", "\xc3\xa9\xe4\xb8\x96\xf0\x9f\x98\x80", $.interfaceValue(null, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(new Uint8Array([]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(null, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.arrayValue(new globalThis.Array<number>(0).fill(0)), "[0]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0)), $.interfaceValue($.arrayValue([$.arrayToSlice<number>([1]), null]), "[2][]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), 2)), $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(n, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.varRef<any>(null! as any), "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })), __goscriptStatic15(), $.interfaceValue($.arrayToSlice<Color>([1]), "[]main.Color", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.Color"))), $.interfaceValue($.makeMap<Color, number>([[1, 1]]), "map[main.Color]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Color"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<number, number>([[1.5, 1]]), "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<boolean, number>([[true, 1]]), "map[bool]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("bool"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<any, number>([["a", 1]]), "map[interface{}]int", /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<any, number>([[$.basicInterfaceValue(1, "int"), 1]]), "map[interface{}]int", /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<number, number>([[-1, 1], [2, 3], [10, 4]]), "map[int8]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int8"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<number, number>([[1, 1], [200, 3], [10, 4]]), "map[uint8]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("uint8"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")), $.interfaceValue($.functionValue(() => {
	}, __goscriptStatic16()), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.basicInterfaceValue($.complex(1, 2), "complex128"), $.interfaceValue($.anonymousStructValue({C: (null as $.Channel<number> | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [0], 0, true)] }), "struct{C chan int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [0], 0, true)] }), $.interfaceValue($.anonymousStructValue({F: (null as (() => void) | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [0], 0, true)] }), "struct{F func()}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [0], 0, true)] }), $.structInterfaceValue(new VJ(true, 1), "main.VJ", "main.VJ"), $.structInterfaceValue(new VJ(true, 0), "main.VJ", "main.VJ"), $.structInterfaceValue(new VJ(true, -1), "main.VJ", "main.VJ"), $.interfaceValue(new VJ(false, 1), "*main.VJ", /* @__PURE__ */ $.pointerType("main.VJ")), $.interfaceValue($.arrayToSlice<VJ>([new VJ(true, 1)]), "[]main.VJ", /* @__PURE__ */ $.sliceType("main.VJ")), $.interfaceValue($.makeMap<string, VJ>([["a", new VJ(true, -1)]]), "map[string]main.VJ", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.VJ")), $.structInterfaceValue(new PJ(true, 1), "main.PJ", "main.PJ"), $.interfaceValue(new PJ(false, 1), "*main.PJ", /* @__PURE__ */ $.pointerType("main.PJ")), $.interfaceValue($.arrayToSlice<PJ>([new PJ(true, 1)]), "[]main.PJ", /* @__PURE__ */ $.sliceType("main.PJ")), $.interfaceValue($.arrayToSlice<PJ | $.VarRef<PJ> | null>([null, new PJ(false, 1)]), "[]*main.PJ", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.PJ"))), $.interfaceValue($.makeMap<string, PJ>([["a", new PJ(true, 1)]]), "map[string]main.PJ", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.PJ")), $.interfaceValue($.arrayValue([new PJ(true, 1)], __goscriptStatic17()), "[1]main.PJ", /* @__PURE__ */ $.arrayType("main.PJ", 1)), $.interfaceValue($.varRef($.arrayValue([new PJ(true, 1)], __goscriptStatic17())), "*[1]main.PJ", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType("main.PJ", 1))), $.interfaceValue(null, "*main.PJ", /* @__PURE__ */ $.pointerType("main.PJ")), $.interfaceValue($.anonymousStructValue({P: new PJ(true, 1)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.PJ", [0], 0, true)] }), "struct{P main.PJ}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.PJ", [0], 0, true)] }), $.interfaceValue($.varRef($.anonymousStructValue({P: new PJ(true, 1)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.PJ", [0], 0, true)] })), "*struct{P main.PJ}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.PJ", [0], 0, true)] })), $.structInterfaceValue(new PText(true, "a"), "main.PText", "main.PText"), $.interfaceValue(new PText(false, "a"), "*main.PText", /* @__PURE__ */ $.pointerType("main.PText")), $.interfaceValue(null, "*main.PText", /* @__PURE__ */ $.pointerType("main.PText")), $.interfaceValue($.arrayToSlice<PText | $.VarRef<PText> | null>([null]), "[]*main.PText", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.PText"))), $.namedValueInterfaceValue<any>(globalThis.String(""), "json.Number", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()), $.namedValueInterfaceValue<any>(globalThis.String("1.0"), "json.Number", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()), $.namedValueInterfaceValue<any>(globalThis.String("abc"), "json.Number", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()), $.namedValueInterfaceValue<any>((null as json.RawMessage), "jsontext.Value", __goscriptStatic18(), __goscriptStatic19(), __goscriptStatic20()), $.namedValueInterfaceValue<any>(new Uint8Array([110, 117, 108, 108]), "jsontext.Value", __goscriptStatic18(), __goscriptStatic19(), __goscriptStatic20()), $.namedValueInterfaceValue<any>(new Uint8Array([123]), "jsontext.Value", __goscriptStatic18(), __goscriptStatic19(), __goscriptStatic20()), $.namedValueInterfaceValue<any>(new Uint8Array([]), "jsontext.Value", __goscriptStatic18(), __goscriptStatic19(), __goscriptStatic20()), $.interfaceValue($.anonymousStructValue({E: errors.New("x")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("E", "error", [0], 0, true)] }), "struct{E error}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("E", "error", [0], 0, true)] }), $.interfaceValue($.anonymousStructValue({E: (null as $.GoError)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("E", "error", [0], 0, true)] }), "struct{E error}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("E", "error", [0], 0, true)] }), $.interfaceValue(big.NewInt(123n), "*big.Int", __goscriptStatic21()), $.interfaceValue(big.NewFloat(1.5), "*big.Float", __goscriptStatic22()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<big.Int>(big.NewInt(5n)))), "big.Int", __goscriptStatic23()), $.namedValueInterfaceValue<any>(time.Second, "time.Duration", __goscriptStatic9(), __goscriptStatic10(), __goscriptStatic11()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(time.Date(2020, 1, 1, 0, 0, 0, 0, time.FixedZone("x", 3600)))), "time.Time", __goscriptStatic8()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(time.Date(20200, 1, 1, 0, 0, 0, 0, time.UTC))), "time.Time", __goscriptStatic8()), $.interfaceValue($.makeMap<badKey, number>([[new badKey(true, 1), 1]]), "map[main.badKey]int", /* @__PURE__ */ $.mapType("main.badKey", /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<tm, number>([[new tm(true, 1, 2), 1]]), "map[main.tm]int", /* @__PURE__ */ $.mapType("main.tm", /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<tm, tm>([]), "map[main.tm]main.tm", /* @__PURE__ */ $.mapType("main.tm", "main.tm")), $.structInterfaceValue(netip.MustParseAddr("1.2.3.4"), "netip.Addr", "netip.Addr"), $.structInterfaceValue(new url.URL(true, undefined, undefined, undefined, "x", "/a"), "url.URL", "url.URL"), $.interfaceValue($.anonymousStructValue({A: (null as any), B: (null as $.VarRef<number> | null), C: (null as $.Slice<number>), D: ("" as string), E: ($.arrayValue(new globalThis.Array<number>(0).fill(0)) as number[]), F: ({} as {}), G: ($.markAsStructValue(new time.Time()) as time.Time), H: (0 as number), I: (0 as number), J: (0 as number), K: (0 as number), L: (0 as number)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true, { tag: "json:\"a,omitempty\"" }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [1], 16, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [2], 24, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("string"), [3], 48, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0), [4], 64, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("F", { kind: $.TypeKind.Struct, methods: [], fields: [] }, [5], 64, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("G", "time.Time", [6], 64, true, { tag: "json:\",omitzero\"", goSize: [24, 8] }), /* @__PURE__ */ $.structField("H", /* @__PURE__ */ $.basicType("int"), [7], 88, true, { tag: "json:\"we ird$%\"" }), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [8], 96, true, { tag: "json:\"bad\\\"q\"" }), /* @__PURE__ */ $.structField("J", /* @__PURE__ */ $.basicType("int"), [9], 104, true, { tag: "json:\"\xe6\x97\xa5\xe6\x9c\xac\"" }), /* @__PURE__ */ $.structField("K", /* @__PURE__ */ $.basicType("int"), [10], 112, true), /* @__PURE__ */ $.structField("L", /* @__PURE__ */ $.basicType("int"), [11], 120, true)] }), "struct{A any \"json:\\\"a,omitempty\\\"\"; B *int \"json:\\\",omitempty\\\"\"; C []int \"json:\\\",omitempty\\\"\"; D string \"json:\\\",omitempty\\\"\"; E [0]int \"json:\\\",omitempty\\\"\"; F struct{} \"json:\\\",omitempty\\\"\"; G time.Time \"json:\\\",omitzero\\\"\"; H int \"json:\\\"we ird$%\\\"\"; I int \"json:\\\"bad\\\\\\\"q\\\"\"; J int \"json:\\\"日本\\\"\"; K int; L int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true, { tag: "json:\"a,omitempty\"" }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [1], 16, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [2], 24, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("string"), [3], 48, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0), [4], 64, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("F", { kind: $.TypeKind.Struct, methods: [], fields: [] }, [5], 64, true, { tag: "json:\",omitempty\"" }), /* @__PURE__ */ $.structField("G", "time.Time", [6], 64, true, { tag: "json:\",omitzero\"", goSize: [24, 8] }), /* @__PURE__ */ $.structField("H", /* @__PURE__ */ $.basicType("int"), [7], 88, true, { tag: "json:\"we ird$%\"" }), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [8], 96, true, { tag: "json:\"bad\\\"q\"" }), /* @__PURE__ */ $.structField("J", /* @__PURE__ */ $.basicType("int"), [9], 104, true, { tag: "json:\"\xe6\x97\xa5\xe6\x9c\xac\"" }), /* @__PURE__ */ $.structField("K", /* @__PURE__ */ $.basicType("int"), [10], 112, true), /* @__PURE__ */ $.structField("L", /* @__PURE__ */ $.basicType("int"), [11], 120, true)] }), $.interfaceValue($.anonymousStructValue({A: 1, a: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values" })] }), "struct{A int; a int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values" })] }), $.interfaceValue($.anonymousStructValue({X: 1, Y: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\"x\"" }), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int"), [1], 8, true, { tag: "json:\"x\"" })] }), "struct{X int \"json:\\\"x\\\"\"; Y int \"json:\\\"x\\\"\"}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\"x\"" }), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int"), [1], 8, true, { tag: "json:\"x\"" })] }), $.basicInterfaceValue(18446744073709551615n, "uint64"), $.basicInterfaceValue(-9223372036854775808n, "int64"), $.basicInterfaceValue(3, "uintptr"), $.basicInterfaceValue(97, "int32"), $.basicInterfaceValue(3, "uint8"), $.interfaceValue($.stringToRunes("ab"), "[]rune", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32"))), $.interfaceValue($.arrayValue(new Uint8Array([1, 2, 3])), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)), $.interfaceValue(($.typedSliceOf(Int8Array, [1]) as $.Slice<number>), "[]int8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int8"))), $.interfaceValue(($.typedSliceOf(Uint16Array, [1]) as $.Slice<number>), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))), $.structInterfaceValue(reflect.ValueOf($.basicInterfaceValue(1, "int")), "reflect.Value", __goscriptStatic24()), $.interfaceValue($.anonymousStructValue({_any: $.basicInterfaceValue(1, "int")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("any", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { key: "_any", pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values", anonymous: true })] }), "struct{any}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("any", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { key: "_any", pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values", anonymous: true })] }), $.interfaceValue($.anonymousStructValue({error: (null as $.GoError)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("error", $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("error", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values", anonymous: true })] }), "struct{error}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("error", $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("error", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_marshal_values", anonymous: true })] }), $.interfaceValue($.anonymousStructValue({Emb: (null as Emb | $.VarRef<Emb> | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Emb", /* @__PURE__ */ $.pointerType("main.Emb"), [0], 0, true, { anonymous: true })] }), "struct{*main.Emb}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Emb", /* @__PURE__ */ $.pointerType("main.Emb"), [0], 0, true, { anonymous: true })] }), $.interfaceValue($.anonymousStructValue({Emb: new Emb(false, 1)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Emb", /* @__PURE__ */ $.pointerType("main.Emb"), [0], 0, true, { anonymous: true })] }), "struct{*main.Emb}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Emb", /* @__PURE__ */ $.pointerType("main.Emb"), [0], 0, true, { anonymous: true })] })]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as any)
		sh((fmt.Sprintf("%T", v) as string), v)
	}
	let r = new Rec(true, 1, new Rec(false, 2), $.arrayToSlice<Rec>([new Rec(true, 3)]), $.makeMap<string, Rec | $.VarRef<Rec> | null>([["k", new Rec(false, 4)], ["n", null]]))
	sh("rec", $.structInterfaceValue(r, "main.Rec", "main.Rec"))
	let cy = new Rec(false, 1)
	$.pointerValue<Rec>(cy).N = cy
	let __goscriptTuple2: any = (json.Marshal($.interfaceValue(cy, "*main.Rec", /* @__PURE__ */ $.pointerType("main.Rec"))) as [$.Slice<number>, $.GoError])
	e = __goscriptTuple2[1]
	fmt.Println((e as any))
	let cm = $.makeMap<string, any>([])
	$.mapSet(cm, "a", $.interfaceValue(cm, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })))
	let __goscriptTuple3: any = (json.Marshal($.interfaceValue(cm, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as [$.Slice<number>, $.GoError])
	e = __goscriptTuple3[1]
	fmt.Println((e as any))
	let cs = $.arrayToSlice<any>([null])
	$.sliceElems(cs!)[$.sliceSlot(cs!, 0)] = $.interfaceValue(cs, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))
	let __goscriptTuple4: any = (json.Marshal($.interfaceValue(cs, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))) as [$.Slice<number>, $.GoError])
	e = __goscriptTuple4[1]
	fmt.Println((e as any))
}

export async function main(): globalThis.Promise<void> {
	testMarshal()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("json.MarshalerError"), "json.MarshalerError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Unwrap", [], ["error"], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({String: (receiver: any) => (reflect.Kind_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.basicType("uint", "reflect.Kind"))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({Float64: (receiver: any) => (json.Number_Float64 as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Int64: (receiver: any) => (json.Number_Int64 as any)(($.isVarRef(receiver) ? receiver.value : receiver)), MarshalJSONTo: (receiver: any, ...args: any[]) => (json.Number_MarshalJSONTo as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), String: (receiver: any) => (json.Number_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.basicType("string", "json.Number"))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([$.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), "error"]), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64"), "error"]), $.methodSignature("MarshalJSONTo", [["enc", /* @__PURE__ */ $.pointerType("jsontext.Encoder")]], ["error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({Abs: (receiver: any) => (time.Duration_Abs as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Hours: (receiver: any) => (time.Duration_Hours as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Microseconds: (receiver: any) => (time.Duration_Microseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Milliseconds: (receiver: any) => (time.Duration_Milliseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Minutes: (receiver: any) => (time.Duration_Minutes as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Nanoseconds: (receiver: any) => (time.Duration_Nanoseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Round: (receiver: any, ...args: any[]) => (time.Duration_Round as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Seconds: (receiver: any) => (time.Duration_Seconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (time.Duration_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Truncate: (receiver: any, ...args: any[]) => (time.Duration_Truncate as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), format: (receiver: any, ...args: any[]) => (time.Duration_format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (/* @__PURE__ */ $.basicType("int64", "time.Duration"))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ([$.methodSignature("Abs", [], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Hours", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Microseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Milliseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Minutes", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Nanoseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Round", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Seconds", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truncate", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("format", [["buf", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))]], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({MarshalText: (receiver: any) => (Color_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.basicType("int", "main.Color"))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ([$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])])
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ($.namedValueInterfaceValue<any>(4, "main.Color", __goscriptStatic12(), __goscriptStatic13(), __goscriptStatic14()))
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= (/* @__PURE__ */ $.arrayType("main.PJ", 1))
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({Clone: (receiver: any) => (jsontext.Value_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), IsValid: (receiver: any, ...args: any[]) => (jsontext.Value_IsValid as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Kind: (receiver: any) => (jsontext.Value_Kind as any)(($.isVarRef(receiver) ? receiver.value : receiver)), MarshalJSON: (receiver: any) => (jsontext.Value_MarshalJSON as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (jsontext.Value_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value"))
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ([$.methodSignature("Clone", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value")]), $.methodSignature("IsValid", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], [/* @__PURE__ */ $.basicType("bool")], false, true), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint8", "jsontext.Kind")]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("big.Int"), "big.Int", () => [$.methodSignature("Abs", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Add", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("And", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("AndNot", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Append", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("Binomial", [["n", /* @__PURE__ */ $.basicType("int64")], ["k", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Bit", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("BitLen", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Bits", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cmp", [["y", /* @__PURE__ */ $.pointerType("big.Int")]], [["r", /* @__PURE__ */ $.basicType("int")]], true), $.methodSignature("CmpAbs", [["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Div", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("DivMod", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["m", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Divide", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["r", /* @__PURE__ */ $.pointerType("big.Int")], ["mode", /* @__PURE__ */ $.basicType("uint8", "big.RoundingMode")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Exp", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["m", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("FillBytes", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Format", [["s", "fmt.State"], ["ch", /* @__PURE__ */ $.basicType("int32")]], [], true), $.methodSignature("GCD", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["a", /* @__PURE__ */ $.pointerType("big.Int")], ["b", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("GobDecode", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("IsInt64", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("IsUint64", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Lsh", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("MarshalText", [], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("Mod", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ModInverse", [["g", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ModSqrt", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["p", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Mul", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("MulRange", [["a", /* @__PURE__ */ $.basicType("int64")], ["b", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Neg", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Not", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Or", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ProbablyPrime", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Quo", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("QuoRem", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["r", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rand", [["rnd", /* @__PURE__ */ $.pointerType("rand.Rand")], ["n", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rem", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rsh", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Scan", [["s", "fmt.ScanState"], ["ch", /* @__PURE__ */ $.basicType("int32")]], ["error"], true), $.methodSignature("Set", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBit", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["i", /* @__PURE__ */ $.basicType("int")], ["b", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBits", [["abs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"))]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBytes", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetInt64", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetString", [["s", /* @__PURE__ */ $.basicType("string")], ["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("SetUint64", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Sign", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Sqrt", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Sub", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Text", [["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("TrailingZeroBits", [], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("Uint64", [], [/* @__PURE__ */ $.basicType("uint64")], true), $.methodSignature("UnmarshalJSON", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Xor", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true)]))
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("big.Float"), "big.Float", () => [$.methodSignature("Abs", [["x", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Acc", [], [/* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Add", [["x", /* @__PURE__ */ $.pointerType("big.Float")], ["y", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Append", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["fmt", /* @__PURE__ */ $.basicType("uint8")], ["prec", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Cmp", [["y", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Copy", [["x", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Float32", [], [/* @__PURE__ */ $.basicType("float32"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Format", [["s", "fmt.State"], ["format", /* @__PURE__ */ $.basicType("int32")]], [], true), $.methodSignature("GobDecode", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Int", [["z", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("IsInf", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("IsInt", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("MantExp", [["mant", /* @__PURE__ */ $.pointerType("big.Float")]], [["exp", /* @__PURE__ */ $.basicType("int")]], true), $.methodSignature("MarshalText", [], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("MinPrec", [], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("Mode", [], [/* @__PURE__ */ $.basicType("uint8", "big.RoundingMode")], true), $.methodSignature("Mul", [["x", /* @__PURE__ */ $.pointerType("big.Float")], ["y", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Neg", [["x", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Parse", [["s", /* @__PURE__ */ $.basicType("string")], ["base", /* @__PURE__ */ $.basicType("int")]], [["f", /* @__PURE__ */ $.pointerType("big.Float")], ["b", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Prec", [], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("Quo", [["x", /* @__PURE__ */ $.pointerType("big.Float")], ["y", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Rat", [["z", /* @__PURE__ */ $.pointerType("big.Rat")]], [/* @__PURE__ */ $.pointerType("big.Rat"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Scan", [["s", "fmt.ScanState"], ["ch", /* @__PURE__ */ $.basicType("int32")]], ["error"], true), $.methodSignature("Set", [["x", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetFloat64", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetInf", [["signbit", /* @__PURE__ */ $.basicType("bool")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetInt64", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetMantExp", [["mant", /* @__PURE__ */ $.pointerType("big.Float")], ["exp", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetMode", [["mode", /* @__PURE__ */ $.basicType("uint8", "big.RoundingMode")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetPrec", [["prec", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetRat", [["x", /* @__PURE__ */ $.pointerType("big.Rat")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("SetString", [["s", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("big.Float"), /* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("SetUint64", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Sign", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Signbit", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Sqrt", [["x", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Sub", [["x", /* @__PURE__ */ $.pointerType("big.Float")], ["y", /* @__PURE__ */ $.pointerType("big.Float")]], [/* @__PURE__ */ $.pointerType("big.Float")], true), $.methodSignature("Text", [["format", /* @__PURE__ */ $.basicType("uint8")], ["prec", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Uint64", [], [/* @__PURE__ */ $.basicType("uint64"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("UnmarshalText", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true)]))
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ($.overrideTypeMethods("big.Int", "big.Int", () => [$.methodSignature("Abs", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Add", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("And", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("AndNot", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Append", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("Binomial", [["n", /* @__PURE__ */ $.basicType("int64")], ["k", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Bit", [["i", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("BitLen", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Bits", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cmp", [["y", /* @__PURE__ */ $.pointerType("big.Int")]], [["r", /* @__PURE__ */ $.basicType("int")]], true), $.methodSignature("CmpAbs", [["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Div", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("DivMod", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["m", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Divide", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["r", /* @__PURE__ */ $.pointerType("big.Int")], ["mode", /* @__PURE__ */ $.basicType("uint8", "big.RoundingMode")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Exp", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["m", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("FillBytes", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int8", "big.Accuracy")], true), $.methodSignature("Format", [["s", "fmt.State"], ["ch", /* @__PURE__ */ $.basicType("int32")]], [], true), $.methodSignature("GCD", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["a", /* @__PURE__ */ $.pointerType("big.Int")], ["b", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("GobDecode", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("IsInt64", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("IsUint64", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Lsh", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("MarshalText", [], [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("Mod", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ModInverse", [["g", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ModSqrt", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["p", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Mul", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("MulRange", [["a", /* @__PURE__ */ $.basicType("int64")], ["b", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Neg", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Not", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Or", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("ProbablyPrime", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Quo", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("QuoRem", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")], ["r", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rand", [["rnd", /* @__PURE__ */ $.pointerType("rand.Rand")], ["n", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rem", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Rsh", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Scan", [["s", "fmt.ScanState"], ["ch", /* @__PURE__ */ $.basicType("int32")]], ["error"], true), $.methodSignature("Set", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBit", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["i", /* @__PURE__ */ $.basicType("int")], ["b", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBits", [["abs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"))]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetBytes", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetInt64", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("SetString", [["s", /* @__PURE__ */ $.basicType("string")], ["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.pointerType("big.Int"), /* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("SetUint64", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Sign", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Sqrt", [["x", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Sub", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true), $.methodSignature("Text", [["base", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("TrailingZeroBits", [], [/* @__PURE__ */ $.basicType("uint")], true), $.methodSignature("Uint64", [], [/* @__PURE__ */ $.basicType("uint64")], true), $.methodSignature("UnmarshalJSON", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["text", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Xor", [["x", /* @__PURE__ */ $.pointerType("big.Int")], ["y", /* @__PURE__ */ $.pointerType("big.Int")]], [/* @__PURE__ */ $.pointerType("big.Int")], true)]))
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
