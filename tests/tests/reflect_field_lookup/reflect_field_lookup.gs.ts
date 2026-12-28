// Generated file based on reflect_field_lookup.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as strings from "@goscript/strings/index.js"

export type MyInt = number

$.registerNamedValueType(
	"main.MyInt",
	{Inc: (receiver: any) => (MyInt_Inc as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Inc", [], [/* @__PURE__ */ $.basicType("int", "main.MyInt")])]
);

$.registerNamedValueType(
	"*main.MyInt",
	{Inc: (receiver: any) => (MyInt_Inc as any)($.pointerValue(receiver))},
	[$.methodSignature("Inc", [], [/* @__PURE__ */ $.basicType("int", "main.MyInt")])]
);

export type Iface = {
	Get(): number
	hid(): void
}

$.registerInterfaceType(
	"main.Iface",
	null,
	() => [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("hid")]
);

export class Base {
	public declare ID: number

	public declare name: string

	public declare Dup: number

	constructor(__goscriptValue?: boolean, ID$?: number, name$?: string, Dup$?: number) {
		this.ID = ID$ ?? 0
		this.name = name$ ?? ""
		this.Dup = Dup$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Base {
		return new Base(true, this.ID, this.name, this.Dup)
	}

	public __goscriptAssign(source: Base): this {
		this.ID = source.ID
		this.name = source.name
		this.Dup = source.Dup
		return this
	}

	public Get(): number {
		const b = this;
		return b.ID
	}

	public Over(): string {
		const b = this;
		return "base"
	}

	public Set(n: number): void {
		const b: Base | $.VarRef<Base> | null = this;
		$.pointerValue<Base>(b).ID = n
	}

	public Two(x: number): [number, $.GoError] {
		const b = this;
		return [x + b.ID, null]
	}

	public Var(a: $.Slice<number>): number {
		const b = this;
		return $.sliceLen(a)
	}

	public hidden(): void {
		const b = this;
	}

	static __typeInfo = $.registerStructType(
		"main.Base",
		() => new Base(),
		() => [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"]), $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("hidden")],
		Base,
		() => [/* @__PURE__ */ $.structField("ID", /* @__PURE__ */ $.basicType("int"), [0], 0, true, { tag: "json:\"id\" db:\"x\"" }), /* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" }), /* @__PURE__ */ $.structField("Dup", /* @__PURE__ */ $.basicType("int"), [2], 24, true)]
	)
}

export class Other {
	public declare Dup: number

	public declare Only: string

	public declare inner: number

	constructor(__goscriptValue?: boolean, Dup$?: number, Only$?: string, inner$?: number) {
		this.Dup = Dup$ ?? 0
		this.Only = Only$ ?? ""
		this.inner = inner$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Other {
		return new Other(true, this.Dup, this.Only, this.inner)
	}

	public __goscriptAssign(source: Other): this {
		this.Dup = source.Dup
		this.Only = source.Only
		this.inner = source.inner
		return this
	}

	public Oth(): string {
		return "oth"
	}

	public POth(): void {
	}

	static __typeInfo = $.registerStructType(
		"main.Other",
		() => new Other(),
		() => [$.methodSignature("Oth", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("POth", [], [], true)],
		Other,
		() => [/* @__PURE__ */ $.structField("Dup", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Only", /* @__PURE__ */ $.basicType("string"), [1], 8, true), /* @__PURE__ */ $.structField("inner", /* @__PURE__ */ $.basicType("int"), [2], 24, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" })]
	)
}

export class lower {
	public declare Exp: number

	public declare unexp: number

	constructor(__goscriptValue?: boolean, Exp$?: number, unexp$?: number) {
		this.Exp = Exp$ ?? 0
		this.unexp = unexp$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): lower {
		return new lower(true, this.Exp, this.unexp)
	}

	public __goscriptAssign(source: lower): this {
		this.Exp = source.Exp
		this.unexp = source.unexp
		return this
	}

	public LowM(): string {
		return "lowm"
	}

	public PLowM(): string {
		return "plowm"
	}

	static __typeInfo = $.registerStructType(
		"main.lower",
		() => new lower(),
		() => [$.methodSignature("LowM", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PLowM", [], [/* @__PURE__ */ $.basicType("string")], true)],
		lower,
		() => [/* @__PURE__ */ $.structField("Exp", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("unexp", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" })]
	)
}

export class Mid {
	public declare Base: Base | $.VarRef<Base> | null

	public declare Other: Other

	public declare Extra: number

	constructor(__goscriptValue?: boolean, Base$?: Base | $.VarRef<Base> | null, Other$?: Other, Extra$?: number) {
		this.Base = Base$ ?? (null! as Base | $.VarRef<Base> | null)
		this.Other = Other$ ?? new Other(true)
		this.Extra = Extra$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mid {
		return new Mid(true, this.Base, this.Other.clone(), this.Extra)
	}

	public __goscriptAssign(source: Mid): this {
		this.Base = source.Base
		this.Other.__goscriptAssign(source.Other)
		this.Extra = source.Extra
		return this
	}

	public Over(): string {
		return "mid"
	}

	public Get(): any {
		return $.pointerValue<Base>(this.Base).Get()
	}

	public Set(n: any): any {
		return $.pointerValue<Base>(this.Base).Set(n)
	}

	public Two(x: any): any {
		return $.pointerValue<Base>(this.Base).Two(x)
	}

	public Var(a: any): any {
		return $.pointerValue<Base>(this.Base).Var(a)
	}

	public hidden(): any {
		return $.pointerValue<Base>(this.Base).hidden()
	}

	public Oth(): any {
		return $.pointerValue<Other>(this.Other).Oth()
	}

	public POth(): any {
		return Other.prototype.POth.call($.fieldRef(this, "Other"))
	}

	static __typeInfo = $.registerStructType(
		"main.Mid",
		() => new Mid(),
		() => [$.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"]), $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("hidden"), $.methodSignature("Oth", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("POth", [], [], true)],
		Mid,
		() => [/* @__PURE__ */ $.structField("Base", /* @__PURE__ */ $.pointerType("main.Base"), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Other", "main.Other", [1], 8, true, { anonymous: true }), /* @__PURE__ */ $.structField("Extra", /* @__PURE__ */ $.basicType("int"), [2], 40, true)]
	)
}

export class Top {
	public declare Mid: Mid

	public declare lower: lower

	public declare Stringer: fmt.Stringer | null

	public declare Extra: string

	public declare Fn: ((_p0: number) => number | globalThis.Promise<number>) | null

	public declare hidden: number

	public declare Named: Base

	public declare PB: Base | $.VarRef<Base> | null

	constructor(__goscriptValue?: boolean, Mid$?: Mid, lower$?: lower, Stringer$?: fmt.Stringer | null, Extra$?: string, Fn$?: ((_p0: number) => number | globalThis.Promise<number>) | null, hidden$?: number, Named$?: Base, PB$?: Base | $.VarRef<Base> | null) {
		this.Mid = Mid$ ?? new Mid(true)
		this.lower = lower$ ?? new lower(true)
		this.Stringer = Stringer$ ?? (null! as fmt.Stringer | null)
		this.Extra = Extra$ ?? ""
		this.Fn = Fn$ ?? (null! as ((_p0: number) => number | globalThis.Promise<number>) | null)
		this.hidden = hidden$ ?? 0
		this.Named = Named$ ?? new Base(true)
		this.PB = PB$ ?? (null! as Base | $.VarRef<Base> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Top {
		return new Top(true, this.Mid.clone(), this.lower.clone(), this.Stringer, this.Extra, this.Fn, this.hidden, this.Named.clone(), this.PB)
	}

	public __goscriptAssign(source: Top): this {
		this.Mid.__goscriptAssign(source.Mid)
		this.lower.__goscriptAssign(source.lower)
		this.Stringer = $.assignFieldValue(this.Stringer, source.Stringer)
		this.Extra = source.Extra
		this.Fn = source.Fn
		this.hidden = source.hidden
		this.Named.__goscriptAssign(source.Named)
		this.PB = source.PB
		return this
	}

	public Get(): any {
		return $.pointerValue<any>($.pointerValue<Mid>(this.Mid).Base).Get()
	}

	public Oth(): any {
		return $.pointerValue<Mid>(this.Mid).Other.Oth()
	}

	public Over(): any {
		return $.pointerValue<Mid>(this.Mid).Over()
	}

	public POth(): any {
		return Other.prototype.POth.call($.fieldRef(this.Mid, "Other"))
	}

	public Set(n: any): any {
		return $.pointerValue<any>($.pointerValue<Mid>(this.Mid).Base).Set(n)
	}

	public Two(x: any): any {
		return $.pointerValue<any>($.pointerValue<Mid>(this.Mid).Base).Two(x)
	}

	public Var(a: any): any {
		return $.pointerValue<any>($.pointerValue<Mid>(this.Mid).Base).Var(a)
	}

	public LowM(): any {
		return $.pointerValue<lower>(this.lower).LowM()
	}

	public PLowM(): any {
		return lower.prototype.PLowM.call($.fieldRef(this, "lower"))
	}

	public String(): any {
		return $.pointerValue<Exclude<fmt.Stringer | null, null>>(this.Stringer).String()
	}

	static __typeInfo = $.registerStructType(
		"main.Top",
		() => new Top(),
		() => [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Oth", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("POth", [], [], true), $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"]), $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("LowM", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PLowM", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])],
		Top,
		() => [/* @__PURE__ */ $.structField("Mid", "main.Mid", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("lower", "main.lower", [1], 48, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup", anonymous: true }), /* @__PURE__ */ $.structField("Stringer", "fmt.Stringer", [2], 64, true, { anonymous: true }), /* @__PURE__ */ $.structField("Extra", /* @__PURE__ */ $.basicType("string"), [3], 80, true), /* @__PURE__ */ $.structField("Fn", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo), [4], 96, true), /* @__PURE__ */ $.structField("hidden", /* @__PURE__ */ $.basicType("int"), [5], 104, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" }), /* @__PURE__ */ $.structField("Named", "main.Base", [6], 112, true), /* @__PURE__ */ $.structField("PB", /* @__PURE__ */ $.pointerType("main.Base"), [7], 144, true)]
	)
}

export class L2 {
	public declare C: number

	public declare A: number

	public declare L3: L3 | $.VarRef<L3> | null

	constructor(__goscriptValue?: boolean, C$?: number, A$?: number, L3$?: L3 | $.VarRef<L3> | null) {
		this.C = C$ ?? 0
		this.A = A$ ?? 0
		this.L3 = L3$ ?? (null! as L3 | $.VarRef<L3> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): L2 {
		return new L2(true, this.C, this.A, this.L3)
	}

	public __goscriptAssign(source: L2): this {
		this.C = source.C
		this.A = source.A
		this.L3 = source.L3
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.L2",
		() => new L2(),
		[],
		L2,
		() => [/* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [1], 8, true), /* @__PURE__ */ $.structField("L3", /* @__PURE__ */ $.pointerType("main.L3"), [2], 16, true, { anonymous: true })]
	)
}

export class L1 {
	public declare L2: L2

	public declare B: number

	constructor(__goscriptValue?: boolean, L2$?: L2, B$?: number) {
		this.L2 = L2$ ?? new L2(true)
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): L1 {
		return new L1(true, this.L2.clone(), this.B)
	}

	public __goscriptAssign(source: L1): this {
		this.L2.__goscriptAssign(source.L2)
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.L1",
		() => new L1(),
		[],
		L1,
		() => [/* @__PURE__ */ $.structField("L2", "main.L2", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("int"), [1], 24, true)]
	)
}

export class Deep {
	public declare L1: L1

	public declare A: number

	constructor(__goscriptValue?: boolean, L1$?: L1, A$?: number) {
		this.L1 = L1$ ?? new L1(true)
		this.A = A$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Deep {
		return new Deep(true, this.L1.clone(), this.A)
	}

	public __goscriptAssign(source: Deep): this {
		this.L1.__goscriptAssign(source.L1)
		this.A = source.A
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Deep",
		() => new Deep(),
		[],
		Deep,
		() => [/* @__PURE__ */ $.structField("L1", "main.L1", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [1], 32, true)]
	)
}

export class L3 {
	public declare D: number

	constructor(__goscriptValue?: boolean, D$?: number) {
		this.D = D$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): L3 {
		return new L3(true, this.D)
	}

	public __goscriptAssign(source: L3): this {
		this.D = source.D
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.L3",
		() => new L3(),
		[],
		L3,
		() => [/* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class Amb1 {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Amb1 {
		return new Amb1(true, this.X, this.Y)
	}

	public __goscriptAssign(source: Amb1): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Amb1",
		() => new Amb1(),
		[],
		Amb1,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int"), [1], 8, true)]
	)
}

export class Amb2 {
	public declare X: number

	public declare Z: number

	constructor(__goscriptValue?: boolean, X$?: number, Z$?: number) {
		this.X = X$ ?? 0
		this.Z = Z$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Amb2 {
		return new Amb2(true, this.X, this.Z)
	}

	public __goscriptAssign(source: Amb2): this {
		this.X = source.X
		this.Z = source.Z
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Amb2",
		() => new Amb2(),
		[],
		Amb2,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [1], 8, true)]
	)
}

export class Amb {
	public declare Amb1: Amb1

	public declare Amb2: Amb2

	constructor(__goscriptValue?: boolean, Amb1$?: Amb1, Amb2$?: Amb2) {
		this.Amb1 = Amb1$ ?? new Amb1(true)
		this.Amb2 = Amb2$ ?? new Amb2(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Amb {
		return new Amb(true, this.Amb1.clone(), this.Amb2.clone())
	}

	public __goscriptAssign(source: Amb): this {
		this.Amb1.__goscriptAssign(source.Amb1)
		this.Amb2.__goscriptAssign(source.Amb2)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Amb",
		() => new Amb(),
		[],
		Amb,
		() => [/* @__PURE__ */ $.structField("Amb1", "main.Amb1", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Amb2", "main.Amb2", [1], 16, true, { anonymous: true })]
	)
}

export class AmbWin {
	public declare Amb: Amb

	public declare X: number

	constructor(__goscriptValue?: boolean, Amb$?: Amb, X$?: number) {
		this.Amb = Amb$ ?? new Amb(true)
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): AmbWin {
		return new AmbWin(true, this.Amb.clone(), this.X)
	}

	public __goscriptAssign(source: AmbWin): this {
		this.Amb.__goscriptAssign(source.Amb)
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.AmbWin",
		() => new AmbWin(),
		[],
		AmbWin,
		() => [/* @__PURE__ */ $.structField("Amb", "main.Amb", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [1], 32, true)]
	)
}

export class Loop {
	public declare Loop: Loop | $.VarRef<Loop> | null

	public declare V: number

	constructor(__goscriptValue?: boolean, Loop$?: Loop | $.VarRef<Loop> | null, V$?: number) {
		this.Loop = Loop$ ?? (null! as Loop | $.VarRef<Loop> | null)
		this.V = V$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Loop {
		return new Loop(true, this.Loop, this.V)
	}

	public __goscriptAssign(source: Loop): this {
		this.Loop = source.Loop
		this.V = source.V
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Loop",
		() => new Loop(),
		[],
		Loop,
		() => [/* @__PURE__ */ $.structField("Loop", /* @__PURE__ */ $.pointerType("main.Loop"), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [1], 8, true)]
	)
}

export class EmbInt {
	public declare MyInt: MyInt

	public declare int: number

	constructor(__goscriptValue?: boolean, MyInt$?: MyInt, int$?: number) {
		this.MyInt = MyInt$ ?? 0
		this.int = int$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): EmbInt {
		return new EmbInt(true, this.MyInt, this.int)
	}

	public __goscriptAssign(source: EmbInt): this {
		this.MyInt = source.MyInt
		this.int = source.int
		return this
	}

	public Inc(): any {
		return MyInt_Inc(this.MyInt)
	}

	static __typeInfo = $.registerStructType(
		"main.EmbInt",
		() => new EmbInt(),
		() => [$.methodSignature("Inc", [], [/* @__PURE__ */ $.basicType("int", "main.MyInt")])],
		EmbInt,
		() => [/* @__PURE__ */ $.structField("MyInt", /* @__PURE__ */ $.basicType("int", "main.MyInt"), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("int", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup", anonymous: true })]
	)
}

export class G {
	public declare Val: any

	public declare Base: Base

	constructor(__goscriptValue?: boolean, Val$?: any, Base$?: Base) {
		this.Val = Val$ ?? (null! as any)
		this.Base = Base$ ?? new Base(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.Val), this.Base.clone()))
	}

	public __goscriptAssign(source: G): this {
		this.Val = $.assignFieldValue(this.Val, source.Val)
		this.Base.__goscriptAssign(source.Base)
		return this
	}

	public GV(__typeArgs: $.GenericTypeArgs | undefined): any {
		const g = this;
		return $.copyElement(g.Val)
	}

	public SetV(__typeArgs: $.GenericTypeArgs | undefined, t: any): void {
		const g: G | $.VarRef<G> | null = this;
		$.pointerValue<G>(g).Val = $.copyElement(t)
	}

	public Get(): any {
		return $.pointerValue<Base>(this.Base).Get()
	}

	public Over(): any {
		return $.pointerValue<Base>(this.Base).Over()
	}

	public Set(n: any): any {
		return $.pointerValue<Base>(this.Base).Set(n)
	}

	public Two(x: any): any {
		return $.pointerValue<Base>(this.Base).Two(x)
	}

	public Var(a: any): any {
		return $.pointerValue<Base>(this.Base).Var(a)
	}

	public hidden(): any {
		return $.pointerValue<Base>(this.Base).hidden()
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		() => [$.methodSignature("GV", [], [{ kind: $.TypeKind.Interface, methods: [] }]), $.methodSignature("SetV", [["t", { kind: $.TypeKind.Interface, methods: [] }]], [], true), $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"]), $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("hidden")],
		G,
		() => [/* @__PURE__ */ $.structField("Val", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 0, true, { anonymous: true })]
	)
}

export class EmbG {
	public declare G: G

	public declare N: number

	constructor(__goscriptValue?: boolean, G$?: G, N$?: number) {
		this.G = G$ ?? $.genericInstance(new G(true, ""), __goscriptStatic1)
		this.N = N$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): EmbG {
		return new EmbG(true, this.G.clone(), this.N)
	}

	public __goscriptAssign(source: EmbG): this {
		this.G.__goscriptAssign(source.G)
		this.N = source.N
		return this
	}

	public GV(): any {
		return $.pointerValue<G>(this.G).GV(__goscriptStatic0())
	}

	public Get(): any {
		return $.pointerValue<G>(this.G).Base.Get()
	}

	public Over(): any {
		return $.pointerValue<G>(this.G).Base.Over()
	}

	public Set(n: any): any {
		return $.pointerValue<G>(this.G).Base.Set(n)
	}

	public SetV(t: any): any {
		return $.pointerValue<G>(this.G).SetV(__goscriptStatic0(), t)
	}

	public Two(x: any): any {
		return $.pointerValue<G>(this.G).Base.Two(x)
	}

	public Var(a: any): any {
		return $.pointerValue<G>(this.G).Base.Var(a)
	}

	public hidden(): any {
		return $.pointerValue<G>(this.G).Base.hidden()
	}

	static __typeInfo = $.registerStructType(
		"main.EmbG",
		() => new EmbG(),
		() => [$.methodSignature("GV", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("SetV", [["t", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"]), $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("hidden")],
		EmbG,
		() => [/* @__PURE__ */ $.structField("G", /* @__PURE__ */ $.genericStructType("main.G", "main.G[string]", () => [/* @__PURE__ */ $.structField("Val", /* @__PURE__ */ $.basicType("string"), [0], 0, true), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 16, true, { anonymous: true })]), [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [1], 48, true)]
	)
}

export class pl {
	public declare lower: lower | $.VarRef<lower> | null

	constructor(__goscriptValue?: boolean, lower$?: lower | $.VarRef<lower> | null) {
		this.lower = lower$ ?? (null! as lower | $.VarRef<lower> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pl {
		return new pl(true, this.lower)
	}

	public __goscriptAssign(source: pl): this {
		this.lower = source.lower
		return this
	}

	public LowM(): any {
		return $.pointerValue<lower>(this.lower).LowM()
	}

	public PLowM(): any {
		return $.pointerValue<lower>(this.lower).PLowM()
	}

	static __typeInfo = $.registerStructType(
		"main.pl",
		() => new pl(),
		() => [$.methodSignature("LowM", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PLowM", [], [/* @__PURE__ */ $.basicType("string")])],
		pl,
		() => [/* @__PURE__ */ $.structField("lower", /* @__PURE__ */ $.pointerType("main.lower"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup", anonymous: true })]
	)
}

export class IfEmb {
	public declare Iface: Iface | null

	constructor(__goscriptValue?: boolean, Iface$?: Iface | null) {
		this.Iface = Iface$ ?? (null! as Iface | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): IfEmb {
		return new IfEmb(true, this.Iface)
	}

	public __goscriptAssign(source: IfEmb): this {
		this.Iface = $.assignFieldValue(this.Iface, source.Iface)
		return this
	}

	public Get(): any {
		return $.pointerValue<Exclude<Iface | null, null>>(this.Iface).Get()
	}

	public hid(): any {
		return $.pointerValue<Exclude<Iface | null, null>>(this.Iface).hid()
	}

	static __typeInfo = $.registerStructType(
		"main.IfEmb",
		() => new IfEmb(),
		() => [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("hid")],
		IfEmb,
		() => [/* @__PURE__ */ $.structField("Iface", "main.Iface", [0], 0, true, { anonymous: true })]
	)
}

export function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let e = $.recover()
				if (e != null) {
					fmt.Printf("%s PANIC %v\n", name, e)
				}
			}
		})() })
		let v = (f!() as any)
		fmt.Printf("%s %v\n", name, v)
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export function MyInt_Inc(m: MyInt): MyInt {
	return m + 1
}

export let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf

export function __goscript_set_V(__goscriptValue: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null): void {
	V = __goscriptValue
}

export function T(__typeArgs: $.GenericTypeArgs | undefined): reflect.Type | null {
	return reflect.TypeFor({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["A"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

export function top(): Top | $.VarRef<Top> | null {
	return new Top(false, new Mid(true, new Base(false, 1, "n", 2), new Other(true, 3, "o", 4), 5), new lower(true, 6, 7), undefined, "e", undefined, 8, new Base(true, 9, "m", 10))
}

export function sf(f: reflect.StructField): string {
	return (fmt.Sprintf("%s pkg=%v %v tag=%q off=%d idx=%v anon=%v exp=%v", f.Name, !$.stringEqual(f.PkgPath, ""), (f.Type as any), $.namedValueInterfaceValue<any>(f.Tag, "reflect.StructTag", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4()), $.basicInterfaceValue(f.Offset, "uintptr"), $.interfaceValue(f.Index, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), f.Anonymous, $.markAsStructValue($.cloneStructValue(f)).IsExported()) as string)
}

export function testFields(): void {
	let ts = $.arrayToSlice<reflect.Type | null>([T(__goscriptStatic5()), T(__goscriptStatic6()), T(__goscriptStatic7()), T(__goscriptStatic8()), T(__goscriptStatic9()), T(__goscriptStatic10()), T(__goscriptStatic11()), T(__goscriptStatic12()), T(__goscriptStatic15()), T(__goscriptStatic16()), T(__goscriptStatic17()), T(__goscriptStatic18()), T(__goscriptStatic19())])
	let names = $.arrayToSlice<string>(["ID", "name", "Dup", "Only", "inner", "Exp", "unexp", "Extra", "Mid", "Base", "Other", "lower", "Stringer", "A", "B", "C", "D", "L3", "X", "Y", "Z", "V", "Loop", "MyInt", "int", "Buffer", "Val", "G", "N", "Iface", "Mutex", "y", "", "nope", "_"])
	for (let __goscriptRangeTarget2 = ts, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let ty = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as reflect.Type | null)
		for (let __goscriptRangeCount0 = ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).NumField() as number), i = 0; i < __goscriptRangeCount0; i++) {
			fmt.Println("field", (ty as any), $.basicInterfaceValue(i, "int"), sf($.markAsStructValue($.cloneStructValue(((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).Field(i) as reflect.StructField)))))
		}
		for (let __goscriptRangeTarget0 = names, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let n = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
			let [f, ok] = ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).FieldByName(n) as [reflect.StructField, boolean])
			if (ok || ($.stringEqual(n, "nope"))) {
				fmt.Println("byname", (ty as any), n, ok, sf0(f, ok))
			}
		}
		for (let __goscriptRangeTarget1 = reflect.VisibleFields($.pointerValueOrNil(ty)!), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
			let f = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as reflect.StructField)))
			fmt.Println("vis", (ty as any), sf($.markAsStructValue($.cloneStructValue(f))))
		}
		_try("bynamefunc " + ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).String() as string), $.functionValue((): any => {
			let [f, ok] = ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).FieldByNameFunc($.functionValue((s: string): boolean => {
				return strings.EqualFold(s, "x")
			}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))) as [reflect.StructField, boolean])
			return (fmt.Sprint(ok, sf0(f, ok)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("bynamefunc2 " + ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).String() as string), $.functionValue((): any => {
			let [f, ok] = ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).FieldByNameFunc($.functionValue((s: string): boolean => {
				return strings.HasPrefix(s, "D")
			}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))) as [reflect.StructField, boolean])
			return (fmt.Sprint(ok, sf0(f, ok)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("bynamefunc3 " + ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).String() as string), $.functionValue((): any => {
			let [f, ok] = ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).FieldByNameFunc($.functionValue((s: string): boolean => {
				return ($.stringEqual(s, "A")) || ($.stringEqual(s, "B"))
			}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))) as [reflect.StructField, boolean])
			return (fmt.Sprint(ok, sf0(f, ok)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
	_try("field range", $.functionValue((): any => {
		return $.structInterfaceValue($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic5())).Field(5) as reflect.StructField))), "reflect.StructField", __goscriptStatic20())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field neg", $.functionValue((): any => {
		return $.structInterfaceValue($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic5())).Field(-1) as reflect.StructField))), "reflect.StructField", __goscriptStatic20())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field non", $.functionValue((): any => {
		return $.structInterfaceValue($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic21())).Field(0) as reflect.StructField))), "reflect.StructField", __goscriptStatic20())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("numfield non", $.functionValue((): any => {
		return $.basicInterfaceValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic21())).NumField() as number), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byname non", $.functionValue((): any => {
		let [, ok] = ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic21())).FieldByName("a") as [reflect.StructField, boolean])
		return ok
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byname ptr", $.functionValue((): any => {
		let [, ok] = ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic22())).FieldByName("ID") as [reflect.StructField, boolean])
		return ok
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("bynamefunc non", $.functionValue((): any => {
		let [, ok] = ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic21())).FieldByNameFunc($.functionValue((_p0: string): boolean => {
			return true
		}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))) as [reflect.StructField, boolean])
		return ok
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byindex", $.functionValue((): any => {
		return sf($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic7())).FieldByIndex($.arrayToSlice<number>([0, 0, 0])) as reflect.StructField))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byindex2", $.functionValue((): any => {
		return sf($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic7())).FieldByIndex($.arrayToSlice<number>([0, 1, 1])) as reflect.StructField))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byindex empty", $.functionValue((): any => {
		return (($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic7())).FieldByIndex(null) as reflect.StructField).Type as any)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byindex bad", $.functionValue((): any => {
		return $.structInterfaceValue($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic7())).FieldByIndex($.arrayToSlice<number>([0, 9])) as reflect.StructField))), "reflect.StructField", __goscriptStatic20())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("byindex nonstruct", $.functionValue((): any => {
		return $.structInterfaceValue($.markAsStructValue($.cloneStructValue(($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic21())).FieldByIndex($.arrayToSlice<number>([0])) as reflect.StructField))), "reflect.StructField", __goscriptStatic20())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("tag", $.functionValue((): any => {
		let [f, ] = ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic5())).FieldByName("ID") as [reflect.StructField, boolean])
		let [v, ok] = reflect.StructTag_Lookup(f.Tag, "db")
		let [, ok2] = reflect.StructTag_Lookup(f.Tag, "zz")
		return (fmt.Sprint(reflect.StructTag_Get(f.Tag, "json"), v, ok, ok2) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export function sf0(f: reflect.StructField, ok: boolean): string {
	if (!ok) {
		return (fmt.Sprint($.stringEqual(f.Name, ""), f.Type == null, f.Index == null) as string)
	}
	return sf(f)
}

export function acc(v: reflect.Value): string {
	if (!v.IsValid()) {
		return "invalid"
	}
	let s = (fmt.Sprintf("%s set=%v addr=%v iface=%v", (v.Type() as any), v.CanSet(), v.CanAddr(), v.CanInterface()) as string)
	if ((v.Kind() == 2) || (v.Kind() == 24)) {
		s += (fmt.Sprint(" ", $.structInterfaceValue(v, "reflect.Value", __goscriptStatic23())) as string)
	}
	return s
}

export function testValueFields(): void {
	let x = top()
	let x$: Top = x == null ? $.pointerTarget<Top>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<Top>(x)
	for (let __goscriptRangeTarget4 = $.arrayToSlice<reflect.Value>([(V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem(), (V!($.structInterfaceValue(((x$ as Top)).clone(), "main.Top", "main.Top")) as reflect.Value)]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget4), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as reflect.Value)
		for (let __goscriptRangeTarget3 = $.arrayToSlice<string>(["ID", "name", "Dup", "Only", "inner", "Exp", "unexp", "Extra", "Mid", "Base", "Other", "lower", "Stringer", "Fn", "hidden", "Named", "PB", "nope"]), __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow4.length; __rangeIndex++) {
			let n = (__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + __rangeIndex] as string)
			_try("vf " + n, $.functionValue((): any => {
				return acc(v.FieldByName(n))
			}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		}
		_try("vfb", $.functionValue((): any => {
			return acc(v.FieldByIndex($.arrayToSlice<number>([0, 0, 0])))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfb2", $.functionValue((): any => {
			return acc(v.FieldByIndex($.arrayToSlice<number>([1, 0])))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfb3", $.functionValue((): any => {
			return acc(v.FieldByIndex($.arrayToSlice<number>([1, 1])))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfb empty", $.functionValue((): any => {
			return acc(v.FieldByIndex(null))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfb nil ptr", $.functionValue((): any => {
			return acc(v.FieldByIndex($.arrayToSlice<number>([7, 0])))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfb range", $.functionValue((): any => {
			return acc(v.FieldByIndex($.arrayToSlice<number>([70])))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfberr", $.functionValue((): any => {
			let [f, err] = v.FieldByIndexErr($.arrayToSlice<number>([7, 0]))
			return (fmt.Sprint(acc(f), (err as any)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfberr ok", $.functionValue((): any => {
			let [f, err] = v.FieldByIndexErr($.arrayToSlice<number>([0, 0, 0]))
			return (fmt.Sprint(acc(f), (err as any)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfberr non", $.functionValue((): any => {
			let [f, err] = v.FieldByIndexErr($.arrayToSlice<number>([3, 0]))
			return (fmt.Sprint(acc(f), (err as any)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfbf", $.functionValue((): any => {
			return acc(v.FieldByNameFunc($.functionValue((s: string): boolean => {
				return $.stringEqual(s, "Only")
			}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		_try("vfbf none", $.functionValue((): any => {
			return acc(v.FieldByNameFunc($.functionValue((s: string): boolean => {
				return $.stringEqual(s, "Dupx")
			}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
	_try("nil emb", $.functionValue((): any => {
		return acc((V!($.structInterfaceValue(new Mid(true), "main.Mid", "main.Mid")) as reflect.Value).FieldByName("ID"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil emb err", $.functionValue((): any => {
		let [, err] = (V!($.structInterfaceValue(new Mid(true), "main.Mid", "main.Mid")) as reflect.Value).FieldByIndexErr($.arrayToSlice<number>([0, 0]))
		return (err as any)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil pl", $.functionValue((): any => {
		return acc((V!($.structInterfaceValue(new pl(true), "main.pl", "main.pl")) as reflect.Value).FieldByName("Exp"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("pl", $.functionValue((): any => {
		return acc((V!($.structInterfaceValue(new pl(true, new lower(false, 1, 2)), "main.pl", "main.pl")) as reflect.Value).FieldByName("Exp"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("pl set", $.functionValue((): any => {
		let p = new pl(true, new lower(false, 1, 2))
		void (V!($.structInterfaceValue((p).clone(), "main.pl", "main.pl")) as reflect.Value).FieldByName("Exp").SetInt(9n)
		return $.basicInterfaceValue($.pointerValue<lower>(p.lower).Exp, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set promoted", $.functionValue((): any => {
		void (V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("ID").SetInt(77n)
		void (V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("Exp").SetInt(78n)
		return (fmt.Sprint($.basicInterfaceValue($.pointerValue<Base>((x$ as Top).Mid.Base).ID, "int"), $.basicInterfaceValue((x$ as Top).lower.Exp, "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set lower", $.functionValue((): any => {
		void (V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("lower").Set((V!($.structInterfaceValue(new lower(true), "main.lower", "main.lower")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set unexp", $.functionValue((): any => {
		void (V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("unexp").SetInt(1n)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iface unexp", $.functionValue((): any => {
		return (V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("hidden").Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("fmt unexp", $.functionValue((): any => {
		return (fmt.Sprint($.structInterfaceValue((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("hidden"), "reflect.Value", __goscriptStatic23()), $.structInterfaceValue((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("lower"), "reflect.Value", __goscriptStatic23())) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unexp chain", $.functionValue((): any => {
		class _in {
			public declare E: {"F": $.Slice<number>}

			constructor(init?: Partial<{E?: {"F": $.Slice<number>}}>, __goscriptValue?: boolean) {
				this.E = init?.E ? $.markAsStructValue($.cloneStructValue(init.E)) : $.anonymousStructValue({"F": null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)] })
				;(this as any).__goStructValue = __goscriptValue === true
			}

			public clone(): _in {
				return new _in(this, true)
			}

			public __goscriptAssign(source: _in): this {
				$.assignStruct(this.E, source.E)
				return this
			}

			static __typeInfo = __goscriptType24 ??= $.registerStructType(
				"main.in",
				() => new _in(),
				[],
				_in,
				() => [/* @__PURE__ */ $.structField("E", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)] }, [0], 0, true)]
			)
		}
		class o {
			public declare p: _in

			constructor(init?: Partial<{p?: _in}>, __goscriptValue?: boolean) {
				this.p = init?.p ? $.markAsStructValue($.cloneStructValue(init.p)) : $.markAsStructValue(new _in())
				;(this as any).__goStructValue = __goscriptValue === true
			}

			public clone(): o {
				return new o(this, true)
			}

			public __goscriptAssign(source: o): this {
				$.assignStruct(this.p, source.p)
				return this
			}

			static __typeInfo = __goscriptType25 ??= $.registerStructType(
				"main.o",
				() => new o(),
				[],
				o,
				() => [/* @__PURE__ */ $.structField("p", "main.in", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" })]
			)
		}
		let v = (V!($.interfaceValue(new o({p: $.markAsStructValue(new _in({E: $.anonymousStructValue({F: $.arrayToSlice<number>([1])}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)] })}))}), "*main.o", /* @__PURE__ */ $.pointerType("main.o"))) as reflect.Value).Elem().Field(0).Field(0).Field(0)
		return acc(v) + acc(v.Index(0)) + acc(v.Addr())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("fbn non", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(1, "int")) as reflect.Value).FieldByName("x"), "reflect.Value", __goscriptStatic23())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("fbn ptr", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).FieldByName("ID"), "reflect.Value", __goscriptStatic23())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr iface", $.functionValue((): any => {
		return $.comparableEqual((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("Named").Addr().Interface(), $.interfaceValue($.fieldRef((x$ as Top), "Named"), "*main.Base", /* @__PURE__ */ $.pointerType("main.Base")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr iface2", $.functionValue((): any => {
		return $.comparableEqual((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("Extra").Addr().Interface(), $.interfaceValue($.fieldRef((x$ as Top), "Extra"), "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr ptr", $.functionValue((): any => {
		return $.pointerEqual($.mustTypeAssert<Base | $.VarRef<Base> | null>((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("Named").Addr().Interface(), /* @__PURE__ */ $.pointerType("main.Base")), $.fieldRef((x$ as Top), "Named"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr set", $.functionValue((): any => {
		Base.prototype.Set.call($.mustTypeAssert<Base | $.VarRef<Base> | null>((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().FieldByName("Named").Addr().Interface(), /* @__PURE__ */ $.pointerType("main.Base")), 55)
		return $.basicInterfaceValue((x$ as Top).Named.ID, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("elem addr", $.functionValue((): any => {
		let s = $.arrayToSlice<Base>([new Base(true, 1)])
		return $.pointerEqual($.mustTypeAssert<Base | $.VarRef<Base> | null>((V!($.interfaceValue(s, "[]main.Base", /* @__PURE__ */ $.sliceType("main.Base"))) as reflect.Value).Index(0).Addr().Interface(), /* @__PURE__ */ $.pointerType("main.Base")), $.indexRef(s!, 0))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("local method", $.functionValue((): any => {
		return $.pointerEqual($.mustTypeAssert<Base | $.VarRef<Base> | null>((V!($.interfaceValue(x, "*main.Top", /* @__PURE__ */ $.pointerType("main.Top"))) as reflect.Value).Elem().Field(0).Field(0).Interface(), /* @__PURE__ */ $.pointerType("main.Base")), (x$ as Top).Mid.Base)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("anon", $.functionValue((): any => {
		let a = $.varRef($.anonymousStructValue({Base: new Base(true, 4), Z: 5}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [1], 32, true)] }))
		return (fmt.Sprint(acc((V!($.interfaceValue($.markAsStructValue($.cloneStructValue(a.value)), "struct{main.Base; Z int}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [1], 32, true)] })) as reflect.Value).FieldByName("ID")), acc((V!($.interfaceValue(a, "*struct{main.Base; Z int}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [1], 32, true)] }))) as reflect.Value).Elem().FieldByName("Z")), $.basicInterfaceValue((V!($.interfaceValue($.markAsStructValue($.cloneStructValue(a.value)), "struct{main.Base; Z int}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [1], 32, true)] })) as reflect.Value).NumMethod(), "int"), $.basicInterfaceValue((V!($.interfaceValue(a, "*struct{main.Base; Z int}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Z", /* @__PURE__ */ $.basicType("int"), [1], 32, true)] }))) as reflect.Value).NumMethod(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	testFields()
	testValueFields()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ([{GV: (receiver: any) => $.pointerValue(receiver).GV(__goscriptStatic0()), Get: (receiver: any) => $.pointerValue(receiver).Get(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Set: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Set(...$.stripGenericTypeArgs(args)), SetV: (receiver: any, ...args: any[]) => (G.prototype.SetV as any).call($.pointerValueOrNil(receiver), __goscriptStatic0(), ...$.stripGenericTypeArgs(args)), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()}, [$.methodSignature("GV", [], [/* @__PURE__ */ $.basicType("string")], false, false), $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")], false, false), $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")], false, false), $.methodSignature("Set", [/* @__PURE__ */ $.basicType("int")], [], true, false), $.methodSignature("SetV", [/* @__PURE__ */ $.basicType("string")], [], true, false), $.methodSignature("Two", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.basicType("int"), "error"], false, false), $.methodSignature("Var", [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("hidden", [], [], false, false)]])
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({Get: (receiver: any, ...args: any[]) => (reflect.StructTag_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Lookup: (receiver: any, ...args: any[]) => (reflect.StructTag_Lookup as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.basicType("string", "reflect.StructTag"))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ([$.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Lookup", [["key", /* @__PURE__ */ $.basicType("string")]], [["value", /* @__PURE__ */ $.basicType("string")], ["ok", /* @__PURE__ */ $.basicType("bool")]])])
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Base", zero: () => new Base(true), methods: {Get: (receiver: any) => $.pointerValue(receiver).Get(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()} }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Mid", zero: () => new Mid(true), methods: {Get: (receiver: any) => $.pointerValue(receiver).Get(), Oth: (receiver: any) => $.pointerValue(receiver).Oth(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Set: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Set(...$.stripGenericTypeArgs(args)), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()} }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Top", zero: () => new Top(true), methods: {Get: (receiver: any) => $.pointerValue(receiver).Get(), LowM: (receiver: any) => $.pointerValue(receiver).LowM(), Oth: (receiver: any) => $.pointerValue(receiver).Oth(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Set: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Set(...$.stripGenericTypeArgs(args)), String: (receiver: any) => $.pointerValue(receiver).String(), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args))} }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Deep", zero: () => new Deep(true) }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Amb", zero: () => new Amb(true) }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.AmbWin", zero: () => new AmbWin(true) }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Loop", zero: () => new Loop(true) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.EmbInt", zero: () => new EmbInt(true), methods: {Inc: (receiver: any) => $.pointerValue(receiver).Inc()} }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ([{GV: (receiver: any) => $.pointerValue(receiver).GV(__goscriptStatic13()), Get: (receiver: any) => $.pointerValue(receiver).Get(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Set: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Set(...$.stripGenericTypeArgs(args)), SetV: (receiver: any, ...args: any[]) => (G.prototype.SetV as any).call($.pointerValueOrNil(receiver), __goscriptStatic13(), ...$.stripGenericTypeArgs(args)), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()}, [$.methodSignature("GV", [], [/* @__PURE__ */ $.basicType("int")], false, false), $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")], false, false), $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")], false, false), $.methodSignature("Set", [/* @__PURE__ */ $.basicType("int")], [], true, false), $.methodSignature("SetV", [/* @__PURE__ */ $.basicType("int")], [], true, false), $.methodSignature("Two", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.basicType("int"), "error"], false, false), $.methodSignature("Var", [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], [/* @__PURE__ */ $.basicType("int")], false, true), $.methodSignature("hidden", [], [], false, false)]])
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("Val", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Base", "main.Base", [1], 8, true, { anonymous: true })]), zero: () => $.genericInstance(new G(true, 0), __goscriptStatic14), methods: {GV: (receiver: any) => $.pointerValue(receiver).GV(__goscriptStatic13()), Get: (receiver: any) => $.pointerValue(receiver).Get(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()} }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.EmbG", zero: () => new EmbG(true), methods: {GV: (receiver: any) => $.pointerValue(receiver).GV(), Get: (receiver: any) => $.pointerValue(receiver).Get(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()} }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.pl", zero: () => new pl(true), methods: {LowM: (receiver: any) => $.pointerValue(receiver).LowM(), PLowM: (receiver: any) => $.pointerValue(receiver).PLowM()} }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.IfEmb", zero: () => new IfEmb(true), methods: {Get: (receiver: any) => $.pointerValue(receiver).Get(), hid: (receiver: any) => $.pointerValue(receiver).hid()} }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [1], 32, true, { tag: "a:\"b\"" }), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("int"), [2], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" })] }, zero: () => $.anonymousStructValue({"Base": new Base(true), "X": 0, "y": 0}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Base", $.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")])), $.promotedMethod("Base", $.methodSignature("Over", [], [/* @__PURE__ */ $.basicType("string")])), $.promotedMethod("Base", $.methodSignature("Set", [["n", /* @__PURE__ */ $.basicType("int")]], [], true)), $.promotedMethod("Base", $.methodSignature("Two", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int"), "error"])), $.promotedMethod("Base", $.methodSignature("Var", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], [/* @__PURE__ */ $.basicType("int")], false, true)), $.promotedMethod("Base", $.methodSignature("hidden"))], fields: [/* @__PURE__ */ $.structField("Base", "main.Base", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [1], 32, true, { tag: "a:\"b\"" }), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("int"), [2], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_field_lookup" })] }) }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ($.overrideTypeMethods("reflect.StructField", "reflect.StructField", () => [$.methodSignature("IsExported", [], [/* @__PURE__ */ $.basicType("bool")])]))
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.Base"), zero: () => null, methods: {Get: (receiver: any) => $.pointerValue(receiver).Get(), Over: (receiver: any) => $.pointerValue(receiver).Over(), Set: (receiver: any, ...args: any[]) => (Base.prototype.Set as any).call($.pointerValueOrNil(receiver), ...$.stripGenericTypeArgs(args)), Two: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Two(...$.stripGenericTypeArgs(args)), Var: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Var(...$.stripGenericTypeArgs(args)), hidden: (receiver: any) => $.pointerValue(receiver).hidden()} }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptType24: any

var __goscriptType25: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
