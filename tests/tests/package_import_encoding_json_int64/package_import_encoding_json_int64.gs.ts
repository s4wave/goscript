// Generated file based on package_import_encoding_json_int64.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as strings from "@goscript/strings/index.js"
import * as jsontext from "@goscript/encoding/json/jsontext/index.js"
import type * as io from "@goscript/io/index.js"
import "@goscript/encoding/json/jsontext/index.js"

export type Version = bigint

export class Data {
	public declare Version: bigint

	public declare Named: Version

	public declare Count: bigint

	public declare List: $.Slice<bigint>

	public declare ByName: globalThis.Map<string, bigint> | null

	public declare Any: any

	public declare Raw: json.RawMessage

	public declare Small: number

	constructor(__goscriptValue?: boolean, Version$?: bigint, Named$?: Version, Count$?: bigint, List$?: $.Slice<bigint>, ByName$?: globalThis.Map<string, bigint> | null, Any$?: any, Raw$?: json.RawMessage, Small$?: number) {
		this.Version = Version$ ?? 0n
		this.Named = Named$ ?? 0n
		this.Count = Count$ ?? 0n
		this.List = List$ ?? (null! as $.Slice<bigint>)
		this.ByName = ByName$ ?? (null! as globalThis.Map<string, bigint> | null)
		this.Any = Any$ ?? (null! as any)
		this.Raw = Raw$ ?? (null! as json.RawMessage)
		this.Small = Small$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Data {
		return new Data(true, this.Version, this.Named, this.Count, this.List, this.ByName, this.Any, this.Raw, this.Small)
	}

	public __goscriptAssign(source: Data): this {
		this.Version = source.Version
		this.Named = source.Named
		this.Count = source.Count
		this.List = source.List
		this.ByName = source.ByName
		this.Any = $.assignFieldValue(this.Any, source.Any)
		this.Raw = source.Raw
		this.Small = source.Small
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Data",
		() => new Data(),
		[],
		Data,
		() => [{ name: "Version", key: "Version", type: /* @__PURE__ */ $.basicType("int64") }, { name: "Named", key: "Named", type: /* @__PURE__ */ $.basicType("int64", "main.Version") }, { name: "Count", key: "Count", type: /* @__PURE__ */ $.basicType("uint64") }, { name: "List", key: "List", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64")) }, { name: "ByName", key: "ByName", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int64")) }, { name: "Any", key: "Any", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "Raw", key: "Raw", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "jsontext.Value") }, { name: "Small", key: "Small", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export const big: string = "{\"Version\":1797774800836036636,\"Named\":9007199254740993,\"Count\":17977748008360366361,\"List\":[9007199254740993,5],\"ByName\":{\"a\":-9007199254740993},\"Any\":9007199254740993,\"Raw\":{\"n\":9007199254740993},\"Small\":7}"

export async function main(): globalThis.Promise<void> {
	// Fields of 64-bit integer types keep all of their digits.
	let d: $.VarRef<Data> = $.varRef(new Data(true))
	let err = (json.Unmarshal(new Uint8Array([123, 34, 86, 101, 114, 115, 105, 111, 110, 34, 58, 49, 55, 57, 55, 55, 55, 52, 56, 48, 48, 56, 51, 54, 48, 51, 54, 54, 51, 54, 44, 34, 78, 97, 109, 101, 100, 34, 58, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 44, 34, 67, 111, 117, 110, 116, 34, 58, 49, 55, 57, 55, 55, 55, 52, 56, 48, 48, 56, 51, 54, 48, 51, 54, 54, 51, 54, 49, 44, 34, 76, 105, 115, 116, 34, 58, 91, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 44, 53, 93, 44, 34, 66, 121, 78, 97, 109, 101, 34, 58, 123, 34, 97, 34, 58, 45, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 125, 44, 34, 65, 110, 121, 34, 58, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 44, 34, 82, 97, 119, 34, 58, 123, 34, 110, 34, 58, 57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51, 125, 44, 34, 83, 109, 97, 108, 108, 34, 58, 55, 125]), $.interfaceValue(d, "*main.Data", /* @__PURE__ */ $.pointerType("main.Data"))) as $.GoError)
	await $.println("err:", err == null)
	await $.println("Version:", d.value.Version, "Named:", d.value.Named, "Count:", d.value.Count)
	await $.println("List:", $.plainSliceIndex(d.value.List!, 0), $.plainSliceIndex(d.value.List!, 1), "ByName:", $.mapGet<string, bigint, bigint>(d.value.ByName, "a", 0n)[0])
	let [f, ok] = $.typeAssertTuple<number>(d.value.Any, /* @__PURE__ */ $.basicType("float64"))
	await $.println("Any float64:", ok, f == 9007199254740992)
	await $.println("Raw:", $.bytesToString(d.value.Raw), "Small:", d.value.Small)

	// A decoded int64 is an int64 like any other: a map key finds it.
	let s: $.VarRef<Data> = $.varRef(new Data(true))
	json.Unmarshal(new Uint8Array([123, 34, 86, 101, 114, 115, 105, 111, 110, 34, 58, 53, 125]), $.interfaceValue(s, "*main.Data", /* @__PURE__ */ $.pointerType("main.Data")))
	let m = $.makeMap<bigint, boolean>([[5n, true]])
	await $.println("small map key:", $.mapGet<bigint, boolean, boolean>(m, s.value.Version, false)[0], s.value.Version == 5n)

	// A Decoder decodes the same values.
	let dd: $.VarRef<Data> = $.varRef(new Data(true))
	await json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"Version\":1797774800836036636,\"Named\":9007199254740993,\"Count\":17977748008360366361,\"List\":[9007199254740993,5],\"ByName\":{\"a\":-9007199254740993},\"Any\":9007199254740993,\"Raw\":{\"n\":9007199254740993},\"Small\":7}"), "*strings.Reader", __goscriptStatic0()))!)), $.interfaceValue(dd, "*main.Data", /* @__PURE__ */ $.pointerType("main.Data")))
	await $.println("Decoder:", dd.value.Version, dd.value.Count)

	// UseNumber decodes the literal of the number into a typed field.
	let un: $.VarRef<Data> = $.varRef(new Data(true))
	let dec = json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("{\"Version\":1797774800836036636,\"Named\":9007199254740993,\"Count\":17977748008360366361,\"List\":[9007199254740993,5],\"ByName\":{\"a\":-9007199254740993},\"Any\":9007199254740993,\"Raw\":{\"n\":9007199254740993},\"Small\":7}"), "*strings.Reader", __goscriptStatic0()))!)
	void (dec !== null && (dec as any).__isVarRef !== true && (dec as any).__goValue === undefined ? ((dec as any) as json.Decoder).UseNumber() : json.Decoder.prototype.UseNumber.call($.pointerValue<json.Decoder>(dec)))
	await (dec !== null && (dec as any).__isVarRef !== true && (dec as any).__goValue === undefined ? ((dec as any) as json.Decoder).Decode($.interfaceValue(un, "*main.Data", /* @__PURE__ */ $.pointerType("main.Data"))) : json.Decoder.prototype.Decode.call($.pointerValue<json.Decoder>(dec), $.interfaceValue(un, "*main.Data", /* @__PURE__ */ $.pointerType("main.Data"))))
	let [n, ] = $.typeAssertTuple<json.Number>(un.value.Any, /* @__PURE__ */ $.basicType("string", "json.Number"))
	await $.println("UseNumber:", un.value.Version, globalThis.String(n))

	// Bare values.
	let x = $.varRef(0n)
	json.Unmarshal(new Uint8Array([45, 49, 55, 57, 55, 55, 55, 52, 56, 48, 48, 56, 51, 54, 48, 51, 54, 54, 51, 54]), $.interfaceValue(x, "*int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64"))))
	let u = $.varRef(0n)
	json.Unmarshal(new Uint8Array([49, 55, 57, 55, 55, 55, 52, 56, 48, 48, 56, 51, 54, 48, 51, 54, 54, 51, 54, 49]), $.interfaceValue(u, "*uint64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint64"))))
	let a: $.VarRef<any> = $.varRef(null! as any)
	json.Unmarshal(new Uint8Array([57, 48, 48, 55, 49, 57, 57, 50, 53, 52, 55, 52, 48, 57, 57, 51]), $.interfaceValue(a, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] })))
	let [af, ] = $.typeAssertTuple<number>(a.value, /* @__PURE__ */ $.basicType("float64"))
	await $.println("bare:", x.value, u.value, af == 9007199254740992)

	// A Token of a big number is a float64.
	let [tok, ] = await json.Decoder.prototype.Token.call($.pointerValue<json.Decoder>(json.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("9007199254740993"), "*strings.Reader", __goscriptStatic0()))!)))
	let __goscriptTuple0: any = $.typeAssertTuple<number>(tok, /* @__PURE__ */ $.basicType("float64"))
	let tf: number = __goscriptTuple0[0]
	ok = __goscriptTuple0[1]
	await $.println("Token float64:", ok, tf == 9007199254740992)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
