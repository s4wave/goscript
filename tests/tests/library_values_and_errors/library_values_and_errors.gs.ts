// Generated file based on library_values_and_errors.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as rand from "@goscript/crypto/rand/index.js"
import * as sha256 from "@goscript/crypto/sha256/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as hash from "@goscript/hash/index.js"
import * as crc32 from "@goscript/hash/crc32/index.js"
import * as fnv from "@goscript/hash/fnv/index.js"
import * as io from "@goscript/io/index.js"
import * as http from "@goscript/net/http/index.js"
import * as mail from "@goscript/net/mail/index.js"
import * as url from "@goscript/net/url/index.js"
import * as os from "@goscript/os/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as strconv from "@goscript/strconv/index.js"
import "@goscript/errors/index.js"
import "@goscript/hash/index.js"
import "@goscript/net/mail/index.js"

export class rdr {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): rdr {
		return new rdr(true, this.n)
	}

	public __goscriptAssign(source: rdr): this {
		this.n = source.n
		return this
	}

	public Read(b: $.Slice<number>): [number, $.GoError] {
		const r: rdr | $.VarRef<rdr> | null = this;
		const r$: rdr = r == null ? $.pointerTarget<rdr>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<rdr>(r)
		for (let __goscriptRangeTarget0 = b, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			;(__goscriptRangeWindow0.backing as any[])[__goscriptRangeWindow0.offset + i] = (r$ as rdr).n;
			;(r$ as rdr).n = (((r$ as rdr).n + 1) & 0xff)
		}
		return [$.sliceLen(b), null]
	}

	static __typeInfo = $.registerStructType(
		"main.rdr",
		() => new rdr(),
		() => [$.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true)],
		rdr,
		() => [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/library_values_and_errors" })]
	)
}

export async function use(name: string, f: ((_p0: $.Slice<number>) => [number, $.GoError] | globalThis.Promise<[number, $.GoError]>) | null): globalThis.Promise<void> {
	let b = $.makeSlice<number>(4, undefined, "byte")
	let [n, e] = ((__goscriptAwait = f!(b), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError])
	await fmt.Println(name, $.basicInterfaceValue(n, "int"), (e as any))
}

export async function testValues(): globalThis.Promise<void> {
	let old = rand.Reader
	rand.__goscript_set_Reader($.interfaceValue<io.Reader | null>(new rdr(), "*main.rdr", /* @__PURE__ */ $.pointerType("main.rdr")))
	let x = $.makeSlice<number>(3, undefined, "byte")
	await rand.Read(x)
	fmt.Println($.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	let t = await rand.Text()
	fmt.Println($.basicInterfaceValue($.stringLen(t), "int"))
	let fs = $.arrayToSlice<((_p0: $.Slice<number>) => [number, $.GoError] | globalThis.Promise<[number, $.GoError]>) | null>([rand.Read, $.functionValue(((__receiver) => (p: $.Slice<number>) => __receiver.Read(p))($.pointerValue<Exclude<io.Reader, null>>(rand.Reader)), __goscriptStatic0(), "io.Reader.Read-fm"), $.functionValue(async (b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> => {
		return io.ReadFull($.pointerValueOrNil(rand.Reader)!, b)
	}, __goscriptStatic0())])
	for (let __goscriptRangeTarget1 = fs, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as ((_p0: $.Slice<number>) => [number, $.GoError] | globalThis.Promise<[number, $.GoError]>) | null)
		await use("read", f)
	}
	rand.__goscript_set_Reader(old)
	let h: hash.Hash32 | null = crc32.NewIEEE()
	await io.WriteString($.pointerValueOrNil((h as io.Writer | null))!, "abc")
	fmt.Println($.basicInterfaceValue((__goscriptAwait = (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash32, null>) : $.pointerValue<Exclude<hash.Hash32, null>>(h)).Sum32(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "uint32"), $.basicInterfaceValue((__goscriptAwait = (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash32, null>) : $.pointerValue<Exclude<hash.Hash32, null>>(h)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue((__goscriptAwait = (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash32, null>) : $.pointerValue<Exclude<hash.Hash32, null>>(h)).BlockSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"))
	let hs = $.arrayToSlice<hash.Hash | null>([sha256.New(), (fnv.New64a() as hash.Hash | null), (crc32.NewIEEE() as hash.Hash | null)])
	let w = io.MultiWriter($.pointerValueOrNil(($.plainSliceIndex(hs!, 0) as io.Writer | null))!, $.pointerValueOrNil(($.plainSliceIndex(hs!, 1) as io.Writer | null))!, $.pointerValueOrNil(($.plainSliceIndex(hs!, 2) as io.Writer | null))!)
	await (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(w)).Write(new Uint8Array([104, 105]))
	for (let __goscriptRangeTarget2 = hs, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let h = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as hash.Hash | null)
		fmt.Printf("%x\n", $.interfaceValue(await (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash, null>) : $.pointerValue<Exclude<hash.Hash, null>>(h)).Sum(new Uint8Array([1]) as $.Slice<number>), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	}
	let hh = $.makeMap<string, $.Slice<string>>([["A", $.arrayToSlice<string>(["b"])], ["C", null]])
	fmt.Println($.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), $.basicInterfaceValue($.len(hh), "int"), http.Header_Get(hh, "a"))
	fmt.Printf("%v %+v %T %#v\n", $.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), $.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), $.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), $.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))
	for (const [k, v] of hh?.entries() ?? []) {
		k
		v
	}
	let m = hh
	await fmt.Println($.interfaceValue(m, "map[string][]string", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))), (reflect.TypeOf($.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())) as any))
	let i: any = $.namedValueInterfaceValue<any>(hh, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())
	let [, ok] = $.typeAssertTuple<http.Header>(i, "http.Header")
	let [, ok2] = $.typeAssertTuple<globalThis.Map<string, $.Slice<string>> | null>(i, /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))
	fmt.Println(ok, ok2)
	let v = $.makeMap<string, $.Slice<string>>([["a", $.arrayToSlice<string>(["1", "2"])]])
	fmt.Println($.namedValueInterfaceValue<any>(v, "url.Values", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()), url.Values_Encode(v))
	fmt.Printf("%T %#v\n", $.namedValueInterfaceValue<any>(v, "url.Values", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()), $.namedValueInterfaceValue<any>(v, "url.Values", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()))
	let mh = $.makeMap<string, $.Slice<string>>([["A", $.arrayToSlice<string>(["b"])]])
	fmt.Println($.namedValueInterfaceValue<any>(mh, "mail.Header", __goscriptStatic7(), __goscriptStatic8(), __goscriptStatic9()))
	let [, e1] = strconv.Atoi("x")
	let [, e2] = url.Parse("http://a b/")
	let [, e3] = url.Parse("%zz")
	let [, e4] = await os.Open("/nope")
	let [, e5] = http.NewRequest("BAD M", "x", null!)
	let [, e6] = await http.Get("nope://x")
	for (let __goscriptRangeTarget3 = $.arrayToSlice<$.GoError>([e1, e2, e3, e4, e5, e6, $.interfaceValue<$.GoError>(http.ErrNotSupported, "*http.ProtocolError", __goscriptStatic10()), http.ErrAbortHandler, http.ErrServerClosed, $.interfaceValue<$.GoError>(new http.MaxBytesError({Limit: 5n}), "*http.MaxBytesError", __goscriptStatic11()), $.interfaceValue<$.GoError>(new http.ProtocolError({ErrorString: "q"}), "*http.ProtocolError", __goscriptStatic10()), io.EOF, errors.ErrUnsupported]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let e = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as $.GoError)
		await fmt.Printf("%T %v\n", (e as any), (e as any))
	}
	let bf = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let hh2 = $.makeMap<string, $.Slice<string>>([["B", $.arrayToSlice<string>(["x", "y"])], ["A", $.arrayToSlice<string>(["z"])]])
	await fmt.Println((await http.Header_Write(hh2, $.pointerValueOrNil($.interfaceValue<io.Writer | null>(bf, "*bytes.Buffer", __goscriptStatic12()))!) as any), $.stringEqual(bf.value.String(), "A: z\r\nB: x\r\nB: y\r\n"))
}

