// Generated file based on math_bits_ops.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as bits from "@goscript/math/bits/index.js"
import * as runtime from "@goscript/runtime/index.js"
import "@goscript/runtime/index.js"

export function _try(name: string, f: (() => void) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			let r = $.recover()
			if (r == null) {
				return
			}
			let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
			fmt.Println(name, "PANIC", ok, r)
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

export let u64: $.Slice<bigint> = $.arrayToSlice<bigint>([0n, 3n, 2147483648n, 1311768467463790320n, 18446744073709551615n])

export function __goscript_set_u64(__goscriptValue: $.Slice<bigint>): void {
	u64 = __goscriptValue
}

export function testBits(): void {
	for (let __goscriptRangeTarget4 = u64, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget4), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let x = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as bigint)
		let a = $.uintFromWide(x, 8)
		let b = $.uintFromWide(x, 16)
		let c = $.uintFromWide(x, 32)
		let d = $.uint(x, 64)
		fmt.Println($.basicInterfaceValue(x, "uint64"), $.basicInterfaceValue(bits.LeadingZeros(d), "int"), $.basicInterfaceValue(bits.LeadingZeros8(a), "int"), $.basicInterfaceValue(bits.LeadingZeros16(b), "int"), $.basicInterfaceValue(bits.LeadingZeros32(c), "int"), $.basicInterfaceValue(bits.LeadingZeros64(x), "int"), $.basicInterfaceValue(bits.TrailingZeros(d), "int"), $.basicInterfaceValue(bits.TrailingZeros8(a), "int"), $.basicInterfaceValue(bits.TrailingZeros16(b), "int"), $.basicInterfaceValue(bits.TrailingZeros32(c), "int"), $.basicInterfaceValue(bits.TrailingZeros64(x), "int"), $.basicInterfaceValue(bits.OnesCount(d), "int"), $.basicInterfaceValue(bits.OnesCount8(a), "int"), $.basicInterfaceValue(bits.OnesCount16(b), "int"), $.basicInterfaceValue(bits.OnesCount32(c), "int"), $.basicInterfaceValue(bits.OnesCount64(x), "int"), $.basicInterfaceValue(bits.Len(d), "int"), $.basicInterfaceValue(bits.Len8(a), "int"), $.basicInterfaceValue(bits.Len16(b), "int"), $.basicInterfaceValue(bits.Len32(c), "int"), $.basicInterfaceValue(bits.Len64(x), "int"))
		fmt.Println($.basicInterfaceValue(bits.Reverse(d), "uint"), $.basicInterfaceValue(bits.Reverse8(a), "uint8"), $.basicInterfaceValue(bits.Reverse16(b), "uint16"), $.basicInterfaceValue(bits.Reverse32(c), "uint32"), $.basicInterfaceValue(bits.Reverse64(x), "uint64"), $.basicInterfaceValue(bits.ReverseBytes(d), "uint"), $.basicInterfaceValue(bits.ReverseBytes16(b), "uint16"), $.basicInterfaceValue(bits.ReverseBytes32(c), "uint32"), $.basicInterfaceValue(bits.ReverseBytes64(x), "uint64"))
		for (let __goscriptRangeTarget0 = $.arrayToSlice<number>([0, 7, 33, 64, -1, -1000]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let k = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number)
			fmt.Println($.basicInterfaceValue(k, "int"), $.basicInterfaceValue(bits.RotateLeft(d, k), "uint"), $.basicInterfaceValue(bits.RotateLeft8(a, k), "uint8"), $.basicInterfaceValue(bits.RotateLeft16(b, k), "uint16"), $.basicInterfaceValue(bits.RotateLeft32(c, k), "uint32"), $.basicInterfaceValue(bits.RotateLeft64(x, k), "uint64"))
		}
		for (let __goscriptRangeTarget3 = u64, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
			let y = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as bigint)
			let e = $.uint(y, 64)
			let f = $.uintFromWide(y, 32)
			for (let __goscriptRangeTarget1 = $.arrayToSlice<bigint>([0n, 1n]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
				let cr = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as bigint)
				fmt.Println($.basicInterfaceValue(x, "uint64"), $.basicInterfaceValue(y, "uint64"), $.basicInterfaceValue(cr, "uint64"))
				fmt.Println(...(() => { const __goscriptTupleArg0 = bits.Add(d, e, $.uint(cr, 64)); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "uint"), $.basicInterfaceValue(__goscriptTupleArg0[1], "uint")] as [any, any] })())
				fmt.Println(...(() => { const __goscriptTupleArg1 = bits.Add32(c, f, $.uintFromWide(cr, 32)); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "uint32"), $.basicInterfaceValue(__goscriptTupleArg1[1], "uint32")] as [any, any] })())
				fmt.Println(...(() => { const __goscriptTupleArg2 = bits.Add64(x, y, cr); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg2[1], "uint64")] as [any, any] })())
				fmt.Println(...(() => { const __goscriptTupleArg3 = bits.Sub(d, e, $.uint(cr, 64)); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "uint"), $.basicInterfaceValue(__goscriptTupleArg3[1], "uint")] as [any, any] })())
				fmt.Println(...(() => { const __goscriptTupleArg4 = bits.Sub32(c, f, $.uintFromWide(cr, 32)); return [$.basicInterfaceValue(__goscriptTupleArg4[0], "uint32"), $.basicInterfaceValue(__goscriptTupleArg4[1], "uint32")] as [any, any] })())
				fmt.Println(...(() => { const __goscriptTupleArg5 = bits.Sub64(x, y, cr); return [$.basicInterfaceValue(__goscriptTupleArg5[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg5[1], "uint64")] as [any, any] })())
			}
			fmt.Println(...(() => { const __goscriptTupleArg6 = bits.Mul(d, e); return [$.basicInterfaceValue(__goscriptTupleArg6[0], "uint"), $.basicInterfaceValue(__goscriptTupleArg6[1], "uint")] as [any, any] })())
			fmt.Println(...(() => { const __goscriptTupleArg7 = bits.Mul32(c, f); return [$.basicInterfaceValue(__goscriptTupleArg7[0], "uint32"), $.basicInterfaceValue(__goscriptTupleArg7[1], "uint32")] as [any, any] })())
			fmt.Println(...(() => { const __goscriptTupleArg8 = bits.Mul64(x, y); return [$.basicInterfaceValue(__goscriptTupleArg8[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg8[1], "uint64")] as [any, any] })())
			for (let __goscriptRangeTarget2 = $.arrayToSlice<bigint>([7n, 9223372036854775808n]), __goscriptRangeWindow4 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow4.length; __rangeIndex++) {
				let lo = (__goscriptRangeWindow4.backing[__goscriptRangeWindow4.offset + __rangeIndex] as bigint)
				_try("div", $.functionValue(() => {
					fmt.Println(...(() => { const __goscriptTupleArg9 = bits.Div(d, $.uint(lo, 64), e); return [$.basicInterfaceValue(__goscriptTupleArg9[0], "uint"), $.basicInterfaceValue(__goscriptTupleArg9[1], "uint")] as [any, any] })())
				}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
				_try("div32", $.functionValue(() => {
					fmt.Println(...(() => { const __goscriptTupleArg10 = bits.Div32(c, $.uintFromWide(lo, 32), f); return [$.basicInterfaceValue(__goscriptTupleArg10[0], "uint32"), $.basicInterfaceValue(__goscriptTupleArg10[1], "uint32")] as [any, any] })())
				}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
				_try("div64", $.functionValue(() => {
					fmt.Println(...(() => { const __goscriptTupleArg11 = bits.Div64(x, lo, y); return [$.basicInterfaceValue(__goscriptTupleArg11[0], "uint64"), $.basicInterfaceValue(__goscriptTupleArg11[1], "uint64")] as [any, any] })())
				}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
				_try("rem", $.functionValue(() => {
					fmt.Println($.basicInterfaceValue(bits.Rem(d, $.uint(lo, 64), e), "uint"))
				}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
				_try("rem32", $.functionValue(() => {
					fmt.Println($.basicInterfaceValue(bits.Rem32(c, $.uintFromWide(lo, 32), f), "uint32"))
				}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
				_try("rem64", $.functionValue(() => {
					fmt.Println($.basicInterfaceValue(bits.Rem64(x, lo, y), "uint64"))
				}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
			}
		}
	}
	fmt.Println($.basicInterfaceValue(bits.UintSize, "int"))
	let fs = $.arrayToSlice<((_p0: number) => number | globalThis.Promise<number>) | null>([bits.Len, bits.OnesCount, bits.TrailingZeros])
	for (let __goscriptRangeTarget5 = fs, __goscriptRangeWindow5 = $.sliceRange(__goscriptRangeTarget5), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow5.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow5.backing[__goscriptRangeWindow5.offset + __rangeIndex] as ((_p0: number) => number | globalThis.Promise<number>) | null)
		fmt.Println($.basicInterfaceValue((f!(40) as number), "int"))
	}
}

export async function main(): globalThis.Promise<void> {
	testBits()
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
