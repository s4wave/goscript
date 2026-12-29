// Generated file based on http_file_server.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as http from "@goscript/net/http/index.js"
import * as httptest from "@goscript/net/http/httptest/index.js"
import * as strings from "@goscript/strings/index.js"
import * as fstest from "@goscript/testing/fstest/index.js"
import * as time from "@goscript/time/index.js"
import type * as fs from "@goscript/io/fs/index.js"
import * as url from "@goscript/net/url/index.js"
import "@goscript/net/url/index.js"

export let mod: time.Time = $.markAsStructValue($.cloneStructValue(time.Date(2024, 5, 6, 7, 8, 9, 500, time.UTC)))

export function __goscript_set_mod(__goscriptValue: time.Time): void {
	$.assignStruct(mod, __goscriptValue)
}

export function fsys(): fstest.MapFS {
	let f = $.functionValue((s: string): fstest.MapFile | $.VarRef<fstest.MapFile> | null => {
		return new fstest.MapFile(false, $.stringToBytes(s), 0o644, $.markAsStructValue($.cloneStructValue(mod)))
	}, __goscriptStatic0())
	return $.makeMap<string, fstest.MapFile | $.VarRef<fstest.MapFile> | null>([["a.txt", f("hello world 0123456789")], ["dir/index.html", f("<p>index</p>")], ["list/b<&>.txt", f("b")], ["list/q?x#y.txt", f("q")], ["list/a:b", f("c")], ["list/sub/z", f("z")], ["empty", f("")], ["noext", f("<html>hi")], ["sp ace/f.css", f("p{}")], ["list/\xc3\xbc.txt", f("u")]])
}

export async function show(name: string, h: http.Handler | null, r: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<void> {
	let w = httptest.NewRecorder()
	await (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<http.Handler, null>) : $.pointerValue<Exclude<http.Handler, null>>(h)).ServeHTTP($.pointerValueOrNil($.interfaceValue<http.ResponseWriter | null>(w, "*httptest.ResponseRecorder", __goscriptStatic1()))!, r)
	let res = (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as httptest.ResponseRecorder).Result() : httptest.ResponseRecorder.prototype.Result.call($.pointerValue<httptest.ResponseRecorder>(w)))
	let res$: http.Response = res == null ? $.pointerTarget<http.Response>(res) : (res as any).__isVarRef === true ? (res as any).value : (res as any).__goValue === undefined ? (res as any) : $.pointerTarget<http.Response>(res)
	let __goscriptTuple0: any = await io.ReadAll($.pointerValueOrNil(((res$ as http.Response).Body as io.Reader | null))!)
	let b: $.Slice<number> = __goscriptTuple0[0]
	let body = $.bytesToString(b)
	let ct = http.Header_Get((res$ as http.Response).Header, "Content-Type")
	{
		let i = strings.Index(ct, "boundary=")
		if (i >= 0) {
			let bd = $.sliceStringOrBytes(ct, i + 9, undefined)
			body = strings.ReplaceAll(body, bd, "BOUNDARY")
			http.Header_Set((res$ as http.Response).Header, "Content-Type", strings.ReplaceAll(ct, bd, (fmt.Sprint("B", $.basicInterfaceValue($.stringLen(bd), "int")) as string)))
		}
	}
	http.Header_Del((res$ as http.Response).Header, "Date")
	fmt.Printf("%s: %d %v %q\n", name, $.basicInterfaceValue((res$ as http.Response).StatusCode, "int"), $.namedValueInterfaceValue<any>((res$ as http.Response).Header, "http.Header", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4()), body)
}

export async function testFS(): globalThis.Promise<void> {
	let h = http.FileServerFS($.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys(), "fstest.MapFS", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()))!)
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["/", "/a.txt", "/a.txt/", "/a.txt/x", "/dir", "/dir?x=1", "/dir/", "/dir/index.html", "/list/", "/list", "/list/b%3C&%3E.txt", "/list/%C3%BC.txt", "/missing", "/empty", "/noext", "/sp%20ace/f.css", "/../a.txt", "/dir/../a.txt", "/sp%20ace", "//a.txt"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let p = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		await show(p, h, httptest.NewRequest("GET", p, null!))
		await show("strip " + p, http.StripPrefix("/s", $.pointerValueOrNil(h)!), httptest.NewRequest("HEAD", "/s" + p, null!))
	}
	await show("post", h, httptest.NewRequest("POST", "/a.txt", null!))
}

