// Generated file based on multi_assign.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as dep from "@goscript/github.com/s4wave/goscript/tests/tests/named_value_interface_implicit_import/dep/index.js"
import * as errno from "@goscript/github.com/s4wave/goscript/tests/tests/named_value_interface_implicit_import/errno/index.js"
import "@goscript/github.com/s4wave/goscript/tests/tests/named_value_interface_implicit_import/errno/index.js"

export function assignLookup(): [$.GoError, boolean] {
	let err: $.GoError = null! as $.GoError
	let ok = false
	let __goscriptTuple0: any = dep.Lookup()
	err = $.namedValueInterfaceValue<$.GoError>(__goscriptTuple0[0], "errno.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
	ok = __goscriptTuple0[1]
	return [err, ok]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (errno.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("uintptr", "errno.Errno"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}
