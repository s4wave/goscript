// Generated file based on reflect_convert_types.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as time from "@goscript/time/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/bytes/index.js"
import "@goscript/io/index.js"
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
		() => [/* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" })]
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
		() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" }), /* @__PURE__ */ $.structField("c", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [2], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" }), /* @__PURE__ */ $.structField("d", { kind: $.TypeKind.Interface, methods: [] }, [3], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" }), /* @__PURE__ */ $.structField("e", /* @__PURE__ */ $.pointerType("main.P"), [4], 56, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), [5], 64, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" })]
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
		() => [/* @__PURE__ */ $.structField("_", /* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 0), [0], 0, false, { key: "_blank0", pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_convert_types" })]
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

export function types(): $.Slice<reflect.Type | null> {
	return $.arrayToSlice<reflect.Type | null>([T(__goscriptStatic1()), T(__goscriptStatic2()), T(__goscriptStatic3()), T(__goscriptStatic4()), T(__goscriptStatic5()), T(__goscriptStatic6()), T(__goscriptStatic7()), T(__goscriptStatic8()), T(__goscriptStatic9()), T(__goscriptStatic10()), T(__goscriptStatic11()), T(__goscriptStatic12()), T(__goscriptStatic13()), T(__goscriptStatic14()), T(__goscriptStatic15()), T(__goscriptStatic16()), T(__goscriptStatic17()), T(__goscriptStatic18()), T(__goscriptStatic19()), T(__goscriptStatic20()), T(__goscriptStatic21()), T(__goscriptStatic22()), T(__goscriptStatic23()), T(__goscriptStatic24()), T(__goscriptStatic25()), T(__goscriptStatic26()), T(__goscriptStatic27()), T(__goscriptStatic28()), T(__goscriptStatic29()), T(__goscriptStatic30()), T(__goscriptStatic31()), T(__goscriptStatic32()), T(__goscriptStatic33()), T(__goscriptStatic34()), T(__goscriptStatic35()), T(__goscriptStatic36()), T(__goscriptStatic37()), T(__goscriptStatic38()), T(__goscriptStatic39()), T(__goscriptStatic40()), T(__goscriptStatic41()), T(__goscriptStatic42()), T(__goscriptStatic43()), T(__goscriptStatic44()), T(__goscriptStatic45()), T(__goscriptStatic46()), T(__goscriptStatic47()), T(__goscriptStatic48()), T(__goscriptStatic49()), T(__goscriptStatic50()), T(__goscriptStatic51()), T(__goscriptStatic52()), T(__goscriptStatic53()), T(__goscriptStatic56()), T(__goscriptStatic59()), T(__goscriptStatic62()), T(__goscriptStatic63()), T(__goscriptStatic64()), T(__goscriptStatic65()), T(__goscriptStatic66()), T(__goscriptStatic67()), T(__goscriptStatic68()), T(__goscriptStatic69()), T(__goscriptStatic70()), T(__goscriptStatic71()), reflect.TypeFor(__goscriptStatic72()), reflect.TypeFor(__goscriptStatic74()), reflect.TypeFor(__goscriptStatic76()), reflect.TypeFor(__goscriptStatic78()), reflect.TypeFor(__goscriptStatic80()), T(__goscriptStatic81()), T(__goscriptStatic82()), T(__goscriptStatic83()), T(__goscriptStatic84())])
}

export function testTypes(): void {
	let ts = types()
	for (let __goscriptRangeTarget1 = ts, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let a = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as reflect.Type | null)
		let s = (fmt.Sprint((a as any), " cmp=", ((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).Comparable() as boolean), " kind=", $.namedValueInterfaceValue<any>(((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).Kind() as reflect.Kind), "reflect.Kind", __goscriptStatic85(), __goscriptStatic86(), __goscriptStatic87()), " name=", ((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).Name() as string), " nm=", $.basicInterfaceValue(((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).NumMethod() as number), "int"), " pp=", !$.stringEqual(((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).PkgPath() as string), "")) as string)
		let _as = ""
		let cv = ""
		let im = ""
		for (let __goscriptRangeTarget0 = ts, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow1.length; i++) {
			let b = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as reflect.Type | null)
			if (((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).AssignableTo($.pointerValueOrNil(b)!) as boolean)) {
				_as += (fmt.Sprint($.basicInterfaceValue(i, "int"), ",") as string)
			}
			if (((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).ConvertibleTo($.pointerValueOrNil(b)!) as boolean)) {
				cv += (fmt.Sprint($.basicInterfaceValue(i, "int"), ",") as string)
			}
			if ((((b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(b)).Kind() as reflect.Kind) == 20) && ((a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(a)).Implements($.pointerValueOrNil(b)!) as boolean)) {
				im += (fmt.Sprint($.basicInterfaceValue(i, "int"), ",") as string)
			}
		}
		fmt.Println("T", s)
		fmt.Println("A", (a as any), _as)
		fmt.Println("C", (a as any), cv)
		fmt.Println("I", (a as any), im)
	}
	_try("impl nil", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic2())).Implements(null!) as boolean)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("impl non", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic2())).Implements($.pointerValueOrNil(T(__goscriptStatic2()))!) as boolean)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("assign nil", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic2())).AssignableTo(null!) as boolean)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv nil", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(T(__goscriptStatic2())).ConvertibleTo(null!) as boolean)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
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
	return $.arrayToSlice<reflect.Value>([$.markAsStructValue(new reflect.Value()), (V!(true) as reflect.Value), (V!($.basicInterfaceValue(1, "int")) as reflect.Value), (V!($.basicInterfaceValue(1, "int8")) as reflect.Value), (V!($.basicInterfaceValue(1n, "int64")) as reflect.Value), (V!($.basicInterfaceValue(1, "uint8")) as reflect.Value), (V!($.basicInterfaceValue(1n, "uint64")) as reflect.Value), (V!($.basicInterfaceValue(1, "uintptr")) as reflect.Value), (V!($.basicInterfaceValue(1.5, "float32")) as reflect.Value), (V!($.basicInterfaceValue(1.5, "float64")) as reflect.Value), (V!($.basicInterfaceValue(2.5, "float64")) as reflect.Value), (V!($.basicInterfaceValue(-3.7, "float64")) as reflect.Value), (V!($.basicInterfaceValue($.complex(1, 2), "complex128")) as reflect.Value), (V!($.basicInterfaceValue($.complex(1, 2), "complex64")) as reflect.Value), (V!("ab") as reflect.Value), (V!("\xc3\xa9") as reflect.Value), (V!(__goscriptStatic90()) as reflect.Value), (V!(__goscriptStatic94()) as reflect.Value), (V!($.basicInterfaceValue(65, "int")) as reflect.Value), (V!($.interfaceValue(new Uint8Array([97, 98]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value), (V!($.interfaceValue(new Uint8Array([97, 98]), "main.MyBytes", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes"))) as reflect.Value), (V!($.interfaceValue($.stringToRunes("\xc3\xa9"), "[]rune", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")))) as reflect.Value), (V!($.interfaceValue(new Uint8Array([97]) as $.Slice<MyB>, "[]main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB")))) as reflect.Value), (V!($.interfaceValue(a.value, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(ns, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))) as reflect.Value), (V!($.interfaceValue($.arrayValue([1, 2]), "main.MyArr", "main.MyArr")) as reflect.Value), (V!($.interfaceValue($.arrayValue([$.basicInterfaceValue(1, "int"), "a"]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))) as reflect.Value), (V!($.interfaceValue($.arrayValue([$.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue(1, "int")]), "[2]interface{}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))) as reflect.Value), (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value), (V!($.structInterfaceValue(($.pointerValue<P>(p)).clone(), "main.P", "main.P")) as reflect.Value), (V!($.interfaceValue(np, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value), (V!($.interfaceValue(nm, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue($.makeMap<string, number>([["a", 1]]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value), (V!($.interfaceValue(nf, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value), (V!($.interfaceValue($.functionValue((_p0: number): string => {
		return ""
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo)), "func(int) string", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))) as reflect.Value), (V!($.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value), (V!($.interfaceValue(ei, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem(), (V!($.interfaceValue(en, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem(), (V!($.interfaceValue(er, "*error", /* @__PURE__ */ $.pointerType("error"))) as reflect.Value).Elem(), (V!($.structInterfaceValue(new PT(true, 1, 2), "main.PT", "main.PT")) as reflect.Value), (V!($.structInterfaceValue(new Q(true, 1, 2), "main.Q", "main.Q")) as reflect.Value), (V!($.interfaceValue($.anonymousStructValue({X: 1, Y: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }), "struct{X int32; Y int32}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] })) as reflect.Value), (V!($.namedValueInterfaceValue<any>($.genericInstance(new G(true, 4), __goscriptStatic55), "main.G", __goscriptStatic95(), __goscriptStatic96(), __goscriptStatic93())) as reflect.Value), (V!($.basicInterfaceValue<any>((p as any), "unsafe.Pointer")) as reflect.Value), (V!($.structInterfaceValue(new Unexp(true, 1), "main.Unexp", "main.Unexp")) as reflect.Value), (V!($.structInterfaceValue(new NC(true), "main.NC", "main.NC")) as reflect.Value), (V!($.structInterfaceValue(new MyErr(true, "x"), "main.MyErr", "main.MyErr")) as reflect.Value), (V!(__goscriptStatic100()) as reflect.Value), (V!($.interfaceValue(a, "*[]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))) as reflect.Value), (V!($.basicInterfaceValue(1099511627776n, "int64")) as reflect.Value), (V!($.basicInterfaceValue(18446744073709551615n, "uint64")) as reflect.Value), (V!($.basicInterfaceValue(-1, "int")) as reflect.Value)])
}

