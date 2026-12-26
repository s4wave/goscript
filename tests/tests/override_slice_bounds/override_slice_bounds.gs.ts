// Generated file based on override_slice_bounds.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as binary from "@goscript/encoding/binary/index.js"
import * as strings from "@goscript/strings/index.js"
import * as utf8 from "@goscript/unicode/utf8/index.js"
import "@goscript/encoding/binary/index.js"

export type named = $.Slice<number>

$.registerNamedType("main.named", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")));

export class cursor {
	public declare data: $.Slice<number>

	public declare text: string

	public declare pos: number

	constructor(__goscriptValue?: boolean, data$?: $.Slice<number>, text$?: string, pos$?: number) {
		this.data = data$ ?? (null! as $.Slice<number>)
		this.text = text$ ?? ""
		this.pos = pos$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): cursor {
		return new cursor(true, this.data, this.text, this.pos)
	}

	public __goscriptAssign(source: cursor): this {
		this.data = source.data
		this.text = source.text
		this.pos = source.pos
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.cursor",
		() => new cursor(),
		[],
		cursor,
		() => [{ name: "data", key: "data", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "text", key: "text", type: /* @__PURE__ */ $.basicType("string") }, { name: "pos", key: "pos", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function _catch(fn: (() => void) | null): string {
	let msg = ""
	const __defer = new $.DisposableStack()
	try {
		msg = "none"
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					msg = ($.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>(r, "error")).Error() as string)
				}
			}
		})() })
		fn!()
		__defer.dispose()
		return msg
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return msg
}

export async function decode(c: cursor | $.VarRef<cursor> | null): globalThis.Promise<void> {
	const c$: cursor = c == null ? $.pointerTarget<cursor>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<cursor>(c)
	// Every offset, valid or in the middle of a rune, decodes as its slice.
	for (let __goscriptRangeCount0 = $.stringLen((c$ as cursor).text) + 1, i = 0; i < __goscriptRangeCount0; i++) {
		let [r, size] = utf8.DecodeRuneInString((c$ as cursor).text, i)
		let [last, lastSize] = utf8.DecodeLastRuneInString((c$ as cursor).text, undefined, i)
		let [b, bSize] = utf8.DecodeRune((c$ as cursor).data, i)
		let [l, lSize] = utf8.DecodeLastRune((c$ as cursor).data, undefined, i)
		await $.println(i, r, size, last, lastSize, b == r, bSize == size, l == last, lSize == lastSize)
	}
	let [r, size] = utf8.DecodeRuneInString((c$ as cursor).text, 1, 2)
	let [last, lastSize] = utf8.DecodeLastRuneInString((c$ as cursor).text, 2, 3)
	await $.println("window:", r, size, last, lastSize, utf8.FullRune((c$ as cursor).data, 1, 2), utf8.Valid((c$ as cursor).data, 1, 3), utf8.RuneCount((c$ as cursor).data, 1))

	let n = 0
	while ((c$ as cursor).pos < $.stringLen((c$ as cursor).text)) {
		let [, __goscriptShadow0] = utf8.DecodeRuneInString((c$ as cursor).text, (c$ as cursor).pos);
		;(c$ as cursor).pos += __goscriptShadow0
		n++
	}
	await $.println("runes:", n)
}

export async function search(): globalThis.Promise<void> {
	let s = "one two one"
	await $.println(strings.Index(s, "one", 1), strings.Index(s, "one", undefined, 5), strings.Index(s, "one", 9), strings.Index(s, "", 3), strings.Index(s, "two", 1, 6))
	await $.println(strings.IndexByte(s, 111, 4), strings.IndexByte(s, 101, undefined, 2), strings.IndexByte(s, 111, 11))
	await $.println(strings.HasPrefix(s, "two", 4), strings.HasPrefix(s, "two", 4, 6), strings.HasPrefix(s, "", 11), strings.HasPrefix(s, "one two", 8))
	let b = $.stringToBytes(s)
	await $.println(bytes.IndexByte(b, 111, 4), bytes.IndexByte(b, 101, undefined, 2), bytes.IndexByte(b, 111, 11))
}

