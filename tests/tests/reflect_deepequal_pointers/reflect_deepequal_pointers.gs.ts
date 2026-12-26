// Generated file based on reflect_deepequal_pointers.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type ratio = number

export type action = (() => void) | null

export type vec = number[]

$.registerNamedType("main.vec", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1));

$.registerNamedValueType(
	"main.vec",
	{M: (receiver: any) => (vec_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("M")]
);

$.registerNamedValueType(
	"*main.vec",
	{M: (receiver: any) => (vec_M as any)($.pointerValue(receiver))},
	[$.methodSignature("M")]
);

export class Inner {
	public declare Name: string

	public declare N: number

	constructor(__goscriptValue?: boolean, Name$?: string, N$?: number) {
		this.Name = Name$ ?? ""
		this.N = N$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Inner {
		return new Inner(true, this.Name, this.N)
	}

	public __goscriptAssign(source: Inner): this {
		this.Name = source.Name
		this.N = source.N
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Inner",
		() => new Inner(),
		[],
		Inner,
		() => [/* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [1], 16, true)]
	)
}

export class Outer {
	public declare P: Inner | $.VarRef<Inner> | null

	public declare IP: $.VarRef<number> | null

	public declare SP: $.VarRef<string> | null

	public declare PS: $.Slice<Inner | $.VarRef<Inner> | null>

	public declare PM: globalThis.Map<string, Inner | $.VarRef<Inner> | null> | null

	public declare In: Inner

	public declare Ptrs: $.Slice<$.VarRef<number> | null>

	constructor(__goscriptValue?: boolean, P$?: Inner | $.VarRef<Inner> | null, IP$?: $.VarRef<number> | null, SP$?: $.VarRef<string> | null, PS$?: $.Slice<Inner | $.VarRef<Inner> | null>, PM$?: globalThis.Map<string, Inner | $.VarRef<Inner> | null> | null, In$?: Inner, Ptrs$?: $.Slice<$.VarRef<number> | null>) {
		this.P = P$ ?? (null! as Inner | $.VarRef<Inner> | null)
		this.IP = IP$ ?? (null! as $.VarRef<number> | null)
		this.SP = SP$ ?? (null! as $.VarRef<string> | null)
		this.PS = PS$ ?? (null! as $.Slice<Inner | $.VarRef<Inner> | null>)
		this.PM = PM$ ?? (null! as globalThis.Map<string, Inner | $.VarRef<Inner> | null> | null)
		this.In = In$ ?? new Inner(true)
		this.Ptrs = Ptrs$ ?? (null! as $.Slice<$.VarRef<number> | null>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Outer {
		return new Outer(true, this.P, this.IP, this.SP, this.PS, this.PM, this.In.clone(), this.Ptrs)
	}

	public __goscriptAssign(source: Outer): this {
		this.P = source.P
		this.IP = source.IP
		this.SP = source.SP
		this.PS = source.PS
		this.PM = source.PM
		this.In.__goscriptAssign(source.In)
		this.Ptrs = source.Ptrs
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Outer",
		() => new Outer(),
		[],
		Outer,
		() => [/* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.Inner"), [0], 0, true), /* @__PURE__ */ $.structField("IP", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [1], 8, true), /* @__PURE__ */ $.structField("SP", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")), [2], 16, true), /* @__PURE__ */ $.structField("PS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Inner")), [3], 24, true), /* @__PURE__ */ $.structField("PM", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Inner")), [4], 48, true), /* @__PURE__ */ $.structField("In", "main.Inner", [5], 56, true), /* @__PURE__ */ $.structField("Ptrs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), [6], 80, true)]
	)
}

export class _number {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): _number {
		return new _number(true, this.X)
	}

	public __goscriptAssign(source: _number): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.number",
		() => new _number(),
		[],
		_number,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)]
	)
}

export class hook {
	public declare F: (() => void) | null

