// Generated file based on b.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_a from "./a.gs.ts"
import * as __goscript_package_init from "./__goscript_package_init.gs.ts"

function __goscriptInit0(): void {
	__goscript_a.__goscript_set_hook($.functionValue((): number => {
		return 2
	}, __goscriptStatic0()))
}

export async function main(): globalThis.Promise<void> {
	await $.println(__goscript_a.read())
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

export { __goscriptInit0 }

await __goscript_package_init.__goscript_package_init()

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
