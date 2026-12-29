// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function wrap(fn: (() => number | globalThis.Promise<number>) | null, ch: $.Channel<number> | null): globalThis.Promise<(() => number | globalThis.Promise<number>) | null> {
	return $.functionValue(async (): globalThis.Promise<number> => {
		return await $.chanRecv(ch)
	}, __goscriptStatic0())
}

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<number>(1, 0, "both")
	let fn: (() => number | globalThis.Promise<number>) | null = $.functionValue((): number => {
		return 1
	}, __goscriptStatic0())
	fn = await wrap(fn, ch)
	await $.chanSend(ch, 9)
	await $.println((__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
