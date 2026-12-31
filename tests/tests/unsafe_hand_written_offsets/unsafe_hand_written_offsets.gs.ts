// Generated file based on unsafe_hand_written_offsets.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type M2 = sync.Mutex[]

$.registerNamedType("main.M2", /* @__PURE__ */ $.arrayType("sync.Mutex", 2));

export class A {
	public declare B: number

	public declare Mu: sync.Mutex

	public declare C: number

	public declare T: time.Time

	public declare D: number

	constructor(__goscriptValue?: boolean, B$?: number, Mu$?: sync.Mutex, C$?: number, T$?: time.Time, D$?: number) {
		this.B = B$ ?? 0
		this.Mu = Mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.C = C$ ?? 0
		this.T = T$ ?? $.markAsStructValue(new time.Time())
		this.D = D$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): A {
		return new A(true, this.B, $.markAsStructValue($.cloneStructValue(this.Mu)), this.C, $.markAsStructValue($.cloneStructValue(this.T)), this.D)
	}

	public __goscriptAssign(source: A): this {
		this.B = source.B
		$.assignStruct(this.Mu, source.Mu)
		this.C = source.C
		$.assignStruct(this.T, source.T)
		this.D = source.D
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.A",
		() => new A(),
		[],
		A,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Mu", __goscriptStatic0(), [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 12, true), /* @__PURE__ */ $.structField("T", __goscriptStatic1(), [3], 16, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint16"), [4], 40, true)]
	)
}

export class F {
	public declare Mu: sync.Mutex

	public declare B: number

	public declare W: number

	constructor(__goscriptValue?: boolean, Mu$?: sync.Mutex, B$?: number, W$?: number) {
		this.Mu = Mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.B = B$ ?? 0
		this.W = W$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): F {
		return new F(true, $.markAsStructValue($.cloneStructValue(this.Mu)), this.B, this.W)
	}

	public __goscriptAssign(source: F): this {
		$.assignStruct(this.Mu, source.Mu)
		this.B = source.B
		this.W = source.W
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.F",
		() => new F(),
		[],
		F,
		() => [/* @__PURE__ */ $.structField("Mu", __goscriptStatic0(), [0], 0, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [1], 8, true), /* @__PURE__ */ $.structField("W", /* @__PURE__ */ $.basicType("uint32"), [2], 12, true)]
	)
}

export class Tw {
	public declare B: number

	public declare M: sync.Mutex

	public declare N: sync.Mutex

	public declare C: number

	public declare T: time.Time

	public declare U: time.Time

	public declare D: number

	public declare Buf: bytes.Buffer

	public declare E: number

