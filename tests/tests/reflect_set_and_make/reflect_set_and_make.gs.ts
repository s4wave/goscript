// Generated file based on reflect_set_and_make.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type MyInt = number

export type MyStr = string

export type MyBytes = $.Slice<number>

$.registerNamedType("main.MyBytes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")));

export type MyB = number

export type MyMap = globalThis.Map<string, number> | null

$.registerNamedType("main.MyMap", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export type MySl = $.Slice<MyInt>

$.registerNamedType("main.MySl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt")));

export type MyArr = MyInt[]

$.registerNamedType("main.MyArr", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), 2));

export class P {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.X, this.Y)
	}

	public __goscriptAssign(source: P): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)]
	)
}

export class In {
	public declare A: number

	public declare b: string

	constructor(__goscriptValue?: boolean, A$?: number, b$?: string) {
		this.A = A$ ?? 0
		this.b = b$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): In {
		return new In(true, this.A, this.b)
	}

	public __goscriptAssign(source: In): this {
		this.A = source.A
		this.b = source.b
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.In",
		() => new In(),
		[],
		In,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("string"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_set_and_make" })]
	)
}

export class S {
	public declare B: boolean

	public declare I: number

	public declare I8: number

	public declare I64: bigint

	public declare U: number

	public declare U64: bigint

	public declare F: number

	public declare F32: number

	public declare C: $.Complex

	public declare Str: string

	public declare Bs: $.Slice<number>

	public declare Sl: $.Slice<number>

	public declare Arr: number[]

	public declare M: globalThis.Map<string, number> | null

	public declare P: P | $.VarRef<P> | null

	public declare V: P

	public declare E: any

	public declare Er: $.GoError

	public declare Fn: (() => void) | null

	public declare Ch: $.Channel<number> | null

	public declare priv: number

	public declare ps: $.Slice<number>

	public declare pm: globalThis.Map<string, number> | null

	public declare In: In

	constructor(__goscriptValue?: boolean, B$?: boolean, I$?: number, I8$?: number, I64$?: bigint, U$?: number, U64$?: bigint, F$?: number, F32$?: number, C$?: $.Complex, Str$?: string, Bs$?: $.Slice<number>, Sl$?: $.Slice<number>, Arr$?: number[], M$?: globalThis.Map<string, number> | null, P$?: P | $.VarRef<P> | null, V$?: P, E$?: any, Er$?: $.GoError, Fn$?: (() => void) | null, Ch$?: $.Channel<number> | null, priv$?: number, ps$?: $.Slice<number>, pm$?: globalThis.Map<string, number> | null, In$?: In) {
		this.B = B$ ?? false
		this.I = I$ ?? 0
		this.I8 = I8$ ?? 0
		this.I64 = I64$ ?? 0n
		this.U = U$ ?? 0
		this.U64 = U64$ ?? 0n
		this.F = F$ ?? 0
		this.F32 = F32$ ?? 0
		this.C = C$ ?? $.complex(0, 0)
		this.Str = Str$ ?? ""
		this.Bs = Bs$ ?? (null! as $.Slice<number>)
		this.Sl = Sl$ ?? (null! as $.Slice<number>)
		this.Arr = Arr$ ?? $.arrayValue(new globalThis.Array<number>(3).fill(0))
		this.M = M$ ?? (null! as globalThis.Map<string, number> | null)
		this.P = P$ ?? (null! as P | $.VarRef<P> | null)
		this.V = V$ ?? new P(true)
		this.E = E$ ?? (null! as any)
		this.Er = Er$ ?? (null! as $.GoError)
		this.Fn = Fn$ ?? (null! as (() => void) | null)
		this.Ch = Ch$ ?? (null! as $.Channel<number> | null)
		this.priv = priv$ ?? 0
		this.ps = ps$ ?? (null! as $.Slice<number>)
		this.pm = pm$ ?? (null! as globalThis.Map<string, number> | null)
		this.In = In$ ?? new In(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.B, this.I, this.I8, this.I64, this.U, this.U64, this.F, this.F32, this.C, this.Str, this.Bs, this.Sl, $.cloneArrayValue(this.Arr, __goscriptStatic0()), this.M, this.P, this.V.clone(), this.E, this.Er, this.Fn, this.Ch, this.priv, this.ps, this.pm, this.In.clone())
	}

	public __goscriptAssign(source: S): this {
		this.B = source.B
		this.I = source.I
		this.I8 = source.I8
		this.I64 = source.I64
		this.U = source.U
		this.U64 = source.U64
		this.F = source.F
		this.F32 = source.F32
		this.C = source.C
		this.Str = source.Str
		this.Bs = source.Bs
		this.Sl = source.Sl
		this.Arr = $.assignFieldValue(this.Arr, source.Arr, __goscriptStatic0())
		this.M = source.M
		this.P = source.P
		this.V.__goscriptAssign(source.V)
		this.E = $.assignFieldValue(this.E, source.E)
		this.Er = $.assignFieldValue(this.Er, source.Er)
		this.Fn = source.Fn
		this.Ch = source.Ch
		this.priv = source.priv
		this.ps = source.ps
		this.pm = source.pm
		this.In.__goscriptAssign(source.In)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("bool"), [0], 0, true), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [1], 8, true), /* @__PURE__ */ $.structField("I8", /* @__PURE__ */ $.basicType("int8"), [2], 16, true), /* @__PURE__ */ $.structField("I64", /* @__PURE__ */ $.basicType("int64"), [3], 24, true), /* @__PURE__ */ $.structField("U", /* @__PURE__ */ $.basicType("uint"), [4], 32, true), /* @__PURE__ */ $.structField("U64", /* @__PURE__ */ $.basicType("uint64"), [5], 40, true), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [6], 48, true), /* @__PURE__ */ $.structField("F32", /* @__PURE__ */ $.basicType("float32"), [7], 56, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("complex128"), [8], 64, true), /* @__PURE__ */ $.structField("Str", /* @__PURE__ */ $.basicType("string"), [9], 80, true), /* @__PURE__ */ $.structField("Bs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [10], 96, true), /* @__PURE__ */ $.structField("Sl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [11], 120, true), /* @__PURE__ */ $.structField("Arr", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3), [12], 144, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [13], 168, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [14], 176, true), /* @__PURE__ */ $.structField("V", "main.P", [15], 184, true), /* @__PURE__ */ $.structField("E", { kind: $.TypeKind.Interface, methods: [] }, [16], 192, true), /* @__PURE__ */ $.structField("Er", "error", [17], 208, true), /* @__PURE__ */ $.structField("Fn", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [18], 224, true), /* @__PURE__ */ $.structField("Ch", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [19], 232, true), /* @__PURE__ */ $.structField("priv", /* @__PURE__ */ $.basicType("int"), [20], 240, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_set_and_make" }), /* @__PURE__ */ $.structField("ps", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [21], 248, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_set_and_make" }), /* @__PURE__ */ $.structField("pm", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [22], 272, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_set_and_make" }), /* @__PURE__ */ $.structField("In", "main.In", [23], 280, true, { anonymous: true })]
	)
}

