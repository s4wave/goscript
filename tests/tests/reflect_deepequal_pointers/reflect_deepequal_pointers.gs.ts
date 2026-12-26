// Generated file based on reflect_deepequal_pointers.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type ratio = number

export type action = (() => void) | null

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

if ($.isMainScript(import.meta)) {
	await main()
}
