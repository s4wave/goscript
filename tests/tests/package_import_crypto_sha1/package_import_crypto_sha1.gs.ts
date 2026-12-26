// Generated file based on package_import_crypto_sha1.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sha1 from "@goscript/crypto/sha1/index.js"
import * as hash from "@goscript/hash/index.js"
import * as io from "@goscript/io/index.js"
import "@goscript/hash/index.js"
import "@goscript/io/index.js"

export async function main(): globalThis.Promise<void> {
	let sum = $.cloneArrayValue(await sha1.Sum(new Uint8Array([97, 98, 99])), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 20))
	await $.println("sum len", 20)
	await $.println("sum first", sum[0])
	await $.println("sum last", sum[19])

	let h: hash.Hash | null = sha1.New()
	let [n, err] = ((__goscriptAwait = (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(h)).Write(new Uint8Array([97])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError])
	await $.println("write a", n, err == null)
	let __goscriptTuple0: any = ((__goscriptAwait = (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(h)).Write(new Uint8Array([98, 99])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError])
	n = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	await $.println("write bc", n, err == null)
	let stream = await (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(h)).Sum(new Uint8Array([1, 2]) as $.Slice<number>)
	await $.println("stream len", $.sliceLen(stream))
	await $.println("stream prefix", $.typedSliceIndex(stream!, 0), $.typedSliceIndex(stream!, 1))
	await $.println("stream digest", $.typedSliceIndex(stream!, 2), $.typedSliceIndex(stream!, 21))

	let backing = $.makeSlice<number>(sha1.Size, undefined, "byte")
	let backed = await (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(h)).Sum($.goSlice(backing, undefined, 0))
	await $.println("backed len", $.sliceLen(backed), $.sliceLen(backing))
	await $.println("backed digest", $.typedSliceIndex(backing!, 0), $.typedSliceIndex(backing!, 19), $.typedSliceIndex(backed!, 0), $.typedSliceIndex(backed!, 19))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
