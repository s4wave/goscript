// Generated file based on reader.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as math from "@goscript/math/index.js"
import * as strconv from "@goscript/strconv/index.js"
import * as strings from "@goscript/strings/index.js"
import * as sync from "@goscript/sync/index.js"
import "@goscript/unsafe/index.js"
import type * as __goscript_header from "./header.gs.ts"
import * as __goscript_textproto from "./textproto.gs.ts"
import "@goscript/net/index.js"
import "@goscript/bufio/index.js"
import "@goscript/math/index.js"

$.registerTypePackagePath("net/textproto", ["textproto.Reader", "textproto.dotReader"])

export class Reader {
	public declare R: bufio.Reader | $.VarRef<bufio.Reader> | null

	public declare dot: dotReader | $.VarRef<dotReader> | null

	public declare buf: $.Slice<number>

	constructor(__goscriptValue?: boolean, R$?: bufio.Reader | $.VarRef<bufio.Reader> | null, dot$?: dotReader | $.VarRef<dotReader> | null, buf$?: $.Slice<number>) {
		this.R = R$ ?? (null! as bufio.Reader | $.VarRef<bufio.Reader> | null)
		this.dot = dot$ ?? (null! as dotReader | $.VarRef<dotReader> | null)
		this.buf = buf$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Reader {
		return new Reader(true, this.R, this.dot, this.buf)
	}

	public __goscriptAssign(source: Reader): this {
		this.R = source.R
		this.dot = source.dot
		this.buf = source.buf
		return this
	}

	public async DotReader(): globalThis.Promise<io.Reader | null> {
		const r: Reader | $.VarRef<Reader> | null = this;
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).closeDot() : Reader.prototype.closeDot.call(r));
		;(r$ as Reader).dot = new dotReader(false, r)
		return $.interfaceValue<io.Reader | null>((r$ as Reader).dot, "*textproto.dotReader", /* @__PURE__ */ $.pointerType("textproto.dotReader"))
	}

	public async ReadCodeLine(expectCode: number): globalThis.Promise<[number, string, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let code = 0
		let message = ""
		let err: $.GoError = null! as $.GoError
		let __goscriptTuple0: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readCodeLine(expectCode) : Reader.prototype.readCodeLine.call(r, expectCode))
		code = __goscriptTuple0[0]
		let continued: boolean = __goscriptTuple0[1]
		message = __goscriptTuple0[2]
		err = __goscriptTuple0[3]
		if ((err == null) && continued) {
			err = $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("unexpected multi-line response: %q", message) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		}
		return [code, message, err]
	}

	public async ReadContinuedLine(): globalThis.Promise<[string, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let __goscriptTuple1: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readContinuedLineSlice(-1n, noValidation) : Reader.prototype.readContinuedLineSlice.call(r, -1n, noValidation))
		let line: $.Slice<number> = __goscriptTuple1[0]
		let err: $.GoError = __goscriptTuple1[1]
		return [$.bytesToString(line), err]
	}

	public async ReadContinuedLineBytes(): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let __goscriptTuple2: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readContinuedLineSlice(-1n, noValidation) : Reader.prototype.readContinuedLineSlice.call(r, -1n, noValidation))
		let line: $.Slice<number> = __goscriptTuple2[0]
		let err: $.GoError = __goscriptTuple2[1]
		if (line != null) {
			line = bytes.Clone(line)
		}
		return [line, err]
	}

	public async ReadDotBytes(): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		return io.ReadAll($.pointerValueOrNil(await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).DotReader() : Reader.prototype.DotReader.call(r)))!)
	}

	public async ReadDotLines(): globalThis.Promise<[$.Slice<string>, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		// We could use ReadDotBytes and then Split it,
		// but reading a line at a time avoids needing a
		// large contiguous block of memory and is simpler.
		let v: $.Slice<string> = null! as $.Slice<string>
		let err: $.GoError = null! as $.GoError
		while (true) {
			let line = ""
			let __goscriptTuple3: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).ReadLine() : Reader.prototype.ReadLine.call(r))
			line = __goscriptTuple3[0]
			err = __goscriptTuple3[1]
			if (err != null) {
				if ($.comparableEqual(err, io.EOF)) {
					err = io.ErrUnexpectedEOF
				}
				break
			}

			// Dot by itself marks end; otherwise cut one dot.
			if (($.stringLen(line) > 0) && ($.indexString(line, 0) == 46)) {
				if ($.stringLen(line) == 1) {
					break
				}
				line = $.sliceStringOrBytes(line, 1, undefined)
			}
			v = $.appendOne(v, line)
		}
		return [v, err]
	}

	public async ReadLine(): globalThis.Promise<[string, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let __goscriptTuple4: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readLineSlice(-1n) : Reader.prototype.readLineSlice.call(r, -1n))
		let line: $.Slice<number> = __goscriptTuple4[0]
		let err: $.GoError = __goscriptTuple4[1]
		return [$.bytesToString(line), err]
	}

	public async ReadLineBytes(): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let __goscriptTuple5: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readLineSlice(-1n) : Reader.prototype.readLineSlice.call(r, -1n))
		let line: $.Slice<number> = __goscriptTuple5[0]
		let err: $.GoError = __goscriptTuple5[1]
		if (line != null) {
			line = bytes.Clone(line)
		}
		return [line, err]
	}

	public async ReadMIMEHeader(): globalThis.Promise<[__goscript_header.MIMEHeader, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		return readMIMEHeader(r, 9223372036854775807n, 9223372036854775807n)
	}

	public async ReadResponse(expectCode: number): globalThis.Promise<[number, string, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let code = 0
		let message = ""
		let err: $.GoError = null! as $.GoError
		let __goscriptTuple6: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readCodeLine(expectCode) : Reader.prototype.readCodeLine.call(r, expectCode))
		code = __goscriptTuple6[0]
		let continued: boolean = __goscriptTuple6[1]
		let first: string = __goscriptTuple6[2]
		err = __goscriptTuple6[3]
		let multi = continued
		let messageBuilder = $.varRef($.markAsStructValue(new strings.Builder()))
		messageBuilder.value.WriteString(first)
		while (continued) {
			let [line, __goscriptShadow0] = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).ReadLine() : Reader.prototype.ReadLine.call(r))
			if (__goscriptShadow0 != null) {
				return [0, "", __goscriptShadow0]
			}

			let code2 = 0
			let moreMessage = ""
			let __goscriptTuple7: any = parseCodeLine(line, 0)
			code2 = __goscriptTuple7[0]
			continued = __goscriptTuple7[1]
			moreMessage = __goscriptTuple7[2]
			__goscriptShadow0 = __goscriptTuple7[3]
			if ((__goscriptShadow0 != null) || (code2 != code)) {
				messageBuilder.value.WriteByte(10)
				messageBuilder.value.WriteString(strings.TrimRight(line, "\r\n"))
				continued = true
				continue
			}
			messageBuilder.value.WriteByte(10)
			messageBuilder.value.WriteString(moreMessage)
		}
		message = messageBuilder.value.String()
		if (((err != null) && multi) && (!$.stringEqual(message, ""))) {
			// replace one line error message with all lines (full message)
			err = $.interfaceValue<$.GoError>(new __goscript_textproto.Error(false, code, message), "*textproto.Error", /* @__PURE__ */ $.pointerType("textproto.Error"))
		}
		return [code, message, err]
	}

	public async closeDot(): globalThis.Promise<void> {
		const r: Reader | $.VarRef<Reader> | null = this;
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		if ((r$ as Reader).dot == null) {
			return
		}
		let buf = $.makeSlice<number>(128, undefined, "byte")
		while ((r$ as Reader).dot != null) {
			// When Read reaches EOF or an error,
			// it will set r.dot == nil.
			await dotReader.prototype.Read.call((r$ as Reader).dot, buf)
		}
	}

	public async readCodeLine(expectCode: number): globalThis.Promise<[number, boolean, string, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let code = 0
		let continued = false
		let message = ""
		let err: $.GoError = null! as $.GoError
		let __goscriptTuple8: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).ReadLine() : Reader.prototype.ReadLine.call(r))
		let line: string = __goscriptTuple8[0]
		err = __goscriptTuple8[1]
		if (err != null) {
			return [code, continued, message, err]
		}
		return parseCodeLine(line, expectCode)
	}

	public async readContinuedLineSlice(lim: bigint, validateFirstLine: ((_p0: $.Slice<number>) => $.GoError | globalThis.Promise<$.GoError>) | null): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		if (validateFirstLine == null) {
			return [null, fmt.Errorf("missing validateFirstLine func")]
		}

		// Read the first line.
		let __goscriptTuple9: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readLineSlice(lim) : Reader.prototype.readLineSlice.call(r, lim))
		let line: $.Slice<number> = __goscriptTuple9[0]
		let err: $.GoError = __goscriptTuple9[1]
		if (err != null) {
			return [null, err]
		}
		if ($.sliceLen(line) == 0) {
			return [line, null]
		}

		{
			let __goscriptShadow1 = (__goscriptAwait = validateFirstLine!(line), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			if (__goscriptShadow1 != null) {
				return [null, __goscriptShadow1]
			}
		}

		// Optimistically assume that we have started to buffer the next line
		// and it starts with an ASCII letter (the next header key), or a blank
		// line, so we can avoid copying that buffered data around in memory
		// and skipping over non-existent whitespace.
		if (bufio.Reader.prototype.Buffered.call((r$ as Reader).R) > 1) {
			let __goscriptTuple10: any = await bufio.Reader.prototype.Peek.call((r$ as Reader).R, 2)
			let peek: $.Slice<number> = __goscriptTuple10[0]
			if ((($.sliceLen(peek) > 0) && (__goscript_textproto.isASCIILetter($.typedSliceIndex(peek!, 0)) || ($.typedSliceIndex(peek!, 0) == 10))) || ((($.sliceLen(peek) == 2) && ($.typedSliceIndex(peek!, 0) == 13)) && ($.typedSliceIndex(peek!, 1) == 10))) {
				return [trim(line), null]
			}
		}

		// ReadByte or the next readLineSlice will flush the read buffer;
		// copy the slice into buf.
		;(r$ as Reader).buf = $.appendSlice($.goSlice((r$ as Reader).buf, undefined, 0), trim(line), $.byteSliceHint)

		if (lim < 0n) {
			lim = 9223372036854775807n
		}
		lim = $.int64Sub(lim, $.int64($.sliceLen((r$ as Reader).buf)))

		// Read continuation lines.
		while (await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).skipSpace() : Reader.prototype.skipSpace.call(r)) > 0) {
			;(r$ as Reader).buf = $.append((r$ as Reader).buf, 32, $.byteSliceHint)
			if ($.int64($.sliceLen((r$ as Reader).buf)) >= lim) {
				return [null, errMessageTooLarge]
			}
			let __goscriptTuple11: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readLineSlice($.int64Sub(lim, $.int64($.sliceLen((r$ as Reader).buf)))) : Reader.prototype.readLineSlice.call(r, $.int64Sub(lim, $.int64($.sliceLen((r$ as Reader).buf)))))
			let __goscriptShadow2: $.Slice<number> = __goscriptTuple11[0]
			let __goscriptShadow3: $.GoError = __goscriptTuple11[1]
			if (__goscriptShadow3 != null) {
				return [null, __goscriptShadow3]
			}
			;(r$ as Reader).buf = $.appendSlice((r$ as Reader).buf, trim(__goscriptShadow2), $.byteSliceHint)
		}
		return [(r$ as Reader).buf, null]
	}

	public async readLineSlice(lim: bigint): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).closeDot() : Reader.prototype.closeDot.call(r))
		let line: $.Slice<number> = null! as $.Slice<number>
		while (true) {
			let __goscriptTuple12: any = await bufio.Reader.prototype.ReadLine.call($.pointerValue<Reader>(r).R)
			let l: $.Slice<number> = __goscriptTuple12[0]
			let more: boolean = __goscriptTuple12[1]
			let err: $.GoError = __goscriptTuple12[2]
			if (err != null) {
				return [null, err]
			}
			if ((lim >= 0n) && (($.int64Add($.int64($.sliceLen(line)), $.int64($.sliceLen(l)))) > lim)) {
				return [null, errMessageTooLarge]
			}
			// Avoid the copy if the first call produced a full line.
			if ((line == null) && !more) {
				return [l, null]
			}
			line = $.appendSlice(line, l, $.byteSliceHint)
			if (!more) {
				break
			}
		}
		return [line, null]
	}

	public async skipSpace(): globalThis.Promise<number> {
		const r: Reader | $.VarRef<Reader> | null = this;
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		let n = 0
		while (true) {
			let [c, err] = await bufio.Reader.prototype.ReadByte.call((r$ as Reader).R)
			if (err != null) {
				// Bufio will keep err until next read.
				break
			}
			if ((c != 32) && (c != 9)) {
				bufio.Reader.prototype.UnreadByte.call((r$ as Reader).R)
				break
			}
			n++
		}
		return n
	}

	public async upcomingHeaderKeys(): globalThis.Promise<number> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let n = 0
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		// Try to determine the 'hint' size.
		await bufio.Reader.prototype.Peek.call((r$ as Reader).R, 1)
		let s = bufio.Reader.prototype.Buffered.call((r$ as Reader).R)
		if (s == 0) {
			return n
		}
		let __goscriptTuple13: any = await bufio.Reader.prototype.Peek.call((r$ as Reader).R, s)
		let peek: $.Slice<number> = __goscriptTuple13[0]
		while (($.sliceLen(peek) > 0) && (n < 1000)) {
			let line: $.Slice<number> = null! as $.Slice<number>
			let __goscriptTuple14: any = bytes.Cut(peek, nl)
			line = __goscriptTuple14[0]
			peek = __goscriptTuple14[1]
			if (($.sliceLen(line) == 0) || (($.sliceLen(line) == 1) && ($.typedSliceIndex(line!, 0) == 13))) {
				// Blank line separating headers from the body.
				break
			}
			if (($.typedSliceIndex(line!, 0) == 32) || ($.typedSliceIndex(line!, 0) == 9)) {
				// Folded continuation of the previous line.
				continue
			}
			n++
		}
		return n
	}

	static __typeInfo = $.registerStructType(
		"textproto.Reader",
		() => new Reader(),
		() => [{ name: "DotReader", args: [], returns: [{ type: "io.Reader" }], pointerReceiver: true }, { name: "ReadCodeLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "ReadContinuedLine", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "ReadContinuedLineBytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadDotBytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadDotLines", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadLine", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "ReadLineBytes", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadMIMEHeader", args: [], returns: [{ type: "textproto.MIMEHeader" }, { type: "error" }], pointerReceiver: true }, { name: "ReadResponse", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "closeDot", args: [], returns: [], pointerReceiver: true }, { name: "readCodeLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("bool") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "readContinuedLineSlice", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "readLineSlice", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "skipSpace", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "upcomingHeaderKeys", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		Reader,
		() => [{ name: "R", key: "R", type: /* @__PURE__ */ $.pointerType("bufio.Reader") }, { name: "dot", key: "dot", type: /* @__PURE__ */ $.pointerType("textproto.dotReader") }, { name: "buf", key: "buf", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }]
	)
}

export class dotReader {
	public declare r: Reader | $.VarRef<Reader> | null

	public declare state: number

	constructor(__goscriptValue?: boolean, r$?: Reader | $.VarRef<Reader> | null, state$?: number) {
		this.r = r$ ?? (null! as Reader | $.VarRef<Reader> | null)
		this.state = state$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): dotReader {
		return new dotReader(true, this.r, this.state)
	}

	public __goscriptAssign(source: dotReader): this {
		this.r = source.r
		this.state = source.state
		return this
	}

	public async Read(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const d: dotReader | $.VarRef<dotReader> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const d$: dotReader = d == null ? $.pointerTarget<dotReader>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<dotReader>(d)
		// Run data through a simple state machine to
		// elide leading dots, rewrite trailing \r\n into \n,
		// and detect ending .\r\n line.
		const stateBeginLine: number = 0
		const stateDot: number = 1
		const stateDotCR: number = 2
		const stateCR: number = 3
		const stateData: number = 4
		const stateEOF: number = 5
		let br = $.pointerValue<Reader>((d$ as dotReader).r).R
		for (let __goscriptSliceWindow2 = $.sliceRange(b); (n < __goscriptSliceWindow2.length) && ((d$ as dotReader).state != 5); ) {
			let c = 0
			let __goscriptTuple16: any = await (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bufio.Reader).ReadByte() : bufio.Reader.prototype.ReadByte.call(br))
			c = __goscriptTuple16[0]
			err = __goscriptTuple16[1]
			if (err != null) {
				if ($.comparableEqual(err, io.EOF)) {
					err = io.ErrUnexpectedEOF
				}
				break
			}
			switch ((d$ as dotReader).state) {
				case 0:
				{
					if (c == 46) {
						;(d$ as dotReader).state = 1
						continue
					}
					if (c == 13) {
						;(d$ as dotReader).state = 3
						continue
					}
					;(d$ as dotReader).state = 4
					break
				}
				case 1:
				{
					if (c == 13) {
						;(d$ as dotReader).state = 2
						continue
					}
					if (c == 10) {
						;(d$ as dotReader).state = 5
						continue
					}
					;(d$ as dotReader).state = 4
					break
				}
				case 2:
				{
					if (c == 10) {
						;(d$ as dotReader).state = 5
						continue
					}
					// Not part of .\r\n.
					// Consume leading dot and emit saved \r.
					void (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bufio.Reader).UnreadByte() : bufio.Reader.prototype.UnreadByte.call(br))
					c = 13;
					;(d$ as dotReader).state = 4
					break
				}
				case 3:
				{
					if (c == 10) {
						;(d$ as dotReader).state = 0
						break
					}
					// Not part of \r\n. Emit saved \r
					void (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bufio.Reader).UnreadByte() : bufio.Reader.prototype.UnreadByte.call(br))
					c = 13;
					;(d$ as dotReader).state = 4
					break
				}
				case 4:
				{
					if (c == 13) {
						;(d$ as dotReader).state = 3
						continue
					}
					if (c == 10) {
						;(d$ as dotReader).state = 0
					}
					break
				}
			}
			;(__goscriptSliceWindow2.backing as any[])[$.windowSlot(__goscriptSliceWindow2, n)] = c
			n++
		}
		if ((err == null) && ((d$ as dotReader).state == 5)) {
			err = io.EOF
		}
		if ((err != null) && (($.pointerValue<Reader>((d$ as dotReader).r).dot === d || ($.pointerAliasesMade || ($.pointerValue<Reader>((d$ as dotReader).r).dot as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<Reader>((d$ as dotReader).r).dot, d)))) {
			$.pointerValue<Reader>((d$ as dotReader).r).dot = null
		}
		return [n, err]
	}

	static __typeInfo = $.registerStructType(
		"textproto.dotReader",
		() => new dotReader(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		dotReader,
		() => [{ name: "r", key: "r", type: /* @__PURE__ */ $.pointerType("textproto.Reader") }, { name: "state", key: "state", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export const toLower: number = 32

export let errMessageTooLarge: $.GoError = errors.New("message too large")

export function __goscript_set_errMessageTooLarge(__goscriptValue: $.GoError): void {
	errMessageTooLarge = __goscriptValue
}

export function NewReader(r: bufio.Reader | $.VarRef<bufio.Reader> | null): Reader | $.VarRef<Reader> | null {
	return new Reader(false, r)
}

export function trim(s: $.Slice<number>): $.Slice<number> {
	let i = 0
	for (let __goscriptSliceWindow0 = $.sliceRange(s); (i < __goscriptSliceWindow0.length) && ((((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as number) == 32) || (((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as number) == 9)); ) {
		i++
	}
	s = $.goSlice(s, i, undefined)
	let n = $.sliceLen(s) - 1
	for (let __goscriptSliceWindow1 = $.sliceRange(s); (n >= 0) && ((((__goscriptSliceWindow1.backing as any[])[$.windowSlot(__goscriptSliceWindow1, n)] as number) == 32) || (((__goscriptSliceWindow1.backing as any[])[$.windowSlot(__goscriptSliceWindow1, n)] as number) == 9)); ) {
		n--
	}
	return $.goSlice(s, undefined, n + 1)
}

export function parseCodeLine(line: string, expectCode: number): [number, boolean, string, $.GoError] {
	let code = 0
	let continued = false
	let message = ""
	let err: $.GoError = null! as $.GoError
	if (($.stringLen(line) < 4) || (($.indexString(line, 3) != 32) && ($.indexString(line, 3) != 45))) {
		err = $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("short response: %q", line) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		return [code, continued, message, err]
	}
	continued = $.indexString(line, 3) == 45
	let __goscriptTuple15: any = strconv.Atoi($.sliceStringOrBytes(line, 0, 3))
	code = __goscriptTuple15[0]
	err = __goscriptTuple15[1]
	if ((err != null) || (code < 100)) {
		err = $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("invalid response code: %q", line) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
		return [code, continued, message, err]
	}
	message = $.sliceStringOrBytes(line, 4, undefined)
	if (((((1 <= expectCode) && (expectCode < 10)) && ((globalThis.Math.trunc(code / 100)) != expectCode)) || (((10 <= expectCode) && (expectCode < 100)) && ((globalThis.Math.trunc(code / 10)) != expectCode))) || (((100 <= expectCode) && (expectCode < 1000)) && (code != expectCode))) {
		err = $.interfaceValue<$.GoError>(new __goscript_textproto.Error(false, code, message), "*textproto.Error", /* @__PURE__ */ $.pointerType("textproto.Error"))
	}
	return [code, continued, message, err]
}

export let colon: $.Slice<number> = new Uint8Array([58])

export function __goscript_set_colon(__goscriptValue: $.Slice<number>): void {
	colon = __goscriptValue
}

export async function readMIMEHeader(r: Reader | $.VarRef<Reader> | null, maxMemory: bigint, maxHeaders: bigint): globalThis.Promise<[__goscript_header.MIMEHeader, $.GoError]> {
	if (maxMemory < 0n) {
		return [null, errMessageTooLarge]
	}

	// Avoid lots of small slice allocations later by allocating one
	// large one ahead of time which we'll cut up into smaller
	// slices. If this isn't big enough later, we allocate small ones.
	let strs: $.Slice<string> = null! as $.Slice<string>
	let hint = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).upcomingHeaderKeys() : Reader.prototype.upcomingHeaderKeys.call(r))
	if (hint > 0) {
		if (hint > 1000) {
			hint = 1000
		}
		strs = $.makeSlice<string>(hint, undefined, "string")
	}

	let m = $.makeMap<string, $.Slice<string>>()

	// The first line cannot start with a leading space.
	{
		let __goscriptTuple17: any = await bufio.Reader.prototype.Peek.call($.pointerValue<Reader>(r).R, 1)
		let buf: $.Slice<number> = __goscriptTuple17[0]
		let err: $.GoError = __goscriptTuple17[1]
		if ((err == null) && (($.typedSliceIndex(buf!, 0) == 32) || ($.typedSliceIndex(buf!, 0) == 9))) {
			const errorLimit: number = 80
			let __goscriptTuple18: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readLineSlice(80n) : Reader.prototype.readLineSlice.call(r, 80n))
			let line: $.Slice<number> = __goscriptTuple18[0]
			let __goscriptShadow4: $.GoError = __goscriptTuple18[1]
			if (__goscriptShadow4 != null) {
				return [m, __goscriptShadow4]
			}
			return [m, $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("malformed MIME header initial line: %q", $.interfaceValue(line, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
		}
	}

	while (true) {
		let __goscriptTuple19: any = await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).readContinuedLineSlice(maxMemory, mustHaveFieldNameColon) : Reader.prototype.readContinuedLineSlice.call(r, maxMemory, mustHaveFieldNameColon))
		let kv: $.Slice<number> = __goscriptTuple19[0]
		let err: $.GoError = __goscriptTuple19[1]
		if ($.sliceLen(kv) == 0) {
			return [m, err]
		}

		// Key ends at first colon.
		let __goscriptTuple20: any = bytes.Cut(kv, colon)
		let k: $.Slice<number> = __goscriptTuple20[0]
		let v: $.Slice<number> = __goscriptTuple20[1]
		let ok: boolean = __goscriptTuple20[2]
		if (!ok) {
			return [m, $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("malformed MIME header line: %q", $.interfaceValue(kv, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
		}
		let __goscriptTuple21: any = canonicalMIMEHeaderKey(k)
		let key: string = __goscriptTuple21[0]
		ok = __goscriptTuple21[1]
		if (!ok) {
			return [m, $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("malformed MIME header line: %q", $.interfaceValue(kv, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
		}
		for (let __goscriptRangeTarget0 = v, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let c = $.uint((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number), 8)
			if (!validHeaderValueByte(c)) {
				return [m, $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("malformed MIME header line: %q", $.interfaceValue(kv, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())]
			}
		}

		maxHeaders = $.int64Sub(maxHeaders, 1n)
		if (maxHeaders < 0n) {
			return [null, errMessageTooLarge]
		}

		// Skip initial spaces in value.
		let value = $.bytesToString(bytes.TrimLeft(v, " \t"))

		let vv: $.Slice<string> = $.mapGet<string, $.Slice<string>, $.Slice<string>>(m, key, null)[0]
		if (vv == null) {
			// Account for per-entry overhead.
			// 200 bytes is based on benchmarks circa Go 1.20.
			const mapEntryOverhead: number = 200

			maxMemory = $.int64Sub(maxMemory, $.int64($.stringLen(key)))
			maxMemory = $.int64Sub(maxMemory, 200n)
		}
		maxMemory = $.int64Sub(maxMemory, $.int64($.stringLen(value)))
		if (maxMemory < 0n) {
			return [m, errMessageTooLarge]
		}
		if ((vv == null) && ($.sliceLen(strs) > 0)) {
			// More than likely this will be a single-element key.
			// Most headers aren't multi-valued.
			// Set the capacity on strs[0] to 1, so any future append
			// won't extend the slice into the other strings.
			let __goscriptAssign0_0: $.Slice<string> = $.goSlice(strs, undefined, 1, 1)
			let __goscriptAssign0_1: $.Slice<string> = $.goSlice(strs, 1, undefined)
			vv = __goscriptAssign0_0
			strs = __goscriptAssign0_1
			$.sliceElems(vv!)[$.sliceSlot(vv!, 0)] = value
			$.mapSet(m, key, vv)
		} else {
			$.mapSet(m, key, $.appendOne(vv, value))
		}

		if (err != null) {
			return [m, err]
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export function noValidation(_p0: $.Slice<number>): $.GoError {
	return null
}

export function mustHaveFieldNameColon(line: $.Slice<number>): $.GoError {
	if (bytes.IndexByte(line, 58) < 0) {
		return $.namedValueInterfaceValue<$.GoError>((fmt.Sprintf("malformed MIME header: missing colon: %q", $.interfaceValue(line, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string), "textproto.ProtocolError", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
	}
	return null
}

export let nl: $.Slice<number> = new Uint8Array([10])

export function __goscript_set_nl(__goscriptValue: $.Slice<number>): void {
	nl = __goscriptValue
}

export function CanonicalMIMEHeaderKey(s: string): string {
	// Quick check for canonical encoding.
	let upper = true
	for (let i = 0; i < $.stringLen(s); i++) {
		let c = $.indexString(s, i)
		if (!validHeaderFieldByte(c)) {
			return s
		}
		if ((upper && (97 <= c)) && (c <= 122)) {
			let __goscriptTuple22: any = canonicalMIMEHeaderKey($.stringToBytes(s))
			s = __goscriptTuple22[0]
			return s
		}
		if ((!upper && (65 <= c)) && (c <= 90)) {
			let __goscriptTuple23: any = canonicalMIMEHeaderKey($.stringToBytes(s))
			s = __goscriptTuple23[0]
			return s
		}
		upper = c == 45
	}
	return s
}

export function validHeaderFieldByte(c: number): boolean {
	// mask is a 128-bit bitmap with 1s for allowed bytes,
	// so that the byte c can be tested with a shift and an and.
	// If c >= 128, then 1<<c and 1<<(c-64) will both be zero,
	// and this function will return false.
	const mask: number = 116972063611741436228934278030836105216
	return ($.uint64Or(($.uint64And(($.uint64Bit(c)), 288068722172624896n)), ($.uint64And(($.uint64Bit((((c - 64) & 0xff)))), 6341068274398134270n)))) != 0n
}

export function validHeaderValueByte(c: number): boolean {
	// mask is a 128-bit bitmap with 1s for allowed bytes,
	// so that the byte c can be tested with a shift and an and.
	// If c >= 128, then 1<<c and 1<<(c-64) will both be zero.
	// Since this is the obs-text range, we invert the mask to
	// create a bitmap with 1s for disallowed bytes.
	const mask: number = 170141183460469231731687303711589138944
	return ($.uint64Or(($.uint64AndNot(($.uint64Bit(c)), 18446744069414584832n)), ($.uint64AndNot(($.uint64Bit((((c - 64) & 0xff)))), 9223372036854775807n)))) == 0n
}

export function canonicalMIMEHeaderKey(a: $.Slice<number>): [string, boolean] {
	let ok = false
	if ($.sliceLen(a) == 0) {
		return ["", false]
	}

	// See if a looks like a header key. If not, return it unchanged.
	let noCanon = false
	for (let __goscriptRangeTarget1 = a, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let c = $.uint((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number), 8)
		if (validHeaderFieldByte(c)) {
			continue
		}
		// Don't canonicalize.
		if (c == 32) {
			// We accept invalid headers with a space before the
			// colon, but must not canonicalize them.
			// See https://go.dev/issue/34540.
			noCanon = true
			continue
		}
		return [$.bytesToString(a), false]
	}
	if (noCanon) {
		return [$.bytesToString(a), true]
	}

	let upper = true
	for (let __goscriptRangeTarget2 = a, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), i = 0; i < __goscriptRangeWindow2.length; i++) {
		let c = $.uint((__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + i] as number), 8)
		// Canonicalize: first letter upper case
		// and upper case after each dash.
		// (Host, User-Agent, If-Modified-Since).
		// MIME headers are ASCII only, so no Unicode issues.
		if ((upper && (97 <= c)) && (c <= 122)) {
			c = ((c - 32) & 0xff)
		} else {
			if ((!upper && (65 <= c)) && (c <= 90)) {
				c = ((c + 32) & 0xff)
			}
		}
		;(__goscriptRangeWindow2.backing as any[])[__goscriptRangeWindow2.offset + i] = c
		upper = c == 45
	}
	commonHeaderOnce.value.Do(initCommonHeader)
	// The compiler recognizes m[string(byteSlice)] as a special
	// case, so a copy of a's bytes into a new string does not
	// happen in this map lookup:
	{
		let v = $.mapGet<string, string, string>(commonHeader, $.bytesToString(a), "")[0]
		if (!$.stringEqual(v, "")) {
			return [v, true]
		}
	}
	return [$.bytesToString(a), true]
}

export let commonHeader: globalThis.Map<string, string> | null = null! as globalThis.Map<string, string> | null

export function __goscript_set_commonHeader(__goscriptValue: globalThis.Map<string, string> | null): void {
	commonHeader = __goscriptValue
}

export let commonHeaderOnce = $.varRef($.markAsStructValue(new sync.Once()))

export function __goscript_set_commonHeaderOnce(__goscriptValue: sync.Once): void {
	$.assignStruct(commonHeaderOnce.value, __goscriptValue)
}

export function initCommonHeader(): void {
	commonHeader = $.makeMap<string, string>()
	for (let __goscriptRangeTarget3 = $.arrayToSlice<string>(["Accept", "Accept-Charset", "Accept-Encoding", "Accept-Language", "Accept-Ranges", "Cache-Control", "Cc", "Connection", "Content-Id", "Content-Language", "Content-Length", "Content-Transfer-Encoding", "Content-Type", "Cookie", "Date", "Dkim-Signature", "Etag", "Expires", "From", "Host", "If-Modified-Since", "If-None-Match", "In-Reply-To", "Last-Modified", "Location", "Message-Id", "Mime-Version", "Pragma", "Received", "Referer", "Return-Path", "Server", "Set-Cookie", "Subject", "To", "User-Agent", "Via", "X-Forwarded-For", "X-Imforwards", "X-Powered-By"]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as string)
		$.mapSet(commonHeader, v, v)
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (__goscript_textproto.ProtocolError_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("string", "textproto.ProtocolError"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptAwait: any
