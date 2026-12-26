// Generated file based on package_import_encoding_json_omitempty_pointer_interface.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as strings from "@goscript/strings/index.js"

export class Payload {
	public declare Ptr: $.VarRef<number> | null

	public declare IfaceZero: any

	public declare IfaceFalse: any

	public declare IfaceEmptyString: any

	public declare IfaceEmptySlice: any

	public declare IfaceEmptyMap: any

	public declare PtrNilIface: $.VarRef<any> | null

	public declare PtrBool: $.VarRef<boolean> | null

	constructor(__goscriptValue?: boolean, Ptr$?: $.VarRef<number> | null, IfaceZero$?: any, IfaceFalse$?: any, IfaceEmptyString$?: any, IfaceEmptySlice$?: any, IfaceEmptyMap$?: any, PtrNilIface$?: $.VarRef<any> | null, PtrBool$?: $.VarRef<boolean> | null) {
		this.Ptr = Ptr$ ?? (null! as $.VarRef<number> | null)
		this.IfaceZero = IfaceZero$ ?? (null! as any)
		this.IfaceFalse = IfaceFalse$ ?? (null! as any)
		this.IfaceEmptyString = IfaceEmptyString$ ?? (null! as any)
		this.IfaceEmptySlice = IfaceEmptySlice$ ?? (null! as any)
		this.IfaceEmptyMap = IfaceEmptyMap$ ?? (null! as any)
		this.PtrNilIface = PtrNilIface$ ?? (null! as $.VarRef<any> | null)
		this.PtrBool = PtrBool$ ?? (null! as $.VarRef<boolean> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Payload {
		return new Payload(true, this.Ptr, this.IfaceZero, this.IfaceFalse, this.IfaceEmptyString, this.IfaceEmptySlice, this.IfaceEmptyMap, this.PtrNilIface, this.PtrBool)
	}

	public __goscriptAssign(source: Payload): this {
		this.Ptr = source.Ptr
		this.IfaceZero = $.assignFieldValue(this.IfaceZero, source.IfaceZero)
		this.IfaceFalse = $.assignFieldValue(this.IfaceFalse, source.IfaceFalse)
		this.IfaceEmptyString = $.assignFieldValue(this.IfaceEmptyString, source.IfaceEmptyString)
		this.IfaceEmptySlice = $.assignFieldValue(this.IfaceEmptySlice, source.IfaceEmptySlice)
		this.IfaceEmptyMap = $.assignFieldValue(this.IfaceEmptyMap, source.IfaceEmptyMap)
		this.PtrNilIface = source.PtrNilIface
		this.PtrBool = source.PtrBool
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Payload",
		() => new Payload(),
		[],
		Payload,
		() => [{ name: "Ptr", key: "Ptr", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), tag: "json:\"ptr,omitempty\"" }, { name: "IfaceZero", key: "IfaceZero", type: { kind: $.TypeKind.Interface, methods: [] }, tag: "json:\"ifaceZero,omitempty\"" }, { name: "IfaceFalse", key: "IfaceFalse", type: { kind: $.TypeKind.Interface, methods: [] }, tag: "json:\"ifaceFalse,omitempty\"" }, { name: "IfaceEmptyString", key: "IfaceEmptyString", type: { kind: $.TypeKind.Interface, methods: [] }, tag: "json:\"ifaceEmptyString,omitempty\"" }, { name: "IfaceEmptySlice", key: "IfaceEmptySlice", type: { kind: $.TypeKind.Interface, methods: [] }, tag: "json:\"ifaceEmptySlice,omitempty\"" }, { name: "IfaceEmptyMap", key: "IfaceEmptyMap", type: { kind: $.TypeKind.Interface, methods: [] }, tag: "json:\"ifaceEmptyMap,omitempty\"" }, { name: "PtrNilIface", key: "PtrNilIface", type: /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }), tag: "json:\"ptrNilIface,omitempty\"" }, { name: "PtrBool", key: "PtrBool", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("bool")), tag: "json:\"ptrBool,omitempty\"" }]
	)
}

export async function main(): globalThis.Promise<void> {
	let zero = $.varRef(0)
	let falseValue = $.varRef(false)
	let nilIface: $.VarRef<any> = $.varRef(null! as any)
	let __goscriptTuple0: any = (json.Marshal($.structInterfaceValue(new Payload(true, zero, $.basicInterfaceValue(0, "int"), false, "", $.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), nilIface, falseValue), "main.Payload", "main.Payload")) as [$.Slice<number>, $.GoError])
	let out: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		fmt.Println("marshal error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	let text = $.bytesToString(out)
	fmt.Println("ptr emitted:", strings.Contains(text, "\"ptr\":"))
	fmt.Println("ifaceZero emitted:", strings.Contains(text, "\"ifaceZero\":"))
	fmt.Println("ifaceFalse emitted:", strings.Contains(text, "\"ifaceFalse\":"))
	fmt.Println("ifaceEmptyString emitted:", strings.Contains(text, "\"ifaceEmptyString\":"))
	fmt.Println("ifaceEmptySlice emitted:", strings.Contains(text, "\"ifaceEmptySlice\":"))
	fmt.Println("ifaceEmptyMap emitted:", strings.Contains(text, "\"ifaceEmptyMap\":"))
	fmt.Println("ptrNilIface emitted as null:", strings.Contains(text, "\"ptrNilIface\":null"))
	fmt.Println("ptrBool emitted:", strings.Contains(text, "\"ptrBool\":"))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
