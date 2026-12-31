// Generated file based on package_import_encoding_json.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as slices from "@goscript/slices/index.js"
import * as strconv from "@goscript/strconv/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/fmt/index.js"

export class Holder {
	public declare Tags: globalThis.Map<string, number> | null

	constructor(__goscriptValue?: boolean, Tags$?: globalThis.Map<string, number> | null) {
		this.Tags = Tags$ ?? (null! as globalThis.Map<string, number> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Holder {
		return new Holder(true, this.Tags)
	}

	public __goscriptAssign(source: Holder): this {
		this.Tags = source.Tags
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Holder",
		() => new Holder(),
		[],
		Holder,
		() => [{ name: "Tags", key: "Tags", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")) }]
	)
}

export class Enc {
	public declare Width: number

	public declare Image: $.Slice<number>

	public declare Frames: $.Slice<$.Slice<number>>

	public declare Named: globalThis.Map<string, $.Slice<number>> | null

	public declare Nested: Enc | $.VarRef<Enc> | null

	constructor(__goscriptValue?: boolean, Width$?: number, Image$?: $.Slice<number>, Frames$?: $.Slice<$.Slice<number>>, Named$?: globalThis.Map<string, $.Slice<number>> | null, Nested$?: Enc | $.VarRef<Enc> | null) {
		this.Width = Width$ ?? 0
		this.Image = Image$ ?? (null! as $.Slice<number>)
		this.Frames = Frames$ ?? (null! as $.Slice<$.Slice<number>>)
		this.Named = Named$ ?? (null! as globalThis.Map<string, $.Slice<number>> | null)
		this.Nested = Nested$ ?? (null! as Enc | $.VarRef<Enc> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Enc {
		return new Enc(true, this.Width, this.Image, this.Frames, this.Named, this.Nested)
	}

	public __goscriptAssign(source: Enc): this {
		this.Width = source.Width
		this.Image = source.Image
		this.Frames = source.Frames
		this.Named = source.Named
		this.Nested = source.Nested
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Enc",
		() => new Enc(),
		[],
		Enc,
		() => [{ name: "Width", key: "Width", type: /* @__PURE__ */ $.basicType("int") }, { name: "Image", key: "Image", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "Frames", key: "Frames", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))) }, { name: "Named", key: "Named", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))) }, { name: "Nested", key: "Nested", type: /* @__PURE__ */ $.pointerType("main.Enc") }]
	)
}

export class Event {
	public declare Name: string

	public declare At: time.Time

