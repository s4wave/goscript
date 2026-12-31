// Generated file based on decimal.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_atof from "./atof.gs.ts"
import * as __goscript_atoi from "./atoi.gs.ts"
import "@goscript/unsafe/index.js"
import "@goscript/math/bits/index.js"
import "./atof.gs.ts"

$.registerTypePackagePath("internal/strconv", ["strconv·f5y6by.decimal", "strconv·f5y6by.leftCheat"])

export class decimal {
	public declare d: Uint8Array

	public declare nd: number

	public declare dp: number

	public declare neg: boolean

	public declare trunc: boolean

	constructor(__goscriptValue?: boolean, d$?: Uint8Array, nd$?: number, dp$?: number, neg$?: boolean, trunc$?: boolean) {
		this.d = d$ ?? $.arrayValue(new Uint8Array(800))
		this.nd = nd$ ?? 0
		this.dp = dp$ ?? 0
		this.neg = neg$ ?? false
		this.trunc = trunc$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): decimal {
		return new decimal(true, $.cloneArrayValue(this.d, __goscriptStatic0()), this.nd, this.dp, this.neg, this.trunc)
	}

	public __goscriptAssign(source: decimal): this {
		this.d = $.assignFieldValue(this.d, source.d, __goscriptStatic0())
		this.nd = source.nd
		this.dp = source.dp
		this.neg = source.neg
		this.trunc = source.trunc
		return this
	}

	public Assign(v: bigint): void {
		const a: decimal | $.VarRef<decimal> | null = this;
		const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
		let buf: Uint8Array = $.arrayValue(new Uint8Array(24))

		// Write reversed decimal in buf.
		let n = 0
		while (v > 0n) {
			let v1: bigint = $.uint64Div(v, 10n)
			v = $.uint64Sub(v, $.uint64Mul(10n, v1))
			buf[$.checkArrayIndex(n, 24)] = $.uintFromWide($.uint64Add(v, 48n), 8)
			n++
			v = v1
		}

		// Reverse again to produce forward decimal in a.d.
		;(a$ as decimal).nd = 0
		for (n--; n >= 0; n--) {
			;(a$ as decimal).d[$.checkArrayIndex((a$ as decimal).nd, 800)] = buf[$.checkArrayIndex(n, 24)];
			;(a$ as decimal).nd++
		}
		;(a$ as decimal).dp = (a$ as decimal).nd
		trim(a)
	}

