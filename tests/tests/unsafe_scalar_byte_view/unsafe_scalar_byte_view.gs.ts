// Generated file based on unsafe_scalar_byte_view.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type celsius = number

export class sample {
	public declare id: number

	public declare temp: celsius

	constructor(__goscriptValue?: boolean, id$?: number, temp$?: celsius) {
		this.id = id$ ?? 0
		this.temp = temp$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): sample {
		return new sample(true, this.id, this.temp)
	}

	public __goscriptAssign(source: sample): this {
		this.id = source.id
		this.temp = source.temp
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.sample",
		() => new sample(),
		[],
		sample,
		() => [{ name: "id", key: "id", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "temp", key: "temp", type: /* @__PURE__ */ $.basicType("float32", "main.celsius") }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function singlePtr(f: $.VarRef<number> | null): $.VarRef<number> | null {
	calls++
	return f
}

export async function printBytes(name: string, b: $.Slice<number>): globalThis.Promise<void> {
	await $.print(name)
	for (let __goscriptRangeTarget0 = b, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let x = $.uint((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number), 8)
		await $.print(" ", x)
	}
	await $.println()
}

export async function main(): globalThis.Promise<void> {
	// The bytes of a value are little endian.
	let f = $.varRef(1.5)
	let array = $.cloneArrayValue($.unsafeByteView<$.VarRef<Uint8Array> | null>((f as any), __goscriptStatic0(), __goscriptStatic1())!.value)
	await printBytes("float32", $.goSlice(array, undefined, undefined))
	let returned = $.cloneArrayValue($.unsafeByteView<$.VarRef<Uint8Array> | null>((singlePtr(f) as any), __goscriptStatic0(), __goscriptStatic1())!.value)
	await printBytes("call", $.goSlice(returned, undefined, undefined))
	await $.println("calls", calls)
	let d = $.varRef(-2.5)
	await printBytes("float64", $.goSlice($.pointerValue<Uint8Array>($.unsafeByteView<$.VarRef<Uint8Array> | null>((d as any), __goscriptStatic2(), __goscriptStatic3())), undefined, undefined))
	let n = $.varRef(-2)
	await printBytes("int", $.goSlice($.pointerValue<Uint8Array>($.unsafeByteView<$.VarRef<Uint8Array> | null>((n as any), __goscriptStatic2(), __goscriptStatic4())), undefined, undefined))
	let u = $.varRef(72623859790382856n)
	await printBytes("uint64", $.goSlice($.pointerValue<Uint8Array>($.unsafeByteView<$.VarRef<Uint8Array> | null>((u as any), __goscriptStatic2(), __goscriptStatic5())), undefined, undefined))
	await printBytes("prefix", $.goSlice($.pointerValue<Uint8Array>($.unsafeByteView<$.VarRef<Uint8Array> | null>((u as any), __goscriptStatic6(), __goscriptStatic5())), undefined, undefined))
	let ok = $.varRef(true)
	await $.println("bool", $.uint($.unsafeByteView<$.VarRef<number> | null>((ok as any), __goscriptStatic7(), __goscriptStatic8())!.value, 8))

	// Writes go to the value, and writes of the value to its bytes.
	let view = $.unsafeByteView<$.VarRef<Uint8Array> | null>((f as any), __goscriptStatic0(), __goscriptStatic1())
	$.pointerValue<Uint8Array>(view)[3] = 0x40
	await $.println("write", f.value == 6)
	$.copy($.goSlice($.pointerValue<Uint8Array>(view), undefined, undefined), new Uint8Array([0, 0, 0, 191]) as $.Slice<number>)
	await $.println("copy", f.value == -0.5)
	$.assignFieldValue($.pointerValue<Uint8Array>(view), $.arrayValue(new Uint8Array([0, 0, 128, 63])), __goscriptStatic9())
	await $.println("assign", f.value == 1)
	f.value = 2
	await printBytes("live", $.goSlice($.pointerValue<Uint8Array>(view), undefined, undefined))
	$.pointerValue<Uint8Array>(view)[3] = (($.pointerValue<Uint8Array>(view)[3] + 1) & 0xff)
	await $.println("increment", f.value == 8)

	// Other elements than bytes share the value too.
	let word = $.varRef(16909060)
	let halves = $.unsafeByteView<$.VarRef<number[]> | null>((word as any), __goscriptStatic10(), __goscriptStatic11())
	await $.println("halves", $.arrayIndex($.pointerValue<number[]>(halves), 0), $.arrayIndex($.pointerValue<number[]>(halves), 1))
	$.pointerValue<number[]>(halves)[1] = 0xffff
	await $.println("word", word.value)
	let bytes = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>((word as any), __goscriptStatic7(), __goscriptStatic11()), 4, "byte") as $.Slice<number>)
	$.sliceElems(bytes!)[$.sliceSlot(bytes!, 0)] = 9
	await $.println("slice", $.sliceLen(bytes), $.cap(bytes), word.value)

	// So do fields, arrays and structs.
	let s = $.varRef(new sample(true, 7, 2.5))
	$.pointerValue<Uint8Array>($.unsafeByteView<$.VarRef<Uint8Array> | null>(($.fieldRef(s.value, "temp") as any), __goscriptStatic0(), __goscriptStatic1()))[3] = 0xc0
	await $.println("field", s.value.temp == -2.5)
	let pair = $.varRef($.arrayValue([1, 2], __goscriptStatic12()))
	await printBytes("array", $.goSlice($.pointerValue<Uint8Array>($.unsafeByteView<$.VarRef<Uint8Array> | null>((pair as any), __goscriptStatic2(), __goscriptStatic13())), undefined, undefined))
	$.pointerValue<number[]>($.unsafeByteView<$.VarRef<number[]> | null>((s as any), __goscriptStatic10()))[0] = 8
	await $.println("struct", s.value.id)
	let raw = $.varRef($.arrayValue(new Uint8Array([0, 0, 128, 63])))
	await $.println("from bytes", $.unsafeByteView<$.VarRef<number> | null>((raw as any), __goscriptStatic1(), __goscriptStatic0())!.value == 1)
	let rows = $.varRef($.arrayValue([$.arrayValue([1, 2, 3]), $.arrayValue([4, 5, 6])], __goscriptStatic14()))
	$.pointerValue<number[]>($.unsafeByteView<$.VarRef<number[]> | null>((rows as any), __goscriptStatic15(), __goscriptStatic16()))[4] = 50
	await $.println("rows", (rows.value[1])[0], (rows.value[1])[1], (rows.value[1])[2])
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 4, align: 1, kind: "array", length: 4, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 8, align: 1, kind: "array", length: 8, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "float64" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "uint64" })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 2, align: 1, kind: "array", length: 2, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "bool" })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2))
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "float32" } })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({ size: 12, align: 2, kind: "array", length: 6, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({ size: 12, align: 2, kind: "array", length: 2, element: { size: 6, align: 2, kind: "array", length: 3, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
