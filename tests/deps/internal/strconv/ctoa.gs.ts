// Generated file based on ctoa.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_ftoa from "./ftoa.gs.ts"

export function FormatComplex(c: $.Complex, fmt: number, prec: number, bitSize: number): string {
	let buf: Uint8Array = $.arrayValue(new Uint8Array(64))
	return $.bytesToString(AppendComplex($.goSlice(buf, undefined, 0), c, fmt, prec, bitSize))
}

export function AppendComplex(dst: $.Slice<number>, c: $.Complex, fmt: number, prec: number, bitSize: number): $.Slice<number> {
	if ((bitSize != 64) && (bitSize != 128)) {
		$.panic("invalid bitSize")
	}
	bitSize = $.intShr(bitSize, 1)

	dst = $.append(dst, 40, $.byteSliceHint)
	dst = __goscript_ftoa.AppendFloat(dst, $.real(c), fmt, prec, bitSize)
	let i = $.sliceLen(dst)
	dst = __goscript_ftoa.AppendFloat(dst, $.imag(c), fmt, prec, bitSize)
	// Check if imaginary part has a sign. If not, add one.
	if (($.typedSliceIndex(dst!, i) != 43) && ($.typedSliceIndex(dst!, i) != 45)) {
		dst = $.append(dst, 0, $.byteSliceHint)
		$.copyByteRanges(dst, i + 1, undefined, dst, i, undefined)
		$.sliceElems(dst!)[$.sliceSlot(dst!, i)] = 43
	}
	dst = $.appendSlice(dst, $.stringToBytes("i)"), $.byteSliceHint)
	return dst
}
