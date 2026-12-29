// Generated file based on async_func_lit_switch_await.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export let fn: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null = null! as ((_p0: number) => boolean | globalThis.Promise<boolean>) | null

export function __goscript_set_fn(__goscriptValue: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): void {
	fn = __goscriptValue
}

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<boolean>(1, false, "both")
	await $.chanSend(ch, true)
	fn = $.functionValue(async (value: number): globalThis.Promise<boolean> => {
		switch (value) {
			case 0:
			{
				return await $.chanRecv(ch)
				break
			}
			default:
			{
				return false
				break
			}
		}
	}, __goscriptStatic0())
	await $.println((__goscriptAwait = fn!(0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
