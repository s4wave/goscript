// Generated file based on multipart.go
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
import * as fmt from "@goscript/fmt/index.js"
import * as mediatype from "@goscript/internal/mediatype/index.js"
import * as quotedprintable from "@goscript/mime/quotedprintable/index.js"
import * as filepath from "@goscript/path/filepath/index.js"
import * as strings from "@goscript/strings/index.js"
import * as __goscript_formdata from "./formdata.gs.ts"
import * as __goscript_readmimeheader from "./readmimeheader.gs.ts"
import "@goscript/unsafe/index.js"
import "@goscript/net/textproto/reader.gs.js"
import "@goscript/crypto/rand/index.js"
import "@goscript/maps/index.js"
import "@goscript/slices/index.js"
import "@goscript/errors/index.js"
import "@goscript/math/index.js"

$.registerTypePackagePath("mime/multipart", ["multipart.Part", "multipart.stickyErrorReader", "multipart.partReader", "multipart.Reader"])

export class Part {
	// The headers of the body, if any, with the keys canonicalized
	// in the same fashion that the Go http.Request headers are.
	// For example, "foo-bar" changes case to "Foo-Bar"
	public declare Header: textproto.MIMEHeader

	public declare mr: Reader | $.VarRef<Reader> | null

	public declare dispositionParsed: boolean

	public declare formName: string

	public declare fileName: string

	// r is either a reader directly reading from mr, or it's a
	// wrapper around such a reader, decoding the
	// Content-Transfer-Encoding
	public declare r: io.Reader | null

	public declare n: number

	public declare total: bigint

	public declare err: $.GoError

	public declare readErr: $.GoError

	constructor(__goscriptValue?: boolean, Header$?: textproto.MIMEHeader, mr$?: Reader | $.VarRef<Reader> | null, dispositionParsed$?: boolean, formName$?: string, fileName$?: string, r$?: io.Reader | null, n$?: number, total$?: bigint, err$?: $.GoError, readErr$?: $.GoError) {
		this.Header = Header$ ?? (null! as textproto.MIMEHeader)
		this.mr = mr$ ?? (null! as Reader | $.VarRef<Reader> | null)
		this.dispositionParsed = dispositionParsed$ ?? false
		this.formName = formName$ ?? ""
		this.fileName = fileName$ ?? ""
		this.r = r$ ?? (null! as io.Reader | null)
		this.n = n$ ?? 0
		this.total = total$ ?? 0n
		this.err = err$ ?? (null! as $.GoError)
		this.readErr = readErr$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Part {
		return new Part(true, this.Header, this.mr, this.dispositionParsed, this.formName, this.fileName, this.r, this.n, this.total, this.err, this.readErr)
	}

	public __goscriptAssign(source: Part): this {
		this.Header = source.Header
		this.mr = source.mr
		this.dispositionParsed = source.dispositionParsed
		this.formName = source.formName
		this.fileName = source.fileName
		this.r = $.assignFieldValue(this.r, source.r)
		this.n = source.n
		this.total = source.total
		this.err = $.assignFieldValue(this.err, source.err)
		this.readErr = $.assignFieldValue(this.readErr, source.readErr)
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const p: Part | $.VarRef<Part> | null = this;
		await io.Copy($.pointerValueOrNil(io.Discard)!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(p, "*multipart.Part", /* @__PURE__ */ $.pointerType("multipart.Part")))!)
		return null
	}

