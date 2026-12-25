// Generated file based on json_codec.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import * as jsontext from "@goscript/encoding/json/jsontext/index.js"
import * as reflect from "@goscript/reflect/index.js"
import "@goscript/io/index.js"
import "@goscript/encoding/json/jsontext/index.js"
import "@goscript/reflect/index.js"

export type Enum = number

$.registerNamedValueType(
	"main.Enum",
	{MarshalText: (receiver: any) => (Enum_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])]
);

$.registerNamedValueType(
	"*main.Enum",
	{MarshalText: (receiver: any) => (Enum_MarshalText as any)($.pointerValue(receiver)), UnmarshalText: (receiver: any, ...args: any[]) => (Enum_UnmarshalText as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("UnmarshalText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"])]
);

export type List = $.Slice<number>

$.registerNamedType("main.List", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

$.registerNamedValueType(
	"main.List",
	{MarshalJSON: (receiver: any) => (List_MarshalJSON as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])]
);

$.registerNamedValueType(
	"*main.List",
	{MarshalJSON: (receiver: any) => (List_MarshalJSON as any)($.pointerValue(receiver)), UnmarshalJSON: (receiver: any, ...args: any[]) => (List_UnmarshalJSON as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("UnmarshalJSON", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"])]
);

export type Plain = $.Slice<string>

$.registerNamedType("main.Plain", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")));

export type KV = globalThis.Map<Enum, $.VarRef<Enum> | null> | null

$.registerNamedType("main.KV", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Enum"), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.Enum"))));

export type Text2 = string

export type Bad2 = string

$.registerNamedValueType(
	"main.Bad2",
	{MarshalText: (receiver: any) => (Bad2_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])]
);

$.registerNamedValueType(
	"*main.Bad2",
	{MarshalText: (receiver: any) => (Bad2_MarshalText as any)($.pointerValue(receiver))},
	[$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])]
);

export class Deep {
	public declare A: number[]

	public declare B: $.Slice<Enum>

	public declare C: KV

	public declare D: List

	public declare E: $.VarRef<List> | null

	public declare F: $.VarRef<$.VarRef<number> | null> | null

	public declare G: {"X": number, "Y": $.Slice<{"Z": $.VarRef<string> | null}>}

	public declare H: $.VarRef<{"Q": bigint}> | null

	public declare I: globalThis.Map<bigint, number> | null

	public declare J: Plain

	public declare K: time.Time

	public declare M: Deep | $.VarRef<Deep> | null

	public declare N: $.GoError

	public declare O: any

	public declare P: $.Slice<any>

	public declare Q: Deep2[]

	public declare R: $.Slice<Deep2>

	public declare S: globalThis.Map<string, Deep2> | null

	public declare T: $.Slice<Deep2 | $.VarRef<Deep2> | null>

	public declare U: number

	public declare V: $.Slice<number>

	public declare W: json.Number

	public declare X: json.RawMessage

	public declare Y: Uint8Array

	public declare Z: number

	constructor(__goscriptValue?: boolean, A$?: number[], B$?: $.Slice<Enum>, C$?: KV, D$?: List, E$?: $.VarRef<List> | null, F$?: $.VarRef<$.VarRef<number> | null> | null, G$?: {"X": number, "Y": $.Slice<{"Z": $.VarRef<string> | null}>}, H$?: $.VarRef<{"Q": bigint}> | null, I$?: globalThis.Map<bigint, number> | null, J$?: Plain, K$?: time.Time, M$?: Deep | $.VarRef<Deep> | null, N$?: $.GoError, O$?: any, P$?: $.Slice<any>, Q$?: Deep2[], R$?: $.Slice<Deep2>, S$?: globalThis.Map<string, Deep2> | null, T$?: $.Slice<Deep2 | $.VarRef<Deep2> | null>, U$?: number, V$?: $.Slice<number>, W$?: json.Number, X$?: json.RawMessage, Y$?: Uint8Array, Z$?: number) {
		this.A = A$ ?? $.arrayValue(globalThis.Array.from({ length: 3 }, () => 0))
		this.B = B$ ?? (null! as $.Slice<Enum>)
		this.C = C$ ?? (null! as KV)
		this.D = D$ ?? (null! as List)
		this.E = E$ ?? (null! as $.VarRef<List> | null)
		this.F = F$ ?? (null! as $.VarRef<$.VarRef<number> | null> | null)
		this.G = G$ ?? $.anonymousStructValue({"X": 0, "Y": null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")), [0], 0, true)] }), [1], 8, true)] })
		this.H = H$ ?? (null! as $.VarRef<{"Q": bigint}> | null)
		this.I = I$ ?? (null! as globalThis.Map<bigint, number> | null)
		this.J = J$ ?? (null! as Plain)
		this.K = K$ ?? $.markAsStructValue(new time.Time())
		this.M = M$ ?? (null! as Deep | $.VarRef<Deep> | null)
		this.N = N$ ?? (null! as $.GoError)
		this.O = O$ ?? (null! as any)
		this.P = P$ ?? (null! as $.Slice<any>)
		this.Q = Q$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new Deep2(true)), /* @__PURE__ */ $.arrayType("main.Deep2", 2))
		this.R = R$ ?? (null! as $.Slice<Deep2>)
		this.S = S$ ?? (null! as globalThis.Map<string, Deep2> | null)
		this.T = T$ ?? (null! as $.Slice<Deep2 | $.VarRef<Deep2> | null>)
		this.U = U$ ?? 0
		this.V = V$ ?? (null! as $.Slice<number>)
		this.W = W$ ?? ""
		this.X = X$ ?? (null! as json.RawMessage)
		this.Y = Y$ ?? $.arrayValue(new Uint8Array(4))
		this.Z = Z$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Deep {
		return new Deep(true, $.cloneArrayValue(this.A, __goscriptStatic0()), this.B, this.C, this.D, this.E, this.F, $.markAsStructValue($.cloneStructValue(this.G)), this.H, this.I, this.J, $.markAsStructValue($.cloneStructValue(this.K)), this.M, this.N, this.O, this.P, $.cloneArrayValue(this.Q, __goscriptStatic1()), this.R, this.S, this.T, this.U, this.V, this.W, this.X, $.cloneArrayValue(this.Y, __goscriptStatic2()), this.Z)
	}

	public __goscriptAssign(source: Deep): this {
		this.A = $.assignFieldValue(this.A, source.A, __goscriptStatic0())
		this.B = source.B
		this.C = source.C
		this.D = source.D
		this.E = source.E
		this.F = source.F
		$.assignStruct(this.G, source.G)
		this.H = source.H
		this.I = source.I
		this.J = source.J
		$.assignStruct(this.K, source.K)
		this.M = source.M
		this.N = $.assignFieldValue(this.N, source.N)
		this.O = $.assignFieldValue(this.O, source.O)
		this.P = source.P
		this.Q = $.assignFieldValue(this.Q, source.Q, __goscriptStatic1())
		this.R = source.R
		this.S = source.S
		this.T = source.T
		this.U = source.U
		this.V = source.V
		this.W = source.W
		this.X = source.X
		this.Y = $.assignFieldValue(this.Y, source.Y, __goscriptStatic2())
		this.Z = source.Z
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Deep",
		() => new Deep(),
		[],
		Deep,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3) }, { name: "B", key: "B", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.Enum")) }, { name: "C", key: "C", type: "main.KV" }, { name: "D", key: "D", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.List") }, { name: "E", key: "E", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.List")) }, { name: "F", key: "F", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))) }, { name: "G", key: "G", type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")), [0], 0, true)] }), [1], 8, true)] } }, { name: "H", key: "H", type: /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Q", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] }) }, { name: "I", key: "I", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int64"), /* @__PURE__ */ $.basicType("uint8")) }, { name: "J", key: "J", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"), "main.Plain") }, { name: "K", key: "K", type: "time.Time" }, { name: "M", key: "M", type: /* @__PURE__ */ $.pointerType("main.Deep") }, { name: "N", key: "N", type: "error" }, { name: "O", key: "O", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "P", key: "P", type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }) }, { name: "Q", key: "Q", type: /* @__PURE__ */ $.arrayType("main.Deep2", 2) }, { name: "R", key: "R", type: /* @__PURE__ */ $.sliceType("main.Deep2") }, { name: "S", key: "S", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Deep2") }, { name: "T", key: "T", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Deep2")) }, { name: "U", key: "U", type: /* @__PURE__ */ $.basicType("int32") }, { name: "V", key: "V", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "W", key: "W", type: /* @__PURE__ */ $.basicType("string", "json.Number") }, { name: "X", key: "X", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4) }, { name: "Z", key: "Z", type: /* @__PURE__ */ $.basicType("float32") }]
	)
}

