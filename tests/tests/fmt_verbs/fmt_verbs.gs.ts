// Generated file based on fmt_verbs.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as math from "@goscript/math/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/io/index.js"
import "@goscript/time/index.js"

export type text = string

export type count = number

$.registerNamedValueType(
	"main.count",
	{String: (receiver: any) => (count_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.count",
	{String: (receiver: any) => (count_String as any)($.pointerValue(receiver))},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

export type format = number

$.registerNamedValueType(
	"main.format",
	{Format: (receiver: any, ...args: any[]) => (format_Format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Format", [["f", "fmt.State"], ["verb", /* @__PURE__ */ $.basicType("int32")]])]
);

$.registerNamedValueType(
	"*main.format",
	{Format: (receiver: any, ...args: any[]) => (format_Format as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Format", [["f", "fmt.State"], ["verb", /* @__PURE__ */ $.basicType("int32")]])]
);

export class point {
	public declare X: number

	public declare y: number

	public declare Tags: $.Slice<string>

	public declare Any: any

	public declare next: point | $.VarRef<point> | null

	constructor(__goscriptValue?: boolean, X$?: number, y$?: number, Tags$?: $.Slice<string>, Any$?: any, next$?: point | $.VarRef<point> | null) {
		this.X = X$ ?? 0
		this.y = y$ ?? 0
		this.Tags = Tags$ ?? (null! as $.Slice<string>)
		this.Any = Any$ ?? (null! as any)
		this.next = next$ ?? (null! as point | $.VarRef<point> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.X, this.y, this.Tags, this.Any, this.next)
	}

	public __goscriptAssign(source: point): this {
		this.X = source.X
		this.y = source.y
		this.Tags = source.Tags
		this.Any = $.assignFieldValue(this.Any, source.Any)
		this.next = source.next
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		[],
		point,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("int") }, { name: "Tags", key: "Tags", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { name: "Any", key: "Any", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "next", key: "next", type: /* @__PURE__ */ $.pointerType("main.point") }]
	)
}

export class failure {
	public declare code: number

	constructor(__goscriptValue?: boolean, code$?: number) {
		this.code = code$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): failure {
		return new failure(true, this.code)
	}

	public __goscriptAssign(source: failure): this {
		this.code = source.code
		return this
	}

	public Error(): string {
		const f: failure | $.VarRef<failure> | null = this;
		return (fmt.Sprintf("failure %d", $.basicInterfaceValue($.pointerValue<failure>(f).code, "int")) as string)
	}

	static __typeInfo = $.registerStructType(
		"main.failure",
		() => new failure(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }],
		failure,
		() => [{ name: "code", key: "code", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class syntax {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): syntax {
		return new syntax(true)
	}

	public __goscriptAssign(source: syntax): this {
		return this
	}

	public GoString(): string {
		return "syntax!"
	}

	static __typeInfo = $.registerStructType(
		"main.syntax",
		() => new syntax(),
		() => [{ name: "GoString", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		syntax
	)
}

export class broken {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): broken {
		return new broken(true)
	}

	public __goscriptAssign(source: broken): this {
		return this
	}

	public String(): string {
		$.panic("no text")
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"main.broken",
		() => new broken(),
		() => [{ name: "String", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		broken
	)
}

export class wrapper {
	public declare Shown: count

	public declare hidden: count

	public declare Err: $.GoError

	public declare Time: time.Duration

	constructor(__goscriptValue?: boolean, Shown$?: count, hidden$?: count, Err$?: $.GoError, Time$?: time.Duration) {
		this.Shown = Shown$ ?? 0
		this.hidden = hidden$ ?? 0
		this.Err = Err$ ?? (null! as $.GoError)
		this.Time = Time$ ?? 0n
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): wrapper {
		return new wrapper(true, this.Shown, this.hidden, this.Err, this.Time)
	}

	public __goscriptAssign(source: wrapper): this {
		this.Shown = source.Shown
		this.hidden = source.hidden
		this.Err = $.assignFieldValue(this.Err, source.Err)
		this.Time = source.Time
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.wrapper",
		() => new wrapper(),
		[],
		wrapper,
		() => [{ name: "Shown", key: "Shown", type: /* @__PURE__ */ $.basicType("int", "main.count") }, { name: "hidden", key: "hidden", type: /* @__PURE__ */ $.basicType("int", "main.count") }, { name: "Err", key: "Err", type: "error" }, { name: "Time", key: "Time", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }]
	)
}

export function count_String(c: count): string {
	return (fmt.Sprintf("count<%d>", $.basicInterfaceValue(c, "int")) as string)
}

export function format_Format(recv: format, f: fmt.State | null, verb: number): void {
	let [width, hasWidth] = ((f !== null && (f as any).__isVarRef !== true && ((f as any).__goValue === undefined || (f as any).__goType?.charCodeAt(0) !== 42) ? (f as Exclude<fmt.State, null>) : $.pointerValue<Exclude<fmt.State, null>>(f)).Width() as [number, boolean])
	let [precision, hasPrecision] = ((f !== null && (f as any).__isVarRef !== true && ((f as any).__goValue === undefined || (f as any).__goType?.charCodeAt(0) !== 42) ? (f as Exclude<fmt.State, null>) : $.pointerValue<Exclude<fmt.State, null>>(f)).Precision() as [number, boolean])
	fmt.Fprintf($.pointerValueOrNil((f as io.Writer | null))!, "[%c %d %v %d %v %v]", $.basicInterfaceValue(verb, "int32"), $.basicInterfaceValue(width, "int"), hasWidth, $.basicInterfaceValue(precision, "int"), hasPrecision, ((f !== null && (f as any).__isVarRef !== true && ((f as any).__goValue === undefined || (f as any).__goType?.charCodeAt(0) !== 42) ? (f as Exclude<fmt.State, null>) : $.pointerValue<Exclude<fmt.State, null>>(f)).Flag(43) as boolean))
}

export async function main(): globalThis.Promise<void> {
	let p = $.functionValue((format: string, args: $.Slice<any>) => {
		fmt.Printf("%q => " + format + "\n", ...($.appendSlice($.arrayToSlice<any>([format]), args, $.appendZeros.nil) ?? []))
	}, __goscriptStatic0())

	// Go syntax and field names.
	let value = $.varRef(new point(true, 1, 2, $.arrayToSlice<string>(["a"]), $.basicInterfaceValue(3.5, "float64"), null))
	p("%v", $.arrayToSlice<any>([$.structInterfaceValue((value.value).clone(), "main.point", "main.point")]))
	p("%+v", $.arrayToSlice<any>([$.interfaceValue(value, "*main.point", /* @__PURE__ */ $.pointerType("main.point"))]))
	p("%#v", $.arrayToSlice<any>([$.structInterfaceValue((value.value).clone(), "main.point", "main.point")]))
	p("%#v", $.arrayToSlice<any>([$.interfaceValue($.arrayToSlice<any>([null, $.basicInterfaceValue(1, "int"), "s", $.basicInterfaceValue(3, "uint8"), $.basicInterfaceValue(1.0, "float64"), $.interfaceValue(new Uint8Array([1]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.namedValueInterfaceValue<any>("t", "main.text", {}, /* @__PURE__ */ $.basicType("string", "main.text")), $.interfaceValue($.makeMap<string, boolean>([["k", true]]), "map[string]bool", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool")))]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))]))
	p("%#v", $.arrayToSlice<any>([$.interfaceValue($.anonymousStructValue({A: (null as any), B: (null as $.VarRef<number> | null)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [1], 16, true)] }), "struct{A any; B *int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [1], 16, true)] })]))
	p("%#v %#v %#v", $.arrayToSlice<any>([$.interfaceValue(new Uint8Array([1, 2]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(null, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), {}]))
	p("%T %T %T %T", $.arrayToSlice<any>([$.structInterfaceValue((value.value).clone(), "main.point", "main.point"), $.interfaceValue(value, "*main.point", /* @__PURE__ */ $.pointerType("main.point")), $.interfaceValue($.anonymousStructValue({A: (0 as number)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), "struct{A int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), $.interfaceValue($.functionValue((_p0: number, _p1: $.Slice<string>): [number, $.GoError] => {
		return [0, null]
	}, __goscriptStatic1()), "func(int, ...string) (int, error)", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], results: [/* @__PURE__ */ $.basicType("int"), "error"], isVariadic: true } as $.FunctionTypeInfo))]))

	// Verbs, flags, widths and precisions.
	p("%O %#o %#b %x %X % x %#x %# X", $.arrayToSlice<any>([$.basicInterfaceValue(8, "int"), $.basicInterfaceValue(8, "int"), $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(-255, "int"), "hi", "abc", $.interfaceValue(new Uint8Array([97, 98]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), "xyz"]))
	p("%U %#U %08U %#q %+q %c", $.arrayToSlice<any>([$.basicInterfaceValue(0x2318, "int"), $.basicInterfaceValue(0x2318, "int"), $.basicInterfaceValue(0x2318, "int"), "raw", "caf\xc3\xa9", $.basicInterfaceValue(0x1F600, "int")]))
	p("%6.2f|%-8d|%+d|% d|%05d|%+.2e|%08.3f|%x|%X", $.arrayToSlice<any>([$.basicInterfaceValue(3.14159, "float64"), $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(-42, "int"), $.basicInterfaceValue(12345.678, "float64"), $.basicInterfaceValue(-3.14159, "float64"), $.basicInterfaceValue(3.5, "float64"), $.basicInterfaceValue(1e10, "float64")]))
	p("%#g|%#.3x|%#f|%g|%G|%b", $.arrayToSlice<any>([$.basicInterfaceValue(1.0, "float64"), $.basicInterfaceValue(1.0, "float64"), $.basicInterfaceValue(2.0, "float64"), $.basicInterfaceValue(1e21, "float64"), $.basicInterfaceValue(1e-10, "float64"), $.basicInterfaceValue(1.5, "float64")]))
	p("%6v|%-4d|%q|%x|%s", $.arrayToSlice<any>([$.interfaceValue($.arrayToSlice<number>([1, 2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.arrayToSlice<number>([3, 4]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.arrayToSlice<string>(["a", "b"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue($.arrayToSlice<string>(["ab", "c"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue($.arrayToSlice<string>(["x", "y"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))]))
	p("%.3s|%10.3s|%-10s|%.2q|%010s", $.arrayToSlice<any>(["abcdef", "abcdef", "ab", "abc", "ab"]))
	p("%5v|%05v|%v|%+v", $.arrayToSlice<any>([$.basicInterfaceValue(math.Inf(1), "float64"), $.basicInterfaceValue(math.NaN(), "float64"), $.basicInterfaceValue(math.Inf(-1), "float64"), $.basicInterfaceValue(math.Inf(1), "float64")]))
	p("%.2f|%v|%+v", $.arrayToSlice<any>([$.basicInterfaceValue($.complex(1, -2), "complex128"), $.basicInterfaceValue($.complex(0.10000000149011612, 2), "complex64"), $.basicInterfaceValue($.complex(0, 3), "complex128")]))
	p("%5t|%-7t|%t", $.arrayToSlice<any>([true, false, true]))

	// Explicit operands and stars.
	fmt.Printf("%[2]d %[1]d\n", $.basicInterfaceValue(1, "int"), $.basicInterfaceValue(2, "int"))
	fmt.Printf("%[2]*[1]d|%-*d|%.*f\n", $.basicInterfaceValue(7, "int"), $.basicInterfaceValue(4, "int"), $.basicInterfaceValue(3, "int"), $.basicInterfaceValue(2, "int"), $.basicInterfaceValue(1.5, "float64"))
	fmt.Printf("%[3]d %[x]d\n", $.basicInterfaceValue(1, "int"))
	p("%*d|%.*d", $.arrayToSlice<any>([$.basicInterfaceValue(5, "int"), $.basicInterfaceValue(42, "int"), $.basicInterfaceValue(-1, "int"), $.basicInterfaceValue(7, "int")]))

	// Mistakes in a format.
	p("%d %s %t", $.arrayToSlice<any>(["str", $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(1, "int")]))
	p("%d %d", $.arrayToSlice<any>([$.basicInterfaceValue(1, "int")]))
	p("%d", $.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), "two", null]))
	p("%z %!", $.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), $.basicInterfaceValue(2, "int")]))
	p("%s %d", $.arrayToSlice<any>([null, null]))
	p("%s", $.arrayToSlice<any>([$.structInterfaceValue((value.value).clone(), "main.point", "main.point")]))
	p("%w", $.arrayToSlice<any>([(errors.New("no wrap") as any)]))
	p("%", null)

	// Methods of operands and their parts.
	p("%v %d %s %x %q", $.arrayToSlice<any>([__goscriptStatic5(), __goscriptStatic5(), __goscriptStatic5(), __goscriptStatic5(), __goscriptStatic5()]))
	p("%v %+v", $.arrayToSlice<any>([$.structInterfaceValue(new wrapper(true, 1, 2, $.interfaceValue<$.GoError>(new failure(false, 3), "*main.failure", /* @__PURE__ */ $.pointerType("main.failure")), 1500000000n), "main.wrapper", "main.wrapper"), $.interfaceValue($.arrayToSlice<any>([__goscriptStatic6(), $.interfaceValue(new failure(false, 5), "*main.failure", /* @__PURE__ */ $.pointerType("main.failure")), (io.EOF as any)]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))]))
	p("%v %#v %#v", $.arrayToSlice<any>([$.structInterfaceValue(new syntax(true), "main.syntax", "main.syntax"), $.structInterfaceValue(new syntax(true), "main.syntax", "main.syntax"), $.interfaceValue($.arrayToSlice<syntax>([new syntax(true)]), "[]main.syntax", /* @__PURE__ */ $.sliceType("main.syntax"))]))
	p("%+8.3v %d", $.arrayToSlice<any>([__goscriptStatic10(), __goscriptStatic11()]))
	p("%v %s", $.arrayToSlice<any>([$.structInterfaceValue(new broken(true), "main.broken", "main.broken"), $.interfaceValue($.arrayToSlice<any>([$.structInterfaceValue(new broken(true), "main.broken", "main.broken")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }))]))
	let nothing: failure | $.VarRef<failure> | null = null! as failure | $.VarRef<failure> | null
	p("%v %+v", $.arrayToSlice<any>([$.interfaceValue(nothing, "*main.failure", /* @__PURE__ */ $.pointerType("main.failure")), $.interfaceValue($.arrayToSlice<$.GoError>([null]), "[]error", /* @__PURE__ */ $.sliceType("error"))]))
	p("%v", $.arrayToSlice<any>([$.interfaceValue($.makeMap<count, failure>([[2, new failure(true, 1)], [1, new failure(true, 2)]]), "map[main.count]main.failure", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int", "main.count"), "main.failure"))]))

	// Errors that wrap others.
	let base = errors.New("base")
	let one = fmt.Errorf("one: %w", (base as any))
	let two = fmt.Errorf("two: %w and %w", (base as any), (io.EOF as any))
	fmt.Printf("%T %T %T %T\n", (base as any), (one as any), (two as any), (fmt.Errorf("none %d", $.basicInterfaceValue(1, "int")) as any))
	fmt.Println($.comparableEqual(errors.Unwrap($.pointerValueOrNil(one)!), base), (errors.Unwrap($.pointerValueOrNil(two)!) as any), errors.Is($.pointerValueOrNil(two)!, $.pointerValueOrNil(io.EOF)!))
	fmt.Println((fmt.Errorf("%w", "text") as any), (errors.Unwrap($.pointerValueOrNil(fmt.Errorf("%w", null))!) as any))

	// Errorf formats its operands when it is called.
	let list = $.arrayToSlice<number>([1])
	let err = fmt.Errorf("list %v", $.interfaceValue(list, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	$.sliceElems(list!)[$.sliceSlot(list!, 0)] = 2
	fmt.Println((err as any))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [], isVariadic: true } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], results: [/* @__PURE__ */ $.basicType("int"), "error"], isVariadic: true } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({String: (receiver: any) => (count_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.basicType("int", "main.count"))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ($.namedValueInterfaceValue<any>(3, "main.count", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4()))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.namedValueInterfaceValue<any>(4, "main.count", __goscriptStatic2(), __goscriptStatic3(), __goscriptStatic4()))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({Format: (receiver: any, ...args: any[]) => (format_Format as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (/* @__PURE__ */ $.basicType("int", "main.format"))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ([$.methodSignature("Format", [["f", "fmt.State"], ["verb", /* @__PURE__ */ $.basicType("int32")]])])
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ($.namedValueInterfaceValue<any>(1, "main.format", __goscriptStatic7(), __goscriptStatic8(), __goscriptStatic9()))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ($.namedValueInterfaceValue<any>(2, "main.format", __goscriptStatic7(), __goscriptStatic8(), __goscriptStatic9()))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