	public FileName(): string {
		const p: Part | $.VarRef<Part> | null = this;
		const p$: Part = p == null ? $.pointerTarget<Part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Part>(p)
		if (!(p$ as Part).dispositionParsed) {
			void (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as Part).parseContentDisposition() : Part.prototype.parseContentDisposition.call(p))
		}
		return (p$ as Part).fileName
	}

	public FormName(): string {
		const p: Part | $.VarRef<Part> | null = this;
		const p$: Part = p == null ? $.pointerTarget<Part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Part>(p)
		// See https://tools.ietf.org/html/rfc2183 section 2 for EBNF
		// of Content-Disposition value format.
		if (!(p$ as Part).dispositionParsed) {
			void (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as Part).parseContentDisposition() : Part.prototype.parseContentDisposition.call(p))
		}
		return (p$ as Part).formName
	}

	public async Read(d: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const p: Part | $.VarRef<Part> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		return $.pointerValue<Exclude<io.Reader, null>>($.pointerValue<Part>(p).r).Read(d)
	}

	public parseContentDisposition(): void {
		const p: Part | $.VarRef<Part> | null = this;
		const p$: Part = p == null ? $.pointerTarget<Part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Part>(p);
		;(p$ as Part).dispositionParsed = true
		let v = textproto.MIMEHeader_Get((p$ as Part).Header, "Content-Disposition")
		let [d, params, err] = mediatype.Parse(v)
		if (err != null) {
			return
		}
		let paramset = $.arrayToSlice<mediatype.Param>([new mediatype.Param(true, "name"), new mediatype.Param(true, "filename", true)])
		{
			let __goscriptShadow0 = mediatype.ParseParams(params, paramset)
			if (__goscriptShadow0 != null) {
				return
			}
		}
		if ($.stringEqual(d, "form-data")) {
			;(p$ as Part).formName = $.plainSliceIndex(paramset!, 0).Value
		}
		{
			let fileName = $.plainSliceIndex(paramset!, 1).Value
			if (!$.stringEqual(fileName, "")) {
				// RFC 7578, Section 4.2 requires that if a filename is provided, the
				// directory path information must not be used.
				;(p$ as Part).fileName = filepath.Base(fileName)
			}
		}
		// Don't let a small name pin a large header value.
		if (($.stringLen(v) - $.stringLen((p$ as Part).formName)) > 64) {
			;(p$ as Part).formName = strings.Clone((p$ as Part).formName)
		}
		if (($.stringLen(v) - $.stringLen((p$ as Part).fileName)) > 64) {
			;(p$ as Part).fileName = strings.Clone((p$ as Part).fileName)
		}
	}

	public async populateHeaders(maxMIMEHeaderSize: bigint, maxMIMEHeaders: bigint): globalThis.Promise<$.GoError> {
		const p: Part | $.VarRef<Part> | null = this;
		const p$: Part = p == null ? $.pointerTarget<Part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Part>(p)
		let r = textproto.NewReader($.pointerValue<Reader>((p$ as Part).mr).bufReader)
		let __goscriptTuple0: any = await __goscript_readmimeheader.readMIMEHeader(r, maxMIMEHeaderSize, maxMIMEHeaders)
		let header: textproto.MIMEHeader = __goscriptTuple0[0]
		let err: $.GoError = __goscriptTuple0[1]
		if (err == null) {
			;(p$ as Part).Header = header
		}
		// TODO: Add a distinguishable error to net/textproto.
		if ((err != null) && ($.stringEqual((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "message too large"))) {
			err = __goscript_formdata.ErrMessageTooLarge
		}
		return err
	}

	static __typeInfo = $.registerStructType(
		"multipart.Part",
		() => new Part(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "FileName", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "FormName", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "parseContentDisposition", args: [], returns: [], pointerReceiver: true }, { name: "populateHeaders", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		Part,
		() => [{ name: "Header", key: "Header", type: "textproto.MIMEHeader" }, { name: "mr", key: "mr", type: /* @__PURE__ */ $.pointerType("multipart.Reader") }, { name: "dispositionParsed", key: "dispositionParsed", type: /* @__PURE__ */ $.basicType("bool") }, { name: "formName", key: "formName", type: /* @__PURE__ */ $.basicType("string") }, { name: "fileName", key: "fileName", type: /* @__PURE__ */ $.basicType("string") }, { name: "r", key: "r", type: "io.Reader" }, { name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }, { name: "total", key: "total", type: /* @__PURE__ */ $.basicType("int64") }, { name: "err", key: "err", type: "error" }, { name: "readErr", key: "readErr", type: "error" }]
	)
}

export class stickyErrorReader {
	public declare r: io.Reader | null

	public declare err: $.GoError

	constructor(__goscriptValue?: boolean, r$?: io.Reader | null, err$?: $.GoError) {
		this.r = r$ ?? (null! as io.Reader | null)
		this.err = err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): stickyErrorReader {
		return new stickyErrorReader(true, this.r, this.err)
	}

	public __goscriptAssign(source: stickyErrorReader): this {
		this.r = $.assignFieldValue(this.r, source.r)
		this.err = $.assignFieldValue(this.err, source.err)
		return this
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const r: stickyErrorReader | $.VarRef<stickyErrorReader> | null = this;
		let n = 0
		const r$: stickyErrorReader = r == null ? $.pointerTarget<stickyErrorReader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<stickyErrorReader>(r)
		if ((r$ as stickyErrorReader).err != null) {
			return [0, (r$ as stickyErrorReader).err]
		}
		let __goscriptTuple1: any = await $.pointerValue<Exclude<io.Reader, null>>((r$ as stickyErrorReader).r).Read(p)
		n = __goscriptTuple1[0];
		;(r$ as stickyErrorReader).err = __goscriptTuple1[1]
		return [n, (r$ as stickyErrorReader).err]
	}

	static __typeInfo = $.registerStructType(
		"multipart.stickyErrorReader",
		() => new stickyErrorReader(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		stickyErrorReader,
		() => [{ name: "r", key: "r", type: "io.Reader" }, { name: "err", key: "err", type: "error" }]
	)
}

export class partReader {
	public declare p: Part | $.VarRef<Part> | null

	constructor(__goscriptValue?: boolean, p$?: Part | $.VarRef<Part> | null) {
		this.p = p$ ?? (null! as Part | $.VarRef<Part> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): partReader {
		return new partReader(true, this.p)
	}

	public __goscriptAssign(source: partReader): this {
		this.p = source.p
		return this
	}

	public async Read(d: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const pr = this;
		let p = pr.p
		let p$: Part = p == null ? $.pointerTarget<Part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Part>(p)
		let br = $.pointerValue<Reader>((p$ as Part).mr).bufReader

		// Read into buffer until we identify some data to return,
		// or we find a reason to stop (boundary or read error).
		while (((p$ as Part).n == 0) && ((p$ as Part).err == null)) {
			let __goscriptTuple2: any = await bufio.Reader.prototype.Peek.call(br, (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bufio.Reader).Buffered() : bufio.Reader.prototype.Buffered.call(br)))
			let peek: $.Slice<number> = __goscriptTuple2[0]
			let __goscriptTuple3: any = scanUntilBoundary(peek, $.pointerValue<Reader>((p$ as Part).mr).dashBoundary, $.pointerValue<Reader>((p$ as Part).mr).nlDashBoundary, (p$ as Part).total, (p$ as Part).readErr);
			;(p$ as Part).n = __goscriptTuple3[0];
			;(p$ as Part).err = __goscriptTuple3[1]
			if (((p$ as Part).n == 0) && ((p$ as Part).err == null)) {
				// Force buffered I/O to read more into buffer.
				let __goscriptTuple4: any = await (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bufio.Reader).Peek($.sliceLen(peek) + 1) : bufio.Reader.prototype.Peek.call(br, $.sliceLen(peek) + 1));
				;(p$ as Part).readErr = __goscriptTuple4[1]
				if ($.comparableEqual((p$ as Part).readErr, io.EOF)) {
					;(p$ as Part).readErr = io.ErrUnexpectedEOF
				}
			}
		}

		// Read out from "data to return" part of buffer.
		if ((p$ as Part).n == 0) {
			return [0, (p$ as Part).err]
		}
		let n = $.sliceLen(d)
		if (n > (p$ as Part).n) {
			n = (p$ as Part).n
		}
		let __goscriptTuple5: any = await (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bufio.Reader).Read($.goSlice(d, undefined, n)) : bufio.Reader.prototype.Read.call(br, $.goSlice(d, undefined, n)))
		n = __goscriptTuple5[0];
		;(p$ as Part).total = $.int64Add((p$ as Part).total, $.int64(n));
		;(p$ as Part).n -= n
		if ((p$ as Part).n == 0) {
			return [n, (p$ as Part).err]
		}
		return [n, null]
	}

	static __typeInfo = $.registerStructType(
		"multipart.partReader",
		() => new partReader(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		partReader,
		() => [{ name: "p", key: "p", type: /* @__PURE__ */ $.pointerType("multipart.Part") }]
	)
}

export class Reader {
	public declare bufReader: bufio.Reader | $.VarRef<bufio.Reader> | null

	public declare tempDir: string

	public declare currentPart: Part | $.VarRef<Part> | null

	public declare partsRead: number

	public declare nl: $.Slice<number>

	public declare nlDashBoundary: $.Slice<number>

	public declare dashBoundaryDash: $.Slice<number>

	public declare dashBoundary: $.Slice<number>

	constructor(__goscriptValue?: boolean, bufReader$?: bufio.Reader | $.VarRef<bufio.Reader> | null, tempDir$?: string, currentPart$?: Part | $.VarRef<Part> | null, partsRead$?: number, nl$?: $.Slice<number>, nlDashBoundary$?: $.Slice<number>, dashBoundaryDash$?: $.Slice<number>, dashBoundary$?: $.Slice<number>) {
		this.bufReader = bufReader$ ?? (null! as bufio.Reader | $.VarRef<bufio.Reader> | null)
		this.tempDir = tempDir$ ?? ""
		this.currentPart = currentPart$ ?? (null! as Part | $.VarRef<Part> | null)
		this.partsRead = partsRead$ ?? 0
		this.nl = nl$ ?? (null! as $.Slice<number>)
		this.nlDashBoundary = nlDashBoundary$ ?? (null! as $.Slice<number>)
		this.dashBoundaryDash = dashBoundaryDash$ ?? (null! as $.Slice<number>)
		this.dashBoundary = dashBoundary$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Reader {
		return new Reader(true, this.bufReader, this.tempDir, this.currentPart, this.partsRead, this.nl, this.nlDashBoundary, this.dashBoundaryDash, this.dashBoundary)
	}

	public __goscriptAssign(source: Reader): this {
		this.bufReader = source.bufReader
		this.tempDir = source.tempDir
		this.currentPart = source.currentPart
		this.partsRead = source.partsRead
		this.nl = source.nl
		this.nlDashBoundary = source.nlDashBoundary
		this.dashBoundaryDash = source.dashBoundaryDash
		this.dashBoundary = source.dashBoundary
		return this
	}

	public async NextPart(): globalThis.Promise<[Part | $.VarRef<Part> | null, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		return (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).nextPart(false, 10485760n, maxMIMEHeaders()) : Reader.prototype.nextPart.call(r, false, 10485760n, maxMIMEHeaders()))
	}

	public async NextRawPart(): globalThis.Promise<[Part | $.VarRef<Part> | null, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		return (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).nextPart(true, 10485760n, maxMIMEHeaders()) : Reader.prototype.nextPart.call(r, true, 10485760n, maxMIMEHeaders()))
	}

	public async ReadForm(maxMemory: bigint): globalThis.Promise<[__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		return (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readForm(maxMemory) : Reader.prototype.readForm.call(r, maxMemory))
	}

	public isBoundaryDelimiterLine(line: $.Slice<number>): boolean {
		const r: Reader | $.VarRef<Reader> | null = this;
		let ret = false
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		// https://tools.ietf.org/html/rfc2046#section-5.1
		//   The boundary delimiter line is then defined as a line
		//   consisting entirely of two hyphen characters ("-",
		//   decimal value 45) followed by the boundary parameter
		//   value from the Content-Type header field, optional linear
		//   whitespace, and a terminating CRLF.
		if (!bytes.HasPrefix(line, (r$ as Reader).dashBoundary)) {
			return false
		}
		let rest: $.Slice<number> = $.goSlice(line, $.sliceLen((r$ as Reader).dashBoundary), undefined)
		rest = skipLWSPChar(rest)

		// On the first part, see our lines are ending in \n instead of \r\n
		// and switch into that mode if so. This is a violation of the spec,
		// but occurs in practice.
		if ((((r$ as Reader).partsRead == 0) && ($.sliceLen(rest) == 1)) && ($.typedSliceIndex(rest!, 0) == 10)) {
			;(r$ as Reader).nl = $.goSlice((r$ as Reader).nl, 1, undefined);
			;(r$ as Reader).nlDashBoundary = $.goSlice((r$ as Reader).nlDashBoundary, 1, undefined)
		}
		return bytes.Equal(rest, (r$ as Reader).nl)
	}

	public isFinalBoundary(line: $.Slice<number>): boolean {
		const r: Reader | $.VarRef<Reader> | null = this;
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		if (!bytes.HasPrefix(line, (r$ as Reader).dashBoundaryDash)) {
			return false
		}
		let rest: $.Slice<number> = $.goSlice(line, $.sliceLen((r$ as Reader).dashBoundaryDash), undefined)
		rest = skipLWSPChar(rest)
		return ($.sliceLen(rest) == 0) || bytes.Equal(rest, (r$ as Reader).nl)
	}

	public async nextPart(rawPart: boolean, maxMIMEHeaderSize: bigint, maxMIMEHeaders: bigint): globalThis.Promise<[Part | $.VarRef<Part> | null, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		if ((r$ as Reader).currentPart != null) {
			await Part.prototype.Close.call((r$ as Reader).currentPart)
		}
		if ($.stringEqual($.bytesToString((r$ as Reader).dashBoundary), "--")) {
			return [null, fmt.Errorf("multipart: boundary is empty")]
		}
		let expectNewPart = false
		while (true) {
			let __goscriptTuple6: any = await bufio.Reader.prototype.ReadSlice.call((r$ as Reader).bufReader, 10)
			let line: $.Slice<number> = __goscriptTuple6[0]
			let err: $.GoError = __goscriptTuple6[1]

			if (($.comparableEqual(err, io.EOF)) && (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).isFinalBoundary(line) : Reader.prototype.isFinalBoundary.call(r, line))) {
				// If the buffer ends in "--boundary--" without the
				// trailing "\r\n", ReadSlice will return an error
				// (since it's missing the '\n'), but this is a valid
				// multipart EOF so we need to return io.EOF instead of
				// a fmt-wrapped one.
				return [null, io.EOF]
			}
			if (err != null) {
				return [null, fmt.Errorf("multipart: NextPart: %w", (err as any))]
			}

			if ((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).isBoundaryDelimiterLine(line) : Reader.prototype.isBoundaryDelimiterLine.call(r, line))) {
				;(r$ as Reader).partsRead++
				let __goscriptTuple7: any = await newPart(r, rawPart, maxMIMEHeaderSize, maxMIMEHeaders)
				let bp: Part | $.VarRef<Part> | null = __goscriptTuple7[0]
				let __goscriptShadow1: $.GoError = __goscriptTuple7[1]
				if (__goscriptShadow1 != null) {
					return [null, __goscriptShadow1]
				}
				;(r$ as Reader).currentPart = bp
				return [bp, null]
			}

			if ((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).isFinalBoundary(line) : Reader.prototype.isFinalBoundary.call(r, line))) {
				// Expected EOF
				return [null, io.EOF]
			}

			if (expectNewPart) {
				return [null, fmt.Errorf("multipart: expecting a new Part; got line %q", $.bytesToString(line))]
			}

			if ((r$ as Reader).partsRead == 0) {
				// skip line
				continue
			}

			// Consume the "\n" or "\r\n" separator between the
			// body of the previous part and the boundary line we
			// now expect will follow. (either a new part or the
			// end boundary)
			if (bytes.Equal(line, (r$ as Reader).nl)) {
				expectNewPart = true
				continue
			}

			return [null, fmt.Errorf("multipart: unexpected line in Next(): %q", $.interfaceValue(line, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async readForm(maxMemory: bigint): globalThis.Promise<[__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let err: $.GoError = null! as $.GoError
		await using __defer = new $.AsyncDisposableStack()
		let form = new __goscript_formdata.Form(false, $.makeMap<string, $.Slice<string>>(), $.makeMap<string, $.Slice<__goscript_formdata.FileHeader | $.VarRef<__goscript_formdata.FileHeader> | null>>())
		let form$: __goscript_formdata.Form = form == null ? $.pointerTarget<__goscript_formdata.Form>(form) : (form as any).__isVarRef === true ? (form as any).value : (form as any).__goValue === undefined ? (form as any) : $.pointerTarget<__goscript_formdata.Form>(form)
		let file: os.File | $.VarRef<os.File> | null = null! as os.File | $.VarRef<os.File> | null
		let fileOff = 0n
		let numDiskFiles = 0
		let combineFiles = true
		if ($.stringEqual(godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(__goscript_formdata.multipartfiles)), "distinct")) {
			combineFiles = false
		}
		let maxParts = 1000
		{
			let s = godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(__goscript_formdata.multipartmaxparts))
			if (!$.stringEqual(s, "")) {
				{
					let [v, __goscriptShadow2] = strconv.Atoi(s)
					if ((__goscriptShadow2 == null) && (v >= 0)) {
						maxParts = v
						godebug.Setting.prototype.IncNonDefault.call($.pointerValue<godebug.Setting>(__goscript_formdata.multipartmaxparts))
					}
				}
			}
		}
		let maxHeaders = maxMIMEHeaders()

		__defer.defer(async () => { await (async () => {
			if (file != null) {
				{
					let cerr = await os.File.prototype.Close.call($.pointerValueOrNil(file))
					if (err == null) {
						err = cerr
					}
				}
			}
			if (combineFiles && (numDiskFiles > 1)) {
				for (const [__rangeKey, fhs] of (form$ as __goscript_formdata.Form).File?.entries() ?? []) {
					for (let __goscriptRangeTarget0 = fhs, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
						let fh = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as __goscript_formdata.FileHeader | $.VarRef<__goscript_formdata.FileHeader> | null)
						$.pointerValue<__goscript_formdata.FileHeader>(fh).tmpshared = true
					}
				}
			}
			if (err != null) {
				await (form !== null && (form as any).__isVarRef !== true && (form as any).__goValue === undefined ? ((form as any) as __goscript_formdata.Form).RemoveAll() : __goscript_formdata.Form.prototype.RemoveAll.call(form))
				if (file != null) {
					await os.Remove((file !== null && (file as any).__isVarRef !== true && (file as any).__goValue === undefined ? ((file as any) as os.File).Name() : os.File.prototype.Name.call($.pointerValue<os.File>(file))))
				}
			}
		})() })

		// maxFileMemoryBytes is the maximum bytes of file data we will store in memory.
		// Data past this limit is written to disk.
		// This limit strictly applies to content, not metadata (filenames, MIME headers, etc.),
		// since metadata is always stored in memory, not disk.
		//
		// maxMemoryBytes is the maximum bytes we will store in memory, including file content,
		// non-file part values, metadata, and map entry overhead.
		//
		// We reserve an additional 10 MB in maxMemoryBytes for non-file data.
		//
		// The relationship between these parameters, as well as the overly-large and
		// unconfigurable 10 MB added on to maxMemory, is unfortunate but difficult to change
		// within the constraints of the API as documented.
		if (maxMemory < 0n) {
			maxMemory = 0n
		}
		let maxFileMemoryBytes = maxMemory
		if (maxFileMemoryBytes == 9223372036854775807n) {
			maxFileMemoryBytes = $.int64Sub(maxFileMemoryBytes, 1n)
		}
		let maxMemoryBytes = $.int64Add(maxMemory, 10485760n)
		if (maxMemoryBytes <= 0n) {
			maxMemoryBytes = 9223372036854775807n
		}
		let copyBuf: $.Slice<number> = null! as $.Slice<number>
		while (true) {
			let __goscriptTuple8: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).nextPart(false, maxMemoryBytes, maxHeaders) : Reader.prototype.nextPart.call(r, false, maxMemoryBytes, maxHeaders))
			let p: Part | $.VarRef<Part> | null = __goscriptTuple8[0]
			let __goscriptShadow3: $.GoError = __goscriptTuple8[1]
			let p$: Part = p == null ? $.pointerTarget<Part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Part>(p)
			if ($.comparableEqual(__goscriptShadow3, io.EOF)) {
				break
			}
			if (__goscriptShadow3 != null) {
				const __goscriptReturn4: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow3]
				err = __goscriptReturn4[1]
				await __defer.dispose()
				return [__goscriptReturn4[0], err]
			}
			if (maxParts <= 0) {
				const __goscriptReturn5: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscript_formdata.ErrMessageTooLarge]
				err = __goscriptReturn5[1]
				await __defer.dispose()
				return [__goscriptReturn5[0], err]
			}
			maxParts--

			let name = (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as Part).FormName() : Part.prototype.FormName.call(p))
			if ($.stringEqual(name, "")) {
				continue
			}
			let filename = (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as Part).FileName() : Part.prototype.FileName.call(p))

			// Multiple values for the same key (one map entry, longer slice) are cheaper
			// than the same number of values for different keys (many map entries), but
			// using a consistent per-value cost for overhead is simpler.
			const mapEntryOverhead: number = 200
			maxMemoryBytes = $.int64Sub(maxMemoryBytes, $.int64($.stringLen(name)))
			maxMemoryBytes = $.int64Sub(maxMemoryBytes, 200n)
			if (maxMemoryBytes < 0n) {
				// We can't actually take this path, since nextPart would already have
				// rejected the MIME headers for being too large. Check anyway.
				const __goscriptReturn6: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscript_formdata.ErrMessageTooLarge]
				err = __goscriptReturn6[1]
				await __defer.dispose()
				return [__goscriptReturn6[0], err]
			}

			let b = $.varRef($.markAsStructValue(new bytes.Buffer()))

			if ($.stringEqual(filename, "")) {
				// value, store as string in memory
				let [n, __goscriptShadow4] = await io.CopyN($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic0()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(p, "*multipart.Part", /* @__PURE__ */ $.pointerType("multipart.Part")))!, $.int64Add(maxMemoryBytes, 1n))
				if ((__goscriptShadow4 != null) && (!$.comparableEqual(__goscriptShadow4, io.EOF))) {
					const __goscriptReturn7: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow4]
					err = __goscriptReturn7[1]
					await __defer.dispose()
					return [__goscriptReturn7[0], err]
				}
				maxMemoryBytes = $.int64Sub(maxMemoryBytes, n)
				if (maxMemoryBytes < 0n) {
					const __goscriptReturn8: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscript_formdata.ErrMessageTooLarge]
					err = __goscriptReturn8[1]
					await __defer.dispose()
					return [__goscriptReturn8[0], err]
				}
				$.mapSet((form$ as __goscript_formdata.Form).Value, name, $.appendOne($.mapGet<string, $.Slice<string>, $.Slice<string>>((form$ as __goscript_formdata.Form).Value, name, null)[0], b.value.String()))
				continue
			}

			// file, store in memory or on disk
			const fileHeaderSize: number = 100
			maxMemoryBytes = $.int64Sub(maxMemoryBytes, __goscript_formdata.mimeHeaderSize((p$ as Part).Header))
			maxMemoryBytes = $.int64Sub(maxMemoryBytes, 200n)
			maxMemoryBytes = $.int64Sub(maxMemoryBytes, 100n)
			if (maxMemoryBytes < 0n) {
				const __goscriptReturn9: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscript_formdata.ErrMessageTooLarge]
				err = __goscriptReturn9[1]
				await __defer.dispose()
				return [__goscriptReturn9[0], err]
			}
			for (const [__rangeKey, v] of (p$ as Part).Header?.entries() ?? []) {
				maxHeaders = $.int64Sub(maxHeaders, $.int64($.sliceLen(v)))
			}
			let fh = new __goscript_formdata.FileHeader(false, filename, (p$ as Part).Header)
			let fh$: __goscript_formdata.FileHeader = fh == null ? $.pointerTarget<__goscript_formdata.FileHeader>(fh) : (fh as any).__isVarRef === true ? (fh as any).value : (fh as any).__goValue === undefined ? (fh as any) : $.pointerTarget<__goscript_formdata.FileHeader>(fh)
			let __goscriptTuple9: any = await io.CopyN($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic0()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(p, "*multipart.Part", /* @__PURE__ */ $.pointerType("multipart.Part")))!, $.int64Add(maxFileMemoryBytes, 1n))
			let n: bigint = __goscriptTuple9[0]
			__goscriptShadow3 = __goscriptTuple9[1]
			if ((__goscriptShadow3 != null) && (!$.comparableEqual(__goscriptShadow3, io.EOF))) {
				const __goscriptReturn10: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow3]
				err = __goscriptReturn10[1]
				await __defer.dispose()
				return [__goscriptReturn10[0], err]
			}
			if (n > maxFileMemoryBytes) {
				if (file == null) {
					let __goscriptTuple10: any = await os.CreateTemp($.pointerValue<Reader>(r).tempDir, "multipart-")
					file = __goscriptTuple10[0]
					__goscriptShadow3 = __goscriptTuple10[1]
					if (__goscriptShadow3 != null) {
						const __goscriptReturn11: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow3]
						err = __goscriptReturn11[1]
						await __defer.dispose()
						return [__goscriptReturn11[0], err]
					}
				}
				numDiskFiles++
				{
					let [, __goscriptShadow6] = await os.File.prototype.Write.call($.pointerValueOrNil(file), b.value.Bytes())
					if (__goscriptShadow6 != null) {
						const __goscriptReturn12: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow6]
						err = __goscriptReturn12[1]
						await __defer.dispose()
						return [__goscriptReturn12[0], err]
					}
				}
				if (copyBuf == null) {
					copyBuf = $.makeSlice<number>(32 * 1024, undefined, "byte")
				}
				// os.File.ReadFrom will allocate its own copy buffer if we let io.Copy use it.
				class writerOnly {
					public declare Writer: io.Writer | null

					constructor(init?: Partial<{Writer?: io.Writer | null}>, __goscriptValue?: boolean) {
						this.Writer = init?.Writer ?? (null! as io.Writer | null)
						;(this as any).__goStructValue = __goscriptValue === true
					}

					public clone(): writerOnly {
						return new writerOnly(this, true)
					}

					public __goscriptAssign(source: writerOnly): this {
						this.Writer = $.assignFieldValue(this.Writer, source.Writer)
						return this
					}

					public async Write(p: any): globalThis.Promise<any> {
						return await $.pointerValue<Exclude<io.Writer | null, null>>(this.Writer).Write(p)
					}

					static __typeInfo = __goscriptType1 ??= $.registerStructType(
						"multipart.writerOnly",
						() => new writerOnly(),
						() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
						writerOnly,
						() => [{ name: "Writer", key: "Writer", type: "io.Writer", anonymous: true }]
					)
				}
				let [remainingSize, __goscriptShadow7] = await io.CopyBuffer($.structInterfaceValue<io.Writer | null>($.markAsStructValue(new writerOnly({Writer: $.interfaceValue<io.Writer | null>(file, "*os.File", __goscriptStatic2())})), "multipart.writerOnly", "multipart.writerOnly")!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(p, "*multipart.Part", /* @__PURE__ */ $.pointerType("multipart.Part")))!, copyBuf)
				if (__goscriptShadow7 != null) {
					const __goscriptReturn13: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow7]
					err = __goscriptReturn13[1]
					await __defer.dispose()
					return [__goscriptReturn13[0], err]
				}
				;(fh$ as __goscript_formdata.FileHeader).tmpfile = (file !== null && (file as any).__isVarRef !== true && (file as any).__goValue === undefined ? ((file as any) as os.File).Name() : os.File.prototype.Name.call($.pointerValue<os.File>(file)));
				;(fh$ as __goscript_formdata.FileHeader).Size = $.int64Add($.int64(b.value.Len()), remainingSize);
				;(fh$ as __goscript_formdata.FileHeader).tmpoff = fileOff
				fileOff = $.int64Add(fileOff, (fh$ as __goscript_formdata.FileHeader).Size)
				if (!combineFiles) {
					{
						let __goscriptShadow8 = await os.File.prototype.Close.call($.pointerValueOrNil(file))
						if (__goscriptShadow8 != null) {
							const __goscriptReturn14: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [null, __goscriptShadow8]
							err = __goscriptReturn14[1]
							await __defer.dispose()
							return [__goscriptReturn14[0], err]
						}
					}
					file = null
				}
			} else {
				;(fh$ as __goscript_formdata.FileHeader).content = b.value.Bytes();
				;(fh$ as __goscript_formdata.FileHeader).Size = $.int64($.sliceLen((fh$ as __goscript_formdata.FileHeader).content))
				maxFileMemoryBytes = $.int64Sub(maxFileMemoryBytes, n)
				maxMemoryBytes = $.int64Sub(maxMemoryBytes, n)
			}
			$.mapSet((form$ as __goscript_formdata.Form).File, name, $.appendOne($.mapGet<string, $.Slice<__goscript_formdata.FileHeader | $.VarRef<__goscript_formdata.FileHeader> | null>, $.Slice<__goscript_formdata.FileHeader | $.VarRef<__goscript_formdata.FileHeader> | null>>((form$ as __goscript_formdata.Form).File, name, null)[0], fh, $.appendZeros.nil))
		}

		const __goscriptReturn15: [__goscript_formdata.Form | $.VarRef<__goscript_formdata.Form> | null, $.GoError] = [form, null]
		err = __goscriptReturn15[1]
		await __defer.dispose()
		return [__goscriptReturn15[0], err]
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"multipart.Reader",
		() => new Reader(),
		() => [{ name: "NextPart", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("multipart.Part") }, { type: "error" }], pointerReceiver: true }, { name: "NextRawPart", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("multipart.Part") }, { type: "error" }], pointerReceiver: true }, { name: "ReadForm", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("multipart.Form") }, { type: "error" }], pointerReceiver: true }, { name: "isBoundaryDelimiterLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "isFinalBoundary", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "nextPart", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("multipart.Part") }, { type: "error" }], pointerReceiver: true }, { name: "readForm", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("multipart.Form") }, { type: "error" }], pointerReceiver: true }],
		Reader,
		() => [{ name: "bufReader", key: "bufReader", type: /* @__PURE__ */ $.pointerType("bufio.Reader") }, { name: "tempDir", key: "tempDir", type: /* @__PURE__ */ $.basicType("string") }, { name: "currentPart", key: "currentPart", type: /* @__PURE__ */ $.pointerType("multipart.Part") }, { name: "partsRead", key: "partsRead", type: /* @__PURE__ */ $.basicType("int") }, { name: "nl", key: "nl", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "nlDashBoundary", key: "nlDashBoundary", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "dashBoundaryDash", key: "dashBoundaryDash", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "dashBoundary", key: "dashBoundary", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }]
	)
}

