// Generated file based on strings_replacer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as strings from "@goscript/strings/index.js"
import type * as io from "@goscript/io/index.js"

export class errW {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): errW {
		return new errW(true)
	}

	public __goscriptAssign(source: errW): this {
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		return [1, errors.New("werr")]
	}

	static __typeInfo = $.registerStructType(
		"main.errW",
		() => new errW(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		errW
	)
}

export let ss: $.Slice<string> = $.arrayToSlice<string>(["", "aXbXc", "aaaa", "abcabc", "a&<b", "\xc3\xa9\xff\xe6\x9c\xac"])

export function __goscript_set_ss(__goscriptValue: $.Slice<string>): void {
	ss = __goscriptValue
}

export async function testReplacer(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<$.Slice<string>>([$.arrayToSlice<string>([]), $.arrayToSlice<string>(["a", "b"]), $.arrayToSlice<string>(["a", "b", "b", "a"]), $.arrayToSlice<string>(["a", "1", "a", "2"]), $.arrayToSlice<string>(["", "X"]), $.arrayToSlice<string>(["", "X", "a", "Y"]), $.arrayToSlice<string>(["a", "", "abc", "Z"]), $.arrayToSlice<string>(["abc", "Z", "a", ""]), $.arrayToSlice<string>(["\xc3\xa9", "e", "\xe6\x9c\xac", "<b>"]), $.arrayToSlice<string>(["\xff", "FF"]), $.arrayToSlice<string>(["a", "aa", "X", "xx"]), $.arrayToSlice<string>(["&", "&amp;", "<", "&lt;"]), $.arrayToSlice<string>(["aa", "1", "aaa", "2"]), $.arrayToSlice<string>(["a", "b", "", "-"]), $.arrayToSlice<string>(["aXb", "[]"])]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let args = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as $.Slice<string>)
		let r = strings.NewReplacer(...(args ?? []))
		for (let __goscriptRangeTarget0 = ss, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let s = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
			let b = $.varRef($.markAsStructValue(new strings.Builder()))
			let [n, err] = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as strings.Replacer).WriteString($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*strings.Builder", __goscriptStatic0()))!, s) : strings.Replacer.prototype.WriteString.call($.pointerValue<strings.Replacer>(r), $.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*strings.Builder", __goscriptStatic0()))!, s))
			fmt.Printf("%q %q %q %d %v\n", $.interfaceValue(args, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), s, (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as strings.Replacer).Replace(s) : strings.Replacer.prototype.Replace.call($.pointerValue<strings.Replacer>(r), s)), $.basicInterfaceValue(n, "int"), (err as any))
			if (!$.stringEqual(b.value.String(), (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as strings.Replacer).Replace(s) : strings.Replacer.prototype.Replace.call($.pointerValue<strings.Replacer>(r), s)))) {
				fmt.Println("differ")
			}
		}
		fmt.Println(...(await (async () => { const __goscriptTupleArg0 = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as strings.Replacer).WriteString($.structInterfaceValue<io.Writer | null>(new errW(true), "main.errW", "main.errW")!, "zabcXaaa") : strings.Replacer.prototype.WriteString.call($.pointerValue<strings.Replacer>(r), $.structInterfaceValue<io.Writer | null>(new errW(true), "main.errW", "main.errW")!, "zabcXaaa")); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), (__goscriptTupleArg0[1] as any)] as [any, any] })()))
	}
}

export async function main(): globalThis.Promise<void> {
	await testReplacer()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Builder"), "strings.Builder", () => [$.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