export async function order(): globalThis.Promise<void> {
	let buf = $.makeSlice<number>(12, 20, "byte")
	for (let __goscriptRangeTarget0 = buf, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		;(__goscriptRangeWindow0.backing as any[])[__goscriptRangeWindow0.offset + i] = $.uint(i + 240, 8)
	}
	await $.println($.pointerValue<any>(binary.LittleEndian).Uint16(buf, 1), $.pointerValue<any>(binary.LittleEndian).Uint32(buf, 2), $.pointerValue<any>(binary.LittleEndian).Uint64(buf, 3))
	await $.println($.pointerValue<any>(binary.BigEndian).Uint16(buf, 1, 3), $.pointerValue<any>(binary.BigEndian).Uint32(buf, 2, 9), $.pointerValue<any>(binary.BigEndian).Uint64(buf, 4))
	$.pointerValue<any>(binary.LittleEndian).PutUint16(buf, 0x1234, 1)
	$.pointerValue<any>(binary.LittleEndian).PutUint32(buf, 0x12345678, 3)
	$.pointerValue<any>(binary.BigEndian).PutUint16(buf, 0x1234, 7, 9)
	$.pointerValue<any>(binary.BigEndian).PutUint32((buf as named), 0x12345678, 8)
	for (let __goscriptRangeTarget1 = buf, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let c = $.uint((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number), 8)
		await $.print(c, " ")
	}
	await $.println()

	// A slice may reach into the spare capacity, and part of another slice
	// has an offset of its own.
	$.pointerValue<any>(binary.BigEndian).PutUint64(buf, 72623859790382856n, 12, 20)
	await $.println($.pointerValue<any>(binary.LittleEndian).Uint64(buf, 12, 20), $.sliceLen(buf))
	let part = $.goSlice(buf, 2, 6)
	await $.println($.pointerValue<any>(binary.LittleEndian).Uint16(part, 1), $.pointerValue<any>(binary.LittleEndian).Uint32(part, 2, 6))

	// An array is sliced as its storage.
	let array: $.VarRef<Uint8Array> = $.varRef($.arrayValue(new Uint8Array(8)))
	$.pointerValue<any>(binary.LittleEndian).PutUint32($.goSlice(array.value, 4, undefined), 7)
	await $.println(array.value[4], $.pointerValue<any>(binary.LittleEndian).Uint32($.goSlice($.pointerValue<Uint8Array>((array)), 4, undefined)))
}

export async function bounds(): globalThis.Promise<void> {
	let buf = $.makeSlice<number>(4, 6, "byte")
	let text = "text"
	let five = 5
	let seven = 7
	let minus = -1
	await $.println(_catch($.functionValue(() => {
		utf8.DecodeRune(buf, five)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		utf8.DecodeRune(buf, minus)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		utf8.DecodeRuneInString(text, five)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		utf8.DecodeLastRuneInString(text, undefined, five)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		utf8.DecodeLastRuneInString(text, minus)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		strings.Index(text, "", five)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		strings.HasPrefix(text, "", 3, 2 + minus)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		strings.IndexByte(text, 1, minus)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		$.pointerValue<any>(binary.LittleEndian).Uint32(buf, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		$.pointerValue<any>(binary.LittleEndian).Uint32(buf, 2, 6)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		$.pointerValue<any>(binary.LittleEndian).Uint32(buf, 2, seven)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		$.pointerValue<any>(binary.BigEndian).PutUint32(buf, 1, five)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(_catch($.functionValue(() => {
		$.pointerValue<any>(binary.BigEndian).PutUint64(buf, 1n, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println($.typedSliceIndex(buf!, 0), $.typedSliceIndex(buf!, 1), $.typedSliceIndex(buf!, 2), $.typedSliceIndex(buf!, 3))
	let none: $.Slice<number> = null! as $.Slice<number>
	let [r, size] = utf8.DecodeRune(none, 0)
	await $.println(r, size, bytes.IndexByte(none, 1, undefined, 0), _catch($.functionValue(() => {
		$.pointerValue<any>(binary.BigEndian).Uint16(none, 0)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
}

export async function effects(): globalThis.Promise<void> {
	// The other arguments of these calls may change the bounds.
	let buf = $.makeSlice<number>(8, undefined, "byte")
	let at = 0
	let next = $.functionValue((): number => {
		at += 2
		return $.uint(at, 16)
	}, ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("uint16")] } as $.FunctionTypeInfo))
	let take = $.functionValue((n: number): number => {
		at -= n
		return at
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
	$.pointerValue<any>(binary.LittleEndian).PutUint16($.goSlice(buf, (at + 2) - at, undefined), next())
	$.pointerValue<any>(binary.LittleEndian).PutUint16($.goSlice(buf, take(1), undefined), $.uint(at, 16))
	await $.println(at, $.typedSliceIndex(buf!, 1), $.typedSliceIndex(buf!, 2), $.typedSliceIndex(buf!, 3))
}

export async function main(): globalThis.Promise<void> {
	let text = "a\xc3\xa9\xff\xe4\xb8\x96\xf0\x9f\x98\x80\xe4\xb8"
	await decode(new cursor(false, $.stringToBytes(text), text))
	await search()
	await order()
	await bounds()
	await effects()
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
