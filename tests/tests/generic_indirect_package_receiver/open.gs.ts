// Generated file based on open.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as draw from "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw/index.js"
import * as window from "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/window/index.js"
import "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw/index.js"

export function open(drawer: draw.Drawer | $.VarRef<draw.Drawer> | null): window.Window | $.VarRef<window.Window> | null {
	return new window.Window(false, $.genericInstance(new window.Base(true, drawer), __goscriptStatic1))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, D: { type: /* @__PURE__ */ $.pointerType("draw.Drawer"), zero: () => null, methods: {Drawn: (receiver: any) => (draw.Drawer.prototype.Drawn as any).call($.pointerValueOrNil(receiver))} }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ([{Drawn: (receiver: any) => (window.Base.prototype.Drawn as any).call($.pointerValueOrNil(receiver), __goscriptStatic0())}, [$.methodSignature("Drawn", [], [/* @__PURE__ */ $.basicType("int")], true, false)]])
}
