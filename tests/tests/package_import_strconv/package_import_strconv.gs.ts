// Generated file based on package_import_strconv.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as strconv from "@goscript/strconv/index.js"

export async function main(): globalThis.Promise<void> {
	// Test Atoi
	let [i, err] = strconv.Atoi("42")
	if (err == null) {
		await $.println("Atoi result:", i)
	}

	// Test Itoa
	let s = strconv.Itoa(123)
	await $.println("Itoa result:", s)

	// Test ParseInt
	let __goscriptTuple0: any = strconv.ParseInt("456", 10, 64)
	let i64: bigint = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	if (err == null) {
		await $.println("ParseInt result:", i64)
	}

	// Test FormatInt
	let formatted = strconv.FormatInt(789n, 10)
	await $.println("FormatInt result:", formatted)

	// Test ParseFloat
	let __goscriptTuple1: any = strconv.ParseFloat("3.14", 64)
	let f: number = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	if (err == null) {
		await $.println("ParseFloat result:", strconv.FormatFloat(f, 102, 2, 64))
	}

	// Test FormatFloat
	let floatStr = strconv.FormatFloat(2.718, 102, 3, 64)
	await $.println("FormatFloat result:", floatStr)

	// Test ParseBool
	let __goscriptTuple2: any = strconv.ParseBool("true")
	let b: boolean = __goscriptTuple2[0]
	err = __goscriptTuple2[1]
	if (err == null) {
		await $.println("ParseBool result:", b)
	}

	// Test FormatBool
	let boolStr = strconv.FormatBool(false)
	await $.println("FormatBool result:", boolStr)

	// Test Quote
	let quoted = strconv.Quote("hello world")
	await $.println("Quote result:", quoted)

	// Test Unquote
	let __goscriptTuple3: any = strconv.Unquote("\"hello world\"")
	let unquoted: string = __goscriptTuple3[0]
	err = __goscriptTuple3[1]
	if (err == null) {
		await $.println("Unquote result:", unquoted)
	}

	// Test error cases
	let __goscriptTuple4: any = strconv.Atoi("invalid")
	err = __goscriptTuple4[1]
	if (err != null) {
		await $.println("Atoi error handled")
	}

	let __goscriptTuple5: any = strconv.ParseFloat("invalid", 64)
	err = __goscriptTuple5[1]
	if (err != null) {
		await $.println("ParseFloat error handled")
	}

	// Integers at the limits of an exact number and of each size.
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["0", "-0", "+7", "", "-", "+", "1_0", "12a", "999999999999999", "-9007199254740991", "99999999999999999999"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let [n, __goscriptShadow0] = strconv.Atoi(s)
		if (__goscriptShadow0 != null) {
			await $.println("Atoi error:", (__goscriptAwait = (__goscriptShadow0 !== null && (__goscriptShadow0 as any).__isVarRef !== true && ((__goscriptShadow0 as any).__goValue === undefined || (__goscriptShadow0 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow0 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(__goscriptShadow0)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			continue
		}
		await $.println("Atoi:", s, n)
	}
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["9007199254740991", "9007199254740992", "18446744073709551615", "18446744073709551616", "99999999999999999999x"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		let [n, __goscriptShadow1] = strconv.ParseUint(s, 10, 64)
		await $.println("ParseUint:", s, strconv.FormatUint(n, 10), strconv.FormatUint(n, 36), __goscriptShadow1 == null)
	}
	let __goscriptTuple6: any = strconv.ParseUint("fF", 16, 8)
	let small: bigint = __goscriptTuple6[0]
	err = __goscriptTuple6[1]
	await $.println("ParseUint hex:", small, err == null)
	let __goscriptTuple7: any = strconv.ParseUint("100", 16, 8)
	small = __goscriptTuple7[0]
	err = __goscriptTuple7[1]
	await $.println("ParseUint range:", small, (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Appending fills the spare capacity of its destination.
	let spare = $.makeSlice<number>(1, 8, "byte")
	$.sliceElems(spare!)[$.sliceSlot(spare!, 0)] = 110
	let extended = strconv.AppendInt(spare, -42n, 10)
	await $.println("AppendInt:", $.bytesToString(extended), $.cap(extended), $.bytesToString($.goSlice(spare, undefined, 4)))

	await $.println("test finished")
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
