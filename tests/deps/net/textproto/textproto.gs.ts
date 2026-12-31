// Generated file based on textproto.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as net from "@goscript/net/index.js"
import * as sync from "@goscript/sync/index.js"
import type * as __goscript_header from "./header.gs.ts"
import * as __goscript_pipeline from "./pipeline.gs.ts"
import * as __goscript_reader from "./reader.gs.ts"
import * as __goscript_writer from "./writer.gs.ts"
import "@goscript/io/index.js"
import "@goscript/sync/index.js"

$.registerTypePackagePath("net/textproto", ["textproto.Error", "textproto.ProtocolError", "textproto.Conn"])

export type ProtocolError = string

$.registerNamedValueType(
	"textproto.ProtocolError",
	{Error: (receiver: any) => (ProtocolError_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*textproto.ProtocolError",
	{Error: (receiver: any) => (ProtocolError_Error as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class Error {
	public declare Code: number

	public declare Msg: string

	constructor(__goscriptValue?: boolean, Code$?: number, Msg$?: string) {
		this.Code = Code$ ?? 0
		this.Msg = Msg$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Error {
		return new Error(true, this.Code, this.Msg)
	}

	public __goscriptAssign(source: Error): this {
		this.Code = source.Code
		this.Msg = source.Msg
		return this
	}

	public Error(): string {
		const e: Error | $.VarRef<Error> | null = this;
		const e$: Error = e == null ? $.pointerTarget<Error>(e) : (e as any).__isVarRef === true ? (e as any).value : (e as any).__goValue === undefined ? (e as any) : $.pointerTarget<Error>(e)
		return (fmt.Sprintf("%03d %q", $.basicInterfaceValue((e$ as Error).Code, "int"), (e$ as Error).Msg) as string)
	}

	static __typeInfo = $.registerStructType(
		"textproto.Error",
		() => new Error(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }],
		Error,
		() => [{ name: "Code", key: "Code", type: /* @__PURE__ */ $.basicType("int") }, { name: "Msg", key: "Msg", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class Conn {
	public declare Reader: __goscript_reader.Reader

	public declare Writer: __goscript_writer.Writer

	public declare Pipeline: __goscript_pipeline.Pipeline

	public declare conn: io.ReadWriteCloser | null

	constructor(__goscriptValue?: boolean, Reader$?: __goscript_reader.Reader, Writer$?: __goscript_writer.Writer, Pipeline$?: __goscript_pipeline.Pipeline, conn$?: io.ReadWriteCloser | null) {
		this.Reader = Reader$ ?? new __goscript_reader.Reader(true)
		this.Writer = Writer$ ?? new __goscript_writer.Writer(true)
		this.Pipeline = Pipeline$ ?? new __goscript_pipeline.Pipeline(true)
		this.conn = conn$ ?? (null! as io.ReadWriteCloser | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Conn {
		return new Conn(true, this.Reader.clone(), this.Writer.clone(), this.Pipeline.clone(), this.conn)
	}

	public __goscriptAssign(source: Conn): this {
		this.Reader.__goscriptAssign(source.Reader)
		this.Writer.__goscriptAssign(source.Writer)
		this.Pipeline.__goscriptAssign(source.Pipeline)
		this.conn = $.assignFieldValue(this.conn, source.conn)
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const c: Conn | $.VarRef<Conn> | null = this;
		return $.pointerValue<Exclude<io.ReadWriteCloser, null>>($.pointerValue<Conn>(c).conn).Close()
	}

	public async Cmd(format: string, args: $.Slice<any>): globalThis.Promise<[number, $.GoError]> {
		const c: Conn | $.VarRef<Conn> | null = this;
		let id = 0
		let err: $.GoError = null! as $.GoError
		id = __goscript_pipeline.Pipeline.prototype.Next.call($.fieldRef($.unsafePointer($.pointedPart<Conn>(c), __goscriptStatic0()), "Pipeline"))
		await __goscript_pipeline.Pipeline.prototype.StartRequest.call($.fieldRef($.unsafePointer($.pointedPart<Conn>(c), __goscriptStatic0()), "Pipeline"), id)
		err = await $.pointerValue<Conn>(c).Writer.PrintfLine(format, args)
		__goscript_pipeline.Pipeline.prototype.EndRequest.call($.fieldRef($.unsafePointer($.pointedPart<Conn>(c), __goscriptStatic0()), "Pipeline"), id)
		if (err != null) {
			return [0, err]
		}
		return [id, null]
	}

	public async DotReader(): globalThis.Promise<any> {
		return await __goscript_reader.Reader.prototype.DotReader.call($.fieldRef(this, "Reader"))
	}

	public async ReadCodeLine(expectCode: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadCodeLine(expectCode)
	}

	public async ReadContinuedLine(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadContinuedLine()
	}

	public async ReadContinuedLineBytes(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadContinuedLineBytes()
	}

	public async ReadDotBytes(): globalThis.Promise<any> {
		return await __goscript_reader.Reader.prototype.ReadDotBytes.call($.fieldRef(this, "Reader"))
	}

	public async ReadDotLines(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadDotLines()
	}

	public async ReadLine(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadLine()
	}

	public async ReadLineBytes(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadLineBytes()
	}

	public async ReadMIMEHeader(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadMIMEHeader()
	}

	public async ReadResponse(expectCode: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).ReadResponse(expectCode)
	}

	public async closeDot(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).closeDot()
	}

	public async readCodeLine(expectCode: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).readCodeLine(expectCode)
	}

	public async readContinuedLineSlice(lim: any, validateFirstLine: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).readContinuedLineSlice(lim, validateFirstLine)
	}

	public async readLineSlice(lim: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).readLineSlice(lim)
	}

	public async skipSpace(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).skipSpace()
	}

	public async upcomingHeaderKeys(): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_reader.Reader>(this.Reader).upcomingHeaderKeys()
	}

	public async DotWriter(): globalThis.Promise<any> {
		return await __goscript_writer.Writer.prototype.DotWriter.call($.fieldRef(this, "Writer"))
	}

	public async PrintfLine(format: any, args: any): globalThis.Promise<any> {
		return await $.pointerValue<__goscript_writer.Writer>(this.Writer).PrintfLine(format, args)
	}

	public EndRequest(id: any): any {
		return __goscript_pipeline.Pipeline.prototype.EndRequest.call($.fieldRef(this, "Pipeline"), id)
	}

	public EndResponse(id: any): any {
		return __goscript_pipeline.Pipeline.prototype.EndResponse.call($.fieldRef(this, "Pipeline"), id)
	}

	public Next(): any {
		return __goscript_pipeline.Pipeline.prototype.Next.call($.fieldRef(this, "Pipeline"))
	}

	public async StartRequest(id: any): globalThis.Promise<any> {
		return await __goscript_pipeline.Pipeline.prototype.StartRequest.call($.fieldRef(this, "Pipeline"), id)
	}

	public async StartResponse(id: any): globalThis.Promise<any> {
		return await __goscript_pipeline.Pipeline.prototype.StartResponse.call($.fieldRef(this, "Pipeline"), id)
	}

	static __typeInfo = $.registerStructType(
		"textproto.Conn",
		() => new Conn(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Cmd", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("uint") }, { type: "error" }], pointerReceiver: true, variadic: true }, { name: "DotReader", args: [], returns: [{ type: "io.Reader" }], pointerReceiver: true }, { name: "ReadCodeLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "ReadContinuedLine", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "ReadContinuedLineBytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadDotBytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadDotLines", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadLine", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "ReadLineBytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadMIMEHeader", args: [], returns: [{ type: "textproto.MIMEHeader" }, { type: "error" }], pointerReceiver: true }, { name: "ReadResponse", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "closeDot", args: [], returns: [], pointerReceiver: true }, { name: "readCodeLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("bool") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "readContinuedLineSlice", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "readLineSlice", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "skipSpace", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "upcomingHeaderKeys", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "DotWriter", args: [], returns: [{ type: "io.WriteCloser" }], pointerReceiver: true }, { name: "PrintfLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true, variadic: true }, { name: "EndRequest", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "EndResponse", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Next", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint") }], pointerReceiver: true }, { name: "StartRequest", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "StartResponse", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		Conn,
		() => [{ name: "Reader", key: "Reader", type: "textproto.Reader", anonymous: true }, { name: "Writer", key: "Writer", type: "textproto.Writer", anonymous: true }, { name: "Pipeline", key: "Pipeline", type: "textproto.Pipeline", anonymous: true }, { name: "conn", key: "conn", type: "io.ReadWriteCloser" }]
	)
}

export function ProtocolError_Error(p: ProtocolError): string {
	return p
}

export function NewConn(conn: io.ReadWriteCloser | null): Conn | $.VarRef<Conn> | null {
	return new Conn(false, (() => { const __goscriptLiteralField0 = bufio.NewReader((conn as io.Reader | null)); return new __goscript_reader.Reader(true, __goscriptLiteralField0) })(), (() => { const __goscriptLiteralField1 = bufio.NewWriter((conn as io.Writer | null)); return new __goscript_writer.Writer(true, __goscriptLiteralField1) })(), undefined, conn)
}

export async function Dial(network: string, addr: string): globalThis.Promise<[Conn | $.VarRef<Conn> | null, $.GoError]> {
	let [c, err] = await net.Dial(network, addr)
	if (err != null) {
		return [null, err]
	}
	return [NewConn((c as io.ReadWriteCloser | null)), null]
}

export function TrimString(s: string): string {
	while (($.stringLen(s) > 0) && isASCIISpace($.indexString(s, 0))) {
		s = $.sliceStringOrBytes(s, 1, undefined)
	}
	while (($.stringLen(s) > 0) && isASCIISpace($.indexString(s, $.stringLen(s) - 1))) {
		s = $.sliceStringOrBytes(s, undefined, $.stringLen(s) - 1)
	}
	return s
}

export function TrimBytes(b: $.Slice<number>): $.Slice<number> {
	while (($.sliceLen(b) > 0) && isASCIISpace($.typedSliceIndex(b!, 0))) {
		b = $.goSlice(b, 1, undefined)
	}
	while (($.sliceLen(b) > 0) && isASCIISpace($.typedSliceIndex(b!, $.sliceLen(b) - 1))) {
		b = $.goSlice(b, undefined, $.sliceLen(b) - 1)
	}
	return b
}

export function isASCIISpace(b: number): boolean {
	return (((b == 32) || (b == 9)) || (b == 10)) || (b == 13)
}

export function isASCIILetter(b: number): boolean {
	b |= 0x20
	return (97 <= b) && (b <= 122)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 136, align: 8, kind: "struct", create: () => new Conn(), fields: [{ key: "Reader", offset: 0, layout: { size: 40, align: 8, kind: "struct", create: () => new __goscript_reader.Reader(), fields: [{ key: "R", offset: 0, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "dot", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "buf", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }] } }, { key: "Writer", offset: 40, layout: { size: 16, align: 8, kind: "struct", create: () => new __goscript_writer.Writer(), fields: [{ key: "W", offset: 0, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }, { key: "dot", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }] } }, { key: "Pipeline", offset: 56, layout: { size: 64, align: 8, kind: "struct", create: () => new __goscript_pipeline.Pipeline(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "id", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "uint" } }, { key: "request", offset: 16, layout: { size: 24, align: 8, kind: "struct", create: () => new __goscript_pipeline.sequencer(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "id", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "uint" } }, { key: "wait", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }] } }, { key: "response", offset: 40, layout: { size: 24, align: 8, kind: "struct", create: () => new __goscript_pipeline.sequencer(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "id", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "uint" } }, { key: "wait", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }] } }] } }, { key: "conn", offset: 120, layout: { size: 16, align: 8, kind: "reference", reference: "interface" } }] })
}
