// Generated file based on package_import_unicode_utf8.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as utf8 from "@goscript/unicode/utf8/index.js"

export async function checkBytes(label: string, b: $.Slice<number>): globalThis.Promise<void> {
	await $.println(label, "RuneCount:", utf8.RuneCount(b))
	await $.println(label, "Valid:", utf8.Valid(b))
	let [r, size] = utf8.DecodeLastRune(b)
	await $.println(label, "Last rune:", r, "size:", size)
}

export async function main(): globalThis.Promise<void> {
	// Test basic UTF-8 functions
	let s = "Hello, \xe4\xb8\x96\xe7\x95\x8c"

	// Test RuneCountInString
	let count = utf8.RuneCountInString(s)
	await $.println("Rune count:", count)

	// Test DecodeRuneInString
	let [r, size] = utf8.DecodeRuneInString(s)
	await $.println("First rune:", r, "size:", size)

	// Test ValidString
	let valid = utf8.ValidString(s)
	await $.println("Valid UTF-8:", valid)

	// Test with bytes
	let b = $.stringToBytes(s)

	// Test RuneCount
	let byteCount = utf8.RuneCount(b)
	await $.println("Byte rune count:", byteCount)

	// Test DecodeRune
	let [br, bsize] = utf8.DecodeRune(b)
	await $.println("First rune from bytes:", br, "size:", bsize)

	// Test Valid
	let bvalid = utf8.Valid(b)
	await $.println("Valid UTF-8 bytes:", bvalid)
	await checkBytes("param bytes", b)

	// Test EncodeRune
	let buf: Uint8Array = $.arrayValue(new Uint8Array(4))
	let n = utf8.EncodeRune($.goSlice(buf, undefined, undefined), 19990)
	await $.println("Encoded rune size:", n)

	// Test RuneLen
	let runeLen = utf8.RuneLen(19990)
	await $.println("Rune length:", runeLen)

	// Test ValidRune
	let validRune = utf8.ValidRune(19990)
	await $.println("Valid rune:", validRune)

	// Test constants
	await $.println("RuneSelf:", 128)
	await $.println("MaxRune:", 1114111)
	await $.println("UTFMax:", 4)

	await windows()
	await encode()
}

export async function windows(): globalThis.Promise<void> {
	let text = "a\xff\xc3\xa9\xe4\xb8\x96"
	let b = $.stringToBytes(text)
	for (let __goscriptRangeCount0 = $.sliceLen(b) + 1, i = 0; i < __goscriptRangeCount0; i++) {
		let [r, size] = utf8.DecodeRune($.goSlice(b, i, undefined))
		let [last, lastSize] = utf8.DecodeLastRune($.goSlice(b, undefined, i))
		let [fromString, stringSize] = utf8.DecodeLastRuneInString($.sliceStringOrBytes(text, undefined, i))
		await $.println("window:", i, r, size, last, lastSize, fromString, stringSize, utf8.FullRune($.goSlice(b, i, undefined)), utf8.RuneCount($.goSlice(b, undefined, i)), utf8.Valid($.goSlice(b, i, undefined)))
	}

	// An array and spare capacity are windows of their backing too.
	let array = $.arrayValue(new Uint8Array([120, 195, 169, 121, 0]))
	await $.println("array:", utf8.RuneCount($.goSlice(array, 1, 4)), utf8.FullRune($.goSlice(array, 1, 2)))
	let spare = $.makeSlice<number>(1, 4, "byte")
	await $.println("spare:", utf8.RuneCount($.goSlice(spare, undefined, 3)))
	let low = 3
	let high = 2
	await expectPanic("bounds", $.functionValue(() => {
		utf8.RuneCount($.goSlice(b, low, high))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await expectPanic("low", $.functionValue(() => {
		utf8.DecodeRune($.goSlice(b, $.sliceLen(b) + low, undefined))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function encode(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = ($.typedSliceOf(Int32Array, [97, 0x7ff, 0x800, 0xd800, 0xffff, 0x10000, 0x10ffff, 0x110000, -1]) as $.Slice<number>), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let r = $.int((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number), 32)
		let buf: Uint8Array = $.arrayValue(new Uint8Array(6))
		let n = utf8.EncodeRune($.goSlice(buf, 1, undefined), r)
		await $.println("encode:", n, utf8.RuneLen(r), buf[0], buf[1], buf[2], buf[3], buf[4], buf[5])
	}
	let spare = $.makeSlice<number>(1, 8, "byte")
	let extended = utf8.AppendRune(spare, 233)
	await $.println("append:", $.sliceLen(extended), $.cap(extended), $.typedSliceIndex($.goSlice(spare, undefined, 3)!, 1), $.typedSliceIndex($.goSlice(spare, undefined, 3)!, 2))
	await expectPanic("encode", $.functionValue(() => {
		utf8.EncodeRune($.makeSlice<number>(2, undefined, "byte"), 19990)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function expectPanic(label: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			{
				let [err, ok] = $.typeAssertTuple<$.GoError>($.recover(__goscriptPanic), "error")
				if (ok) {
					await $.println(label, "panic:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
				}
			}
		})() })
		f!()
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}
