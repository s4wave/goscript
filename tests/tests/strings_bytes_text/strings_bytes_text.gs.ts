// Generated file based on strings_bytes_text.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as strings from "@goscript/strings/index.js"
import * as unicode from "@goscript/unicode/index.js"
import * as utf8 from "@goscript/unicode/utf8/index.js"
import type * as iter from "@goscript/iter/index.js"
import "@goscript/unicode/index.js"
import "@goscript/unicode/utf8/index.js"

export let ss: $.Slice<string> = $.arrayToSlice<string>(["", "aXbXc", " h\xc3\xa9 \n", "\xff\xfeab"])

export function __goscript_set_ss(__goscriptValue: $.Slice<string>): void {
	ss = __goscriptValue
}

export let seps: $.Slice<string> = $.arrayToSlice<string>(["", "X", "\xc3\xa9"])

export function __goscript_set_seps(__goscriptValue: $.Slice<string>): void {
	seps = __goscriptValue
}

export let rs: $.Slice<number> = ($.typedSliceOf(Int32Array, [97, 233, 0xFFFD, -1]) as $.Slice<number>)

export function __goscript_set_rs(__goscriptValue: $.Slice<number>): void {
	rs = __goscriptValue
}

export function isB(r: number): boolean {
	return (((r == 98) || (r == 88)) || (r == 26412)) || (r == 65533)
}

export function bq(b: $.Slice<number>): string {
	return (fmt.Sprintf("%q/%t", $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), b == null) as string)
}

export function bqs(b: $.Slice<$.Slice<number>>): string {
	let s = (fmt.Sprintf("nil=%t len=%d", b == null, $.basicInterfaceValue($.sliceLen(b), "int")) as string)
	for (let __goscriptRangeTarget0 = b, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let x = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as $.Slice<number>)
		s += (fmt.Sprintf(" %q:%d:%t", $.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue($.sliceLen(x), "int"), x == null) as string)
	}
	return s
}

export function bcaps(b: $.Slice<$.Slice<number>>): string {
	let s = ""
	for (let __goscriptRangeTarget1 = b, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let x = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as $.Slice<number>)
		if (i < ($.sliceLen(b) - 1)) {
			s += (fmt.Sprint($.cap(x) == $.sliceLen(x), " ") as string)
		}
	}
	return s
}

