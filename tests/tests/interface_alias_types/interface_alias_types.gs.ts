// Generated file based on interface_alias_types.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type named = number

export function kind(v: any): string {
	{
		const __goscriptTypeSwitchValue: any = v
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic0())) {
			case 0:
				{
					return "byte"
				}
				break
			case 1:
				{
					return "rune"
				}
				break
			case 2:
				{
					return "named"
				}
				break
		}
	}
	return "other"
}

export async function main(): globalThis.Promise<void> {
	let a: any = $.basicInterfaceValue(1, "uint8")
	let b: any = $.basicInterfaceValue(1, "uint8")
	let c: any = $.basicInterfaceValue(97, "int32")
	let d: any = $.basicInterfaceValue(97, "int32")
	await $.println($.comparableEqual(a, b), $.comparableEqual(c, d), $.comparableEqual(a, c), $.comparableEqual(a, $.namedValueInterfaceValue<any>(1, "main.named", {}, /* @__PURE__ */ $.basicType("uint8", "main.named"))))

	let m = $.makeMap<any, string>([[a, "byte"], [c, "rune"]])
	await $.println($.mapGet<any, string, string>(m, b, "")[0], $.mapGet<any, string, string>(m, d, "")[0], $.stringEqual($.mapGet<any, string, string>(m, $.basicInterfaceValue(1, "int8"), "")[0], ""))

	let [, ok] = $.typeAssertTuple<number>(b, /* @__PURE__ */ $.basicType("uint8"))
	let [, ok2] = $.typeAssertTuple<number>(c, /* @__PURE__ */ $.basicType("int32"))
	await $.println(ok, ok2, kind(b), kind(d), kind($.namedValueInterfaceValue<any>(1, "main.named", {}, /* @__PURE__ */ $.basicType("uint8", "main.named"))), kind($.basicInterfaceValue(1n, "int64")))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.basicType("uint8"), /* @__PURE__ */ $.basicType("int32"), /* @__PURE__ */ $.basicType("uint8", "main.named")]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
