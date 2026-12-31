// Generated file based on writer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as io from "@goscript/io/index.js"
import "@goscript/io/index.js"

$.registerTypePackagePath("mime/quotedprintable", ["quotedprintable.Writer"])

export class Writer {
	// Binary mode treats the writer's input as pure binary and processes end of
	// line bytes as binary data.
	public declare Binary: boolean

	public declare w: io.Writer | null

	public declare i: number

	public declare line: Uint8Array

	public declare cr: boolean

	constructor(__goscriptValue?: boolean, Binary$?: boolean, w$?: io.Writer | null, i$?: number, line$?: Uint8Array, cr$?: boolean) {
		this.Binary = Binary$ ?? false
		this.w = w$ ?? (null! as io.Writer | null)
		this.i = i$ ?? 0
		this.line = line$ ?? $.arrayValue(new Uint8Array(78))
		this.cr = cr$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Writer {
		return new Writer(true, this.Binary, this.w, this.i, $.cloneArrayValue(this.line, __goscriptStatic0()), this.cr)
	}

	public __goscriptAssign(source: Writer): this {
		this.Binary = source.Binary
		this.w = $.assignFieldValue(this.w, source.w)
		this.i = source.i
		this.line = $.assignFieldValue(this.line, source.line, __goscriptStatic0())
		this.cr = source.cr
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		{
			let err = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).checkLastByte() : Writer.prototype.checkLastByte.call(w))
			if (err != null) {
				return err
			}
		}

		return (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).flush() : Writer.prototype.flush.call(w))
	}

	public async Write(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const w: Writer | $.VarRef<Writer> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		for (let __goscriptRangeTarget0 = p, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			let b = $.uint((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as number), 8)
			switch ((true as boolean)) {
				case ((b >= 33) && (b <= 126)) && (b != 61):
				{
					continue
					break
				}
				case isWhitespace(b) || (!$.pointerValue<Writer>(w).Binary && ((b == 10) || (b == 13))):
				{
					continue
					break
				}
			}

			if (i > n) {
				{
					let __goscriptShadow0 = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).write($.goSlice(p, n, i)) : Writer.prototype.write.call(w, $.goSlice(p, n, i)))
					if (__goscriptShadow0 != null) {
						return [n, __goscriptShadow0]
					}
				}
				n = i
			}

			{
				let __goscriptShadow1 = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).encode(b) : Writer.prototype.encode.call(w, b))
				if (__goscriptShadow1 != null) {
					return [n, __goscriptShadow1]
				}
			}
			n++
		}

		if (n == $.sliceLen(p)) {
			return [n, null]
		}

		{
			let __goscriptShadow2 = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).write($.goSlice(p, n, undefined)) : Writer.prototype.write.call(w, $.goSlice(p, n, undefined)))
			if (__goscriptShadow2 != null) {
				return [n, __goscriptShadow2]
			}
		}

		return [$.sliceLen(p), null]
	}

	public async checkLastByte(): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		if ((w$ as Writer).i == 0) {
			return null
		}

		let b = ((w$ as Writer).line)[$.checkArrayIndex((w$ as Writer).i - 1, 78)]
		if (isWhitespace(b)) {
			;(w$ as Writer).i--
			{
				let err = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).encode(b) : Writer.prototype.encode.call(w, b))
				if (err != null) {
					return err
				}
			}
		}

		return null
	}

	public async encode(b: number): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		if (((76 - 1) - (w$ as Writer).i) < 3) {
			{
				let err = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).insertSoftLineBreak() : Writer.prototype.insertSoftLineBreak.call(w))
				if (err != null) {
					return err
				}
			}
		}

		;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i, 78)] = 61;
		;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i + 1, 78)] = $.indexByteString("\x30\x31\x32\x33\x34\x35\x36\x37\x38\x39\x41\x42\x43\x44\x45\x46", $.uintShr(b, 4, 8));
		;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i + 2, 78)] = $.indexByteString("\x30\x31\x32\x33\x34\x35\x36\x37\x38\x39\x41\x42\x43\x44\x45\x46", b & 0x0f);
		;(w$ as Writer).i += 3

		return null
	}

	public async flush(): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		{
			let [, err] = await $.pointerValue<Exclude<io.Writer, null>>((w$ as Writer).w).Write($.goSlice((w$ as Writer).line, undefined, (w$ as Writer).i))
			if (err != null) {
				return err
			}
		}

		;(w$ as Writer).i = 0
		return null
	}

	public async insertCRLF(): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w);
		;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i, 78)] = 13;
		;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i + 1, 78)] = 10;
		;(w$ as Writer).i += 2

		return (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).flush() : Writer.prototype.flush.call(w))
	}

	public async insertSoftLineBreak(): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w);
		;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i, 78)] = 61;
		;(w$ as Writer).i++

		return (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).insertCRLF() : Writer.prototype.insertCRLF.call(w))
	}

	public async write(p: $.Slice<number>): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		for (let __goscriptRangeTarget1 = p, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let b = $.uint((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as number), 8)
			if ((b == 10) || (b == 13)) {
				// If the previous byte was \r, the CRLF has already been inserted.
				if ((w$ as Writer).cr && (b == 10)) {
					;(w$ as Writer).cr = false
					continue
				}

				if (b == 13) {
					;(w$ as Writer).cr = true
				}

				{
					let err = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).checkLastByte() : Writer.prototype.checkLastByte.call(w))
					if (err != null) {
						return err
					}
				}
				{
					let err = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).insertCRLF() : Writer.prototype.insertCRLF.call(w))
					if (err != null) {
						return err
					}
				}
				continue
			}

			if ((w$ as Writer).i == 75) {
				{
					let err = await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).insertSoftLineBreak() : Writer.prototype.insertSoftLineBreak.call(w))
					if (err != null) {
						return err
					}
				}
			}

			;(w$ as Writer).line[$.checkArrayIndex((w$ as Writer).i, 78)] = b;
			;(w$ as Writer).i++;
			;(w$ as Writer).cr = false
		}

		return null
	}

	static __typeInfo = $.registerStructType(
		"quotedprintable.Writer",
		() => new Writer(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "checkLastByte", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "encode", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "flush", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "insertCRLF", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "insertSoftLineBreak", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		Writer,
		() => [{ name: "Binary", key: "Binary", type: /* @__PURE__ */ $.basicType("bool") }, { name: "w", key: "w", type: "io.Writer" }, { name: "i", key: "i", type: /* @__PURE__ */ $.basicType("int") }, { name: "line", key: "line", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 78) }, { name: "cr", key: "cr", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export const lineMaxLen: number = 76

export const upperhex: string = "0123456789ABCDEF"

export function NewWriter(w: io.Writer | null): Writer | $.VarRef<Writer> | null {
	return new Writer(false, undefined, w)
}

export function isWhitespace(b: number): boolean {
	return (b == 32) || (b == 9)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 78))
}