export const peekBufferSize: number = 4096

export const maxMIMEHeaderSize: number = 10485760

export function NewReader(r: io.Reader | null, boundary: string): Reader | $.VarRef<Reader> | null {
	let b = $.stringToBytes("\r\n--" + boundary + "--")
	return (() => { const __goscriptLiteralField0 = bufio.NewReaderSize($.interfaceValue<io.Reader | null>(new stickyErrorReader(false, r), "*multipart.stickyErrorReader", /* @__PURE__ */ $.pointerType("multipart.stickyErrorReader")), 4096); return new Reader(false, __goscriptLiteralField0, undefined, undefined, undefined, $.goSlice(b, undefined, 2), $.goSlice(b, undefined, $.sliceLen(b) - 2), $.goSlice(b, 2, undefined), $.goSlice(b, 2, $.sliceLen(b) - 2)) })()
}

export async function newPart(mr: Reader | $.VarRef<Reader> | null, rawPart: boolean, maxMIMEHeaderSize: bigint, maxMIMEHeaders: bigint): globalThis.Promise<[Part | $.VarRef<Part> | null, $.GoError]> {
	let bp = new Part(false, $.makeMap<string, $.Slice<string>>(), mr)
	let bp$: Part = bp == null ? $.pointerTarget<Part>(bp) : (bp as any).__isVarRef === true ? (bp as any).value : (bp as any).__goValue === undefined ? (bp as any) : $.pointerTarget<Part>(bp)
	{
		let err = await (bp !== null && (bp as any).__isVarRef !== true && (bp as any).__goValue === undefined ? ((bp as any) as Part).populateHeaders(maxMIMEHeaderSize, maxMIMEHeaders) : Part.prototype.populateHeaders.call(bp, maxMIMEHeaderSize, maxMIMEHeaders))
		if (err != null) {
			return [null, err]
		}
	}
	;(bp$ as Part).r = $.structInterfaceValue<io.Reader | null>(new partReader(true, bp), "multipart.partReader", "multipart.partReader")

	// rawPart is used to switch between Part.NextPart and Part.NextRawPart.
	if (!rawPart) {
		const cte: string = "Content-Transfer-Encoding"
		if (strings.EqualFold(textproto.MIMEHeader_Get((bp$ as Part).Header, "Content-Transfer-Encoding"), "quoted-printable")) {
			textproto.MIMEHeader_Del((bp$ as Part).Header, "Content-Transfer-Encoding");
			;(bp$ as Part).r = $.interfaceValue<io.Reader | null>(quotedprintable.NewReader((bp$ as Part).r), "*quotedprintable.Reader", /* @__PURE__ */ $.pointerType("quotedprintable.Reader"))
		}
	}
	return [bp, null]
}

