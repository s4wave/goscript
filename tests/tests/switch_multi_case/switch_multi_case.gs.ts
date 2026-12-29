// Generated file based on switch_multi_case.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let stdNumMonth = 1
	let stdZeroMonth = 2
	// stdLongMonth := 3 // Not used in this specific example but good for context

	let month = 0
	let value = "someValue"
	let err: $.GoError = null! as $.GoError

	let getnum = $.functionValue((v: string, flag: boolean): [number, string, $.GoError] => {
		if (flag) {
			return [12, v + "_processed_flag_true", null]
		}
		return [1, v + "_processed_flag_false", null]
	}, __goscriptStatic0())

	let std = 2

	switch (std) {
		case stdNumMonth:
		case stdZeroMonth:
		{
			let __goscriptTuple0: any = getnum(value, std == stdZeroMonth)
			month = __goscriptTuple0[0]
			value = __goscriptTuple0[1]
			err = __goscriptTuple0[2]
			if (err != null) {
				await $.println("Error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			}
			await $.println("Month:", month, "Value:", value)
			break
		}
		case 3:
		{
			await $.println("Std is 3")
			break
		}
		default:
		{
			await $.println("Default case")
			break
		}
	}

	std = 1
	switch (std) {
		case stdNumMonth:
		case stdZeroMonth:
		{
			let __goscriptTuple1: any = getnum(value, std == stdZeroMonth)
			month = __goscriptTuple1[0]
			value = __goscriptTuple1[1]
			err = __goscriptTuple1[2]
			if (err != null) {
				await $.println("Error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			}
			await $.println("Month:", month, "Value:", value)
			break
		}
		case 3:
		{
			await $.println("Std is 3")
			break
		}
		default:
		{
			await $.println("Default case")
			break
		}
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool")], results: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string"), "error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
