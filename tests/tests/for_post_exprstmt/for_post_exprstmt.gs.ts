// Generated file based on for_post_exprstmt.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export let counter = 0

export function __goscript_set_counter(__goscriptValue: number): void {
	counter = __goscriptValue
}

export async function increment_counter(): globalThis.Promise<void> {
	counter++
	await $.println("counter incremented to", counter)
}

export async function main(): globalThis.Promise<void> {
	for (let i = 0; i < 2; await increment_counter()) {
		await $.println("loop iteration:", i)
		// We need to manually increment i or change the condition
		// to ensure the loop terminates as increment_counter() in post
		// does not affect 'i'.
		i++
	}
	await $.println("done", "final counter:", counter)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