	constructor(__goscriptValue?: boolean, B$?: number, M$?: sync.Mutex, N$?: sync.Mutex, C$?: number, T$?: time.Time, U$?: time.Time, D$?: number, Buf$?: bytes.Buffer, E$?: number) {
		this.B = B$ ?? 0
		this.M = M$ ?? $.markAsStructValue(new sync.Mutex())
		this.N = N$ ?? $.markAsStructValue(new sync.Mutex())
		this.C = C$ ?? 0
		this.T = T$ ?? $.markAsStructValue(new time.Time())
		this.U = U$ ?? $.markAsStructValue(new time.Time())
		this.D = D$ ?? 0
		this.Buf = Buf$ ?? $.markAsStructValue(new bytes.Buffer())
		this.E = E$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Tw {
		return new Tw(true, this.B, $.markAsStructValue($.cloneStructValue(this.M)), $.markAsStructValue($.cloneStructValue(this.N)), this.C, $.markAsStructValue($.cloneStructValue(this.T)), $.markAsStructValue($.cloneStructValue(this.U)), this.D, $.markAsStructValue($.cloneStructValue(this.Buf)), this.E)
	}

	public __goscriptAssign(source: Tw): this {
		this.B = source.B
		$.assignStruct(this.M, source.M)
		$.assignStruct(this.N, source.N)
		this.C = source.C
		$.assignStruct(this.T, source.T)
		$.assignStruct(this.U, source.U)
		this.D = source.D
		$.assignStruct(this.Buf, source.Buf)
		this.E = source.E
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Tw",
		() => new Tw(),
		[],
		Tw,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("M", __goscriptStatic0(), [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("N", __goscriptStatic0(), [2], 12, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [3], 20, true), /* @__PURE__ */ $.structField("T", __goscriptStatic1(), [4], 24, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("U", __goscriptStatic1(), [5], 48, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [6], 72, true), /* @__PURE__ */ $.structField("Buf", __goscriptStatic2(), [7], 80, true, { goSize: [40, 8] }), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.basicType("uint8"), [8], 120, true)]
	)
}

export class N {
	public declare B: number

	public declare A: A

	public declare C: number

	public declare F: F

	public declare D: number

	public declare E: F

	constructor(__goscriptValue?: boolean, B$?: number, A$?: A, C$?: number, F$?: F, D$?: number, E$?: F) {
		this.B = B$ ?? 0
		this.A = A$ ?? new A(true)
		this.C = C$ ?? 0
		this.F = F$ ?? new F(true)
		this.D = D$ ?? 0
		this.E = E$ ?? new F(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): N {
		return new N(true, this.B, this.A.clone(), this.C, this.F.clone(), this.D, this.E.clone())
	}

	public __goscriptAssign(source: N): this {
		this.B = source.B
		this.A.__goscriptAssign(source.A)
		this.C = source.C
		this.F.__goscriptAssign(source.F)
		this.D = source.D
		this.E.__goscriptAssign(source.E)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.N",
		() => new N(),
		[],
		N,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("A", "main.A", [1], 8, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 56, true), /* @__PURE__ */ $.structField("F", "main.F", [3], 60, true), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [4], 76, true), /* @__PURE__ */ $.structField("E", "main.F", [5], 80, true)]
	)
}

export class Ar {
	public declare B: number

	public declare M: sync.Mutex[]

	public declare C: number

	public declare T: time.Time[]

	public declare D: number

	public declare A: A[]

	public declare E: number

	public declare W: sync.WaitGroup

	public declare O: sync.Once

	public declare G: number

	public declare R: sync.RWMutex

	public declare H: number

