// Generated file based on package_import_hex_base64.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as base64 from "@goscript/encoding/base64/index.js"
import * as hex from "@goscript/encoding/hex/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as strings from "@goscript/strings/index.js"
import "@goscript/os/index.js"

export async function main(): globalThis.Promise<void> {
	let data = new Uint8Array([72, 101, 108, 108, 111, 44, 32, 0, 255, 254, 32, 103, 111, 112, 104, 101, 114, 63, 62])

	// Encode and decode whole values.
	fmt.Println(hex.EncodeToString(data))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<base64.Encoding | $.VarRef<base64.Encoding> | null>([base64.StdEncoding, base64.URLEncoding, base64.RawStdEncoding, base64.RawURLEncoding, $.markAsStructValue($.cloneStructValue($.pointerValue<base64.Encoding>(base64.StdEncoding))).WithPadding(42)]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let enc = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as base64.Encoding | $.VarRef<base64.Encoding> | null)
		let text = (enc !== null && (enc as any).__isVarRef !== true && (enc as any).__goValue === undefined ? ((enc as any) as base64.Encoding).EncodeToString(data) : base64.Encoding.prototype.EncodeToString.call($.pointerValue<base64.Encoding>(enc), data))
		let __goscriptTuple0: any = (enc !== null && (enc as any).__isVarRef !== true && (enc as any).__goValue === undefined ? ((enc as any) as base64.Encoding).DecodeString(text) : base64.Encoding.prototype.DecodeString.call($.pointerValue<base64.Encoding>(enc), text))
		let back: $.Slice<number> = __goscriptTuple0[0]
		let err: $.GoError = __goscriptTuple0[1]
		fmt.Println(text, $.stringEqual($.bytesToString(back), $.bytesToString(data)), (err as any), $.basicInterfaceValue((enc !== null && (enc as any).__isVarRef !== true && (enc as any).__goValue === undefined ? ((enc as any) as base64.Encoding).EncodedLen(7) : base64.Encoding.prototype.EncodedLen.call($.pointerValue<base64.Encoding>(enc), 7)), "int"), $.basicInterfaceValue((enc !== null && (enc as any).__isVarRef !== true && (enc as any).__goValue === undefined ? ((enc as any) as base64.Encoding).DecodedLen(11) : base64.Encoding.prototype.DecodedLen.call($.pointerValue<base64.Encoding>(enc), 11)), "int"))
	}
	fmt.Println($.bytesToString(hex.AppendEncode(new Uint8Array([120]), $.goSlice(data, undefined, 2))))
	fmt.Print(hex.Dump(data))

	// Report errors as values of their types.
	let [, err] = hex.DecodeString("12g4")
	let invalid: $.VarRef<hex.InvalidByteError> = $.varRef(0)
	fmt.Println((err as any), errors.As($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<any>(invalid, "*hex.InvalidByteError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())), $.basicInterfaceValue(invalid.value, "uint8"))
	let __goscriptTuple1: any = hex.DecodeString("123")
	err = __goscriptTuple1[1]
	fmt.Println((err as any), $.comparableEqual(err, hex.ErrLength))
	let __goscriptTuple2: any = base64.Encoding.prototype.DecodeString.call($.pointerValue<base64.Encoding>(base64.StdEncoding), "aGk=aGk=")
	let partial: $.Slice<number> = __goscriptTuple2[0]
	err = __goscriptTuple2[1]
	let [corrupt, ok] = $.typeAssertTuple<base64.CorruptInputError>(err, /* @__PURE__ */ $.basicType("int64", "base64.CorruptInputError"))
	fmt.Println($.bytesToString(partial), (err as any), ok, $.basicInterfaceValue(corrupt, "int64"))
	let __goscriptTuple3: any = base64.Encoding.prototype.DecodeString.call($.pointerValue<base64.Encoding>($.markAsStructValue($.cloneStructValue($.pointerValue<base64.Encoding>(base64.StdEncoding))).Strict()), "aGl=")
	err = __goscriptTuple3[1]
	fmt.Println((err as any))

	// Encode and decode streams, through readers and writers that wait.
	let __goscriptTuple4: any = io.Pipe()
	let pr: io.PipeReader | $.VarRef<io.PipeReader> | null = __goscriptTuple4[0]
	let pw: io.PipeWriter | $.VarRef<io.PipeWriter> | null = __goscriptTuple4[1]
	$.go(async () => {
		let w = base64.NewEncoder(base64.StdEncoding, $.pointerValueOrNil($.interfaceValue<io.Writer | null>(pw, "*io.PipeWriter", __goscriptStatic3()))!)
		for (let __goscriptRangeTarget1 = data, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
			await (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<io.WriteCloser, null>) : $.pointerValue<Exclude<io.WriteCloser, null>>(w)).Write($.goSlice(data, i, i + 1))
		}
		await (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<io.WriteCloser, null>) : $.pointerValue<Exclude<io.WriteCloser, null>>(w)).Close()
		void (pw !== null && (pw as any).__isVarRef !== true && (pw as any).__goValue === undefined ? ((pw as any) as io.PipeWriter).Close() : io.PipeWriter.prototype.Close.call($.pointerValue<io.PipeWriter>(pw)))
	})
	let __goscriptTuple5: any = await io.ReadAll($.pointerValueOrNil(base64.NewDecoder(base64.StdEncoding, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(pr, "*io.PipeReader", __goscriptStatic4()))!))!)
	let back: $.Slice<number> = __goscriptTuple5[0]
	err = __goscriptTuple5[1]
	fmt.Printf("%q %v\n", $.interfaceValue(back, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))

	let w = hex.NewEncoder($.pointerValueOrNil($.interfaceValue<io.Writer | null>(os.Stdout, "*os.File", __goscriptStatic5()))!)
	let __goscriptTuple6: any = await (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(w)).Write(data)
	let n: number = __goscriptTuple6[0]
	err = __goscriptTuple6[1]
	fmt.Println("", $.basicInterfaceValue(n, "int"), (err as any))
	let r = hex.NewDecoder($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("676f7068657"), "*strings.Reader", __goscriptStatic6()))!)
	let __goscriptTuple7: any = await io.ReadAll($.pointerValueOrNil(r)!)
	back = __goscriptTuple7[0]
	err = __goscriptTuple7[1]
	fmt.Printf("%s %v\n", $.interfaceValue(back, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
	fmt.Printf("%T %T\n", (w as any), (r as any))

	// A copy of an encoding is a value of its own.
	let std = $.markAsStructValue($.cloneStructValue($.pointerValue<base64.Encoding>(base64.StdEncoding)))
	fmt.Println($.structEqual(std, $.pointerValue<base64.Encoding>(base64.StdEncoding)), $.structEqual(std, $.pointerValue<base64.Encoding>(base64.URLEncoding)))
	let encode: ((src: $.Slice<number>) => string | globalThis.Promise<string>) | null = $.functionValue(((__receiver) => (src: $.Slice<number>) => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as base64.Encoding).EncodeToString(src) : base64.Encoding.prototype.EncodeToString.call($.pointerValue<base64.Encoding>(__receiver), src)))(base64.RawURLEncoding), __goscriptStatic7(), "encoding/base64.(*Encoding).EncodeToString-fm")
	fmt.Println((encode!(new Uint8Array([251, 255]) as $.Slice<number>) as string))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (hex.InvalidByteError_Error as any)($.pointerValue(receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint8", "hex.InvalidByteError")))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("io.PipeWriter"), "io.PipeWriter", () => [$.methodSignature("Close", [], ["error"], true), $.methodSignature("CloseWithError", [["err", "error"]], ["error"], true), $.methodSignature("Write", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true)]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("io.PipeReader"), "io.PipeReader", () => [$.methodSignature("Close", [], ["error"], true), $.methodSignature("CloseWithError", [["err", "error"]], ["error"], true), $.methodSignature("Read", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true)]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("os.File"), "os.File", () => [$.methodSignature("Chdir", [], ["error"], true), $.methodSignature("Chmod", [["mode", /* @__PURE__ */ $.basicType("uint32", "fs.FileMode")]], ["error"], true), $.methodSignature("Chown", [["uid", /* @__PURE__ */ $.basicType("int")], ["gid", /* @__PURE__ */ $.basicType("int")]], ["error"], true), $.methodSignature("Close", [], ["error"], true), $.methodSignature("Fd", [], [/* @__PURE__ */ $.basicType("uintptr")], true), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadDir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("Readdir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.FileInfo"), "error"], true), $.methodSignature("Readdirnames", [["n", /* @__PURE__ */ $.basicType("int")]], [["names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], ["err", "error"]], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [["ret", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("SetDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetReadDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetWriteDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("Stat", [], ["fs.FileInfo", "error"], true), $.methodSignature("Sync", [], ["error"], true), $.methodSignature("SyscallConn", [], ["syscall.RawConn", "error"], true), $.methodSignature("Truncate", [["size", /* @__PURE__ */ $.basicType("int64")]], ["error"], true), $.methodSignature("Write", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
