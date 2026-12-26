// Generated file based on for_range_index_use.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let slice = $.arrayToSlice<number>([10, 20, 30, 40, 50])
	let sum = 0
	for (let __goscriptRangeTarget0 = slice, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), idx = 0; idx < __goscriptRangeWindow0.length; idx++) {
		let val = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + idx] as number)
		sum += val
		await $.println("Range idx:", idx, "val:", val)
	}
	await $.println("Sum:", sum)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
