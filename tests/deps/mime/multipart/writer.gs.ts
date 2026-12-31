// Generated file based on writer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as rand from "@goscript/crypto/rand/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as maps from "@goscript/maps/index.js"
import * as textproto from "@goscript/net/textproto/index.js"
import * as slices from "@goscript/slices/index.js"
import * as strings from "@goscript/strings/index.js"
import type * as iter from "@goscript/iter/index.js"
import "@goscript/internal/godebug/index.js"
import "@goscript/math/index.js"
import "@goscript/os/index.js"
import "@goscript/strconv/index.js"
import "@goscript/bufio/index.js"
import "@goscript/internal/mediatype/index.js"
import "@goscript/mime/quotedprintable/index.js"
import "@goscript/path/filepath/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/net/textproto/reader.gs.js"
import "@goscript/crypto/rand/index.js"

$.registerTypePackagePath("mime/multipart", ["multipart.Writer", "multipart.part"])

export class Writer {
	public declare w: io.Writer | null

	public declare boundary: string

	public declare lastpart: part | $.VarRef<part> | null

	constructor(__goscriptValue?: boolean, w$?: io.Writer | null, boundary$?: string, lastpart$?: part | $.VarRef<part> | null) {
		this.w = w$ ?? (null! as io.Writer | null)
		this.boundary = boundary$ ?? ""
		this.lastpart = lastpart$ ?? (null! as part | $.VarRef<part> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Writer {
		return new Writer(true, this.w, this.boundary, this.lastpart)
	}

	public __goscriptAssign(source: Writer): this {
		this.w = $.assignFieldValue(this.w, source.w)
		this.boundary = source.boundary
		this.lastpart = source.lastpart
		return this
	}

	public Boundary(): string {
		const w: Writer | $.VarRef<Writer> | null = this;
		return $.pointerValue<Writer>(w).boundary
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		if ((w$ as Writer).lastpart != null) {
			{
				let err = part.prototype.close.call((w$ as Writer).lastpart)
				if (err != null) {
					return err
				}
			}
			;(w$ as Writer).lastpart = null
		}
		let [, err] = await fmt.Fprintf($.pointerValueOrNil((w$ as Writer).w)!, "\r\n--%s--\r\n", (w$ as Writer).boundary)
		return err
	}

	public async CreateFormField(fieldname: string): globalThis.Promise<[io.Writer | null, $.GoError]> {
		const w: Writer | $.VarRef<Writer> | null = this;
		let h = $.makeMap<string, $.Slice<string>>()
		textproto.MIMEHeader_Set(h, "Content-Disposition", (fmt.Sprintf("form-data; name=\"%s\"", escapeQuotes(fieldname)) as string))
		return (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).CreatePart(h) : Writer.prototype.CreatePart.call(w, h))
	}

	public async CreateFormFile(fieldname: string, filename: string): globalThis.Promise<[io.Writer | null, $.GoError]> {
		const w: Writer | $.VarRef<Writer> | null = this;
		let h = $.makeMap<string, $.Slice<string>>()
		textproto.MIMEHeader_Set(h, "Content-Disposition", FileContentDisposition(fieldname, filename))
		textproto.MIMEHeader_Set(h, "Content-Type", "application/octet-stream")
		return (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).CreatePart(h) : Writer.prototype.CreatePart.call(w, h))
	}

	public async CreatePart(header: textproto.MIMEHeader): globalThis.Promise<[io.Writer | null, $.GoError]> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		if ((w$ as Writer).lastpart != null) {
			{
				let err = part.prototype.close.call((w$ as Writer).lastpart)
				if (err != null) {
					return [null, err]
				}
			}
		}
		let b = $.varRef($.markAsStructValue(new bytes.Buffer()))
		if ((w$ as Writer).lastpart != null) {
			fmt.Fprintf($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic0()))!, "\r\n--%s\r\n", (w$ as Writer).boundary)
		} else {
			fmt.Fprintf($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic0()))!, "--%s\r\n", (w$ as Writer).boundary)
		}

		for (let __goscriptRangeTarget1 = slices.Sorted(maps.Keys(header)), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let k = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
			for (let __goscriptRangeTarget0 = $.mapGet<string, $.Slice<string>, $.Slice<string>>(header, k, null)[0], __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
				let v = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
				fmt.Fprintf($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic0()))!, "%s: %s\r\n", k, v)
			}
		}
		fmt.Fprintf($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic0()))!, "\r\n")
		let [, err] = await io.Copy($.pointerValueOrNil((w$ as Writer).w)!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(b, "*bytes.Buffer", __goscriptStatic0()))!)
		if (err != null) {
			return [null, err]
		}
		let p = new part(false, w);
		;(w$ as Writer).lastpart = p
		return [$.interfaceValue<io.Writer | null>(p, "*multipart.part", /* @__PURE__ */ $.pointerType("multipart.part")), null]
	}

	public FormDataContentType(): string {
		const w: Writer | $.VarRef<Writer> | null = this;
		let b = $.pointerValue<Writer>(w).boundary
		// We must quote the boundary if it contains any of the
		// tspecials characters defined by RFC 2045, or space.
		if (strings.ContainsAny(b, "()<>@,;:\\\"/[]?= ")) {
			b = "\"" + b + "\""
		}
		return "multipart/form-data; boundary=" + b
	}

	public SetBoundary(boundary: string): $.GoError {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		if ((w$ as Writer).lastpart != null) {
			return errors.New("mime: SetBoundary called after write")
		}
		// rfc2046#section-5.1.1
		if (($.stringLen(boundary) < 1) || ($.stringLen(boundary) > 70)) {
			return errors.New("mime: invalid boundary length")
		}
		let end = $.stringLen(boundary) - 1
		for (let __goscriptRunes0 = $.stringRunes(boundary); __goscriptRunes0.next(); ) {
			const i = __goscriptRunes0.index
			const b = __goscriptRunes0.rune
			if ((((65 <= b) && (b <= 90)) || ((97 <= b) && (b <= 122))) || ((48 <= b) && (b <= 57))) {
				continue
			}
			switch (b) {
				case 39:
				case 40:
				case 41:
				case 43:
				case 95:
				case 44:
				case 45:
				case 46:
				case 47:
				case 58:
				case 61:
				case 63:
				{
					continue
					break
				}
				case 32:
				{
					if (i != end) {
						continue
					}
					break
				}
			}
			return errors.New("mime: invalid boundary character")
		}
		;(w$ as Writer).boundary = boundary
		return null
	}

	public async WriteField(fieldname: string, value: string): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		let [p, err] = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).CreateFormField(fieldname) : Writer.prototype.CreateFormField.call(w, fieldname))
		if (err != null) {
			return err
		}
		let __goscriptTuple0: any = await (p !== null && (p as any).__isVarRef !== true && ((p as any).__goValue === undefined || (p as any).__goType?.charCodeAt(0) !== 42) ? (p as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(p)).Write($.stringToBytes(value))
		err = __goscriptTuple0[1]
		return err
	}

	static __typeInfo = $.registerStructType(
		"multipart.Writer",
		() => new Writer(),
		() => [{ name: "Boundary", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "CreateFormField", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "io.Writer" }, { type: "error" }], pointerReceiver: true }, { name: "CreateFormFile", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "io.Writer" }, { type: "error" }], pointerReceiver: true }, { name: "CreatePart", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "io.Writer" }, { type: "error" }], pointerReceiver: true }, { name: "FormDataContentType", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "SetBoundary", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "WriteField", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		Writer,
		() => [{ name: "w", key: "w", type: "io.Writer" }, { name: "boundary", key: "boundary", type: /* @__PURE__ */ $.basicType("string") }, { name: "lastpart", key: "lastpart", type: /* @__PURE__ */ $.pointerType("multipart.part") }]
	)
}

