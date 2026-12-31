// Generated file based on imported_generic_function.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as helper from "@goscript/github.com/s4wave/goscript/tests/tests/imported_generic_function/helper/index.js"

export function collectValues(value: helper.Value | null): [$.Slice<helper.Value | null>, $.GoError] {
	const __goscriptReturn0 = helper.Collect(__goscriptStatic0(), value)
	return [(__goscriptReturn0[0] as $.Slice<helper.Value | null>), __goscriptReturn0[1]]
	throw new globalThis.Error("goscript: unreachable return")
}

export function collectAssigned(value: helper.Value | null): [$.Slice<helper.Value | null>, $.GoError] {
	let __goscriptTuple0: any = helper.Collect(__goscriptStatic0(), value)
	let values: $.Slice<helper.Value | null> = (__goscriptTuple0[0] as $.Slice<helper.Value | null>)
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		return [null, err]
	}
	return [values, null]
}

export function wrapper(__typeArgs: $.GenericTypeArgs | undefined): ((_p0: any) => helper.Box | globalThis.Promise<helper.Box>) | null {
	return $.functionValue((value: any): helper.Box => helper.Wrap({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, value), ({ kind: $.TypeKind.Function, params: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }], results: [$.genericStructType("helper.Box", $.genericTypeName("helper.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("Value", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)])] } as $.FunctionTypeInfo))
}

export function pack(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.typeParamInterfaceValue<any>(v, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })
}

export function roundTrip(__typeArgs: $.GenericTypeArgs | undefined, value: any): boolean {
	let b = $.varRef((helper.Wrap({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, $.copyElement(value)) as helper.Box))
	let __goscriptTuple1: any = $.typeAssertTuple<helper.Box | $.VarRef<helper.Box> | null>(pack({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType($.genericStructType("helper.Box", $.genericTypeName("helper.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("Value", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)])), zero: () => null }}, b), /* @__PURE__ */ $.pointerType($.genericStructType("helper.Box", $.genericTypeName("helper.Box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("Value", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true)])))
	let p: helper.Box | $.VarRef<helper.Box> | null = __goscriptTuple1[0]
	let ok: boolean = __goscriptTuple1[1]
	return ok && ((p === b || ($.pointerAliasesMade || (p as any)?.__goElementBacking !== undefined) && $.pointerEqual(p, b)))
}

export async function main(): globalThis.Promise<void> {
	await $.println("inferred:", (wrapper(__goscriptStatic1())!(12) as helper.Box).Value, roundTrip(__goscriptStatic2(), 17n))
	let box = (helper.Wrap(__goscriptStatic1(), 21) as helper.Box)
	await $.println("wrapped:", box.Value)
	let __goscriptTuple2: any = collectValues($.structInterfaceValue<helper.Value | null>(new helper.IntValue(true, 34), "helper.IntValue", "helper.IntValue"))
	let values: $.Slice<helper.Value | null> = __goscriptTuple2[0]
	let err: $.GoError = __goscriptTuple2[1]
	if (err != null) {
		await $.println((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	await $.println("collected:", (__goscriptAwait = $.pointerValue<Exclude<helper.Value, null>>($.plainSliceIndex(values!, 0)).GetValue(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let __goscriptTuple3: any = collectAssigned($.structInterfaceValue<helper.Value | null>(new helper.IntValue(true, 35), "helper.IntValue", "helper.IntValue"))
	let assigned: $.Slice<helper.Value | null> = __goscriptTuple3[0]
	err = __goscriptTuple3[1]
	if (err != null) {
		await $.println((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	await $.println("assigned:", (__goscriptAwait = $.pointerValue<Exclude<helper.Value, null>>($.plainSliceIndex(assigned!, 0)).GetValue(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "helper.Value", zero: () => null, methods: {GetValue: (receiver: any) => receiver.GetValue()} }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
