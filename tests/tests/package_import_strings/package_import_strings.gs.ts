// Generated file based on package_import_strings.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as strconv from "@goscript/strconv/index.js"
import * as strings from "@goscript/strings/index.js"

export async function caseMapping(): globalThis.Promise<void> {
	let ascii = $.makeSlice<number>(128, undefined, "byte")
	for (let __goscriptRangeTarget0 = ascii, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		;(__goscriptRangeWindow0.backing as any[])[__goscriptRangeWindow0.offset + i] = $.uint(i, 8)
	}
	let texts = $.arrayToSlice<string>(["", $.bytesToString(ascii), "a\xc3\xa9\xe4\xb8\x96Z", "\xc7\x86 stra\xc3\x9fe \xc5\x89", "x\xffY\xe4\xb8", "\xe2\x84\xaa\xc4\xb0", "\xef\xbf\xbd\xc3\xa9"])
	for (let __goscriptRangeTarget1 = texts, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let text = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		await $.println("case:", strconv.QuoteToASCII(strings.ToUpper(text)))
		await $.println(strconv.QuoteToASCII(strings.ToLower(text)))
		await $.println(strconv.QuoteToASCII(strings.ToTitle(text)))
		await $.println(strconv.QuoteToASCII(strings.Map($.functionValue((r: number): number => {
			switch (r) {
				case 120:
				case 233:
				{
					return -1
					break
				}
				case 97:
				{
					return 19990
					break
				}
				case 19990:
				{
					return 0xd800
					break
				}
			}
			return r
		}, __goscriptStatic0()), text)))
	}
}

export async function main(): globalThis.Promise<void> {
	await caseMapping()
	// This should trigger the unhandled make call error
	// strings.Builder uses make internally for its buffer
	let builder = $.varRef($.markAsStructValue(new strings.Builder()))
	builder.value.WriteString("Hello")
	builder.value.WriteString(" ")
	builder.value.WriteString("World")
	let [n, err] = builder.value.Write(new Uint8Array([33]))
	await $.println("Write:", n, err == null)

	let result = builder.value.String()
	await $.println("Result:", result)
	await printBuilderPointer(builder)
	await $.println("After pointer:", builder.value.String())

	// Also test direct make with strings.Builder
	let builderPtr = new strings.Builder()
	void (builderPtr !== null && (builderPtr as any).__isVarRef !== true && (builderPtr as any).__goValue === undefined ? ((builderPtr as any) as strings.Builder).WriteString("Direct make test") : strings.Builder.prototype.WriteString.call($.pointerValue<strings.Builder>(builderPtr), "Direct make test"))
	await $.println("Direct:", (builderPtr !== null && (builderPtr as any).__isVarRef !== true && (builderPtr as any).__goValue === undefined ? ((builderPtr as any) as strings.Builder).String() : strings.Builder.prototype.String.call($.pointerValue<strings.Builder>(builderPtr))))
	await $.println("LastIndexByte:", strings.LastIndexByte("hello", 108))
	await $.println("LastIndex:", strings.LastIndex("hello", "l"))

	await splits()
}

export async function show(name: string, parts: $.Slice<string>): globalThis.Promise<void> {
	let line = name
	for (let __goscriptRangeTarget2 = parts, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let p = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		line += " [" + p + "]"
	}
	await $.println(line, $.sliceLen(parts))
}

export async function splits(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget3 = $.arrayToSlice<string>(["a,b", "a,", ",", "a,b,c", "ab", ""]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as string)
		await show("SplitAfterN 2 " + s + ":", strings.SplitAfterN(s, ",", 2))
		await show("SplitAfter " + s + ":", strings.SplitAfter(s, ","))
		await show("SplitN 2 " + s + ":", strings.SplitN(s, ",", 2))
		await show("Split " + s + ":", strings.Split(s, ","))
	}
	await show("SplitN empty sep 2:", strings.SplitN("abc", "", 2))
	await show("SplitAfterN empty sep 2:", strings.SplitAfterN("abc", "", 2))
	await show("SplitN empty sep 5:", strings.SplitN("abc", "", 5))
	await show("Split empty sep:", strings.Split("abc", ""))
}

export async function printBuilderPointer(builder: strings.Builder | $.VarRef<strings.Builder> | null): globalThis.Promise<void> {
	await $.println("Pointer Len Before:", (builder !== null && (builder as any).__isVarRef !== true && (builder as any).__goValue === undefined ? ((builder as any) as strings.Builder).Len() : strings.Builder.prototype.Len.call($.pointerValue<strings.Builder>(builder))))
	void (builder !== null && (builder as any).__isVarRef !== true && (builder as any).__goValue === undefined ? ((builder as any) as strings.Builder).WriteString(" Pointer") : strings.Builder.prototype.WriteString.call($.pointerValue<strings.Builder>(builder), " Pointer"))
	await $.println("Pointer Len After:", (builder !== null && (builder as any).__isVarRef !== true && (builder as any).__goValue === undefined ? ((builder as any) as strings.Builder).Len() : strings.Builder.prototype.Len.call($.pointerValue<strings.Builder>(builder))))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("int32")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