export function testS1(): void {
	for (let __goscriptRangeTarget6 = ss, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget6), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		let b = $.stringToBytes(s)
		let p = $.functionValue((n: string, v: $.Slice<any>) => {
			fmt.Printf("%q %s %q\n", s, n, $.interfaceValue(v, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })))
		}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [], isVariadic: true } as $.FunctionTypeInfo))
		p("Upper", $.arrayToSlice<any>([strings.ToUpper(s), $.interfaceValue(bytes.ToUpper(b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))]))
		p("Lower", $.arrayToSlice<any>([strings.ToLower(s), $.interfaceValue(bytes.ToLower(b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))]))
		p("Title", $.arrayToSlice<any>([strings.Title(s), $.interfaceValue(bytes.Title(b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), strings.ToTitle(s), $.interfaceValue(bytes.ToTitle(b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))]))
		p("Special", $.arrayToSlice<any>([strings.ToUpperSpecial((unicode.TurkishCase as unicode.SpecialCase), s), strings.ToLowerSpecial((unicode.TurkishCase as unicode.SpecialCase), s), strings.ToTitleSpecial((unicode.TurkishCase as unicode.SpecialCase), s), $.interfaceValue(bytes.ToUpperSpecial((unicode.TurkishCase as unicode.SpecialCase), b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(bytes.ToLowerSpecial((unicode.TurkishCase as unicode.SpecialCase), b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(bytes.ToTitleSpecial((unicode.AzeriCase as unicode.SpecialCase), b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))]))
		p("Fields", $.arrayToSlice<any>([$.interfaceValue(strings.Fields(s), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.basicInterfaceValue($.sliceLen(strings.Fields(s)), "int")]))
		fmt.Println("BFields", bqs(bytes.Fields(b)), bcaps(bytes.Fields(b)), bqs(bytes.FieldsFunc(b, isB)))
		p("FieldsFunc", $.arrayToSlice<any>([$.interfaceValue(strings.FieldsFunc(s, isB), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))]))
		p("TrimSpace", $.arrayToSlice<any>([strings.TrimSpace(s), bq(bytes.TrimSpace(b))]))
		p("Runes", $.arrayToSlice<any>([$.interfaceValue(bytes.Runes(b), "[]rune", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")))]))
		p("Valid", $.arrayToSlice<any>([strings.ToValidUTF8(s, "?"), strings.ToValidUTF8(s, ""), $.interfaceValue(bytes.ToValidUTF8(b, new Uint8Array([60, 62])), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), bq(bytes.ToValidUTF8(b, null))]))
		p("Map", $.arrayToSlice<any>([strings.Map($.functionValue((r: number): number => {
			if (r == 97) {
				return -1
			}
			if (r == 98) {
				return 223
			}
			if (r == 99) {
				return 0x110000
			}
			return r
		}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("int32")] } as $.FunctionTypeInfo)), s), $.interfaceValue(bytes.Map($.functionValue((r: number): number => {
			if (r == 97) {
				return -1
			}
			if (r == 98) {
				return 0xD800
			}
			return $.int(((r + 1) | 0), 32)
		}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("int32")] } as $.FunctionTypeInfo)), b), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))]))
		p("Trims", $.arrayToSlice<any>([strings.TrimFunc(s, isB), strings.TrimLeftFunc(s, isB), strings.TrimRightFunc(s, isB), bq(bytes.TrimFunc(b, isB)), bq(bytes.TrimLeftFunc(b, isB)), bq(bytes.TrimRightFunc(b, isB))]))
		p("IdxFunc", $.arrayToSlice<any>([$.basicInterfaceValue(strings.IndexFunc(s, isB), "int"), $.basicInterfaceValue(strings.LastIndexFunc(s, isB), "int"), $.basicInterfaceValue(bytes.IndexFunc(b, isB), "int"), $.basicInterfaceValue(bytes.LastIndexFunc(b, isB), "int"), strings.ContainsFunc(s, isB), bytes.ContainsFunc(b, isB)]))
		for (let __goscriptRangeTarget2 = rs, __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
			let r = $.int((__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as number), 32)
			fmt.Printf("%q %x %d %d %t %t\n", s, $.basicInterfaceValue(r, "int32"), $.basicInterfaceValue(strings.IndexRune(s, r), "int"), $.basicInterfaceValue(bytes.IndexRune(b, r), "int"), strings.ContainsRune(s, r), bytes.ContainsRune(b, r))
		}
		for (let __goscriptRangeTarget3 = new Uint8Array([0, 97, 255, 151, 32]) as $.Slice<number>, __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow4.length; __rangeIndex++) {
			let c = $.uint((__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + __rangeIndex] as number), 8)
			fmt.Println($.basicInterfaceValue(strings.IndexByte(s, c), "int"), $.basicInterfaceValue(strings.LastIndexByte(s, c), "int"), $.basicInterfaceValue(bytes.IndexByte(b, c), "int"), $.basicInterfaceValue(bytes.LastIndexByte(b, c), "int"))
		}
		let __goscriptRangeReturn0 = false
		;(() => {
			strings.Lines(s)!((l) => {
				fmt.Printf("line %q\n", l)
				return true
			})
		})()
		if (__goscriptRangeReturn0) {
			return
		}
		let __goscriptRangeReturn1 = false
		;(() => {
			bytes.Lines(b)!((l) => {
				fmt.Printf("bline %q %t\n", $.interfaceValue(l, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.cap(l) == $.sliceLen(l))
				return true
			})
		})()
		if (__goscriptRangeReturn1) {
			return
		}
		let __goscriptRangeReturn2 = false
		;(() => {
			strings.FieldsSeq(s)!((l) => {
				fmt.Printf("f %q\n", l)
				return true
			})
		})()
		if (__goscriptRangeReturn2) {
			return
		}
		let __goscriptRangeReturn3 = false
		;(() => {
			bytes.FieldsFuncSeq(b, isB)!((l) => {
				fmt.Printf("ff %q\n", $.interfaceValue(l, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
				return true
			})
		})()
		if (__goscriptRangeReturn3) {
			return
		}
		for (let __goscriptRangeTarget5 = seps, __goscriptRangeWindow5 = $.sliceRange(__goscriptRangeTarget5), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow5.length; __rangeIndex++) {
			let sep = (__goscriptRangeWindow5.backing[__goscriptRangeWindow5.offset + __rangeIndex] as string)
			let sb = $.stringToBytes(sep)
			let q = $.functionValue((n: string, v: $.Slice<any>) => {
				fmt.Printf("%q %q %s %q\n", s, sep, n, $.interfaceValue(v, "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })))
			}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [], isVariadic: true } as $.FunctionTypeInfo))
			q("Split", $.arrayToSlice<any>([$.interfaceValue(strings.Split(s, sep), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(strings.SplitAfter(s, sep), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))]))
			fmt.Println("BSplit", bqs(bytes.Split(b, sb)), bqs(bytes.SplitAfter(b, sb)), bcaps(bytes.Split(b, sb)))
			for (let __goscriptRangeTarget4 = $.arrayToSlice<number>([0, 1, 2]), __goscriptRangeWindow6 = $.sliceRange(__goscriptRangeTarget4), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow6.length; __rangeIndex++) {
				let n = (__goscriptRangeWindow6.backing[__goscriptRangeWindow6.offset + __rangeIndex] as number)
				q("N", $.arrayToSlice<any>([$.basicInterfaceValue(n, "int"), $.interfaceValue(strings.SplitN(s, sep, n), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(strings.SplitAfterN(s, sep, n), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), strings.Replace(s, sep, "<\xc3\xa9>", n), $.interfaceValue(bytes.Replace(b, sb, new Uint8Array([45]), n), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), strings.SplitN(s, sep, n) == null]))
				fmt.Println("BN", bqs(bytes.SplitN(b, sb, n)), bqs(bytes.SplitAfterN(b, sb, n)))
			}
			q("Index", $.arrayToSlice<any>([$.basicInterfaceValue(strings.Index(s, sep), "int"), $.basicInterfaceValue(strings.LastIndex(s, sep), "int"), $.basicInterfaceValue(strings.Count(s, sep), "int"), $.basicInterfaceValue(strings.IndexAny(s, sep), "int"), $.basicInterfaceValue(strings.LastIndexAny(s, sep), "int"), strings.Contains(s, sep), strings.ContainsAny(s, sep)]))
			q("BIndex", $.arrayToSlice<any>([$.basicInterfaceValue(bytes.Index(b, sb), "int"), $.basicInterfaceValue(bytes.LastIndex(b, sb), "int"), $.basicInterfaceValue(bytes.Count(b, sb), "int"), $.basicInterfaceValue(bytes.IndexAny(b, sep), "int"), $.basicInterfaceValue(bytes.LastIndexAny(b, sep), "int"), bytes.Contains(b, sb), bytes.ContainsAny(b, sep)]))
			q("Trim", $.arrayToSlice<any>([strings.Trim(s, sep), strings.TrimLeft(s, sep), strings.TrimRight(s, sep), strings.TrimPrefix(s, sep), strings.TrimSuffix(s, sep), strings.HasPrefix(s, sep), strings.HasSuffix(s, sep)]))
			q("BTrim", $.arrayToSlice<any>([bq(bytes.Trim(b, sep)), bq(bytes.TrimLeft(b, sep)), bq(bytes.TrimRight(b, sep)), bq(bytes.TrimPrefix(b, sb)), bq(bytes.TrimSuffix(b, sb)), bytes.HasPrefix(b, sb), bytes.HasSuffix(b, sb)]))
			let [c1, c2, ok] = strings.Cut(s, sep)
			let __goscriptTuple0: any = bytes.Cut(b, sb)
			let d1: $.Slice<number> = __goscriptTuple0[0]
			let d2: $.Slice<number> = __goscriptTuple0[1]
			let ok2: boolean = __goscriptTuple0[2]
			q("Cut", $.arrayToSlice<any>([c1, c2, ok, bq(d1), bq(d2), ok2]))
			let __goscriptTuple1: any = strings.CutLast(s, sep)
			c1 = __goscriptTuple1[0]
			c2 = __goscriptTuple1[1]
			ok = __goscriptTuple1[2]
			q("CutLast", $.arrayToSlice<any>([c1, c2, ok]))
			let __goscriptTuple2: any = bytes.CutLast(b, sb)
			d1 = __goscriptTuple2[0]
			d2 = __goscriptTuple2[1]
			ok2 = __goscriptTuple2[2]
			q("BCutLast", $.arrayToSlice<any>([bq(d1), bq(d2), ok2]))
			let [e1, ok3] = strings.CutPrefix(s, sep)
			let __goscriptTuple3: any = bytes.CutPrefix(b, sb)
			let e2: $.Slice<number> = __goscriptTuple3[0]
			let ok4: boolean = __goscriptTuple3[1]
			let [e3, ok5] = strings.CutSuffix(s, sep)
			let __goscriptTuple4: any = bytes.CutSuffix(b, sb)
			let e4: $.Slice<number> = __goscriptTuple4[0]
			let ok6: boolean = __goscriptTuple4[1]
			q("CutP", $.arrayToSlice<any>([e1, ok3, bq(e2), ok4, e3, ok5, bq(e4), ok6]))
			q("Fold", $.arrayToSlice<any>([strings.EqualFold(s, sep), bytes.EqualFold(b, sb), $.basicInterfaceValue(strings.Compare(s, sep), "int"), $.basicInterfaceValue(bytes.Compare(b, sb), "int"), bytes.Equal(b, sb), strings.ReplaceAll(s, sep, ""), bq(bytes.ReplaceAll(b, sb, null))]))
			let __goscriptRangeReturn4 = false
			;(() => {
				strings.SplitSeq(s, sep)!((l) => {
					fmt.Printf("%q ", l)
					return true
				})
			})()
			if (__goscriptRangeReturn4) {
				return
			}
			let __goscriptRangeReturn5 = false
			;(() => {
				strings.SplitAfterSeq(s, sep)!((l) => {
					fmt.Printf("%q ", l)
					return true
				})
			})()
			if (__goscriptRangeReturn5) {
				return
			}
			let __goscriptRangeReturn6 = false
			;(() => {
				bytes.SplitSeq(b, sb)!((l) => {
					fmt.Printf("%q %t ", $.interfaceValue(l, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), l == null)
					if ($.sliceLen(l) > 3) {
						return false
					}
					return true
				})
			})()
			if (__goscriptRangeReturn6) {
				return
			}
			let __goscriptRangeReturn7 = false
			;(() => {
				bytes.SplitAfterSeq(b, sb)!((l) => {
					fmt.Printf("%q ", $.interfaceValue(l, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
					return true
				})
			})()
			if (__goscriptRangeReturn7) {
				return
			}
			fmt.Println()
		}
	}
	for (let __goscriptRangeTarget7 = $.arrayToSlice<string[]>([$.arrayValue(["K", "\xe2\x84\xaa"]), $.arrayValue(["\xcf\x83\xcf\x82", "\xce\xa3\xce\xa3"]), $.arrayValue(["\xc5\xbf", "S"]), $.arrayValue(["\xc4\xb0", "i"]), $.arrayValue(["\xc7\x84", "\xc7\x85"]), $.arrayValue(["abc", "ABD"]), $.arrayValue(["\xff", "\xfe"]), $.arrayValue(["\xc3\x9f", "\xe1\xba\x9e"])]), __goscriptRangeWindow7 = $.sliceRange(__goscriptRangeTarget7), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow7.length; __rangeIndex++) {
		let p = $.cloneArrayValue((__goscriptRangeWindow7.backing[__goscriptRangeWindow7.offset + __rangeIndex] as string[]))
		fmt.Println(strings.EqualFold(p[0], p[1]), bytes.EqualFold($.stringToBytes(p[0]), $.stringToBytes(p[1])))
	}
}

export async function main(): globalThis.Promise<void> {
	testS1()
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
