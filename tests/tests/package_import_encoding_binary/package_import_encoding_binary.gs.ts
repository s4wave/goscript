// Generated file based on package_import_encoding_binary.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as binary from "@goscript/encoding/binary/index.js"
import type * as io from "@goscript/io/index.js"

export async function main(): globalThis.Promise<void> {
	let buf = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let signed = 2
	{
		let err = await binary.Write($.pointerValueOrNil($.interfaceValue<io.Writer | null>(buf, "*bytes.Buffer", __goscriptStatic0()))!, $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic1())!, $.basicInterfaceValue(signed, "int32"))
		if (err != null) {
			await $.println("write signed error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	{
		let err = await binary.Write($.pointerValueOrNil($.interfaceValue<io.Writer | null>(buf, "*bytes.Buffer", __goscriptStatic0()))!, $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic1())!, $.basicInterfaceValue(3, "uint32"))
		if (err != null) {
			await $.println("write unsigned error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	let out = buf.value.Bytes()
	await $.println("len:", $.sliceLen(out))
	for (let __goscriptRangeTarget0 = out, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let b = $.uint((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number), 8)
		await $.println(b)
	}
	await fixedWidth()
	await varints()
}

export async function varints(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<bigint>([0n, 127n, 128n, 562949953421311n, 562949953421312n, 9007199254740993n, 9223372036854775808n, 18446744073709551615n]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let x = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as bigint)
		let window = $.append($.makeSlice<number>(0, 16, "byte"), 9, $.byteSliceHint)
		let enc = $.goSlice(binary.AppendUvarint(window, x), 1, undefined)
		let arr: Uint8Array = $.arrayValue(new Uint8Array(10))
		let n = binary.PutUvarint($.goSlice(arr, undefined, undefined), x)
		let [got, size] = binary.Uvarint(enc)
		let [, short] = binary.Uvarint($.goSlice(enc, undefined, $.sliceLen(enc) - 1))
		await $.println("uvarint:", got, size, n, short, bytes.Equal(enc, $.goSlice(arr, undefined, n)), $.typedSliceIndex(enc!, 0), $.typedSliceIndex(enc!, $.sliceLen(enc) - 1))
		let signed = binary.AppendVarint(null, $.int64(x))
		let __goscriptTuple0: any = binary.Varint(signed)
		let back: bigint = __goscriptTuple0[0]
		size = __goscriptTuple0[1]
		await $.println("varint:", back, size)
	}
	let long = bytes.Repeat(new Uint8Array([255]) as $.Slice<number>, 12)
	let [v, n] = binary.Uvarint(long)
	await $.println("too long:", v, n)
	$.sliceElems(long!)[$.sliceSlot(long!, 9)] = 2
	let __goscriptTuple1: any = binary.Uvarint(long)
	v = __goscriptTuple1[0]
	n = __goscriptTuple1[1]
	await $.println("overflow:", v, n)
}

export async function fixedWidth(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget2 = $.arrayToSlice<any>([$.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic1())]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let order = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as any)
		// A store changes only its own bytes.
		let buf = bytes.Repeat(new Uint8Array([238]) as $.Slice<number>, 10)
		void (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).PutUint16($.goSlice(buf, 1, undefined), 0xf1f2), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		void (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).PutUint32($.goSlice(buf, 4, undefined), 0xf1f2f3f4), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.println((__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).Uint16($.goSlice(buf, 1, undefined)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).Uint32($.goSlice(buf, 4, undefined)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).Uint16($.goSlice(buf, 3, undefined)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.typedSliceIndex(buf!, 0), $.typedSliceIndex(buf!, 1), $.typedSliceIndex(buf!, 8))
		void (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).PutUint64($.goSlice(buf, 1, 9), 17434265340928784376n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.println((__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).Uint64($.goSlice(buf, 1, undefined)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).Uint64($.goSlice(buf, 2, undefined)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.typedSliceIndex(buf!, 0), $.typedSliceIndex(buf!, 1), $.typedSliceIndex(buf!, 9))

		// An append fills the spare capacity.
		let spare = $.makeSlice<number>(1, 16, "byte")
		let extended = ((__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).AppendUint64(((__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).AppendUint32(((__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).AppendUint16(spare, 0x0102), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>), 0x03040506), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>), 9223372036854775815n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>)
		await $.println($.sliceLen(extended), $.cap(extended), $.typedSliceIndex($.goSlice(spare, undefined, 16)!, 1), $.typedSliceIndex($.goSlice(spare, undefined, 16)!, 3), $.typedSliceIndex($.goSlice(spare, undefined, 16)!, 7), $.typedSliceIndex($.goSlice(spare, undefined, 16)!, 14))

		// A store in a slice that is too short changes nothing.
		await (async () => {
			const __defer = new $.AsyncDisposableStack()
			try {
				let short = $.makeSlice<number>(7, undefined, "byte")
				__defer.defer(async () => { await (async () => {
					const __goscriptPanic = $.recovering()
					await $.println((__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>($.recover(__goscriptPanic), "error")).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.typedSliceIndex(short!, 0), $.typedSliceIndex(short!, 6))
				})() })
				void (__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).PutUint64(short, 18446744073709551615n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			} catch (e) {
				await __defer.disposePanic(e)
				if (!$.recovered(e)) {
					throw e
				}
			} finally {
				await __defer.dispose()
			}
		})()
		await (async () => {
			const __defer = new $.AsyncDisposableStack()
			try {
				__defer.defer(async () => { await (async () => {
					const __goscriptPanic = $.recovering()
					await $.println((__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>($.recover(__goscriptPanic), "error")).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
				})() })
				await $.println((__goscriptAwait = (order !== null && (order as any).__isVarRef !== true && ((order as any).__goValue === undefined || (order as any).__goType?.charCodeAt(0) !== 42) ? (order as any) : $.pointerValue<any>(order)).Uint32($.goSlice(buf, 8, undefined)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			} catch (e) {
				await __defer.disposePanic(e)
				if (!$.recovered(e)) {
					throw e
				}
			} finally {
				await __defer.dispose()
			}
		})()
	}

	// The byte orders are values of a struct without fields.
	let little = $.varRef($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))))
	let bound: ((b: $.Slice<number>) => number | globalThis.Promise<number>) | null = $.functionValue(((__receiver) => (b: $.Slice<number>) => __receiver.Uint16(b))(little.value), __goscriptStatic3(), "encoding/binary.littleEndian.Uint16-fm")
	await $.println((bound!(new Uint8Array([1, 2]) as $.Slice<number>) as number), $.pointerValue<any>((little)).Uint16(new Uint8Array([3, 4]) as $.Slice<number>))
}

export function byteOrderName(bo: binary.ByteOrder | null): string {
	{
		let __goscriptSwitch0 = bo
		switch ((true as boolean)) {
			case $.comparableEqual(__goscriptSwitch0, $.structInterfaceValue<binary.ByteOrder | null>($.pointerValue<any>(binary.LittleEndian), "binary.littleEndian", __goscriptStatic2())):
			{
				return "little"
				break
			}
			case $.comparableEqual(__goscriptSwitch0, $.structInterfaceValue<binary.ByteOrder | null>($.pointerValue<any>(binary.BigEndian), "binary.bigEndian", __goscriptStatic1())):
			{
				return "big"
				break
			}
			case $.comparableEqual(__goscriptSwitch0, $.structInterfaceValue<binary.ByteOrder | null>($.pointerValue<any>(binary.NativeEndian), "binary.nativeEndian", __goscriptStatic4())):
			{
				return "native"
				break
			}
		}
	}
	return "other"
}

async function __goscriptInit0(): globalThis.Promise<void> {
	await $.println(byteOrderName($.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2())))
	await $.println(byteOrderName($.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic1())))
	await $.println(byteOrderName($.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.NativeEndian))), "binary.nativeEndian", __goscriptStatic4())))
	let bo: binary.ByteOrder | null = $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2())
	await $.println($.comparableEqual(bo, $.structInterfaceValue<binary.ByteOrder | null>($.pointerValue<any>(binary.LittleEndian), "binary.littleEndian", __goscriptStatic2())), $.comparableEqual(bo, $.structInterfaceValue<binary.ByteOrder | null>($.pointerValue<any>(binary.BigEndian), "binary.bigEndian", __goscriptStatic1())))
	let [, ok] = $.typeAssertTuple<binary.AppendByteOrder | null>(bo, "binary.AppendByteOrder")
	await $.println("append:", ok)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("binary.bigEndian", "binary.bigEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("binary.littleEndian", "binary.littleEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], results: [/* @__PURE__ */ $.basicType("uint16")] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods("binary.nativeEndian", "binary.nativeEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptAwait: any

await __goscriptInit0()

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
