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

export function dynamicType(v: any): string {
	{
		const __goscriptTypeSwitchValue = v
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

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}
