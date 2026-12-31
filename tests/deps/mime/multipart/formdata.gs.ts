// Generated file based on formdata.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as godebug from "@goscript/internal/godebug/index.js"
import * as io from "@goscript/io/index.js"
import * as math from "@goscript/math/index.js"
import * as textproto from "@goscript/net/textproto/index.js"
import * as os from "@goscript/os/index.js"
import * as strconv from "@goscript/strconv/index.js"
import * as bufio from "@goscript/bufio/index.js"
import type * as __goscript_multipart from "./multipart.gs.ts"
import "@goscript/fmt/index.js"
import "@goscript/internal/mediatype/index.js"
import "@goscript/mime/quotedprintable/index.js"
import "@goscript/path/filepath/index.js"
import "@goscript/strings/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/net/textproto/reader.gs.js"
import "@goscript/crypto/rand/index.js"
import "@goscript/maps/index.js"
import "@goscript/slices/index.js"
import "@goscript/math/index.js"
import "@goscript/net/textproto/index.js"
import "@goscript/strconv/index.js"
import "@goscript/bufio/index.js"

$.registerTypePackagePath("mime/multipart", ["multipart.writerOnly", "multipart.Form", "multipart.FileHeader", "multipart.File", "multipart.sectionReadCloser"])

export type File = {
	Close(): $.GoError | globalThis.Promise<$.GoError>
	Read(p: $.Slice<number>): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
	ReadAt(p: $.Slice<number>, off: bigint): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
	Seek(offset: bigint, whence: number): [bigint, $.GoError] | globalThis.Promise<[bigint, $.GoError]>
}

$.registerInterfaceType(
	"multipart.File",
	null,
	() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadAt", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "Seek", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }]
);

export class Form {
	public declare Value: globalThis.Map<string, $.Slice<string>> | null

	public declare File: globalThis.Map<string, $.Slice<FileHeader | $.VarRef<FileHeader> | null>> | null

	constructor(__goscriptValue?: boolean, Value$?: globalThis.Map<string, $.Slice<string>> | null, File$?: globalThis.Map<string, $.Slice<FileHeader | $.VarRef<FileHeader> | null>> | null) {
		this.Value = Value$ ?? (null! as globalThis.Map<string, $.Slice<string>> | null)
		this.File = File$ ?? (null! as globalThis.Map<string, $.Slice<FileHeader | $.VarRef<FileHeader> | null>> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Form {
		return new Form(true, this.Value, this.File)
	}

	public __goscriptAssign(source: Form): this {
		this.Value = source.Value
		this.File = source.File
		return this
	}

	public async RemoveAll(): globalThis.Promise<$.GoError> {
		const f: Form | $.VarRef<Form> | null = this;
		let err: $.GoError = null! as $.GoError
		for (const [__rangeKey, fhs] of $.pointerValue<Form>(f).File?.entries() ?? []) {
			for (let __goscriptRangeTarget1 = fhs, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
				let fh = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as FileHeader | $.VarRef<FileHeader> | null)
				if (!$.stringEqual($.pointerValue<FileHeader>(fh).tmpfile, "")) {
					let e = await os.Remove($.pointerValue<FileHeader>(fh).tmpfile)
					if (((e != null) && !errors.Is($.pointerValueOrNil(e)!, $.pointerValueOrNil(os.ErrNotExist)!)) && (err == null)) {
						err = e
					}
				}
			}
		}
		return err
	}

	static __typeInfo = $.registerStructType(
		"multipart.Form",
		() => new Form(),
		() => [{ name: "RemoveAll", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		Form,
		() => [{ name: "Value", key: "Value", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))) }, { name: "File", key: "File", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("multipart.FileHeader"))) }]
	)
}

export class FileHeader {
	public declare Filename: string

	public declare Header: textproto.MIMEHeader

	public declare Size: bigint

	public declare content: $.Slice<number>

	public declare tmpfile: string

	public declare tmpoff: bigint

	public declare tmpshared: boolean