export function testConvert(): void {
	for (let __goscriptRangeTarget3 = values(), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget3), i = 0; i < __goscriptRangeWindow2.length; i++) {
		let v = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + i] as reflect.Value)
		if (!v.IsValid()) {
			continue
		}
		for (let __goscriptRangeTarget2 = types(), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
			let ty = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as reflect.Type | null)
			{
				let k = ((ty !== null && (ty as any).__isVarRef !== true && ((ty as any).__goValue === undefined || (ty as any).__goType?.charCodeAt(0) !== 42) ? (ty as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(ty)).Kind() as reflect.Kind)
				if ((((k == 19) || (k == 18)) || (k == 26)) || (k == 22)) {
					if (v.CanConvert($.pointerValueOrNil(ty)!)) {
						_try((fmt.Sprint("cv ", $.basicInterfaceValue(i, "int"), (v.Type() as any), "->", (ty as any)) as string), $.functionValue((): any => {
							let r = v.Convert($.pointerValueOrNil(ty)!)
							return (fmt.Sprint((r.Type() as any), r.IsNil(), r.CanSet(), r.CanAddr()) as string)
						}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
					}
					continue
				}
			}
			if (!v.CanConvert($.pointerValueOrNil(ty)!)) {
				if ((i % 24) == 1) {
					_try((fmt.Sprint("cv ", $.basicInterfaceValue(i, "int"), (v.Type() as any), "->", (ty as any)) as string), $.functionValue((): any => {
						return $.structInterfaceValue(v.Convert($.pointerValueOrNil(ty)!), "reflect.Value", __goscriptStatic101())
					}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
				}
				continue
			}
			_try((fmt.Sprint("cv ", $.basicInterfaceValue(i, "int"), (v.Type() as any), "->", (ty as any)) as string), $.functionValue((): any => {
				let r = v.Convert($.pointerValueOrNil(ty)!)
				let x = r.Interface()
				{
					let __goscriptTuple0: any = $.typeAssertTuple<P | $.VarRef<P> | null>(x, /* @__PURE__ */ $.pointerType("main.P"))
					let e: P | $.VarRef<P> | null = __goscriptTuple0[0]
					let ok: boolean = __goscriptTuple0[1]
					if (ok) {
						return $.interfaceValue(e, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))
					}
				}
				if ((((r.Kind() == 20) && (r.Elem().Kind() == 22)) || ((r.Kind() == 20) && (r.Elem().Kind() == 18))) || ((((((r.Kind() == 20) && (r.Elem().Kind() >= 19)) && (r.Elem().Kind() != 24)) && (r.Elem().Kind() != 25)) && (r.Elem().Kind() != 23)) && (r.Elem().Kind() != 21))) {
					return (r.Type() as any)
				}
				return (fmt.Sprintf("%s %T %v %v %v", (r.Type() as any), x, x, r.CanSet(), r.CanAddr()) as string)
			}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
		}
	}
	_try("conv slice short", $.functionValue((): any => {
		return (V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).CanConvert($.pointerValueOrNil(T(__goscriptStatic24()))!)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv slice short2", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic24()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv slice share", $.functionValue((): any => {
		let a = $.arrayToSlice<number>([1, 2, 3])
		void (V!($.interfaceValue(a, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic27()))!).Elem().Index(0).SetInt(9n)
		return $.interfaceValue(a, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv bytes copy", $.functionValue((): any => {
		let a = new Uint8Array([97, 98])
		let s = (V!($.interfaceValue(a, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic13()))!)
		$.sliceElems(a!)[$.sliceSlot(a!, 0)] = 122
		return $.structInterfaceValue(s, "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv struct copy", $.functionValue((): any => {
		let a = $.varRef(new P(true, 1, 2))
		let v = (V!($.interfaceValue(a, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Elem().Convert($.pointerValueOrNil(T(__goscriptStatic44()))!)
		a.value.X = 9
		return $.structInterfaceValue(v, "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv unexp", $.functionValue((): any => {
		return (V!($.structInterfaceValue(new Unexp(true, 1), "main.Unexp", "main.Unexp")) as reflect.Value).Field(0).Convert($.pointerValueOrNil(T(__goscriptStatic4()))!).CanInterface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv big", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(1099511627776, "int")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic102()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv neg", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(-1, "int")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic7()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv neg8", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(-1, "int")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic6()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv f", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(1e20, "float64")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic9()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv str rune", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(1099511627776n, "int64")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic13()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv iface", $.functionValue((): any => {
		let e: $.VarRef<$.GoError> = $.varRef($.structInterfaceValue<$.GoError>(new MyErr(true, "x"), "main.MyErr", "main.MyErr"))
		let r = (V!($.interfaceValue(e, "*error", /* @__PURE__ */ $.pointerType("error"))) as reflect.Value).Elem().Convert($.pointerValueOrNil(T(__goscriptStatic46()))!)
		return (fmt.Sprint((r.Type() as any), (r.Elem().Type() as any)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv iface2", $.functionValue((): any => {
		let r = (V!($.structInterfaceValue(new MyErr(true, "x"), "main.MyErr", "main.MyErr")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic47()))!)
		return (fmt.Sprint((r.Type() as any), $.namedValueInterfaceValue<any>(r.Kind(), "reflect.Kind", __goscriptStatic85(), __goscriptStatic86(), __goscriptStatic87()), (r.Elem().Type() as any), $.basicInterfaceValue(r.NumMethod(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv nil iface", $.functionValue((): any => {
		let e: $.VarRef<$.GoError> = $.varRef(null! as $.GoError)
		let r = (V!($.interfaceValue(e, "*error", /* @__PURE__ */ $.pointerType("error"))) as reflect.Value).Elem().Convert($.pointerValueOrNil(T(__goscriptStatic46()))!)
		return (fmt.Sprint((r.Type() as any), r.IsNil()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv method", $.functionValue((): any => {
		return ($.pointerValue<Exclude<fmt.Stringer, null>>($.mustTypeAssert<fmt.Stringer | null>((V!(__goscriptStatic103()) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic48()))!).Interface(), "fmt.Stringer")).String() as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("conv nan", $.functionValue((): any => {
		return $.structInterfaceValue((V!($.basicInterfaceValue(math.NaN(), "float64")) as reflect.Value).Convert($.pointerValueOrNil(T(__goscriptStatic9()))!), "reflect.Value", __goscriptStatic101())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	testTypes()
	testConvert()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 0))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("bool"), zero: () => false }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("uint"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("uintptr"), zero: () => 0 }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int", "main.MyInt"), zero: () => 0, methods: {M: (receiver: any) => (MyInt_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature("M")] }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int", "main.MyInt2"), zero: () => 0 }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("string", "main.MyStr"), zero: () => "", methods: {String: (receiver: any) => (MyStr_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])] }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyBytes"), zero: () => null }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")), zero: () => null }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32"), "main.MyRunes"), zero: () => null }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB")), zero: () => null }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8", "main.MyB"), "main.MyBs"), zero: () => null }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3), zero: () => $.arrayValue(new globalThis.Array<number>(3).fill(0)) }})
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.MyArr", zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), zero: () => null }})
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.MyArr"), zero: () => null }})
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.MyMap", zero: () => null }})
}

var __goscriptStatic31$value: any
function __goscriptStatic31(): any {
	return __goscriptStatic31$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic32$value: any
function __goscriptStatic32(): any {
	return __goscriptStatic32$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: ({ kind: $.TypeKind.Function, name: "main.MyFn", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic33$value: any
function __goscriptStatic33(): any {
	return __goscriptStatic33$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic34$value: any
function __goscriptStatic34(): any {
	return __goscriptStatic34$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), zero: () => null }})
}

var __goscriptStatic35$value: any
function __goscriptStatic35(): any {
	return __goscriptStatic35$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"), zero: () => null }})
}

var __goscriptStatic36$value: any
function __goscriptStatic36(): any {
	return __goscriptStatic36$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "send"), zero: () => null }})
}

var __goscriptStatic37$value: any
function __goscriptStatic37(): any {
	return __goscriptStatic37$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.MyCh"), zero: () => null }})
}

var __goscriptStatic38$value: any
function __goscriptStatic38(): any {
	return __goscriptStatic38$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.P"), zero: () => null, methods: {M: (receiver: any) => (P.prototype.M as any).call($.pointerValueOrNil(receiver))} }})
}

var __goscriptStatic39$value: any
function __goscriptStatic39(): any {
	return __goscriptStatic39$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.P")), zero: () => null }})
}

var __goscriptStatic40$value: any
function __goscriptStatic40(): any {
	return __goscriptStatic40$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.P", "main.MyPP"), zero: () => null }})
}

var __goscriptStatic41$value: any
function __goscriptStatic41(): any {
	return __goscriptStatic41$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.Q"), zero: () => null, methods: {M: (receiver: any) => $.pointerValue(receiver).M(), N: (receiver: any) => $.pointerValue(receiver).N(), O: (receiver: any) => (Q.prototype.O as any).call($.pointerValueOrNil(receiver)), m: (receiver: any) => $.pointerValue(receiver).m()} }})
}

var __goscriptStatic42$value: any
function __goscriptStatic42(): any {
	return __goscriptStatic42$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.P", zero: () => new P(true) }})
}

var __goscriptStatic43$value: any
function __goscriptStatic43(): any {
	return __goscriptStatic43$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Q", zero: () => new Q(true), methods: {M: (receiver: any) => $.pointerValue(receiver).M(), N: (receiver: any) => $.pointerValue(receiver).N(), m: (receiver: any) => $.pointerValue(receiver).m()} }})
}

var __goscriptStatic44$value: any
function __goscriptStatic44(): any {
	return __goscriptStatic44$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.PT", zero: () => new PT(true) }})
}

var __goscriptStatic45$value: any
function __goscriptStatic45(): any {
	return __goscriptStatic45$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }, zero: () => $.anonymousStructValue({"X": 0, "Y": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }) }})
}

var __goscriptStatic46$value: any
function __goscriptStatic46(): any {
	return __goscriptStatic46$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic47$value: any
function __goscriptStatic47(): any {
	return __goscriptStatic47$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "error", zero: () => null, methods: {Error: (receiver: any) => receiver.Error()} }})
}

var __goscriptStatic48$value: any
function __goscriptStatic48(): any {
	return __goscriptStatic48$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "fmt.Stringer", zero: () => null, methods: {String: (receiver: any) => receiver.String()} }})
}

var __goscriptStatic49$value: any
function __goscriptStatic49(): any {
	return __goscriptStatic49$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.IfA", zero: () => null, methods: {M: (receiver: any) => receiver.M()} }})
}

var __goscriptStatic50$value: any
function __goscriptStatic50(): any {
	return __goscriptStatic50$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.IfB", zero: () => null, methods: {M: (receiver: any) => receiver.M(), N: (receiver: any) => receiver.N()} }})
}

var __goscriptStatic51$value: any
function __goscriptStatic51(): any {
	return __goscriptStatic51$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.IfU", zero: () => null, methods: {m: (receiver: any) => receiver.m()} }})
}

var __goscriptStatic52$value: any
function __goscriptStatic52(): any {
	return __goscriptStatic52$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.MyErr", zero: () => new MyErr(true), methods: {Error: (receiver: any) => $.pointerValue(receiver).Error()} }})
}

var __goscriptStatic53$value: any
function __goscriptStatic53(): any {
	return __goscriptStatic53$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.MyErr"), zero: () => null, methods: {Error: (receiver: any) => $.pointerValue(receiver).Error()} }})
}

var __goscriptStatic54$value: any
function __goscriptStatic54(): any {
	return __goscriptStatic54$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic55$value: any
function __goscriptStatic55(): any {
	return __goscriptStatic55$value ??= ([{M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic54())}, [$.methodSignature("M", [], [], false, false)]])
}

var __goscriptStatic56$value: any
function __goscriptStatic56(): any {
	return __goscriptStatic56$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]), zero: () => $.genericInstance(new G(true, 0), __goscriptStatic55), methods: {M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic54())} }})
}

