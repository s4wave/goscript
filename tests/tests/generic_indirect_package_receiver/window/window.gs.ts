// Generated file based on window.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as draw from "@goscript/github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw/index.js"

$.registerTypePackagePath("github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/window", ["window.drawer", "window.Base", "window.Window"])

export type drawer = {
	Drawn(): number
}

$.registerInterfaceType(
	"window.drawer",
	null,
	() => [{ name: "Drawn", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }]
);

export class Base {
	public declare Draw: any

	constructor(__goscriptValue?: boolean, Draw$?: any) {
		this.Draw = Draw$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Base {
		return $.copyGenericInstance(this, new Base(true, $.copyElement(this.Draw)))
	}

	public __goscriptAssign(source: Base): this {
		this.Draw = $.assignFieldValue(this.Draw, source.Draw)
		return this
	}

	public Drawn(__typeArgs: $.GenericTypeArgs | undefined): number {
		const b: Base | $.VarRef<Base> | null = this;
		return $.callGenericMethod(__typeArgs, "D", "Drawn", $.pointerValue<Base>(b).Draw)
	}

	static __typeInfo = $.registerStructType(
		"window.Base",
		() => new Base(),
		() => [{ name: "Drawn", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		Base,
		() => [{ name: "Draw", key: "Draw", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export class Window {
	public declare Base: Base

	constructor(__goscriptValue?: boolean, Base$?: Base) {
		this.Base = Base$ ?? $.genericInstance(new Base(true, null! as draw.Drawer | $.VarRef<draw.Drawer> | null), __goscriptStatic1)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Window {
		return new Window(true, this.Base.clone())
	}

	public __goscriptAssign(source: Window): this {
		this.Base.__goscriptAssign(source.Base)
		return this
	}

	public Drawn(): any {
		return $.pointerValue<Base>(this.Base).Drawn(__goscriptStatic0())
	}

	static __typeInfo = $.registerStructType(
		"window.Window",
		() => new Window(),
		() => [{ name: "Drawn", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		Window,
		() => [{ name: "Base", key: "Base", type: /* @__PURE__ */ $.genericStructType("window.Base", "window.Base[*draw.Drawer]", () => [/* @__PURE__ */ $.structField("Draw", /* @__PURE__ */ $.pointerType("draw.Drawer"), [0], 0, true)]), anonymous: true }]
	)
}

export function New(count: number): Window | $.VarRef<Window> | null {
	return new Window(false, $.genericInstance(new Base(true, new draw.Drawer(false, count)), __goscriptStatic1))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, D: { type: /* @__PURE__ */ $.pointerType("draw.Drawer"), zero: () => null, methods: {Drawn: (receiver: any) => (draw.Drawer.prototype.Drawn as any).call($.pointerValueOrNil(receiver))} }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ([{Drawn: (receiver: any) => (Base.prototype.Drawn as any).call($.pointerValueOrNil(receiver), __goscriptStatic0())}, [$.methodSignature("Drawn", [], [/* @__PURE__ */ $.basicType("int")], true, false)]])
}
