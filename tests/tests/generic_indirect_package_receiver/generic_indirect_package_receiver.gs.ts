// Generated file based on generic_indirect_package_receiver.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as window from "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/window/index.js"
import * as draw from "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw/index.js"
import * as __goscript_open from "./open.gs.ts"
import "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw/index.js"

export async function main(): globalThis.Promise<void> {
	await $.println($.pointerValue<window.Window>(window.New(3)).Base.Drawn(__goscriptStatic0()))
	await $.println($.pointerValue<window.Window>(__goscript_open.open(null)).Base.Drawn(__goscriptStatic0()))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, D: { type: /* @__PURE__ */ $.pointerType("draw.Drawer"), zero: () => null, methods: {Drawn: (receiver: any) => (draw.Drawer.prototype.Drawn as any).call($.pointerValueOrNil(receiver))} }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
