// Generated file based on func_literal.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let greet = $.functionValue((name: string): string => {
		return "Hello, " + name
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))

	let message = greet("world")
	await $.println(message)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