export class G {
	public declare V: any

	public declare S: $.Slice<any>

	public declare M: globalThis.Map<string, any> | null

	public declare pv: any

	constructor(__goscriptValue?: boolean, V$?: any, S$?: $.Slice<any>, M$?: globalThis.Map<string, any> | null, pv$?: any) {
		this.V = V$ ?? (null! as any)
		this.S = S$ ?? (null! as $.Slice<any>)
		this.M = M$ ?? (null! as globalThis.Map<string, any> | null)
		this.pv = pv$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.V), this.S, this.M, $.copyElement(this.pv)))
	}

	public __goscriptAssign(source: G): this {
		this.V = $.assignFieldValue(this.V, source.V)
		this.S = source.S
		this.M = source.M
		this.pv = $.assignFieldValue(this.pv, source.pv)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [/* @__PURE__ */ $.structField("V", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), [1], 0, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }), [2], 0, true), /* @__PURE__ */ $.structField("pv", { kind: $.TypeKind.Interface, methods: [] }, [3], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_set_and_make" })]
	)
}

export class Num {
	public declare N: MyInt

	constructor(__goscriptValue?: boolean, N$?: MyInt) {
		this.N = N$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Num {
		return new Num(true, this.N)
	}

	public __goscriptAssign(source: Num): this {
		this.N = source.N
		return this
	}

	public String(): string {
		const n = this;
		return (fmt.Sprintf("Num(%d)", $.basicInterfaceValue(n.N, "int")) as string)
	}

	static __typeInfo = $.registerStructType(
		"main.Num",
		() => new Num(),
		() => [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])],
		Num,
		() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int", "main.MyInt"), [0], 0, true)]
	)
}

