// Generated file based on unsafe_float_array_address.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export async function main(): globalThis.Promise<void> {
	let doubles = $.arrayValue([0.5, 1.5, 2.5], __goscriptStatic0())
	let first = $.indexRef(doubles, 0)
	let a = $.pointerByteAddress(first, "float64")
	let b = $.indexByteAddress(doubles, 1, 8, "float64")
	await $.println("distance", $.uint($.wideUintSub(b, a), 64))
	await $.println("double", $.unsafePointerRef<number>((b as any), "float64").value == 1.5, $.unsafePointerRef<number>(($.wideUintAdd(a, 16) as any), "float64").value == 2.5)
	$.unsafePointerRef<number>(($.wideUintAdd(a, 8) as any), "float64").value = 9.25
	await $.println("written", doubles[1] == 9.25)
	await $.println("bits", $.unsafePointerRef<bigint>((b as any), "uint64").value)

	// The address of the array is that of its first element.
	let other = $.varRef($.arrayValue([1.5, -2], __goscriptStatic1()))
	let whole = $.arrayPointerByteAddress(other, 4, "float32")
	await $.println("array", whole == $.indexByteAddress(other.value, 0, 4, "float32"))
	await $.println("single", $.unsafePointerRef<number>(($.wideUintAdd(whole, 4) as any), "float32").value == -2)

	// Signed and 64-bit integers keep their sign and type.
	let words = $.arrayValue([1, 2, 3])
	$.unsafePointerRef<number>(($.wideUintAdd($.indexByteAddress(words, 0, 4, "int32"), 4) as any), "int32").value = -9
	await $.println("int32", words[1], words[1] < 0)
	let longs = $.arrayToSlice<bigint>([1n, -2n, 3n])
	let at = $.indexByteAddress(longs!, 0, 8, "int64")
	await $.println("int64", $.unsafePointerRef<bigint>(($.wideUintAdd(at, 8) as any), "int64").value)
	$.unsafePointerRef<bigint>(($.wideUintAdd(at, 16) as any), "int64").value = -4n
	await $.println("sum", $.int64Add(($.int64Add($.plainSliceIndex(longs!, 0), $.plainSliceIndex(longs!, 1))), $.plainSliceIndex(longs!, 2)))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