export class Deep2 {
	public declare N: bigint

	constructor(__goscriptValue?: boolean, N$?: bigint) {
		this.N = N$ ?? 0n
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Deep2 {
		return new Deep2(true, this.N)
	}

	public __goscriptAssign(source: Deep2): this {
		this.N = source.N
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Deep2",
		() => new Deep2(),
		[],
		Deep2,
		() => [{ name: "N", key: "N", type: /* @__PURE__ */ $.basicType("uint64") }]
	)
}

export class Text {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Text {
		return new Text(true, this.s)
	}

	public __goscriptAssign(source: Text): this {
		this.s = source.s
		return this
	}

	public MarshalText(): [$.Slice<number>, $.GoError] {
		const t = this;
		return [$.stringToBytes("<" + t.s + ">"), null]
	}

	public UnmarshalText(b: $.Slice<number>): $.GoError {
		const t: Text | $.VarRef<Text> | null = this;
		if ($.stringEqual($.bytesToString(b), "bad")) {
			return errors.New("bad text")
		}
		$.pointerValue<Text>(t).s = $.bytesToString(b)
		return null
	}

	static __typeInfo = $.registerStructType(
		"main.Text",
		() => new Text(),
		() => [{ name: "MarshalText", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "UnmarshalText", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		Text,
		() => [{ name: "s", key: "s", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class Opt {
	public declare A: number

	public declare B: time.Time

	public declare C: number[]

	public declare D: number[]

	public declare E: $.VarRef<number> | null

	public declare F: globalThis.Map<string, number> | null

	public declare G: boolean

	public declare H: bigint

	public declare I: string

	public declare J: number

	public declare K: number

	public declare L: {"X": number}

	public declare M: $.VarRef<bigint> | null

	public declare N: Text

	public declare O: Text | $.VarRef<Text> | null

	public declare P: number

	public declare _ue9: number

	public declare _ud6: number

	constructor(__goscriptValue?: boolean, A$?: number, B$?: time.Time, C$?: number[], D$?: number[], E$?: $.VarRef<number> | null, F$?: globalThis.Map<string, number> | null, G$?: boolean, H$?: bigint, I$?: string, J$?: number, K$?: number, L$?: {"X": number}, M$?: $.VarRef<bigint> | null, N$?: Text, O$?: Text | $.VarRef<Text> | null, P$?: number, _ue9$?: number, _ud6$?: number) {
		this.A = A$ ?? 0
		this.B = B$ ?? $.markAsStructValue(new time.Time())
		this.C = C$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0))
		this.D = D$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0))
		this.E = E$ ?? (null! as $.VarRef<number> | null)
		this.F = F$ ?? (null! as globalThis.Map<string, number> | null)
		this.G = G$ ?? false
		this.H = H$ ?? 0n
		this.I = I$ ?? ""
		this.J = J$ ?? 0
		this.K = K$ ?? 0
		this.L = L$ ?? $.anonymousStructValue({"X": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })
		this.M = M$ ?? (null! as $.VarRef<bigint> | null)
		this.N = N$ ?? new Text(true)
		this.O = O$ ?? (null! as Text | $.VarRef<Text> | null)
		this.P = P$ ?? 0
		this._ue9 = _ue9$ ?? 0
		this._ud6 = _ud6$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Opt {
		return new Opt(true, this.A, $.markAsStructValue($.cloneStructValue(this.B)), $.cloneArrayValue(this.C, __goscriptStatic3()), $.cloneArrayValue(this.D, __goscriptStatic3()), this.E, this.F, this.G, this.H, this.I, this.J, this.K, $.markAsStructValue($.cloneStructValue(this.L)), this.M, this.N.clone(), this.O, this.P, this._ue9, this._ud6)
	}

	public __goscriptAssign(source: Opt): this {
		this.A = source.A
		$.assignStruct(this.B, source.B)
		this.C = $.assignFieldValue(this.C, source.C, __goscriptStatic3())
		this.D = $.assignFieldValue(this.D, source.D, __goscriptStatic3())
		this.E = source.E
		this.F = source.F
		this.G = source.G
		this.H = source.H
		this.I = source.I
		this.J = source.J
		this.K = source.K
		$.assignStruct(this.L, source.L)
		this.M = source.M
		this.N.__goscriptAssign(source.N)
		this.O = source.O
		this.P = source.P
		this._ue9 = source._ue9
		this._ud6 = source._ud6
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Opt",
		() => new Opt(),
		[],
		Opt,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int"), tag: "json:\"a,omitempty\"" }, { name: "B", key: "B", type: "time.Time", tag: "json:\"b,omitzero\"" }, { name: "C", key: "C", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), tag: "json:\"c,omitempty\"" }, { name: "D", key: "D", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), tag: "json:\"d,omitzero\"" }, { name: "E", key: "E", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), tag: "json:\",omitempty\"" }, { name: "F", key: "F", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), tag: "json:\"f,omitempty\"" }, { name: "G", key: "G", type: /* @__PURE__ */ $.basicType("bool"), tag: "json:\"g,string\"" }, { name: "H", key: "H", type: /* @__PURE__ */ $.basicType("int64"), tag: "json:\"h,string\"" }, { name: "I", key: "I", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"i,string\"" }, { name: "J", key: "J", type: /* @__PURE__ */ $.basicType("float64"), tag: "json:\"-\"" }, { name: "K", key: "K", type: /* @__PURE__ */ $.basicType("float64"), tag: "json:\"-,\"" }, { name: "L", key: "L", type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, tag: "json:\"l,omitzero\"" }, { name: "M", key: "M", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64")), tag: "json:\"m,string\"" }, { name: "N", key: "N", type: "main.Text", tag: "json:\"n\"" }, { name: "O", key: "O", type: /* @__PURE__ */ $.pointerType("main.Text"), tag: "json:\"o\"" }, { name: "P", key: "P", type: /* @__PURE__ */ $.basicType("uint"), tag: "json:\"p\"" }, { name: "é", key: "_ue9", type: /* @__PURE__ */ $.basicType("int") }, { name: "Ö", key: "_ud6", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class base {
	public declare ID: number

	constructor(__goscriptValue?: boolean, ID$?: number) {
		this.ID = ID$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): base {
		return new base(true, this.ID)
	}

	public __goscriptAssign(source: base): this {
		this.ID = source.ID
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.base",
		() => new base(),
		[],
		base,
		() => [{ name: "ID", key: "ID", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class Base2 {
	public declare ID: number

	public declare Q: number

	constructor(__goscriptValue?: boolean, ID$?: number, Q$?: number) {
		this.ID = ID$ ?? 0
		this.Q = Q$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Base2 {
		return new Base2(true, this.ID, this.Q)
	}

	public __goscriptAssign(source: Base2): this {
		this.ID = source.ID
		this.Q = source.Q
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Base2",
		() => new Base2(),
		[],
		Base2,
		() => [{ name: "ID", key: "ID", type: /* @__PURE__ */ $.basicType("int") }, { name: "Q", key: "Q", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class Emb {
	public declare base: base

	public declare Base2: Base2 | $.VarRef<Base2> | null

	public declare Text2: Text2

	public declare Name: string

	constructor(__goscriptValue?: boolean, base$?: base, Base2$?: Base2 | $.VarRef<Base2> | null, Text2$?: Text2, Name$?: string) {
		this.base = base$ ?? new base(true)
		this.Base2 = Base2$ ?? (null! as Base2 | $.VarRef<Base2> | null)
		this.Text2 = Text2$ ?? ""
		this.Name = Name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Emb {
		return new Emb(true, this.base.clone(), this.Base2, this.Text2, this.Name)
	}

	public __goscriptAssign(source: Emb): this {
		this.base.__goscriptAssign(source.base)
		this.Base2 = source.Base2
		this.Text2 = source.Text2
		this.Name = source.Name
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Emb",
		() => new Emb(),
		[],
		Emb,
		() => [{ name: "base", key: "base", type: "main.base", anonymous: true }, { name: "Base2", key: "Base2", type: /* @__PURE__ */ $.pointerType("main.Base2"), anonymous: true }, { name: "Text2", key: "Text2", type: /* @__PURE__ */ $.basicType("string", "main.Text2"), anonymous: true }, { name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class Bad {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Bad {
		return new Bad(true)
	}

	public __goscriptAssign(source: Bad): this {
		return this
	}

	public MarshalJSON(): [$.Slice<number>, $.GoError] {
		return [null, errors.New("nope")]
	}

	static __typeInfo = $.registerStructType(
		"main.Bad",
		() => new Bad(),
		() => [{ name: "MarshalJSON", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }],
		Bad
	)
}

export class Mix {
	public declare A: number

	public declare B: string

	public declare C: boolean

	public declare D: $.Slice<number>

	public declare E: globalThis.Map<string, number> | null

	public declare F: Deep2

	public declare G: Deep2 | $.VarRef<Deep2> | null

	public declare H: string[]

	public declare I: $.Slice<number>

	public declare J: Text

	public declare K: number

	public declare L: number

	public declare M: bigint

	public declare N: $.GoError

	public declare O: globalThis.Map<number, string> | null

	public declare P: $.Slice<Mix>

	public declare Q: json.Number

	public declare R: (() => void) | null

	public declare S: string

	public declare T: globalThis.Map<boolean, number> | null

	public declare U: List

	public declare V: time.Time

	public declare W: boolean

	public declare X: $.VarRef<number> | null

	constructor(__goscriptValue?: boolean, A$?: number, B$?: string, C$?: boolean, D$?: $.Slice<number>, E$?: globalThis.Map<string, number> | null, F$?: Deep2, G$?: Deep2 | $.VarRef<Deep2> | null, H$?: string[], I$?: $.Slice<number>, J$?: Text, K$?: number, L$?: number, M$?: bigint, N$?: $.GoError, O$?: globalThis.Map<number, string> | null, P$?: $.Slice<Mix>, Q$?: json.Number, R$?: (() => void) | null, S$?: string, T$?: globalThis.Map<boolean, number> | null, U$?: List, V$?: time.Time, W$?: boolean, X$?: $.VarRef<number> | null) {
		this.A = A$ ?? 0
		this.B = B$ ?? ""
		this.C = C$ ?? false
		this.D = D$ ?? (null! as $.Slice<number>)
		this.E = E$ ?? (null! as globalThis.Map<string, number> | null)
		this.F = F$ ?? new Deep2(true)
		this.G = G$ ?? (null! as Deep2 | $.VarRef<Deep2> | null)
		this.H = H$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => ""))
		this.I = I$ ?? (null! as $.Slice<number>)
		this.J = J$ ?? new Text(true)
		this.K = K$ ?? 0
		this.L = L$ ?? 0
		this.M = M$ ?? 0n
		this.N = N$ ?? (null! as $.GoError)
		this.O = O$ ?? (null! as globalThis.Map<number, string> | null)
		this.P = P$ ?? (null! as $.Slice<Mix>)
		this.Q = Q$ ?? ""
		this.R = R$ ?? (null! as (() => void) | null)
		this.S = S$ ?? ""
		this.T = T$ ?? (null! as globalThis.Map<boolean, number> | null)
		this.U = U$ ?? (null! as List)
		this.V = V$ ?? $.markAsStructValue(new time.Time())
		this.W = W$ ?? false
		this.X = X$ ?? (null! as $.VarRef<number> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mix {
		return new Mix(true, this.A, this.B, this.C, this.D, this.E, this.F.clone(), this.G, $.cloneArrayValue(this.H, __goscriptStatic25()), this.I, this.J.clone(), this.K, this.L, this.M, this.N, this.O, this.P, this.Q, this.R, this.S, this.T, this.U, $.markAsStructValue($.cloneStructValue(this.V)), this.W, this.X)
	}

	public __goscriptAssign(source: Mix): this {
		this.A = source.A
		this.B = source.B
		this.C = source.C
		this.D = source.D
		this.E = source.E
		this.F.__goscriptAssign(source.F)
		this.G = source.G
		this.H = $.assignFieldValue(this.H, source.H, __goscriptStatic25())
		this.I = source.I
		this.J.__goscriptAssign(source.J)
		this.K = source.K
		this.L = source.L
		this.M = source.M
		this.N = $.assignFieldValue(this.N, source.N)
		this.O = source.O
		this.P = source.P
		this.Q = source.Q
		this.R = source.R
		this.S = source.S
		this.T = source.T
		this.U = source.U
		$.assignStruct(this.V, source.V)
		this.W = source.W
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Mix",
		() => new Mix(),
		[],
		Mix,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int8"), tag: "json:\"a\"" }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"b\"" }, { name: "C", key: "C", type: /* @__PURE__ */ $.basicType("bool"), tag: "json:\"c\"" }, { name: "D", key: "D", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), tag: "json:\"d\"" }, { name: "E", key: "E", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), tag: "json:\"e\"" }, { name: "F", key: "F", type: "main.Deep2", tag: "json:\"f\"" }, { name: "G", key: "G", type: /* @__PURE__ */ $.pointerType("main.Deep2"), tag: "json:\"g\"" }, { name: "H", key: "H", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), tag: "json:\"h\"" }, { name: "I", key: "I", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), tag: "json:\"i\"" }, { name: "J", key: "J", type: "main.Text", tag: "json:\"j\"" }, { name: "K", key: "K", type: /* @__PURE__ */ $.basicType("float32"), tag: "json:\"k\"" }, { name: "L", key: "L", type: /* @__PURE__ */ $.basicType("uint16"), tag: "json:\"l\"" }, { name: "M", key: "M", type: /* @__PURE__ */ $.basicType("int64"), tag: "json:\"m,string\"" }, { name: "N", key: "N", type: "error", tag: "json:\"n\"" }, { name: "O", key: "O", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int8"), /* @__PURE__ */ $.basicType("string")), tag: "json:\"o\"" }, { name: "P", key: "P", type: /* @__PURE__ */ $.sliceType("main.Mix"), tag: "json:\"p\"" }, { name: "Q", key: "Q", type: /* @__PURE__ */ $.basicType("string", "json.Number"), tag: "json:\"q\"" }, { name: "R", key: "R", type: ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), tag: "json:\"r\"" }, { name: "S", key: "S", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"s,string\"" }, { name: "T", key: "T", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("bool"), /* @__PURE__ */ $.basicType("int")), tag: "json:\"t\"" }, { name: "U", key: "U", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.List"), tag: "json:\"u\"" }, { name: "V", key: "V", type: "time.Time", tag: "json:\"v\"" }, { name: "W", key: "W", type: /* @__PURE__ */ $.basicType("bool"), tag: "json:\"w,string\"" }, { name: "X", key: "X", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), tag: "json:\"x,string\"" }]
	)
}

export const deepText: string = "{\"A\":[1,2,3,4],\"B\":[\"x\",\"yy\"],\"C\":{\"a\":\"bbb\"},\"D\":[1, 2],\"E\":{\"q\": 1},\"F\":7,\"G\":{\"X\":3,\"Y\":[{\"Z\":\"z\"},{\"Z\":null}]},\n\"H\":{\"Q\":9007199254740993},\"I\":{\"-9007199254740993\":255},\"J\":[\"p\"],\"K\":\"2024-01-02T03:04:05Z\",\"M\":{\"U\":-5},\"O\":{\"a\":[1,\"b\",{\"c\":null}]},\"P\":[1.5,true],\n\"Q\":[{\"N\":1}],\"R\":[{\"N\":2},{\"N\":18446744073709551615}],\"S\":{\"k\":{\"n\":4}},\"T\":[null,{\"N\":5}],\"V\":\"AQI=\",\"W\":1.50,\"X\": [ 1 , 2 ],\"Y\":[1,2,3,4],\"Z\":0.1}"

export function Enum_MarshalText(e: Enum): [$.Slice<number>, $.GoError] {
	return [$.stringToBytes((fmt.Sprintf("e%d", $.basicInterfaceValue(e, "int")) as string)), null]
}

export function Enum_UnmarshalText(e: $.VarRef<Enum> | null, b: $.Slice<number>): $.GoError {
	e!.value = $.sliceLen(b)
	return null
}

export function List_MarshalJSON(l: List): [$.Slice<number>, $.GoError] {
	return [$.stringToBytes((fmt.Sprintf("{\"n\": %d}", $.basicInterfaceValue($.sliceLen((l as List)), "int")) as string)), null]
}

export function List_UnmarshalJSON(l: $.VarRef<List> | null, b: $.Slice<number>): $.GoError {
	l!.value = ($.arrayToSlice<number>([$.sliceLen(b)]) as List)
	return null
}

export function enc(v: any): void {
	let __goscriptTuple0: any = (json.Marshal(v) as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	fmt.Printf("%s %v\n", $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
}

export function testDeep(): void {
	let d: $.VarRef<Deep> = $.varRef(new Deep(true))
	let err: $.GoError = (json.Unmarshal(new Uint8Array([123, 34, 65, 34, 58, 91, 49, 44, 50, 44, 51, 44, 52, 93, 44, 34, 66, 34, 58, 91, 34, 120, 34, 44, 34, 121, 121, 34, 93, 44, 34, 67, 34, 58, 123, 34, 97, 34, 58, 34, 98, 98, 98, 34, 125, 44, 34, 68, 34, 58, 91, 49, 44, 32, 50, 93, 44, 34, 69, 34, 58, 123, 34, 113, 34, 58, 32, 49, 125, 44, 34, 70, 34, 58, 55, 44, 34, 71, 34, 58, 123, 34, 88, 34, 58, 51, 44, 34, 89, 34, 58, 91, 123, 34, 90, 34, 58, 34, 122, 34, 125, 44, 123, 34, 90, 34, 58, 110, 117, 108, 108, 125, 93, 125, 44, 10, 34, 72, 34, 58, 123, 34, 81, 34, 58, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 125, 44, 34, 73, 34, 58, 123, 34, 45, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 34, 58, 50, 53, 53, 125, 44, 34, 74, 34, 58, 91, 34, 112, 34, 93, 44, 34, 75, 34, 58, 34, 50, 48, 50, 52, 45, 48, 49, 45, 48, 50, 84, 48, 51, 58, 48, 52, 58, 48, 53, 90, 34, 44, 34, 77, 34, 58, 123, 34, 85, 34, 58, 45, 53, 125, 44, 34, 79, 34, 58, 123, 34, 97, 34, 58, 91, 49, 44, 34, 98, 34, 44, 123, 34, 99, 34, 58, 110, 117, 108, 108, 125, 93, 125, 44, 34, 80, 34, 58, 91, 49, 46, 53, 44, 116, 114, 117, 101, 93, 44, 10, 34, 81, 34, 58, 91, 123, 34, 78, 34, 58, 49, 125, 93, 44, 34, 82, 34, 58, 91, 123, 34, 78, 34, 58, 50, 125, 44, 123, 34, 78, 34, 58, 49, 56, 52, 52, 54, 55, 52, 52, 48, 55, 51, 55, 48, 57, 53, 53, 49, 54, 49, 53, 125, 93, 44, 34, 83, 34, 58, 123, 34, 107, 34, 58, 123, 34, 110, 34, 58, 52, 125, 125, 44, 34, 84, 34, 58, 91, 110, 117, 108, 108, 44, 123, 34, 78, 34, 58, 53, 125, 93, 44, 34, 86, 34, 58, 34, 65, 81, 73, 61, 34, 44, 34, 87, 34, 58, 49, 46, 53, 48, 44, 34, 88, 34, 58, 32, 91, 32, 49, 32, 44, 32, 50, 32, 93, 44, 34, 89, 34, 58, 91, 49, 44, 50, 44, 51, 44, 52, 93, 44, 34, 90, 34, 58, 48, 46, 49, 125]), $.interfaceValue(d, "*main.Deep", /* @__PURE__ */ $.pointerType("main.Deep"))) as $.GoError)
	fmt.Println((err as any))
	fmt.Println($.interfaceValue($.cloneArrayValue(d.value.A, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)), $.interfaceValue(d.value.B, "[]main.Enum", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.Enum"))), $.basicInterfaceValue($.len(d.value.C), "int"), $.namedValueInterfaceValue<any>(d.value.D, "main.List", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()), $.namedValueInterfaceValue<any>($.pointerValue<List>(d.value.E), "main.List", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()), $.basicInterfaceValue($.pointerValue<number>($.pointerValue<$.VarRef<number> | null>(d.value.F)), "int"), $.basicInterfaceValue(d.value.G.X, "int"), $.pointerValue<string>($.plainSliceIndex(d.value.G.Y!, 0).Z), $.plainSliceIndex(d.value.G.Y!, 1).Z == null, $.basicInterfaceValue($.pointerValue<{"Q": bigint}>(d.value.H).Q, "int64"), $.interfaceValue(d.value.I, "map[int64]uint8", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int64"), /* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(d.value.J, "main.Plain", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"), "main.Plain")), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(d.value.K)), "time.Time", __goscriptStatic7()), $.basicInterfaceValue($.pointerValue<Deep>(d.value.M).U, "int32"))
	fmt.Println(d.value.O, $.interfaceValue(d.value.P, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), $.interfaceValue($.cloneArrayValue(d.value.Q, /* @__PURE__ */ $.arrayType("main.Deep2", 2)), "[2]main.Deep2", /* @__PURE__ */ $.arrayType("main.Deep2", 2)), $.interfaceValue(d.value.R, "[]main.Deep2", /* @__PURE__ */ $.sliceType("main.Deep2")), $.interfaceValue(d.value.S, "map[string]main.Deep2", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Deep2")), $.plainSliceIndex(d.value.T!, 0) == null, $.basicInterfaceValue($.pointerValue<Deep2>($.plainSliceIndex(d.value.T!, 1)).N, "uint64"), $.interfaceValue(d.value.V, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.namedValueInterfaceValue<any>(d.value.W, "json.Number", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10()), $.bytesToString(d.value.X), $.interfaceValue($.cloneArrayValue(d.value.Y, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4)), "[4]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4)), $.basicInterfaceValue(d.value.Z, "float32"))
	fmt.Println($.basicInterfaceValue($.uint64Add($.plainSliceIndex(d.value.R!, 1).N, 1n), "uint64"), $.basicInterfaceValue($.int64Add($.pointerValue<{"Q": bigint}>(d.value.H).Q, 1n), "int64"))
	enc($.structInterfaceValue((d.value).clone(), "main.Deep", "main.Deep"))
	enc($.interfaceValue(d, "*main.Deep", /* @__PURE__ */ $.pointerType("main.Deep")))
	let __goscriptTuple1: any = (json.MarshalIndent($.interfaceValue($.markAsStructValue($.cloneStructValue(d.value.G)), "struct{X int; Y []struct{Z *string}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")), [0], 0, true)] }), [1], 8, true)] }), "", " ") as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	fmt.Println($.bytesToString(b), (err as any))
	let back: $.VarRef<Deep> = $.varRef(new Deep(true))
	let __goscriptTuple2: any = (json.Marshal($.structInterfaceValue((d.value).clone(), "main.Deep", "main.Deep")) as [$.Slice<number>, $.GoError])
	b = __goscriptTuple2[0]
	fmt.Println(((json.Unmarshal(b, $.interfaceValue(back, "*main.Deep", /* @__PURE__ */ $.pointerType("main.Deep"))) as $.GoError) as any))
	enc($.structInterfaceValue((back.value).clone(), "main.Deep", "main.Deep"))
}