	constructor(__goscriptValue?: boolean, Filename$?: string, Header$?: textproto.MIMEHeader, Size$?: bigint, content$?: $.Slice<number>, tmpfile$?: string, tmpoff$?: bigint, tmpshared$?: boolean) {
		this.Filename = Filename$ ?? ""
		this.Header = Header$ ?? (null! as textproto.MIMEHeader)
		this.Size = Size$ ?? 0n
		this.content = content$ ?? (null! as $.Slice<number>)
		this.tmpfile = tmpfile$ ?? ""
		this.tmpoff = tmpoff$ ?? 0n
		this.tmpshared = tmpshared$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): FileHeader {
		return new FileHeader(true, this.Filename, this.Header, this.Size, this.content, this.tmpfile, this.tmpoff, this.tmpshared)
	}

	public __goscriptAssign(source: FileHeader): this {
		this.Filename = source.Filename
		this.Header = source.Header
		this.Size = source.Size
		this.content = source.content
		this.tmpfile = source.tmpfile
		this.tmpoff = source.tmpoff
		this.tmpshared = source.tmpshared
		return this
	}

	public async Open(): globalThis.Promise<[File | null, $.GoError]> {
		const fh: FileHeader | $.VarRef<FileHeader> | null = this;
		const fh$: FileHeader = fh == null ? $.pointerTarget<FileHeader>(fh) : (fh as any).__isVarRef === true ? (fh as any).value : (fh as any).__goValue === undefined ? (fh as any) : $.pointerTarget<FileHeader>(fh)
		{
			let b = (fh$ as FileHeader).content
			if (b != null) {
				let r = io.NewSectionReader($.pointerValueOrNil($.interfaceValue<io.ReaderAt | null>(bytes.NewReader(b), "*bytes.Reader", __goscriptStatic0()))!, 0n, $.int64($.sliceLen(b)))
				return [$.structInterfaceValue<File | null>(new sectionReadCloser(true, r, null), "multipart.sectionReadCloser", "multipart.sectionReadCloser"), null]
			}
		}
		if ((fh$ as FileHeader).tmpshared) {
			let __goscriptTuple0: any = await os.Open((fh$ as FileHeader).tmpfile)
			let f: os.File | $.VarRef<os.File> | null = __goscriptTuple0[0]
			let err: $.GoError = __goscriptTuple0[1]
			if (err != null) {
				return [null, err]
			}
			let r = io.NewSectionReader($.pointerValueOrNil($.interfaceValue<io.ReaderAt | null>(f, "*os.File", __goscriptStatic1()))!, (fh$ as FileHeader).tmpoff, (fh$ as FileHeader).Size)
			return [$.structInterfaceValue<File | null>(new sectionReadCloser(true, r, $.interfaceValue<io.Closer | null>(f, "*os.File", __goscriptStatic1())), "multipart.sectionReadCloser", "multipart.sectionReadCloser"), null]
		}
		const __goscriptReturn0 = await os.Open((fh$ as FileHeader).tmpfile)
		return [$.interfaceValue<File | null>(__goscriptReturn0[0], "*os.File", __goscriptStatic1()), __goscriptReturn0[1]]
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"multipart.FileHeader",
		() => new FileHeader(),
		() => [{ name: "Open", args: [], returns: [{ type: "multipart.File" }, { type: "error" }], pointerReceiver: true }],
		FileHeader,
		() => [{ name: "Filename", key: "Filename", type: /* @__PURE__ */ $.basicType("string") }, { name: "Header", key: "Header", type: "textproto.MIMEHeader" }, { name: "Size", key: "Size", type: /* @__PURE__ */ $.basicType("int64") }, { name: "content", key: "content", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "tmpfile", key: "tmpfile", type: /* @__PURE__ */ $.basicType("string") }, { name: "tmpoff", key: "tmpoff", type: /* @__PURE__ */ $.basicType("int64") }, { name: "tmpshared", key: "tmpshared", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export class sectionReadCloser {
	public declare SectionReader: io.SectionReader | $.VarRef<io.SectionReader> | null

	public declare Closer: io.Closer | null

	constructor(__goscriptValue?: boolean, SectionReader$?: io.SectionReader | $.VarRef<io.SectionReader> | null, Closer$?: io.Closer | null) {
		this.SectionReader = SectionReader$ ?? (null! as io.SectionReader | $.VarRef<io.SectionReader> | null)
		this.Closer = Closer$ ?? (null! as io.Closer | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): sectionReadCloser {
		return new sectionReadCloser(true, this.SectionReader, this.Closer)
	}

	public __goscriptAssign(source: sectionReadCloser): this {
		this.SectionReader = source.SectionReader
		this.Closer = $.assignFieldValue(this.Closer, source.Closer)
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const rc = this;
		if (rc.Closer != null) {
			return $.pointerValue<Exclude<io.Closer, null>>(rc.Closer).Close()
		}
		return null
	}

	public Outer(): any {
		return $.pointerValue<io.SectionReader>(this.SectionReader).Outer()
	}

	public Read(p: any): any {
		return $.pointerValue<io.SectionReader>(this.SectionReader).Read(p)
	}

	public ReadAt(p: any, off: any): any {
		return $.pointerValue<io.SectionReader>(this.SectionReader).ReadAt(p, off)
	}

	public Seek(offset: any, whence: any): any {
		return $.pointerValue<io.SectionReader>(this.SectionReader).Seek(offset, whence)
	}

	public Size(): any {
		return $.pointerValue<io.SectionReader>(this.SectionReader).Size()
	}

	static __typeInfo = $.registerStructType(
		"multipart.sectionReadCloser",
		() => new sectionReadCloser(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "Outer", args: [], returns: [{ type: "io.ReaderAt" }, { type: /* @__PURE__ */ $.basicType("int64") }, { type: /* @__PURE__ */ $.basicType("int64") }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadAt", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "Seek", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "Size", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }] }],
		sectionReadCloser,
		() => [{ name: "SectionReader", key: "SectionReader", type: /* @__PURE__ */ $.pointerType("io.SectionReader"), anonymous: true }, { name: "Closer", key: "Closer", type: "io.Closer", anonymous: true }]
	)
}

export let ErrMessageTooLarge: $.GoError = errors.New("multipart: message too large")

export function __goscript_set_ErrMessageTooLarge(__goscriptValue: $.GoError): void {
	ErrMessageTooLarge = __goscriptValue
}

export let multipartfiles: godebug.Setting | $.VarRef<godebug.Setting> | null = godebug.New("#multipartfiles")

export function __goscript_set_multipartfiles(__goscriptValue: godebug.Setting | $.VarRef<godebug.Setting> | null): void {
	multipartfiles = __goscriptValue
}

export let multipartmaxparts: godebug.Setting | $.VarRef<godebug.Setting> | null = godebug.New("multipartmaxparts")

export function __goscript_set_multipartmaxparts(__goscriptValue: godebug.Setting | $.VarRef<godebug.Setting> | null): void {
	multipartmaxparts = __goscriptValue
}

export function mimeHeaderSize(h: textproto.MIMEHeader): bigint {
	let size = 0n
	size = 400n
	for (const [k, vs] of h?.entries() ?? []) {
		size = $.int64Add(size, $.int64($.stringLen(k)))
		size = $.int64Add(size, 200n)
		for (let __goscriptRangeTarget0 = vs, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let v = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
			size = $.int64Add(size, $.int64($.stringLen(v)))
		}
	}
	return size
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Reader"), "bytes.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("os.File"), "os.File", () => [$.methodSignature("Chdir", [], ["error"], true), $.methodSignature("Chmod", [["mode", /* @__PURE__ */ $.basicType("uint32", "fs.FileMode")]], ["error"], true), $.methodSignature("Chown", [["uid", /* @__PURE__ */ $.basicType("int")], ["gid", /* @__PURE__ */ $.basicType("int")]], ["error"], true), $.methodSignature("Close", [], ["error"], true), $.methodSignature("Fd", [], [/* @__PURE__ */ $.basicType("uintptr")], true), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadDir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("Readdir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.FileInfo"), "error"], true), $.methodSignature("Readdirnames", [["n", /* @__PURE__ */ $.basicType("int")]], [["names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], ["err", "error"]], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [["ret", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("SetDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetReadDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetWriteDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("Stat", [], ["fs.FileInfo", "error"], true), $.methodSignature("Sync", [], ["error"], true), $.methodSignature("SyscallConn", [], ["syscall.RawConn", "error"], true), $.methodSignature("Truncate", [["size", /* @__PURE__ */ $.basicType("int64")]], ["error"], true), $.methodSignature("Write", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}