export function scanUntilBoundary(buf: $.Slice<number>, dashBoundary: $.Slice<number>, nlDashBoundary: $.Slice<number>, total: bigint, readErr: $.GoError): [number, $.GoError] {
	if (total == 0n) {
		// At beginning of body, allow dashBoundary.
		if (bytes.HasPrefix(buf, dashBoundary)) {
			switch (matchAfterPrefix(buf, dashBoundary, readErr)) {
				case -1:
				{
					return [$.sliceLen(dashBoundary), null]
					break
				}
				case 0:
				{
					return [0, null]
					break
				}
				case 1:
				{
					return [0, io.EOF]
					break
				}
			}
		}
		if (bytes.HasPrefix(dashBoundary, buf)) {
			return [0, readErr]
		}
	}

	// Search for "\n--boundary".
	{
		let i = bytes.Index(buf, nlDashBoundary)
		if (i >= 0) {
			switch (matchAfterPrefix($.goSlice(buf, i, undefined), nlDashBoundary, readErr)) {
				case -1:
				{
					return [i + $.sliceLen(nlDashBoundary), null]
					break
				}
				case 0:
				{
					return [i, null]
					break
				}
				case 1:
				{
					return [i, io.EOF]
					break
				}
			}
		}
	}
	if (bytes.HasPrefix(nlDashBoundary, buf)) {
		return [0, readErr]
	}

	// Otherwise, anything up to the final \n is not part of the boundary
	// and so must be part of the body.
	// Also if the section from the final \n onward is not a prefix of the boundary,
	// it too must be part of the body.
	let i = bytes.LastIndexByte(buf, $.typedSliceIndex(nlDashBoundary!, 0))
	if ((i >= 0) && bytes.HasPrefix(nlDashBoundary, $.goSlice(buf, i, undefined))) {
		return [i, null]
	}
	return [$.sliceLen(buf), readErr]
}

