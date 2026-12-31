// Generated file based on atoi.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

$.registerTypePackagePath("internal/strconv", ["strconv·f5y6by.Error"])

export type Error = number

$.registerNamedValueType(
	"strconv·f5y6by.Error",
	{Error: (receiver: any) => (Error_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*strconv·f5y6by.Error",
	{Error: (receiver: any) => (Error_Error as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

export const ErrRange: Error = 1

export const ErrSyntax: Error = 2

export const ErrBase: Error = 3

export const ErrBitSize: Error = 4

export const intSize: number = 64

export const IntSize: number = 64

export function lower(c: number): number {
	return $.uint(c | (120 - 88), 8)
}

export function Error_Error(e: Error): string {
	switch (e) {
		case 1:
		{
			return "value out of range"
			break
		}
		case 2:
		{
			return "invalid syntax"
			break
		}
		case 3:
		{
			return "invalid base"
			break
		}
		case 4:
		{
			return "invalid bit size"
			break
		}
	}
	return "unknown error"
}

export function ParseUint(s: string, base: number, bitSize: number): [bigint, $.GoError] {
	const fnParseUint: string = "ParseUint"

	if ($.stringEqual(s, "")) {
		return [0n, __goscriptStatic3()]
	}

	let base0 = base == 0

	let s0 = s
	switch ((true as boolean)) {
		case (2 <= base) && (base <= 36):
		{
			break
		}
		case base == 0:
		{
			base = 10
			if ($.indexString(s, 0) == 48) {
				switch ((true as boolean)) {
					case ($.stringLen(s) >= 3) && (lower($.indexString(s, 1)) == 98):
					{
						base = 2
						s = $.sliceStringOrBytes(s, 2, undefined)
						break
					}
					case ($.stringLen(s) >= 3) && (lower($.indexString(s, 1)) == 111):
					{
						base = 8
						s = $.sliceStringOrBytes(s, 2, undefined)
						break
					}
					case ($.stringLen(s) >= 3) && (lower($.indexString(s, 1)) == 120):
					{
						base = 16
						s = $.sliceStringOrBytes(s, 2, undefined)
						break
					}
					default:
					{
						base = 8
						s = $.sliceStringOrBytes(s, 1, undefined)
						break
					}
				}
			}
			break
		}
		default:
		{
			return [0n, __goscriptStatic4()]
			break
		}
	}

	if (bitSize == 0) {
		bitSize = 64
	} else {
		if ((bitSize < 0) || (bitSize > 64)) {
			return [0n, __goscriptStatic5()]
		}
	}

	// Cutoff is the smallest number such that cutoff*base > maxUint64.
	// Use compile-time constants for common cases.
	const maxUint64: number = 18446744073709551615
	let cutoff = 0n
	switch (base) {
		case 10:
		{
			cutoff = 1844674407370955162n
			break
		}
		case 16:
		{
			cutoff = 1152921504606846976n
			break
		}
		default:
		{
			cutoff = $.uint64Add(($.uint64Div(18446744073709551615n, $.uint64(base))), 1n)
			break
		}
	}

	let maxVal = $.uint64Sub(($.uint64Bit($.uint(bitSize, 64))), 1n)

	let underscores = false
	let n = 0n
	for (let __goscriptRangeTarget0 = $.stringToBytes(s), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let c = $.uint((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number), 8)
		let d = 0
		switch ((true as boolean)) {
			case (c == 95) && base0:
			{
				underscores = true
				continue
				break
			}
			case (48 <= c) && (c <= 57):
			{
				d = $.uint(((c - 48) & 0xff), 8)
				break
			}
			case (97 <= lower(c)) && (lower(c) <= 122):
			{
				d = $.uint((((((lower(c) - 97) & 0xff)) + 10) & 0xff), 8)
				break
			}
			default:
			{
				return [0n, __goscriptStatic3()]
				break
			}
		}

		if (d >= $.uint(base, 8)) {
			return [0n, __goscriptStatic3()]
		}

		if (n >= cutoff) {
			// n*base overflows
			return [maxVal, __goscriptStatic6()]
		}
		n = $.uint64Mul(n, $.uint64(base))

		let n1: bigint = $.uint64Add(n, $.uint64(d))
		if ((n1 < n) || (n1 > maxVal)) {
			// n+d overflows
			return [maxVal, __goscriptStatic6()]
		}
		n = n1
	}

	if (underscores && !underscoreOK(s0)) {
		return [0n, __goscriptStatic3()]
	}

	return [n, null]
}

export function ParseInt(s: string, base: number, bitSize: number): [bigint, $.GoError] {
	let i = 0n
	let err: $.GoError = null! as $.GoError
	const fnParseInt: string = "ParseInt"

	if ($.stringEqual(s, "")) {
		return [0n, __goscriptStatic3()]
	}

	// Pick off leading sign.
	let neg = false
	switch ($.indexString(s, 0)) {
		case 43:
		{
			s = $.sliceStringOrBytes(s, 1, undefined)
			break
		}
		case 45:
		{
			s = $.sliceStringOrBytes(s, 1, undefined)
			neg = true
			break
		}
	}

	// Convert unsigned and check range.
	let un = 0n
	let __goscriptTuple0: any = ParseUint(s, base, bitSize)
	un = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	if ((err != null) && (!$.comparableEqual(err, __goscriptStatic6()))) {
		return [0n, err]
	}

	if (bitSize == 0) {
		bitSize = 64
	}

	let cutoff = ($.uint64Bit($.uint(bitSize - 1, 64)))
	if (!neg && (un >= cutoff)) {
		return [$.int64($.uint64Sub(cutoff, 1n)), __goscriptStatic6()]
	}
	if (neg && (un > cutoff)) {
		return [$.int64Sub(0n, $.int64(cutoff)), __goscriptStatic6()]
	}
	let n = $.int64(un)
	if (neg) {
		n = $.int64Sub(0n, n)
	}
	return [n, null]
}

export function Atoi(s: string): [number, $.GoError] {
	const fnAtoi: string = "Atoi"

	let sLen = $.stringLen(s)
	if ((((64 as number) == 32) && ((0 < sLen) && (sLen < 10))) || (((64 as number) == 64) && ((0 < sLen) && (sLen < 19)))) {
		// Fast path for small integers that fit int type.
		let s0 = s
		if (($.indexString(s, 0) == 45) || ($.indexString(s, 0) == 43)) {
			s = $.sliceStringOrBytes(s, 1, undefined)
			if ($.stringLen(s) < 1) {
				return [0, __goscriptStatic3()]
			}
		}

		let n = 0
		for (let __goscriptRangeTarget1 = $.stringToBytes(s), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let ch = $.uint((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number), 8)
			ch = ((ch - 48) & 0xff)
			if (ch > 9) {
				return [0, __goscriptStatic3()]
			}
			n = (n * 10) + ch
		}
		if ($.indexString(s0, 0) == 45) {
			n = -n
		}
		return [n, null]
	}

	// Slow path for invalid, big, or underscored integers.
	let [i64, err] = ParseInt(s, 10, 0)
	return [$.int64ToNumber(i64), err]
}

export function underscoreOK(s: string): boolean {
	// saw tracks the last character (class) we saw:
	// ^ for beginning of number,
	// 0 for a digit or base prefix,
	// _ for an underscore,
	// ! for none of the above.
	let saw = 94
	let i = 0

	// Optional sign.
	if (($.stringLen(s) >= 1) && (($.indexString(s, 0) == 45) || ($.indexString(s, 0) == 43))) {
		s = $.sliceStringOrBytes(s, 1, undefined)
	}

	// Optional base prefix.
	let hex = false
	if ((($.stringLen(s) >= 2) && ($.indexString(s, 0) == 48)) && (((lower($.indexString(s, 1)) == 98) || (lower($.indexString(s, 1)) == 111)) || (lower($.indexString(s, 1)) == 120))) {
		i = 2
		saw = 48
		hex = lower($.indexString(s, 1)) == 120
	}

	// Number proper.
	for (; i < $.stringLen(s); i++) {
		// Digits are always okay.
		if (((48 <= $.indexString(s, i)) && ($.indexString(s, i) <= 57)) || ((hex && (97 <= lower($.indexString(s, i)))) && (lower($.indexString(s, i)) <= 102))) {
			saw = 48
			continue
		}
		// Underscore must follow digit.
		if ($.indexString(s, i) == 95) {
			if (saw != 48) {
				return false
			}
			saw = 95
			continue
		}
		// Underscore must also be followed by digit.
		if (saw == 95) {
			return false
		}
		// Saw non-digit, non-underscore.
		saw = 33
	}
	return saw != 95
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (Error_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("int", "strconv·f5y6by.Error"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.namedValueInterfaceValue<$.GoError>(2, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.namedValueInterfaceValue<$.GoError>(3, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ($.namedValueInterfaceValue<$.GoError>(4, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.namedValueInterfaceValue<$.GoError>(1, "strconv·f5y6by.Error", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
}
