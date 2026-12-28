// Generated file based on strings_bytes_nil_panics.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import * as unicode from "@goscript/unicode/index.js"
import * as utf8 from "@goscript/unicode/utf8/index.js"
import "@goscript/math/index.js"
import "@goscript/runtime/index.js"
import "@goscript/unicode/index.js"
import "@goscript/unicode/utf8/index.js"

export function _try(name: string, f: (() => void) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			let r = $.recover()
			if (r == null) {
				return
			}
			let k = "other"
			{
				let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
				if (ok) {
					k = "runtime"
				} else {
					{
						let [, __goscriptShadow0] = $.typeAssertTuple<$.GoError>(r, "error")
						if (__goscriptShadow0) {
							k = "error"
						} else {
							{
								let [, __goscriptShadow1] = $.typeAssertTuple<string>(r, /* @__PURE__ */ $.basicType("string"))
								if (__goscriptShadow1) {
									k = "string"
								}
							}
						}
					}
				}
			}
			fmt.Println(name, "PANIC", k, r)
		})() })
		f!()
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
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

export function testNil(): void {
	let n: $.Slice<number> = null! as $.Slice<number>
	let e = new Uint8Array([]) as $.Slice<number>
	fmt.Println(bq(bytes.ToUpper(n)), bq(bytes.ToLower(e)), bq(bytes.TrimSpace(n)), bq(bytes.TrimSpace(e)), bq(bytes.Clone(n)), bq(bytes.Clone(e)), bq(bytes.Trim(n, "a")), bq(bytes.Trim(e, "a")), bq(bytes.Repeat(n, 3)), bq(bytes.Repeat(e, 3)), bq(bytes.Map($.functionValue((r: number): number => {
		return r
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("int32")] } as $.FunctionTypeInfo)), n)))
	fmt.Println(bqs(bytes.Split(n, n)), bqs(bytes.Split(n, new Uint8Array([97]))), bqs(bytes.Split(e, new Uint8Array([97]))), bqs(bytes.Fields(n)), bqs(bytes.SplitN(e, n, 0)))
	fmt.Println(bq(bytes.Join(null, n)), bq(bytes.Join($.arrayToSlice<$.Slice<number>>([n]), n)), bq(bytes.Join($.arrayToSlice<$.Slice<number>>([n, n]), new Uint8Array([45]))), bq(bytes.Join($.arrayToSlice<$.Slice<number>>([]), n)), bq(bytes.Replace(n, n, new Uint8Array([120]), -1)), bq(bytes.ReplaceAll(n, new Uint8Array([97]), n)))
	fmt.Println(bytes.Equal(n, e), $.basicInterfaceValue(bytes.Compare(n, e), "int"), $.basicInterfaceValue(bytes.Index(n, e), "int"), bytes.Contains(n, n), bytes.HasPrefix(n, n), $.basicInterfaceValue(bytes.Count(n, n), "int"), bq(bytes.TrimPrefix(n, e)), bytes.Runes(n) == null, $.basicInterfaceValue($.sliceLen(bytes.Runes(n)), "int"))
	let __goscriptTuple0: any = bytes.Cut(n, new Uint8Array([97]))
	let a: $.Slice<number> = __goscriptTuple0[0]
	let b: $.Slice<number> = __goscriptTuple0[1]
	let ok: boolean = __goscriptTuple0[2]
	fmt.Println(bq(a), bq(b), ok)
	let __goscriptTuple1: any = bytes.Cut(new Uint8Array([97]), new Uint8Array([97]))
	a = __goscriptTuple1[0]
	b = __goscriptTuple1[1]
	ok = __goscriptTuple1[2]
	fmt.Println(bq(a), bq(b), ok)
	fmt.Println(strings.Fields("") == null, strings.Split("", "a") == null, $.basicInterfaceValue($.sliceLen(strings.Split("", "")), "int"), strings.Join(null, ","), strings.Join($.arrayToSlice<string>(["a"]), ","), strings.SplitN("a", "", 0) == null, strings.FieldsFunc("", isB) == null)
	let c = bytes.Clone(new Uint8Array([97, 98, 99]))
	fmt.Println($.basicInterfaceValue($.sliceLen(c), "int"), $.cap(c) >= 3)
	let x: $.Slice<number> = new Uint8Array([97, 44, 98, 44, 99])
	let parts = bytes.Split(x, new Uint8Array([44]))
	$.sliceElems(parts!)[$.sliceSlot(parts!, 0)] = $.append($.plainSliceIndex(parts!, 0), 90, $.byteSliceHint)
	fmt.Println($.bytesToString(x), $.bytesToString($.plainSliceIndex(parts!, 0)))
	$.sliceElems($.plainSliceIndex(parts!, 1)!)[$.sliceSlot($.plainSliceIndex(parts!, 1)!, 0)] = 81
	fmt.Println($.bytesToString(x))
	x = new Uint8Array([32, 97, 98, 32, 99, 100, 32])
	let f = bytes.Fields(x)
	$.sliceElems(f!)[$.sliceSlot(f!, 0)] = $.append($.plainSliceIndex(f!, 0), 90, $.byteSliceHint)
	fmt.Printf("%q %q\n", $.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(f, "[][]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))))
	let y = bytes.TrimSpace(x)
	$.sliceElems(y!)[$.sliceSlot(y!, 0)] = 122
	fmt.Printf("%q %d\n", $.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue($.cap(y), "int"))
	let z = bytes.ReplaceAll(x, new Uint8Array([110, 111, 112, 101]), null)
	$.sliceElems(z!)[$.sliceSlot(z!, 1)] = 119
	fmt.Printf("%q\n", $.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	let u = bytes.ToUpper(new Uint8Array([65, 66, 67]))
	let v = new Uint8Array([65, 66, 67])
	let u2 = bytes.ToUpper(v)
	$.sliceElems(u2!)[$.sliceSlot(u2!, 0)] = 120
	fmt.Println($.bytesToString(u), $.bytesToString(v))
	_try("title", $.functionValue(() => {
		fmt.Println($.bytesToString(bytes.Title(null)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export function testPanics(): void {
	_try("rep", $.functionValue(() => {
		strings.Repeat("a", -1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("rep2", $.functionValue(() => {
		strings.Repeat("ab", $.int("9223372036854775807", 64))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("rep3", $.functionValue(() => {
		strings.Repeat("", $.int("9223372036854775807", 64))
		fmt.Println("ok")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("rep5", $.functionValue(() => {
		bytes.Repeat(new Uint8Array([97]), -1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("rep6", $.functionValue(() => {
		bytes.Repeat(new Uint8Array([97, 98]), $.int("9223372036854775807", 64))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("rep7", $.functionValue(() => {
		fmt.Println(bq(bytes.Repeat(new Uint8Array([97, 98]), 0)), bq(bytes.Repeat(new Uint8Array([97, 98]), 3)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("nr", $.functionValue(() => {
		strings.NewReplacer("a")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("grow", $.functionValue(() => {
		let b = $.varRef($.markAsStructValue(new strings.Builder()))
		b.value.Grow(-1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("bgrow", $.functionValue(() => {
		let b = $.varRef($.markAsStructValue(new bytes.Buffer()))
		b.value.Grow(-1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("trunc", $.functionValue(() => {
		let b = bytes.NewBufferString("abc")
		void (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as bytes.Buffer).Truncate(4) : bytes.Buffer.prototype.Truncate.call($.pointerValue<bytes.Buffer>(b), 4))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("trunc2", $.functionValue(() => {
		let b = bytes.NewBufferString("abc")
		void (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as bytes.Buffer).Truncate(-1) : bytes.Buffer.prototype.Truncate.call($.pointerValue<bytes.Buffer>(b), -1))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("copy", $.functionValue(() => {
		let b = $.varRef($.markAsStructValue(new strings.Builder()))
		b.value.WriteByte(97)
		let c = $.varRef($.markAsStructValue($.cloneStructValue(b.value)))
		c.value.WriteByte(98)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("copy2", $.functionValue(() => {
		let b = $.varRef($.markAsStructValue(new strings.Builder()))
		b.value.WriteByte(97)
		let c = $.varRef($.markAsStructValue($.cloneStructValue(b.value)))
		fmt.Println($.basicInterfaceValue(c.value.Len(), "int"), c.value.String())
		c.value.Reset()
		c.value.WriteByte(113)
		fmt.Println(c.value.String())
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("idxnil", $.functionValue(() => {
		strings.IndexFunc("abc", null)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("mapnil", $.functionValue(() => {
		strings.Map(null, "abc")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export function testFuncValues(): void {
	type tf = ((_p0: string, _p1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => string | globalThis.Promise<string>) | null
	for (let __goscriptRangeTarget1 = $.arrayToSlice<tf | null>([((__goscriptFn: typeof strings.TrimFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.TrimFunc), ((__goscriptFn: typeof strings.TrimLeftFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.TrimLeftFunc)]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as tf | null)
		fmt.Println((f!("XaX", isB) as string))
	}
	let m = $.makeMap<string, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null>([["p", strings.HasPrefix], ["s", strings.HasSuffix], ["c", strings.Contains]])
	fmt.Println(($.mapGet<string, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null>(m, "p", null)[0]!("ab", "a") as boolean), ($.mapGet<string, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null>(m, "s", null)[0]!("ab", "b") as boolean), ($.mapGet<string, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null, ((_p0: string, _p1: string) => boolean | globalThis.Promise<boolean>) | null>(m, "c", null)[0]!("ab", "z") as boolean))
	let g: ((s: string, sep: string) => $.Slice<string> | globalThis.Promise<$.Slice<string>>) | null = strings.Split
	fmt.Println($.interfaceValue((g!("a b", " ") as $.Slice<string>), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))
	let h = $.arrayToSlice<((_p0: $.Slice<number>) => $.Slice<number> | globalThis.Promise<$.Slice<number>>) | null>([bytes.ToUpper, bytes.TrimSpace, bytes.Clone])
	for (let __goscriptRangeTarget2 = h, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let x = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as ((_p0: $.Slice<number>) => $.Slice<number> | globalThis.Promise<$.Slice<number>>) | null)
		fmt.Printf("%q\n", $.interfaceValue((x!(new Uint8Array([32, 97, 98, 32])) as $.Slice<number>), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	}
	let red: ((_p0: $.Slice<number>, _p1: $.Slice<number>) => number | globalThis.Promise<number>) | null = bytes.Compare
	fmt.Println($.basicInterfaceValue((red!(new Uint8Array([97]), new Uint8Array([98])) as number), "int"))
	let sf: ((s: string, f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => number | globalThis.Promise<number>) | null = ((__goscriptFn: typeof strings.IndexFunc) => (__goscriptArg0: string, __goscriptArg1: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => __goscriptFn(__goscriptArg0, $.syncFunction(__goscriptArg1)))(strings.IndexFunc)
	fmt.Println($.basicInterfaceValue((sf!("abc", isB) as number), "int"))
	fmt.Println(strings.Map(unicode.ToUpper, "abc"), $.interfaceValue(strings.FieldsFunc("a1b2", unicode.IsDigit), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), strings.TrimFunc("12ab3", unicode.IsNumber), $.basicInterfaceValue(strings.IndexFunc("ab C", unicode.IsUpper), "int"))
	type MyS = string
	type MyB = $.Slice<number>
	fmt.Println(strings.ToUpper("abc"), $.bytesToString(bytes.ToUpper(new Uint8Array([97, 98, 99]))), bytes.Equal(new Uint8Array([97]), new Uint8Array([97])), strings.Join(strings.Fields(" a  b "), "-"))
}

export async function main(): globalThis.Promise<void> {
	testNil()
	testPanics()
	testFuncValues()
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
