// Generated file based on reflect_equal_values.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as time from "@goscript/time/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type MyInt = number

$.registerNamedValueType(
	"main.MyInt",
	{M: (receiver: any) => (MyInt_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("M")]
);

$.registerNamedValueType(
	"*main.MyInt",
	{M: (receiver: any) => (MyInt_M as any)($.pointerValue(receiver))},
	[$.methodSignature("M")]
);

export type MyInt2 = number

export type MyStr = string

$.registerNamedValueType(
	"main.MyStr",
	{String: (receiver: any) => (MyStr_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.MyStr",
	{String: (receiver: any) => (MyStr_String as any)($.pointerValue(receiver))},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

export type MyBytes = $.Slice<number>

$.registerNamedType("main.MyBytes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")));

export type MyRunes = $.Slice<number>

$.registerNamedType("main.MyRunes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")));

export type MyB = number

export type MyBs = $.Slice<MyB>

$.registerNamedType("main.MyBs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB")));

export type MyArr = number[]

$.registerNamedType("main.MyArr", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2));

export type MyMap = globalThis.Map<string, number> | null

$.registerNamedType("main.MyMap", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")));

export type MyFn = ((_p0: number) => string | globalThis.Promise<string>) | null

export type MyCh = $.Channel<number> | null

export type MyPP = P | $.VarRef<P> | null

export type IfA = {
	M(): void
}

$.registerInterfaceType(
	"main.IfA",
	null,
	() => [$.methodSignature("M")]
);

export type IfB = {
	M(): void
	N(): number
}

$.registerInterfaceType(
	"main.IfB",
	null,
	() => [$.methodSignature("M"), $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("int")])]
);

export type IfU = {
	m(): void
}

$.registerInterfaceType(
	"main.IfU",
	null,
	() => [$.methodSignature("m")]
);

export type Slf = $.Slice<any>

$.registerNamedType("main.Slf", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }));

export type Mp = globalThis.Map<string, Mp> | null

$.registerNamedType("main.Mp", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "main.Mp"));

export type Pr = $.VarRef<any> | null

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

	public M(): void {
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		() => [$.methodSignature("M", [], [], true)],
		P,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)]
	)
}

export class Q {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Q {
		return new Q(true, this.X, this.Y)
	}

	public __goscriptAssign(source: Q): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	public M(): void {
	}

	public N(): number {
		return 4
	}

	public O(): void {
	}

	public m(): void {
	}

	static __typeInfo = $.registerStructType(
		"main.Q",
		() => new Q(),
		() => [$.methodSignature("M"), $.methodSignature("N", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("O", [], [], true), $.methodSignature("m")],
		Q,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)]
	)
}

export class PT {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): PT {
		return new PT(true, this.X, this.Y)
	}

	public __goscriptAssign(source: PT): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.PT",
		() => new PT(),
		[],
		PT,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true, { tag: "json:\"x\"" }), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)]
	)
}

export class MyErr {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): MyErr {
		return new MyErr(true, this.s)
	}

	public __goscriptAssign(source: MyErr): this {
		this.s = source.s
		return this
	}

	public Error(): string {
		return "myerr"
	}

	static __typeInfo = $.registerStructType(
		"main.MyErr",
		() => new MyErr(),
		() => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])],
		MyErr,
		() => [/* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })]
	)
}

export class G {
	public declare V: any

	constructor(__goscriptValue?: boolean, V$?: any) {
		this.V = V$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.V)))
	}

	public __goscriptAssign(source: G): this {
		this.V = $.assignFieldValue(this.V, source.V)
		return this
	}

	public M(__typeArgs: $.GenericTypeArgs | undefined): void {
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		() => [$.methodSignature("M")],
		G,
		() => [/* @__PURE__ */ $.structField("V", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)]
	)
}

export class Rec {
	public declare N: number

	public declare Next: Rec | $.VarRef<Rec> | null

