// Generated file based on varref_pointers_number.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	// Create a simple integer
	let x = $.varRef(10)

	// p1 will be varrefed because its address is taken later
	let p1: $.VarRef<$.VarRef<number> | null> = $.varRef(x)

	// p2 is not varrefed as nothing takes its address
	let p2 = x

	// Take the address of p1 to make it varrefed
	let pp1 = p1

	// Compare the pointers - they should be different pointers
	// but point to the same value
	await $.println("p1==p2:", (p1.value === p2 || ($.pointerAliasesMade || (p1.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(p1.value, p2)))
	await $.println("*p1==*p2:", $.pointerValue<number>(p1.value) == $.pointerValue<number>(p2))
	await $.println("pp1 deref:", $.pointerValue<number>($.pointerValue<$.VarRef<number> | null>(pp1)))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
