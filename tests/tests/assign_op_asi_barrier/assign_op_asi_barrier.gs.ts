// Generated file based on assign_op_asi_barrier.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function consume(v: $.VarRef<$.Slice<$.Slice<number>>> | null, n: bigint): void {
	while ($.sliceLen($.pointerValue<$.Slice<$.Slice<number>>>(v)) > 0) {
		let ln0 = $.int64($.sliceLen($.plainSliceIndex(($.pointerValue<$.Slice<$.Slice<number>>>(v))!, 0)))
		if (ln0 > n) {
			$.sliceElems(($.pointerValue<$.Slice<$.Slice<number>>>(v))!)[$.sliceSlot(($.pointerValue<$.Slice<$.Slice<number>>>(v))!, 0)] = $.goSlice($.plainSliceIndex(($.pointerValue<$.Slice<$.Slice<number>>>(v))!, 0), $.int64ToNumber(n), undefined)
			return
		}
		n = $.int64Sub(n, ln0)
		$.sliceElems(($.pointerValue<$.Slice<$.Slice<number>>>(v))!)[$.sliceSlot(($.pointerValue<$.Slice<$.Slice<number>>>(v))!, 0)] = null
		v!.value = $.goSlice(($.pointerValue<$.Slice<$.Slice<number>>>(v)), 1, undefined)
	}
}

export async function main(): globalThis.Promise<void> {
	let values: $.VarRef<$.Slice<$.Slice<number>>> = $.varRef($.arrayToSlice<$.Slice<number>>([new Uint8Array([1, 2]) as $.Slice<number>, new Uint8Array([3]) as $.Slice<number>]))
	consume(values, 2n)
	await $.println($.sliceLen(values.value), $.plainSliceIndex(values.value!, 0) == null)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
