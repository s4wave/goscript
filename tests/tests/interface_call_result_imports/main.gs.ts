// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as dep1 from "@goscript/github.com/s4wave/goscript/tests/tests/interface_call_result_imports/dep1/index.js"
import * as dep2 from "@goscript/github.com/s4wave/goscript/tests/tests/interface_call_result_imports/dep2/index.js"
import "@goscript/github.com/s4wave/goscript/tests/tests/interface_call_result_imports/dep2/index.js"

export async function main(): globalThis.Promise<void> {
	let v = dep1.Make()
	await $.println((__goscriptAwait = (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<dep2.Value, null>) : $.pointerValue<Exclude<dep2.Value, null>>(v)).Value(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
