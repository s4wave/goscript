// Generated file based on unsafe_pointer_call.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type leveler = {
	levelPtr(): $.VarRef<number> | null
}

$.registerInterfaceType(
	"main.leveler",
	null,
	() => [{ name: "levelPtr", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32")) }] }]
);

export class record {
	public declare count: number

	public declare level: number

	constructor(__goscriptValue?: boolean, count$?: number, level$?: number) {
		this.count = count$ ?? 0
		this.level = level$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): record {
		return new record(true, this.count, this.level)
	}

	public __goscriptAssign(source: record): this {
		this.count = source.count
		this.level = source.level
		return this
	}

	public levelPtr(): $.VarRef<number> | null {
		const r: record | $.VarRef<record> | null = this;
		calls++
		return $.fieldRef($.pointedPart<record>(r), "level")
	}

	static __typeInfo = $.registerStructType(
		"main.record",
		() => new record(),
		() => [{ name: "levelPtr", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32")) }], pointerReceiver: true }],
		record,
		() => [{ name: "count", key: "count", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "level", key: "level", type: /* @__PURE__ */ $.basicType("float32") }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export let single = $.varRef(1.5)

export function __goscript_set_single(__goscriptValue: number): void {
	single.value = __goscriptValue
}

export let double = $.varRef(-2.5)

export function __goscript_set_double(__goscriptValue: number): void {
	double.value = __goscriptValue
}

export let word: $.VarRef<number> = $.varRef(0x40490fdb)

export function __goscript_set_word(__goscriptValue: number): void {
	word.value = __goscriptValue
}

export let wide = $.varRef(-2n)

export function __goscript_set_wide(__goscriptValue: bigint): void {
	wide.value = __goscriptValue
}

export let letter: $.VarRef<number> = $.varRef(0xff)

export function __goscript_set_letter(__goscriptValue: number): void {
	letter.value = __goscriptValue
}

export let words: number[] = $.arrayValue([1, 2, 3, 4])

export function __goscript_set_words(__goscriptValue: number[]): void {
	words = $.assignFieldValue(words, __goscriptValue, __goscriptStatic0())
}

export let bytes: Uint8Array = $.arrayValue(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]))

export function __goscript_set_bytes(__goscriptValue: Uint8Array): void {
	bytes = $.assignFieldValue(bytes, __goscriptValue, __goscriptStatic1())
}

export let singles: number[] = $.arrayValue([1, 2, 3], __goscriptStatic2())

export function __goscript_set_singles(__goscriptValue: number[]): void {
	singles = $.assignFieldValue(singles, __goscriptValue, __goscriptStatic2())
}

export let doubles: $.Slice<number> = ($.typedSliceOf(Float64Array, [0.5, 1.5, 2.5]) as $.Slice<number>)

export function __goscript_set_doubles(__goscriptValue: $.Slice<number>): void {
	doubles = __goscriptValue
}

export let halves: $.Slice<number> = ($.typedSliceOf(Uint16Array, [10, 20, 30, 40]) as $.Slice<number>)

export function __goscript_set_halves(__goscriptValue: $.Slice<number>): void {
	halves = __goscriptValue
}

export let letters: $.Slice<number> = $.stringToRunes("go")

export function __goscript_set_letters(__goscriptValue: $.Slice<number>): void {
	letters = __goscriptValue
}

export let readings: $.VarRef<record> = $.varRef(new record(true, 7, 0.25))

export function __goscript_set_readings(__goscriptValue: record): void {
	$.assignStruct(readings.value, __goscriptValue)
}

export function ptr(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	calls++
	return p
}

export function singlePtr(): $.VarRef<number> | null {
	calls++
	return single
}

export function wordPtr(): $.VarRef<number> | null {
	calls++
	return $.indexRef(words, 0)
}

export async function received(ch: $.Channel<$.VarRef<number> | null> | null): globalThis.Promise<$.VarRef<number> | null> {
	calls++
	return await $.chanRecv(ch)
}

export async function reads(): globalThis.Promise<void> {
	calls = 0
	await $.println("float32 as uint32", $.uint($.unsafePointerRef<number>((singlePtr() as any), "uint32", "float32").value, 32))
	await $.println("float32 as int32", $.int($.unsafePointerRef<number>((singlePtr() as any), "int32", "float32").value, 32))
	await $.println("float64 as uint64", $.unsafePointerRef<bigint>((ptr(__goscriptStatic3(), double) as any), "uint64", "float64").value)
	await $.println("uint32 as float32", $.printNumber($.unsafePointerRef<number>((ptr(__goscriptStatic4(), word) as any), "float32", "uint32").value, "float32"))
	await $.println("int64 as uint64", $.unsafePointerRef<bigint>((ptr(__goscriptStatic5(), wide) as any), "uint64", "int64").value)
	await $.println("int64 as float64", $.printNumber($.unsafePointerRef<number>((ptr(__goscriptStatic5(), wide) as any), "float64", "int64").value, "float64"))
	await $.println("byte as int8", $.int($.unsafePointerRef<number>((ptr(__goscriptStatic6(), letter) as any), "int8", "uint8").value, 8))
	await $.println("uint32 as uint16", $.uint($.unsafePointerRef<number>((ptr(__goscriptStatic4(), word) as any), "uint16", "uint32").value, 16))
	await $.println("uint32 as byte", $.uint($.unsafePointerRef<number>((ptr(__goscriptStatic4(), word) as any), "uint8", "uint32").value, 8))
	await $.println("uint32 as uint32", $.uint($.unsafePointerRef<number>((ptr(__goscriptStatic4(), word) as any), "uint32").value, 32))
	await $.println("bytes as uint32", $.uint($.unsafePointerRef<number>((ptr(__goscriptStatic6(), $.indexRef(bytes, 4)) as any), "uint32", "uint8").value, 32))
	await $.println("rune as uint32", $.uint($.unsafePointerRef<number>((ptr(__goscriptStatic7(), $.indexRef(letters!, 1)) as any), "uint32", "int32").value, 32))
	let l: leveler | null = $.interfaceValue<leveler | null>(readings, "*main.record", /* @__PURE__ */ $.pointerType("main.record"))
	await $.println("method", $.uint($.unsafePointerRef<number>((record.prototype.levelPtr.call(readings) as any), "uint32", "float32").value, 32), $.uint($.unsafePointerRef<number>((((__goscriptAwait = (l !== null && (l as any).__isVarRef !== true && ((l as any).__goValue === undefined || (l as any).__goType?.charCodeAt(0) !== 42) ? (l as Exclude<leveler, null>) : $.pointerValue<Exclude<leveler, null>>(l)).levelPtr(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.VarRef<number> | null) as any), "uint32", "float32").value, 32))
	let ch = $.makeChannel<$.VarRef<number> | null>(1, null! as $.VarRef<number> | null, "both")
	await $.chanSend(ch, single)
	await $.println("channel", $.uint($.unsafePointerRef<number>((await received(ch) as any), "uint32", "float32").value, 32))
	await $.println("calls", calls)
}

export async function writes(): globalThis.Promise<void> {
	calls = 0
	$.unsafePointerRef<number>((singlePtr() as any), "uint32", "float32").value = 0x40000000
	await $.println("write", $.printNumber(single.value, "float32"))
	const __goscriptOperand0 = singlePtr()
	$.unsafePointerRef<number>((__goscriptOperand0 as any), "uint32", "float32").value = ($.unsafePointerRef<number>((__goscriptOperand0 as any), "uint32", "float32").value ^ 2147483648) >>> 0
	await $.println("sign", $.printNumber(single.value, "float32"))
	const __goscriptOperand1 = singlePtr()
	$.unsafePointerRef<number>((__goscriptOperand1 as any), "uint32", "float32").value = (($.unsafePointerRef<number>((__goscriptOperand1 as any), "uint32", "float32").value + 1) >>> 0)
	await $.println("next", $.printNumber(single.value, "float32"))
	const __goscriptOperand2 = ptr(__goscriptStatic3(), double)
	$.unsafePointerRef<bigint>((__goscriptOperand2 as any), "uint64", "float64").value = $.uint64AndNot($.unsafePointerRef<bigint>((__goscriptOperand2 as any), "uint64", "float64").value, 9223372036854775808n)
	await $.println("float64", $.printNumber(double.value, "float64"))
	$.unsafePointerRef<number>((ptr(__goscriptStatic4(), word) as any), "float32", "uint32").value = 1
	await $.println("uint32", word.value)
	$.unsafePointerRef<number>((ptr(__goscriptStatic4(), word) as any), "uint16", "uint32").value = 0xffff
	await $.println("low half", word.value)
	$.unsafePointerRef<number>((record.prototype.levelPtr.call(readings) as any), "uint8", "float32").value = 1
	await $.println("field", $.printNumber(readings.value.level, "float32"))
	let stored = $.unsafeByteView<$.VarRef<number> | null>((singlePtr() as any), __goscriptStatic8(), __goscriptStatic9())
	stored!.value = 0x3f800000
	await $.println("stored", $.pointerValue<number>(stored), $.printNumber(single.value, "float32"))
	await $.println("calls", calls)
}

export async function arithmetic(): globalThis.Promise<void> {
	calls = 0
	await $.println("next word", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(wordPtr(), "uint32"), 4) as any), "uint32").value, 32))
	await $.println("last word", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(wordPtr(), "uint32"), 12) as any), "uint32").value, 32))
	await $.println("before", $.uint($.unsafePointerRef<number>(($.wideUintSub($.pointerByteAddress(ptr(__goscriptStatic4(), $.indexRef(words, 2)), "uint32"), 4) as any), "uint32").value, 32))
	await $.println("byte", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(ptr(__goscriptStatic6(), $.indexRef(bytes, 0)), "uint8"), 3) as any), "uint8").value, 8))
	await $.println("bytes", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(ptr(__goscriptStatic6(), $.indexRef(bytes, 0)), "uint8"), 1) as any), "uint16").value, 16))
	await $.println("float32", $.printNumber($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(ptr(__goscriptStatic10(), $.indexRef(singles, 0)), "float32"), 8) as any), "float32").value, "float32"))
	await $.println("float32 bits", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(ptr(__goscriptStatic10(), $.indexRef(singles, 0)), "float32"), 4) as any), "uint32").value, 32))
	await $.println("float64", $.printNumber($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(ptr(__goscriptStatic3(), $.indexRef(doubles!, 0)), "float64"), 16) as any), "float64").value, "float64"))
	await $.println("uint16", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(ptr(__goscriptStatic11(), $.indexRef(halves!, 1)), "uint16"), 2) as any), "uint16").value, 16))
	await $.println("own bytes", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(singlePtr(), "float32"), 3) as any), "uint8").value, 8))
	$.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(wordPtr(), "uint32"), 4) as any), "uint32").value = 77
	const __goscriptOperand3 = wordPtr()
	$.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(__goscriptOperand3, "uint32"), 8) as any), "uint32").value = (($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(__goscriptOperand3, "uint32"), 8) as any), "uint32").value + 9) >>> 0)
	const __goscriptOperand4 = ptr(__goscriptStatic10(), $.indexRef(singles, 0))
	$.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(__goscriptOperand4, "float32"), 4) as any), "float32").value = globalThis.Math.fround($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(__goscriptOperand4, "float32"), 4) as any), "float32").value * 2.5)
	await $.println("written", words[0], words[1], words[2], words[3], $.printNumber(singles[1], "float32"))
	await $.println("distance", $.uint($.wideUintSub($.indexByteAddress(words, 3, 4), $.pointerByteAddress(wordPtr(), "uint32")), 64))
	await $.println("aligned", $.uint(($.wideUintMod($.pointerByteAddress(wordPtr(), "uint32"), 4)), 64) == 0, $.pointerByteAddress(singlePtr(), "float32") != 0)
	await $.println("same", $.pointerByteAddress(singlePtr(), "float32") == $.pointerByteAddress(single, "float32"))
	await $.println("nil", $.pointerByteAddress(ptr(__goscriptStatic10(), null), "float32") == 0)
	let address = $.pointerByteAddress(wordPtr(), "uint32")
	let stored = $.unsafeByteView<$.VarRef<number> | null>(($.wideUintAdd(address, 4) as any), __goscriptStatic8())
	stored!.value = ((stored!.value + 1) >>> 0)
	await $.println("stored", $.pointerValue<number>(stored), words[1])
	await $.println("calls", calls)
}

export async function variables(): globalThis.Promise<void> {
	let p = single
	let q = $.indexRef(words, 0)
	await $.println("variable bits", $.uint($.unsafePointerRef<number>((p as any), "uint32", "float32").value, 32))
	$.unsafePointerRef<number>((p as any), "uint32", "float32").value = ($.unsafePointerRef<number>((p as any), "uint32", "float32").value | 1) >>> 0
	await $.println("variable write", $.printNumber(single.value, "float32"))
	await $.println("variable next", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.pointerByteAddress(q, "uint32"), 12) as any), "uint32").value, 32))
}

export async function main(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		await reads()
		await writes()
		await arithmetic()
		await variables()

		// A nil pointer panics after the call.
		calls = 0
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("recovered", $.recover(__goscriptPanic) != null, calls)
		})() })
		await $.println($.uint($.unsafePointerRef<number>((ptr(__goscriptStatic10(), null) as any), "uint32", "float32").value, 32))
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 4))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 8))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 3))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
