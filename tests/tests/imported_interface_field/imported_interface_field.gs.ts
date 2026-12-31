// Generated file based on imported_interface_field.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as io from "@goscript/io/index.js"
import "@goscript/io/index.js"

export class holder {
	public declare w: io.Writer | null

	constructor(__goscriptValue?: boolean, w$?: io.Writer | null) {
		this.w = w$ ?? (null! as io.Writer | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.w)
	}

	public __goscriptAssign(source: holder): this {
		this.w = $.assignFieldValue(this.w, source.w)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [{ name: "w", key: "w", type: __goscriptStatic0() }]
	)
}

export function newHolder(w: io.Writer | null): holder | $.VarRef<holder> | null {
	return new holder(false, w)
}

export async function main(): globalThis.Promise<void> {
	let h = newHolder(null)
	if ($.pointerValue<holder>(h).w == null) {
		await $.println("nil writer")
		return
	}
	await $.println("writer present")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("io.Writer", "io.Writer", () => [$.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]])]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