	constructor(__goscriptValue?: boolean, B$?: number, M$?: sync.Mutex[], C$?: number, T$?: time.Time[], D$?: number, A$?: A[], E$?: number, W$?: sync.WaitGroup, O$?: sync.Once, G$?: number, R$?: sync.RWMutex, H$?: number) {
		this.B = B$ ?? 0
		this.M = M$ ?? $.arrayValue(globalThis.Array.from({ length: 3 }, () => $.markAsStructValue(new sync.Mutex())), /* @__PURE__ */ $.arrayType("sync.Mutex", 3))
		this.C = C$ ?? 0
		this.T = T$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.markAsStructValue(new time.Time())), /* @__PURE__ */ $.arrayType("time.Time", 2))
		this.D = D$ ?? 0
		this.A = A$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new A(true)), /* @__PURE__ */ $.arrayType("main.A", 2))
		this.E = E$ ?? 0
		this.W = W$ ?? $.markAsStructValue(new sync.WaitGroup())
		this.O = O$ ?? $.markAsStructValue(new sync.Once())
		this.G = G$ ?? 0
		this.R = R$ ?? $.markAsStructValue(new sync.RWMutex())
		this.H = H$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Ar {
		return new Ar(true, this.B, $.cloneArrayValue(this.M, __goscriptStatic3()), this.C, $.cloneArrayValue(this.T, __goscriptStatic4()), this.D, $.cloneArrayValue(this.A, __goscriptStatic5()), this.E, $.markAsStructValue($.cloneStructValue(this.W)), $.markAsStructValue($.cloneStructValue(this.O)), this.G, $.markAsStructValue($.cloneStructValue(this.R)), this.H)
	}

	public __goscriptAssign(source: Ar): this {
		this.B = source.B
		this.M = $.assignFieldValue(this.M, source.M, __goscriptStatic3())
		this.C = source.C
		this.T = $.assignFieldValue(this.T, source.T, __goscriptStatic4())
		this.D = source.D
		this.A = $.assignFieldValue(this.A, source.A, __goscriptStatic5())
		this.E = source.E
		$.assignStruct(this.W, source.W)
		$.assignStruct(this.O, source.O)
		this.G = source.G
		$.assignStruct(this.R, source.R)
		this.H = source.H
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Ar",
		() => new Ar(),
		[],
		Ar,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.arrayType("sync.Mutex", 3), [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 28, true), /* @__PURE__ */ $.structField("T", /* @__PURE__ */ $.arrayType("time.Time", 2), [3], 32, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [4], 80, true), /* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.arrayType("main.A", 2), [5], 88, true), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.basicType("uint16"), [6], 184, true), /* @__PURE__ */ $.structField("W", __goscriptStatic6(), [7], 192, true, { goSize: [16, 8] }), /* @__PURE__ */ $.structField("O", __goscriptStatic7(), [8], 208, true, { goSize: [12, 4] }), /* @__PURE__ */ $.structField("G", /* @__PURE__ */ $.basicType("uint8"), [9], 220, true), /* @__PURE__ */ $.structField("R", __goscriptStatic8(), [10], 224, true, { goSize: [24, 4] }), /* @__PURE__ */ $.structField("H", /* @__PURE__ */ $.basicType("uint8"), [11], 248, true)]
	)
}

export class Em {
	public declare X: number

	public declare Mutex: sync.Mutex

	public declare Y: number

	public declare Buffer: bytes.Buffer

	public declare Z: number

	constructor(__goscriptValue?: boolean, X$?: number, Mutex$?: sync.Mutex, Y$?: number, Buffer$?: bytes.Buffer, Z$?: number) {
		this.X = X$ ?? 0
		this.Mutex = Mutex$ ?? $.markAsStructValue(new sync.Mutex())
		this.Y = Y$ ?? 0
		this.Buffer = Buffer$ ?? $.markAsStructValue(new bytes.Buffer())
		this.Z = Z$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Em {
		return new Em(true, this.X, $.markAsStructValue($.cloneStructValue(this.Mutex)), this.Y, $.markAsStructValue($.cloneStructValue(this.Buffer)), this.Z)
	}

	public __goscriptAssign(source: Em): this {
		this.X = source.X
		$.assignStruct(this.Mutex, source.Mutex)
		this.Y = source.Y
		$.assignStruct(this.Buffer, source.Buffer)
		this.Z = source.Z
		return this
	}

	public Lock(): any {
		return $.pointerValue<sync.Mutex>(this.Mutex).Lock()
	}

	public TryLock(): any {
		return $.pointerValue<sync.Mutex>(this.Mutex).TryLock()
	}

	public Unlock(): any {
		return $.pointerValue<sync.Mutex>(this.Mutex).Unlock()
	}

	public Available(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Available()
	}

	public AvailableBuffer(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).AvailableBuffer()
	}

	public Bytes(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Bytes()
	}

	public Cap(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Cap()
	}

	public Grow(n: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Grow(n)
	}

	public Len(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Len()
	}

	public Next(n: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Next(n)
	}

	public Peek(n: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Peek(n)
	}

	public Read(p: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Read(p)
	}

