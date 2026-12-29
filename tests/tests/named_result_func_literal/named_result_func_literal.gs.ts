// Generated file based on named_result_func_literal.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function makeLookup(): ((_p0: boolean) => [number, string] | globalThis.Promise<[number, string]>) | null {
	return $.functionValue((ok: boolean): [number, string] => {
		let value = 0
		let label = ""
		if (!ok) {
			return [value, label]
		}
		value = 7
		label = "set"
		return [value, label]
	}, __goscriptStatic0())
}

export async function main(): globalThis.Promise<void> {
	let lookup: ((_p0: boolean) => [number, string] | globalThis.Promise<[number, string]>) | null = makeLookup()

	let [value, label] = (lookup!(false) as [number, string])
	await $.println(value)
	await $.println($.stringEqual(label, ""))

	let __goscriptTuple0: any = (lookup!(true) as [number, string])
	value = __goscriptTuple0[0]
	label = __goscriptTuple0[1]
	await $.println(value)
	await $.println(label)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("bool")], results: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
