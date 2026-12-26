// Generated file based on time_format_ext.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as time from "@goscript/time/index.js"

export async function main(): globalThis.Promise<void> {
	// Fixed time with a specific offset and nanoseconds
	let locPDT = time.FixedZone("PDT", -25200)
	let t1 = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 25, 17, 42, 56, 123456789, locPDT)))

	await $.println("--- Specific Time (2025-05-25 17:42:56.123456789 -0700 PDT) ---")
	// Timezone patterns
	await $.println("Layout Z07:00  -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("2006-01-02 15:04:05 Z07:00"))
	await $.println("Layout -07:00  -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("2006-01-02 15:04:05 -07:00"))
	await $.println("Layout -0700   -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("2006-01-02 15:04:05 -0700"))
	await $.println("Layout -07     -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("2006-01-02 15:04:05 -07"))
	await $.println("Layout Z       -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("2006-01-02 15:04:05 Z"))
	await $.println("Layout MST     -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("2006-01-02 15:04:05 MST"))

	// Nanosecond patterns (fixed)
	await $.println("Layout .000000000 -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("15:04:05.000000000"))
	await $.println("Layout .000000   -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("15:04:05.000000"))
	await $.println("Layout .000      -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("15:04:05.000"))

	// Nanosecond patterns (trimming)
	await $.println("Layout .999999999 -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("15:04:05.999999999"))
	await $.println("Layout .999999   -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("15:04:05.999999"))
	await $.println("Layout .999      -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("15:04:05.999"))

	// Combined layout
	await $.println("Layout Combined  -> " + $.markAsStructValue($.cloneStructValue(t1)).Format("Mon Jan _2 15:04:05.999999999 Z07:00 2006"))

	// Fixed time with zero nanoseconds for trimming tests
	let locPST = time.FixedZone("PST", -28800)
	let t2 = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 25, 17, 42, 56, 0, locPST)))
	await $.println("--- Specific Time (2025-05-25 17:42:56.000 -0800 PST) ---")
	await $.println("Layout .999 (zero ns) -> " + $.markAsStructValue($.cloneStructValue(t2)).Format("15:04:05.999"))
	await $.println("Layout .000 (zero ns) -> " + $.markAsStructValue($.cloneStructValue(t2)).Format("15:04:05.000"))

	// Fixed UTC time for Z and Z07:00 patterns
	let t3 = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 25, 17, 42, 56, 123456789, time.UTC)))
	await $.println("--- UTC Time (2025-05-25 17:42:56.123456789 Z) ---")
	await $.println("Layout Z07:00 (UTC) -> " + $.markAsStructValue($.cloneStructValue(t3)).Format("2006-01-02 15:04:05 Z07:00"))
	await $.println("Layout Z (UTC)      -> " + $.markAsStructValue($.cloneStructValue(t3)).Format("2006-01-02 15:04:05 Z"))
	await $.println("Layout -07:00 (UTC) -> " + $.markAsStructValue($.cloneStructValue(t3)).Format("2006-01-02 15:04:05 -07:00"))
	await $.println("Layout MST (UTC)    -> " + $.markAsStructValue($.cloneStructValue(t3)).Format("2006-01-02 15:04:05 MST"))
	await elements($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(t1)).In(time.FixedZone("XDT", 12600)))))
	await zones()
}

export async function elements(t: time.Time): globalThis.Promise<void> {
	await $.println($.markAsStructValue($.cloneStructValue(t)).String(), $.markAsStructValue($.cloneStructValue(t)).GoString())
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>([time.UnixDate, time.RubyDate, time.RFC822, time.RFC850, time.RFC1123, time.RFC3339Nano, time.Kitchen, time.StampMicro, "2006-1-2 3:4:5 pm .000 ,999 Z0700 Z07:00 -07 Z07:00:00 -070000 __2 002 Jan January Mon Monday 06 01 _2", "Janet Monk _2006 .0001 05x"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let layout = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let s = $.markAsStructValue($.cloneStructValue(t)).Format(layout)
		let [parsed, err] = time.Parse(layout, s)
		await $.println(s, "|", $.markAsStructValue($.cloneStructValue(parsed)).String(), err == null)
	}
	await $.println($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(t)).In(time.FixedZone("", 0)))).String(), $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(t)).In(time.FixedZone("", -90)))).Format("MST -07:00:00"))
}

export async function zones(): globalThis.Promise<void> {
	let __goscriptTuple0: any = time.LoadLocation("America/New_York")
	let ny: time.Location | $.VarRef<time.Location> | null = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	await $.println((ny !== null && (ny as any).__isVarRef !== true && (ny as any).__goValue === undefined ? ((ny as any) as time.Location).String() : time.Location.prototype.String.call($.pointerValue<time.Location>(ny))), err == null)
	for (let __goscriptRangeTarget1 = $.arrayToSlice<time.Time>([$.markAsStructValue($.cloneStructValue(time.Date(2024, 3, 10, 1, 59, 59, 0, ny))), $.markAsStructValue($.cloneStructValue(time.Date(2024, 3, 10, 2, 30, 0, 0, ny))), $.markAsStructValue($.cloneStructValue(time.Date(2024, 11, 3, 1, 30, 0, 0, ny))), $.markAsStructValue($.cloneStructValue(time.Date(2024, 11, 3, 2, 0, 0, 0, ny)))]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let t = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as time.Time)))
		let [name, offset] = $.markAsStructValue($.cloneStructValue(t)).Zone()
		await $.println($.markAsStructValue($.cloneStructValue(t)).String(), name, offset, $.markAsStructValue($.cloneStructValue(t)).IsDST(), $.markAsStructValue($.cloneStructValue(t)).Unix(), $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(t)).AddDate(0, 6, 0))).String())
	}
	let __goscriptTuple1: any = time.ParseInLocation("2006-01-02 15:04 MST", "2024-07-01 12:00 EST", ny)
	let t: time.Time = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	await $.println($.markAsStructValue($.cloneStructValue(t)).String(), err == null)
	for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["2024-03-20 12:00 EST", "2024-03-20 12:00 EDT", "2024-12-20 12:00 EDT"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let value = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		let __goscriptTuple2: any = time.ParseInLocation("2006-01-02 15:04 MST", value, ny)
		t = $.assignStruct(t, __goscriptTuple2[0])
		err = __goscriptTuple2[1]
		await $.println($.markAsStructValue($.cloneStructValue(t)).String(), err == null)
	}

	// Nanoseconds out of range carry into the wall clock across a transition.
	await $.println($.markAsStructValue($.cloneStructValue(time.Date(2024, 3, 10, 1, 59, 59, 1000000000, ny))).String())
	await $.println($.markAsStructValue($.cloneStructValue(time.Date(2024, 11, 3, 2, 0, 0, -1, ny))).String())
	let __goscriptTuple3: any = time.LoadLocation("No/Where")
	err = __goscriptTuple3[1]
	await $.println((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let __goscriptTuple4: any = time.LoadLocation("../etc")
	err = __goscriptTuple4[1]
	await $.println((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Times parsed with the same offset are equal, also as map keys.
	let [a, ] = time.Parse(time.RFC3339, "2024-07-01T12:00:00+05:00")
	let [b, ] = time.Parse(time.RFC3339, "2024-07-01T12:00:00+05:00")
	await $.println($.structEqual(a, b), $.mapGet<time.Time, boolean, boolean>($.makeMap<time.Time, boolean>([[$.markAsStructValue($.cloneStructValue(a)), true]]), b, false)[0])
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
