// Generated file based on package_import_stdlib_parity.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as zlib from "@goscript/compress/zlib/index.js"
import * as json from "@goscript/encoding/json/index.js"
import * as errors from "@goscript/errors/index.js"
import * as scanner from "@goscript/go/scanner/index.js"
import * as hash from "@goscript/hash/index.js"
import * as bits from "@goscript/math/bits/index.js"
import * as mime from "@goscript/mime/index.js"
import * as os from "@goscript/os/index.js"
import * as strconv from "@goscript/strconv/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import * as unicode from "@goscript/unicode/index.js"
import * as jsontext from "@goscript/encoding/json/jsontext/index.js"
import type * as io from "@goscript/io/index.js"
import "@goscript/compress/zlib/index.js"
import "@goscript/hash/index.js"
import "@goscript/os/index.js"
import "@goscript/unicode/index.js"

export class xof {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): xof {
		return new xof(true)
	}

	public __goscriptAssign(source: xof): this {
		return this
	}

	public BlockSize(): number {
		return 1
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		return [$.sliceLen(p), null]
	}

	public Reset(): void {
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		return [$.sliceLen(p), null]
	}

	static __typeInfo = $.registerStructType(
		"main.xof",
		() => new xof(),
		() => [{ name: "BlockSize", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "Reset", args: [], returns: [] }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		xof
	)
}

export async function main(): globalThis.Promise<void> {
	let compact = $.varRef($.markAsStructValue(new bytes.Buffer()))
	json.Compact(compact, new Uint8Array([123, 32, 34, 120, 34, 32, 58, 32, 49, 32, 125]))
	let raw = ((compact.value.Bytes() as json.RawMessage) as json.RawMessage)
	let __goscriptTuple0: any = jsontext.Value_MarshalJSON(raw)
	let rawBytes: $.Slice<number> = __goscriptTuple0[0]
	let [num, ] = json.Number_Int64(globalThis.String("42"))
	await $.println("json:", json.Valid(rawBytes), $.bytesToString(rawBytes), num)

	let __goscriptTuple1: any = mime.ParseMediaType("text/plain; charset=utf-8")
	let mediaType: string = __goscriptTuple1[0]
	let params: globalThis.Map<string, string> | null = __goscriptTuple1[1]
	await $.println("mime:", mediaType, $.mapGet<string, string, string>(params, "charset", "")[0], mime.TypeByExtension(".json"), mime.WordEncoder_Encode(mime.BEncoding, "utf-8", "hi"))

	let [parsed, ] = await strconv.ParseComplex("(1-2i)", 128)
	await $.println("time:", time.RFC1123, time.Month_String(time.May))
	await $.println("leaf:", bits.Rem32(1, 0, 3), strings.ToValidUTF8("abc", "?"), strconv.FormatComplex(parsed, 102, -1, 128), $.int($.real(parsed)), $.int($.imag(parsed)), 0, (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>(os.ErrNoHandle).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), strings.ToUpperSpecial((unicode.TurkishCase as unicode.SpecialCase), "go"), $.stringEqual(strings.ToUpperSpecial((unicode.TurkishCase as unicode.SpecialCase), "iki"), "\xc4\xb0K\xc4\xb0"))

	let scan = $.varRef($.markAsStructValue(new bytes.Buffer()))
	await scanner.PrintError($.interfaceValue<io.Writer | null>(scan, "*bytes.Buffer", __goscriptStatic0()), errors.New("scan failed"))
	await $.println("scanner:", strings.TrimSpace(scan.value.String()))

	let h: hash.XOF | null = $.structInterfaceValue<hash.XOF | null>(new xof(true), "main.xof", "main.xof")
	await $.println("hash:", (__goscriptAwait = (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.XOF, null>) : $.pointerValue<Exclude<hash.XOF, null>>(h)).BlockSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