export function matchAfterPrefix(buf: $.Slice<number>, prefix: $.Slice<number>, readErr: $.GoError): number {
	if ($.sliceLen(buf) == $.sliceLen(prefix)) {
		if (readErr != null) {
			return 1
		}
		return 0
	}
	let c = $.typedSliceIndex(buf!, $.sliceLen(prefix))

	if ((((c == 32) || (c == 9)) || (c == 13)) || (c == 10)) {
		return 1
	}

	// Try to detect boundaryDash
	if (c == 45) {
		if ($.sliceLen(buf) == ($.sliceLen(prefix) + 1)) {
			if (readErr != null) {
				// Prefix + "-" does not match
				return -1
			}
			return 0
		}
		if ($.typedSliceIndex(buf!, $.sliceLen(prefix) + 1) == 45) {
			return 1
		}
	}

	return -1
}

export let multipartmaxheaders: godebug.Setting | $.VarRef<godebug.Setting> | null = godebug.New("multipartmaxheaders")

export function __goscript_set_multipartmaxheaders(__goscriptValue: godebug.Setting | $.VarRef<godebug.Setting> | null): void {
	multipartmaxheaders = __goscriptValue
}

export function maxMIMEHeaders(): bigint {
	{
		let s = (multipartmaxheaders !== null && (multipartmaxheaders as any).__isVarRef !== true && (multipartmaxheaders as any).__goValue === undefined ? ((multipartmaxheaders as any) as godebug.Setting).Value() : godebug.Setting.prototype.Value.call($.pointerValue<godebug.Setting>(multipartmaxheaders)))
		if (!$.stringEqual(s, "")) {
			{
				let [v, err] = strconv.ParseInt(s, 10, 64)
				if ((err == null) && (v >= 0n)) {
					void (multipartmaxheaders !== null && (multipartmaxheaders as any).__isVarRef !== true && (multipartmaxheaders as any).__goValue === undefined ? ((multipartmaxheaders as any) as godebug.Setting).IncNonDefault() : godebug.Setting.prototype.IncNonDefault.call($.pointerValue<godebug.Setting>(multipartmaxheaders)))
					return v
				}
			}
		}
	}
	return 10000n
}