var __goscriptStatic57$value: any
function __goscriptStatic57(): any {
	return __goscriptStatic57$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic58$value: any
function __goscriptStatic58(): any {
	return __goscriptStatic58$value ??= ([{M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic57())}, [$.methodSignature("M", [], [], false, false)]])
}

var __goscriptStatic59$value: any
function __goscriptStatic59(): any {
	return __goscriptStatic59$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.genericStructType("main.G", "main.G[int8]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int8"), [0], 0, true)]), zero: () => $.genericInstance(new G(true, 0), __goscriptStatic58), methods: {M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic57())} }})
}

var __goscriptStatic60$value: any
function __goscriptStatic60(): any {
	return __goscriptStatic60$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic61$value: any
function __goscriptStatic61(): any {
	return __goscriptStatic61$value ??= ([{M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic60())}, [$.methodSignature("M", [], [], false, false)]])
}

var __goscriptStatic62$value: any
function __goscriptStatic62(): any {
	return __goscriptStatic62$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.genericStructType("main.G", "main.G[string]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("string"), [0], 0, true)]), zero: () => $.genericInstance(new G(true, ""), __goscriptStatic61), methods: {M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic60())} }})
}

var __goscriptStatic63$value: any
function __goscriptStatic63(): any {
	return __goscriptStatic63$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)])), zero: () => null, methods: {M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic54())} }})
}

