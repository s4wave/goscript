// Generated file based on call_returned_function_async.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function getAdder(x: number): ((_p0: number) => number | globalThis.Promise<number>) | null {
	return $.functionValue((y: number): number => {
		return x + y
	}, __goscriptStatic0())
}

export function asyncAdd(a: number, b: number): number {
	return a + b
}

export function getAsyncAdder(x: number): ((_p0: number) => number | globalThis.Promise<number>) | null {
	return $.functionValue((y: number): number => {
		return asyncAdd(x, y)
	}, __goscriptStatic0())
}

export async function main(): globalThis.Promise<void> {
	// Direct call of returned function - not async
	let result1 = (getAdder(5)!(3) as number)
	await $.println("Result 1:", result1)

	// Direct call of returned function - with async call inside
	let result2 = (getAsyncAdder(10)!(7) as number)
	await $.println("Result 2:", result2)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
