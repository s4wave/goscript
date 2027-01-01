// Generated file based on package_import_pkg_errors.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as errors from "@goscript/github.com/pkg/errors/index.js"

export async function main(): globalThis.Promise<void> {
	// Test New
	let err1 = errors.New("basic error")
	await $.println("New error:", (__goscriptAwait = (err1 !== null && (err1 as any).__isVarRef !== true && ((err1 as any).__goValue === undefined || (err1 as any).__goType?.charCodeAt(0) !== 42) ? (err1 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err1)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test Errorf
	let err2 = errors.Errorf("formatted error: %d", $.basicInterfaceValue(42, "int"))
	await $.println("Errorf error:", (__goscriptAwait = (err2 !== null && (err2 as any).__isVarRef !== true && ((err2 as any).__goValue === undefined || (err2 as any).__goType?.charCodeAt(0) !== 42) ? (err2 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err2)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test WithStack
	let baseErr = errors.New("base error")
	let err3 = errors.WithStack($.pointerValueOrNil(baseErr)!)
	await $.println("WithStack error:", (__goscriptAwait = (err3 !== null && (err3 as any).__isVarRef !== true && ((err3 as any).__goValue === undefined || (err3 as any).__goType?.charCodeAt(0) !== 42) ? (err3 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err3)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test Wrap
	let err4 = errors.Wrap($.pointerValueOrNil(baseErr)!, "wrapped message")
	await $.println("Wrap error:", (__goscriptAwait = (err4 !== null && (err4 as any).__isVarRef !== true && ((err4 as any).__goValue === undefined || (err4 as any).__goType?.charCodeAt(0) !== 42) ? (err4 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err4)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test Wrapf
	let err5 = errors.Wrapf($.pointerValueOrNil(baseErr)!, "wrapped with format: %s", "test")
	await $.println("Wrapf error:", (__goscriptAwait = (err5 !== null && (err5 as any).__isVarRef !== true && ((err5 as any).__goValue === undefined || (err5 as any).__goType?.charCodeAt(0) !== 42) ? (err5 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err5)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test Wrapf with a byte slice in hex before another operand
	let err5x = errors.Wrapf($.pointerValueOrNil(baseErr)!, "change %x in phase %s", $.interfaceValue(new Uint8Array([171, 1]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), "reconciling")
	await $.println("Wrapf hex error:", (__goscriptAwait = (err5x !== null && (err5x as any).__isVarRef !== true && ((err5x as any).__goValue === undefined || (err5x as any).__goType?.charCodeAt(0) !== 42) ? (err5x as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err5x)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test WithMessage
	let err6 = errors.WithMessage($.pointerValueOrNil(baseErr)!, "additional message")
	await $.println("WithMessage error:", (__goscriptAwait = (err6 !== null && (err6 as any).__isVarRef !== true && ((err6 as any).__goValue === undefined || (err6 as any).__goType?.charCodeAt(0) !== 42) ? (err6 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err6)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test WithMessagef
	let err7 = errors.WithMessagef($.pointerValueOrNil(baseErr)!, "additional formatted message: %d", $.basicInterfaceValue(123, "int"))
	await $.println("WithMessagef error:", (__goscriptAwait = (err7 !== null && (err7 as any).__isVarRef !== true && ((err7 as any).__goValue === undefined || (err7 as any).__goType?.charCodeAt(0) !== 42) ? (err7 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err7)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test Cause
	let cause = errors.Cause($.pointerValueOrNil(err4)!)
	await $.println("Cause error:", (__goscriptAwait = (cause !== null && (cause as any).__isVarRef !== true && ((cause as any).__goValue === undefined || (cause as any).__goType?.charCodeAt(0) !== 42) ? (cause as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(cause)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Test nil handling
	let nilErr = errors.WithStack(null!)
	if (nilErr == null) {
		await $.println("WithStack with nil returns nil")
	}

	let nilWrap = errors.Wrap(null!, "message")
	if (nilWrap == null) {
		await $.println("Wrap with nil returns nil")
	}

	let err: $.GoError = null! as $.GoError
	let nilWrapVar = errors.Wrap($.pointerValueOrNil(err)!, "message")
	if (nilWrapVar == null) {
		await $.println("Wrap with nil error variable returns nil")
	}

	// Test Go 1.13 error handling
	let unwrapped = errors.Unwrap($.pointerValueOrNil(err4)!)
	if (unwrapped != null) {
		await $.println("Unwrap error:", (__goscriptAwait = (unwrapped !== null && (unwrapped as any).__isVarRef !== true && ((unwrapped as any).__goValue === undefined || (unwrapped as any).__goType?.charCodeAt(0) !== 42) ? (unwrapped as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(unwrapped)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	}

	// Test Is
	if (errors.Is($.pointerValueOrNil(err4)!, $.pointerValueOrNil(baseErr)!)) {
		await $.println("Is check passed")
	}

	// Its unexported methods belong to the override package, not this caller.
	let trace = ((null as errors.StackTrace) as errors.StackTrace)
	let formatter: fmt.Formatter | null = $.namedValueInterfaceValue<fmt.Formatter | null>(trace, "errors.StackTrace", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
	let [, hasTrace] = $.typeAssertTuple<errors.StackTrace>(formatter, /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uintptr", "errors.Frame"), "errors.StackTrace"))
	await $.println("stack trace formatter", hasTrace)
	// A zero program counter has no source location in either runtime.
	formatter = __goscriptStatic6()
	await $.println("frame", (fmt.Sprintf("%s|%d|%n|%v", (formatter as any), (formatter as any), (formatter as any), (formatter as any)) as string))
	await $.println("frame flags", (fmt.Sprintf("%+s|%+v|%q", (formatter as any), (formatter as any), (formatter as any)) as string))
	await $.println("nil trace", formatTrace((null as errors.StackTrace)))
	await $.println("empty trace", formatTrace(($.arrayToSlice<errors.Frame>([]) as errors.StackTrace)))
	await $.println("two frames", formatTrace(($.arrayToSlice<errors.Frame>([0, 0]) as errors.StackTrace)))
	await $.println("test finished")
}

export function formatTrace(trace: errors.StackTrace): string {
	let formatter: fmt.Formatter | null = $.namedValueInterfaceValue<fmt.Formatter | null>(trace, "errors.StackTrace", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
	return (fmt.Sprintf("%v|%+v|%#v|%s", (formatter as any), (formatter as any), (formatter as any), (formatter as any)) as string)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Format: (receiver: any, ...args: any[]) => (errors.StackTrace_Format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uintptr", "errors.Frame"), "errors.StackTrace"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Format", [["s", "fmt.State"], ["verb", /* @__PURE__ */ $.basicType("int32")]]), $.methodSignature("formatSlice", [["s", "fmt.State"], ["verb", /* @__PURE__ */ $.basicType("int32")]])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({Format: (receiver: any, ...args: any[]) => (errors.Frame_Format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), MarshalText: (receiver: any) => (errors.Frame_MarshalText as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.basicType("uintptr", "errors.Frame"))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([$.methodSignature("Format", [["s", "fmt.State"], ["verb", /* @__PURE__ */ $.basicType("int32")]]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("file", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("line", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("name", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("pc", [], [/* @__PURE__ */ $.basicType("uintptr")])])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.namedValueInterfaceValue<fmt.Formatter | null>(0, "errors.Frame", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
