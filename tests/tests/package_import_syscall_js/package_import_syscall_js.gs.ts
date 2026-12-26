// Generated file based on package_import_syscall_js.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sync from "@goscript/sync/index.js"
import * as js from "@goscript/syscall/js/index.js"

export async function main(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let global = $.markAsStructValue($.cloneStructValue(js.Global()))
	$.markAsStructValue($.cloneStructValue(global)).Set("__GOSCRIPT_JS_TEST__", $.structInterfaceValue($.markAsStructValue($.cloneStructValue(js.ValueOf($.interfaceValue($.makeMap<string, any>([["name", "goscript"], ["nums", $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), $.basicInterfaceValue(2, "int"), $.basicInterfaceValue(3, "int")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))]]), "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))))), "js.Value", __goscriptStatic0()))
	let obj = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(global)).Get("__GOSCRIPT_JS_TEST__")))
	await $.println("type:", js.Type_String($.markAsStructValue($.cloneStructValue(obj)).Type()))
	await $.println("name:", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(obj)).Get("name"))).String())
	await $.println("length:", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(obj)).Get("nums"))).Length())

	let cb = $.markAsStructValue($.cloneStructValue(js.FuncOf($.functionValue((_this: js.Value, args: $.Slice<js.Value>): any => {
		return $.basicInterfaceValue($.markAsStructValue($.cloneStructValue($.plainSliceIndex(args!, 0))).Int() + 1, "int")
	}, ({ kind: $.TypeKind.Function, params: ["js.Value", /* @__PURE__ */ $.sliceType("js.Value")], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))))
	const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => __receiver.Release())($.markAsStructValue($.cloneStructValue(cb))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "syscall/js.Func.Release-fm")
	__defer.defer(() => { __goscriptDeferCallee0() })
	await $.println("callback:", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(cb)).Invoke($.basicInterfaceValue(41, "int")))).Int())

	let bytes = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(global)).Get("Uint8Array"))).New($.basicInterfaceValue(3, "int"))))
	$.markAsStructValue($.cloneStructValue(bytes)).SetIndex(0, $.basicInterfaceValue(65, "int"))
	$.markAsStructValue($.cloneStructValue(bytes)).SetIndex(1, $.basicInterfaceValue(66, "int"))
	$.markAsStructValue($.cloneStructValue(bytes)).SetIndex(2, $.basicInterfaceValue(67, "int"))
	let dst = $.makeSlice<number>(3, undefined, "byte")
	js.CopyBytesToGo(dst, $.markAsStructValue($.cloneStructValue(bytes)))
	await $.println("bytes:", $.bytesToString(dst))

	// A JavaScript exception surfaces as a js.Error panic.
	await (async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				{
					let [err, ok] = $.typeAssertTuple<js.Error>($.recover(__goscriptPanic), "js.Error")
					if (ok) {
						await $.println("recovered:", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(err)).Get("name"))).String())
					}
				}
			})() })
			$.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(global)).Get("JSON"))).Call("parse", "{")
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	})()

	await funcOfValues()
	await funcOfSuspend()
	await valueOfNil()
}

