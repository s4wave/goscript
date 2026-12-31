// Generated file based on redeclaration_assign_multi_rhs.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let s = "abcdef"
	let __goscriptAssign0_0: string = $.sliceStringOrBytes(s, undefined, 2)
	let __goscriptAssign0_1: string = $.sliceStringOrBytes(s, 2, undefined)
	let name: string = __goscriptAssign0_0
	s = __goscriptAssign0_1

	await $.println(name)
	await $.println(s)

	let _in: $.Slice<number> = new Uint8Array([97, 98, 99, 100])
	let __goscriptAssign1_0: $.Slice<number> = $.goSlice(_in, 3, undefined)
	let __goscriptAssign1_1: $.Slice<number> = $.goSlice(_in, undefined, 3, 3)
	_in = __goscriptAssign1_0
	let head: $.Slice<number> = __goscriptAssign1_1
	await $.println("split:", $.bytesToString(head), $.cap(head), $.bytesToString(_in))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