	public ReadByte(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).ReadByte()
	}

	public ReadBytes(delim: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).ReadBytes(delim)
	}

	public ReadFrom(r: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).ReadFrom(r)
	}

	public ReadRune(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).ReadRune()
	}

	public ReadString(delim: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).ReadString(delim)
	}

	public Reset(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Reset()
	}

	public String(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).String()
	}

	public Truncate(n: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Truncate(n)
	}

	public UnreadByte(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).UnreadByte()
	}

	public UnreadRune(): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).UnreadRune()
	}

	public Write(p: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).Write(p)
	}

	public WriteByte(c: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).WriteByte(c)
	}

	public WriteRune(r: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).WriteRune(r)
	}

	public WriteString(s: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).WriteString(s)
	}

	public WriteTo(w: any): any {
		return $.pointerValue<bytes.Buffer>(this.Buffer).WriteTo(w)
	}

	static __typeInfo = $.registerStructType(
		"main.Em",
		() => new Em(),
		() => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true), $.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)],
		Em,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Mutex", __goscriptStatic0(), [1], 4, true, { anonymous: true, goSize: [8, 4] }), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("uint8"), [2], 12, true), /* @__PURE__ */ $.structField("Buffer", __goscriptStatic2(), [3], 16, true, { anonymous: true, goSize: [40, 8] }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int16"), [4], 56, true)]
	)
}

export class G {
	public declare X: any

	public declare Mu: sync.Mutex

	public declare Y: any

	public declare T: time.Time

	public declare Z: any

	constructor(__goscriptValue?: boolean, X$?: any, Mu$?: sync.Mutex, Y$?: any, T$?: time.Time, Z$?: any) {
		this.X = X$ ?? (null! as any)
		this.Mu = Mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.Y = Y$ ?? (null! as any)
		this.T = T$ ?? $.markAsStructValue(new time.Time())
		this.Z = Z$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.X), $.markAsStructValue($.cloneStructValue(this.Mu)), $.copyElement(this.Y), $.markAsStructValue($.cloneStructValue(this.T)), $.copyElement(this.Z)))
	}

	public __goscriptAssign(source: G): this {
		this.X = $.assignFieldValue(this.X, source.X)
		$.assignStruct(this.Mu, source.Mu)
		this.Y = $.assignFieldValue(this.Y, source.Y)
		$.assignStruct(this.T, source.T)
		this.Z = $.assignFieldValue(this.Z, source.Z)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [/* @__PURE__ */ $.structField("X", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("Mu", __goscriptStatic0(), [1], 0, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("Y", { kind: $.TypeKind.Interface, methods: [] }, [2], 0, true), /* @__PURE__ */ $.structField("T", __goscriptStatic1(), [3], 0, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("Z", { kind: $.TypeKind.Interface, methods: [] }, [4], 0, true)]
	)
}

export class Q {
	public declare B: number

	public declare M: M2

	public declare C: number

	public declare T: time.Time[][]

	public declare D: number

	constructor(__goscriptValue?: boolean, B$?: number, M$?: M2, C$?: number, T$?: time.Time[][], D$?: number) {
		this.B = B$ ?? 0
		this.M = M$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.markAsStructValue(new sync.Mutex())), /* @__PURE__ */ $.arrayType("sync.Mutex", 2))
		this.C = C$ ?? 0
		this.T = T$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.markAsStructValue(new time.Time())), /* @__PURE__ */ $.arrayType("time.Time", 2))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType("time.Time", 2), 2))
		this.D = D$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Q {
		return new Q(true, this.B, $.cloneArrayValue(this.M, "main.M2"), this.C, $.cloneArrayValue(this.T, __goscriptStatic9()), this.D)
	}

	public __goscriptAssign(source: Q): this {
		this.B = source.B
		this.M = $.assignFieldValue(this.M, source.M, "main.M2")
		this.C = source.C
		this.T = $.assignFieldValue(this.T, source.T, __goscriptStatic9())
		this.D = source.D
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Q",
		() => new Q(),
		[],
		Q,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("M", "main.M2", [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 20, true), /* @__PURE__ */ $.structField("T", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType("time.Time", 2), 2), [3], 24, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [4], 120, true)]
	)
}

export class Plain {
	public declare B: number

