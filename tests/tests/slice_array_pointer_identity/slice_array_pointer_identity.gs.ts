// Generated file based on slice_array_pointer_identity.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type Shorts = $.Slice<number>

$.registerNamedType("main.Shorts", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")));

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
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int32") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.basicType("int32") }]
	)
}

export function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): void {
	fmt.Println(name, (f!() as any))
}

export function at(p: any): number {
	return $.unsafeAddress(p)
}

export function conv<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): $.VarRef<any> | null {
	return $.sliceToArrayPointer<any>(s, 2)
}

export async function main(): globalThis.Promise<void> {
	let s = ($.typedSliceOf(Uint16Array, [1, 2, 3, 4]) as $.Slice<number>)
	let b = new Uint8Array([1, 2, 3]) as $.Slice<number>
	let ss = $.arrayToSlice<string>(["a", "b", "c"])
	let ps = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
	_try("nil", $.functionValue((): any => {
		let n: $.Slice<number> = null! as $.Slice<number>
		return $.sliceToArrayPointer<number>(n, 0) == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("empty", $.functionValue((): any => {
		return $.sliceToArrayPointer<number>(($.typedSliceOf(Uint16Array, []) as $.Slice<number>), 0) != null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr", $.functionValue((): any => {
		return $.unsafePointerEqual($.unsafePointer($.sliceToArrayPointer<number>($.goSlice(s, 1, undefined), 2), __goscriptStatic0()), $.unsafePointer($.indexRef(s!, 1), __goscriptStatic1()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr b", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer(($.sliceToArrayPointer<number>($.goSlice(b, 1, undefined), 2, "byte") as $.VarRef<Uint8Array> | null), __goscriptStatic2())), at($.unsafePointer($.indexRef(b!, 0), __goscriptStatic3()))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr s", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.sliceToArrayPointer<string>($.goSlice(ss, 1, undefined), 2), __goscriptStatic4())), at($.unsafePointer($.indexRef(ss!, 0), __goscriptStatic5()))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("addr p", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.fieldRef($.elementPart($.pointedPart<P[]>($.sliceToArrayPointer<P>($.goSlice(ps, 1, undefined), 1)), 0), "Y"), __goscriptStatic6())), at(($.indexRef(ps!, 0) as any))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq", $.functionValue((): any => {
		return $.pointerEqual($.sliceToArrayPointer<number>(s, 2), $.sliceToArrayPointer<number>(s, 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("ne", $.functionValue((): any => {
		return $.pointerEqual($.sliceToArrayPointer<number>(s, 2), $.sliceToArrayPointer<number>($.goSlice(s, 1, undefined), 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq gen", $.functionValue((): any => {
		return $.pointerEqual(conv(__goscriptStatic7(), ss), $.sliceToArrayPointer<string>(ss, 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq iface", $.functionValue((): any => {
		let a: any = $.interfaceValue($.sliceToArrayPointer<number>(s, 2), "*[2]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))
		let __goscriptShadow0: any = $.interfaceValue($.sliceToArrayPointer<number>(s, 2), "*[2]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))
		return $.comparableEqual(a, __goscriptShadow0)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("eq key", $.functionValue((): any => {
		let m = $.makeMap<$.VarRef<number[]> | null, number>([[$.sliceToArrayPointer<number>(s, 2), 1]], /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))
		return $.basicInterfaceValue($.mapGet<$.VarRef<number[]> | null, number, number>(m, $.sliceToArrayPointer<number>(s, 2), 0)[0], "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("cast", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafeByteView<$.VarRef<number> | null>(($.sliceToArrayPointer<number>($.goSlice(s, 2, undefined), 2) as any), __goscriptStatic8(), __goscriptStatic0())!.value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("elem", $.functionValue((): any => {
		return $.indexAddress($.pointerValue<number[]>($.sliceToArrayPointer<number>($.goSlice(s, 1, undefined), 2)), 1) == $.indexAddress(s!, 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice", $.functionValue((): any => {
		let p = $.sliceToArrayPointer<number>($.goSlice(s, 1, undefined), 2)
		let q = $.goSlice($.pointedPart<number[]>(p), undefined, undefined)
		$.sliceElems(q!)[$.sliceSlot(q!, 0)] = 20
		return (fmt.Sprint($.interfaceValue(s, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))), $.basicInterfaceValue($.sliceLen(q), "int"), $.basicInterfaceValue($.cap(q), "int"), $.indexAddress(q!, 0) == $.indexAddress(s!, 1)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))

	// The slice type can be a type parameter too.
	let named = (($.typedSliceOf(Uint16Array, [1, 2, 3, 4]) as $.Slice<number>) as Shorts)
	let __goscriptTuple0: any = convSlice(__goscriptStatic9(), (named as Shorts))
	let arr: number[] = (__goscriptTuple0[0] as number[])
	let ptr: $.VarRef<number[]> | null = (__goscriptTuple0[1] as $.VarRef<number[]> | null)
	fmt.Println("param", $.interfaceValue(arr, "[2]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)), $.interfaceValue($.cloneArrayValue($.pointerValue<number[]>(ptr)), "[1]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 1)), $.interfaceValue(named, "main.Shorts", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"), "main.Shorts")), $.unsafePointerEqual($.unsafePointer(ptr, __goscriptStatic10()), $.unsafePointer($.indexRef(named!, 2), __goscriptStatic1())))
	let raw = new Uint8Array([1, 2, 3, 4]) as $.Slice<number>
	let __goscriptTuple1: any = convSlice(__goscriptStatic11(), raw)
	let arrB: Uint8Array = (__goscriptTuple1[0] as Uint8Array)
	let ptrB: $.VarRef<Uint8Array> | null = (__goscriptTuple1[1] as $.VarRef<Uint8Array> | null)
	fmt.Println("param b", $.interfaceValue(arrB, "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), $.interfaceValue($.cloneArrayValue($.pointerValue<Uint8Array>(ptrB)), "[1]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 1)), $.interfaceValue(raw, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.unsafePointerEqual($.unsafePointer(ptrB, __goscriptStatic12()), $.unsafePointer($.indexRef(raw!, 2), __goscriptStatic3())))
}

export function convSlice(__typeArgs: $.GenericTypeArgs | undefined, s: any): [any, $.VarRef<any> | null] {
	let arr = $.cloneArrayValue($.sliceToArray<any>($.goSlice(s, 1, undefined), 2), /* @__PURE__ */ $.arrayType(__typeArgs?.["E"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	let ptr = $.sliceToArrayPointer<any>($.goSlice(s, 2, undefined), 1)
	arr[0] = $.copyElement($.arrayIndex(s!, 0))
	$.pointerValue<any>(ptr)[0] = $.copyElement($.arrayIndex(s!, 1))
	return [arr, ptr]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 2, align: 1, kind: "array", length: 2, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 32, align: 8, kind: "array", length: 2, element: { size: 16, align: 8, kind: "reference", reference: "string" } })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "int32" })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"), "main.Shorts"), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 2, align: 2, kind: "array", length: 1, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 1, align: 1, kind: "array", length: 1, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
