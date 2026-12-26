// Generated file based on package_import_blake3.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as hex from "@goscript/encoding/hex/index.js"
import * as hash from "@goscript/hash/index.js"
import * as io from "@goscript/io/index.js"
import * as blake3 from "@goscript/github.com/zeebo/blake3/index.js"
import "@goscript/hash/index.js"
import "@goscript/io/index.js"

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<number>([0, 64, 65, 1024, 1025, 8192, 8193, 20000]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let n = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		let _in = $.makeSlice<number>(n, undefined, "byte")
		for (let __goscriptRangeTarget0 = _in, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow1.length; i++) {
			;(__goscriptRangeWindow1.backing as any[])[__goscriptRangeWindow1.offset + i] = $.uint((i * 7) + 3, 8)
		}
		let sum = $.cloneArrayValue(blake3.Sum256(_in), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 32))
		let key = $.makeSlice<number>(32, undefined, "byte")
		blake3.DeriveKey("goscript blake3 compliance context that is longer than one block", _in, key)
		await $.println(n, hex.EncodeToString($.goSlice(sum, undefined, undefined)), hex.EncodeToString(key))
	}

	// Streaming writes cross the same boundaries as one-shot sums.
	let h = blake3.New()
	let chunk = $.makeSlice<number>(1000, undefined, "byte")
	for (let __goscriptSliceWindow0 = $.sliceRange(chunk), i = 0; i < 20; i++) {
		;(__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, 0)] = $.uint(i, 8)
		void (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as blake3.Hasher).Write(chunk) : blake3.Hasher.prototype.Write.call($.pointerValue<blake3.Hasher>(h), chunk))
	}
	await $.println("stream", hex.EncodeToString((h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as blake3.Hasher).Sum(null) : blake3.Hasher.prototype.Sum.call($.pointerValue<blake3.Hasher>(h), null))))

	// A digest reads and seeks past the default size, unmoved by later writes.
	let d = (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as blake3.Hasher).Digest() : blake3.Hasher.prototype.Digest.call($.pointerValue<blake3.Hasher>(h)))
	void (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as blake3.Hasher).WriteString("more") : blake3.Hasher.prototype.WriteString.call($.pointerValue<blake3.Hasher>(h), "more"))
	let out = $.makeSlice<number>(40, undefined, "byte")
	let [pos, err] = (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as blake3.Digest).Seek(100n, 0) : blake3.Digest.prototype.Seek.call($.pointerValue<blake3.Digest>(d), 100n, 0))
	void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as blake3.Digest).Read(out) : blake3.Digest.prototype.Read.call($.pointerValue<blake3.Digest>(d), out))
	await $.println("seek", pos, err == null, hex.EncodeToString(out))
	let __goscriptTuple0: any = (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as blake3.Digest).Seek(-140n, 1) : blake3.Digest.prototype.Seek.call($.pointerValue<blake3.Digest>(d), -140n, 1))
	pos = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as blake3.Digest).Read(out) : blake3.Digest.prototype.Read.call($.pointerValue<blake3.Digest>(d), out))
	await $.println("back", pos, err == null, hex.EncodeToString(out))

	// A Hasher works as a hash.Hash, and a keyed one keeps its key on Reset.
	let __goscriptTuple1: any = blake3.NewKeyed($.makeSlice<number>(32, undefined, "byte"))
	let keyed: blake3.Hasher | $.VarRef<blake3.Hasher> | null = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	await $.println("keyed", err == null)
	let std: hash.Hash | null = $.interfaceValue<hash.Hash | null>(keyed, "*blake3.Hasher", __goscriptStatic0())
	void (__goscriptAwait = (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).Write(new Uint8Array([97, 98, 99])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let first = await (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).Sum(null)
	void (__goscriptAwait = (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).Reset(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	void (__goscriptAwait = (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).Write(new Uint8Array([97, 98, 99])), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	await $.println("reset", bytes.Equal(first, await (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).Sum(null)), (__goscriptAwait = (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (std !== null && (std as any).__isVarRef !== true && ((std as any).__goValue === undefined || (std as any).__goType?.charCodeAt(0) !== 42) ? (std as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(std)).BlockSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let __goscriptTuple2: any = blake3.NewKeyed($.makeSlice<number>(31, undefined, "byte"))
	err = __goscriptTuple2[1]
	await $.println("short key", err != null)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("blake3.Hasher"), "blake3.Hasher", () => [$.methodSignature("BlockSize", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Clone", [], [/* @__PURE__ */ $.pointerType("blake3.Hasher")], true), $.methodSignature("Digest", [], [/* @__PURE__ */ $.pointerType("blake3.Digest")], true), $.methodSignature("Reset", [], [], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Sum", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteString", [["p", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
