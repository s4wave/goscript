// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_pick from "./pick.gs.ts"

export const defaultName: string = "default"

export async function main(): globalThis.Promise<void> {
	await $.println(__goscript_pick.__goscript_get_name(), __goscript_pick.__goscript_get_known(), __goscript_pick.__goscript_get_size())
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
