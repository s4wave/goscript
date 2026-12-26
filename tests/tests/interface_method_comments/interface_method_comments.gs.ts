// Generated file based on interface_method_comments.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type MyInterface = {
	MyMethod(): void
}

$.registerInterfaceType(
	"main.MyInterface",
	null,
	() => [{ name: "MyMethod", args: [], returns: [] }]
);

export async function main(): globalThis.Promise<void> {
	// This test verifies that comments on interface methods are preserved.
	await $.println("Test started")
	// No actual execution needed, just compilation check.
	await $.println("Test finished")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
