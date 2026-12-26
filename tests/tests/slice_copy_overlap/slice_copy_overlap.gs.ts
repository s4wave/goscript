// Generated file based on slice_copy_overlap.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	// Integer slices retain overlapping memmove behavior.
	let right = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	let n = $.copy($.goSlice(right, 2, undefined), $.goSlice(right, 1, 4))
	await $.println("right count:", n)
	await $.println("right:", $.plainSliceIndex(right!, 0), $.plainSliceIndex(right!, 1), $.plainSliceIndex(right!, 2), $.plainSliceIndex(right!, 3), $.plainSliceIndex(right!, 4))

	let left = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	n = $.copy($.goSlice(left, 1, undefined), $.goSlice(left, 2, undefined))
	await $.println("left count:", n)
	await $.println("left:", $.plainSliceIndex(left!, 0), $.plainSliceIndex(left!, 1), $.plainSliceIndex(left!, 2), $.plainSliceIndex(left!, 3), $.plainSliceIndex(left!, 4))

	// Byte ranges copy in both directions without exposing temporary views.
	let bytes = new Uint8Array([1, 2, 3, 4, 5]) as $.Slice<number>
	let start = 1
	let stop = 4
	n = $.copyByteRanges(bytes, start + 1, undefined, bytes, start, stop)
	await $.println("byte right:", n, $.typedSliceIndex(bytes!, 0), $.typedSliceIndex(bytes!, 1), $.typedSliceIndex(bytes!, 2), $.typedSliceIndex(bytes!, 3), $.typedSliceIndex(bytes!, 4))
	n = $.copyByteRanges(bytes, undefined, stop - 1, bytes, start + 1, undefined)
	await $.println("byte left:", n, $.typedSliceIndex(bytes!, 0), $.typedSliceIndex(bytes!, 1), $.typedSliceIndex(bytes!, 2), $.typedSliceIndex(bytes!, 3), $.typedSliceIndex(bytes!, 4))

	// Explicit high bounds may extend into spare capacity; omitted highs may not.
	let backing = new Uint8Array([10, 11, 12, 13, 14, 15]) as $.Slice<number>
	let dst = $.goSlice(backing, 1, 2, 5)
	let src = new Uint8Array([7, 8, 9]) as $.Slice<number>
	n = $.copyByteRanges(dst, 1, 4, src, undefined, undefined)
	await $.println("capacity:", n, $.typedSliceIndex(backing!, 0), $.typedSliceIndex(backing!, 1), $.typedSliceIndex(backing!, 2), $.typedSliceIndex(backing!, 3), $.typedSliceIndex(backing!, 4), $.typedSliceIndex(backing!, 5))
	n = $.copyByteRanges(dst, undefined, undefined, src, undefined, undefined)
	await $.println("length:", n, $.typedSliceIndex(backing!, 1), $.typedSliceIndex(backing!, 2))

	// Bounds with calls preserve their observable evaluation sequence.
	n = $.copy($.goSlice(dst, await bound(0), undefined), $.goSlice(src, await bound(1), undefined))
	await $.println("effect count:", n)

	// Nil ranges still validate the other operand before returning zero.
	let empty: $.Slice<number> = null! as $.Slice<number>
	await $.println("nil:", $.copyByteRanges(empty, undefined, undefined, src, undefined, undefined))
	await checkInvalidSource(empty, src)
}

export async function bound(value: number): globalThis.Promise<number> {
	await $.println("bound:", value)
	return value
}

export async function checkInvalidSource(dst: $.Slice<number>, src: $.Slice<number>): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("invalid source:", $.recover(__goscriptPanic) != null)
		})() })
		let high = $.sliceLen(src) + 1
		$.copyByteRanges(dst, undefined, undefined, src, undefined, high)
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