export function testEncode(): void {
	let n = $.varRef(5)
	let m64 = $.varRef(-7n)
	enc($.structInterfaceValue(new Opt(true), "main.Opt", "main.Opt"))
	enc($.structInterfaceValue((() => { const __goscriptLiteralField0 = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Unix(0n, 0n))).UTC())); return new Opt(true, 1, __goscriptLiteralField0, $.arrayValue([1, 0]), $.arrayValue([0, 2]), n, $.makeMap<string, number>([["z", 1], ["a", 2]]), true, 1152921504606846976n, "q\"<", undefined, 1e21, undefined, m64, new Text(true, "t"), new Text(false, "&"), 3, 1, 2) })(), "main.Opt", "main.Opt"))
	enc($.structInterfaceValue(new Emb(true, new base(true, 1), new Base2(false, 2, 3), "x", "n"), "main.Emb", "main.Emb"))
	enc($.structInterfaceValue(new Emb(true), "main.Emb", "main.Emb"))
	enc($.interfaceValue($.arrayToSlice<any>([__goscriptStatic14(), $.namedValueInterfaceValue<any>($.arrayToSlice<number>([1]), "main.List", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()), $.interfaceValue(n, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.structInterfaceValue(new Text(true, "v"), "main.Text", "main.Text"), $.interfaceValue(new Text(false, "p"), "*main.Text", /* @__PURE__ */ $.pointerType("main.Text")), $.interfaceValue($.makeMap<Text, number>([[new Text(true, "b"), 1], [new Text(true, "a"), 2]]), "map[main.Text]int", /* @__PURE__ */ $.mapType("main.Text", /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<number, boolean>([[10, true], [9, false]]), "map[int]bool", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("bool"))), $.interfaceValue($.arrayValue([true, false]), "[2]bool", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("bool"), 2)), $.interfaceValue(null, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(new Uint8Array([1]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(null, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), null]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })))
	enc($.interfaceValue(($.typedSliceOf(Float64Array, [0, 1, 1e20, 1e21, 1e-6, 1e-7, 123456789.125, -0.5, 5e-324, 1.7976931348623157e308]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))))
	enc($.interfaceValue(($.typedSliceOf(Float32Array, [0.10000000149011612, 1.0000000200408773e+21, 1.6777216e+07, 3.3999999521443642e+38, 1.0000000116860974e-07]) as $.Slice<number>), "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))))
	enc("a\x01\t\n\r\x08\x0c\"\\/<>&\xe2\x80\xa8\xe2\x80\xa9\xc3\xa9\xf0\x9f\x98\x80\xff\x7f")
	enc($.interfaceValue($.arrayToSlice<string>(["\xc3\xa9", "\xc3"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))
	enc($.interfaceValue($.anonymousStructValue({A: (null as $.GoError), B: (null as any), C: (null as (() => void) | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", "error", [0], 0, true), /* @__PURE__ */ $.structField("B", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, true), /* @__PURE__ */ $.structField("C", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [2], 32, true)] }), "struct{A error; B any; C func()}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", "error", [0], 0, true), /* @__PURE__ */ $.structField("B", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, true), /* @__PURE__ */ $.structField("C", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [2], 32, true)] }))
	enc($.basicInterfaceValue($.complex(1, 2), "complex128"))
	enc($.interfaceValue($.anonymousStructValue({C: (null as $.Channel<number> | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [0], 0, true)] }), "struct{C chan int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [0], 0, true)] }))
	let np: Opt | $.VarRef<Opt> | null = null! as Opt | $.VarRef<Opt> | null
	enc($.interfaceValue(np, "*main.Opt", /* @__PURE__ */ $.pointerType("main.Opt")))
	enc($.namedValueInterfaceValue<any>(globalThis.String("12.50"), "json.Number", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10()))
	enc($.namedValueInterfaceValue<any>(globalThis.String("x"), "json.Number", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10()))
	enc($.namedValueInterfaceValue<any>(globalThis.String(""), "json.Number", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10()))
	enc($.namedValueInterfaceValue<any>(new Uint8Array([91, 49, 44, 32, 50, 32, 44, 34, 60, 34, 93]), "jsontext.Value", __goscriptStatic15(), __goscriptStatic16(), __goscriptStatic17()))
	enc($.namedValueInterfaceValue<any>(new Uint8Array([91, 49]), "jsontext.Value", __goscriptStatic15(), __goscriptStatic16(), __goscriptStatic17()))
	enc($.namedValueInterfaceValue<any>((null as json.RawMessage), "jsontext.Value", __goscriptStatic15(), __goscriptStatic16(), __goscriptStatic17()))
	enc($.namedValueInterfaceValue<any>(time.Second, "time.Duration", __goscriptStatic18(), __goscriptStatic19(), __goscriptStatic20()))
	enc($.interfaceValue($.arrayToSlice<time.Duration>([1n, 2n]), "[]time.Duration", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64", "time.Duration"))))
	enc($.basicInterfaceValue(-3, "int8"))
	enc($.basicInterfaceValue(18446744073709551615n, "uint64"))
	enc($.basicInterfaceValue(97, "rune", "int32"))
	enc($.interfaceValue($.arrayValue(new Uint8Array([1, 2, 3])), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)))
	class R {
		public declare Next: R | $.VarRef<R> | null

		constructor(init?: Partial<{Next?: R | $.VarRef<R> | null}>, __goscriptValue?: boolean) {
			this.Next = init?.Next ?? (null! as R | $.VarRef<R> | null)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): R {
			return new R(this, true)
		}

		public __goscriptAssign(source: R): this {
			this.Next = source.Next
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.R",
			() => new R(),
			[],
			R,
			() => [{ name: "Next", key: "Next", type: /* @__PURE__ */ $.pointerType("main.R") }]
		)
	}
	let r = new R()
	$.pointerValue<R>(r).Next = r
	let [, err] = (json.Marshal($.interfaceValue(r, "*main.R", /* @__PURE__ */ $.pointerType("main.R"))) as [$.Slice<number>, $.GoError])
	fmt.Println(err != null)
	let __goscriptTuple3: any = (json.Marshal($.structInterfaceValue(new Bad(true), "main.Bad", "main.Bad")) as [$.Slice<number>, $.GoError])
	err = __goscriptTuple3[1]
	fmt.Println((err as any))
	let me: $.VarRef<json.MarshalerError | $.VarRef<json.MarshalerError> | null> = $.varRef(null! as json.MarshalerError | $.VarRef<json.MarshalerError> | null)
	fmt.Println(errors.As($.pointerValueOrNil(err)!, $.interfaceValue(me, "**json.MarshalerError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.MarshalerError")))), (errors.Unwrap($.pointerValueOrNil(err)!) as any))
	let __goscriptTuple4: any = (json.Marshal($.interfaceValue($.makeMap<string, any>([["q", __goscriptStatic23()]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as [$.Slice<number>, $.GoError])
	err = __goscriptTuple4[1]
	fmt.Println((err as any))
}

export function Bad2_MarshalText(recv: Bad2): [$.Slice<number>, $.GoError] {
	return [null, errors.New("no text")]
}

export async function dec(__typeArgs: $.GenericTypeArgs | undefined, s: string): globalThis.Promise<void> {
	let v: $.VarRef<any> = $.varRef($.genericZero(__typeArgs, "T", null))
	let err = (json.Unmarshal($.stringToBytes(s), $.typeParamPointerInterfaceValue(v, __typeArgs?.["T"], "*T", /* @__PURE__ */ $.pointerType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }))) as $.GoError)
	fmt.Printf("%q %v | %v", s, $.typeParamInterfaceValue<any>(v.value, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }), (err as any))
	let te: $.VarRef<json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null> = $.varRef(null! as json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null)
	if (errors.As($.pointerValueOrNil(err)!, $.interfaceValue(te, "**json.UnmarshalTypeError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnmarshalTypeError"))))) {
		await fmt.Printf(" | %s %v %d %q %q", $.pointerValue<json.UnmarshalTypeError>(te.value).Value, ($.pointerValue<json.UnmarshalTypeError>(te.value).Type as any), $.basicInterfaceValue($.pointerValue<json.UnmarshalTypeError>(te.value).Offset, "int64"), $.pointerValue<json.UnmarshalTypeError>(te.value).Struct, $.pointerValue<json.UnmarshalTypeError>(te.value).Field)
	}
	let se: $.VarRef<json.SyntaxError | $.VarRef<json.SyntaxError> | null> = $.varRef(null! as json.SyntaxError | $.VarRef<json.SyntaxError> | null)
	if (errors.As($.pointerValueOrNil(err)!, $.interfaceValue(se, "**json.SyntaxError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.SyntaxError"))))) {
		fmt.Printf(" | %d", $.basicInterfaceValue($.pointerValue<json.SyntaxError>(se.value).Offset, "int64"))
	}
	fmt.Println()
}

export async function testSyntax(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["", " ", "{", "}", "[", "]", "[1", "[1,", "[1,]", "[1 2]", "{\"a\"", "{\"a\":", "{\"a\":1", "{\"a\":1,", "{\"a\":1,}", "{a:1}", "{\"a\" 1}", "{\"a\":1 \"b\":2}", "nul", "nulx", "tru", "trux", "falsy", "fals", "-", "-x", "01", "1.", "1.x", "1e", "1e+", "1ex", "1 x", "1,", "\"", "\"a", "\"\\", "\"\\q\"", "\"\\u12\"", "\"\\u12x4\"", "\"\n\"", "\"\\ud800\"", "\"\xff\"", "+1", ".5", "x", "'a'", "[1}", "{\"a\":[}", "\"\xc3\xa9", "\xc2\xa0", "nullnull", "[[[", "{\"a\":{\"b\":1}", "/**/1", "1/", "[true", "[tru]"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		await dec(__goscriptStatic24(), s)
	}
}

export async function testMismatch(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["{\"a\":128}", "{\"a\":1.0}", "{\"a\":1e1}", "{\"a\":\"1\"}", "{\"a\":true}", "{\"a\":[]}", "{\"a\":{}}", "{\"a\":null}", "{\"b\":1}", "{\"b\":[1]}", "{\"c\":\"true\"}", "{\"c\":0}", "{\"d\":{}}", "{\"d\":\"x\"}", "{\"d\":[1,\"x\",3]}", "{\"d\":[1.5]}", "{\"e\":[]}", "{\"e\":{\"k\":\"v\",\"l\":2}}", "{\"f\":[]}", "{\"f\":1}", "{\"f\":{\"N\":-1}}", "{\"g\":\"s\"}", "{\"g\":{\"n\":\"s\"}}", "{\"h\":[\"a\",1,\"c\"]}", "{\"h\":{}}", "{\"i\":\"!!\"}", "{\"i\":\"YQ\"}", "{\"i\":[1,2,256]}", "{\"i\":5}", "{\"j\":\"bad\"}", "{\"j\":5}", "{\"j\":{\"s\":1}}", "{\"j\":null}", "{\"k\":1e40}", "{\"k\":0.1}", "{\"l\":-1}", "{\"l\":65536}", "{\"m\":\"12\"}", "{\"m\":12}", "{\"m\":\"x\"}", "{\"m\":\"\"}", "{\"m\":null}", "{\"m\":\"null\"}", "{\"m\":\"9223372036854775808\"}", "{\"n\":1}", "{\"n\":null}", "{\"n\":{}}", "{\"o\":{\"1\":\"a\",\"300\":\"b\",\"x\":\"c\"}}", "{\"p\":[{\"a\":1},{\"a\":\"q\"}]}", "{\"q\":\"12\"}", "{\"q\":\"x\"}", "{\"q\":12.0}", "{\"s\":\"\\\"in\\\"\"}", "{\"s\":5}", "{\"t\":{\"true\":1}}", "{\"u\":{\"x\": 1}}", "{\"u\":null}", "{\"v\":\"nope\"}", "{\"w\":\"true\"}", "{\"w\":true}", "{\"w\":\"x\"}", "{\"x\":\"5\"}", "{\"x\":null}", "{\"A\":5,\"a\":6}", "{\"a\":6,\"A\":5}", "{\"a\":\"x\",\"b\":1,\"c\":true}", "[]", "5", "\"s\"", "null"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		let m: $.VarRef<Mix> = $.varRef(new Mix(true))
		let err = (json.Unmarshal($.stringToBytes(s), $.interfaceValue(m, "*main.Mix", /* @__PURE__ */ $.pointerType("main.Mix"))) as $.GoError)
		$.assignStruct(m.value.V, $.markAsStructValue(new time.Time()))
		fmt.Printf("%s | %v %q %v %v %v %v %v %q %v %v %v %v %v %v %v %v %q %q %v %v %v\n   %v", s, $.basicInterfaceValue(m.value.A, "int8"), m.value.B, m.value.C, $.interfaceValue(m.value.D, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(m.value.E, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), $.structInterfaceValue((m.value.F).clone(), "main.Deep2", "main.Deep2"), m.value.G != null, $.interfaceValue($.cloneArrayValue(m.value.H, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)), "[2]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)), $.interfaceValue(m.value.I, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.structInterfaceValue((m.value.J).clone(), "main.Text", "main.Text"), $.basicInterfaceValue(m.value.K, "float32"), $.basicInterfaceValue(m.value.L, "uint16"), $.basicInterfaceValue(m.value.M, "int64"), (m.value.N as any), $.interfaceValue(m.value.O, "map[int8]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int8"), /* @__PURE__ */ $.basicType("string"))), $.basicInterfaceValue($.sliceLen(m.value.P), "int"), $.namedValueInterfaceValue<any>(m.value.Q, "json.Number", __goscriptStatic8(), __goscriptStatic9(), __goscriptStatic10()), m.value.S, $.namedValueInterfaceValue<any>(m.value.U, "main.List", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()), m.value.W, m.value.X != null, (err as any))
		let te: $.VarRef<json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null> = $.varRef(null! as json.UnmarshalTypeError | $.VarRef<json.UnmarshalTypeError> | null)
		if (errors.As($.pointerValueOrNil(err)!, $.interfaceValue(te, "**json.UnmarshalTypeError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("json.UnmarshalTypeError"))))) {
			await fmt.Printf(" | %s %v %d %q %q", $.pointerValue<json.UnmarshalTypeError>(te.value).Value, ($.pointerValue<json.UnmarshalTypeError>(te.value).Type as any), $.basicInterfaceValue($.pointerValue<json.UnmarshalTypeError>(te.value).Offset, "int64"), $.pointerValue<json.UnmarshalTypeError>(te.value).Struct, $.pointerValue<json.UnmarshalTypeError>(te.value).Field)
		}
		fmt.Println()
	}
	await dec(__goscriptStatic26(), "[1,\"a\",2]")
	await dec(__goscriptStatic27(), "[1,2,3]")
	await dec(__goscriptStatic28(), "{\"a\":[1,\"b\"]}")
	await dec(__goscriptStatic29(), "{\"abc\":1}")
	await dec(__goscriptStatic30(), "{\"-1\":1}")
	await dec(__goscriptStatic31(), "1.5")
	await dec(__goscriptStatic32(), "5")
	await dec(__goscriptStatic33(), "\"\\u00e9\\ud83d\\ude00\\n\\/\"")
	await dec(__goscriptStatic34(), "1e400")
	await dec(__goscriptStatic24(), "1e400")
	await dec(__goscriptStatic24(), "[1e2,-0,12345678901234567890]")
	await dec(__goscriptStatic24(), "{\"a\":1,\"a\":2}")
	await dec(__goscriptStatic35(), " true ")
	await dec(__goscriptStatic36(), "5")
	await dec(__goscriptStatic37(), "[\"a\",\"bad\",\"c\"]")
	await dec(__goscriptStatic38(), "{\"A\":1,\"b\":2}")
}

export function testTargets(): void {
	fmt.Println(((json.Unmarshal(new Uint8Array([49]), null) as $.GoError) as any))
	fmt.Println(((json.Unmarshal(new Uint8Array([49]), $.basicInterfaceValue(5, "int")) as $.GoError) as any))
	fmt.Println(((json.Unmarshal(new Uint8Array([49]), $.structInterfaceValue(new Mix(true), "main.Mix", "main.Mix")) as $.GoError) as any))
	fmt.Println(((json.Unmarshal(new Uint8Array([49]), $.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as $.GoError) as any))
	fmt.Println(((json.Unmarshal(new Uint8Array([120]), null) as $.GoError) as any))

	// existing contents
	let m: $.VarRef<globalThis.Map<string, number> | null> = $.varRef($.makeMap<string, number>([["a", 1]]))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 98, 34, 58, 50, 125]), $.interfaceValue(m, "*map[string]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))) as $.GoError) as any), $.interfaceValue(m.value, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	let s: $.VarRef<$.Slice<Deep2>> = $.varRef($.arrayToSlice<Deep2>([new Deep2(true, 1n), new Deep2(true, 2n), new Deep2(true, 3n)]))
	let keep = s.value
	fmt.Println(((json.Unmarshal(new Uint8Array([91, 123, 34, 78, 34, 58, 57, 125, 44, 123, 125, 93]), $.interfaceValue(s, "*[]main.Deep2", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType("main.Deep2")))) as $.GoError) as any), $.interfaceValue(s.value, "[]main.Deep2", /* @__PURE__ */ $.sliceType("main.Deep2")), $.interfaceValue(keep, "[]main.Deep2", /* @__PURE__ */ $.sliceType("main.Deep2")), $.basicInterfaceValue($.sliceLen(s.value), "int"), $.basicInterfaceValue($.cap(s.value), "int"))
	let p: $.VarRef<Deep2 | $.VarRef<Deep2> | null> = $.varRef(new Deep2(false, 7n))
	let pp = p.value
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 125]), $.interfaceValue(p, "**main.Deep2", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.Deep2")))) as $.GoError) as any), (p.value === pp || ($.pointerAliasesMade || (p.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(p.value, pp)), $.basicInterfaceValue($.pointerValue<Deep2>(p.value).N, "uint64"))
	fmt.Println(((json.Unmarshal(new Uint8Array([110, 117, 108, 108]), $.interfaceValue(p, "**main.Deep2", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.Deep2")))) as $.GoError) as any), p.value == null, $.basicInterfaceValue($.pointerValue<Deep2>(pp).N, "uint64"))
	let a: $.VarRef<any> = $.varRef($.interfaceValue(new Deep2(false, 3n), "*main.Deep2", /* @__PURE__ */ $.pointerType("main.Deep2")))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 78, 34, 58, 56, 125]), $.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as $.GoError) as any), $.basicInterfaceValue($.pointerValue<Deep2>(((a.value as any)?.__goType === "*main.Deep2" && (a.value as any).__goValue === undefined && (a.value as any).__isTypedNil !== true ? ((a.value as any) as Deep2 | $.VarRef<Deep2> | null) : $.mustTypeAssert<Deep2 | $.VarRef<Deep2> | null>(a.value, /* @__PURE__ */ $.pointerType("main.Deep2")))).N, "uint64"))
	a.value = $.structInterfaceValue(new Deep2(true, 3n), "main.Deep2", "main.Deep2")
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 78, 34, 58, 56, 125]), $.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as $.GoError) as any), a.value)
	a.value = $.basicInterfaceValue(5, "int")
	fmt.Println(((json.Unmarshal(new Uint8Array([110, 117, 108, 108]), $.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as $.GoError) as any), a.value)
	let ms: $.VarRef<globalThis.Map<string, Deep2> | null> = $.varRef($.makeMap<string, Deep2>([["a", new Deep2(true, 1n)]]))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 97, 34, 58, 123, 125, 44, 34, 98, 34, 58, 123, 34, 78, 34, 58, 50, 125, 125]), $.interfaceValue(ms, "*map[string]main.Deep2", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Deep2")))) as $.GoError) as any), $.interfaceValue(ms.value, "map[string]main.Deep2", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Deep2")))
	let mp: $.VarRef<globalThis.Map<string, Deep2 | $.VarRef<Deep2> | null> | null> = $.varRef($.makeMap<string, Deep2 | $.VarRef<Deep2> | null>([["a", new Deep2(false, 1n)]]))
	let q = $.mapGet<string, Deep2 | $.VarRef<Deep2> | null, Deep2 | $.VarRef<Deep2> | null>(mp.value, "a", null)[0]
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 97, 34, 58, 123, 34, 78, 34, 58, 53, 125, 125]), $.interfaceValue(mp, "*map[string]*main.Deep2", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Deep2"))))) as $.GoError) as any), $.basicInterfaceValue($.pointerValue<Deep2>($.mapGet<string, Deep2 | $.VarRef<Deep2> | null, Deep2 | $.VarRef<Deep2> | null>(mp.value, "a", null)[0]).N, "uint64"), $.basicInterfaceValue($.pointerValue<Deep2>(q).N, "uint64"))
	let arr = $.varRef($.arrayValue([1, 2, 3]))
	fmt.Println(((json.Unmarshal(new Uint8Array([91, 57, 93]), $.interfaceValue(arr, "*[3]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)))) as $.GoError) as any), $.interfaceValue($.cloneArrayValue(arr.value, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)))
	let e: $.VarRef<Emb> = $.varRef(new Emb(true))
	e.value.Base2 = new Base2(false, 1, 1)
	let b2 = e.value.Base2
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 81, 34, 58, 53, 125]), $.interfaceValue(e, "*main.Emb", /* @__PURE__ */ $.pointerType("main.Emb"))) as $.GoError) as any), $.basicInterfaceValue($.pointerValue<Base2>(b2).Q, "int"))
	let i = $.varRef(3)
	let pi = $.varRef(i)
	fmt.Println(((json.Unmarshal(new Uint8Array([52]), $.interfaceValue(pi, "**int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))) as $.GoError) as any), $.basicInterfaceValue(i.value, "int"))
	let an = $.varRef($.anonymousStructValue({A: 1, B: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("int"), [1], 8, true)] }))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 65, 34, 58, 53, 125]), $.interfaceValue(an, "*struct{A int; B int}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("int"), [1], 8, true)] }))) as $.GoError) as any), $.interfaceValue($.markAsStructValue($.cloneStructValue(an.value)), "struct{A int; B int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("int"), [1], 8, true)] }))
	let ns: $.VarRef<$.Slice<string>> = $.varRef($.arrayToSlice<string>([]))
	fmt.Println(((json.Unmarshal(new Uint8Array([110, 117, 108, 108]), $.interfaceValue(ns, "*[]string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))) as $.GoError) as any), ns.value == null)
	fmt.Println(((json.Unmarshal(new Uint8Array([91, 93]), $.interfaceValue(ns, "*[]string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))) as $.GoError) as any), ns.value == null, $.basicInterfaceValue($.sliceLen(ns.value), "int"))
	class T {
		public declare A: $.Slice<number>

		constructor(init?: Partial<{A?: $.Slice<number>}>, __goscriptValue?: boolean) {
			this.A = init?.A ?? (null! as $.Slice<number>)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): T {
			return new T(this, true)
		}

		public __goscriptAssign(source: T): this {
			this.A = source.A
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.T·m6sidh",
			() => new T(),
			[],
			T,
			() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
		)
	}
	let tt = $.varRef($.markAsStructValue(new T()))
	fmt.Println(((json.Unmarshal(new Uint8Array([123, 34, 65, 34, 58, 91, 93, 125]), $.interfaceValue(tt, "*main.T·m6sidh", /* @__PURE__ */ $.pointerType("main.T·m6sidh"))) as $.GoError) as any), tt.value.A == null)
}

export async function testStream(): globalThis.Promise<void> {
	let d: json.Decoder | $.VarRef<json.Decoder> | null = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"a\":1} [2,3] \"x\" 4 tru"), "*strings.Reader", __goscriptStatic39()))!)
	while (true) {
		let v: $.VarRef<any> = $.varRef(null! as any)
		let err = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))))
		if (err != null) {
			fmt.Println(v.value, (err as any))
			break
		}
		fmt.Printf("%v %d\n", v.value, $.basicInterfaceValue((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).InputOffset() : json.Decoder.prototype.InputOffset.call($.pointerValue<json.Decoder>(d))), "int64"))
	}
	d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"a\": 1"), "*strings.Reader", __goscriptStatic39()))!)
	let v: $.VarRef<any> = $.varRef(null! as any)
	let err: $.GoError = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))))
	fmt.Println((err as any), $.comparableEqual(err, io.ErrUnexpectedEOF))
	d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("[{\"a\":1,\"b\":[true,null]}, 2.5, \"s\"]"), "*strings.Reader", __goscriptStatic39()))!)
	while (true) {
		let [tok, __goscriptShadow0] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Token() : json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(d)))
		if (__goscriptShadow0 != null) {
			fmt.Println((__goscriptShadow0 as any))
			break
		}
		fmt.Printf("%T %v %d %v\n", (tok as any), (tok as any), $.basicInterfaceValue((d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).InputOffset() : json.Decoder.prototype.InputOffset.call($.pointerValue<json.Decoder>(d))), "int64"), await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).More() : json.Decoder.prototype.More.call($.pointerValue<json.Decoder>(d))))
	}
	for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["[1 2]", "{\"a\",1}", "}", "[}", ",1"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic39()))!)
		while (true) {
			let [tok, __goscriptShadow1] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Token() : json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(d)))
			if (__goscriptShadow1 != null) {
				fmt.Printf("%q %v\n", s, (__goscriptShadow1 as any))
				break
			}
			tok
		}
	}
	d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"x\":[1,{\"y\":2.50}],\"M\":{\"zz\":1}}"), "*strings.Reader", __goscriptStatic39()))!)
	void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).UseNumber() : json.Decoder.prototype.UseNumber.call($.pointerValue<json.Decoder>(d)))
	fmt.Println((await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })))) as any), v.value)
	let n = $.mustTypeAssert<json.Number>($.plainSliceIndex($.mustTypeAssert<$.Slice<any>>($.mapGet<string, any, any>($.mustTypeAssert<globalThis.Map<string, any> | null>(v.value, /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })), "x", null)[0], /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))!, 0), /* @__PURE__ */ $.basicType("string", "json.Number"))
	let __goscriptTuple5: any = json.Number_Int64(n)
	let i: bigint = __goscriptTuple5[0]
	err = __goscriptTuple5[1]
	fmt.Println($.basicInterfaceValue(i, "int64"), (err as any))
	d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"M\":{\"zz\":1}}"), "*strings.Reader", __goscriptStatic39()))!)
	void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).DisallowUnknownFields() : json.Decoder.prototype.DisallowUnknownFields.call($.pointerValue<json.Decoder>(d)))
	let dd: $.VarRef<Deep> = $.varRef(new Deep(true))
	fmt.Println((await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(dd, "*main.Deep", /* @__PURE__ */ $.pointerType("main.Deep"))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(dd, "*main.Deep", /* @__PURE__ */ $.pointerType("main.Deep")))) as any))
	d = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("[1,\"a\",3] 7"), "*strings.Reader", __goscriptStatic39()))!)
	let _is: $.VarRef<$.Slice<number>> = $.varRef(null! as $.Slice<number>)
	fmt.Println((await json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(_is, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as any), $.interfaceValue(_is.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	let x = $.varRef(0)
	fmt.Println((await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as json.Decoder).Decode($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(d), $.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))) as any), $.basicInterfaceValue(x.value, "int"))
	let sb = $.varRef($.markAsStructValue(new strings.Builder()))
	let e = json.NewEncoder($.pointerValueOrNil($.interfaceValue<io.Writer | null>(sb, "*strings.Builder", __goscriptStatic40()))!)
	void (e !== null && (e as any).__isVarRef !== true && (e as any).__goValue === undefined ? ((e as any) as json.Encoder).SetEscapeHTML(false) : json.Encoder.prototype.SetEscapeHTML.call($.pointerValue<json.Encoder>(e), false))
	void (e !== null && (e as any).__isVarRef !== true && (e as any).__goValue === undefined ? ((e as any) as json.Encoder).SetIndent(">", "\t") : json.Encoder.prototype.SetIndent.call($.pointerValue<json.Encoder>(e), ">", "\t"))
	fmt.Println((await json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(e), $.interfaceValue($.makeMap<string, any>([["a", $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))], ["b", "<&>"], ["c", {}], ["d", $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))], ["e", $.namedValueInterfaceValue<any>(new Uint8Array([123, 34, 120, 34, 58, 32, 34, 60, 34, 125]), "jsontext.Value", __goscriptStatic15(), __goscriptStatic16(), __goscriptStatic17())]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as any))
	fmt.Print(sb.value.String())
	fmt.Println((await json.Encoder.prototype.Encode.call($.pointerValue<json.Encoder>(e), $.interfaceValue($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as any))
}

export async function main(): globalThis.Promise<void> {
	testDeep()
	testEncode()
	await testSyntax()
	await testMismatch()
	testTargets()
	await testStream()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType("main.Deep2", 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({MarshalJSON: (receiver: any) => (List_MarshalJSON as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.List"))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ([$.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])])
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({Float64: (receiver: any) => (json.Number_Float64 as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Int64: (receiver: any) => (json.Number_Int64 as any)(($.isVarRef(receiver) ? receiver.value : receiver)), MarshalJSONTo: (receiver: any, ...args: any[]) => (json.Number_MarshalJSONTo as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), String: (receiver: any) => (json.Number_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.basicType("string", "json.Number"))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ([$.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), "error"]), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64"), "error"]), $.methodSignature("MarshalJSONTo", [["enc", /* @__PURE__ */ $.pointerType("jsontext.Encoder")]], ["error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({MarshalText: (receiver: any) => (Enum_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= (/* @__PURE__ */ $.basicType("int", "main.Enum"))
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ([$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])])
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ($.namedValueInterfaceValue<any>(3, "main.Enum", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic13()))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({Clone: (receiver: any) => (jsontext.Value_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), IsValid: (receiver: any, ...args: any[]) => (jsontext.Value_IsValid as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Kind: (receiver: any) => (jsontext.Value_Kind as any)(($.isVarRef(receiver) ? receiver.value : receiver)), MarshalJSON: (receiver: any) => (jsontext.Value_MarshalJSON as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (jsontext.Value_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value"))
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ([$.methodSignature("Clone", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value")]), $.methodSignature("IsValid", [["opts", /* @__PURE__ */ $.sliceType("jsonopts.Options")]], [/* @__PURE__ */ $.basicType("bool")], false, true), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint8", "jsontext.Kind")]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({Abs: (receiver: any) => (time.Duration_Abs as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Hours: (receiver: any) => (time.Duration_Hours as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Microseconds: (receiver: any) => (time.Duration_Microseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Milliseconds: (receiver: any) => (time.Duration_Milliseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Minutes: (receiver: any) => (time.Duration_Minutes as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Nanoseconds: (receiver: any) => (time.Duration_Nanoseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Round: (receiver: any, ...args: any[]) => (time.Duration_Round as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Seconds: (receiver: any) => (time.Duration_Seconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (time.Duration_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Truncate: (receiver: any, ...args: any[]) => (time.Duration_Truncate as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), format: (receiver: any, ...args: any[]) => (time.Duration_format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= (/* @__PURE__ */ $.basicType("int64", "time.Duration"))
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ([$.methodSignature("Abs", [], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Hours", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Microseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Milliseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Minutes", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Nanoseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Round", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Seconds", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truncate", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("format", [["buf", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))]], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({MarshalText: (receiver: any) => (Bad2_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= (/* @__PURE__ */ $.basicType("string", "main.Bad2"))
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ($.namedValueInterfaceValue<any>("", "main.Bad2", __goscriptStatic21(), __goscriptStatic22(), __goscriptStatic13()))
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2))
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), zero: () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0)) }})
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), zero: () => null }})
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.Enum"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("uint8"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic31$value: any
function __goscriptStatic31(): any {
	return __goscriptStatic31$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic32$value: any
function __goscriptStatic32(): any {
	return __goscriptStatic32$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int", "main.Enum"), zero: () => 0, methods: {MarshalText: (receiver: any) => (Enum_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"])] }})
}

var __goscriptStatic33$value: any
function __goscriptStatic33(): any {
	return __goscriptStatic33$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic34$value: any
function __goscriptStatic34(): any {
	return __goscriptStatic34$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic35$value: any
function __goscriptStatic35(): any {
	return __goscriptStatic35$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("bool"), zero: () => false }})
}

var __goscriptStatic36$value: any
function __goscriptStatic36(): any {
	return __goscriptStatic36$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64", "time.Duration"), zero: () => 0n, methods: {Abs: (receiver: any) => (time.Duration_Abs as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Hours: (receiver: any) => (time.Duration_Hours as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Microseconds: (receiver: any) => (time.Duration_Microseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Milliseconds: (receiver: any) => (time.Duration_Milliseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Minutes: (receiver: any) => (time.Duration_Minutes as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Nanoseconds: (receiver: any) => (time.Duration_Nanoseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Round: (receiver: any, ...args: any[]) => (time.Duration_Round as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Seconds: (receiver: any) => (time.Duration_Seconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (time.Duration_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Truncate: (receiver: any, ...args: any[]) => (time.Duration_Truncate as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), format: (receiver: any, ...args: any[]) => (time.Duration_format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))}, methodSignatures: [$.methodSignature("Abs", [], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Hours", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Microseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Milliseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Minutes", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Nanoseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Round", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Seconds", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truncate", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("format", [["buf", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))]], [/* @__PURE__ */ $.basicType("int")])] }})
}

var __goscriptStatic37$value: any
function __goscriptStatic37(): any {
	return __goscriptStatic37$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType("main.Text"), zero: () => null }})
}

var __goscriptStatic38$value: any
function __goscriptStatic38(): any {
	return __goscriptStatic38$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_codec" })] }, zero: () => $.anonymousStructValue({"A": 0, "b": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/json_codec" })] }) }})
}

var __goscriptStatic39$value: any
function __goscriptStatic39(): any {
	return __goscriptStatic39$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic40$value: any
function __goscriptStatic40(): any {
	return __goscriptStatic40$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Builder"), "strings.Builder", () => [$.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

if ($.isMainScript(import.meta)) {
	await main()
}