	constructor(__goscriptValue?: boolean, Name$?: string, At$?: time.Time) {
		this.Name = Name$ ?? ""
		this.At = At$ ?? $.markAsStructValue(new time.Time())
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Event {
		return new Event(true, this.Name, $.markAsStructValue($.cloneStructValue(this.At)))
	}

	public __goscriptAssign(source: Event): this {
		this.Name = source.Name
		$.assignStruct(this.At, source.At)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Event",
		() => new Event(),
		[],
		Event,
		() => [{ name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string") }, { name: "At", key: "At", type: __goscriptStatic0(), goSize: [24, 8] }]
	)
}

export class Person {
	public declare Name: string

	public declare Age: number

	public declare Active: boolean

	constructor(__goscriptValue?: boolean, Name$?: string, Age$?: number, Active$?: boolean) {
		this.Name = Name$ ?? ""
		this.Age = Age$ ?? 0
		this.Active = Active$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Person {
		return new Person(true, this.Name, this.Age, this.Active)
	}

	public __goscriptAssign(source: Person): this {
		this.Name = source.Name
		this.Age = source.Age
		this.Active = source.Active
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Person",
		() => new Person(),
		[],
		Person,
		() => [{ name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"name\"" }, { name: "Age", key: "Age", type: /* @__PURE__ */ $.basicType("int"), tag: "json:\"age\"" }, { name: "Active", key: "Active", type: /* @__PURE__ */ $.basicType("bool"), tag: "json:\"active\"" }]
	)
}

export async function main(): globalThis.Promise<void> {
	let results: $.Slice<string> = null! as $.Slice<string>

	// Marshal a simple struct
	let p = new Person(true, "Alice", 30, true)
	let __goscriptTuple0: any = (json.Marshal($.structInterfaceValue((p).clone(), "main.Person", "main.Person")) as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		results = $.appendOne(results, "Marshal error: " + (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		results = $.appendOne(results, "Marshal: " + $.bytesToString(b))
	}
	let __goscriptTuple1: any = (json.MarshalIndent($.structInterfaceValue(p, "main.Person", "main.Person"), "", "  ") as [$.Slice<number>, $.GoError])
	let indented: $.Slice<number> = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	if (err != null) {
		results = $.appendOne(results, "MarshalIndent error: " + (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		results = $.appendOne(results, "MarshalIndent: " + strings.ReplaceAll($.bytesToString(indented), "\n", "|"))
	}

	// Unmarshal into a struct
	let q: $.VarRef<Person> = $.varRef(new Person(true))
	{
		let __goscriptShadow0 = (json.Unmarshal(new Uint8Array([123, 34, 110, 97, 109, 101, 34, 58, 34, 66, 111, 98, 34, 44, 34, 97, 103, 101, 34, 58, 50, 53, 44, 34, 97, 99, 116, 105, 118, 101, 34, 58, 102, 97, 108, 115, 101, 125]), $.interfaceValue(q, "*main.Person", /* @__PURE__ */ $.pointerType("main.Person"))) as $.GoError)
		if (__goscriptShadow0 != null) {
			results = $.appendOne(results, "Unmarshal struct error: " + (__goscriptAwait = (__goscriptShadow0 !== null && (__goscriptShadow0 as any).__isVarRef !== true && ((__goscriptShadow0 as any).__goValue === undefined || (__goscriptShadow0 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow0 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(__goscriptShadow0)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		} else {
			results = $.appendOne(results, "Unmarshal struct: Name=" + q.value.Name + ", Age=" + strconv.Itoa(q.value.Age) + ", Active=" + strconv.FormatBool(q.value.Active))
		}
	}

	// Unmarshal into a map[string]any
	let m: $.VarRef<globalThis.Map<string, any> | null> = $.varRef(null! as globalThis.Map<string, any> | null)
	{
		let __goscriptShadow1 = (json.Unmarshal(new Uint8Array([123, 34, 110, 97, 109, 101, 34, 58, 34, 67, 97, 114, 111, 108, 34, 44, 34, 97, 103, 101, 34, 58, 50, 50, 44, 34, 97, 99, 116, 105, 118, 101, 34, 58, 116, 114, 117, 101, 125]), $.interfaceValue(m, "*map[string]interface{}", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] })))) as $.GoError)
		if (__goscriptShadow1 != null) {
			results = $.appendOne(results, "Unmarshal map error: " + (__goscriptAwait = (__goscriptShadow1 !== null && (__goscriptShadow1 as any).__isVarRef !== true && ((__goscriptShadow1 as any).__goValue === undefined || (__goscriptShadow1 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow1 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(__goscriptShadow1)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		} else {
			let name = $.mustTypeAssert<string>($.mapGet<string, any, any>(m.value, "name", null)[0], /* @__PURE__ */ $.basicType("string"))
			let age = $.int($.mustTypeAssert<number>($.mapGet<string, any, any>(m.value, "age", null)[0], /* @__PURE__ */ $.basicType("float64")))
			let active = $.mustTypeAssert<boolean>($.mapGet<string, any, any>(m.value, "active", null)[0], /* @__PURE__ */ $.basicType("bool"))
			results = $.appendOne(results, "Unmarshal map: name=" + name + ", age=" + strconv.Itoa(age) + ", active=" + strconv.FormatBool(active))
		}
	}

	// Sort results for deterministic output
	slices.Sort(results)

	for (let __goscriptRangeTarget0 = results, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let r = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		await $.println("JSON result:", r)
	}

	// A Number in an interface carries all of its methods, including
	// the json/v2 MarshalJSONTo and UnmarshalJSONFrom.
	let num: fmt.Stringer | null = $.namedValueInterfaceValue<fmt.Stringer | null>(globalThis.String("12.5"), "json.Number", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())
	await $.println("Number as Stringer:", (__goscriptAwait = (num !== null && (num as any).__isVarRef !== true && ((num as any).__goValue === undefined || (num as any).__goType?.charCodeAt(0) !== 42) ? (num as Exclude<fmt.Stringer, null>) : $.pointerValue<Exclude<fmt.Stringer, null>>(num)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	// Decoding an object into a non-nil map adds to the existing entries.
	let mp: $.VarRef<globalThis.Map<string, number> | null> = $.varRef($.makeMap<string, number>([["a", 1], ["b", 2]]))
	let to: any = $.interfaceValue(mp, "*map[string]float32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("float32"))))
	err = (json.Unmarshal(new Uint8Array([123, 34, 98, 34, 58, 53, 44, 34, 99, 34, 58, 51, 125]), to) as $.GoError)
	await $.println("merge any:", err == null, $.len(mp.value), $.printNumber($.mapGet<string, number, number>(mp.value, "a", 0)[0], "float32"), $.printNumber($.mapGet<string, number, number>(mp.value, "b", 0)[0], "float32"), $.printNumber($.mapGet<string, number, number>(mp.value, "c", 0)[0], "float32"))
	let m2: $.VarRef<globalThis.Map<string, number> | null> = $.varRef($.makeMap<string, number>([["x", 1]]))
	json.Unmarshal(new Uint8Array([123, 34, 121, 34, 58, 50, 125]), $.interfaceValue(m2, "*map[string]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))))
	await $.println("merge typed:", $.len(m2.value), $.mapGet<string, number, number>(m2.value, "x", 0)[0], $.mapGet<string, number, number>(m2.value, "y", 0)[0])
	let m3: $.VarRef<globalThis.Map<string, number> | null> = $.varRef(null! as globalThis.Map<string, number> | null)
	json.Unmarshal(new Uint8Array([123, 34, 122, 34, 58, 51, 125]), $.interfaceValue(m3, "*map[string]int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))))
	await $.println("nil map:", $.len(m3.value), $.mapGet<string, number, number>(m3.value, "z", 0)[0])
	let h = $.varRef(new Holder(true, $.makeMap<string, number>([["keep", 1]])))
	json.Unmarshal(new Uint8Array([123, 34, 84, 97, 103, 115, 34, 58, 123, 34, 97, 100, 100, 34, 58, 50, 125, 125]), $.interfaceValue(h, "*main.Holder", /* @__PURE__ */ $.pointerType("main.Holder")))
	await $.println("merge field:", $.len(h.value.Tags), $.mapGet<string, number, number>(h.value.Tags, "keep", 0)[0], $.mapGet<string, number, number>(h.value.Tags, "add", 0)[0])

	await byteSliceFields()
	await timeField()

	await $.println("encoding/json test finished")
}

export async function byteSliceFields(): globalThis.Promise<void> {
	let e = new Enc(false, 2, new Uint8Array([1, 2, 250]) as $.Slice<number>, $.arrayToSlice<$.Slice<number>>([new Uint8Array([3]) as $.Slice<number>, new Uint8Array([4, 5]) as $.Slice<number>]), $.makeMap<string, $.Slice<number>>([["a", new Uint8Array([6, 7]) as $.Slice<number>]]), new Enc(false, undefined, new Uint8Array([104, 105])))
	let __goscriptTuple2: any = (json.Marshal($.interfaceValue(e, "*main.Enc", /* @__PURE__ */ $.pointerType("main.Enc"))) as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple2[0]
	let err: $.GoError = __goscriptTuple2[1]
	await $.println($.bytesToString(b), err == null)

	let d = new Enc()
	let d$: Enc = d == null ? $.pointerTarget<Enc>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<Enc>(d)
	err = (json.Unmarshal(b, $.interfaceValue(d, "*main.Enc", /* @__PURE__ */ $.pointerType("main.Enc"))) as $.GoError)
	await $.println("err:", err == null, "width:", (d$ as Enc).Width)
	await $.println("image:", $.sliceLen((d$ as Enc).Image), $.typedSliceIndex((d$ as Enc).Image!, 0), $.typedSliceIndex((d$ as Enc).Image!, 2))
	await $.println("frames:", $.sliceLen((d$ as Enc).Frames), $.sliceLen($.plainSliceIndex((d$ as Enc).Frames!, 1)), $.typedSliceIndex($.plainSliceIndex((d$ as Enc).Frames!, 1)!, 1))
	await $.println("named:", $.sliceLen($.mapGet<string, $.Slice<number>, $.Slice<number>>((d$ as Enc).Named, "a", null)[0]), $.typedSliceIndex($.mapGet<string, $.Slice<number>, $.Slice<number>>((d$ as Enc).Named, "a", null)[0]!, 1))
	await $.println("nested:", $.bytesToString($.pointerValue<Enc>((d$ as Enc).Nested).Image))

	err = (json.Unmarshal(new Uint8Array([123, 34, 73, 109, 97, 103, 101, 34, 58, 110, 117, 108, 108, 125]), $.interfaceValue(d, "*main.Enc", /* @__PURE__ */ $.pointerType("main.Enc"))) as $.GoError)
	await $.println("null image:", err == null, (d$ as Enc).Image == null)
}

export async function timeField(): globalThis.Promise<void> {
	let at = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 15, 1, 10, 42, 123456789, time.UTC)))
	let __goscriptTuple3: any = (json.Marshal($.structInterfaceValue(new Event(true, "win", $.markAsStructValue($.cloneStructValue(at))), "main.Event", "main.Event")) as [$.Slice<number>, $.GoError])
	let b: $.Slice<number> = __goscriptTuple3[0]
	let err: $.GoError = __goscriptTuple3[1]
	await $.println($.bytesToString(b), err == null)
	let ev: $.VarRef<Event> = $.varRef(new Event(true))
	err = (json.Unmarshal(b, $.interfaceValue(ev, "*main.Event", /* @__PURE__ */ $.pointerType("main.Event"))) as $.GoError)
	await $.println("event:", err == null, ev.value.Name, $.markAsStructValue($.cloneStructValue(ev.value.At)).Equal(at))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Float64: (receiver: any) => (json.Number_Float64 as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Int64: (receiver: any) => (json.Number_Int64 as any)(($.isVarRef(receiver) ? receiver.value : receiver)), MarshalJSONTo: (receiver: any, ...args: any[]) => (json.Number_MarshalJSONTo as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), String: (receiver: any) => (json.Number_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("string", "json.Number"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Float64", [], [/* @__PURE__ */ $.basicType("float64"), "error"]), $.methodSignature("Int64", [], [/* @__PURE__ */ $.basicType("int64"), "error"]), $.methodSignature("MarshalJSONTo", [["enc", /* @__PURE__ */ $.pointerType("jsontext.Encoder")]], ["error"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
