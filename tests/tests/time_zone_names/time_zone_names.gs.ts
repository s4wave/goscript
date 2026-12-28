// Generated file based on time_zone_names.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as time from "@goscript/time/index.js"

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["America/New_York", "America/Sao_Paulo", "America/St_Johns", "Africa/Cairo", "Africa/Johannesburg", "Africa/Lagos", "Africa/Nairobi", "Asia/Dubai", "Asia/Hong_Kong", "Asia/Jakarta", "Asia/Jerusalem", "Asia/Karachi", "Asia/Kolkata", "Asia/Manila", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Tokyo", "Australia/Adelaide", "Australia/Lord_Howe", "Australia/Perth", "Australia/Sydney", "Europe/Dublin", "Europe/London", "Europe/Moscow", "Pacific/Auckland", "Pacific/Honolulu", "UTC"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let name = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let __goscriptTuple0: any = time.LoadLocation(name)
		let location: time.Location | $.VarRef<time.Location> | null = __goscriptTuple0[0]
		let err: $.GoError = __goscriptTuple0[1]
		if (err != null) {
			fmt.Println((err as any))
			continue
		}
		for (let __goscriptRangeTarget0 = $.arrayToSlice<bigint>([1705276800n, 1720915200n]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let sec = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as bigint)
			let t = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Unix(sec, 0n))).In(location)))
			fmt.Println(name, $.structInterfaceValue($.markAsStructValue($.cloneStructValue(t)), "time.Time", __goscriptStatic0()), $.markAsStructValue($.cloneStructValue(t)).Format(time.RFC1123))
		}
		if ($.stringEqual(name, "Asia/Jakarta")) {
			continue
		}
		let __goscriptTuple1: any = time.ParseInLocation("2006-01-02 15:04 MST", "2024-01-15 10:00 " + $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Unix(1705276800n, 0n))).In(location))).Format("MST"), location)
		let p: time.Time = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		fmt.Println($.structInterfaceValue(p, "time.Time", __goscriptStatic0()), (err as any))
	}
	for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["America/New_York", "Europe/London", "Australia/Sydney", "Asia/Tokyo"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let name = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		let __goscriptTuple2: any = time.LoadLocation(name)
		let location: time.Location | $.VarRef<time.Location> | null = __goscriptTuple2[0]
		let [start, end] = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Unix(1705276800n, 5n))).In(location))).ZoneBounds()
		fmt.Println(name, $.structInterfaceValue($.markAsStructValue($.cloneStructValue(start)), "time.Time", __goscriptStatic0()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(end)), "time.Time", __goscriptStatic0()), $.markAsStructValue($.cloneStructValue(start)).IsZero(), $.markAsStructValue($.cloneStructValue(end)).IsZero())
	}
	let [start, end] = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Unix(0n, 0n))).In(time.FixedZone("x", 60)))).ZoneBounds()
	fmt.Println($.structInterfaceValue(start, "time.Time", __goscriptStatic0()), $.structInterfaceValue(end, "time.Time", __goscriptStatic0()))
	fmt.Println(__goscriptStatic4(), __goscriptStatic7(), __goscriptStatic8(), __goscriptStatic9())
	let day: time.Weekday = 5
	day++
	fmt.Println($.namedValueInterfaceValue<any>(day, "time.Weekday", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic3()), day == 6, $.basicInterfaceValue(day % 7, "int"))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({String: (receiver: any) => (time.Month_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("int", "time.Month"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.namedValueInterfaceValue<any>(-1, "time.Month", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({String: (receiver: any) => (time.Weekday_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.basicType("int", "time.Weekday"))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.namedValueInterfaceValue<any>(9, "time.Weekday", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic3()))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.namedValueInterfaceValue<any>(13, "time.Month", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ($.namedValueInterfaceValue<any>(3, "time.Weekday", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic3()))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