var __goscriptStatic64$value: any
function __goscriptStatic64(): any {
	return __goscriptStatic64$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("unsafe.Pointer"), zero: () => null }})
}

var __goscriptStatic65$value: any
function __goscriptStatic65(): any {
	return __goscriptStatic65$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), zero: () => null }})
}

var __goscriptStatic66$value: any
function __goscriptStatic66(): any {
	return __goscriptStatic66$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.sliceType("error"), zero: () => null }})
}

var __goscriptStatic67$value: any
function __goscriptStatic67(): any {
	return __goscriptStatic67$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Unexp", zero: () => new Unexp(true) }})
}

var __goscriptStatic68$value: any
function __goscriptStatic68(): any {
	return __goscriptStatic68$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.NC", zero: () => new NC(true) }})
}

var __goscriptStatic69$value: any
function __goscriptStatic69(): any {
	return __goscriptStatic69$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.NCB", zero: () => new NCB(true) }})
}

var __goscriptStatic70$value: any
function __goscriptStatic70(): any {
	return __goscriptStatic70$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: "main.Emb", zero: () => new Emb(true) }})
}

var __goscriptStatic71$value: any
function __goscriptStatic71(): any {
	return __goscriptStatic71$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.pointerType("main.Emb"), zero: () => null, methods: {M: (receiver: any) => $.pointerValue(receiver).M()} }})
}