export async function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): globalThis.Promise<void> {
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
		let v = (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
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

export let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf

export function __goscript_set_V(__goscriptValue: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null): void {
	V = __goscriptValue
}

export function T(__typeArgs: $.GenericTypeArgs | undefined): reflect.Type | null {
	return reflect.TypeFor({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["A"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

export function desc(v: reflect.Value): string {
	if (!v.IsValid()) {
		return "invalid"
	}
	let s = (fmt.Sprintf("%s %s set=%v addr=%v zero=%v", $.namedValueInterfaceValue<any>(v.Kind(), "reflect.Kind", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), (v.Type() as any), v.CanSet(), v.CanAddr(), v.IsZero()) as string)
	switch (v.Kind()) {
		case reflect.Slice:
		{
			s += (fmt.Sprintf(" nil=%v len=%d cap=%v", v.IsNil(), $.basicInterfaceValue(v.Len(), "int"), v.Cap() >= v.Len()) as string)
			break
		}
		case reflect.Map:
		{
			s += (fmt.Sprintf(" nil=%v len=%d", v.IsNil(), $.basicInterfaceValue(v.Len(), "int")) as string)
			break
		}
		case reflect.Pointer:
		case reflect.Interface:
		case reflect.Func:
		case reflect.Chan:
		{
			s += (fmt.Sprintf(" nil=%v", v.IsNil()) as string)
			break
		}
	}
	return s
}

export async function zeros(__typeArgs: $.GenericTypeArgs | undefined, n: string): globalThis.Promise<void> {
	let t = T({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: __typeArgs?.["A"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
	await _try("zero " + n, $.functionValue((): any => {
		return desc(reflect.Zero($.pointerValueOrNil(t)!)) + (fmt.Sprintf(" %#v %T", reflect.Zero($.pointerValueOrNil(t)!).Interface(), reflect.Zero($.pointerValueOrNil(t)!).Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("new " + n, $.functionValue((): any => {
		let p = reflect.New($.pointerValueOrNil(t)!)
		return desc(p.Elem()) + " " + ($.pointerValue<Exclude<reflect.Type, null>>(p.Type()).String() as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("new iface " + n, $.functionValue((): any => {
		let p = reflect.New($.pointerValueOrNil(t)!).Interface()
		let [, ok] = $.typeAssertTuple<any>(p, /* @__PURE__ */ $.pointerType(__typeArgs?.["A"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }))
		return ok
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setzero " + n, $.functionValue((): any => {
		let a: $.VarRef<any> = $.varRef($.genericZero(__typeArgs, "A", null))
		let v = (V!($.typeParamPointerInterfaceValue(a, __typeArgs?.["A"], "*A", /* @__PURE__ */ $.pointerType(__typeArgs?.["A"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem()
		v.SetZero()
		return desc(v)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("zero isvalid " + n, $.functionValue((): any => {
		return reflect.Zero($.pointerValueOrNil(t)!).Equal(reflect.Zero($.pointerValueOrNil(t)!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("zero set " + n, $.functionValue((): any => {
		reflect.Zero($.pointerValueOrNil(t)!).SetZero()
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testZero(): globalThis.Promise<void> {
	await zeros(__goscriptStatic4(), "bool")
	await zeros(__goscriptStatic5(), "int")
	await zeros(__goscriptStatic6(), "int8")
	await zeros(__goscriptStatic7(), "int64")
	await zeros(__goscriptStatic8(), "uint64")
	await zeros(__goscriptStatic9(), "uintptr")
	await zeros(__goscriptStatic10(), "float32")
	await zeros(__goscriptStatic11(), "complex64")
	await zeros(__goscriptStatic12(), "string")
	await zeros(__goscriptStatic13(), "[]int")
	await zeros(__goscriptStatic14(), "[]byte")
	await zeros(__goscriptStatic15(), "[3]byte")
	await zeros(__goscriptStatic16(), "[2]string")
	await zeros(__goscriptStatic17(), "[0]int")
	await zeros(__goscriptStatic18(), "map")
	await zeros(__goscriptStatic19(), "*int")
	await zeros(__goscriptStatic20(), "*P")
	await zeros(__goscriptStatic21(), "P")
	await zeros(__goscriptStatic22(), "MyInt")
	await zeros(__goscriptStatic23(), "MyStr")
	await zeros(__goscriptStatic24(), "MyBytes")
	await zeros(__goscriptStatic25(), "MyMap")
	await zeros(__goscriptStatic26(), "MyArr")
	await zeros(__goscriptStatic27(), "Num")
	await zeros(__goscriptStatic28(), "G")
	await zeros(__goscriptStatic29(), "anon")
	await zeros(__goscriptStatic30(), "arranon")
	await _try("zero any", $.functionValue((): any => {
		return desc(reflect.Zero($.pointerValueOrNil(T(__goscriptStatic31()))!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("zero error", $.functionValue((): any => {
		return desc(reflect.Zero($.pointerValueOrNil(T(__goscriptStatic32()))!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("zero func", $.functionValue((): any => {
		return desc(reflect.Zero($.pointerValueOrNil(T(__goscriptStatic33()))!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("zero chan", $.functionValue((): any => {
		return desc(reflect.Zero($.pointerValueOrNil(T(__goscriptStatic34()))!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("zero nil", $.functionValue((): any => {
		return desc(reflect.Zero(null!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("new nil", $.functionValue((): any => {
		return desc(reflect.New(null!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("invalid setzero", $.functionValue((): any => {
		$.markAsStructValue(new reflect.Value()).SetZero()
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export function full(): S | $.VarRef<S> | null {
	return (() => { const __goscriptLiteralField0 = fmt.Errorf("e"); return new S(false, true, 1, 2, 3n, 4, 5n, 1.5, 2.5, $.complex(1, 2), "s", new Uint8Array([97, 98]), $.arrayToSlice<number>([1, 2, 3]), $.arrayValue([1, 2, 3]), $.makeMap<string, number>([["a", 1]]), new P(false, 1, 2), new P(true, 3, 4), $.basicInterfaceValue(7, "int"), __goscriptLiteralField0, $.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.makeChannel<number>(0, 0, "both"), 9, $.arrayToSlice<number>([4]), $.makeMap<string, number>([["z", 26]]), new In(true, 5, "b")) })()
}

export async function testSetZeroFields(): globalThis.Promise<void> {
	let s: S | $.VarRef<S> | null = full()
	let v = (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem()
	let arr = $.goSlice($.pointerValue<S>(s).Arr, undefined, undefined)
	let sl = $.pointerValue<S>(s).Sl
	let pp = $.pointerValue<S>(s).P
	for (let i = 0; i < v.NumField(); i++) {
		let n = ((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(v.Type()).Field(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField).Name
		await _try("before " + n, $.functionValue((): any => {
			return desc(v.Field(i))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("sz " + n, $.functionValue((): any => {
			v.Field(i).SetZero()
			return desc(v.Field(i))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
	fmt.Println($.interfaceValue(arr, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(sl, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.structInterfaceValue(($.pointerValue<P>(pp)).clone(), "main.P", "main.P"), $.structInterfaceValue(($.pointerValue<S>(s).In).clone(), "main.In", "main.In"), $.structInterfaceValue(($.pointerValue<S>(s).V).clone(), "main.P", "main.P"), $.basicInterfaceValue($.pointerValue<S>(s).priv, "int"))
	s = full()
	v = (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem()
	let pv = $.fieldRef($.pointerValue<S>(s), "V")
	v.SetZero()
	fmt.Println($.basicInterfaceValue($.pointerValue<S>(s).I, "int"), $.basicInterfaceValue($.pointerValue<S>(s).priv, "int"), $.stringEqual($.pointerValue<S>(s).Str, ""), $.structInterfaceValue(($.pointerValue<P>(pv)).clone(), "main.P", "main.P"), $.pointerValue<S>(s).Sl == null, $.pointerValue<S>(s).M == null)
	await _try("notaddr", $.functionValue((): any => {
		void (V!($.structInterfaceValue(($.pointerValue<S>(s)).clone(), "main.S", "main.S")) as reflect.Value).Field(1).SetZero()
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("elem", $.functionValue((): any => {
		let x = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		let q = $.indexRef(x!, 1)
		void (V!($.interfaceValue(x, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Index(1).SetZero()
		return (fmt.Sprint($.interfaceValue(x, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.structInterfaceValue(($.pointerValue<P>(q)).clone(), "main.P", "main.P")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("embed unexp", $.functionValue((): any => {
		v.FieldByName("In").Field(1).SetZero()
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testSetters(): globalThis.Promise<void> {
	let s = full()
	let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
	let v = (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem()
	let f = $.functionValue((n: string): reflect.Value => {
		return v.FieldByName(n)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["reflect.Value"] } as $.FunctionTypeInfo))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["B", "I", "I8", "U", "F", "F32", "C", "Str", "Bs", "Sl", "Arr", "M", "P", "E", "Fn", "Ch", "priv", "ps", "V"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let n = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		await _try("SetBool " + n, $.functionValue((): any => {
			f(n).SetBool(true)
			return f(n).Bool()
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetInt " + n, $.functionValue((): any => {
			f(n).SetInt(300n)
			return $.basicInterfaceValue(f(n).Int(), "int64")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetUint " + n, $.functionValue((): any => {
			f(n).SetUint(300n)
			return $.basicInterfaceValue(f(n).Uint(), "uint64")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetFloat " + n, $.functionValue((): any => {
			f(n).SetFloat(0.1)
			return $.basicInterfaceValue(f(n).Float(), "float64")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetComplex " + n, $.functionValue((): any => {
			f(n).SetComplex($.complex(0, 3))
			return $.basicInterfaceValue(f(n).Complex(), "complex128")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetString " + n, $.functionValue((): any => {
			f(n).SetString("new")
			return f(n).String()
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetBytes " + n, $.functionValue((): any => {
			f(n).SetBytes(new Uint8Array([120, 121, 122]))
			return $.bytesToString(f(n).Bytes())
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetLen " + n, $.functionValue((): any => {
			f(n).SetLen(1)
			return desc(f(n))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetCap " + n, $.functionValue((): any => {
			f(n).SetCap(1)
			return desc(f(n))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetMapIndex " + n, $.functionValue((): any => {
			f(n).SetMapIndex((V!("k") as reflect.Value), (V!($.basicInterfaceValue(5, "int")) as reflect.Value))
			return $.basicInterfaceValue(f(n).Len(), "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Grow " + n, $.functionValue((): any => {
			f(n).Grow(1)
			return $.basicInterfaceValue(f(n).Len(), "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Clear " + n, $.functionValue((): any => {
			f(n).Clear()
			return $.basicInterfaceValue(f(n).Len(), "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Len " + n, $.functionValue((): any => {
			return $.basicInterfaceValue(f(n).Len(), "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Cap " + n, $.functionValue((): any => {
			return f(n).Cap() > 0
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("IsNil " + n, $.functionValue((): any => {
			return f(n).IsNil()
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Elem " + n, $.functionValue((): any => {
			return desc(f(n).Elem())
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Index " + n, $.functionValue((): any => {
			return desc(f(n).Index(0))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Index9 " + n, $.functionValue((): any => {
			return desc(f(n).Index(99))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("MapIndex " + n, $.functionValue((): any => {
			return desc(f(n).MapIndex((V!("k") as reflect.Value)))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Slice " + n, $.functionValue((): any => {
			return desc(f(n).Slice(0, 1))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("NumField " + n, $.functionValue((): any => {
			return $.basicInterfaceValue(f(n).NumField(), "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Field " + n, $.functionValue((): any => {
			return desc(f(n).Field(0))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Uint " + n, $.functionValue((): any => {
			return $.basicInterfaceValue(f(n).Uint(), "uint64")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Int " + n, $.functionValue((): any => {
			return $.basicInterfaceValue(f(n).Int(), "int64")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("String " + n, $.functionValue((): any => {
			return f(n).String()
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Bytes " + n, $.functionValue((): any => {
			return $.interfaceValue(f(n).Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("MapRange " + n, $.functionValue((): any => {
			f(n).MapRange()
			return $.basicInterfaceValue(0, "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("MapKeys " + n, $.functionValue((): any => {
			return $.basicInterfaceValue($.sliceLen(f(n).MapKeys()), "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Interface " + n, $.functionValue((): any => {
			f(n).Interface()
			return $.basicInterfaceValue(0, "int")
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("Set " + n, $.functionValue((): any => {
			f(n).Set((V!($.basicInterfaceValue(4, "int")) as reflect.Value))
			return desc(f(n))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		await _try("SetNil " + n, $.functionValue((): any => {
			f(n).Set($.markAsStructValue(new reflect.Value()))
			return desc(f(n))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
	let z = $.markAsStructValue(new reflect.Value())
	await _try("z SetInt", $.functionValue((): any => {
		z.SetInt(1n)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z SetString", $.functionValue((): any => {
		z.SetString("")
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z SetBytes", $.functionValue((): any => {
		z.SetBytes(null)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z SetLen", $.functionValue((): any => {
		z.SetLen(0)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z SetMapIndex", $.functionValue((): any => {
		z.SetMapIndex(z, z)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Set", $.functionValue((): any => {
		z.Set(z)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Len", $.functionValue((): any => {
		return $.basicInterfaceValue(z.Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Type", $.functionValue((): any => {
		return (z.Type() as any)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Kind", $.functionValue((): any => {
		return $.namedValueInterfaceValue<any>(z.Kind(), "reflect.Kind", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z String", $.functionValue((): any => {
		return z.String()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z IsNil", $.functionValue((): any => {
		return z.IsNil()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z IsZero", $.functionValue((): any => {
		return z.IsZero()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Interface", $.functionValue((): any => {
		return z.Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Elem", $.functionValue((): any => {
		return $.structInterfaceValue(z.Elem(), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Int", $.functionValue((): any => {
		return $.basicInterfaceValue(z.Int(), "int64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z NumMethod", $.functionValue((): any => {
		return $.basicInterfaceValue(z.NumMethod(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z CanInt", $.functionValue((): any => {
		return $.interfaceValue($.arrayToSlice<boolean>([z.CanInt(), z.CanUint(), z.CanFloat(), z.CanComplex(), z.CanSet(), z.CanAddr(), z.CanInterface()]), "[]bool", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("bool")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Field", $.functionValue((): any => {
		return $.structInterfaceValue(z.Field(0), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z NumField", $.functionValue((): any => {
		return $.basicInterfaceValue(z.NumField(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Index", $.functionValue((): any => {
		return $.structInterfaceValue(z.Index(0), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z MapRange", $.functionValue((): any => {
		return $.interfaceValue(z.MapRange(), "*reflect.MapIter", __goscriptStatic36())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Method", $.functionValue((): any => {
		return $.structInterfaceValue(z.Method(0), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z MethodByName", $.functionValue((): any => {
		return $.structInterfaceValue(z.MethodByName("X"), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Addr", $.functionValue((): any => {
		return $.structInterfaceValue(z.Addr(), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Call", $.functionValue(async (): globalThis.Promise<any> => {
		return $.interfaceValue(await z.Call(null), "[]reflect.Value", /* @__PURE__ */ $.sliceType("reflect.Value"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Slice", $.functionValue((): any => {
		return $.structInterfaceValue(z.Slice(0, 0), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Comparable", $.functionValue((): any => {
		return z.Comparable()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Equal", $.functionValue((): any => {
		return z.Equal(z)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Bool", $.functionValue((): any => {
		return z.Bool()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Bytes", $.functionValue((): any => {
		return $.interfaceValue(z.Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Cap", $.functionValue((): any => {
		return $.basicInterfaceValue(z.Cap(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Clear", $.functionValue((): any => {
		z.Clear()
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z Grow", $.functionValue((): any => {
		z.Grow(1)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("z FieldByName", $.functionValue((): any => {
		return $.structInterfaceValue(z.FieldByName("a"), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))

	fmt.Println($.basicInterfaceValue((s$ as S).I8, "int8"), $.basicInterfaceValue((s$ as S).U, "uint"), $.basicInterfaceValue((s$ as S).F32, "float32"), (s$ as S).Str)
	let mi: $.VarRef<MyInt> = $.varRef(0)
	let ms: $.VarRef<MyStr> = $.varRef("")
	let mb: $.VarRef<MyBytes> = $.varRef(null! as MyBytes)
	let mbb: $.VarRef<$.Slice<MyB>> = $.varRef(null! as $.Slice<MyB>)
	let ab: $.VarRef<Uint8Array> = $.varRef($.arrayValue(new Uint8Array(3)))
	await _try("named", $.functionValue((): any => {
		void (V!($.interfaceValue(mi, "*main.MyInt", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int", "main.MyInt")))) as reflect.Value).Elem().SetInt(7n)
		void (V!($.interfaceValue(ms, "*main.MyStr", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string", "main.MyStr")))) as reflect.Value).Elem().SetString("q")
		void (V!($.interfaceValue(mb, "*main.MyBytes", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes")))) as reflect.Value).Elem().SetBytes(new Uint8Array([119]))
		return (fmt.Sprintf("%#v %#v %#v", $.namedValueInterfaceValue<any>(mi.value, "main.MyInt", {}, /* @__PURE__ */ $.basicType("int", "main.MyInt")), $.namedValueInterfaceValue<any>(ms.value, "main.MyStr", {}, /* @__PURE__ */ $.basicType("string", "main.MyStr")), $.interfaceValue(mb.value, "main.MyBytes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes"))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mybs", $.functionValue((): any => {
		void (V!($.interfaceValue(mbb, "*[]main.MyB", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB"))))) as reflect.Value).Elem().SetBytes(new Uint8Array([119]))
		return (fmt.Sprintf("%#v", $.interfaceValue(mbb.value, "[]main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mybs bytes", $.functionValue((): any => {
		return $.interfaceValue((V!($.interfaceValue(mbb.value, "[]main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB")))) as reflect.Value).Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr bytes", $.functionValue((): any => {
		let b = (V!($.interfaceValue(ab, "*[3]byte", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3)))) as reflect.Value).Elem().Bytes()
		$.sliceElems(b!)[$.sliceSlot(b!, 1)] = 5
		return $.interfaceValue($.cloneArrayValue(ab.value), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr bytes noaddr", $.functionValue((): any => {
		return $.interfaceValue((V!($.interfaceValue($.cloneArrayValue(ab.value), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))) as reflect.Value).Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setbytes share", $.functionValue((): any => {
		let b = new Uint8Array([97, 98, 99])
		void (V!($.interfaceValue(mb, "*main.MyBytes", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes")))) as reflect.Value).Elem().SetBytes(b)
		$.sliceElems(b!)[$.sliceSlot(b!, 0)] = 122
		return $.bytesToString(mb.value)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setbytes nil", $.functionValue((): any => {
		void (V!($.interfaceValue(mb, "*main.MyBytes", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes")))) as reflect.Value).Elem().SetBytes(null)
		return mb.value == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("overflow", $.functionValue((): any => {
		let a = $.varRef(0)
		void (V!($.interfaceValue(a, "*int8", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int8")))) as reflect.Value).Elem().SetInt(200n)
		return $.basicInterfaceValue(a.value, "int8")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("overflow u", $.functionValue((): any => {
		let a = $.varRef(0)
		void (V!($.interfaceValue(a, "*uint8", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value).Elem().SetUint(300n)
		return $.basicInterfaceValue(a.value, "uint8")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("overflow 32", $.functionValue((): any => {
		let a = $.varRef(0)
		void (V!($.interfaceValue(a, "*uint32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Elem().SetUint(8589934592n)
		return $.basicInterfaceValue(a.value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("overflow u64", $.functionValue((): any => {
		let a = $.varRef(0n)
		void (V!($.interfaceValue(a, "*uint64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint64")))) as reflect.Value).Elem().SetUint(18446744073709551615n)
		return $.basicInterfaceValue(a.value, "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("overflow i64", $.functionValue((): any => {
		let a = $.varRef(0n)
		void (V!($.interfaceValue(a, "*int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64")))) as reflect.Value).Elem().SetInt(-9223372036854775808n)
		return $.basicInterfaceValue(a.value, "int64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testSlices(): globalThis.Promise<void> {
	await _try("mk", $.functionValue((): any => {
		return desc(reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic13()))!, 2, 5))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk named", $.functionValue((): any => {
		return (fmt.Sprintf("%#v", reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic37()))!, 2, 5).Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk struct", $.functionValue((): any => {
		let v = reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic38()))!, 2, 3)
		v.Index(0).Field(0).SetInt(4n)
		return (fmt.Sprintf("%#v %v", v.Interface(), $.structInterfaceValue(v.Slice(0, 3), "reflect.Value", __goscriptStatic35())) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk arr", $.functionValue((): any => {
		let v = reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic39()))!, 2, 3)
		v.Index(0).Index(1).SetInt(4n)
		return (fmt.Sprintf("%#v", v.Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk bytes", $.functionValue((): any => {
		return (fmt.Sprintf("%#v", $.interfaceValue($.mustTypeAssert<$.Slice<number>>(reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic14()))!, 2, 5).Interface(), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk iface", $.functionValue((): any => {
		return (fmt.Sprintf("%#v", reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic40()))!, 2, 5).Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk neg", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic13()))!, -1, 5), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk negcap", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic13()))!, 0, -5), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk lencap", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic13()))!, 3, 2), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("mk notslice", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeSlice($.pointerValueOrNil(T(__goscriptStatic41()))!, 3, 2), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app", $.functionValue((): any => {
		let s = $.makeSlice<number>(1, 4, "number")
		let v = reflect.Append((V!($.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.basicInterfaceValue(5, "int")) as reflect.Value), (V!($.basicInterfaceValue(6, "int")) as reflect.Value))
		return (fmt.Sprint($.structInterfaceValue(v, "reflect.Value", __goscriptStatic35()), desc(v), $.interfaceValue($.goSlice(s, undefined, 3), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app grow", $.functionValue((): any => {
		let v = reflect.Append((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.basicInterfaceValue(2, "int")) as reflect.Value))
		return (fmt.Sprint($.structInterfaceValue(v, "reflect.Value", __goscriptStatic35()), $.basicInterfaceValue(v.Len(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app nil", $.functionValue((): any => {
		let v = reflect.Append((V!($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.basicInterfaceValue(2, "int")) as reflect.Value))
		return (fmt.Sprint($.structInterfaceValue(v, "reflect.Value", __goscriptStatic35()), $.basicInterfaceValue(v.Len(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app none", $.functionValue((): any => {
		let v = reflect.Append((V!($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value))
		return desc(v)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app iface", $.functionValue((): any => {
		let v = reflect.Append((V!($.interfaceValue($.arrayToSlice<any>([]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value), (V!($.basicInterfaceValue(2, "int")) as reflect.Value), (V!("x") as reflect.Value), (V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value))
		return (fmt.Sprintf("%#v", v.Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app bad", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.Append((V!($.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!("x") as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app named", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(reflect.Append((V!($.interfaceValue($.arrayToSlice<MyInt>([1]), "main.MySl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl"))) as reflect.Value), (V!($.namedValueInterfaceValue<any>(2, "main.MyInt", {}, /* @__PURE__ */ $.basicType("int", "main.MyInt"))) as reflect.Value)).Type()).String() as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app namedbad", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(reflect.Append((V!($.interfaceValue($.arrayToSlice<MyInt>([1]), "main.MySl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl"))) as reflect.Value), (V!($.basicInterfaceValue(2, "int")) as reflect.Value)).Type()).String() as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app notslice", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.Append((V!($.basicInterfaceValue(1, "int")) as reflect.Value), (V!($.basicInterfaceValue(2, "int")) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app zero", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.Append((V!($.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), $.markAsStructValue(new reflect.Value())), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app struct copy", $.functionValue((): any => {
		let p = $.varRef(new P(true, 1, 2))
		let v = reflect.Append((V!($.interfaceValue($.arrayToSlice<P>([]), "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value), (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Elem())
		p.value.X = 9
		return $.structInterfaceValue(v, "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app arr copy", $.functionValue((): any => {
		let p = $.varRef($.arrayValue([1, 2]))
		let v = reflect.Append((V!($.interfaceValue($.arrayToSlice<number[]>([]), "[][2]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)))) as reflect.Value), (V!($.interfaceValue(p, "*[2]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)))) as reflect.Value).Elem())
		p.value[0] = 9
		return $.structInterfaceValue(v, "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("app bytes", $.functionValue((): any => {
		return (fmt.Sprintf("%#v", reflect.Append((V!($.interfaceValue(new Uint8Array([97]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value), (V!($.basicInterfaceValue(98, "uint8")) as reflect.Value)).Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.AppendSlice((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<number>([2, 3]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice named", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(reflect.AppendSlice((V!($.interfaceValue($.arrayToSlice<MyInt>([1]), "main.MySl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl"))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<MyInt>([2, 3]), "[]main.MyInt", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt")))) as reflect.Value)).Type()).String() as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice bad", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.AppendSlice((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<string>(["2"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice bad2", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.AppendSlice((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<MyInt>([2]), "main.MySl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl"))) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice arr", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.AppendSlice((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayValue([2]), "[1]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 1))) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice str", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.AppendSlice((V!($.interfaceValue(new Uint8Array([1]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value), (V!("ab") as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice self", $.functionValue((): any => {
		let s = $.arrayToSlice<number>([1, 2])
		return $.structInterfaceValue(reflect.AppendSlice((V!($.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("appslice struct", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2)])
		let v = reflect.AppendSlice((V!($.interfaceValue($.arrayToSlice<P>([]), "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value), (V!($.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value))
		$.plainSliceIndex(s!, 0).X = 7
		return $.structInterfaceValue(v, "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy", $.functionValue((): any => {
		let d = $.makeSlice<number>(2, undefined, "number")
		let n = reflect.Copy((V!($.interfaceValue(d, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<number>([4, 5, 6]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue(n, "int"), $.interfaceValue(d, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy str", $.functionValue((): any => {
		let d = $.makeSlice<number>(2, undefined, "byte")
		let n = reflect.Copy((V!($.interfaceValue(d, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value), (V!("h\xc3\xa9y") as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue(n, "int"), $.interfaceValue(d, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy mystr", $.functionValue((): any => {
		let d = $.makeSlice<number>(2, undefined, "byte")
		let n = reflect.Copy((V!($.interfaceValue(d, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value), (V!($.namedValueInterfaceValue<any>("xyz", "main.MyStr", {}, /* @__PURE__ */ $.basicType("string", "main.MyStr"))) as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue(n, "int"), $.interfaceValue(d, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy arr", $.functionValue((): any => {
		let d: $.VarRef<number[]> = $.varRef($.arrayValue(new globalThis.Array<number>(3).fill(0)))
		let n = reflect.Copy((V!($.interfaceValue(d, "*[3]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)))) as reflect.Value).Elem(), (V!($.interfaceValue($.arrayToSlice<number>([4, 5]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue(n, "int"), $.interfaceValue($.cloneArrayValue(d.value), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy arr noaddr", $.functionValue((): any => {
		let d: number[] = $.arrayValue(new globalThis.Array<number>(3).fill(0))
		return $.basicInterfaceValue(reflect.Copy((V!($.interfaceValue($.cloneArrayValue(d), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<number>([4, 5]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value)), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy from arr", $.functionValue((): any => {
		let d = $.makeSlice<number>(2, undefined, "number")
		let n = reflect.Copy((V!($.interfaceValue(d, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayValue([4, 5, 6]), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))) as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue(n, "int"), $.interfaceValue(d, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy bad", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.Copy((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(($.typedSliceOf(Int8Array, [1]) as $.Slice<number>), "[]int8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int8")))) as reflect.Value)), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy named", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.Copy((V!($.interfaceValue($.arrayToSlice<MyInt>([1]), "[]main.MyInt", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt")))) as reflect.Value), (V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value)), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy notslice", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.Copy((V!($.basicInterfaceValue(1, "int")) as reflect.Value), (V!($.interfaceValue(($.typedSliceOf(Int8Array, [1]) as $.Slice<number>), "[]int8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int8")))) as reflect.Value)), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy notslice2", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.Copy((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value)), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy overlap", $.functionValue((): any => {
		let s = $.arrayToSlice<number>([1, 2, 3, 4])
		reflect.Copy((V!($.interfaceValue($.goSlice(s, 1, undefined), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value))
		return $.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy structs", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		let d = $.makeSlice<P>(2, undefined, undefined, () => new P(true))
		reflect.Copy((V!($.interfaceValue(d, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value), (V!($.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value))
		$.plainSliceIndex(s!, 0).X = 99
		return $.interfaceValue(d, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy unexp", $.functionValue((): any => {
		let s = full()
		return $.basicInterfaceValue(reflect.Copy((V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("ps"), (V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value)), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("copy unexp src", $.functionValue((): any => {
		let s = full()
		return $.basicInterfaceValue(reflect.Copy((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("ps")), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("append unexp", $.functionValue((): any => {
		let s = full()
		return $.structInterfaceValue(reflect.Append((V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("ps"), (V!($.basicInterfaceValue(1, "int")) as reflect.Value)), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setlen", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "number"))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetLen(3)
		return (fmt.Sprint($.interfaceValue(s.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue($.sliceLen(s.value), "int"), $.basicInterfaceValue($.cap(s.value), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setlen big", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "number"))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetLen(5)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setlen neg", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "number"))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetLen(-1)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setlen noset", $.functionValue((): any => {
		let s = $.makeSlice<number>(2, 4, "number")
		void (V!($.interfaceValue(s, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetLen(1)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setcap", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "number"))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetCap(3)
		return (fmt.Sprint($.interfaceValue(s.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue($.sliceLen(s.value), "int"), $.basicInterfaceValue($.cap(s.value), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setcap small", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "number"))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetCap(1)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setcap big", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "number"))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetCap(5)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setlen bytes", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(2, 4, "byte"))
		let v = (V!($.interfaceValue(s, "*[]byte", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))) as reflect.Value).Elem()
		v.SetLen(3)
		v.SetCap(3)
		return (fmt.Sprint($.interfaceValue(s.value, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue($.sliceLen(s.value), "int"), $.basicInterfaceValue($.cap(s.value), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setlen nil", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef(null! as $.Slice<number>)
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.SetLen(0)
		v.SetCap(0)
		return s.value == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice3", $.functionValue((): any => {
		return desc((V!($.interfaceValue($.arrayToSlice<number>([1, 2, 3, 4]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Slice3(1, 2, 3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice3 bad", $.functionValue((): any => {
		return desc((V!($.interfaceValue($.arrayToSlice<number>([1, 2, 3, 4]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Slice3(1, 2, 9))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice3 str", $.functionValue((): any => {
		return desc((V!("abc") as reflect.Value).Slice3(1, 2, 3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice bad", $.functionValue((): any => {
		return desc((V!($.interfaceValue($.arrayToSlice<number>([1, 2, 3, 4]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Slice(3, 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice strbad", $.functionValue((): any => {
		return desc((V!("abc") as reflect.Value).Slice(1, 9))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice mystr", $.functionValue((): any => {
		return desc((V!($.namedValueInterfaceValue<any>("abc", "main.MyStr", {}, /* @__PURE__ */ $.basicType("string", "main.MyStr"))) as reflect.Value).Slice(1, 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice arr", $.functionValue((): any => {
		let a = $.varRef($.arrayValue([1, 2]))
		let v = (V!($.interfaceValue(a, "*main.MyArr", /* @__PURE__ */ $.pointerType("main.MyArr"))) as reflect.Value).Elem().Slice(0, 1)
		v.Index(0).SetInt(8n)
		return (fmt.Sprint($.interfaceValue($.cloneArrayValue(a.value), "main.MyArr", "main.MyArr"), (v.Type() as any), $.basicInterfaceValue(v.Cap(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice arr noaddr", $.functionValue((): any => {
		let a = $.arrayValue([1, 2])
		return $.structInterfaceValue((V!($.interfaceValue($.cloneArrayValue(a), "main.MyArr", "main.MyArr")) as reflect.Value).Slice(0, 1), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice3 arr", $.functionValue((): any => {
		let a = $.varRef($.arrayValue([1, 2, 0, 0]))
		return desc((V!($.interfaceValue(a, "*[4]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 4)))) as reflect.Value).Elem().Slice3(0, 1, 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("grow", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.arrayToSlice<number>([1]))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.Grow(10)
		return (fmt.Sprint($.basicInterfaceValue($.sliceLen(s.value), "int"), $.cap(s.value) >= 11, $.interfaceValue(s.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("grow neg", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<number>> = $.varRef($.arrayToSlice<number>([1]))
		let v = (V!($.interfaceValue(s, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value).Elem()
		v.Grow(-10)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("grow then set", $.functionValue((): any => {
		let s: $.VarRef<$.Slice<P>> = $.varRef($.arrayToSlice<P>([new P(true, 1, 2)]))
		let v = (V!($.interfaceValue(s, "*[]main.P", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType("main.P")))) as reflect.Value).Elem()
		v.Grow(2)
		v.SetLen(3)
		return $.interfaceValue(s.value, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("clear", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		void (V!($.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Clear()
		return $.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("clear map", $.functionValue((): any => {
		let s = $.makeMap<number, number>([[1, 2]])
		void (V!($.interfaceValue(s, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Clear()
		return $.interfaceValue(s, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("clear nilmap", $.functionValue((): any => {
		let s: globalThis.Map<number, number> | null = null! as globalThis.Map<number, number> | null
		void (V!($.interfaceValue(s, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Clear()
		return $.interfaceValue(s, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("clear str", $.functionValue((): any => {
		void (V!("x") as reflect.Value).Clear()
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("idx str", $.functionValue((): any => {
		let v = (V!("h\xc3\xa9y") as reflect.Value).Index(1)
		return (fmt.Sprint($.structInterfaceValue(v, "reflect.Value", __goscriptStatic35()), desc(v)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("idx arr", $.functionValue((): any => {
		let v = (V!($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) as reflect.Value).Index(1)
		return (fmt.Sprint($.structInterfaceValue(v, "reflect.Value", __goscriptStatic35()), desc(v)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("idx neg", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Index(-1), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("idx arrneg", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.interfaceValue($.arrayValue([1]), "[1]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 1))) as reflect.Value).Index(1), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("idx strneg", $.functionValue((): any => {
		return $.structInterfaceValue((V!("a") as reflect.Value).Index(1), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr arr len", $.functionValue((): any => {
		let a = $.varRef($.arrayValue(new globalThis.Array<number>(3).fill(0)))
		return (fmt.Sprint($.basicInterfaceValue((V!($.interfaceValue(a, "*[3]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)))) as reflect.Value).Len(), "int"), $.basicInterfaceValue((V!($.interfaceValue(a, "*[3]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)))) as reflect.Value).Cap(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr len", $.functionValue((): any => {
		let a = $.varRef(1)
		return $.basicInterfaceValue((V!($.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("nil arr ptr len", $.functionValue((): any => {
		let a: $.VarRef<number[]> | null = null! as $.VarRef<number[]> | null
		return $.basicInterfaceValue((V!($.interfaceValue(a, "*[3]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3)))) as reflect.Value).Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan", $.functionValue(async (): globalThis.Promise<any> => {
		let c = reflect.MakeChan($.pointerValueOrNil(T(__goscriptStatic34()))!, 2)
		await c.Send((V!($.basicInterfaceValue(3, "int")) as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue(c.Len(), "int"), $.basicInterfaceValue(c.Cap(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan neg", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeChan($.pointerValueOrNil(T(__goscriptStatic34()))!, -2), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan dir", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeChan($.pointerValueOrNil(T(__goscriptStatic42()))!, 2), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan not", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MakeChan($.pointerValueOrNil(T(__goscriptStatic5()))!, 2), "reflect.Value", __goscriptStatic35())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	await testZero()
	await testSetZeroFields()
	await testSetters()
	await testSlices()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({String: (receiver: any) => (reflect.Kind_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("uint", "reflect.Kind"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("bool"), zero: () => false }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("uintptr"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3), zero: () => $.arrayValue(new Uint8Array(3)) }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), zero: () => $.arrayValue(new globalThis.Array<string>(2).fill("")) }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0), zero: () => $.arrayValue(new globalThis.Array<number>(0).fill(0)) }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.P"), zero: () => null }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.P", zero: () => new P(true) }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int", "main.MyInt"), zero: () => 0 }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("string", "main.MyStr"), zero: () => "" }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes"), zero: () => null }})
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.MyMap", zero: () => null }})
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.MyArr", zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Num", zero: () => new Num(true), methods: {String: (receiver: any) => $.pointerValue(receiver).String()} }})
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [1], 8, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [2], 32, true), /* @__PURE__ */ $.structField("pv", /* @__PURE__ */ $.basicType("int"), [3], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_set_and_make" })]), zero: () => new G(true, 0, undefined, undefined, 0) }})
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, zero: () => $.anonymousStructValue({"A": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }) }})
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)] }, 2), zero: () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.anonymousStructValue({"A": null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)] })), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)] }, 2)) }})
}

var __goscriptStatic31$value: any
function __goscriptStatic31(): any {
	return __goscriptStatic31$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic32$value: any
function __goscriptStatic32(): any {
	return __goscriptStatic32$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "error", zero: () => null, methods: {Error: (receiver: any) => receiver.Error()} }})
}

var __goscriptStatic33$value: any
function __goscriptStatic33(): any {
	return __goscriptStatic33$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic34$value: any
function __goscriptStatic34(): any {
	return __goscriptStatic34$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), zero: () => null }})
}

var __goscriptStatic35$value: any
function __goscriptStatic35(): any {
	return __goscriptStatic35$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic36$value: any
function __goscriptStatic36(): any {
	return __goscriptStatic36$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("reflect.MapIter"), "reflect.MapIter", () => [$.methodSignature("Key", [], ["reflect.Value"], true), $.methodSignature("Next", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Reset", [["v", "reflect.Value"]], [], true), $.methodSignature("Value", [], ["reflect.Value"], true)]))
}

var __goscriptStatic37$value: any
function __goscriptStatic37(): any {
	return __goscriptStatic37$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl"), zero: () => null }})
}

var __goscriptStatic38$value: any
function __goscriptStatic38(): any {
	return __goscriptStatic38$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType("main.P"), zero: () => null }})
}

var __goscriptStatic39$value: any
function __goscriptStatic39(): any {
	return __goscriptStatic39$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), zero: () => null }})
}

var __goscriptStatic40$value: any
function __goscriptStatic40(): any {
	return __goscriptStatic40$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), zero: () => null }})
}

var __goscriptStatic41$value: any
function __goscriptStatic41(): any {
	return __goscriptStatic41$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic42$value: any
function __goscriptStatic42(): any {
	return __goscriptStatic42$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"), zero: () => null }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
