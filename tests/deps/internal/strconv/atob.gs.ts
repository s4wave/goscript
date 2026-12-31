// Generated file based on atob.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_atoi from "./atoi.gs.ts"
import "./atoi.gs.ts"

export function ParseBool(str: string): [boolean, $.GoError] {
	switch (str) {
		case "1":
		case "t":
		case "T":
		case "true":
		case "TRUE":
		case "True":
		{
			return [true, null]
			break
		}
		case "0":
		case "f":
		case "F":
		case "false":
		case "FALSE":
		case "False":
		{
			return [false, null]
			break
		}
	}
	return [false, __goscriptStatic3()]
}

export function FormatBool(b: boolean): string {
	if (b) {
		return "true"
	}
	return "false"
}

export function AppendBool(dst: $.Slice<number>, b: boolean): $.Slice<number> {
	if (b) {
		return $.appendSlice(dst, $.stringToBytes("true"), $.byteSliceHint)
	}
	return $.appendSlice(dst, $.stringToBytes("false"), $.byteSliceHint)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (__goscript_atoi.Error_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("int", "strconv·f5y6by.Error"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.namedValueInterfaceValue<$.GoError>(2, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}
