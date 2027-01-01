// Generated file based on package_tuple_blank_var.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class item {
	public declare value: number

	constructor(__goscriptValue?: boolean, value$?: number) {
		this.value = value$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): item {
		return new item(true, this.value)
	}

	public __goscriptAssign(source: item): this {
		this.value = source.value
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.item",
		() => new item(),
		[],
		item,
		() => [{ name: "value", key: "value", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function newItem(value: number): [item | $.VarRef<item> | null, $.GoError] {
	return [new item(false, value), null]
}

const __goscriptTuple0 = newItem(11)

export let first: item | $.VarRef<item> | null = __goscriptTuple0[0]

export function __goscript_set_first(__goscriptValue: item | $.VarRef<item> | null): void {
	first = __goscriptValue
}

const __goscriptTuple1 = newItem(13)

export let second: item | $.VarRef<item> | null = __goscriptTuple1[0]

export function __goscript_set_second(__goscriptValue: item | $.VarRef<item> | null): void {
	second = __goscriptValue
}

export async function main(): globalThis.Promise<void> {
	await $.println($.pointerValue<item>(first).value + $.pointerValue<item>(second).value)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