export async function main(): globalThis.Promise<void> {
	await testValues()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], results: [/* @__PURE__ */ $.basicType("int"), "error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Add: (receiver: any, ...args: any[]) => (http.Header_Add as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (http.Header_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Del: (receiver: any, ...args: any[]) => (http.Header_Del as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Get: (receiver: any, ...args: any[]) => (http.Header_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Set: (receiver: any, ...args: any[]) => (http.Header_Set as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Values: (receiver: any, ...args: any[]) => (http.Header_Values as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Write: (receiver: any, ...args: any[]) => (http.Header_Write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), WriteSubset: (receiver: any, ...args: any[]) => (http.Header_WriteSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), get: (receiver: any, ...args: any[]) => (http.Header__get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), has: (receiver: any, ...args: any[]) => (http.Header_has as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), sortedKeyValues: (receiver: any, ...args: any[]) => (http.Header_sortedKeyValues as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), write: (receiver: any, ...args: any[]) => (http.Header_write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), writeSubset: (receiver: any, ...args: any[]) => (http.Header_writeSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ("http.Header")
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Add", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Clone", [], ["http.Header"]), $.methodSignature("Del", [["key", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Values", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))]), $.methodSignature("Write", [["w", "io.Writer"]], ["error"]), $.methodSignature("WriteSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], ["error"]), $.methodSignature("get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("has", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("sortedKeyValues", [["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], [["kvs", /* @__PURE__ */ $.sliceType("http.keyValues")], ["hs", /* @__PURE__ */ $.pointerType("http.headerSorter")]]), $.methodSignature("write", [["w", "io.Writer"], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"]), $.methodSignature("writeSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({Add: (receiver: any, ...args: any[]) => (url.Values_Add as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (url.Values_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Del: (receiver: any, ...args: any[]) => (url.Values_Del as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Encode: (receiver: any) => (url.Values_Encode as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Get: (receiver: any, ...args: any[]) => (url.Values_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Has: (receiver: any, ...args: any[]) => (url.Values_Has as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Set: (receiver: any, ...args: any[]) => (url.Values_Set as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ("url.Values")
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ([$.methodSignature("Add", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Clone", [], ["url.Values"]), $.methodSignature("Del", [["key", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Encode", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Has", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Set", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]])])
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({AddressList: (receiver: any, ...args: any[]) => (mail.Header_AddressList as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Date: (receiver: any) => (mail.Header_Date as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Get: (receiver: any, ...args: any[]) => (mail.Header_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ("mail.Header")
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ([$.methodSignature("AddressList", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("mail.Address")), "error"]), $.methodSignature("Date", [], ["time.Time", "error"]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.ProtocolError"), "http.ProtocolError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Is", [["err", "error"]], [/* @__PURE__ */ $.basicType("bool")], true)]))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.MaxBytesError"), "http.MaxBytesError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true)]))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
