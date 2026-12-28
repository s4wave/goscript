// Generated file based on reflect_map_ops.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as sort from "@goscript/sort/index.js"
import * as strings from "@goscript/strings/index.js"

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
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("string"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" })]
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
		() => [/* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("bool"), [0], 0, true), /* @__PURE__ */ $.structField("I", /* @__PURE__ */ $.basicType("int"), [1], 8, true), /* @__PURE__ */ $.structField("I8", /* @__PURE__ */ $.basicType("int8"), [2], 16, true), /* @__PURE__ */ $.structField("I64", /* @__PURE__ */ $.basicType("int64"), [3], 24, true), /* @__PURE__ */ $.structField("U", /* @__PURE__ */ $.basicType("uint"), [4], 32, true), /* @__PURE__ */ $.structField("U64", /* @__PURE__ */ $.basicType("uint64"), [5], 40, true), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [6], 48, true), /* @__PURE__ */ $.structField("F32", /* @__PURE__ */ $.basicType("float32"), [7], 56, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("complex128"), [8], 64, true), /* @__PURE__ */ $.structField("Str", /* @__PURE__ */ $.basicType("string"), [9], 80, true), /* @__PURE__ */ $.structField("Bs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [10], 96, true), /* @__PURE__ */ $.structField("Sl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [11], 120, true), /* @__PURE__ */ $.structField("Arr", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3), [12], 144, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [13], 168, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [14], 176, true), /* @__PURE__ */ $.structField("V", "main.P", [15], 184, true), /* @__PURE__ */ $.structField("E", { kind: $.TypeKind.Interface, methods: [] }, [16], 192, true), /* @__PURE__ */ $.structField("Er", "error", [17], 208, true), /* @__PURE__ */ $.structField("Fn", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [18], 224, true), /* @__PURE__ */ $.structField("Ch", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [19], 232, true), /* @__PURE__ */ $.structField("priv", /* @__PURE__ */ $.basicType("int"), [20], 240, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" }), /* @__PURE__ */ $.structField("ps", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [21], 248, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" }), /* @__PURE__ */ $.structField("pm", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [22], 272, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" }), /* @__PURE__ */ $.structField("In", "main.In", [23], 280, true, { anonymous: true })]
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
		() => [/* @__PURE__ */ $.structField("V", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), [1], 0, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }), [2], 0, true), /* @__PURE__ */ $.structField("pv", { kind: $.TypeKind.Interface, methods: [] }, [3], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" })]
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

export function full(): S | $.VarRef<S> | null {
	return (() => { const __goscriptLiteralField0 = fmt.Errorf("e"); return new S(false, true, 1, 2, 3n, 4, 5n, 1.5, 2.5, $.complex(1, 2), "s", new Uint8Array([97, 98]), $.arrayToSlice<number>([1, 2, 3]), $.arrayValue([1, 2, 3]), $.makeMap<string, number>([["a", 1]]), new P(false, 1, 2), new P(true, 3, 4), $.basicInterfaceValue(7, "int"), __goscriptLiteralField0, $.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.makeChannel<number>(0, 0, "both"), 9, $.arrayToSlice<number>([4]), $.makeMap<string, number>([["z", 26]]), new In(true, 5, "b")) })()
}

export function keys(m: reflect.Value): string {
	let r: $.Slice<string> = null! as $.Slice<string>
	let it = m.MapRange()
	while ((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))) {
		r = $.appendOne(r, (fmt.Sprint($.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Key() : reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4()), "=", $.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4())) as string))
	}
	sort.Strings(r)
	return strings.Join(r, ",")
}

