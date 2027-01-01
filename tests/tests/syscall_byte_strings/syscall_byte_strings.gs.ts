// Generated file based on syscall_byte_strings.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export async function check(s: string): globalThis.Promise<void> {
	let __goscriptTuple0: any = syscall.ByteSliceFromString(s)
	let b: $.Slice<number> = __goscriptTuple0[0]
	let sliceErr: $.GoError = __goscriptTuple0[1]
	let __goscriptTuple1: any = syscall.BytePtrFromString(s)
	let p: $.VarRef<number> | null = __goscriptTuple1[0]
	let ptrErr: $.GoError = __goscriptTuple1[1]
	if ((sliceErr != null) || (ptrErr != null)) {
		await $.println("NUL", b == null, p == null, $.comparableEqual(sliceErr, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())), $.comparableEqual(ptrErr, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())))
		return
	}
	let n = $.stringLen(s)
	let view = (unsafe.Slice!(p, n + 1, "byte") as $.Slice<number>)
	await $.println("bytes", $.sliceLen(b), $.cap(b), $.stringEqual($.bytesToString($.goSlice(b, undefined, n)), s), $.stringEqual($.bytesToString($.goSlice(view, undefined, n)), s), $.typedSliceIndex(b!, n), $.typedSliceIndex(view!, n))

	// The pointer must alias the first byte, in its own fresh allocation.
	p!.value = 65
	await $.println("through pointer", $.typedSliceIndex(view!, 0), $.typedSliceIndex(b!, 0))
	$.sliceElems(view!)[$.sliceSlot(view!, 0)] = 66
	await $.println("through slice", $.pointerValue<number>(p))
}

export async function main(): globalThis.Promise<void> {
	await check("")
	await check("abc")
	await check("caf\xc3\xa9")
	await check("\xff\x80")
	await check("\x00leading")
	await check("mid\x00dle")
	await check("end\x00")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["target", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