var __goscriptStatic72$value: any
function __goscriptStatic72(): any {
	return __goscriptStatic72$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64", "time.Duration"), zero: () => 0n, methods: {Abs: (receiver: any) => (time.Duration_Abs as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Hours: (receiver: any) => (time.Duration_Hours as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Microseconds: (receiver: any) => (time.Duration_Microseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Milliseconds: (receiver: any) => (time.Duration_Milliseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Minutes: (receiver: any) => (time.Duration_Minutes as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Nanoseconds: (receiver: any) => (time.Duration_Nanoseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Round: (receiver: any, ...args: any[]) => (time.Duration_Round as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Seconds: (receiver: any) => (time.Duration_Seconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (time.Duration_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Truncate: (receiver: any, ...args: any[]) => (time.Duration_Truncate as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), format: (receiver: any, ...args: any[]) => (time.Duration_format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))}, methodSignatures: [$.methodSignature("Abs", [], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Hours", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Microseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Milliseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Minutes", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Nanoseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Round", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Seconds", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truncate", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("format", [["buf", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))]], [/* @__PURE__ */ $.basicType("int")])] }})
}

var __goscriptStatic73$value: any
function __goscriptStatic73(): any {
	return __goscriptStatic73$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic74$value: any
function __goscriptStatic74(): any {
	return __goscriptStatic74$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: __goscriptStatic73(), zero: () => $.markAsStructValue(new time.Time()) }})
}

