// Generated file based on binary_varint_order.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as binary from "@goscript/encoding/binary/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import "@goscript/io/index.js"
import "@goscript/runtime/index.js"

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			let r = $.recover()
			if (r == null) {
				return
			}
			let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
			fmt.Println(name, "PANIC", ok, r)
		})() })
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export async function testVarint(): globalThis.Promise<void> {
	let us = $.arrayToSlice<bigint>([0n, 1n, 127n, 128n, 300n, 9007199254740993n, 9223372036854775808n, 18446744073709551615n])
	for (let __goscriptRangeTarget0 = us, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let u = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as bigint)
		let b = $.makeSlice<number>(binary.MaxVarintLen64, undefined, "byte")
		let n = binary.PutUvarint(b, u)
		let [v, m] = binary.Uvarint(b)
		fmt.Println($.basicInterfaceValue(u, "uint64"), $.interfaceValue($.goSlice(b, undefined, n), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue(v, "uint64"), $.basicInterfaceValue(m, "int"), $.interfaceValue(binary.AppendUvarint(new Uint8Array([9]) as $.Slice<number>, u), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(binary.AppendUvarint(null, u), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		let i = $.int64(u)
		n = binary.PutVarint(b, i)
		let __goscriptTuple0: any = binary.Varint($.goSlice(b, undefined, n))
		let w: bigint = __goscriptTuple0[0]
		m = __goscriptTuple0[1]
		let [w2, m2] = binary.Varint($.goSlice(b, undefined, n - 1))
		fmt.Println($.basicInterfaceValue(i, "int64"), $.interfaceValue($.goSlice(b, undefined, n), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue(w, "int64"), $.basicInterfaceValue(m, "int"), $.basicInterfaceValue(w2, "int64"), $.basicInterfaceValue(m2, "int"), $.interfaceValue(binary.AppendVarint(null, i), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		let [x, err] = await binary.ReadUvarint($.pointerValueOrNil($.interfaceValue<io.ByteReader | null>(bytes.NewReader($.goSlice(b, undefined, n)), "*bytes.Reader", __goscriptStatic0()))!)
		fmt.Println($.basicInterfaceValue(x, "uint64"), (err as any))
		let __goscriptTuple1: any = await binary.ReadVarint($.pointerValueOrNil($.interfaceValue<io.ByteReader | null>(bytes.NewReader($.goSlice(b, undefined, n)), "*bytes.Reader", __goscriptStatic0()))!)
		let y: bigint = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		fmt.Println($.basicInterfaceValue(y, "int64"), (err as any))
		if (n > 1) {
			let [__goscriptShadow0, __goscriptShadow1] = await binary.ReadUvarint($.pointerValueOrNil($.interfaceValue<io.ByteReader | null>(bytes.NewReader($.goSlice(b, undefined, n - 1)), "*bytes.Reader", __goscriptStatic0()))!)
			fmt.Println($.basicInterfaceValue(__goscriptShadow0, "uint64"), (__goscriptShadow1 as any), $.comparableEqual(__goscriptShadow1, io.ErrUnexpectedEOF))
		}
		await _try("put", $.functionValue(() => {
			binary.PutUvarint($.makeSlice<number>(0, undefined, "byte"), u)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("put1", $.functionValue(() => {
			binary.PutUvarint($.makeSlice<number>(1, undefined, "byte"), u)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	}
	let over = bytes.Repeat(new Uint8Array([255]) as $.Slice<number>, 12)
	fmt.Println(...(() => { const __goscriptTupleArg0 = binary.Uvarint(over); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg0[1], "int")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg1 = binary.Varint(over); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int64"), $.basicInterfaceValue(__goscriptTupleArg1[1], "int")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg2 = binary.Uvarint(null); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg2[1], "int")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg3 = binary.Varint(null); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "int64"), $.basicInterfaceValue(__goscriptTupleArg3[1], "int")] as [any, any] })())
	fmt.Println(...(await (async () => { const __goscriptTupleArg4 = await binary.ReadUvarint($.pointerValueOrNil($.interfaceValue<io.ByteReader | null>(bytes.NewReader(over), "*bytes.Reader", __goscriptStatic0()))!); return [$.basicInterfaceValue(__goscriptTupleArg4[0], "uint64"), (__goscriptTupleArg4[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg5 = await binary.ReadUvarint($.pointerValueOrNil($.interfaceValue<io.ByteReader | null>(bytes.NewReader(null), "*bytes.Reader", __goscriptStatic0()))!); return [$.basicInterfaceValue(__goscriptTupleArg5[0], "uint64"), (__goscriptTupleArg5[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg6 = await binary.ReadVarint($.pointerValueOrNil($.interfaceValue<io.ByteReader | null>(strings.NewReader(""), "*strings.Reader", __goscriptStatic1()))!); return [$.basicInterfaceValue(__goscriptTupleArg6[0], "int64"), (__goscriptTupleArg6[1] as any)] as [any, any] })()))
	fmt.Println(...(() => { const __goscriptTupleArg7 = binary.Uvarint(new Uint8Array([128, 128, 128, 128, 128, 128, 128, 128, 128, 2]) as $.Slice<number>); return [$.basicInterfaceValue(__goscriptTupleArg7[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg7[1], "int")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg8 = binary.Uvarint(new Uint8Array([128, 128, 128, 128, 128, 128, 128, 128, 128, 1]) as $.Slice<number>); return [$.basicInterfaceValue(__goscriptTupleArg8[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg8[1], "int")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg9 = binary.Uvarint(new Uint8Array([128, 0]) as $.Slice<number>); return [$.basicInterfaceValue(__goscriptTupleArg9[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg9[1], "int")] as [any, any] })())
	fmt.Println($.basicInterfaceValue(binary.MaxVarintLen16, "int"), $.basicInterfaceValue(binary.MaxVarintLen32, "int"), $.basicInterfaceValue(binary.MaxVarintLen64, "int"))
}

export async function testOrder(): globalThis.Promise<void> {
	let b = new Uint8Array([241, 2, 243, 4, 5, 6, 7, 248, 9]) as $.Slice<number>
	for (let __goscriptRangeTarget1 = $.arrayToSlice<binary.ByteOrder | null>([$.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2()), $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic3()), $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.NativeEndian))), "binary.nativeEndian", __goscriptStatic4())]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let o = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as binary.ByteOrder | null)
		await fmt.Println((o as any), $.basicInterfaceValue((__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint16(b), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "uint16"), $.basicInterfaceValue((__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint32(b), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "uint32"), $.basicInterfaceValue((__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint64(b), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "uint64"), (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		let c = $.makeSlice<number>(8, undefined, "byte")
		void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).PutUint16(c, 0xfffe), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		fmt.Println($.interfaceValue(c, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).PutUint32(c, 0xfffefdfc), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		fmt.Println($.interfaceValue(c, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).PutUint64(c, 17366446428893087496n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		fmt.Println($.interfaceValue(c, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		await _try("u16", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint16($.goSlice(b, undefined, 1)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("u32", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint32($.goSlice(b, undefined, 3)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("u64", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint64($.goSlice(b, undefined, 7)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("n16", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).Uint16(null), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("p16", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).PutUint16($.goSlice(c, undefined, 1), 1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("p32", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).PutUint32($.goSlice(c, undefined, 3), 1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await _try("p64", $.functionValue(async () => {
			void (__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.ByteOrder, null>) : $.pointerValue<Exclude<binary.ByteOrder, null>>(o)).PutUint64($.goSlice(c, undefined, 0), 1n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		fmt.Println($.interfaceValue(c, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	}
	for (let __goscriptRangeTarget2 = $.arrayToSlice<binary.AppendByteOrder | null>([$.structInterfaceValue<binary.AppendByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2()), $.structInterfaceValue<binary.AppendByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic3())]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let o = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as binary.AppendByteOrder | null)
		fmt.Println($.interfaceValue(((__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.AppendByteOrder, null>) : $.pointerValue<Exclude<binary.AppendByteOrder, null>>(o)).AppendUint16(null, 1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(((__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.AppendByteOrder, null>) : $.pointerValue<Exclude<binary.AppendByteOrder, null>>(o)).AppendUint32(new Uint8Array([1]) as $.Slice<number>, 2147483648), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(((__goscriptAwait = (o !== null && (o as any).__isVarRef !== true && ((o as any).__goValue === undefined || (o as any).__goType?.charCodeAt(0) !== 42) ? (o as Exclude<binary.AppendByteOrder, null>) : $.pointerValue<Exclude<binary.AppendByteOrder, null>>(o)).AppendUint64(null, 9223372036854775813n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<number>), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	}
	let x = $.append($.makeSlice<number>(0, 20, "byte"), 1, $.byteSliceHint)
	let y = $.pointerValue<any>(binary.LittleEndian).AppendUint16(x, 0x0203)
	fmt.Println($.interfaceValue($.goSlice(x, undefined, 3), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(y, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.indexAddress(x!, 0) == $.indexAddress(y!, 0))
	fmt.Printf("%#v %#v %T\n", $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic3()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic3()))
	fmt.Println($.comparableEqual($.structInterfaceValue($.pointerValue<any>(binary.LittleEndian), "binary.littleEndian", __goscriptStatic2()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2())), $.comparableEqual($.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic2()), $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic3())))
}

export async function main(): globalThis.Promise<void> {
	await testVarint()
	await testOrder()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Reader"), "bytes.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("binary.littleEndian", "binary.littleEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods("binary.bigEndian", "binary.bigEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods("binary.nativeEndian", "binary.nativeEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
