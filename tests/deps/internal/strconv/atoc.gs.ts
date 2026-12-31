// Generated file based on atoc.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_atof from "./atof.gs.ts"
import * as __goscript_atoi from "./atoi.gs.ts"
import "./atoi.gs.ts"

export function ParseComplex(s: string, bitSize: number): [$.Complex, $.GoError] {
	let size = 64
	if (bitSize == 64) {
		size = 32
	}

	// Remove parentheses, if any.
	if ((($.stringLen(s) >= 2) && ($.indexString(s, 0) == 40)) && ($.indexString(s, $.stringLen(s) - 1) == 41)) {
		s = $.sliceStringOrBytes(s, 1, $.stringLen(s) - 1)
	}

	let pending: $.GoError = null! as $.GoError

	// Read real part (possibly imaginary part if followed by 'i').
	let [re, n, err] = __goscript_atof.parseFloatPrefix(s, size)
	if (err != null) {
		if (!$.comparableEqual(err, __goscriptStatic3())) {
			return [$.complex(0, 0), err]
		}
		pending = err
	}
	s = $.sliceStringOrBytes(s, n, undefined)

	// If we have nothing left, we're done.
	if ($.stringLen(s) == 0) {
		return [$.complex(re, 0), pending]
	}

	// Otherwise, look at the next character.
	{
		let __goscriptSwitch0 = $.indexString(s, 0)
		switch (__goscriptSwitch0) {
			case 43:
			{
				if (($.stringLen(s) > 1) && ($.indexString(s, 1) != 43)) {
					s = $.sliceStringOrBytes(s, 1, undefined)
				}
				break
			}
			case 45:
			{
				break
			}
			case 105:
			{
				if ($.stringLen(s) == 1) {
					return [$.complex(0, re), pending]
				}
			}
			default:
			{
				return [$.complex(0, 0), __goscriptStatic4()]
				break
			}
		}
	}

	// Read imaginary part.
	let __goscriptTuple0: any = __goscript_atof.parseFloatPrefix(s, size)
	let im: number = __goscriptTuple0[0]
	n = __goscriptTuple0[1]
	err = __goscriptTuple0[2]
	if (err != null) {
		if (!$.comparableEqual(err, __goscriptStatic3())) {
			return [$.complex(0, 0), err]
		}
		pending = err
	}
	s = $.sliceStringOrBytes(s, n, undefined)
	if (!$.stringEqual(s, "i")) {
		return [$.complex(0, 0), __goscriptStatic4()]
	}
	return [$.complex(re, im), pending]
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
	return __goscriptStatic3$value ??= ($.namedValueInterfaceValue<$.GoError>(1, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.namedValueInterfaceValue<$.GoError>(2, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}
