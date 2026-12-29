// Generated file based on mime_media_types.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as mime from "@goscript/mime/index.js"

export function testMedia(): void {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["text/html; charset=utf-8", "TEXT/HTML ; Charset=\"UTF-8\"; a=b", "text/plain; x=1; x=2", "text/plain; x=1; x=1", "form-data; name=\"a b\"; filename=\"q\\\"x\"", "attachment; filename*=UTF-8''%e2%82%ac%20rates", "attachment; filename*0=\"a\"; filename*1=\"b\"", "attachment; filename*0*=us-ascii'en'%41; filename*1=B", "attachment; filename=\"C:\\dir\\f.txt\"", "", " ", "text", "text/", "/html", "a/b/c", "text/html;", "text/html; =x", "text/html; a", "text/html; a=", "te xt/html", "text/plain; a=\"unfinished", "text/plain; a=b c"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let __goscriptTuple0: any = mime.ParseMediaType(s)
		let m: string = __goscriptTuple0[0]
		let p: globalThis.Map<string, string> | null = __goscriptTuple0[1]
		let err: $.GoError = __goscriptTuple0[2]
		fmt.Printf("%q %q %v %v\n", s, m, $.interfaceValue(p, "map[string]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string"))), (err as any))
	}
	for (let __goscriptRangeTarget1 = $.arrayToSlice<globalThis.Map<string, string> | null>([null, $.makeMap<string, string>([["b", "1"], ["a", "x y"]]), $.makeMap<string, string>([["q", "a\"b\\c"]]), $.makeMap<string, string>([["n", "\xc3\xa9"]]), $.makeMap<string, string>([["bad key", "1"]]), $.makeMap<string, string>([["e", ""]])]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let p = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as globalThis.Map<string, string> | null)
		fmt.Printf("%q\n", mime.FormatMediaType("Text/Plain", p))
	}
	fmt.Printf("%q %q\n", mime.FormatMediaType("bad type/x", null), mime.FormatMediaType("attachment", $.makeMap<string, string>([["filename", "a.txt"]])))
}

export async function testWords(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["plain", "\xc3\xa9", "a_b=c?\xc3\xa9", "\x00", "long word with \xc3\xa9 repeated many times over, \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9 \xc3\xa9"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		let q = mime.WordEncoder_Encode(mime.QEncoding, "utf-8", s)
		let b = mime.WordEncoder_Encode(mime.BEncoding, "UTF-8", s)
		fmt.Printf("%q %q\n", q, b)
		let d = new mime.WordDecoder()
		let [x, err1] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as mime.WordDecoder).DecodeHeader(q) : mime.WordDecoder.prototype.DecodeHeader.call($.pointerValue<mime.WordDecoder>(d), q))
		let [y, err2] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as mime.WordDecoder).DecodeHeader(b) : mime.WordDecoder.prototype.DecodeHeader.call($.pointerValue<mime.WordDecoder>(d), b))
		fmt.Println($.stringEqual(x, s), $.stringEqual(y, s), (err1 as any), (err2 as any))
	}
	let d = new mime.WordDecoder()
	for (let __goscriptRangeTarget3 = $.arrayToSlice<string>(["=?iso-8859-1?q?=E9?= x =?utf-8?b?w6k=?= =?utf-8?q?a?=", "=?utf-8?x?a?=", "=?utf-8?q?=ZZ?=", "=?koi8-r?q?a?=", "=?=", "=?utf-8?q?a b?="]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as string)
		let [x, err] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as mime.WordDecoder).DecodeHeader(s) : mime.WordDecoder.prototype.DecodeHeader.call($.pointerValue<mime.WordDecoder>(d), s))
		let [w, werr] = await (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as mime.WordDecoder).Decode(s) : mime.WordDecoder.prototype.Decode.call($.pointerValue<mime.WordDecoder>(d), s))
		fmt.Printf("%q %v %q %v\n", x, (err as any), w, (werr as any))
	}
}

export function testExtensions(): void {
	for (let __goscriptRangeTarget4 = $.arrayToSlice<string>([".html", ".HTML", ".js", ".json", ".png", ".nothing", ""]), __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget4), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow4.length; __rangeIndex++) {
		let e = (__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + __rangeIndex] as string)
		fmt.Println(e, mime.TypeByExtension(e))
	}
	fmt.Println((mime.AddExtensionType(".goscript", "text/x-goscript; charset=x") as any), mime.TypeByExtension(".goscript"))
	fmt.Println(...(() => { const __goscriptTupleArg0 = mime.ExtensionsByType("text/x-goscript"); return [$.interfaceValue(__goscriptTupleArg0[0], "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), (__goscriptTupleArg0[1] as any)] as [any, any] })())
	fmt.Println((mime.AddExtensionType("nodot", "a/b") as any), (mime.AddExtensionType(".x", "bad type") as any))
}

export async function main(): globalThis.Promise<void> {
	testMedia()
	await testWords()
	testExtensions()
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
