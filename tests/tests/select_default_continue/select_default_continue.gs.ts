// Generated file based on select_default_continue.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	for (let i = 0; i < 3; i++) {
		const __goscriptSelect0 = await $.selectStatement([], true)
		switch (__goscriptSelect0.id) {
			default:
			{
				if (i == 1) {
					continue
				}
				break
			}
		}
		await $.println("selected", i)
	}
	await $.println("done")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