export async function testCond(): globalThis.Promise<void> {
	let h = $.namedFunction($.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		{
			let e = http.Header_Get($.pointerValue<http.Request>(r).Header, "X-Etag")
			if (!$.stringEqual(e, "")) {
				http.Header_Set(((__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).Header(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as http.Header), "Etag", e)
			}
		}
		await http.ServeFileFS($.pointerValueOrNil(w)!, r, $.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys(), "fstest.MapFS", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()))!, strings.TrimPrefix($.pointerValue<url.URL>($.pointerValue<http.Request>(r).URL).Path, "/"))
	}, __goscriptStatic8()), "http.HandlerFunc", __goscriptStatic9())
	let dates = $.arrayToSlice<string>([$.markAsStructValue($.cloneStructValue(mod)).Format(http.TimeFormat), $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(mod)).Add(-3600000000000n))).Format(http.TimeFormat), $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(mod)).Add(3600000000000n))).Format(http.TimeFormat), "bad", $.markAsStructValue($.cloneStructValue(mod)).Format(time.RFC850), $.markAsStructValue($.cloneStructValue(mod)).Format(time.ANSIC)])
	let tags = $.arrayToSlice<string>(["\"a\"", "W/\"a\"", "\"b\"", "*", "\"b\", \"a\"", "\"b\",W/\"a\"", "bad", "\"unterminated", ",,\"a\"", "\"b\" \"a\""])
	for (let __goscriptRangeTarget6 = $.arrayToSlice<string>(["GET", "PUT"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget6), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let m = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["If-Modified-Since", "If-Unmodified-Since", "If-Range"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
			let k = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
			for (let __goscriptRangeTarget1 = dates, __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
				let d = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as string)
				let r = httptest.NewRequest(m, "/a.txt", null!)
				let r$: http.Request = r == null ? $.pointerTarget<http.Request>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<http.Request>(r)
				http.Header_Set((r$ as http.Request).Header, k, d)
				http.Header_Set((r$ as http.Request).Header, "Range", "bytes=0-4")
				await show(m + " " + k + " " + d, $.namedValueInterfaceValue<http.Handler | null>(h, "http.HandlerFunc", __goscriptStatic10(), __goscriptStatic9(), __goscriptStatic11()), r)
			}
		}
		for (let __goscriptRangeTarget5 = $.arrayToSlice<string>(["If-Match", "If-None-Match", "If-Range"]), __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget5), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow4.length; __rangeIndex++) {
			let k = (__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + __rangeIndex] as string)
			for (let __goscriptRangeTarget4 = tags, __goscriptRangeWindow5 = $.sliceRange(__goscriptRangeTarget4), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow5.length; __rangeIndex++) {
				let d = (__goscriptRangeWindow5.backing[__goscriptRangeWindow5.offset + __rangeIndex] as string)
				for (let __goscriptRangeTarget3 = $.arrayToSlice<string>(["\"a\"", "W/\"a\""]), __goscriptRangeWindow6 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow6.length; __rangeIndex++) {
					let e = (__goscriptRangeWindow6.backing[__goscriptRangeWindow6.offset + __rangeIndex] as string)
					let r = httptest.NewRequest(m, "/a.txt", null!)
					let r$: http.Request = r == null ? $.pointerTarget<http.Request>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<http.Request>(r)
					http.Header_Set((r$ as http.Request).Header, k, d)
					http.Header_Set((r$ as http.Request).Header, "X-Etag", e)
					http.Header_Set((r$ as http.Request).Header, "Range", "bytes=0-4")
					await show(m + " " + k + " " + d + " " + e, $.namedValueInterfaceValue<http.Handler | null>(h, "http.HandlerFunc", __goscriptStatic10(), __goscriptStatic9(), __goscriptStatic11()), r)
				}
			}
		}
	}
	let r = httptest.NewRequest("GET", "/list/", null!)
	http.Header_Set($.pointerValue<http.Request>(r).Header, "If-Modified-Since", $.plainSliceIndex(dates!, 2))
	await show("dir", $.namedValueInterfaceValue<http.Handler | null>(h, "http.HandlerFunc", __goscriptStatic10(), __goscriptStatic9(), __goscriptStatic11()), r)
}