export function skipLWSPChar(b: $.Slice<number>): $.Slice<number> {
	while (($.sliceLen(b) > 0) && (($.typedSliceIndex(b!, 0) == 32) || ($.typedSliceIndex(b!, 0) == 9))) {
		b = $.goSlice(b, 1, undefined)
	}
	return b
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptType1: any

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("os.File"), "os.File", () => [$.methodSignature("Chdir", [], ["error"], true), $.methodSignature("Chmod", [["mode", /* @__PURE__ */ $.basicType("uint32", "fs.FileMode")]], ["error"], true), $.methodSignature("Chown", [["uid", /* @__PURE__ */ $.basicType("int")], ["gid", /* @__PURE__ */ $.basicType("int")]], ["error"], true), $.methodSignature("Close", [], ["error"], true), $.methodSignature("Fd", [], [/* @__PURE__ */ $.basicType("uintptr")], true), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadDir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("Readdir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.FileInfo"), "error"], true), $.methodSignature("Readdirnames", [["n", /* @__PURE__ */ $.basicType("int")]], [["names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], ["err", "error"]], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [["ret", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("SetDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetReadDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetWriteDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("Stat", [], ["fs.FileInfo", "error"], true), $.methodSignature("Sync", [], ["error"], true), $.methodSignature("SyscallConn", [], ["syscall.RawConn", "error"], true), $.methodSignature("Truncate", [["size", /* @__PURE__ */ $.basicType("int64")]], ["error"], true), $.methodSignature("Write", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any