	constructor(__goscriptValue?: boolean, F$?: (() => void) | null) {
		this.F = F$ ?? (null! as (() => void) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): hook {
		return new hook(true, this.F)
	}

	public __goscriptAssign(source: hook): this {
		this.F = source.F
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.hook",
		() => new hook(),
		[],
		hook,
		() => [/* @__PURE__ */ $.structField("F", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [0], 0, true)]
	)
}

export class other {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): other {
		return new other(true, this.X)
	}

	public __goscriptAssign(source: other): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.other",
		() => new other(),
		[],
		other,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)]
	)
}

export class nested {
	public declare A: _number[]

	public declare P: _number | $.VarRef<_number> | null

	public declare S: $.Slice<number>

	public declare M: globalThis.Map<string, number> | null

	public declare I: any

	constructor(__goscriptValue?: boolean, A$?: _number[], P$?: _number | $.VarRef<_number> | null, S$?: $.Slice<number>, M$?: globalThis.Map<string, number> | null, I$?: any) {
		this.A = A$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new _number(true)), /* @__PURE__ */ $.arrayType("main.number", 2))
		this.P = P$ ?? (null! as _number | $.VarRef<_number> | null)
		this.S = S$ ?? (null! as $.Slice<number>)
		this.M = M$ ?? (null! as globalThis.Map<string, number> | null)
		this.I = I$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nested {
		return new nested(true, $.cloneArrayValue(this.A, __goscriptStatic0()), this.P, this.S, this.M, this.I)
	}

	public __goscriptAssign(source: nested): this {
		this.A = $.assignFieldValue(this.A, source.A, __goscriptStatic0())
		this.P = source.P
		this.S = source.S
		this.M = source.M
		this.I = $.assignFieldValue(this.I, source.I)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.nested",
		() => new nested(),
		[],
		nested,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.arrayType("main.number", 2), [0], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.number"), [1], 16, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")), [2], 24, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float64")), [3], 48, true), /* @__PURE__ */ $.structField("I", { kind: $.TypeKind.Interface, methods: [] }, [4], 56, true)]
	)
}

