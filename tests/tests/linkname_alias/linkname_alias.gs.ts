// Generated file based on linkname_alias.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import "@goscript/unsafe/index.js"
import * as target from "@goscript/github.com/s4wave/goscript/tests/tests/linkname_alias/target/index.js"
import * as __goscript_linkname_github_com_s4wave_goscript_tests_tests_linkname_alias_target_target from "@goscript/github.com/s4wave/goscript/tests/tests/linkname_alias/target/target.gs.js"

export function greet(name: string): string {
	return __goscript_linkname_github_com_s4wave_goscript_tests_tests_linkname_alias_target_target.Greet(name)
}

export function add(a: number, b: number): number {
	return __goscript_linkname_github_com_s4wave_goscript_tests_tests_linkname_alias_target_target.Add(a, b)
}

export async function main(): globalThis.Promise<void> {
	// Test using the linkname alias functions
	await $.println(greet("World"))
	await $.println(add(2, 3))

	// Also test calling the target package directly
	await $.println(target.Greet("Direct"))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
