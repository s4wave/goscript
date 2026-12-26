// Generated file based on cross_package_unexported_interface_field.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as dep from "@goscript/github.com/s4wave/goscript/tests/tests/cross_package_unexported_interface_field/dep/index.js"

export async function main(): globalThis.Promise<void> {
	let holder = dep.NewHolder()
	await $.println((__goscriptAwait = $.pointerValue<Exclude<dep.hidden, null>>(holder.Hidden).Ping(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