	public declare S: {"C": number, "T": time.Time}

	public declare D: number

	public declare P: sync.Mutex | $.VarRef<sync.Mutex> | null

	public declare E: number

	constructor(__goscriptValue?: boolean, B$?: number, S$?: {"C": number, "T": time.Time}, D$?: number, P$?: sync.Mutex | $.VarRef<sync.Mutex> | null, E$?: number) {
		this.B = B$ ?? 0
		this.S = S$ ?? $.anonymousStructValue({"C": 0, "T": $.markAsStructValue(new time.Time())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("T", "time.Time", [1], 8, true, { goSize: [24, 8] })] })
		this.D = D$ ?? 0
		this.P = P$ ?? (null! as sync.Mutex | $.VarRef<sync.Mutex> | null)
		this.E = E$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Plain {
		return new Plain(true, this.B, $.markAsStructValue($.cloneStructValue(this.S)), this.D, this.P, this.E)
	}

	public __goscriptAssign(source: Plain): this {
		this.B = source.B
		$.assignStruct(this.S, source.S)
		this.D = source.D
		this.P = source.P
		this.E = source.E
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Plain",
		() => new Plain(),
		[],
		Plain,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("S", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("T", "time.Time", [1], 8, true, { goSize: [24, 8] })] }, [1], 8, true), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [2], 40, true), /* @__PURE__ */ $.structField("P", __goscriptStatic10(), [3], 48, true), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.basicType("uint8"), [4], 56, true)]
	)
}

export function u(p: any): number {
	return $.unsafeAddress(p)
}

export function fields(name: string, p: any): void {
	let v = reflect.ValueOf(p).Elem()
	let base = reflect.ValueOf(p).Pointer()
	for (let i = 0; i < v.NumField(); i++) {
		let f = $.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(v.Type()).Field(i) as reflect.StructField)))
		let d = $.uint($.wideUintSub(v.Field(i).UnsafeAddr(), base), 64)
		fmt.Println(name, f.Name, $.basicInterfaceValue(f.Offset, "uintptr"), $.basicInterfaceValue(d, "uintptr"), f.Offset == d)
	}
}

