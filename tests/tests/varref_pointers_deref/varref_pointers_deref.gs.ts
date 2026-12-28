// Generated file based on varref_pointers_deref.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	// Create a value
	let x = $.varRef(10)

	// Create two pointers to the same value
	let p1 = x
	let p2 = x

	// These should be different pointers but point to the same value
	await $.println("p1==p2:", (p1 === p2 || ($.pointerAliasesMade || (p1 as any)?.__goElementBacking !== undefined) && $.pointerEqual(p1, p2)))
	await $.println("*p1==*p2:", $.pointerValue<number>(p1) == $.pointerValue<number>(p2))

	// Now create a third pointer that's a copy of p1
	let p3 = p1

	// These should be the same pointer
	await $.println("p1==p3:", (p1 === p3 || ($.pointerAliasesMade || (p1 as any)?.__goElementBacking !== undefined) && $.pointerEqual(p1, p3)))

	// Now, let's create a scenario where one pointer is varrefed by taking its address
	// but we compare it to itself through a different path
	let ptr: $.VarRef<$.VarRef<number> | null> = $.varRef(x)
	let pp1: $.VarRef<$.VarRef<$.VarRef<number> | null> | null> = $.varRef(ptr)

	// Save pp1 in another variable but don't take its address
	// so the original ptr is varrefed but its copy is not
	let savedPP1 = pp1.value

	// Take the address of pp1 to make it varrefed
	let ppp1 = pp1

	// Use ppp1 to make sure it's not considered unused
	await $.println("Value through ppp1:", $.pointerValue<number>($.pointerValue<$.VarRef<number> | null>($.pointerValue<$.VarRef<$.VarRef<number> | null> | null>(ppp1))))

	// This is a comparison of the same pointer through different paths
	// but one path involves a varrefed variable and one doesn't
	await $.println("pp1==savedPP1:", (pp1.value === savedPP1 || ($.pointerAliasesMade || (pp1.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(pp1.value, savedPP1)))

	// Print dereferenced values to verify they're the same
	await $.println("**pp1:", $.pointerValue<number>($.pointerValue<$.VarRef<number> | null>(pp1.value)))
	await $.println("**savedPP1:", $.pointerValue<number>($.pointerValue<$.VarRef<number> | null>(savedPP1)))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
