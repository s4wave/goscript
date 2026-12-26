// Generated file based on generic_async_wrapper.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function inner(__typeArgs: $.GenericTypeArgs | undefined, ch: $.Channel<any> | null): globalThis.Promise<any> {
	return await $.chanRecv(ch)
}

export async function outer(__typeArgs: $.GenericTypeArgs | undefined, ch: $.Channel<any> | null): globalThis.Promise<any> {
	return (await inner({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, ch) as any)
}

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(ch, 7)
	await $.println("value:", await outer(__goscriptStatic0(), ch))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