	public Round(nd: number): void {
		const a: decimal | $.VarRef<decimal> | null = this;
		if ((nd < 0) || (nd >= $.pointerValue<decimal>(a).nd)) {
			return
		}
		if (shouldRoundUp(a, nd)) {
			void (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as decimal).RoundUp(nd) : decimal.prototype.RoundUp.call(a, nd))
		} else {
			void (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as decimal).RoundDown(nd) : decimal.prototype.RoundDown.call(a, nd))
		}
	}

	public RoundDown(nd: number): void {
		const a: decimal | $.VarRef<decimal> | null = this;
		const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
		if ((nd < 0) || (nd >= (a$ as decimal).nd)) {
			return
		}
		;(a$ as decimal).nd = nd
		trim(a)
	}

	public RoundUp(nd: number): void {
		const a: decimal | $.VarRef<decimal> | null = this;
		const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
		if ((nd < 0) || (nd >= (a$ as decimal).nd)) {
			return
		}

		// round up
		for (let i = nd - 1; i >= 0; i--) {
			let c = ((a$ as decimal).d)[$.checkArrayIndex(i, 800)]
			if (c < 57) {
				;(a$ as decimal).d[$.checkArrayIndex(i, 800)] = (((a$ as decimal).d[$.checkArrayIndex(i, 800)] + 1) & 0xff);
				;(a$ as decimal).nd = i + 1
				return
			}
		}

		// Number is all 9s.
		// Change to single 1 with adjusted decimal point.
		;(a$ as decimal).d[0] = 49;
		;(a$ as decimal).nd = 1;
		;(a$ as decimal).dp++
	}

	public RoundedInteger(): bigint {
		const a: decimal | $.VarRef<decimal> | null = this;
		const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
		if ((a$ as decimal).dp > 20) {
			return 18446744073709551615n
		}
		let i = 0
		let n = 0n
		for (i = 0; (i < (a$ as decimal).dp) && (i < (a$ as decimal).nd); i++) {
			n = $.uint64Add(($.uint64Mul(n, 10n)), $.uint64($.uint(((((a$ as decimal).d)[$.checkArrayIndex(i, 800)] - 48) & 0xff), 8)))
		}
		for (; i < (a$ as decimal).dp; i++) {
			n = $.uint64Mul(n, 10n)
		}
		if (shouldRoundUp(a, (a$ as decimal).dp)) {
			n = $.uint64Add(n, 1n)
		}
		return n
	}

	public Shift(k: number): void {
		const a: decimal | $.VarRef<decimal> | null = this;
		switch ((true as boolean)) {
			case $.pointerValue<decimal>(a).nd == 0:
			{
				break
			}
			case k > 0:
			{
				while (k > 60) {
					leftShift(a, 60)
					k -= 60
				}
				leftShift(a, $.uint(k, 64))
				break
			}
			case k < 0:
			{
				while (k < -60) {
					rightShift(a, 60)
					k += 60
				}
				rightShift(a, $.uint(-k, 64))
				break
			}
		}
	}

	public String(): string {
		const a: decimal | $.VarRef<decimal> | null = this;
		const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
		let n = 10 + (a$ as decimal).nd
		if ((a$ as decimal).dp > 0) {
			n += (a$ as decimal).dp
		}
		if ((a$ as decimal).dp < 0) {
			n += -(a$ as decimal).dp
		}

		let buf = $.makeSlice<number>(n, undefined, "byte")
		let w = 0
		switch ((true as boolean)) {
			case (a$ as decimal).nd == 0:
			{
				return "0"
				break
			}
			case (a$ as decimal).dp <= 0:
			{
				$.sliceElems(buf!)[$.sliceSlot(buf!, w)] = 48
				w++
				$.sliceElems(buf!)[$.sliceSlot(buf!, w)] = 46
				w++
				w += digitZero($.goSlice(buf, w, w + -(a$ as decimal).dp))
				w += $.copy($.goSlice(buf, w, undefined), $.goSlice($.fieldPart($.pointedPart<decimal>(a), "d"), 0, (a$ as decimal).nd))
				break
			}
			case (a$ as decimal).dp < (a$ as decimal).nd:
			{
				w += $.copy($.goSlice(buf, w, undefined), $.goSlice($.fieldPart($.pointedPart<decimal>(a), "d"), 0, (a$ as decimal).dp))
				$.sliceElems(buf!)[$.sliceSlot(buf!, w)] = 46
				w++
				w += $.copy($.goSlice(buf, w, undefined), $.goSlice($.fieldPart($.pointedPart<decimal>(a), "d"), (a$ as decimal).dp, (a$ as decimal).nd))
				break
			}
			default:
			{
				w += $.copy($.goSlice(buf, w, undefined), $.goSlice($.fieldPart($.pointedPart<decimal>(a), "d"), 0, (a$ as decimal).nd))
				w += digitZero($.goSlice(buf, w, (w + (a$ as decimal).dp) - (a$ as decimal).nd))
				break
			}
		}
		return $.bytesToString($.goSlice(buf, 0, w))
	}

	public floatBits(flt: __goscript_atof.floatInfo | $.VarRef<__goscript_atof.floatInfo> | null): [bigint, boolean] {
		const d: decimal | $.VarRef<decimal> | null = this;
		let b = 0n
		let overflow = false
		const d$: decimal = d == null ? $.pointerTarget<decimal>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<decimal>(d)
		const flt$: __goscript_atof.floatInfo = flt == null ? $.pointerTarget<__goscript_atof.floatInfo>(flt) : (flt as any).__isVarRef === true ? (flt as any).value : (flt as any).__goValue === undefined ? (flt as any) : $.pointerTarget<__goscript_atof.floatInfo>(flt)
		let exp = 0
		let mant = 0n

		// Zero is always a special case.
		out: {
			overflow: {

				// Zero is always a special case.
				if ((d$ as decimal).nd == 0) {
					mant = 0n
					exp = (flt$ as __goscript_atof.floatInfo).bias
					break out
				}

				// Obvious overflow/underflow.
				// These bounds are for 64-bit floats.
				// Will have to change if we want to support 80-bit floats in the future.
				if ((d$ as decimal).dp > 310) {
					break overflow
				}
				if ((d$ as decimal).dp < -330) {
					// zero
					mant = 0n
					exp = (flt$ as __goscript_atof.floatInfo).bias
					break out
				}

				// Scale by powers of two until in range [0.5, 1.0)
				exp = 0
				while ((d$ as decimal).dp > 0) {
					let n = 0
					if ((d$ as decimal).dp >= $.sliceLen(__goscript_atof.powtab)) {
						n = 27
					} else {
						n = $.plainSliceIndex(__goscript_atof.powtab!, (d$ as decimal).dp)
					}
					void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as decimal).Shift(-n) : decimal.prototype.Shift.call(d, -n))
					exp += n
				}
				while (((d$ as decimal).dp < 0) || (((d$ as decimal).dp == 0) && (((d$ as decimal).d)[0] < 53))) {
					let n = 0
					if (-(d$ as decimal).dp >= $.sliceLen(__goscript_atof.powtab)) {
						n = 27
					} else {
						n = $.plainSliceIndex(__goscript_atof.powtab!, -(d$ as decimal).dp)
					}
					void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as decimal).Shift(n) : decimal.prototype.Shift.call(d, n))
					exp -= n
				}

				// Our range is [0.5,1) but floating point range is [1,2).
				exp--

				// Minimum representable exponent is flt.bias+1.
				// If the exponent is smaller, move it up and
				// adjust d accordingly.
				if (exp < ((flt$ as __goscript_atof.floatInfo).bias + 1)) {
					let n = ((flt$ as __goscript_atof.floatInfo).bias + 1) - exp
					void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as decimal).Shift(-n) : decimal.prototype.Shift.call(d, -n))
					exp += n
				}

				if ((exp - (flt$ as __goscript_atof.floatInfo).bias) >= (($.intShl(1, (flt$ as __goscript_atof.floatInfo).expbits)) - 1)) {
					break overflow
				}

				// Extract 1+flt.mantbits bits.
				void (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as decimal).Shift($.int($.wideUintAdd(1, (flt$ as __goscript_atof.floatInfo).mantbits))) : decimal.prototype.Shift.call(d, $.int($.wideUintAdd(1, (flt$ as __goscript_atof.floatInfo).mantbits))))
				mant = (d !== null && (d as any).__isVarRef !== true && (d as any).__goValue === undefined ? ((d as any) as decimal).RoundedInteger() : decimal.prototype.RoundedInteger.call(d))

				// Rounding might have added a bit; shift down.
				if (mant == ($.uint64Shl(2n, (flt$ as __goscript_atof.floatInfo).mantbits))) {
					mant = $.uint64Shr(mant, 1n)
					exp++
					if ((exp - (flt$ as __goscript_atof.floatInfo).bias) >= (($.intShl(1, (flt$ as __goscript_atof.floatInfo).expbits)) - 1)) {
						break overflow
					}
				}

				// Denormalized?
				if (($.uint64And(mant, ($.uint64Bit((flt$ as __goscript_atof.floatInfo).mantbits)))) == 0n) {
					exp = (flt$ as __goscript_atof.floatInfo).bias
				}
				break out
			}
			// ±Inf
			mant = 0n
			exp = (($.intShl(1, (flt$ as __goscript_atof.floatInfo).expbits)) - 1) + (flt$ as __goscript_atof.floatInfo).bias
			overflow = true
		}
		let bits = $.uint64And(mant, ($.uint64Sub(($.uint64Bit((flt$ as __goscript_atof.floatInfo).mantbits)), 1n)))
		bits = $.uint64Or(bits, $.uint64Shl($.uint64($.intAnd((exp - (flt$ as __goscript_atof.floatInfo).bias), (($.intShl(1, (flt$ as __goscript_atof.floatInfo).expbits)) - 1))), (flt$ as __goscript_atof.floatInfo).mantbits))
		if ((d$ as decimal).neg) {
			bits = $.uint64Or(bits, $.uint64Shl(($.uint64Bit((flt$ as __goscript_atof.floatInfo).mantbits)), (flt$ as __goscript_atof.floatInfo).expbits))
		}
		return [bits, overflow]
	}

	public ["set"](s: string): boolean {
		const b: decimal | $.VarRef<decimal> | null = this;
		let ok = false
		const b$: decimal = b == null ? $.pointerTarget<decimal>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<decimal>(b)
		let i = 0;
		;(b$ as decimal).neg = false;
		;(b$ as decimal).trunc = false

		// optional sign
		if (i >= $.stringLen(s)) {
			return ok
		}
		switch ($.indexString(s, i)) {
			case 43:
			{
				i++
				break
			}
			case 45:
			{
				i++;
				;(b$ as decimal).neg = true
				break
			}
		}

		// digits
		let sawdot = false
		let sawdigits = false
		for (; i < $.stringLen(s); i++) {
			switch ((true as boolean)) {
				case $.indexString(s, i) == 95:
				{
					continue
					break
				}
				case $.indexString(s, i) == 46:
				{
					if (sawdot) {
						return ok
					}
					sawdot = true;
					;(b$ as decimal).dp = (b$ as decimal).nd
					continue
					break
				}
				case (48 <= $.indexString(s, i)) && ($.indexString(s, i) <= 57):
				{
					sawdigits = true
					if (($.indexString(s, i) == 48) && ((b$ as decimal).nd == 0)) {
						;(b$ as decimal).dp--
						continue
					}
					if ((b$ as decimal).nd < 800) {
						;(b$ as decimal).d[$.checkArrayIndex((b$ as decimal).nd, 800)] = $.indexString(s, i);
						;(b$ as decimal).nd++
					} else {
						if ($.indexString(s, i) != 48) {
							;(b$ as decimal).trunc = true
						}
					}
					continue
					break
				}
			}
			break
		}
		if (!sawdigits) {
			return ok
		}
		if (!sawdot) {
			;(b$ as decimal).dp = (b$ as decimal).nd
		}

		// optional exponent moves decimal point.
		// if we read a very large, very long number,
		// just be sure to move the decimal point by
		// a lot (say, 100000).  it doesn't matter if it's
		// not the exact number.
		if ((i < $.stringLen(s)) && (__goscript_atoi.lower($.indexString(s, i)) == 101)) {
			i++
			if (i >= $.stringLen(s)) {
				return ok
			}
			let esign = 1
			switch ($.indexString(s, i)) {
				case 43:
				{
					i++
					break
				}
				case 45:
				{
					i++
					esign = -1
					break
				}
			}
			if (((i >= $.stringLen(s)) || ($.indexString(s, i) < 48)) || ($.indexString(s, i) > 57)) {
				return ok
			}
			let e = 0
			for (; (i < $.stringLen(s)) && (((48 <= $.indexString(s, i)) && ($.indexString(s, i) <= 57)) || ($.indexString(s, i) == 95)); i++) {
				if ($.indexString(s, i) == 95) {
					// readFloat already checked underscores
					continue
				}
				if (e < 10000) {
					e = ((e * 10) + $.indexString(s, i)) - 48
				}
			}
			;(b$ as decimal).dp += e * esign
		}

		if (i != $.stringLen(s)) {
			return ok
		}

		ok = true
		return ok
	}

	static __typeInfo = $.registerStructType(
		"strconv·f5y6by.decimal",
		() => new decimal(),
		() => [{ name: "Assign", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Round", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "RoundDown", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "RoundUp", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "RoundedInteger", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint64") }], pointerReceiver: true }, { name: "Shift", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "floatBits", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("uint64") }, { type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "set", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		decimal,
		() => [{ name: "d", key: "d", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 800) }, { name: "nd", key: "nd", type: /* @__PURE__ */ $.basicType("int") }, { name: "dp", key: "dp", type: /* @__PURE__ */ $.basicType("int") }, { name: "neg", key: "neg", type: /* @__PURE__ */ $.basicType("bool") }, { name: "trunc", key: "trunc", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export class leftCheat {
	public declare delta: number

	public declare cutoff: string

	constructor(__goscriptValue?: boolean, delta$?: number, cutoff$?: string) {
		this.delta = delta$ ?? 0
		this.cutoff = cutoff$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): leftCheat {
		return new leftCheat(true, this.delta, this.cutoff)
	}

	public __goscriptAssign(source: leftCheat): this {
		this.delta = source.delta
		this.cutoff = source.cutoff
		return this
	}

	static __typeInfo = $.registerStructType(
		"strconv·f5y6by.leftCheat",
		() => new leftCheat(),
		[],
		leftCheat,
		() => [{ name: "delta", key: "delta", type: /* @__PURE__ */ $.basicType("int") }, { name: "cutoff", key: "cutoff", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export const uintSize: number = 64

export const maxShift: number = 60

export function digitZero(dst: $.Slice<number>): number {
	for (let __goscriptRangeTarget0 = dst, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		;(__goscriptRangeWindow0.backing as any[])[__goscriptRangeWindow0.offset + i] = 48
	}
	return $.sliceLen(dst)
}

export function trim(a: decimal | $.VarRef<decimal> | null): void {
	const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
	while (((a$ as decimal).nd > 0) && (((a$ as decimal).d)[$.checkArrayIndex((a$ as decimal).nd - 1, 800)] == 48)) {
		;(a$ as decimal).nd--
	}
	if ((a$ as decimal).nd == 0) {
		;(a$ as decimal).dp = 0
	}
}

export function rightShift(a: decimal | $.VarRef<decimal> | null, k: number): void {
	const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
	let r = 0
	let w = 0

	// Pick up enough leading digits to cover first shift.
	let n = 0
	for (; ($.wideUintShr(n, k)) == 0; r++) {
		if (r >= (a$ as decimal).nd) {
			if (n == 0) {
				// a == 0; shouldn't get here, but handle anyway.
				;(a$ as decimal).nd = 0
				return
			}
			while (($.wideUintShr(n, k)) == 0) {
				n = $.wideUintMul(n, 10)
				r++
			}
			break
		}
		let c = ((a$ as decimal).d)[$.checkArrayIndex(r, 800)]
		n = $.wideUintSub(($.wideUintAdd(($.wideUintMul(n, 10)), c)), 48)
	}
	;(a$ as decimal).dp -= r - 1

	let mask: number = $.wideUintSub(($.uint($.uint64Bit(k), 64)), 1)

	// Pick up a digit, put down a digit.
	for (; r < (a$ as decimal).nd; r++) {
		let c = ((a$ as decimal).d)[$.checkArrayIndex(r, 800)]
		let dig = $.wideUintShr(n, k)
		n = $.wideUintAnd(n, mask);
		;(a$ as decimal).d[$.checkArrayIndex(w, 800)] = $.uint($.wideUintAdd(dig, 48), 8)
		w++
		n = $.wideUintSub(($.wideUintAdd(($.wideUintMul(n, 10)), c)), 48)
	}

	// Put down extra digits.
	while (n > 0) {
		let dig = $.wideUintShr(n, k)
		n = $.wideUintAnd(n, mask)
		if (w < 800) {
			;(a$ as decimal).d[$.checkArrayIndex(w, 800)] = $.uint($.wideUintAdd(dig, 48), 8)
			w++
		} else {
			if (dig > 0) {
				;(a$ as decimal).trunc = true
			}
		}
		n = $.wideUintMul(n, 10)
	}

	;(a$ as decimal).nd = w
	trim(a)
}

export let leftcheats: $.Slice<leftCheat> = $.arrayToSlice<leftCheat>([new leftCheat(true, 0, ""), new leftCheat(true, 1, "5"), new leftCheat(true, 1, "25"), new leftCheat(true, 1, "125"), new leftCheat(true, 2, "625"), new leftCheat(true, 2, "3125"), new leftCheat(true, 2, "15625"), new leftCheat(true, 3, "78125"), new leftCheat(true, 3, "390625"), new leftCheat(true, 3, "1953125"), new leftCheat(true, 4, "9765625"), new leftCheat(true, 4, "48828125"), new leftCheat(true, 4, "244140625"), new leftCheat(true, 4, "1220703125"), new leftCheat(true, 5, "6103515625"), new leftCheat(true, 5, "30517578125"), new leftCheat(true, 5, "152587890625"), new leftCheat(true, 6, "762939453125"), new leftCheat(true, 6, "3814697265625"), new leftCheat(true, 6, "19073486328125"), new leftCheat(true, 7, "95367431640625"), new leftCheat(true, 7, "476837158203125"), new leftCheat(true, 7, "2384185791015625"), new leftCheat(true, 7, "11920928955078125"), new leftCheat(true, 8, "59604644775390625"), new leftCheat(true, 8, "298023223876953125"), new leftCheat(true, 8, "1490116119384765625"), new leftCheat(true, 9, "7450580596923828125"), new leftCheat(true, 9, "37252902984619140625"), new leftCheat(true, 9, "186264514923095703125"), new leftCheat(true, 10, "931322574615478515625"), new leftCheat(true, 10, "4656612873077392578125"), new leftCheat(true, 10, "23283064365386962890625"), new leftCheat(true, 10, "116415321826934814453125"), new leftCheat(true, 11, "582076609134674072265625"), new leftCheat(true, 11, "2910383045673370361328125"), new leftCheat(true, 11, "14551915228366851806640625"), new leftCheat(true, 12, "72759576141834259033203125"), new leftCheat(true, 12, "363797880709171295166015625"), new leftCheat(true, 12, "1818989403545856475830078125"), new leftCheat(true, 13, "9094947017729282379150390625"), new leftCheat(true, 13, "45474735088646411895751953125"), new leftCheat(true, 13, "227373675443232059478759765625"), new leftCheat(true, 13, "1136868377216160297393798828125"), new leftCheat(true, 14, "5684341886080801486968994140625"), new leftCheat(true, 14, "28421709430404007434844970703125"), new leftCheat(true, 14, "142108547152020037174224853515625"), new leftCheat(true, 15, "710542735760100185871124267578125"), new leftCheat(true, 15, "3552713678800500929355621337890625"), new leftCheat(true, 15, "17763568394002504646778106689453125"), new leftCheat(true, 16, "88817841970012523233890533447265625"), new leftCheat(true, 16, "444089209850062616169452667236328125"), new leftCheat(true, 16, "2220446049250313080847263336181640625"), new leftCheat(true, 16, "11102230246251565404236316680908203125"), new leftCheat(true, 17, "55511151231257827021181583404541015625"), new leftCheat(true, 17, "277555756156289135105907917022705078125"), new leftCheat(true, 17, "1387778780781445675529539585113525390625"), new leftCheat(true, 18, "6938893903907228377647697925567626953125"), new leftCheat(true, 18, "34694469519536141888238489627838134765625"), new leftCheat(true, 18, "173472347597680709441192448139190673828125"), new leftCheat(true, 19, "867361737988403547205962240695953369140625")])

export function __goscript_set_leftcheats(__goscriptValue: $.Slice<leftCheat>): void {
	leftcheats = __goscriptValue
}

export function prefixIsLessThan(b: $.Slice<number>, s: string): boolean {
	for (let __goscriptSliceWindow0 = $.sliceRange(b), i = 0; i < $.stringLen(s); i++) {
		if (i >= __goscriptSliceWindow0.length) {
			return true
		}
		if (((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as number) != $.indexString(s, i)) {
			return ((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as number) < $.indexString(s, i)
		}
	}
	return false
}

export function leftShift(a: decimal | $.VarRef<decimal> | null, k: number): void {
	const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
	let delta = $.plainSliceIndex(leftcheats!, k).delta
	if (prefixIsLessThan($.goSlice($.fieldPart($.pointedPart<decimal>(a), "d"), 0, (a$ as decimal).nd), $.plainSliceIndex(leftcheats!, k).cutoff)) {
		delta--
	}

	let r = (a$ as decimal).nd
	let w = (a$ as decimal).nd + delta

	// Pick up a digit, put down a digit.
	let n = 0
	for (r--; r >= 0; r--) {
		n = $.wideUintAdd(n, $.wideUintShl(($.wideUintSub(((a$ as decimal).d)[$.checkArrayIndex(r, 800)], 48)), k))
		let quo: number = $.wideUintDiv(n, 10)
		let rem = $.wideUintSub(n, ($.wideUintMul(10, quo)))
		w--
		if (w < 800) {
			;(a$ as decimal).d[$.checkArrayIndex(w, 800)] = $.uint($.wideUintAdd(rem, 48), 8)
		} else {
			if (rem != 0) {
				;(a$ as decimal).trunc = true
			}
		}
		n = quo
	}

	// Put down extra digits.
	while (n > 0) {
		let quo: number = $.wideUintDiv(n, 10)
		let rem = $.wideUintSub(n, ($.wideUintMul(10, quo)))
		w--
		if (w < 800) {
			;(a$ as decimal).d[$.checkArrayIndex(w, 800)] = $.uint($.wideUintAdd(rem, 48), 8)
		} else {
			if (rem != 0) {
				;(a$ as decimal).trunc = true
			}
		}
		n = quo
	}

	;(a$ as decimal).nd += delta
	if ((a$ as decimal).nd >= 800) {
		;(a$ as decimal).nd = 800
	}
	;(a$ as decimal).dp += delta
	trim(a)
}

export function shouldRoundUp(a: decimal | $.VarRef<decimal> | null, nd: number): boolean {
	const a$: decimal = a == null ? $.pointerTarget<decimal>(a) : (a as any).__isVarRef === true ? (a as any).value : (a as any).__goValue === undefined ? (a as any) : $.pointerTarget<decimal>(a)
	if ((nd < 0) || (nd >= (a$ as decimal).nd)) {
		return false
	}
	if ((((a$ as decimal).d)[$.checkArrayIndex(nd, 800)] == 53) && ((nd + 1) == (a$ as decimal).nd)) {
		// if we truncated, a little higher than what's recorded - always round up
		if ((a$ as decimal).trunc) {
			return true
		}
		return (nd > 0) && ($.uint(((((((a$ as decimal).d)[$.checkArrayIndex(nd - 1, 800)] - 48) & 0xff)) % 2), 8) != 0)
	}
	// not halfway - digit tells all
	return ((a$ as decimal).d)[$.checkArrayIndex(nd, 800)] >= 53
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 800))
}