var __goscriptStatic75$value: any
function __goscriptStatic75(): any {
	return __goscriptStatic75$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic76$value: any
function __goscriptStatic76(): any {
	return __goscriptStatic76$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: __goscriptStatic75(), zero: () => null }})
}

var __goscriptStatic77$value: any
function __goscriptStatic77(): any {
	return __goscriptStatic77$value ??= ($.overrideTypeMethods("io.Reader", "io.Reader", () => [$.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]])]))
}

var __goscriptStatic78$value: any
function __goscriptStatic78(): any {
	return __goscriptStatic78$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: __goscriptStatic77(), zero: () => null }})
}

var __goscriptStatic79$value: any
function __goscriptStatic79(): any {
	return __goscriptStatic79$value ??= ($.overrideTypeMethods("io.ReadWriter", "io.ReadWriter", () => [$.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]])]))
}

var __goscriptStatic80$value: any
function __goscriptStatic80(): any {
	return __goscriptStatic80$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: __goscriptStatic79(), zero: () => null }})
}

var __goscriptStatic81$value: any
function __goscriptStatic81(): any {
	return __goscriptStatic81$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 0), zero: () => $.arrayValue(new globalThis.Array<number>(0).fill(0)) }})
}

var __goscriptStatic82$value: any
function __goscriptStatic82(): any {
	return __goscriptStatic82$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), zero: () => $.arrayValue(new globalThis.Array<any>(2).fill(null)) }})
}