export async function main(): globalThis.Promise<void> {
	let p = $.functionValue((a: $.Slice<any>) => {
		fmt.Println(...(a ?? []))
	}, __goscriptStatic11())
	{
		let s: $.VarRef<A> = $.varRef(new A(true))
		let b = u($.unsafePointer(s, __goscriptStatic12()))
		p($.arrayToSlice<any>(["A", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "Mu"), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue(4, "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "C"), __goscriptStatic14())), b), "uintptr"), $.basicInterfaceValue(12, "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "T"), __goscriptStatic15())), b), "uintptr"), $.basicInterfaceValue(16, "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "D"), __goscriptStatic16())), b), "uintptr"), $.basicInterfaceValue(40, "uintptr")]))
	}
	{
		let s: $.VarRef<A> = $.varRef(new A(true))
		let m = u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "Mu"), __goscriptStatic13()))
		let c = u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "T"), __goscriptStatic15()))
		p($.arrayToSlice<any>(["A2", $.basicInterfaceValue($.wideUintSub(c, m), "uintptr"), $.basicInterfaceValue($.wideUintSub(m, u($.unsafePointer(s, __goscriptStatic12()))), "uintptr")]))
	}
	{
		let s: $.VarRef<A> = $.varRef(new A(true))
		let __goscriptAssign0_0: number = 7
		let __goscriptAssign0_1: number = 8
		s.value.D = __goscriptAssign0_0
		s.value.C = __goscriptAssign0_1
		p($.arrayToSlice<any>(["A3", $.basicInterfaceValue($.unsafePointerRef<number>(unsafe.Add!((s as any), 40, __goscriptStatic12()), "uint16").value, "uint16"), $.basicInterfaceValue($.unsafePointerRef<number>(unsafe.Add!((s as any), 12, __goscriptStatic12()), "uint8").value, "uint8")]))
		let m = $.unsafeByteView<sync.Mutex | $.VarRef<sync.Mutex> | null>(unsafe.Add!((s as any), 4, __goscriptStatic12()), __goscriptStatic13())
		p($.arrayToSlice<any>(["A4", $.pointerEqual(m, $.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "Mu")), $.pointerEqual($.unsafeByteView<time.Time | $.VarRef<time.Time> | null>(unsafe.Add!((s as any), 16, __goscriptStatic12()), __goscriptStatic15()), $.fieldRef($.unsafePointer(s.value, __goscriptStatic12()), "T"))]))
		await (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Mutex).Lock() : sync.Mutex.prototype.Lock.call($.pointerValue<sync.Mutex>(m)))
		p($.arrayToSlice<any>(["A5", s.value.Mu.TryLock()]))
	}
	fields("Q", $.interfaceValue(new Q(), "*main.Q", /* @__PURE__ */ $.pointerType("main.Q")))
	fields("A", $.interfaceValue(new A(), "*main.A", /* @__PURE__ */ $.pointerType("main.A")))
	fields("F", $.interfaceValue(new F(), "*main.F", /* @__PURE__ */ $.pointerType("main.F")))
	fields("Tw", $.interfaceValue(new Tw(), "*main.Tw", /* @__PURE__ */ $.pointerType("main.Tw")))
	fields("N", $.interfaceValue(new N(), "*main.N", /* @__PURE__ */ $.pointerType("main.N")))
	fields("Ar", $.interfaceValue(new Ar(), "*main.Ar", /* @__PURE__ */ $.pointerType("main.Ar")))
	fields("Em", $.interfaceValue(new Em(), "*main.Em", /* @__PURE__ */ $.pointerType("main.Em")))
	fields("Plain", $.interfaceValue(new Plain(), "*main.Plain", /* @__PURE__ */ $.pointerType("main.Plain")))
	{
		let s: $.VarRef<N> = $.varRef(new N(true))
		let b = u($.unsafePointer(s, __goscriptStatic17()))
		p($.arrayToSlice<any>(["N", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer(s.value, __goscriptStatic17()), "A"), __goscriptStatic12()), "Mu"), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer(s.value, __goscriptStatic17()), "A"), __goscriptStatic12()), "D"), __goscriptStatic16())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer(s.value, __goscriptStatic17()), "F"), __goscriptStatic18()), "W"), __goscriptStatic19())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer(s.value, __goscriptStatic17()), "E"), __goscriptStatic18()), "Mu"), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer(s.value, __goscriptStatic17()), "E"), __goscriptStatic18()), "W"), __goscriptStatic19())), b), "uintptr")]))
		fields("N.A", $.interfaceValue($.fieldRef($.unsafePointer(s.value, __goscriptStatic17()), "A"), "*main.A", /* @__PURE__ */ $.pointerType("main.A")))
		fields("N.E", $.interfaceValue($.fieldRef($.unsafePointer(s.value, __goscriptStatic17()), "E"), "*main.F", /* @__PURE__ */ $.pointerType("main.F")))
	}
	{
		let s: $.VarRef<Ar> = $.varRef(new Ar(true))
		let b = u($.unsafePointer(s, __goscriptStatic20()))
		p($.arrayToSlice<any>(["Ar", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef($.fieldPart($.unsafePointer(s.value, __goscriptStatic20()), "M"), 1), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef($.fieldPart($.unsafePointer(s.value, __goscriptStatic20()), "M"), 2), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef($.fieldPart($.unsafePointer(s.value, __goscriptStatic20()), "T"), 1), __goscriptStatic15())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef($.fieldPart($.unsafePointer(s.value, __goscriptStatic20()), "A"), 1), __goscriptStatic12())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.elementPart($.fieldPart($.unsafePointer(s.value, __goscriptStatic20()), "A"), 1), __goscriptStatic12()), "D"), __goscriptStatic16())), b), "uintptr")]))
	}
	{
		let s = $.makeSlice<A>(3, undefined, undefined, () => new A(true))
		let b = u($.unsafePointer($.indexRef(s!, 0), __goscriptStatic12()))
		p($.arrayToSlice<any>(["SA", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef(s!, 1), __goscriptStatic12())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.elementPart(s!, 2), __goscriptStatic12()), "Mu"), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer($.elementPart(s!, 2), __goscriptStatic12()), "T"), __goscriptStatic15())), b), "uintptr"), $.basicInterfaceValue(48, "uintptr")]))
		let m = $.makeSlice<sync.Mutex>(3, undefined, undefined, () => $.markAsStructValue(new sync.Mutex()))
		p($.arrayToSlice<any>(["SM", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef(m!, 2), __goscriptStatic13())), u($.unsafePointer($.indexRef(m!, 0), __goscriptStatic13()))), "uintptr")]))
	}
	{
		let s: $.VarRef<G> = $.varRef(new G(true, 0, undefined, 0, undefined, 0))
		let b = u($.unsafePointer(s, __goscriptStatic21()))
		p($.arrayToSlice<any>(["G", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic21()), "Mu"), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic21()), "Y"), __goscriptStatic14())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic21()), "T"), __goscriptStatic15())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic21()), "Z"), __goscriptStatic14())), b), "uintptr")]))
		fields("G", $.interfaceValue(s, "*main.G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[uint8]", () => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Mu", "sync.Mutex", [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("uint8"), [2], 12, true), /* @__PURE__ */ $.structField("T", "time.Time", [3], 16, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("uint8"), [4], 40, true)]))))
		fields("G64", $.interfaceValue(new G(false, 0n, undefined, 0n, undefined, 0n), "*main.G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[int64]", () => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int64"), [0], 0, true), /* @__PURE__ */ $.structField("Mu", "sync.Mutex", [1], 8, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int64"), [2], 16, true), /* @__PURE__ */ $.structField("T", "time.Time", [3], 24, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int64"), [4], 48, true)]))))
	}
	{
		let s: $.VarRef<{"B": number, "Mu": sync.Mutex, "C": number, "T": time.Time, "D": number}> = $.varRef($.anonymousStructValue({"B": 0, "Mu": $.markAsStructValue(new sync.Mutex()), "C": 0, "T": $.markAsStructValue(new time.Time()), "D": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Mu", "sync.Mutex", [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 12, true), /* @__PURE__ */ $.structField("T", "time.Time", [3], 16, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [4], 40, true)] }))
		let b = u($.unsafePointer(s, __goscriptStatic22()))
		p($.arrayToSlice<any>(["anon", $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic22()), "Mu"), __goscriptStatic13())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic22()), "C"), __goscriptStatic14())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic22()), "T"), __goscriptStatic15())), b), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.fieldRef($.unsafePointer(s.value, __goscriptStatic22()), "D"), __goscriptStatic14())), b), "uintptr")]))
		fields("anon", $.interfaceValue(s, "*struct{B byte; Mu sync.Mutex; C byte; T time.Time; D byte}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Mu", "sync.Mutex", [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 12, true), /* @__PURE__ */ $.structField("T", "time.Time", [3], 16, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [4], 40, true)] })))
	}
	p($.arrayToSlice<any>(["sizes", $.basicInterfaceValue(48, "uintptr"), $.basicInterfaceValue(256, "uintptr"), $.basicInterfaceValue((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf($.structInterfaceValue(new A(true), "main.A", "main.A"))).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "uintptr"), $.basicInterfaceValue((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf($.structInterfaceValue($.markAsStructValue(new sync.Mutex()), "sync.Mutex", __goscriptStatic0()))).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "uintptr")]))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("sync.Mutex", "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("bytes.Buffer", "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType("sync.Mutex", 3))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.arrayType("time.Time", 2))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.arrayType("main.A", 2))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.overrideTypeMethods("sync.WaitGroup", "sync.WaitGroup", () => [$.methodSignature("Add", [["delta", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Done", [], [], true), $.methodSignature("Go", [["f", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)]], [], true), $.methodSignature("Wait", [], [], true)]))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.overrideTypeMethods("sync.Once", "sync.Once", () => [$.methodSignature("Do", [["f", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)]], [], true)]))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.overrideTypeMethods("sync.RWMutex", "sync.RWMutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("RLock", [], [], true), $.methodSignature("RLocker", [], ["sync.Locker"], true), $.methodSignature("RUnlock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("TryRLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType("time.Time", 2), 2))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("sync.Mutex"), "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [], isVariadic: true } as $.FunctionTypeInfo))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 48, align: 8, kind: "struct", create: () => new A(), fields: [{ key: "B", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "Mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "C", offset: 12, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "T", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "D", offset: 40, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ size: 8, align: 4, kind: "reference", reference: "sync.Mutex" })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({ size: 24, align: 8, kind: "reference", reference: "time.Time" })
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({ size: 96, align: 8, kind: "struct", create: () => new N(), fields: [{ key: "B", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "A", offset: 8, layout: { size: 48, align: 8, kind: "struct", create: () => new A(), fields: [{ key: "B", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "Mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "C", offset: 12, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "T", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "D", offset: 40, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } }, { key: "C", offset: 56, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "F", offset: 60, layout: { size: 16, align: 4, kind: "struct", create: () => new F(), fields: [{ key: "Mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "B", offset: 8, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "W", offset: 12, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }] } }, { key: "D", offset: 76, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "E", offset: 80, layout: { size: 16, align: 4, kind: "struct", create: () => new F(), fields: [{ key: "Mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "B", offset: 8, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "W", offset: 12, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }] } }] })
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({ size: 16, align: 4, kind: "struct", create: () => new F(), fields: [{ key: "Mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "B", offset: 8, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "W", offset: 12, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }] })
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({ size: 256, align: 8, kind: "struct", create: () => new Ar(), fields: [{ key: "B", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "M", offset: 4, layout: { size: 24, align: 4, kind: "array", length: 3, element: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } } }, { key: "C", offset: 28, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "T", offset: 32, layout: { size: 48, align: 8, kind: "array", length: 2, element: { size: 24, align: 8, kind: "reference", reference: "time.Time" } } }, { key: "D", offset: 80, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "A", offset: 88, layout: { size: 96, align: 8, kind: "array", length: 2, element: { size: 48, align: 8, kind: "struct", create: () => new A(), fields: [{ key: "B", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "Mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "C", offset: 12, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "T", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "D", offset: 40, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } } }, { key: "E", offset: 184, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "W", offset: 192, layout: { size: 16, align: 8, kind: "reference", reference: "sync.WaitGroup" } }, { key: "O", offset: 208, layout: { size: 12, align: 4, kind: "reference", reference: "sync.Once" } }, { key: "G", offset: 220, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "R", offset: 224, layout: { size: 24, align: 4, kind: "reference", reference: "sync.RWMutex" } }, { key: "H", offset: 248, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }] })
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({ size: 48, align: 8, kind: "struct", create: () => new G(), fields: [{ key: "X", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "Mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "Y", offset: 12, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "T", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "Z", offset: 40, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }] })
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({ size: 48, align: 8, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("Mu", "sync.Mutex", [1], 4, true, { goSize: [8, 4] }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("uint8"), [2], 12, true), /* @__PURE__ */ $.structField("T", "time.Time", [3], 16, true, { goSize: [24, 8] }), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("uint8"), [4], 40, true)] }), fields: [{ key: "B", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "Mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "C", offset: 12, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "T", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "D", offset: 40, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }] })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
