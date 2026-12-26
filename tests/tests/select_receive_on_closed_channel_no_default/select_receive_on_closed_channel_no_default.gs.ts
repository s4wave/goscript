// Generated file based on select_receive_on_closed_channel_no_default.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<number>(0, 0, "both")
	ch.close()

	const __goscriptSelect0 = await $.selectStatement([[ch]])
	switch (__goscriptSelect0.id) {
		default:
		{
			let val = __goscriptSelect0.value
			let ok = __goscriptSelect0.ok
			if (ok) {
				await $.println("Received value with ok==true:", val)
			} else {
				await $.println("Received zero value with ok==false:", val)
			}
			break
		}
	}
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