var __goscriptStatic83$value: any
function __goscriptStatic83(): any {
	return __goscriptStatic83$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.arrayType(({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), 2), zero: () => $.arrayValue(new globalThis.Array<(() => void) | null>(2).fill(null)) }})
}

var __goscriptStatic84$value: any
function __goscriptStatic84(): any {
	return __goscriptStatic84$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("M")] }, zero: () => null }})
}

var __goscriptStatic85$value: any
function __goscriptStatic85(): any {
	return __goscriptStatic85$value ??= ({String: (receiver: any) => (reflect.Kind_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic86$value: any
function __goscriptStatic86(): any {
	return __goscriptStatic86$value ??= (/* @__PURE__ */ $.basicType("uint", "reflect.Kind"))
}

var __goscriptStatic87$value: any
function __goscriptStatic87(): any {
	return __goscriptStatic87$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic88$value: any
function __goscriptStatic88(): any {
	return __goscriptStatic88$value ??= ({String: (receiver: any) => (MyStr_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic89$value: any
function __goscriptStatic89(): any {
	return __goscriptStatic89$value ??= (/* @__PURE__ */ $.basicType("string", "main.MyStr"))
}

var __goscriptStatic90$value: any
function __goscriptStatic90(): any {
	return __goscriptStatic90$value ??= ($.namedValueInterfaceValue<any>("ab", "main.MyStr", __goscriptStatic88(), __goscriptStatic89(), __goscriptStatic87()))
}

var __goscriptStatic91$value: any
function __goscriptStatic91(): any {
	return __goscriptStatic91$value ??= ({M: (receiver: any) => (MyInt_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic92$value: any
function __goscriptStatic92(): any {
	return __goscriptStatic92$value ??= (/* @__PURE__ */ $.basicType("int", "main.MyInt"))
}

var __goscriptStatic93$value: any
function __goscriptStatic93(): any {
	return __goscriptStatic93$value ??= ([$.methodSignature("M")])
}

var __goscriptStatic94$value: any
function __goscriptStatic94(): any {
	return __goscriptStatic94$value ??= ($.namedValueInterfaceValue<any>(1, "main.MyInt", __goscriptStatic91(), __goscriptStatic92(), __goscriptStatic93()))
}

var __goscriptStatic95$value: any
function __goscriptStatic95(): any {
	return __goscriptStatic95$value ??= ({M: (receiver: any) => $.pointerValue(receiver).M(__goscriptStatic54())})
}

var __goscriptStatic96$value: any
function __goscriptStatic96(): any {
	return __goscriptStatic96$value ??= (/* @__PURE__ */ $.genericStructType("main.G", "main.G[int]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]))
}

var __goscriptStatic97$value: any
function __goscriptStatic97(): any {
	return __goscriptStatic97$value ??= ({Abs: (receiver: any) => (time.Duration_Abs as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Hours: (receiver: any) => (time.Duration_Hours as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Microseconds: (receiver: any) => (time.Duration_Microseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Milliseconds: (receiver: any) => (time.Duration_Milliseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Minutes: (receiver: any) => (time.Duration_Minutes as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Nanoseconds: (receiver: any) => (time.Duration_Nanoseconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Round: (receiver: any, ...args: any[]) => (time.Duration_Round as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Seconds: (receiver: any) => (time.Duration_Seconds as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (time.Duration_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Truncate: (receiver: any, ...args: any[]) => (time.Duration_Truncate as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), format: (receiver: any, ...args: any[]) => (time.Duration_format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic98$value: any
function __goscriptStatic98(): any {
	return __goscriptStatic98$value ??= (/* @__PURE__ */ $.basicType("int64", "time.Duration"))
}

var __goscriptStatic99$value: any
function __goscriptStatic99(): any {
	return __goscriptStatic99$value ??= ([$.methodSignature("Abs", [], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Hours", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Microseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Milliseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Minutes", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Nanoseconds", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Round", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Seconds", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truncate", [["m", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("format", [["buf", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))]], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic100$value: any
function __goscriptStatic100(): any {
	return __goscriptStatic100$value ??= ($.namedValueInterfaceValue<any>(5n, "time.Duration", __goscriptStatic97(), __goscriptStatic98(), __goscriptStatic99()))
}

var __goscriptStatic101$value: any
function __goscriptStatic101(): any {
	return __goscriptStatic101$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptStatic102$value: any
function __goscriptStatic102(): any {
	return __goscriptStatic102$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, A: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic103$value: any
function __goscriptStatic103(): any {
	return __goscriptStatic103$value ??= ($.namedValueInterfaceValue<any>("a", "main.MyStr", __goscriptStatic88(), __goscriptStatic89(), __goscriptStatic87()))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
