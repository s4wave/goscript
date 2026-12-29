// Generated file based on inline_function_type_cast.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type Greeter = ((name: string) => string | globalThis.Promise<string>) | null

export async function main(): globalThis.Promise<void> {
	// 2. Create an inline variable with the inline function satisfying that type.
	let theInlineVar = $.functionValue((name: string): string => {
		return "Hello, " + name
	}, __goscriptStatic0())

	// 3. Use Greeter(theInlineVar) to cast to the Greeter declared function type.
	let castedGreeter = $.namedFunction(theInlineVar, "main.Greeter", __goscriptStatic1())

	// 4. Call that
	await $.println((castedGreeter!("Inline World") as string))

	// Test with a different signature
	type Adder = ((a: number, b: number) => number | globalThis.Promise<number>) | null
	let theInlineAdder = $.functionValue((a: number, b: number): number => {
		return a + b
	}, __goscriptStatic2())
	let castedAdder = $.namedFunction(theInlineAdder, "main.Adder", ({ kind: $.TypeKind.Function, name: "main.Adder", params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	await $.println((castedAdder!(5, 7) as number))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, name: "main.Greeter", params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