export async function wrap(fn: ((_this: js.Value, args: $.Slice<js.Value>) => any | globalThis.Promise<any>) | null): globalThis.Promise<js.Func> {
	let jsFunc = $.functionValue(async (_this: js.Value, args: $.Slice<js.Value>): globalThis.Promise<any> => {
		return fn!($.markAsStructValue($.cloneStructValue(_this)), args)
	}, ({ kind: $.TypeKind.Function, params: ["js.Value", /* @__PURE__ */ $.sliceType("js.Value")], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	return $.markAsStructValue($.cloneStructValue(js.FuncOf(jsFunc)))
}

export async function funcOfValues(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let add = await wrap($.functionValue((_this: js.Value, args: $.Slice<js.Value>): any => {
		return $.basicInterfaceValue($.markAsStructValue($.cloneStructValue($.plainSliceIndex(args!, 0))).Int() + $.markAsStructValue($.cloneStructValue($.plainSliceIndex(args!, 1))).Int(), "int")
	}, ({ kind: $.TypeKind.Function, params: ["js.Value", /* @__PURE__ */ $.sliceType("js.Value")], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => __receiver.Release())($.markAsStructValue($.cloneStructValue(add))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "syscall/js.Func.Release-fm")
	__defer.defer(() => { __goscriptDeferCallee1() })
	await $.println("wrapped type:", js.Type_String($.markAsStructValue($.cloneStructValue(add)).Type()))

	let fn: ((_this: js.Value, args: $.Slice<js.Value>) => any | globalThis.Promise<any>) | null = null! as ((_this: js.Value, args: $.Slice<js.Value>) => any | globalThis.Promise<any>) | null
	fn = $.functionValue((_this: js.Value, args: $.Slice<js.Value>): any => {
		return "from variable"
	}, ({ kind: $.TypeKind.Function, params: ["js.Value", /* @__PURE__ */ $.sliceType("js.Value")], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	let direct = $.markAsStructValue($.cloneStructValue(js.FuncOf(fn)))
	const __goscriptDeferCallee2 = $.functionValue(((__receiver) => () => __receiver.Release())($.markAsStructValue($.cloneStructValue(direct))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "syscall/js.Func.Release-fm")
	__defer.defer(() => { __goscriptDeferCallee2() })
	await $.println("direct:", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(direct)).Invoke())).String())
}

export async function funcOfSuspend(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let mu = $.varRef($.markAsStructValue(new sync.Mutex()))
	let done = $.makeChannel<string>(2, "", "both")
	let handler = await wrap($.functionValue(async (_this: js.Value, args: $.Slice<js.Value>): globalThis.Promise<any> => {
		using __defer = new $.DisposableStack()
		await mu.value.Lock()
		__defer.defer(() => { mu.value.Unlock() })
		await $.chanSend(done, "handled " + $.markAsStructValue($.cloneStructValue($.plainSliceIndex(args!, 0))).String())
		return null
	}, ({ kind: $.TypeKind.Function, params: ["js.Value", /* @__PURE__ */ $.sliceType("js.Value")], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	const __goscriptDeferCallee3 = $.functionValue(((__receiver) => () => __receiver.Release())($.markAsStructValue($.cloneStructValue(handler))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "syscall/js.Func.Release-fm")
	__defer.defer(() => { __goscriptDeferCallee3() })

	$.markAsStructValue($.cloneStructValue(handler)).Invoke("first")
	await $.println(await $.chanRecv(done))
	$.markAsStructValue($.cloneStructValue(handler)).Invoke("second")
	await $.println(await $.chanRecv(done))
}

export function features(): $.Slice<any> {
	let out: $.Slice<any> = null! as $.Slice<any>
	return out
}

export async function valueOfNil(): globalThis.Promise<void> {
	await $.println("nil slice:", js.Type_String($.markAsStructValue($.cloneStructValue(js.ValueOf($.interfaceValue(null, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))))).Type()), $.markAsStructValue($.cloneStructValue(js.ValueOf($.interfaceValue(null, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))))).Length())
	await $.println("nil map:", js.Type_String($.markAsStructValue($.cloneStructValue(js.ValueOf($.interfaceValue(null, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))))).Type()))

	let desc = $.makeMap<string, any>([["label", ""], ["requiredFeatures", $.interfaceValue(features(), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))], ["limits", $.interfaceValue(null, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))]])
	let v = $.markAsStructValue($.cloneStructValue(js.ValueOf($.interfaceValue(desc, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })))))
	await $.println("nested slice:", js.Type_String($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(v)).Get("requiredFeatures"))).Type()), $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(js.Global())).Get("Array"))).Call("isArray", $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(v)).Get("requiredFeatures"))), "js.Value", __goscriptStatic0())))).Bool())
	await $.println("nested map:", js.Type_String($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(v)).Get("limits"))).Type()))

	let nothing: any = null! as any
	await $.println("nil interface:", js.Type_String($.markAsStructValue($.cloneStructValue(js.ValueOf(nothing))).Type()))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("js.Value", "js.Value", () => [$.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Call", [["m", /* @__PURE__ */ $.basicType("string")], ["args", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })]], ["js.Value"], false, true), $.methodSignature("Delete", [["p", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Equal", [["w", "js.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Get", [["p", /* @__PURE__ */ $.basicType("string")]], ["js.Value"]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["js.Value"]), $.methodSignature("InstanceOf", [["t", "js.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Invoke", [["args", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })]], ["js.Value"], false, true), $.methodSignature("IsNaN", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsNull", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsUndefined", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Length", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("New", [["args", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })]], ["js.Value"], false, true), $.methodSignature("Set", [["p", /* @__PURE__ */ $.basicType("string")], ["x", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("SetIndex", [["i", /* @__PURE__ */ $.basicType("int")], ["x", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Truthy", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], [/* @__PURE__ */ $.basicType("int", "js.Type")])]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
