// Generated file based on pprof_labels_do.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as pprof from "@goscript/runtime/pprof/index.js"

export async function main(): globalThis.Promise<void> {
	let labels = $.markAsStructValue($.cloneStructValue(pprof.Labels("rpc", "svc/Method", "client", "a")))
	let ctx = pprof.WithLabels($.pointerValueOrNil(context.Background())!, $.markAsStructValue($.cloneStructValue(pprof.Labels("client", "b", "pid", "7"))))

	let ch = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(ch, 17)
	let value = 0
	await pprof.Do($.pointerValueOrNil(ctx)!, labels, $.functionValue(async (ctx: context.Context | null) => {
		value = await $.chanRecv(ch)
		let [rpc, ok] = pprof.Label($.pointerValueOrNil(ctx)!, "rpc")
		await $.println("rpc", rpc, ok)
		await pprof.ForLabels($.pointerValueOrNil(ctx)!, $.functionValue(async (key: string, value: string): globalThis.Promise<boolean> => {
			await $.println("label", key, value)
			return !$.stringEqual(key, "pid")
		}, __goscriptStatic0()))
	}, __goscriptStatic1()))
	await $.println("value", value)

	let [, ok] = pprof.Label($.pointerValueOrNil(ctx)!, "rpc")
	await $.println("outer rpc", ok)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: ["context.Context"], results: [] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
