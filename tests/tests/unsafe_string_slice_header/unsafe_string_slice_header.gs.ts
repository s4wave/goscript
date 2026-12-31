// Generated file based on unsafe_string_slice_header.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/reflect/index.js"
import "@goscript/unsafe/index.js"

export class localSliceHeader {
	public declare s: string

	public declare cap: number

	constructor(__goscriptValue?: boolean, s$?: string, cap$?: number) {
		this.s = s$ ?? ""
		this.cap = cap$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): localSliceHeader {
		return new localSliceHeader(true, this.s, this.cap)
	}

	public __goscriptAssign(source: localSliceHeader): this {
		this.s = source.s
		this.cap = source.cap
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.localSliceHeader",
		() => new localSliceHeader(),
		[],
		localSliceHeader,
		() => [/* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_string_slice_header" }), /* @__PURE__ */ $.structField("cap", /* @__PURE__ */ $.basicType("int"), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_string_slice_header" })]
	)
}

export class header {
	public declare ptr: any

	public declare n: number

	public declare capacity: number

	constructor(__goscriptValue?: boolean, ptr$?: any, n$?: number, capacity$?: number) {
		this.ptr = ptr$ ?? (null! as any)
		this.n = n$ ?? 0
		this.capacity = capacity$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): header {
		return new header(true, this.ptr, this.n, this.capacity)
	}

	public __goscriptAssign(source: header): this {
		this.ptr = source.ptr
		this.n = source.n
		this.capacity = source.capacity
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.header",
		() => new header(),
		[],
		header,
		() => [/* @__PURE__ */ $.structField("ptr", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_string_slice_header" }), /* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_string_slice_header" }), /* @__PURE__ */ $.structField("capacity", /* @__PURE__ */ $.basicType("int"), [2], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_string_slice_header" })]
	)
}

export async function sliceWords(__goscriptParam0: $.Slice<number>): globalThis.Promise<void> {
	let s: $.VarRef<$.Slice<number>> = $.varRef(__goscriptParam0)
	let h = $.unsafeByteView<header | $.VarRef<header> | null>((s as any), header, __goscriptStatic0())
	let h$: header = h == null ? $.pointerTarget<header>(h) : (h as any).__isVarRef === true ? (h as any).value : (h as any).__goValue === undefined ? (h as any) : $.pointerTarget<header>(h)
	let saved = ((h$ as header)).clone()
	await $.println("header", saved.ptr == null, saved.n, saved.capacity)
	if (saved.n > 1) {
		;(h$ as header).n = 1
		await $.println("shortened", $.sliceLen(s.value), saved.n, (h$ as header).n)
		s.value = $.goSlice(s.value, undefined, 2)
		await $.println("resliced", (h$ as header).n, saved.n)
	}
}

export function stringBytes(__goscriptParam1: string): $.Slice<number> {
	let s: $.VarRef<string> = $.varRef(__goscriptParam1)
	let b: $.VarRef<$.Slice<number>> = $.varRef(null! as $.Slice<number>)
	// Copy the string's data and length into the empty slice header.
	let strh = $.unsafePointerCast<reflect.StringHeader | $.VarRef<reflect.StringHeader> | null>($.stringHeaderRef(s))
	let strh$: reflect.StringHeader = strh == null ? $.pointerTarget<reflect.StringHeader>(strh) : (strh as any).__isVarRef === true ? (strh as any).value : (strh as any).__goValue === undefined ? (strh as any) : $.pointerTarget<reflect.StringHeader>(strh)
	let sh = $.unsafePointerCast<reflect.SliceHeader | $.VarRef<reflect.SliceHeader> | null>($.sliceHeaderRef(b))
	let sh$: reflect.SliceHeader = sh == null ? $.pointerTarget<reflect.SliceHeader>(sh) : (sh as any).__isVarRef === true ? (sh as any).value : (sh as any).__goValue === undefined ? (sh as any) : $.pointerTarget<reflect.SliceHeader>(sh);
	;(sh$ as reflect.SliceHeader).Data = (strh$ as reflect.StringHeader).Data;
	;(sh$ as reflect.SliceHeader).Len = (strh$ as reflect.StringHeader).Len;
	;(sh$ as reflect.SliceHeader).Cap = (strh$ as reflect.StringHeader).Len
	return b.value
}

export function localStringBytes(s: string): $.Slice<number> {
	return $.stringToBytes(s)
}

export function arrayStringBytes(__goscriptParam2: string): $.Slice<number> {
	let s: $.VarRef<string> = $.varRef(__goscriptParam2)
	return $.goSlice($.stringToBytes(s.value).subarray(0, 2147418112), undefined, $.stringLen(s.value), $.stringLen(s.value))
}

export async function arrayStringBounds(__goscriptParam3: string): globalThis.Promise<void> {
	let s: $.VarRef<string> = $.varRef(__goscriptParam3)
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("array bounds:", $.recover(__goscriptPanic) != null)
		})() })
		$.goSlice($.stringToBytes(s.value).subarray(0, 2), undefined, $.stringLen(s.value), $.stringLen(s.value))
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

export function dataBlock(__goscriptParam4: string): $.VarRef<Uint8Array> | null {
	let s: $.VarRef<string> = $.varRef(__goscriptParam4)
	return $.unsafeByteView<$.VarRef<Uint8Array> | null>($.unsafePointerRef<any>((s as any)).value, __goscriptStatic1())
}

export function samePointers(s: $.VarRef<string> | null, b: $.VarRef<$.Slice<number>> | null): [$.VarRef<string> | null, $.VarRef<$.Slice<number>> | null] {
	return [s, b]
}

export async function main(): globalThis.Promise<void> {
	await sliceWords(null)
	await sliceWords(new Uint8Array([]) as $.Slice<number>)
	await sliceWords($.makeSlice<number>(3, 6, "byte"))
	// Read byte views produced from both standard and local string headers.
	let b = stringBytes("abc")
	await $.println($.sliceLen(b), $.cap(b), $.typedSliceIndex(b!, 0), $.typedSliceIndex(b!, 1), $.typedSliceIndex(b!, 2))
	let local = localStringBytes("wxyz")
	await $.println($.sliceLen(local), $.cap(local), $.typedSliceIndex(local!, 0), $.typedSliceIndex(local!, 3))

	// Identity casts retain the original string and slice pointer storage.
	let str = $.varRef("pointer")
	let bytes: $.VarRef<$.Slice<number>> = $.varRef(new Uint8Array([103, 111]))
	let __goscriptTuple0: any = samePointers(str, bytes)
	let sp: $.VarRef<string> | null = __goscriptTuple0[0]
	let bp: $.VarRef<$.Slice<number>> | null = __goscriptTuple0[1]
	await $.println($.pointerValue<string>(sp), $.sliceLen($.pointerValue<$.Slice<number>>(bp)))

	// The large array declaration does not enlarge the actual string slice.
	let array = arrayStringBytes("array")
	await $.println("array:", $.sliceLen(array), $.cap(array), $.typedSliceIndex(array!, 0), $.typedSliceIndex(array!, 4))
	await arrayStringBounds("array")

	// A data pointer read through the header views the string's bytes.
	let data = "header data"
	let block = dataBlock($.sliceStringOrBytes(data, 7, undefined))
	await $.println("data:", $.arrayIndex($.pointerValue<Uint8Array>(block), 0), $.arrayIndex($.pointerValue<Uint8Array>(block), 3))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 24, align: 8, kind: "reference", reference: "slice" })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 4, align: 1, kind: "array", length: 4, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