export async function main(): globalThis.Promise<void> {
	// reflect.New of a struct versus &T{}.
	let n = reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new Inner(true), "main.Inner", "main.Inner")))!)
	n.Elem().Field(0).SetString("a")
	await $.println("new struct:", reflect.DeepEqual(n.Interface(), $.interfaceValue(new Inner(false, "a"), "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))))

	// reflect.New of a struct versus the address of a variable.
	let v = $.varRef(mk("a"))
	await $.println("new struct var:", reflect.DeepEqual(n.Interface(), $.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))), reflect.DeepEqual($.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner")), n.Interface()))
	let _set = reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new Inner(true), "main.Inner", "main.Inner")))!)
	_set.Elem().Set(reflect.ValueOf($.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner")))
	await $.println("set struct var:", reflect.DeepEqual(_set.Interface(), $.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))))
	await $.println("var ptr elems:", reflect.DeepEqual($.interfaceValue($.arrayToSlice<Inner | $.VarRef<Inner> | null>([v]), "[]*main.Inner", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Inner"))), $.interfaceValue($.arrayToSlice<Inner | $.VarRef<Inner> | null>([$.mustTypeAssert<Inner | $.VarRef<Inner> | null>(n.Interface(), /* @__PURE__ */ $.pointerType("main.Inner"))]), "[]*main.Inner", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Inner")))), reflect.DeepEqual($.interfaceValue($.makeMap<number, Inner | $.VarRef<Inner> | null>([[1, $.mustTypeAssert<Inner | $.VarRef<Inner> | null>(_set.Interface(), /* @__PURE__ */ $.pointerType("main.Inner"))]]), "map[int]*main.Inner", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.pointerType("main.Inner"))), $.interfaceValue($.makeMap<number, Inner | $.VarRef<Inner> | null>([[1, v]]), "map[int]*main.Inner", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.pointerType("main.Inner")))))

	// reflect.New of an int versus a pointer to an int variable.
	let ni = reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0, "int")))!)
	ni.Elem().SetInt(3n)
	let three = $.varRef(3)
	await $.println("new int:", reflect.DeepEqual(ni.Interface(), $.interfaceValue(three, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))))

	// Set pointer fields through reflect.
	let o: $.VarRef<Outer> = $.varRef(new Outer(true))
	let ov = reflect.ValueOf($.interfaceValue(o, "*main.Outer", /* @__PURE__ */ $.pointerType("main.Outer"))).Elem()
	let p = reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new Inner(true), "main.Inner", "main.Inner")))!)
	p.Elem().Field(0).SetString("b")
	ov.Field(0).Set(p)
	let ip = reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0, "int")))!)
	ip.Elem().SetInt(5n)
	ov.Field(1).Set(ip)
	let sp = reflect.New($.pointerValueOrNil(reflect.TypeOf(""))!)
	sp.Elem().SetString("s")
	ov.Field(2).Set(sp)
	let five = $.varRef(5)
	let s = $.varRef("s")
	let want = $.varRef(new Outer(true, new Inner(false, "b"), five, s))
	await $.println("fields:", reflect.DeepEqual($.structInterfaceValue((o.value).clone(), "main.Outer", "main.Outer"), $.structInterfaceValue((want.value).clone(), "main.Outer", "main.Outer")), reflect.DeepEqual($.interfaceValue(o, "*main.Outer", /* @__PURE__ */ $.pointerType("main.Outer")), $.interfaceValue(want, "*main.Outer", /* @__PURE__ */ $.pointerType("main.Outer"))))

	// Addr of a struct field, of a slice element.
	ov.Field(5).Field(0).SetString("in")
	await $.println("addr field:", reflect.DeepEqual(ov.Field(5).Addr().Interface(), $.interfaceValue(new Inner(false, "in"), "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))))

	// Slices and maps of pointers made by reflect.
	let sl = reflect.MakeSlice($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.arrayToSlice<Inner | $.VarRef<Inner> | null>([]), "[]*main.Inner", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Inner")))))!, 1, 1)
	sl.Index(0).Set(reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new Inner(true), "main.Inner", "main.Inner")))!))
	sl.Index(0).Elem().Field(1).SetInt(7n)
	ov.Field(3).Set(sl)
	await $.println("slice:", reflect.DeepEqual($.interfaceValue(o.value.PS, "[]*main.Inner", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Inner"))), $.interfaceValue($.arrayToSlice<Inner | $.VarRef<Inner> | null>([new Inner(false, undefined, 7)]), "[]*main.Inner", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.Inner")))))
	let mp = reflect.MakeMap($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.makeMap<string, Inner | $.VarRef<Inner> | null>([]), "map[string]*main.Inner", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Inner")))))!)
	mp.SetMapIndex(reflect.ValueOf("k"), reflect.New($.pointerValueOrNil(reflect.TypeOf($.structInterfaceValue(new Inner(true), "main.Inner", "main.Inner")))!))
	ov.Field(4).Set(mp)
	await $.println("map:", reflect.DeepEqual($.interfaceValue(o.value.PM, "map[string]*main.Inner", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Inner"))), $.interfaceValue($.makeMap<string, Inner | $.VarRef<Inner> | null>([["k", new Inner()]]), "map[string]*main.Inner", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.pointerType("main.Inner")))))
	let ips = reflect.MakeSlice($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.arrayToSlice<$.VarRef<number> | null>([]), "[]*int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))))!, 1, 1)
	ips.Index(0).Set(reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0, "int")))!))
	ov.Field(6).Set(ips)
	let zero = $.varRef(0)
	await $.println("int ptrs:", reflect.DeepEqual($.interfaceValue(o.value.Ptrs, "[]*int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))), $.interfaceValue($.arrayToSlice<$.VarRef<number> | null>([zero]), "[]*int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))))

	// Unequal pointees are still unequal.
	await $.println("differ:", reflect.DeepEqual(n.Interface(), $.interfaceValue(new Inner(false, "z"), "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))), reflect.DeepEqual(ni.Interface(), $.interfaceValue(five, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))))
	await $.println("pointer vs value:", reflect.DeepEqual($.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner")), $.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner")), reflect.DeepEqual($.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner"), $.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))), reflect.DeepEqual(n.Interface(), $.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner")), reflect.DeepEqual($.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner"), n.Interface()))
	class Holder {
		public declare A: any

		public declare B: any

		constructor(init?: Partial<{A?: any, B?: any}>, __goscriptValue?: boolean) {
			this.A = init?.A ?? (null! as any)
			this.B = init?.B ?? (null! as any)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): Holder {
			return new Holder(this, true)
		}

		public __goscriptAssign(source: Holder): this {
			this.A = $.assignFieldValue(this.A, source.A)
			this.B = $.assignFieldValue(this.B, source.B)
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.Holder",
			() => new Holder(),
			[],
			Holder,
			() => [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, true)]
		)
	}
	await $.println("in interfaces:", reflect.DeepEqual($.structInterfaceValue($.markAsStructValue(new Holder({A: $.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner")), B: $.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner")})), "main.Holder", "main.Holder"), $.structInterfaceValue((() => { const __goscriptLiteralField0 = n.Interface(); return $.markAsStructValue(new Holder({A: __goscriptLiteralField0, B: $.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner")})) })(), "main.Holder", "main.Holder")), reflect.DeepEqual($.structInterfaceValue($.markAsStructValue(new Holder({A: $.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner")), B: $.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner")})), "main.Holder", "main.Holder"), $.structInterfaceValue($.markAsStructValue(new Holder({A: $.structInterfaceValue((v.value).clone(), "main.Inner", "main.Inner"), B: $.interfaceValue(v, "*main.Inner", /* @__PURE__ */ $.pointerType("main.Inner"))})), "main.Holder", "main.Holder")))
	// Values of the same type made by reflect and by the program are equal.
	let m = reflect.MakeMap($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.makeMap<string, any>([]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))))!)
	m.SetMapIndex(reflect.ValueOf("A"), reflect.ValueOf($.basicInterfaceValue(1, "int")))
	await $.println("reflect map:", reflect.DeepEqual($.interfaceValue($.arrayToSlice<any>([$.interfaceValue($.makeMap<string, any>([["A", $.basicInterfaceValue(1, "int")]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), $.interfaceValue($.arrayToSlice<any>([m.Interface()]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))))
	let nilp: $.VarRef<number> | null = null! as $.VarRef<number> | null
	await $.println("nil:", reflect.DeepEqual($.interfaceValue(nilp, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), ni.Interface()))
	await selfUnequal()
	await compositeValues()
}

export async function selfUnequal(): globalThis.Promise<void> {
	let nan = $.varRef(math.NaN())
	let a: any = $.basicInterfaceValue(nan.value, "float64")
	let b: any = $.namedValueInterfaceValue<any>(nan.value, "main.ratio", {}, /* @__PURE__ */ $.basicType("float64", "main.ratio"))
	await $.println("nan:", reflect.DeepEqual(a, a), reflect.DeepEqual(b, b))
	let s: any = $.interfaceValue(($.typedSliceOf(Float64Array, [nan.value]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))
	let m: any = $.interfaceValue($.makeMap<string, number>([["a", nan.value]]), "map[string]float64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float64")))
	await $.println("nan inside:", reflect.DeepEqual(s, s), reflect.DeepEqual(m, m), reflect.DeepEqual($.interfaceValue(nan, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(nan, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64")))))
	let f: any = $.interfaceValue($.namedFunction(null, "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))
	let g: any = $.interfaceValue($.namedFunction($.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo)), "main.action", ({ kind: $.TypeKind.Function, name: "main.action", params: [], results: [] } as $.FunctionTypeInfo))
	await $.println("functions:", reflect.DeepEqual(f, f), reflect.DeepEqual(g, g))
	class box {
		public declare V: any

		constructor(init?: Partial<{V?: any}>, __goscriptValue?: boolean) {
			this.V = init?.V ?? (null! as any)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): box {
			return new box(this, true)
		}

		public __goscriptAssign(source: box): this {
			this.V = $.assignFieldValue(this.V, source.V)
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.box",
			() => new box(),
			[],
			box,
			() => [/* @__PURE__ */ $.structField("V", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)]
		)
	}
	await $.println("in structs:", reflect.DeepEqual($.interfaceValue(new box({V: a}), "*main.box", /* @__PURE__ */ $.pointerType("main.box")), $.interfaceValue(new box({V: a}), "*main.box", /* @__PURE__ */ $.pointerType("main.box"))), reflect.DeepEqual($.structInterfaceValue($.markAsStructValue(new box({V: $.basicInterfaceValue(1, "int")})), "main.box", "main.box"), $.structInterfaceValue($.markAsStructValue(new box({V: $.basicInterfaceValue(1, "int")})), "main.box", "main.box")))
}

export function mk(name: string): Inner {
	return new Inner(true, name)
}

export function vec_M(recv: vec): void {
}

export async function compositeValues(): globalThis.Promise<void> {
	let self = $.functionValue((v: any): boolean => {
		return reflect.DeepEqual(v, v)
	}, ({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
	let nan = math.NaN()
	let fn = $.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
	await $.println("complex:", self($.basicInterfaceValue($.complex(nan, 0), "complex128")), self($.basicInterfaceValue($.complex(0, nan), "complex128")), self($.basicInterfaceValue($.complex64($.complex(nan, 0)), "complex64")), self($.basicInterfaceValue($.complex(1, 2), "complex128")))
	await $.println("struct:", self($.structInterfaceValue(new _number(true, nan), "main.number", "main.number")), self($.interfaceValue($.anonymousStructValue({X: nan}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] }), "struct{X float64}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] })), self($.structInterfaceValue(new _number(true, 1), "main.number", "main.number")), self($.interfaceValue($.anonymousStructValue({X: 1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] }), "struct{X float64}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] })))
	await $.println("struct of function:", self($.structInterfaceValue(new hook(true, fn), "main.hook", "main.hook")), self($.structInterfaceValue(new hook(true), "main.hook", "main.hook")), self($.interfaceValue(new hook(false, fn), "*main.hook", /* @__PURE__ */ $.pointerType("main.hook"))))
	await $.println("array:", self($.interfaceValue($.arrayValue([nan], __goscriptStatic1()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))), self($.namedValueInterfaceValue<any>($.arrayValue([nan], __goscriptStatic1()), "main.vec", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())), self($.interfaceValue($.arrayValue([globalThis.Math.fround(nan)], __goscriptStatic5()), "[1]float32", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 1))), self($.interfaceValue($.arrayValue([$.basicInterfaceValue(nan, "float64")]), "[1]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 1))), self($.interfaceValue($.arrayValue([1], __goscriptStatic1()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))), self($.namedValueInterfaceValue<any>($.arrayValue([1], __goscriptStatic1()), "main.vec", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())))
	await $.println("array of function:", self($.interfaceValue($.arrayValue([fn]), "[1]func()", /* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 1))), self($.interfaceValue($.arrayValue(globalThis.Array.from({ length: 1 }, (): (() => void) | null => null)), "[1]func()", /* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 1))))
	await $.println("array of parts:", self($.interfaceValue($.arrayValue([new _number(true, nan)], __goscriptStatic6()), "[1]main.number", /* @__PURE__ */ $.arrayType("main.number", 1))), self($.interfaceValue($.arrayValue([$.arrayValue([nan], __goscriptStatic1())], __goscriptStatic7()), "[1][1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1), 1))), self($.interfaceValue($.arrayValue([$.complex(nan, 0)]), "[1]complex128", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("complex128"), 1))))

	// A reference to such a value is equal to itself.
	await $.println("references:", self($.interfaceValue(new _number(false, nan), "*main.number", /* @__PURE__ */ $.pointerType("main.number"))), self($.interfaceValue($.varRef($.arrayValue([nan], __goscriptStatic1())), "*[1]float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1)))), self($.interfaceValue($.arrayValue([new _number(false, nan)]), "[1]*main.number", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.pointerType("main.number"), 1))), self($.interfaceValue($.arrayToSlice<_number>([new _number(true, nan)]), "[]main.number", /* @__PURE__ */ $.sliceType("main.number"))), self($.interfaceValue($.makeMap<string, _number>([["a", new _number(true, nan)]]), "map[string]main.number", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.number"))), self($.interfaceValue($.arrayToSlice<(() => void) | null>([fn]), "[]func()", /* @__PURE__ */ $.sliceType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))))

	// The parts of a struct are compared by their static types, so a pointer to
	// a struct variable is not taken for the struct.
	let v = $.varRef(new _number(true, nan))
	let n = $.varRef(new nested(true, undefined, v, ($.typedSliceOf(Float64Array, [nan]) as $.Slice<number>), $.makeMap<string, number>([["a", nan]]), $.interfaceValue(v, "*main.number", /* @__PURE__ */ $.pointerType("main.number"))))
	let m = $.varRef((n.value).clone())
	await $.println("nested:", self($.structInterfaceValue((n.value).clone(), "main.nested", "main.nested")), reflect.DeepEqual($.structInterfaceValue((n.value).clone(), "main.nested", "main.nested"), $.structInterfaceValue((m.value).clone(), "main.nested", "main.nested")), reflect.DeepEqual($.interfaceValue(n, "*main.nested", /* @__PURE__ */ $.pointerType("main.nested")), $.interfaceValue(m, "*main.nested", /* @__PURE__ */ $.pointerType("main.nested"))))
	m.value.A[1].__goscriptAssign(v.value)
	await $.println("nested array:", self($.structInterfaceValue((m.value).clone(), "main.nested", "main.nested")), self($.interfaceValue(m, "*main.nested", /* @__PURE__ */ $.pointerType("main.nested"))))
	m.value = m.value.__goscriptAssign(n.value)
	m.value.I = $.structInterfaceValue((v.value).clone(), "main.number", "main.number")
	await $.println("nested interface:", self($.structInterfaceValue((m.value).clone(), "main.nested", "main.nested")))

	// Slices of the same storage are equal, and types are compared.
	let s = ($.typedSliceOf(Float64Array, [nan, 1]) as $.Slice<number>)
	await $.println("slices:", reflect.DeepEqual($.interfaceValue(s, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue($.goSlice(s, undefined, undefined), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))), reflect.DeepEqual($.interfaceValue($.goSlice(s, undefined, 1), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(s, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))), reflect.DeepEqual($.interfaceValue(s, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(($.typedSliceOf(Float64Array, [nan, 1]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))))
	await $.println("types:", reflect.DeepEqual($.structInterfaceValue(new _number(true, 1), "main.number", "main.number"), $.structInterfaceValue(new other(true, 1), "main.other", "main.other")), reflect.DeepEqual($.interfaceValue($.arrayValue([1], __goscriptStatic1()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1)), $.namedValueInterfaceValue<any>($.arrayValue([1], __goscriptStatic1()), "main.vec", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4())), reflect.DeepEqual($.interfaceValue(v, "*main.number", /* @__PURE__ */ $.pointerType("main.number")), $.structInterfaceValue((v.value).clone(), "main.number", "main.number")))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType("main.number", 2))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({M: (receiver: any) => (vec_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ("main.vec")
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ([$.methodSignature("M")])
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 1))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType("main.number", 1))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1), 1))
}

if ($.isMainScript(import.meta)) {
	await main()
}
