// Generated file based on function_slice_call.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let callbacks: $.Slice<((_p0: number) => number | globalThis.Promise<number>) | null> = null! as $.Slice<((_p0: number) => number | globalThis.Promise<number>) | null>
	callbacks = $.appendOne(callbacks, $.functionValue((value: number): number => {
		return value + 1
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)), $.appendZeros.nil)
	let value = ($.plainSliceIndex(callbacks!, 0)!(2) as number)
	await $.println("value:", value)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