export class part {
	public declare mw: Writer | $.VarRef<Writer> | null

	public declare closed: boolean

	public declare we: $.GoError

	constructor(__goscriptValue?: boolean, mw$?: Writer | $.VarRef<Writer> | null, closed$?: boolean, we$?: $.GoError) {
		this.mw = mw$ ?? (null! as Writer | $.VarRef<Writer> | null)
		this.closed = closed$ ?? false
		this.we = we$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): part {
		return new part(true, this.mw, this.closed, this.we)
	}

	public __goscriptAssign(source: part): this {
		this.mw = source.mw
		this.closed = source.closed
		this.we = $.assignFieldValue(this.we, source.we)
		return this
	}

	public async Write(d: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const p: part | $.VarRef<part> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const p$: part = p == null ? $.pointerTarget<part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<part>(p)
		if ((p$ as part).closed) {
			return [0, errors.New("multipart: can't write to finished part")]
		}
		let __goscriptTuple1: any = await $.pointerValue<Exclude<io.Writer, null>>($.pointerValue<Writer>((p$ as part).mw).w).Write(d)
		n = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		if (err != null) {
			;(p$ as part).we = err
		}
		return [n, err]
	}

	public close(): $.GoError {
		const p: part | $.VarRef<part> | null = this;
		const p$: part = p == null ? $.pointerTarget<part>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<part>(p);
		;(p$ as part).closed = true
		return (p$ as part).we
	}

	static __typeInfo = $.registerStructType(
		"multipart.part",
		() => new part(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "close", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		part,
		() => [{ name: "mw", key: "mw", type: /* @__PURE__ */ $.pointerType("multipart.Writer") }, { name: "closed", key: "closed", type: /* @__PURE__ */ $.basicType("bool") }, { name: "we", key: "we", type: "error" }]
	)
}

export async function NewWriter(w: io.Writer | null): globalThis.Promise<Writer | $.VarRef<Writer> | null> {
	return (await (async () => { const __goscriptLiteralField0 = await randomBoundary(); return new Writer(false, w, __goscriptLiteralField0) })())
}

export async function randomBoundary(): globalThis.Promise<string> {
	let buf: Uint8Array = $.arrayValue(new Uint8Array(30))
	let [, err] = await io.ReadFull($.pointerValueOrNil(rand.Reader)!, $.goSlice(buf, undefined, undefined))
	if (err != null) {
		$.panic((err as any))
	}
	return (fmt.Sprintf("%x", $.interfaceValue($.goSlice(buf, undefined, undefined), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string)
}

export let quoteEscaper: strings.Replacer | $.VarRef<strings.Replacer> | null = strings.NewReplacer("\\", "\\\\", "\"", "\\\"", "\r", "%0D", "\n", "%0A")

export function __goscript_set_quoteEscaper(__goscriptValue: strings.Replacer | $.VarRef<strings.Replacer> | null): void {
	quoteEscaper = __goscriptValue
}

export function escapeQuotes(s: string): string {
	return (quoteEscaper !== null && (quoteEscaper as any).__isVarRef !== true && (quoteEscaper as any).__goValue === undefined ? ((quoteEscaper as any) as strings.Replacer).Replace(s) : strings.Replacer.prototype.Replace.call($.pointerValue<strings.Replacer>(quoteEscaper), s))
}

export function FileContentDisposition(fieldname: string, filename: string): string {
	return (fmt.Sprintf("form-data; name=\"%s\"; filename=\"%s\"", escapeQuotes(fieldname), escapeQuotes(filename)) as string)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}