	constructor(__goscriptValue?: boolean, N$?: number, Next$?: Rec | $.VarRef<Rec> | null) {
		this.N = N$ ?? 0
		this.Next = Next$ ?? (null! as Rec | $.VarRef<Rec> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Rec {
		return new Rec(true, this.N, this.Next)
	}

	public __goscriptAssign(source: Rec): this {
		this.N = source.N
		this.Next = source.Next
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Rec",
		() => new Rec(),
		[],
		Rec,
		() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Next", /* @__PURE__ */ $.pointerType("main.Rec"), [1], 8, true)]
	)
}

export class Unexp {
	public declare a: number

	public declare b: $.Slice<number>

	public declare c: globalThis.Map<string, number> | null

	public declare d: any

	public declare e: P | $.VarRef<P> | null

	public declare f: (() => void) | null

	constructor(__goscriptValue?: boolean, a$?: number, b$?: $.Slice<number>, c$?: globalThis.Map<string, number> | null, d$?: any, e$?: P | $.VarRef<P> | null, f$?: (() => void) | null) {
		this.a = a$ ?? 0
		this.b = b$ ?? (null! as $.Slice<number>)
		this.c = c$ ?? (null! as globalThis.Map<string, number> | null)
		this.d = d$ ?? (null! as any)
		this.e = e$ ?? (null! as P | $.VarRef<P> | null)
		this.f = f$ ?? (null! as (() => void) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Unexp {
		return new Unexp(true, this.a, this.b, this.c, this.d, this.e, this.f)
	}

	public __goscriptAssign(source: Unexp): this {
		this.a = source.a
		this.b = source.b
		this.c = source.c
		this.d = $.assignFieldValue(this.d, source.d)
		this.e = source.e
		this.f = source.f
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Unexp",
		() => new Unexp(),
		[],
		Unexp,
		() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("c", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("d", { kind: $.TypeKind.Interface, methods: [] }, [3], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("e", /* @__PURE__ */ $.pointerType("main.P"), [4], 56, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [5], 64, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })]
	)
}

export class NC {
	public declare F: (() => void) | null

	constructor(__goscriptValue?: boolean, F$?: (() => void) | null) {
		this.F = F$ ?? (null! as (() => void) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): NC {
		return new NC(true, this.F)
	}

	public __goscriptAssign(source: NC): this {
		this.F = source.F
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.NC",
		() => new NC(),
		[],
		NC,
		() => [/* @__PURE__ */ $.structField("F", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [0], 0, true)]
	)
}

export class NCB {
	public declare _blank0: ((() => void) | null)[]

	constructor(__goscriptValue?: boolean, _blank0$?: ((() => void) | null)[]) {
		this._blank0 = _blank0$ ?? $.arrayValue(new globalThis.Array<(() => void) | null>(0).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): NCB {
		return new NCB(true, $.cloneArrayValue(this._blank0, __goscriptStatic0()))
	}

	public __goscriptAssign(source: NCB): this {
		this._blank0 = $.assignFieldValue(this._blank0, source._blank0, __goscriptStatic0())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.NCB",
		() => new NCB(),
		[],
		NCB,
		() => [/* @__PURE__ */ $.structField("_", /* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 0), [0], 0, false, { key: "_blank0", pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })]
	)
}

export class Emb {
	public declare P: P

	public declare Rec: Rec | $.VarRef<Rec> | null

	constructor(__goscriptValue?: boolean, P$?: P, Rec$?: Rec | $.VarRef<Rec> | null) {
		this.P = P$ ?? new P(true)
		this.Rec = Rec$ ?? (null! as Rec | $.VarRef<Rec> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Emb {
		return new Emb(true, this.P.clone(), this.Rec)
	}

	public __goscriptAssign(source: Emb): this {
		this.P.__goscriptAssign(source.P)
		this.Rec = source.Rec
		return this
	}

	public M(): any {
		return P.prototype.M.call($.fieldRef(this, "P"))
	}

	static __typeInfo = $.registerStructType(
		"main.Emb",
		() => new Emb(),
		() => [$.methodSignature("M", [], [], true)],
		Emb,
		() => [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Rec", /* @__PURE__ */ $.pointerType("main.Rec"), [1], 8, true, { anonymous: true })]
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

export function MyInt_M(recv: MyInt): void {
}

export function MyStr_String(m: MyStr): string {
	return "S:" + m
}

export let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf

export function __goscript_set_V(__goscriptValue: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null): void {
	V = __goscriptValue
}

export function T(__typeArgs: $.GenericTypeArgs | undefined): reflect.Type | null {
	return reflect.TypeFor({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["A"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

export function values(): $.Slice<reflect.Value> {
	let p = new P(false, 1, 2)
	let np: P | $.VarRef<P> | null = null! as P | $.VarRef<P> | null
	let ns: $.Slice<number> = null! as $.Slice<number>
	let nm: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
	let nf: (() => void) | null = null! as (() => void) | null
	let a: $.VarRef<$.Slice<number>> = $.varRef($.arrayToSlice<number>([1, 2, 3]))
	let ei: $.VarRef<any> = $.varRef($.basicInterfaceValue(5, "int"))
	let en: $.VarRef<any> = $.varRef(null! as any)
	let er: $.VarRef<$.GoError> = $.varRef($.structInterfaceValue<$.GoError>(new MyErr(true, "x"), "main.MyErr", "main.MyErr"))
	return $.arrayToSlice<reflect.Value>([$.markAsStructValue(new reflect.Value()), (V!(true) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value), (V!($.basicInterfaceValue(1, "int8")) as reflect.Value), (V!($.basicInterfaceValue(1n, "int64")) as reflect.Value), (V!($.basicInterfaceValue(1, "uint8")) as reflect.Value), (V!($.basicInterfaceValue(1n, "uint64")) as reflect.Value), (V!($.basicInterfaceValue(1, "uintptr")) as reflect.Value), (V!($.basicInterfaceValue(1.5, "float32")) as reflect.Value), (V!($.basicInterfaceValue(1.5, "float64")) as reflect.Value), (V!($.basicInterfaceValue(2.5, "float64")) as reflect.Value), (V!($.basicInterfaceValue(-3.7, "float64")) as reflect.Value), (V!($.basicInterfaceValue($.complex(1, 2), "complex128")) as reflect.Value), (V!($.basicInterfaceValue($.complex(1, 2), "complex64")) as reflect.Value), (V!("ab") as reflect.Value), (V!("\xc3\xa9") as reflect.Value), (V!(__goscriptStatic4()) as reflect.Value), (V!(__goscriptStatic8()) as reflect.Value), (V!($.basicInterfaceValue(65, "int")) as reflect.Value), (V!($.interfaceValue(new Uint8Array([97, 98]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value), (V!($.interfaceValue(new Uint8Array([97, 98]), "main.MyBytes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes"))) as reflect.Value), (V!($.interfaceValue($.stringToRunes("\xc3\xa9"), "[]rune", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")))) as reflect.Value), (V!($.interfaceValue(new Uint8Array([97]) as $.Slice<MyB>, "[]main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB")))) as reflect.Value), (V!($.interfaceValue(a.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(ns, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) as reflect.Value), (V!($.interfaceValue($.arrayValue([1, 2]), "main.MyArr", "main.MyArr")) as reflect.Value), (V!($.interfaceValue($.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))) as reflect.Value), (V!($.interfaceValue($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue(1, "int")]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))) as reflect.Value), (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value), (V!($.structInterfaceValue(($.pointerValue<P>(p)).clone(), "main.P", "main.P")) as reflect.Value), (V!($.interfaceValue(np, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value), (V!($.interfaceValue(nm, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.makeMap<string, number>([["a", 1]]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(nf, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value), (V!($.interfaceValue($.functionValue((_p0: number): string => {
		return ""
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)), "func(int) string", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))) as reflect.Value), (V!($.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value), (V!($.interfaceValue(ei, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem(), (V!($.interfaceValue(en, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem(), (V!($.interfaceValue(er, "*error", /* @__PURE__ */ $.pointerType("error"))) as reflect.Value).Elem(), (V!($.structInterfaceValue(new PT(true, 1, 2), "main.PT", "main.PT")) as reflect.Value), (V!($.structInterfaceValue(new Q(true, 1, 2), "main.Q", "main.Q")) as reflect.Value), (V!($.interfaceValue($.anonymousStructValue({X: 1, Y: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }), "struct{X int32; Y int32}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] })) as reflect.Value), (V!($.namedValueInterfaceValue<any>($.genericInstance(new G(true, 4), __goscriptStatic10), "main.G", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic7())) as reflect.Value), (V!($.basicInterfaceValue<any>((p as any), "unsafe.Pointer")) as reflect.Value), (V!($.structInterfaceValue(new Unexp(true, 1), "main.Unexp", "main.Unexp")) as reflect.Value), (V!($.structInterfaceValue(new NC(true), "main.NC", "main.NC")) as reflect.Value), (V!($.structInterfaceValue(new MyErr(true, "x"), "main.MyErr", "main.MyErr")) as reflect.Value), (V!(__goscriptStatic16()) as reflect.Value), (V!($.interfaceValue(a, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value), (V!($.basicInterfaceValue(1099511627776n, "int64")) as reflect.Value), (V!($.basicInterfaceValue(18446744073709551615n, "uint64")) as reflect.Value), (V!($.basicInterfaceValue(-1, "int")) as reflect.Value)])
}

export function testEqual(): void {
	let vs = values()
	let ws = values()
	for (let __goscriptRangeTarget1 = vs, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let v = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as reflect.Value)
		_try((fmt.Sprint("comparable ", $.basicInterfaceValue(i, "int")) as string), $.functionValue((): any => {
			return v.Comparable()
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		for (let __goscriptRangeTarget0 = ws, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), j = 0; j < __goscriptRangeWindow1.length; j++) {
			let w = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + j] as reflect.Value)
			if ((i != j) && (((i + j) % 3) != 0)) {
				continue
			}
			_try((fmt.Sprint("eq ", $.basicInterfaceValue(i, "int"), " ", $.basicInterfaceValue(j, "int")) as string), $.functionValue((): any => {
				return v.Equal(w)
			}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		}
	}
	for (let __goscriptRangeTarget2 = $.arrayToSlice<number>([29, 36, 49, 44]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let i = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as number)
		_try((fmt.Sprint("same ", $.basicInterfaceValue(i, "int")) as string), $.functionValue((): any => {
			return $.plainSliceIndex(vs!, i).Equal($.plainSliceIndex(vs!, i))
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
	_try("eq iface", $.functionValue((): any => {
		let a: $.VarRef<any> = $.varRef($.basicInterfaceValue(1, "int"))
		let b: $.VarRef<any> = $.varRef($.basicInterfaceValue(1, "int"))
		return (V!($.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().Equal((V!($.interfaceValue(b, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq iface2", $.functionValue((): any => {
		let a: $.VarRef<any> = $.varRef($.basicInterfaceValue(1, "int"))
		let b: $.VarRef<any> = $.varRef($.basicInterfaceValue(1, "int8"))
		return (V!($.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().Equal((V!($.interfaceValue(b, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq iface val", $.functionValue((): any => {
		let a: $.VarRef<any> = $.varRef($.basicInterfaceValue(1, "int"))
		return (V!($.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().Equal((V!($.basicInterfaceValue(1, "int")) as reflect.Value))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq blank", $.functionValue((): any => {
		return (V!($.structInterfaceValue(new NCB(true), "main.NCB", "main.NCB")) as reflect.Value).Equal((V!($.structInterfaceValue(new NCB(true), "main.NCB", "main.NCB")) as reflect.Value))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq nested", $.functionValue((): any => {
		return (V!($.interfaceValue($.arrayValue([$.arrayValue(["a", ""]), $.arrayValue(new globalThis.Array<string>(2).fill(""))], __goscriptStatic17()), "[2][2]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), 2))) as reflect.Value).Equal((V!($.interfaceValue($.arrayValue([$.arrayValue(["a", ""]), $.arrayValue(new globalThis.Array<string>(2).fill(""))], __goscriptStatic17()), "[2][2]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), 2))) as reflect.Value))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq zero", $.functionValue((): any => {
		return (V!($.basicInterfaceValue(0.0, "float64")) as reflect.Value).Equal((V!($.basicInterfaceValue(math.Copysign(0, -1), "float64")) as reflect.Value))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("cmp ptr nc", $.functionValue((): any => {
		return (V!($.interfaceValue(new NC(), "*main.NC", /* @__PURE__ */ $.pointerType("main.NC"))) as reflect.Value).Comparable()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("cmp iface nc", $.functionValue((): any => {
		let a: $.VarRef<any> = $.varRef($.structInterfaceValue(new NC(true), "main.NC", "main.NC"))
		return (V!($.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().Comparable()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("cmp unexp", $.functionValue((): any => {
		return (V!($.structInterfaceValue(new Unexp(true, undefined, undefined, undefined, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), "main.Unexp", "main.Unexp")) as reflect.Value).Field(3).Comparable()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("cmp zero", $.functionValue((): any => {
		return $.markAsStructValue(new reflect.Value()).Comparable()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("cmp struct any", $.functionValue((): any => {
		return (V!($.interfaceValue($.anonymousStructValue({A: $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)] }), "struct{A any}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)] })) as reflect.Value).Comparable()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export function testDeep(): void {
	let c1 = new Rec(false, 1)
	let c2 = new Rec(false, 1)
	let __goscriptAssign0_0: Rec | $.VarRef<Rec> | null = c1
	let __goscriptAssign0_1: Rec | $.VarRef<Rec> | null = c2
	$.pointerValue<Rec>(c1).Next = __goscriptAssign0_0
	$.pointerValue<Rec>(c2).Next = __goscriptAssign0_1
	let c3 = new Rec(false, 1, new Rec(false, 1))
	$.pointerValue<Rec>($.pointerValue<Rec>(c3).Next).Next = c3
	let s1 = ($.arrayToSlice<any>([null]) as Slf)
	let s2 = ($.arrayToSlice<any>([null]) as Slf)
	let __goscriptAssign1_0: any = $.interfaceValue(s1, "main.Slf", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }, "main.Slf"))
	let __goscriptAssign1_1: any = $.interfaceValue(s2, "main.Slf", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }, "main.Slf"))
	$.sliceElems(s1!)[$.sliceSlot(s1!, 0)] = __goscriptAssign1_0
	$.sliceElems(s2!)[$.sliceSlot(s2!, 0)] = __goscriptAssign1_1
	let m1 = $.makeMap<string, Mp>([])
	let m2 = $.makeMap<string, Mp>([])
	let __goscriptAssign2_0: Mp = m1
	let __goscriptAssign2_1: Mp = m2
	$.mapSet(m1, "a", __goscriptAssign2_0)
	$.mapSet(m2, "a", __goscriptAssign2_1)
	let p1: Pr = null! as Pr
	let p2: Pr = null! as Pr
	let x1: $.VarRef<any> = $.varRef(null! as any)
	let x2: $.VarRef<any> = $.varRef(null! as any)
	let __goscriptAssign3_0: any = $.interfaceValue(x1, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))
	let __goscriptAssign3_1: any = $.interfaceValue(x2, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))
	x1.value = __goscriptAssign3_0
	x2.value = __goscriptAssign3_1
	let __goscriptAssign4_0: Pr = x1
	let __goscriptAssign4_1: Pr = x2
	p1 = __goscriptAssign4_0
	p2 = __goscriptAssign4_1
	let nan = $.varRef(math.NaN())
	let ns = ($.typedSliceOf(Float64Array, [nan.value]) as $.Slice<number>)
	let nm = $.makeMap<string, number>([["a", nan.value]])
	let fn = $.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
	let np: $.VarRef<P | $.VarRef<P> | null> = $.varRef(null! as P | $.VarRef<P> | null)
	let now = $.markAsStructValue($.cloneStructValue(time.Now()))
	let e1 = errors.New("a")
	let cases = $.arrayToSlice<{"n": string, "a": any, "b": any}>([$.anonymousStructValue({n: "nil nil", a: null, b: null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nil 0", a: null, b: $.basicInterfaceValue(0, "int")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "int", a: $.basicInterfaceValue(1, "int"), b: $.basicInterfaceValue(1, "int")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "int type", a: $.basicInterfaceValue(1, "int"), b: $.basicInterfaceValue(1n, "int64")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "named", a: __goscriptStatic8(), b: $.basicInterfaceValue(1, "int")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "named2", a: __goscriptStatic8(), b: __goscriptStatic8()}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nil slice empty", a: $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nil nil slice", a: $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "empty", a: $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nil map empty", a: $.interfaceValue(null, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nil map", a: $.interfaceValue(null, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue(null, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "bytes nil", a: $.interfaceValue(null, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), b: $.interfaceValue(new Uint8Array([]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "bytes", a: $.interfaceValue(new Uint8Array([97]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), b: $.interfaceValue(new Uint8Array([97]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "bytes ne", a: $.interfaceValue(new Uint8Array([97]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), b: $.interfaceValue(new Uint8Array([98]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "named bytes", a: $.interfaceValue(new Uint8Array([97]), "main.MyBytes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes")), b: $.interfaceValue(new Uint8Array([97]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "slice", a: $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "slice ne", a: $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.arrayToSlice<number>([1, 3]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "slice len", a: $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nested", a: $.interfaceValue($.arrayToSlice<$.Slice<number>>([$.arrayToSlice<number>([1]), null]), "[][]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), b: $.interfaceValue($.arrayToSlice<$.Slice<number>>([$.arrayToSlice<number>([1]), null]), "[][]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nested ne", a: $.interfaceValue($.arrayToSlice<$.Slice<number>>([$.arrayToSlice<number>([1]), null]), "[][]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), b: $.interfaceValue($.arrayToSlice<$.Slice<number>>([$.arrayToSlice<number>([1]), $.arrayToSlice<number>([])]), "[][]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "map", a: $.interfaceValue($.makeMap<string, $.Slice<number>>([["a", $.arrayToSlice<number>([1])]]), "map[string][]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), b: $.interfaceValue($.makeMap<string, $.Slice<number>>([["a", $.arrayToSlice<number>([1])]]), "map[string][]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "map ne", a: $.interfaceValue($.makeMap<string, $.Slice<number>>([["a", $.arrayToSlice<number>([1])]]), "map[string][]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))), b: $.interfaceValue($.makeMap<string, $.Slice<number>>([["b", $.arrayToSlice<number>([1])]]), "map[string][]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "map nil val", a: $.interfaceValue($.makeMap<string, any>([["a", null]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })), b: $.interfaceValue($.makeMap<string, any>([["b", null]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "map struct", a: $.interfaceValue($.makeMap<P, number>([[new P(true, 1, 2), 1]]), "map[main.P]int", /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.makeMap<P, number>([[new P(true, 1, 2), 1]]), "map[main.P]int", /* @__PURE__ */ $.mapType("main.P", /* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "map ptr", a: $.interfaceValue($.makeMap<P | $.VarRef<P> | null, number>([[new P(false, 1, 2), 1]], /* @__PURE__ */ $.pointerType("main.P")), "map[*main.P]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.pointerType("main.P"), /* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.makeMap<P | $.VarRef<P> | null, number>([[new P(false, 1, 2), 1]], /* @__PURE__ */ $.pointerType("main.P")), "map[*main.P]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.pointerType("main.P"), /* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "cyc", a: $.interfaceValue(c1, "*main.Rec", /* @__PURE__ */ $.pointerType("main.Rec")), b: $.interfaceValue(c2, "*main.Rec", /* @__PURE__ */ $.pointerType("main.Rec"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "cyc2", a: $.interfaceValue(c1, "*main.Rec", /* @__PURE__ */ $.pointerType("main.Rec")), b: $.interfaceValue(c3, "*main.Rec", /* @__PURE__ */ $.pointerType("main.Rec"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "cyc slice", a: $.interfaceValue(s1, "main.Slf", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }, "main.Slf")), b: $.interfaceValue(s2, "main.Slf", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }, "main.Slf"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "cyc map", a: $.interfaceValue(m1, "main.Mp", "main.Mp"), b: $.interfaceValue(m2, "main.Mp", "main.Mp")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "cyc ptr", a: $.namedValueInterfaceValue<any>(p1, "main.Pr", {}, /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }, "main.Pr")), b: $.namedValueInterfaceValue<any>(p2, "main.Pr", {}, /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }, "main.Pr"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan", a: $.basicInterfaceValue(nan.value, "float64"), b: $.basicInterfaceValue(nan.value, "float64")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan slice", a: $.interfaceValue(($.typedSliceOf(Float64Array, [nan.value]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), b: $.interfaceValue(($.typedSliceOf(Float64Array, [nan.value]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan same slice", a: $.interfaceValue(ns, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), b: $.interfaceValue(ns, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan sub", a: $.interfaceValue(ns, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), b: $.interfaceValue($.goSlice(ns, undefined, 1), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan map", a: $.interfaceValue(nm, "map[string]float64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float64"))), b: $.interfaceValue($.makeMap<string, number>([["a", nan.value]]), "map[string]float64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float64")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan same map", a: $.interfaceValue(nm, "map[string]float64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float64"))), b: $.interfaceValue(nm, "map[string]float64", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float64")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan ptr", a: $.interfaceValue(nan, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64"))), b: $.interfaceValue(nan, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan arr", a: $.interfaceValue($.arrayValue([nan.value], __goscriptStatic18()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1)), b: $.interfaceValue($.arrayValue([nan.value], __goscriptStatic18()), "[1]float64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan iface", a: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(nan.value, "float64")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), b: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(nan.value, "float64")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan struct", a: $.interfaceValue($.anonymousStructValue({F: nan.value}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] }), "struct{F float64}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] }), b: $.interfaceValue($.anonymousStructValue({F: nan.value}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] }), "struct{F float64}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [0], 0, true)] })}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "nan key", a: $.interfaceValue($.makeMap<number, number>([[nan.value, 1]]), "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.makeMap<number, number>([[nan.value, 1]]), "map[float64]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("float64"), /* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "zero neg", a: $.basicInterfaceValue(0.0, "float64"), b: $.basicInterfaceValue(math.Copysign(0, -1), "float64")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "func", a: $.interfaceValue(fn, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), b: $.interfaceValue(fn, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "func nil", a: $.interfaceValue(null, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), b: $.interfaceValue(null, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "func struct", a: $.structInterfaceValue(new NC(true, fn), "main.NC", "main.NC"), b: $.structInterfaceValue(new NC(true, fn), "main.NC", "main.NC")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "func struct nil", a: $.structInterfaceValue(new NC(true), "main.NC", "main.NC"), b: $.structInterfaceValue(new NC(true), "main.NC", "main.NC")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "func ptr", a: $.interfaceValue(new NC(false, fn), "*main.NC", /* @__PURE__ */ $.pointerType("main.NC")), b: $.interfaceValue(new NC(false, fn), "*main.NC", /* @__PURE__ */ $.pointerType("main.NC"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "func slice", a: $.interfaceValue($.arrayToSlice<(() => void) | null>([fn]), "[]func()", /* @__PURE__ */ $.sliceType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))), b: $.interfaceValue($.arrayToSlice<(() => void) | null>([fn]), "[]func()", /* @__PURE__ */ $.sliceType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr", a: $.interfaceValue(new P(false, 1, 2), "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: $.interfaceValue(new P(false, 1, 2), "*main.P", /* @__PURE__ */ $.pointerType("main.P"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr ne", a: $.interfaceValue(new P(false, 1, 2), "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: $.interfaceValue(new P(false, 1, 3), "*main.P", /* @__PURE__ */ $.pointerType("main.P"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr nil", a: $.interfaceValue(np.value, "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: $.interfaceValue(np.value, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr nil ne", a: $.interfaceValue(np.value, "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: $.interfaceValue(new P(), "*main.P", /* @__PURE__ */ $.pointerType("main.P"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr nilnil", a: $.interfaceValue(np.value, "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr type", a: $.interfaceValue(null, "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: $.interfaceValue(null, "*main.Q", /* @__PURE__ */ $.pointerType("main.Q"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "struct", a: $.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"), b: $.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "struct type", a: $.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"), b: $.structInterfaceValue(new Q(true, 1, 2), "main.Q", "main.Q")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "struct anon", a: $.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"), b: $.interfaceValue($.anonymousStructValue({X: 1, Y: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }), "struct{X int32; Y int32}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] })}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptr vs val", a: $.interfaceValue(new P(false, 1, 2), "*main.P", /* @__PURE__ */ $.pointerType("main.P")), b: $.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "unexp", a: $.structInterfaceValue(new Unexp(true, 1, $.arrayToSlice<number>([1]), $.makeMap<string, number>([["a", 1]]), $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), new P(false, 1, 2)), "main.Unexp", "main.Unexp"), b: $.structInterfaceValue(new Unexp(true, 1, $.arrayToSlice<number>([1]), $.makeMap<string, number>([["a", 1]]), $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), new P(false, 1, 2)), "main.Unexp", "main.Unexp")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "unexp nil", a: $.structInterfaceValue(new Unexp(true, undefined, null), "main.Unexp", "main.Unexp"), b: $.structInterfaceValue(new Unexp(true, undefined, $.arrayToSlice<number>([])), "main.Unexp", "main.Unexp")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "unexp a", a: $.structInterfaceValue(new Unexp(true, 1), "main.Unexp", "main.Unexp"), b: $.structInterfaceValue(new Unexp(true, 2), "main.Unexp", "main.Unexp")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "unexp d", a: $.structInterfaceValue(new Unexp(true, undefined, undefined, undefined, $.basicInterfaceValue(1, "int")), "main.Unexp", "main.Unexp"), b: $.structInterfaceValue(new Unexp(true, undefined, undefined, undefined, $.basicInterfaceValue(1, "int8")), "main.Unexp", "main.Unexp")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "unexp f", a: $.structInterfaceValue(new Unexp(true, undefined, undefined, undefined, undefined, undefined, fn), "main.Unexp", "main.Unexp"), b: $.structInterfaceValue(new Unexp(true, undefined, undefined, undefined, undefined, undefined, fn), "main.Unexp", "main.Unexp")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "iface", a: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), "a", null]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), b: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), "a", null]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "iface ne", a: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "int")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), b: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "int8")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "iface nil", a: $.interfaceValue($.arrayToSlice<any>([null]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), b: $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(0, "int")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "iface typed nil", a: $.interfaceValue($.arrayToSlice<any>([$.interfaceValue(np.value, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), b: $.interfaceValue($.arrayToSlice<any>([null]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "arr", a: $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), b: $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "arr len", a: $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), b: $.interfaceValue($.arrayValue([1, 2, 0]), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "arr slice", a: $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), b: $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "arr named", a: $.interfaceValue($.arrayValue([1, 2]), "main.MyArr", "main.MyArr"), b: $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "str", a: "a", b: __goscriptStatic19()}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "err", a: (errors.New("a") as any), b: (errors.New("a") as any)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "err same", a: (e1 as any), b: (e1 as any)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "err ne", a: (e1 as any), b: (errors.New("b") as any)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "errf", a: (fmt.Errorf("x %w", (e1 as any)) as any), b: (fmt.Errorf("x %w", (e1 as any)) as any)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "gen", a: $.namedValueInterfaceValue<any>($.genericInstance(new G(true, 1), __goscriptStatic10), "main.G", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic7()), b: $.namedValueInterfaceValue<any>($.genericInstance(new G(true, 1), __goscriptStatic10), "main.G", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic7())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "gen type", a: $.namedValueInterfaceValue<any>($.genericInstance(new G(true, 1), __goscriptStatic10), "main.G", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic7()), b: $.namedValueInterfaceValue<any>($.genericInstance(new G(true, 1), __goscriptStatic21), "main.G", __goscriptStatic22(), __goscriptStatic23(), __goscriptStatic7())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "time", a: $.structInterfaceValue($.markAsStructValue($.cloneStructValue(now)), "time.Time", __goscriptStatic24()), b: $.structInterfaceValue($.markAsStructValue($.cloneStructValue(now)), "time.Time", __goscriptStatic24())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "time ne", a: $.structInterfaceValue($.markAsStructValue($.cloneStructValue(now)), "time.Time", __goscriptStatic24()), b: $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(now)).Add(1n))), "time.Time", __goscriptStatic24())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "complex", a: $.basicInterfaceValue($.complex(1, 2), "complex128"), b: $.basicInterfaceValue($.complex(1, 2), "complex128")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "buf", a: $.interfaceValue(bytes.NewBufferString("a"), "*bytes.Buffer", __goscriptStatic25()), b: $.interfaceValue(bytes.NewBufferString("a"), "*bytes.Buffer", __goscriptStatic25())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "emb", a: $.structInterfaceValue(new Emb(true, new P(true, 1, 2), c1), "main.Emb", "main.Emb"), b: $.structInterfaceValue(new Emb(true, new P(true, 1, 2), c2), "main.Emb", "main.Emb")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "uint64", a: $.basicInterfaceValue(1n, "uint64"), b: $.basicInterfaceValue(1n, "uint64")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "chan", a: $.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")), b: $.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "typ", a: (T(__goscriptStatic26()) as any), b: (T(__goscriptStatic26()) as any)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "typ ne", a: (T(__goscriptStatic26()) as any), b: (T(__goscriptStatic27()) as any)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "val", a: $.structInterfaceValue((V!($.basicInterfaceValue(1, "int")) as reflect.Value), "reflect.Value", __goscriptStatic28()), b: $.structInterfaceValue((V!($.basicInterfaceValue(1, "int")) as reflect.Value), "reflect.Value", __goscriptStatic28())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "strs", a: $.interfaceValue($.arrayToSlice<string>(["a"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), b: $.interfaceValue($.arrayToSlice<string>(["a"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "ptrptr", a: $.interfaceValue(np, "**main.P", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.P"))), b: $.interfaceValue(np, "**main.P", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.P")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "slice alias", a: $.interfaceValue($.goSlice($.arrayToSlice<number>([1, 2, 3]), undefined, 2), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), b: $.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] }), $.anonymousStructValue({n: "dyn", a: reflect.New($.pointerValueOrNil(T(__goscriptStatic29()))!).Interface(), b: $.interfaceValue(new P(), "*main.P", /* @__PURE__ */ $.pointerType("main.P"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("a", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Interface, methods: [] }, [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_equal_values" })] })])
	for (let __goscriptRangeTarget3 = cases, __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let c = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as {"n": string, "a": any, "b": any})))
		_try("deep " + c.n, $.functionValue((): any => {
			return (fmt.Sprint(reflect.DeepEqual(c.a, c.b), reflect.DeepEqual(c.b, c.a)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
}

export async function main(): globalThis.Promise<void> {
	testEqual()
	testDeep()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 0))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({String: (receiver: any) => (MyStr_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("string", "main.MyStr"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.namedValueInterfaceValue<any>("ab", "main.MyStr", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({M: (receiver: any) => (MyInt_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.basicType("int", "main.MyInt"))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([$.methodSignature("M")])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.namedValueInterfaceValue<any>(1, "main.MyInt", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ([{M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic9())}, [$.methodSignature("M", [], [], false, false)]])
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic9())})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= (/* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]))
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({Abs: (receiver: any) => (time.Duration_Abs as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Hours: (receiver: any) => (time.Duration_Hours as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Microseconds: (receiver: any) => (time.Duration_Microseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Milliseconds: (receiver: any) => (time.Duration_Milliseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Minutes: (receiver: any) => (time.Duration_Minutes as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Nanoseconds: (receiver: any) => (time.Duration_Nanoseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Round: (receiver: any, ...args: any[]) => (time.Duration_Round as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Seconds: (receiver: any) => (time.Duration_Seconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (time.Duration_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Truncate: (receiver: any, ...args: any[]) => (time.Duration_Truncate as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), format: (receiver: any, ...args: any[]) => (time.Duration_format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= (/* @__PURE__ */ $.basicType("int64", "time.Duration"))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ([$.methodSignature("Abs", [], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Hours", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Microseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Milliseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Minutes", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Nanoseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Round", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Seconds", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truncate", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("format", [["buf", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))]], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ($.namedValueInterfaceValue<any>(5n, "time.Duration", __goscriptStatic13(), __goscriptStatic14(), __goscriptStatic15()))
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), 2))
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 1))
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ($.namedValueInterfaceValue<any>("a", "main.MyStr", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int", "main.MyInt"), zero: () => 0, methods: {M: (receiver: any) => (MyInt_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature("M")] }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ([{M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic20())}, [$.methodSignature("M", [], [], false, false)]])
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic20())})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= (/* @__PURE__ */ $.genericStructType("main.G", "main.G[main.MyInt]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int", "main.MyInt"), [0], 0, true)]))
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.P", zero: () => new P(true) }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
