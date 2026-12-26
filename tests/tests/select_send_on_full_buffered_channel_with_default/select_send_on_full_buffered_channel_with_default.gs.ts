// Generated file based on select_send_on_full_buffered_channel_with_default.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(ch, 1)

	// TODO: The comments on the following cases are written twice in the output.
	const __goscriptSelect0 = await $.selectStatement([[ch, 2]], true)
	switch (__goscriptSelect0.id) {
		case 0:
		{
			await $.println("Sent value")
			break
		}
		default:
		{
			await $.println("Default case hit")
			break
		}
	}
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
