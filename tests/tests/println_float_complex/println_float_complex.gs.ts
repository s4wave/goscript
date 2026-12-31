// Generated file based on println_float_complex.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type celsius = number

export type ratio = number

export type wave = $.Complex

export type _number = any

$.registerInterfaceType(
	"main.number",
	null,
	[]
);

export class box {
	public declare value: any

	constructor(__goscriptValue?: boolean, value$?: any) {
		this.value = value$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return $.copyGenericInstance(this, new box(true, this.value))
	}

	public __goscriptAssign(source: box): this {
		this.value = $.assignFieldValue(this.value, source.value)
		return this
	}

	public async show(__typeArgs: $.GenericTypeArgs | undefined): globalThis.Promise<void> {
		const b: box | $.VarRef<box> | null = this;
		await $.println("box", $.printGeneric(__typeArgs, "T", $.pointerValue<box>(b).value))
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		() => [{ name: "show", args: [], returns: [], pointerReceiver: true }],
		box,
		() => [{ name: "value", key: "value", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export async function show(__typeArgs: $.GenericTypeArgs | undefined, v: any): globalThis.Promise<void> {
	await $.println("generic", $.printGeneric(__typeArgs, "T", v))
}

export async function showAny(__typeArgs: $.GenericTypeArgs | undefined, v: any): globalThis.Promise<void> {
	await $.println("any", $.printGeneric(__typeArgs, "T", $.copyElement(v)))
}

export async function integers(__typeArgs: $.GenericTypeArgs | undefined, v: any): globalThis.Promise<void> {
	await $.println("integers", v)
}

export function pair(): [number, number] {
	return [1000000, 1000000]
}

export function triple(): [number, string, $.Complex] {
	return [0.10000000149011612, "s", $.complex64($.complex(0, 0.10000000149011612))]
}

export function zero(): number {
	return 0
}

export async function main(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	// Special values.
	let z = zero()
	let inf = 1 / z
	await $.println("zero", $.printNumber(z, "float64"), "negative", $.printNumber(-z, "float64"), "inf", $.printNumber(inf, "float64"), $.printNumber(-inf, "float64"), "nan", $.printNumber(inf - inf, "float64"))
	await $.println("float32", $.printNumber(globalThis.Math.fround(z), "float32"), $.printNumber(globalThis.Math.fround(-z), "float32"), $.printNumber(globalThis.Math.fround(inf), "float32"), $.printNumber(globalThis.Math.fround(-inf), "float32"), $.printNumber(globalThis.Math.fround((inf - inf)), "float32"))

	// The exponent starts at 1e+06 and below 1e-4.
	for (let __goscriptRangeTarget0 = ($.typedSliceOf(Float64Array, [1, -1, 1.5, 0.1, 100, 99999, 100000, 123456, 999999, 999999.5, 1000000, 1234567, 12345678.9, 1e20, 1e21, 1e22, 0.001, 0.0001, 0.00012345, 0.00001, 1e-7, 0.3333333333333333, 0.6666666666666666, 3.141592653589793, 1e100, 1e-100, 1.7976931348623157e308, 2.2250738585072014e-308, 5e-324, $.int64ToNumber(1099511627776n), 9007199254740993]) as $.Slice<number>), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		await $.println($.printNumber(f, "float64"), $.printNumber(-f, "float64"), $.printNumber(globalThis.Math.fround(f), "float32"), $.printNumber($.complex(f, -f), "complex128"), $.printNumber($.complex64($.complex64($.complex(-f, f))), "complex64"))
	}

	// Values that round in a float32.
	await $.println($.printNumber(0.10000000149011612, "float32"), $.printNumber(1.6777216e+07, "float32"), $.printNumber(3.4028234663852886e+38, "float32"), $.printNumber(1.401298464324817e-45, "float32"), $.printNumber(0.3333333432674408, "float32"))
	await $.println($.printNumber(1.37378325e+06, "float32"), $.printNumber(1.37378375e+06, "float32"), $.printNumber(63200.5625, "float32"), $.printNumber(217280.125, "float32"))
	let f32 = 0.10000000149011612
	await $.println($.printNumber(f32, "float32"), $.printNumber(f32, "float64"), $.printNumber(globalThis.Math.fround(f32 * 3), "float32"), $.printNumber(globalThis.Math.fround(f32 + 0.20000000298023224), "float32"))

	// Complex numbers with special parts.
	let c = $.complex(1, 2)
	await $.println($.printNumber(c, "complex128"), $.printNumber($.complexNeg(c), "complex128"), $.printNumber($.complexMul(c, c), "complex128"), $.printNumber($.complex64($.complex64(c)), "complex64"))
	await $.println($.printNumber($.complex(inf, -inf), "complex128"), $.printNumber($.complex(-z, -z), "complex128"), $.printNumber($.complex(inf - inf, inf - inf), "complex128"), $.printNumber($.complex(z, inf), "complex128"))

	// Constants, expressions and conversions.
	await $.println($.printNumber(1.0, "float64"), $.printNumber(2.5, "float64"), $.printNumber(1e3, "float64"), $.printNumber(1e6, "float64"), $.printNumber(1e-9, "float64"), $.printNumber($.complex(3, 4), "complex128"), $.printNumber($.complex(0, 2), "complex128"), $.printNumber(0.25, "float32"), $.printNumber(3.5, "float64"))
	await $.println($.printNumber(7, "float64"), $.printNumber((1099511627776), "float64"), $.printNumber($.real(c), "float64"), $.printNumber($.imag(c) * 1e10, "float64"))
	const big: number = 4611686018427387904
	await $.println($.printNumber(4611686018427387904, "float64"), $.printNumber(4.611686018427388e+18, "float32"))

	// Named types.
	await $.println($.printNumber(36.6, "float64"), $.printNumber(4e9, "float64"), $.printNumber(0.699999988079071, "float32"), $.printNumber(c, "complex128"))

	// Values in structs, slices, maps and pointers.
	let s = $.anonymousStructValue({f: 1e9}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("f", /* @__PURE__ */ $.basicType("float64"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/println_float_complex" })] })
	let p = $.fieldRef(s, "f")
	await $.println($.printNumber($.typedSliceIndex(($.typedSliceOf(Float64Array, [1e8]) as $.Slice<number>)!, 0), "float64"), $.printNumber($.mapGet<string, number, number>($.makeMap<string, number>([["k", 0.30000001192092896]]), "k", 0)[0], "float32"), $.printNumber(s.f, "float64"), $.printNumber($.pointerValue<number>(p), "float64"))

	// Integers beside floats keep their text.
	await $.println(1000000, $.printNumber(1e6, "float64"), 1099511627776n, 9223372036854775808n, "text", true, 97)

	// A type argument chooses the text of a type parameter.
	await show(__goscriptStatic0(), 1000000)
	await show(__goscriptStatic1(), 1000000n)
	await show(__goscriptStatic2(), 1e6)
	await show(__goscriptStatic3(), 0.10000000149011612)
	await show(__goscriptStatic4(), $.complex64($.complex(1e+07, 0)))
	await show(__goscriptStatic5(), c)
	await showAny(__goscriptStatic2(), 1e7)
	await showAny(__goscriptStatic0(), 10000000)
	await showAny(__goscriptStatic6(), "text")
	await showAny(__goscriptStatic7(), 1e7)
	await integers(__goscriptStatic0(), 1000000)
	await box.prototype.show.call(($.genericInstance(new box(false, 1e6), __goscriptStatic8)), __goscriptStatic2())
	await box.prototype.show.call(($.genericInstance(new box(false, 1000000), __goscriptStatic9)), __goscriptStatic0())

	// The results of a call.
	await $.println(...$.printNumbers(pair(), ["", "float64"]))
	await $.println(...$.printNumbers(triple(), ["float32", "", "complex64"]))

	// The print builtin, deferred calls and calls in goroutines.
	await $.print($.printNumber(1.5, "float64"), $.printNumber(1e6, "float64"), $.printNumber($.complex(0, 2), "complex128"), " ", 1, "\n")
	let done = $.makeChannel<boolean>(0, false, "both")
	$.go(async () => {
		await using __defer = new $.AsyncDisposableStack()
		const __goscriptDeferArg0 = done
		__defer.defer(() => { __goscriptDeferArg0.close() })
		const __goscriptDeferArg1 = f32
		const __goscriptDeferArg2 = c
		__defer.defer(async () => { await $.println("deferred", $.printNumber(1e6, "float64"), $.printNumber(__goscriptDeferArg1, "float32"), $.printNumber(__goscriptDeferArg2, "complex128")) })
	})
	await $.chanRecv(done)
	let x = 1e6
	const __goscriptDeferArg3 = x
	__defer.defer(async () => { await $.println("argument at defer", $.printNumber(__goscriptDeferArg3, "float64")) })
	x = 2
	await $.println("last", $.printNumber(x, "float64"))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64", "main.celsius"), zero: () => 0 }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ([{show: (receiver: any) => (box.prototype.show as any).call($.pointerValueOrNil(receiver), __goscriptStatic2())}, [$.methodSignature("show", [], [], true, false)]])
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ([{show: (receiver: any) => (box.prototype.show as any).call($.pointerValueOrNil(receiver), __goscriptStatic0())}, [$.methodSignature("show", [], [], true, false)]])
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
