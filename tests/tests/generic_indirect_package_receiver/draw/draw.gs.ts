// Generated file based on draw.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

$.registerTypePackagePath("github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw", ["draw.Drawer"])

export class Drawer {
	public declare Count: number

	constructor(__goscriptValue?: boolean, Count$?: number) {
		this.Count = Count$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Drawer {
		return new Drawer(true, this.Count)
	}

	public __goscriptAssign(source: Drawer): this {
		this.Count = source.Count
		return this
	}

	public Drawn(): number {
		const d: Drawer | $.VarRef<Drawer> | null = this;
		if (d == null) {
			return -1
		}
		return $.pointerValue<Drawer>(d).Count
	}

	static __typeInfo = $.registerStructType(
		"draw.Drawer",
		() => new Drawer(),
		() => [{ name: "Drawn", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		Drawer,
		() => [{ name: "Count", key: "Count", type: /* @__PURE__ */ $.basicType("int") }]
	)
}