export function testMaps(): void {
	_try("mk", $.functionValue((): any => {
		return desc(reflect.MakeMap($.pointerValueOrNil(T(__goscriptStatic5()))!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("mk size", $.functionValue((): any => {
		return desc(reflect.MakeMapWithSize($.pointerValueOrNil(T(__goscriptStatic6()))!, 10))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("mk size neg", $.functionValue((): any => {
		return desc(reflect.MakeMapWithSize($.pointerValueOrNil(T(__goscriptStatic6()))!, -10))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("mk bad", $.functionValue((): any => {
		return desc(reflect.MakeMap($.pointerValueOrNil(T(__goscriptStatic7()))!))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set", $.functionValue((): any => {
		let m = reflect.MakeMap($.pointerValueOrNil(T(__goscriptStatic8()))!)
		m.SetMapIndex((V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value), (V!("a") as reflect.Value))
		m.SetMapIndex((V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value), (V!("b") as reflect.Value))
		m.SetMapIndex((V!($.structInterfaceValue(new P(true, 1, 3), "main.P", "main.P")) as reflect.Value), (V!("c") as reflect.Value))
		return (fmt.Sprint(keys(m), $.mapGet<P, string, string>($.mustTypeAssert<globalThis.Map<P, string> | null>(m.Interface(), /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("string"))), new P(true, 1, 2), "")[0]) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("del", $.functionValue((): any => {
		let m = $.makeMap<P, string>([[new P(true, 1, 2), "x"], [new P(true, 3, 4), "y"]])
		void (V!($.interfaceValue(m, "map[main.P]string", /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("string")))) as reflect.Value).SetMapIndex((V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value), $.markAsStructValue(new reflect.Value()))
		void (V!($.interfaceValue(m, "map[main.P]string", /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("string")))) as reflect.Value).SetMapIndex((V!($.structInterfaceValue(new P(true, 9, 2), "main.P", "main.P")) as reflect.Value), $.markAsStructValue(new reflect.Value()))
		return $.interfaceValue(m, "map[main.P]string", /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("string")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("del arr", $.functionValue((): any => {
		let m = $.makeMap<number[], string>([[$.arrayValue([1, 2]), "x"], [$.arrayValue([3, 4]), "y"]])
		void (V!($.interfaceValue(m, "map[[2]int]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), /* @__PURE__ */ $.basicType("string")))) as reflect.Value).SetMapIndex((V!($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) as reflect.Value), $.markAsStructValue(new reflect.Value()))
		return $.interfaceValue(m, "map[[2]int]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), /* @__PURE__ */ $.basicType("string")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("del iface", $.functionValue((): any => {
		let m = $.makeMap<any, string>([[$.basicInterfaceValue(1, "int"), "x"], ["1", "y"], [$.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"), "z"], [$.namedValueInterfaceValue<any>(1, "main.MyInt", {}, /* @__PURE__ */ $.basicType("int", "main.MyInt")), "w"]])
		void (V!($.interfaceValue(m, "map[interface{}]string", /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("string")))) as reflect.Value).SetMapIndex((V!($.basicInterfaceValue(1, "int")) as reflect.Value), $.markAsStructValue(new reflect.Value()))
		void (V!($.interfaceValue(m, "map[interface{}]string", /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("string")))) as reflect.Value).SetMapIndex((V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value), $.markAsStructValue(new reflect.Value()))
		return (fmt.Sprint($.basicInterfaceValue($.len(m), "int"), $.mapGet<any, string, string>(m, "1", "")[0], $.mapGet<any, string, string>(m, $.namedValueInterfaceValue<any>(1, "main.MyInt", {}, /* @__PURE__ */ $.basicType("int", "main.MyInt")), "")[0]) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil set", $.functionValue((): any => {
		let m: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
		void (V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!("a") as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil del", $.functionValue((): any => {
		let m: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
		void (V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!("a") as reflect.Value), $.markAsStructValue(new reflect.Value()))
		return m == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil idx", $.functionValue((): any => {
		let m: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
		return desc((V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapIndex((V!("a") as reflect.Value)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil range", $.functionValue((): any => {
		let m: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
		return keys((V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nil keys", $.functionValue((): any => {
		let m: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
		return (V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapKeys() == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("empty keys", $.functionValue((): any => {
		let m = $.makeMap<string, number>([])
		return (V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapKeys() == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("bad key", $.functionValue((): any => {
		let m = $.makeMap<string, number>([])
		void (V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!($.basicInterfaceValue(1, "int")) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("bad val", $.functionValue((): any => {
		let m = $.makeMap<string, number>([])
		void (V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!("a") as reflect.Value), (V!("b") as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("bad idx", $.functionValue((): any => {
		let m = $.makeMap<string, number>([])
		return desc((V!($.interfaceValue(m, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapIndex((V!($.basicInterfaceValue(1, "int")) as reflect.Value)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("named key", $.functionValue((): any => {
		let m = $.makeMap<MyStr, number>([["a", 1]])
		return desc((V!($.interfaceValue(m, "map[main.MyStr]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string", "main.MyStr"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapIndex((V!("a") as reflect.Value)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("named key2", $.functionValue((): any => {
		let m = $.makeMap<MyStr, number>([["a", 1]])
		return desc((V!($.interfaceValue(m, "map[main.MyStr]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string", "main.MyStr"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapIndex((V!($.namedValueInterfaceValue<any>("a", "main.MyStr", {}, /* @__PURE__ */ $.basicType("string", "main.MyStr"))) as reflect.Value)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iface val", $.functionValue((): any => {
		let m = $.makeMap<string, any>([])
		void (V!($.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).SetMapIndex((V!("a") as reflect.Value), (V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value))
		void (V!($.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).SetMapIndex((V!("b") as reflect.Value), (V!($.basicInterfaceValue(3, "int")) as reflect.Value))
		void (V!($.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).SetMapIndex((V!("n") as reflect.Value), reflect.Zero($.pointerValueOrNil(T(__goscriptStatic9()))!))
		let x = (V!($.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).MapIndex((V!("a") as reflect.Value))
		let n = (V!($.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).MapIndex((V!("n") as reflect.Value))
		return (fmt.Sprintf("%v %s %s %s", $.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })), desc(x), desc(x.Elem()), desc(n)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("struct val copy", $.functionValue((): any => {
		let m = $.makeMap<string, P>([["a", new P(true, 1, 2)]])
		let v = (V!($.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).MapIndex((V!("a") as reflect.Value))
		let p = ($.mustTypeAssert<P>(v.Interface(), "main.P")).clone()
		p.X = 5
		return (fmt.Sprint($.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P")), v.CanSet(), v.Field(0).CanSet()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("struct set copy", $.functionValue((): any => {
		let m = $.makeMap<string, P>([])
		let p = $.varRef(new P(true, 1, 2))
		void (V!($.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).SetMapIndex((V!("a") as reflect.Value), (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Elem())
		p.value.X = 7
		return $.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unhash", $.functionValue((): any => {
		let m = $.makeMap<any, number>([])
		void (V!($.interfaceValue(m, "map[interface{}]int", /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unhash idx", $.functionValue((): any => {
		let m = $.makeMap<any, number>([[$.basicInterfaceValue(1, "int"), 1]])
		return desc((V!($.interfaceValue(m, "map[interface{}]int", /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapIndex((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range val", $.functionValue((): any => {
		let m = $.makeMap<MyStr, MyInt>([["a", 1]])
		let it = (V!($.interfaceValue(m, "map[main.MyStr]main.MyInt", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string", "main.MyStr"), /* @__PURE__ */ $.basicType("int", "main.MyInt")))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		return desc((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Key() : reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>(it)))) + desc((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(it))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range before", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>((V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange())), "reflect.Value", __goscriptStatic4())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range before v", $.functionValue((): any => {
		return $.structInterfaceValue(reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>((V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange())), "reflect.Value", __goscriptStatic4())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range after", $.functionValue((): any => {
		let it = (V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		return $.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Key() : reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range after v", $.functionValue((): any => {
		let it = (V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		return $.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range after n", $.functionValue((): any => {
		let it = (V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		return (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range zero", $.functionValue((): any => {
		let it = new reflect.MapIter()
		return (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range reset", $.functionValue((): any => {
		let it = (V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		reflect.MapIter.prototype.Reset.call($.pointerValue<reflect.MapIter>(it), (V!($.interfaceValue($.makeMap<number, number>([[2, 3]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value))
		let a = (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		let r = (fmt.Sprint(a, $.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Key() : reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4()), $.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4())) as string)
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Reset($.markAsStructValue(new reflect.Value())) : reflect.MapIter.prototype.Reset.call($.pointerValue<reflect.MapIter>(it), $.markAsStructValue(new reflect.Value())))
		return r
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range reset bad", $.functionValue((): any => {
		let it = (V!($.interfaceValue($.makeMap<number, number>([[1, 1]]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Reset((V!($.basicInterfaceValue(1, "int")) as reflect.Value)) : reflect.MapIter.prototype.Reset.call($.pointerValue<reflect.MapIter>(it), (V!($.basicInterfaceValue(1, "int")) as reflect.Value)))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("range del", $.functionValue((): any => {
		let m = $.makeMap<number, number>([[1, 1], [2, 2], [3, 3]])
		let n = 0
		for (let it = (V!($.interfaceValue(m, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapRange(); (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it))); ) {
			n++
			$.clear(m)
		}
		return $.basicInterfaceValue(n, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iterkey", $.functionValue((): any => {
		let m = $.makeMap<string, P>([["a", new P(true, 1, 2)]])
		let k = $.varRef("")
		let p: $.VarRef<P> = $.varRef(new P(true))
		let it = (V!($.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		void (V!($.interfaceValue(k, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Elem().SetIterKey(it)
		void (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Elem().SetIterValue(it)
		p.value.X = 6
		return (fmt.Sprint(k.value, $.structInterfaceValue((p.value).clone(), "main.P", "main.P"), $.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iterkey iface", $.functionValue((): any => {
		let m = $.makeMap<string, P>([["a", new P(true, 1, 2)]])
		let k: $.VarRef<any> = $.varRef(null! as any)
		let v: $.VarRef<any> = $.varRef(null! as any)
		let it = (V!($.interfaceValue(m, "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		void (V!($.interfaceValue(k, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().SetIterKey(it)
		void (V!($.interfaceValue(v, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().SetIterValue(it)
		return (fmt.Sprintf("%#v %#v", k.value, v.value) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iterkey bad", $.functionValue((): any => {
		let k = $.varRef(0)
		let it = (V!($.interfaceValue($.makeMap<string, P>([["a", new P(true, 1, 2)]]), "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		void (V!($.interfaceValue(k, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Elem().SetIterKey(it)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iterkey before", $.functionValue((): any => {
		let k = $.varRef("")
		let it = (V!($.interfaceValue($.makeMap<string, P>([["a", new P(true, 1, 2)]]), "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).MapRange()
		void (V!($.interfaceValue(k, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Elem().SetIterKey(it)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("iterval before", $.functionValue((): any => {
		let k: $.VarRef<P> = $.varRef(new P(true))
		let it = (V!($.interfaceValue($.makeMap<string, P>([["a", new P(true, 1, 2)]]), "map[string]main.P", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.P"))) as reflect.Value).MapRange()
		void (V!($.interfaceValue(k, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Elem().SetIterValue(it)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	let s = full()
	_try("unexp map get", $.functionValue((): any => {
		let v = (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("pm").MapIndex((V!("z") as reflect.Value))
		return (fmt.Sprint($.structInterfaceValue(v, "reflect.Value", __goscriptStatic4()), v.CanInterface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unexp map set", $.functionValue((): any => {
		void (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("pm").SetMapIndex((V!("z") as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unexp map range", $.functionValue((): any => {
		let it = (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("pm").MapRange()
		void (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(it)))
		return (fmt.Sprint($.structInterfaceValue((it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Key() : reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>(it))), "reflect.Value", __goscriptStatic4()), (it !== null && (it as any).__isVarRef !== true && (it as any).__goValue === undefined ? ((it as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(it))).CanInterface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unexp key", $.functionValue((): any => {
		void (V!($.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("priv"), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("unexp val", $.functionValue((): any => {
		void (V!($.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!($.basicInterfaceValue(1, "int")) as reflect.Value), (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("priv"))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("nan", $.functionValue((): any => {
		let m = $.makeMap<number, number>([])
		let n = 0.0
		void (V!($.interfaceValue(m, "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!($.basicInterfaceValue(n / n, "float64")) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		void (V!($.interfaceValue(m, "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).SetMapIndex((V!($.basicInterfaceValue(n / n, "float64")) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return (fmt.Sprint($.basicInterfaceValue($.len(m), "int"), (V!($.interfaceValue(m, "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapIndex((V!($.basicInterfaceValue(n / n, "float64")) as reflect.Value)).IsValid(), $.basicInterfaceValue($.sliceLen((V!($.interfaceValue(m, "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).MapKeys()), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("generic bad", $.functionValue((): any => {
		let g = new G(false, "", undefined, undefined, "")
		void (V!($.interfaceValue(g, "*main.G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[main.MyStr]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("string", "main.MyStr"), [0], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string", "main.MyStr")), [1], 16, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string", "main.MyStr")), [2], 40, true), /* @__PURE__ */ $.structField("pv", /* @__PURE__ */ $.basicType("string", "main.MyStr"), [3], 48, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" })])))) as reflect.Value).Elem().Field(0).Set((V!("x") as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("generic unexp", $.functionValue((): any => {
		let g = new G(false, "", undefined, undefined, "")
		void (V!($.interfaceValue(g, "*main.G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[main.MyStr]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("string", "main.MyStr"), [0], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string", "main.MyStr")), [1], 16, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string", "main.MyStr")), [2], 40, true), /* @__PURE__ */ $.structField("pv", /* @__PURE__ */ $.basicType("string", "main.MyStr"), [3], 48, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_map_ops" })])))) as reflect.Value).Elem().Field(3).SetString("x")
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set iface", $.functionValue((): any => {
		let e: $.VarRef<any> = $.varRef(null! as any)
		void (V!($.interfaceValue(e, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().Set((V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value))
		let er: $.VarRef<$.GoError> = $.varRef(null! as $.GoError)
		void (V!($.interfaceValue(er, "*error", /* @__PURE__ */ $.pointerType("error"))) as reflect.Value).Elem().Set((V!((fmt.Errorf("q") as any)) as reflect.Value))
		return (fmt.Sprintf("%#v %v", e.value, (er.value as any)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set iface bad", $.functionValue((): any => {
		let er: $.VarRef<$.GoError> = $.varRef(null! as $.GoError)
		void (V!($.interfaceValue(er, "*error", /* @__PURE__ */ $.pointerType("error"))) as reflect.Value).Elem().Set((V!($.basicInterfaceValue(1, "int")) as reflect.Value))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set struct", $.functionValue((): any => {
		let a = $.varRef(new P(true, 1, 2))
		let b = new P(true, 3, 4)
		let q = a
		void (V!($.interfaceValue(a, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Elem().Set((V!($.structInterfaceValue((b).clone(), "main.P", "main.P")) as reflect.Value))
		b.X = 9
		return (fmt.Sprint($.structInterfaceValue((a.value).clone(), "main.P", "main.P"), $.structInterfaceValue(($.pointerValue<P>(q)).clone(), "main.P", "main.P"), $.structInterfaceValue((b).clone(), "main.P", "main.P")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set arr", $.functionValue((): any => {
		let a = $.varRef($.arrayValue([1, 2]))
		let b = $.arrayValue([3, 4])
		let q = $.goSlice(a.value, undefined, undefined)
		void (V!($.interfaceValue(a, "*[2]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)))) as reflect.Value).Elem().Set((V!($.interfaceValue($.cloneArrayValue(b), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) as reflect.Value))
		b[0] = 9
		return (fmt.Sprint($.interfaceValue($.cloneArrayValue(a.value), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), $.interfaceValue(q, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.cloneArrayValue(b), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set anon", $.functionValue((): any => {
		let a = $.varRef($.anonymousStructValue({X: (0 as number), Y: (0 as number)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }))
		void (V!($.interfaceValue(a, "*struct{X int32; Y int32}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }))) as reflect.Value).Elem().Set((V!($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")) as reflect.Value))
		return $.interfaceValue($.markAsStructValue($.cloneStructValue(a.value)), "struct{X int32; Y int32}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] })
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set named slice", $.functionValue((): any => {
		let a: $.VarRef<MySl> = $.varRef(null! as MySl)
		void (V!($.interfaceValue(a, "*main.MySl", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl")))) as reflect.Value).Elem().Set((V!($.interfaceValue($.arrayToSlice<MyInt>([1]), "[]main.MyInt", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt")))) as reflect.Value))
		return (fmt.Sprintf("%#v", $.interfaceValue(a.value, "main.MySl", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int", "main.MyInt"), "main.MySl"))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("set unexp src", $.functionValue((): any => {
		let x = $.varRef(0)
		void (V!($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Elem().Set((V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("priv"))
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	testMaps()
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
	return __goscriptStatic4$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.MyMap", zero: () => null }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("string")), zero: () => null }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
