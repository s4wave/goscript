// Generated file based on writer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import "@goscript/sync/index.js"
import "@goscript/bytes/index.js"
import "@goscript/errors/index.js"
import "@goscript/math/index.js"
import "@goscript/strconv/index.js"
import "@goscript/strings/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/net/index.js"
import "@goscript/bufio/index.js"
import "@goscript/io/index.js"

$.registerTypePackagePath("net/textproto", ["textproto.Writer", "textproto.dotWriter"])

export class Writer {
	public declare W: bufio.Writer | $.VarRef<bufio.Writer> | null

	public declare dot: dotWriter | $.VarRef<dotWriter> | null

	constructor(__goscriptValue?: boolean, W$?: bufio.Writer | $.VarRef<bufio.Writer> | null, dot$?: dotWriter | $.VarRef<dotWriter> | null) {
		this.W = W$ ?? (null! as bufio.Writer | $.VarRef<bufio.Writer> | null)
		this.dot = dot$ ?? (null! as dotWriter | $.VarRef<dotWriter> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Writer {
		return new Writer(true, this.W, this.dot)
	}

	public __goscriptAssign(source: Writer): this {
		this.W = source.W
		this.dot = source.dot
		return this
	}

	public async DotWriter(): globalThis.Promise<io.WriteCloser | null> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).closeDot() : Writer.prototype.closeDot.call(w));
		;(w$ as Writer).dot = new dotWriter(false, w)
		return $.interfaceValue<io.WriteCloser | null>((w$ as Writer).dot, "*textproto.dotWriter", /* @__PURE__ */ $.pointerType("textproto.dotWriter"))
	}

	public async PrintfLine(format: string, args: $.Slice<any>): globalThis.Promise<$.GoError> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Writer).closeDot() : Writer.prototype.closeDot.call(w))
		await fmt.Fprintf($.pointerValueOrNil($.interfaceValue<io.Writer | null>((w$ as Writer).W, "*bufio.Writer", /* @__PURE__ */ $.pointerType("bufio.Writer")))!, format, ...(args ?? []))
		await bufio.Writer.prototype.Write.call((w$ as Writer).W, crnl)
		return bufio.Writer.prototype.Flush.call((w$ as Writer).W)
	}

	public async closeDot(): globalThis.Promise<void> {
		const w: Writer | $.VarRef<Writer> | null = this;
		const w$: Writer = w == null ? $.pointerTarget<Writer>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<Writer>(w)
		if ((w$ as Writer).dot != null) {
			await dotWriter.prototype.Close.call((w$ as Writer).dot)
		}
	}

	static __typeInfo = $.registerStructType(
		"textproto.Writer",
		() => new Writer(),
		() => [{ name: "DotWriter", args: [], returns: [{ type: "io.WriteCloser" }], pointerReceiver: true }, { name: "PrintfLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true, variadic: true }, { name: "closeDot", args: [], returns: [], pointerReceiver: true }],
		Writer,
		() => [{ name: "W", key: "W", type: /* @__PURE__ */ $.pointerType("bufio.Writer") }, { name: "dot", key: "dot", type: /* @__PURE__ */ $.pointerType("textproto.dotWriter") }]
	)
}

export class dotWriter {
	public declare w: Writer | $.VarRef<Writer> | null

	public declare state: number

	constructor(__goscriptValue?: boolean, w$?: Writer | $.VarRef<Writer> | null, state$?: number) {
		this.w = w$ ?? (null! as Writer | $.VarRef<Writer> | null)
		this.state = state$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): dotWriter {
		return new dotWriter(true, this.w, this.state)
	}

	public __goscriptAssign(source: dotWriter): this {
		this.w = source.w
		this.state = source.state
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const d: dotWriter | $.VarRef<dotWriter> | null = this;
		const d$: dotWriter = d == null ? $.pointerTarget<dotWriter>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<dotWriter>(d)
		if (($.pointerValue<Writer>((d$ as dotWriter).w).dot === d || ($.pointerAliasesMade || ($.pointerValue<Writer>((d$ as dotWriter).w).dot as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<Writer>((d$ as dotWriter).w).dot, d))) {
			$.pointerValue<Writer>((d$ as dotWriter).w).dot = null
		}
		let bw = $.pointerValue<Writer>((d$ as dotWriter).w).W
		{
			let __goscriptSwitch0 = (d$ as dotWriter).state
			switch (__goscriptSwitch0) {
				default:
				{
					await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).WriteByte(13) : bufio.Writer.prototype.WriteByte.call(bw, 13))
				}
				case 2:
				{
					await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).WriteByte(10) : bufio.Writer.prototype.WriteByte.call(bw, 10))
				}
				case 1:
				{
					await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).Write(dotcrnl) : bufio.Writer.prototype.Write.call(bw, dotcrnl))
					break
				}
			}
		}
		return (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).Flush() : bufio.Writer.prototype.Flush.call(bw))
	}

	public async Write(b: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const d: dotWriter | $.VarRef<dotWriter> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const d$: dotWriter = d == null ? $.pointerTarget<dotWriter>(d) : (d as any).__isVarRef === true ? (d as any).value : (d as any).__goValue === undefined ? (d as any) : $.pointerTarget<dotWriter>(d)
		let bw = $.pointerValue<Writer>((d$ as dotWriter).w).W
		for (let __goscriptSliceWindow0 = $.sliceRange(b); n < __goscriptSliceWindow0.length; ) {
			let c = ((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, n)] as number)
			{
				let __goscriptSwitch1 = (d$ as dotWriter).state
				switch (__goscriptSwitch1) {
					case 0:
					case 1:
					{
						;(d$ as dotWriter).state = 3
						if (c == 46) {
							// escape leading dot
							await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).WriteByte(46) : bufio.Writer.prototype.WriteByte.call(bw, 46))
						}
					}
					case 3:
					{
						if (c == 13) {
							;(d$ as dotWriter).state = 2
						}
						if (c == 10) {
							await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).WriteByte(13) : bufio.Writer.prototype.WriteByte.call(bw, 13));
							;(d$ as dotWriter).state = 1
						}
						break
					}
					case 2:
					{
						;(d$ as dotWriter).state = 3
						if (c == 10) {
							;(d$ as dotWriter).state = 1
						}
						break
					}
				}
			}
			{
				err = await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).WriteByte(c) : bufio.Writer.prototype.WriteByte.call(bw, c))
				if (err != null) {
					break
				}
			}
			n++
		}
		return [n, err]
	}

	static __typeInfo = $.registerStructType(
		"textproto.dotWriter",
		() => new dotWriter(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		dotWriter,
		() => [{ name: "w", key: "w", type: /* @__PURE__ */ $.pointerType("textproto.Writer") }, { name: "state", key: "state", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export const wstateBegin: number = 0

export const wstateBeginLine: number = 1

export const wstateCR: number = 2

export const wstateData: number = 3

export function NewWriter(w: bufio.Writer | $.VarRef<bufio.Writer> | null): Writer | $.VarRef<Writer> | null {
	return new Writer(false, w)
}

export let crnl: $.Slice<number> = new Uint8Array([13, 10]) as $.Slice<number>

export function __goscript_set_crnl(__goscriptValue: $.Slice<number>): void {
	crnl = __goscriptValue
}

export let dotcrnl: $.Slice<number> = new Uint8Array([46, 13, 10]) as $.Slice<number>

export function __goscript_set_dotcrnl(__goscriptValue: $.Slice<number>): void {
	dotcrnl = __goscriptValue
}
