// Generated file based on async_func_lit_select.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"

export async function main(): globalThis.Promise<void> {
	if (false) {
		let fn = $.functionValue(async (): globalThis.Promise<boolean> => {
			const __goscriptSelect0 = await $.selectStatement([], true)
			switch (__goscriptSelect0.id) {
				default:
				{
					return true
					break
				}
			}
		}, ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
		fn
	}
	fmt.Println("select literal ok")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
