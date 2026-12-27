// Generated file based on interface_named_pointer_chan.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type intPtr = $.VarRef<number> | null

export type pointPtr = point | $.VarRef<point> | null

export type holderPtr = holder | $.VarRef<holder> | null

export type pipe = $.Channel<number> | null

export type source = $.Channel<number> | null

export type phase = $.Complex

export type getterPtr = getter | $.VarRef<getter> | null

export type cellPtr = cell | $.VarRef<cell> | null

export class point {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.X)
	}

	public __goscriptAssign(source: point): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		[],
		point,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class holder {
	public declare v: any

	constructor(__goscriptValue?: boolean, v$?: any) {
		this.v = v$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.v)
	}

	public __goscriptAssign(source: holder): this {
		this.v = $.assignFieldValue(this.v, source.v)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [/* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/interface_named_pointer_chan" })]
	)
}

export class getter {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): getter {
		return new getter(true, this.X)
	}

	public __goscriptAssign(source: getter): this {
		this.X = source.X
		return this
	}

	public Get(): number {
		const g: getter | $.VarRef<getter> | null = this;
		return $.pointerValue<getter>(g).X
	}

	static __typeInfo = $.registerStructType(
		"main.getter",
		() => new getter(),
		() => [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")], true)],
		getter,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
	)
}

export class cell {
	public declare V: any

	constructor(__goscriptValue?: boolean, V$?: any) {
		this.V = V$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): cell {
		return $.copyGenericInstance(this, new cell(true, $.copyElement(this.V)))
	}

	public __goscriptAssign(source: cell): this {
		this.V = $.assignFieldValue(this.V, source.V)
		return this
	}

	public Get(__typeArgs: $.GenericTypeArgs | undefined): any {
		const c: cell | $.VarRef<cell> | null = this;
		return $.copyElement($.pointerValue<cell>(c).V)
	}

	static __typeInfo = $.registerStructType(
		"main.cell",
		() => new cell(),
		() => [$.methodSignature("Get", [], [{ kind: $.TypeKind.Interface, methods: [] }], true)],
		cell,
		() => [/* @__PURE__ */ $.structField("V", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)]
	)
}

export class shared {
	public declare P: getterPtr

	public declare R: $.Channel<number> | null

	public declare S: $.Channel<number> | null

	public declare C: $.Channel<number> | null

	public declare Q: getter | $.VarRef<getter> | null

	public declare G: cellPtr

	constructor(__goscriptValue?: boolean, P$?: getterPtr, R$?: $.Channel<number> | null, S$?: $.Channel<number> | null, C$?: $.Channel<number> | null, Q$?: getter | $.VarRef<getter> | null, G$?: cellPtr) {
		this.P = P$ ?? (null! as getterPtr)
		this.R = R$ ?? (null! as $.Channel<number> | null)
		this.S = S$ ?? (null! as $.Channel<number> | null)
		this.C = C$ ?? (null! as $.Channel<number> | null)
		this.Q = Q$ ?? (null! as getter | $.VarRef<getter> | null)
		this.G = G$ ?? (null! as cellPtr)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): shared {
		return new shared(true, this.P, this.R, this.S, this.C, this.Q, this.G)
	}

	public __goscriptAssign(source: shared): this {
		this.P = source.P
		this.R = source.R
		this.S = source.S
		this.C = source.C
		this.Q = source.Q
		this.G = source.G
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.shared",
		() => new shared(),
		[],
		shared,
		() => [/* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.getter", "main.getterPtr"), [0], 0, true), /* @__PURE__ */ $.structField("R", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"), [1], 8, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "send"), [2], 16, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), [3], 24, true), /* @__PURE__ */ $.structField("Q", /* @__PURE__ */ $.pointerType("main.getter"), [4], 32, true), /* @__PURE__ */ $.structField("G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.cell", "main.cell[int]", () => [/* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]), "main.cellPtr"), [5], 40, true)]
	)
}

export function dynamicType(v: any): string {
	{
		const __goscriptTypeSwitchValue: any = v
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic0())) {
			case 0:
				{
					let t: $.VarRef<number> | null = $.typeAssert<$.VarRef<number> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))).value
					return "*int"
				}
				break
			case 1:
				{
					let t: intPtr = $.typeAssert<intPtr>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr")).value
					if (t == null) {
						return "nil intPtr"
					}
					return "intPtr"
				}
				break
			case 2:
				{
					let t: point | $.VarRef<point> | null = $.typeAssert<point | $.VarRef<point> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("main.point")).value
					return "*point"
				}
				break
			case 3:
				{
					let t: pointPtr = $.typeAssert<pointPtr>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr")).value
					return "pointPtr"
				}
				break
			case 4:
				{
					let t: $.Channel<number> | null = $.typeAssert<$.Channel<number> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")).value
					return "chan int"
				}
				break
			case 5:
				{
					let t: $.Channel<number> | null = $.typeAssert<$.Channel<number> | null>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive")).value
					return "<-chan int"
				}
				break
			case 6:
				{
					let t: pipe = $.typeAssert<pipe>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe")).value
					return "pipe"
				}
				break
			case 7:
				{
					let t: source = $.typeAssert<source>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive", "main.source")).value
					return "source"
				}
				break
			case 8:
				{
					let t: phase = $.typeAssert<phase>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("complex128", "main.phase")).value
					return "phase"
				}
				break
		}
	}
	return "other"
}