export async function testRange(): globalThis.Promise<void> {
	let h = http.FileServerFS($.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys(), "fstest.MapFS", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()))!)
	for (let __goscriptRangeTarget8 = $.arrayToSlice<string>(["bytes=0-0", "bytes=5-", "bytes=-5", "bytes=-100", "bytes=100-", "bytes=5-2", "bytes=0-4,6-10", "bytes=0-4, 6-10 ,", "bytes=100-,0-1", "bytes=0-,0-,0-", "bytes=", "bytes=-", "bytes=a-b", "items=0-1", "bytes=--1", "bytes=0-4,x", "bytes= 1 - 3 ", "bytes=-0", "bytes=0-1000000", "bytes=1-1,2-2,3-3"]), __goscriptRangeWindow7 = $.sliceRange(__goscriptRangeTarget8), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow7.length; __rangeIndex++) {
		let rg = (__goscriptRangeWindow7.backing[__goscriptRangeWindow7.offset + __rangeIndex] as string)
		for (let __goscriptRangeTarget7 = $.arrayToSlice<string>(["/a.txt", "/empty"]), __goscriptRangeWindow8 = $.sliceRange(__goscriptRangeTarget7), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow8.length; __rangeIndex++) {
			let p = (__goscriptRangeWindow8.backing[__goscriptRangeWindow8.offset + __rangeIndex] as string)
			let r = httptest.NewRequest("GET", p, null!)
			http.Header_Set($.pointerValue<http.Request>(r).Header, "Range", rg)
			await show(rg + " " + p, h, r)
		}
	}
	let r = httptest.NewRequest("HEAD", "/a.txt", null!)
	http.Header_Set($.pointerValue<http.Request>(r).Header, "Range", "bytes=1-3,5-6")
	await show("head", h, r)
}

export async function testServeContent(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget10 = $.arrayToSlice<time.Time>([$.markAsStructValue(new time.Time()), $.markAsStructValue($.cloneStructValue(time.Unix(0n, 0n))), $.markAsStructValue($.cloneStructValue(mod))]), __goscriptRangeWindow9 = $.sliceRange(__goscriptRangeTarget10), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow9.length; __rangeIndex++) {
		let tm = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow9.backing[__goscriptRangeWindow9.offset + __rangeIndex] as time.Time)))
		for (let __goscriptRangeTarget9 = $.arrayToSlice<string>(["", "gzip"]), __goscriptRangeWindow10 = $.sliceRange(__goscriptRangeTarget9), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow10.length; __rangeIndex++) {
			let ce = (__goscriptRangeWindow10.backing[__goscriptRangeWindow10.offset + __rangeIndex] as string)
			await show("content " + ce, $.namedValueInterfaceValue<http.Handler | null>($.namedFunction($.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
				if (!$.stringEqual(ce, "")) {
					http.Header_Set(((__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).Header(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as http.Header), "Content-Encoding", ce)
				}
				await http.ServeContent($.pointerValueOrNil(w)!, r, "x.json", $.markAsStructValue($.cloneStructValue(tm)), $.pointerValueOrNil($.interfaceValue<io.ReadSeeker | null>(strings.NewReader("{}"), "*strings.Reader", __goscriptStatic12()))!)
			}, __goscriptStatic8()), "http.HandlerFunc", __goscriptStatic9()), "http.HandlerFunc", __goscriptStatic10(), __goscriptStatic9(), __goscriptStatic11()), httptest.NewRequest("GET", "/", null!))
		}
	}
	await show("dotdot", $.namedValueInterfaceValue<http.Handler | null>($.namedFunction($.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		await http.ServeFileFS($.pointerValueOrNil(w)!, r, $.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys(), "fstest.MapFS", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()))!, "a.txt")
	}, __goscriptStatic8()), "http.HandlerFunc", __goscriptStatic9()), "http.HandlerFunc", __goscriptStatic10(), __goscriptStatic9(), __goscriptStatic11()), httptest.NewRequest("GET", "/../x", null!))
}

