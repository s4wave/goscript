// Generated file based on math_accuracy.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"

export async function main(): globalThis.Promise<void> {
	// The special functions are accurate to nearly every digit.
	let functions = $.arrayToSlice<{"name": string, "f": ((_p0: number) => number | globalThis.Promise<number>) | null}>([$.anonymousStructValue({name: "Erf", f: math.Erf}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Erfc", f: math.Erfc}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Erfinv", f: math.Erfinv}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Gamma", f: math.Gamma}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "J0", f: math.J0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "J1", f: math.J1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Y0", f: math.Y0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Y1", f: math.Y1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Jn", f: $.functionValue((x: number): number => {
		return math.Jn(3, x)
	}, __goscriptStatic0())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Yn", f: $.functionValue((x: number): number => {
		return math.Yn(2, x)
	}, __goscriptStatic0())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] }), $.anonymousStructValue({name: "Lgamma", f: $.functionValue((x: number): number => {
		let [y, sign] = math.Lgamma(x)
		return y * sign
	}, __goscriptStatic0())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" }), /* @__PURE__ */ $.structField("f", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/math_accuracy" })] })])
	for (let __goscriptRangeTarget1 = functions, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let fn = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as {"name": string, "f": ((_p0: number) => number | globalThis.Promise<number>) | null})))
		for (let __goscriptRangeTarget0 = ($.typedSliceOf(Float64Array, [0.1, 0.5, 0.9, 1.5, 3.7, 20.3, 143.7]) as $.Slice<number>), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let x = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number)
			fmt.Printf("%s(%v) = %.12g\n", fn.name, $.basicInterfaceValue(x, "float64"), $.basicInterfaceValue((fn.f!(x) as number), "float64"))
		}
	}

	// Halves round away from zero, and a zero keeps the sign.
	fmt.Println($.basicInterfaceValue(math.Round(-0.5), "float64"), $.basicInterfaceValue(math.Round(-2.5), "float64"), $.basicInterfaceValue(math.Round(2.5), "float64"), $.basicInterfaceValue(math.Round(-0.2), "float64"), $.basicInterfaceValue(math.Round(0.49999999999999994), "float64"))
	fmt.Println($.basicInterfaceValue(math.Remainder(-8, 2), "float64"), $.basicInterfaceValue(math.Remainder(5, 3), "float64"), $.basicInterfaceValue(math.Remainder(5, 2), "float64"), $.basicInterfaceValue(math.Remainder(1e300, 3), "float64"))
	fmt.Println(...(() => { const __goscriptTupleArg0 = math.Modf(-3); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "float64"), $.basicInterfaceValue(__goscriptTupleArg0[1], "float64")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg1 = math.Modf(-3.25); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "float64"), $.basicInterfaceValue(__goscriptTupleArg1[1], "float64")] as [any, any] })())

	// The ends of the range of a float64.
	fmt.Println(...(() => { const __goscriptTupleArg2 = math.Frexp(math.MaxFloat64); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "float64"), $.basicInterfaceValue(__goscriptTupleArg2[1], "int")] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg3 = math.Frexp(math.SmallestNonzeroFloat64); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "float64"), $.basicInterfaceValue(__goscriptTupleArg3[1], "int")] as [any, any] })())
	fmt.Println($.basicInterfaceValue(math.Ldexp(1, -1074), "float64"), $.basicInterfaceValue(math.Ldexp(0.75, -1073), "float64"), $.basicInterfaceValue(math.Ldexp(math.SmallestNonzeroFloat64, 2000), "float64"), $.basicInterfaceValue(math.Ldexp(1, 1024), "float64"))
	fmt.Println($.basicInterfaceValue(math.Logb(math.MaxFloat64), "float64"), $.basicInterfaceValue(math.Ilogb(5e-324), "int"), $.basicInterfaceValue(math.Logb(math.NaN()), "float64"))

	// Infinities and NaN.
	let inf = math.Inf(1)
	let nan = math.NaN()
	fmt.Println($.basicInterfaceValue(math.Max(inf, nan), "float64"), $.basicInterfaceValue(math.Min(nan, -inf), "float64"), $.basicInterfaceValue(math.Max(1, nan), "float64"), $.basicInterfaceValue(math.Pow(-1, inf), "float64"), $.basicInterfaceValue(math.Pow(-1, nan), "float64"))

	// A fused multiply and add rounds once.
	let x = 1 + math.Pow(2, -30)
	fmt.Println($.basicInterfaceValue(math.FMA(x, x, -x * x), "float64"), $.basicInterfaceValue(math.FMA(0.1, 10, -1), "float64"), $.basicInterfaceValue(math.FMA(1e300, 1e300, math.Inf(-1)), "float64"))

	// A constant expression is exact, and only its value rounds.
	fmt.Println($.basicInterfaceValue(0.3, "float64"), $.basicInterfaceValue(0.3, "float64"), $.basicInterfaceValue(0.30000001192092896, "float32"), $.basicInterfaceValue(1, "float64"))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("float64")], results: [/* @__PURE__ */ $.basicType("float64")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