export function toAny(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
}

export async function main(): globalThis.Promise<void> {
	// Interfaces that hold the same pointer or channel as different types
	// keep their types and are not equal.
	let x = $.varRef(1)
	let s = new point(false, 3)
	let ch = $.makeChannel<number>(2, 0, "both")
	let values = $.arrayToSlice<any>([$.namedValueInterfaceValue<any>(x, "main.intPtr", {}, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr")), $.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.namedValueInterfaceValue<any>(s, "main.pointPtr", {}, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr")), $.interfaceValue(s, "*main.point", /* @__PURE__ */ $.pointerType("main.point")), $.namedValueInterfaceValue<any>(ch, "main.pipe", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe")), $.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")), $.namedValueInterfaceValue<any>(ch, "main.source", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive", "main.source")), $.namedValueInterfaceValue<any>(ch, "<-chan int", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive")), $.namedValueInterfaceValue<any>(null, "main.intPtr", {}, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr")), $.namedValueInterfaceValue<any>($.complex(1, 2), "main.phase", {}, /* @__PURE__ */ $.basicType("complex128", "main.phase"))])
	let m = $.makeMap<any, number>([])
	for (let __goscriptRangeTarget1 = values, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let v = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as any)
		$.mapSet(m, v, i)
		let equal = 0
		for (let __goscriptRangeTarget0 = values, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let w = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as any)
			if ($.comparableEqual(v, w)) {
				equal++
			}
		}
		let t = reflect.TypeOf(v)
		await $.println(dynamicType(v), v == null, equal, (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), reflect.Kind_String((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Kind(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)))
	}
	await $.println("keys:", $.len(m), $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(x, "main.intPtr", {}, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr")), 0)[0], $.mapGet<any, number, number>(m, $.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(ch, "main.pipe", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe")), 0)[0], $.mapGet<any, number, number>(m, $.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")), 0)[0], $.mapGet<any, number, number>(m, $.namedValueInterfaceValue<any>(ch, "main.source", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive", "main.source")), 0)[0])
	await $.println("generic:", $.comparableEqual(toAny(__goscriptStatic1(), x), $.plainSliceIndex(values!, 0)), $.comparableEqual(toAny(__goscriptStatic2(), ch), $.plainSliceIndex(values!, 4)), $.comparableEqual(toAny(__goscriptStatic3(), ch), $.plainSliceIndex(values!, 7)))

	// A pointer is a key by its address, whatever it points to.
	let p = $.varRef(new point(true, 1))
	let q = $.varRef(new point(true, 1))
	let h = $.varRef(new holder(true, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))))
	let k = $.varRef(new holder(true, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))))
	let pointers = $.makeMap<any, number>([[$.namedValueInterfaceValue<any>(p, "main.pointPtr", {}, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr")), 1], [$.namedValueInterfaceValue<any>(q, "main.pointPtr", {}, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr")), 2], [$.namedValueInterfaceValue<any>(h, "main.holderPtr", {}, /* @__PURE__ */ $.pointerType("main.holder", "main.holderPtr")), 3], [$.namedValueInterfaceValue<any>(k, "main.holderPtr", {}, /* @__PURE__ */ $.pointerType("main.holder", "main.holderPtr")), 4]])
	p.value.X = 2
	h.value.v = $.basicInterfaceValue(2, "int")
	let pp: any = $.namedValueInterfaceValue<any>(p, "main.pointPtr", {}, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr"))
	let qq: any = $.namedValueInterfaceValue<any>(q, "main.pointPtr", {}, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr"))
	await $.println("pointers:", $.len(pointers), $.mapGet<any, number, number>(pointers, pp, 0)[0], $.mapGet<any, number, number>(pointers, qq, 0)[0], $.mapGet<any, number, number>(pointers, $.namedValueInterfaceValue<any>(h, "main.holderPtr", {}, /* @__PURE__ */ $.pointerType("main.holder", "main.holderPtr")), 0)[0], $.comparableEqual(pp, qq), $.comparableEqual(pp, pp))

	// The values in the interfaces share their storage.
	$.mustTypeAssert<intPtr>($.plainSliceIndex(values!, 0), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr"))!.value = 5
	$.pointerValue<point>($.mustTypeAssert<pointPtr>($.plainSliceIndex(values!, 2), /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr"))).X = 9
	await $.chanSend($.mustTypeAssert<pipe>($.plainSliceIndex(values!, 4), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe")), 7)
	await $.println("shared:", x.value, $.pointerValue<point>(s).X, await $.chanRecv($.mustTypeAssert<source>($.plainSliceIndex(values!, 6), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive", "main.source"))))

	// Package reflect and fmt see the pointer and the channel.
	let v = reflect.ValueOf($.plainSliceIndex(values!, 0))
	v.Elem().SetInt(8n)
	await reflect.ValueOf($.plainSliceIndex(values!, 4)).Send(reflect.ValueOf($.basicInterfaceValue(4, "int")))
	let [received, ] = await reflect.ValueOf($.plainSliceIndex(values!, 6)).Recv()
	await $.println("reflect:", x.value, received.Int(), reflect.ValueOf($.plainSliceIndex(values!, 2)).Elem().Field(0).Int())
	await $.println("deep:", reflect.DeepEqual($.plainSliceIndex(values!, 2), $.namedValueInterfaceValue<any>(new point(false, 9), "main.pointPtr", {}, /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr"))), reflect.DeepEqual($.plainSliceIndex(values!, 2), $.interfaceValue(s, "*main.point", /* @__PURE__ */ $.pointerType("main.point"))))
	await $.println((fmt.Sprintf("%v %+v %v %T", $.plainSliceIndex(values!, 2), $.plainSliceIndex(values!, 2), $.plainSliceIndex(values!, 8), $.plainSliceIndex(values!, 6)) as string))
	await reflectedFields()
}

export async function reflectedFields(): globalThis.Promise<void> {
	let g = new getter(false, 3)
	let ch = $.makeChannel<number>(1, 0, "both")
	let c = $.genericInstance(new cell(false, 4), __goscriptStatic5)
	let ptr: any = $.interfaceValue(g, "*main.getter", /* @__PURE__ */ $.pointerType("main.getter"))
	let __goscriptShadow0: any = $.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))
	let fields = reflect.ValueOf($.structInterfaceValue(new shared(true, g, ch, ch, ch, g, c), "main.shared", "main.shared"))
	for (let __goscriptRangeCount0 = fields.NumField(), i = 0; i < __goscriptRangeCount0; i++) {
		let v = fields.Field(i).Interface()
		let [, _get] = $.typeAssertTuple<any>(v, __goscriptStatic6())
		let again = fields.Field(i).Interface()
		fmt.Printf("field: %T %v %v %v %v\n", v, _get, $.comparableEqual(v, ptr), $.comparableEqual(v, __goscriptShadow0), $.comparableEqual(v, again))
		fmt.Println($.comparableEqual(reflect.TypeOf(v), fields.Field(i).Type()), reflect.ValueOf(v).Pointer() == fields.Field(i).Pointer())

		let __goscriptTuple0: any = $.typeAssertTuple<any>(ptr, __goscriptStatic6())
		_get = __goscriptTuple0[1]
		let [, both] = $.typeAssertTuple<$.Channel<number> | null>(__goscriptShadow0, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))
		fmt.Printf("others: %T %T %v %v %v %v\n", ptr, __goscriptShadow0, _get, both, $.comparableEqual(ptr, $.interfaceValue(g, "*main.getter", /* @__PURE__ */ $.pointerType("main.getter"))), $.comparableEqual(__goscriptShadow0, $.interfaceValue(ch, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))))
	}

	// The boxed channels send and receive.
	await $.chanSend($.mustTypeAssert<$.Channel<number> | null>(fields.Field(2).Interface(), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "send")), 5)
	fmt.Println("received:", $.basicInterfaceValue(await $.chanRecv($.mustTypeAssert<$.Channel<number> | null>(fields.Field(1).Interface(), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"))), "int"))
	await reflect.ValueOf(fields.Field(2).Interface()).Send(reflect.ValueOf($.basicInterfaceValue(6, "int")))
	let [r, ok] = await reflect.ValueOf(fields.Field(1).Interface()).Recv()
	fmt.Println("received:", $.structInterfaceValue(r, "reflect.Value", __goscriptStatic7()), ok)

	// A nil pointer or channel keeps its type.
	let empty = reflect.ValueOf($.structInterfaceValue(new shared(true), "main.shared", "main.shared"))
	for (let __goscriptRangeCount1 = empty.NumField(), i = 0; i < __goscriptRangeCount1; i++) {
		let v = empty.Field(i).Interface()
		fmt.Printf("nil: %T %v %v\n", v, v == null, $.comparableEqual(v, empty.Field(i).Interface()))
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr"), /* @__PURE__ */ $.pointerType("main.point"), /* @__PURE__ */ $.pointerType("main.point", "main.pointPtr"), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe"), /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive", "main.source"), /* @__PURE__ */ $.basicType("complex128", "main.phase")]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"), "main.intPtr"), zero: () => null }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both", "main.pipe"), zero: () => null }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"), zero: () => null }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([{Get: (receiver: any) => (cell.prototype.Get as any).call($.pointerValueOrNil(receiver), __goscriptStatic4())}, [$.methodSignature("Get", [], [/* @__PURE__ */ $.basicType("int")], true, false)]])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Get", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("int") }] }] })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
