// Generated file based on package_import_blake3.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as hex from "@goscript/encoding/hex/index.js"
import * as blake3 from "@goscript/github.com/zeebo/blake3/index.js"

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<number>([0, 64, 65, 1024, 1025, 8192, 8193, 20000]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let n = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		let _in = $.makeSlice<number>(n, undefined, "byte")
		for (let __goscriptRangeTarget0 = _in, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow1.length; i++) {
			;(__goscriptRangeWindow1.backing as any[])[__goscriptRangeWindow1.offset + i] = $.uint((i * 7) + 3, 8)
		}
		let sum = blake3.Sum256(_in)
		let key = $.makeSlice<number>(32, undefined, "byte")
		blake3.DeriveKey("goscript blake3 compliance context that is longer than one block", _in, key)
		await $.println(n, hex.EncodeToString($.goSlice(sum, undefined, undefined)), hex.EncodeToString(key))
	}

	// Streaming writes cross the same boundaries as one-shot sums.
	let h = blake3.New()
	let chunk = $.makeSlice<number>(1000, undefined, "byte")
	for (let __goscriptSliceWindow0 = $.sliceRange(chunk), i = 0; i < 20; i++) {
		;(__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, 0)] = $.uint(i, 8)
		void (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as blake3.Hasher).Write(chunk) : blake3.Hasher.prototype.Write.call(h, chunk))
	}
	await $.println("stream", hex.EncodeToString((h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as blake3.Hasher).Sum(null) : blake3.Hasher.prototype.Sum.call(h, null))))
}

if ($.isMainScript(import.meta)) {
	await main()
}
