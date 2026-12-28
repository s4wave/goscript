// Generated file based on strconv_parse_complex.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as strconv from "@goscript/strconv/index.js"

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["", " ", "()", "(1", "1)", "0", "1", "i", "1i", "+i", "-1i", "(1+2i)", "1+2", "1+2i ", "1++2i", "1+-2i", "1-+2i", "1--2i", "1e3-1e-3i", "1e400", "1e400i", "1e400-1e400i", "1+1e400i", "nan", "nani", "NaN+NaNi", "nan-nani", "inf", "-Inf", "+infi", "inf+nani", "Infinity-infinityi", "+nan", "infx", "0x1p2+0x1p-2i", "0x1", "0x1p", "1_0", "0x_1p0", "1e", ".", ".5+.5i", "5.i", "3e38+3i", "1e39-1e39i", "1e+2-3i", "infi", "ii", "1ii"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		for (let __goscriptRangeTarget0 = $.arrayToSlice<number>([64, 128]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let size = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number)
			let [c, err] = strconv.ParseComplex(s, size)
			fmt.Println(strconv.Quote(s), $.basicInterfaceValue(size, "int"), $.basicInterfaceValue(c, "complex128"), (err as any))
		}
	}
	for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["\x00", "a\tb\n", "\x07\x08\x0c\r\x0b\x7f", "\"\\'", "\xc3\xa9\xe4\xb8\x96", "\xffa\xc3", "\xe2\x80\x8b\xe2\x80\xa8\xef\xbb\xbf\xc2\xa0\xc2\x85"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		let [, err] = strconv.Atoi(s)
		fmt.Println((err as any))
	}
	let [, err] = strconv.ParseFloat("x", 64)
	fmt.Printf("%T %#v\n", (err as any), $.pointerValue<strconv.NumError>(((err as any)?.__goType === "*strconv.NumError" && (err as any).__goValue === undefined && (err as any).__isTypedNil !== true ? ((err as any) as strconv.NumError | $.VarRef<strconv.NumError> | null) : $.mustTypeAssert<strconv.NumError | $.VarRef<strconv.NumError> | null>(err, /* @__PURE__ */ $.pointerType("strconv.NumError")))).Func)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
