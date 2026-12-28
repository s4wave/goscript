// Generated file based on stamp.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

$.registerTypePackagePath("github.com/s4wave/goscript/tests/tests/unsafe_indirect_package_field/stamp", ["stamp.Stamp"])

export class Stamp {
	public declare Sec: bigint

	constructor(__goscriptValue?: boolean, Sec$?: bigint) {
		this.Sec = Sec$ ?? 0n
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Stamp {
		return new Stamp(true, this.Sec)
	}

	public __goscriptAssign(source: Stamp): this {
		this.Sec = source.Sec
		return this
	}

	static __typeInfo = $.registerStructType(
		"stamp.Stamp",
		() => new Stamp(),
		[],
		Stamp,
		() => [{ name: "Sec", key: "Sec", type: /* @__PURE__ */ $.basicType("int64") }]
	)
}
