// Generated file based on simple_pointer_assign.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	// Simple case that should work
	let x = $.varRef(10)
	let p1 = x
	let p2 = p1

	await $.println("p1==p2:", (p1 === p2 || ($.pointerAliasesMade || (p1 as any)?.__goElementBacking !== undefined) && $.pointerEqual(p1, p2)))
	await $.println("*p1:", $.pointerValue<number>(p1))
	await $.println("*p2:", $.pointerValue<number>(p2))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
