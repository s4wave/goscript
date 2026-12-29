// Generated file based on function_returns_function.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function getAdder(x: number): ((_p0: number) => number | globalThis.Promise<number>) | null {
	return $.functionValue((y: number): number => {
		return x + y
	}, __goscriptStatic0())
}

export async function main(): globalThis.Promise<void> {
	let adder: ((_p0: number) => number | globalThis.Promise<number>) | null = getAdder(5)
	let result = (adder!(3) as number)
	await $.println("Result:", result)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
