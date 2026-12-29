// Generated file based on defer_statement.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	__defer.defer(async () => { await $.println("deferred") })
	let release = $.functionValue(async (name: string) => {
		await using __defer = new $.AsyncDisposableStack()
		const __goscriptDeferArg0 = name
		__defer.defer(async () => { await $.println("func deferred", __goscriptDeferArg0) })
		await $.println("func body", name)
	}, __goscriptStatic0())
	await release("first")
	await release("second")
	await $.println("main")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
