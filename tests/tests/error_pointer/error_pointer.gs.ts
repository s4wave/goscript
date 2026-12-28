// Generated file based on error_pointer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type customErr = string

$.registerNamedValueType(
	"main.customErr",
	{Error: (receiver: any) => (customErr_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.customErr",
	{Error: (receiver: any) => (customErr_Error as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

export function customErr_Error(e: customErr): string {
	return e
}

export function setErr(err: $.VarRef<$.GoError> | null): void {
	err!.value = __goscriptStatic3()
}

export async function main(): globalThis.Promise<void> {
	let err: $.VarRef<$.GoError> = $.varRef(null! as $.GoError)
	setErr(err)
	if (err.value != null) {
		await $.println((__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>(err.value).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (customErr_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("string", "main.customErr"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.namedValueInterfaceValue<$.GoError>("pointer error", "main.customErr", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
