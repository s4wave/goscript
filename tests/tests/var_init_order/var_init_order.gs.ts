// Generated file based on var_init_order.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export let a = 10

export function __goscript_set_a(__goscriptValue: number): void {
	a = __goscriptValue
}

export let b: number = a + 5

export function __goscript_set_b(__goscriptValue: number): void {
	b = __goscriptValue
}

export let c: number = b * 2

export function __goscript_set_c(__goscriptValue: number): void {
	c = __goscriptValue
}

export async function main(): globalThis.Promise<void> {
	await $.println("a:", a)
	await $.println("b:", b)
	await $.println("c:", c)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
