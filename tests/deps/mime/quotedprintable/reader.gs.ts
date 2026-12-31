// Generated file based on reader.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import "@goscript/io/index.js"

$.registerTypePackagePath("mime/quotedprintable", ["quotedprintable.Reader"])

export class Reader {
	public declare br: bufio.Reader | $.VarRef<bufio.Reader> | null

	public declare rerr: $.GoError

	public declare line: $.Slice<number>

	constructor(__goscriptValue?: boolean, br$?: bufio.Reader | $.VarRef<bufio.Reader> | null, rerr$?: $.GoError, line$?: $.Slice<number>) {
		this.br = br$ ?? (null! as bufio.Reader | $.VarRef<bufio.Reader> | null)
		this.rerr = rerr$ ?? (null! as $.GoError)
		this.line = line$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Reader {
		return new Reader(true, this.br, this.rerr, this.line)
	}

	public __goscriptAssign(source: Reader): this {
		this.br = source.br
		this.rerr = $.assignFieldValue(this.rerr, source.rerr)
		this.line = source.line
		return this
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const r: Reader | $.VarRef<Reader> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const r$: Reader = r == null ? $.pointerTarget<Reader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<Reader>(r)
		// Deviations from RFC 2045:
		// 1. in addition to "=\r\n", "=\n" is also treated as soft line break.
		// 2. it will pass through a '\r' or '\n' not preceded by '=', consistent
		//    with other broken QP encoders & decoders.
		// 3. it accepts soft line-break (=) at end of message (issue 15486); i.e.
		//    the final byte read from the underlying reader is allowed to be '=',
		//    and it will be silently ignored.
		// 4. it takes = as literal = if not followed by two hex digits
		//    but not at end of line (issue 13219).
		while ($.sliceLen(p) > 0) {
			if ($.sliceLen((r$ as Reader).line) == 0) {
				if ((r$ as Reader).rerr != null) {
					return [n, (r$ as Reader).rerr]
				}
				let __goscriptTuple0: any = await bufio.Reader.prototype.ReadSlice.call((r$ as Reader).br, 10);
				;(r$ as Reader).line = __goscriptTuple0[0];
				;(r$ as Reader).rerr = __goscriptTuple0[1]

				// Does the line end in CRLF instead of just LF?
				let hasLF = bytes.HasSuffix((r$ as Reader).line, lf)
				let hasCR = bytes.HasSuffix((r$ as Reader).line, crlf)
				let wholeLine = (r$ as Reader).line;
				;(r$ as Reader).line = bytes.TrimRightFunc(wholeLine, isQPDiscardWhitespace)
				if (bytes.HasSuffix((r$ as Reader).line, softSuffix)) {
					let rightStripped = bytes.TrimLeft($.goSlice(wholeLine, $.sliceLen((r$ as Reader).line), undefined), lwspChar);
					;(r$ as Reader).line = $.goSlice((r$ as Reader).line, undefined, $.sliceLen((r$ as Reader).line) - 1)
					if ((!bytes.HasPrefix(rightStripped, lf) && !bytes.HasPrefix(rightStripped, crlf)) && !((($.sliceLen(rightStripped) == 0) && ($.sliceLen((r$ as Reader).line) > 0)) && ($.comparableEqual((r$ as Reader).rerr, io.EOF)))) {
						;(r$ as Reader).rerr = fmt.Errorf("quotedprintable: invalid bytes after =: %q", $.interfaceValue(rightStripped, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
					}
				} else {
					if (hasLF) {
						if (hasCR) {
							;(r$ as Reader).line = $.append((r$ as Reader).line, 13, 10, $.byteSliceHint)
						} else {
							;(r$ as Reader).line = $.append((r$ as Reader).line, 10, $.byteSliceHint)
						}
					}
				}
				continue
			}
			let b = $.typedSliceIndex((r$ as Reader).line!, 0)

			switch ((true as boolean)) {
				case b == 61:
				{
					let __goscriptTuple1: any = readHexByte($.goSlice((r$ as Reader).line, 1, undefined))
					b = __goscriptTuple1[0]
					err = __goscriptTuple1[1]
					if (err != null) {
						if ((($.sliceLen((r$ as Reader).line) >= 2) && ($.typedSliceIndex((r$ as Reader).line!, 1) != 13)) && ($.typedSliceIndex((r$ as Reader).line!, 1) != 10)) {
							// Take the = as a literal =.
							b = 61
							break
						}
						return [n, err]
					}
					;(r$ as Reader).line = $.goSlice((r$ as Reader).line, 2, undefined)
					break
				}
				case ((b == 9) || (b == 13)) || (b == 10):
				{
					break
					break
				}
				case b >= 0x80:
				{
					break
					break
				}
				case (b < 32) || (b > 126):
				{
					return [n, fmt.Errorf("quotedprintable: invalid unescaped byte 0x%02x in body", $.basicInterfaceValue(b, "uint8"))]
					break
				}
			}
			$.sliceElems(p!)[$.sliceSlot(p!, 0)] = b
			p = $.goSlice(p, 1, undefined);
			;(r$ as Reader).line = $.goSlice((r$ as Reader).line, 1, undefined)
			n++
		}
		return [n, null]
	}

	static __typeInfo = $.registerStructType(
		"quotedprintable.Reader",
		() => new Reader(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		Reader,
		() => [{ name: "br", key: "br", type: /* @__PURE__ */ $.pointerType("bufio.Reader") }, { name: "rerr", key: "rerr", type: "error" }, { name: "line", key: "line", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }]
	)
}

export function NewReader(r: io.Reader | null): Reader | $.VarRef<Reader> | null {
	return (() => { const __goscriptLiteralField0 = bufio.NewReader(r); return new Reader(false, __goscriptLiteralField0) })()
}

export function fromHex(b: number): [number, $.GoError] {
	switch ((true as boolean)) {
		case (b >= 48) && (b <= 57):
		{
			return [$.uint(((b - 48) & 0xff), 8), null]
			break
		}
		case (b >= 65) && (b <= 70):
		{
			return [$.uint((((((b - 65) & 0xff)) + 10) & 0xff), 8), null]
			break
		}
		case (b >= 97) && (b <= 102):
		{
			return [$.uint((((((b - 97) & 0xff)) + 10) & 0xff), 8), null]
			break
		}
	}
	return [0, fmt.Errorf("quotedprintable: invalid hex byte 0x%02x", $.basicInterfaceValue(b, "uint8"))]
}

export function readHexByte(v: $.Slice<number>): [number, $.GoError] {
	let b = 0
	let err: $.GoError = null! as $.GoError
	if ($.sliceLen(v) < 2) {
		return [0, io.ErrUnexpectedEOF]
	}
	let hb = 0
	let lb = 0
	{
		let __goscriptTuple2: any = fromHex($.typedSliceIndex(v!, 0))
		hb = __goscriptTuple2[0]
		err = __goscriptTuple2[1]
		if (err != null) {
			return [0, err]
		}
	}
	{
		let __goscriptTuple3: any = fromHex($.typedSliceIndex(v!, 1))
		lb = __goscriptTuple3[0]
		err = __goscriptTuple3[1]
		if (err != null) {
			return [0, err]
		}
	}
	return [$.uint((((hb << 4) & 0xff)) | lb, 8), null]
}

export function isQPDiscardWhitespace(r: number): boolean {
	switch (r) {
		case 10:
		case 13:
		case 32:
		case 9:
		{
			return true
			break
		}
	}
	return false
}

export let crlf: $.Slice<number> = new Uint8Array([13, 10])

export function __goscript_set_crlf(__goscriptValue: $.Slice<number>): void {
	crlf = __goscriptValue
}

export let lf: $.Slice<number> = new Uint8Array([10])

export function __goscript_set_lf(__goscriptValue: $.Slice<number>): void {
	lf = __goscriptValue
}

export let softSuffix: $.Slice<number> = new Uint8Array([61])

export function __goscript_set_softSuffix(__goscriptValue: $.Slice<number>): void {
	softSuffix = __goscriptValue
}

export let lwspChar = " \t"

export function __goscript_set_lwspChar(__goscriptValue: string): void {
	lwspChar = __goscriptValue
}