export async function main(): globalThis.Promise<void> {
	await testFS()
	await testCond()
	await testRange()
	await testServeContent()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.pointerType("fstest.MapFile")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("httptest.ResponseRecorder"), "httptest.ResponseRecorder", () => [$.methodSignature("Flush", [], [], true), $.methodSignature("Header", [], ["http.Header"], true), $.methodSignature("Result", [], [/* @__PURE__ */ $.pointerType("http.Response")], true), $.methodSignature("Write", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteHeader", [["code", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("WriteString", [["str", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({Add: (receiver: any, ...args: any[]) => (http.Header_Add as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (http.Header_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Del: (receiver: any, ...args: any[]) => (http.Header_Del as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Get: (receiver: any, ...args: any[]) => (http.Header_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Set: (receiver: any, ...args: any[]) => (http.Header_Set as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Values: (receiver: any, ...args: any[]) => (http.Header_Values as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Write: (receiver: any, ...args: any[]) => (http.Header_Write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), WriteSubset: (receiver: any, ...args: any[]) => (http.Header_WriteSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), get: (receiver: any, ...args: any[]) => (http.Header__get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), has: (receiver: any, ...args: any[]) => (http.Header_has as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), sortedKeyValues: (receiver: any, ...args: any[]) => (http.Header_sortedKeyValues as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), write: (receiver: any, ...args: any[]) => (http.Header_write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), writeSubset: (receiver: any, ...args: any[]) => (http.Header_writeSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ("http.Header")
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ([$.methodSignature("Add", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Clone", [], ["http.Header"]), $.methodSignature("Del", [["key", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Values", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))]), $.methodSignature("Write", [["w", "io.Writer"]], ["error"]), $.methodSignature("WriteSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], ["error"]), $.methodSignature("get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("has", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("sortedKeyValues", [["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], [["kvs", /* @__PURE__ */ $.sliceType("http.keyValues")], ["hs", /* @__PURE__ */ $.pointerType("http.headerSorter")]]), $.methodSignature("write", [["w", "io.Writer"], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"]), $.methodSignature("writeSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"])])
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({Glob: (receiver: any, ...args: any[]) => (fstest.MapFS_Glob as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Lstat: (receiver: any, ...args: any[]) => (fstest.MapFS_Lstat as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Open: (receiver: any, ...args: any[]) => (fstest.MapFS_Open as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), ReadDir: (receiver: any, ...args: any[]) => (fstest.MapFS_ReadDir as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), ReadFile: (receiver: any, ...args: any[]) => (fstest.MapFS_ReadFile as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), ReadLink: (receiver: any, ...args: any[]) => (fstest.MapFS_ReadLink as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Stat: (receiver: any, ...args: any[]) => (fstest.MapFS_Stat as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Sub: (receiver: any, ...args: any[]) => (fstest.MapFS_Sub as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), lstat: (receiver: any, ...args: any[]) => (fstest.MapFS_lstat as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), resolveSymlinks: (receiver: any, ...args: any[]) => (fstest.MapFS_resolveSymlinks as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ("fstest.MapFS")
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([$.methodSignature("Glob", [["pattern", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")), "error"]), $.methodSignature("Lstat", [["name", /* @__PURE__ */ $.basicType("string")]], ["fs.FileInfo", "error"]), $.methodSignature("Open", [["name", /* @__PURE__ */ $.basicType("string")]], ["fs.File", "error"]), $.methodSignature("ReadDir", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"]), $.methodSignature("ReadFile", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("ReadLink", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string"), "error"]), $.methodSignature("Stat", [["name", /* @__PURE__ */ $.basicType("string")]], ["fs.FileInfo", "error"]), $.methodSignature("Sub", [["dir", /* @__PURE__ */ $.basicType("string")]], ["fs.FS", "error"]), $.methodSignature("lstat", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("fstest.mapFileInfo"), "error"]), $.methodSignature("resolveSymlinks", [["name", /* @__PURE__ */ $.basicType("string")]], [["_", /* @__PURE__ */ $.basicType("string")], ["ok", /* @__PURE__ */ $.basicType("bool")]])])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (({ kind: $.TypeKind.Function, params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (({ kind: $.TypeKind.Function, name: "http.HandlerFunc", params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ServeHTTP: (receiver: any, ...args: any[]) => (http.HandlerFunc_ServeHTTP as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ([$.methodSignature("ServeHTTP", [["w", "http.ResponseWriter"], ["r", /* @__PURE__ */ $.pointerType("http.Request")]])])
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
