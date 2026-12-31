// Generated file based on package_import_bufio.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as io from "@goscript/io/index.js"
import * as strings from "@goscript/strings/index.js"

export class shortReader {
	public declare data: $.Slice<number>

	public declare limit: number

	public declare pos: number

	constructor(__goscriptValue?: boolean, data$?: $.Slice<number>, limit$?: number, pos$?: number) {
		this.data = data$ ?? (null! as $.Slice<number>)
		this.limit = limit$ ?? 0
		this.pos = pos$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): shortReader {
		return new shortReader(true, this.data, this.limit, this.pos)
	}

	public __goscriptAssign(source: shortReader): this {
		this.data = source.data
		this.limit = source.limit
		this.pos = source.pos
		return this
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		const r: shortReader | $.VarRef<shortReader> | null = this;
		const r$: shortReader = r == null ? $.pointerTarget<shortReader>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<shortReader>(r)
		if ((r$ as shortReader).pos >= $.sliceLen((r$ as shortReader).data)) {
			return [0, io.EOF]
		}
		let n = $.sliceLen(p)
		if (n > (r$ as shortReader).limit) {
			n = (r$ as shortReader).limit
		}
		{
			let rest = $.sliceLen((r$ as shortReader).data) - (r$ as shortReader).pos
			if (n > rest) {
				n = rest
			}
		}
		$.copy(p, $.goSlice((r$ as shortReader).data, (r$ as shortReader).pos, (r$ as shortReader).pos + n));
		;(r$ as shortReader).pos += n
		return [n, null]
	}

	static __typeInfo = $.registerStructType(
		"main.shortReader",
		() => new shortReader(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		shortReader,
		() => [{ name: "data", key: "data", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "limit", key: "limit", type: /* @__PURE__ */ $.basicType("int") }, { name: "pos", key: "pos", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class failWriter {
	public declare limit: number

	public declare buf: bytes.Buffer

	public declare err: $.GoError

	constructor(__goscriptValue?: boolean, limit$?: number, buf$?: bytes.Buffer, err$?: $.GoError) {
		this.limit = limit$ ?? 0
		this.buf = buf$ ?? $.markAsStructValue(new bytes.Buffer())
		this.err = err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): failWriter {
		return new failWriter(true, this.limit, $.markAsStructValue($.cloneStructValue(this.buf)), this.err)
	}

	public __goscriptAssign(source: failWriter): this {
		this.limit = source.limit
		$.assignStruct(this.buf, source.buf)
		this.err = $.assignFieldValue(this.err, source.err)
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		const w: failWriter | $.VarRef<failWriter> | null = this;
		const w$: failWriter = w == null ? $.pointerTarget<failWriter>(w) : (w as any).__isVarRef === true ? (w as any).value : (w as any).__goValue === undefined ? (w as any) : $.pointerTarget<failWriter>(w)
		if ((w$ as failWriter).buf.Len() >= (w$ as failWriter).limit) {
			return [0, (w$ as failWriter).err]
		}
		let n = $.sliceLen(p)
		{
			let room = (w$ as failWriter).limit - (w$ as failWriter).buf.Len()
			if (n > room) {
				n = room
			}
		}
		void (w$ as failWriter).buf.Write($.goSlice(p, undefined, n))
		if (n < $.sliceLen(p)) {
			return [n, (w$ as failWriter).err]
		}
		return [n, null]
	}

	static __typeInfo = $.registerStructType(
		"main.failWriter",
		() => new failWriter(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		failWriter,
		() => [{ name: "limit", key: "limit", type: /* @__PURE__ */ $.basicType("int") }, { name: "buf", key: "buf", type: __goscriptStatic0(), goSize: [40, 8] }, { name: "err", key: "err", type: "error" }]
	)
}

export async function main(): globalThis.Promise<void> {
	let reader = bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader("alpha beta\ngamma delta\n"), "*strings.Reader", __goscriptStatic1()))
	await $.println("Size:", (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).Size() : bufio.Reader.prototype.Size.call(reader)))
	await $.println("Buffered:", (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).Buffered() : bufio.Reader.prototype.Buffered.call(reader)))

	// Peek fills the buffer once and reports the bytes without consuming them.
	let __goscriptTuple0: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).Peek(5) : bufio.Reader.prototype.Peek.call(reader, 5))
	let head: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	await $.println("Peek:", $.bytesToString(head), err == null)
	await $.println("Buffered after Peek:", (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).Buffered() : bufio.Reader.prototype.Buffered.call(reader)))
	let __goscriptTuple1: any = await bufio.Reader.prototype.Peek.call(reader, (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).Size() : bufio.Reader.prototype.Size.call(reader)) + 1)
	err = __goscriptTuple1[1]
	await $.println("Peek too large:", $.comparableEqual(err, bufio.ErrBufferFull))

	// ReadRune and UnreadRune step over runes; UnreadRune refuses twice.
	let __goscriptTuple2: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadRune() : bufio.Reader.prototype.ReadRune.call(reader))
	let r: number = __goscriptTuple2[0]
	let size: number = __goscriptTuple2[1]
	err = __goscriptTuple2[2]
	await $.println("ReadRune:", $.runeToString(r), size, err == null)
	await $.println("UnreadRune:", (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).UnreadRune() : bufio.Reader.prototype.UnreadRune.call(reader)) == null, $.comparableEqual((reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).UnreadRune() : bufio.Reader.prototype.UnreadRune.call(reader)), bufio.ErrInvalidUnreadRune))
	let __goscriptTuple3: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadRune() : bufio.Reader.prototype.ReadRune.call(reader))
	r = __goscriptTuple3[0]
	size = __goscriptTuple3[1]
	err = __goscriptTuple3[2]
	await $.println("ReadRune again:", $.runeToString(r), size, err == null)

	// ReadByte and UnreadByte.
	let __goscriptTuple4: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadByte() : bufio.Reader.prototype.ReadByte.call(reader))
	let c: number = __goscriptTuple4[0]
	err = __goscriptTuple4[1]
	await $.println("ReadByte:", $.runeToString(c), err == null)
	await $.println("UnreadByte:", (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).UnreadByte() : bufio.Reader.prototype.UnreadByte.call(reader)) == null)
	let __goscriptTuple5: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadByte() : bufio.Reader.prototype.ReadByte.call(reader))
	c = __goscriptTuple5[0]
	err = __goscriptTuple5[1]
	await $.println("ReadByte twice:", $.runeToString(c), err == null, (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).UnreadByte() : bufio.Reader.prototype.UnreadByte.call(reader)) == null)
	let __goscriptTuple6: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadByte() : bufio.Reader.prototype.ReadByte.call(reader))
	c = __goscriptTuple6[0]
	err = __goscriptTuple6[1]
	await $.println("UnreadByte twice:", $.runeToString(c), err == null, $.comparableEqual((reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).UnreadByte() : bufio.Reader.prototype.UnreadByte.call(reader)), bufio.ErrInvalidUnreadByte))

	// ReadSlice returns a partial buffer with ErrBufferFull at the boundary.
	let __goscriptTuple7: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadSlice(10) : bufio.Reader.prototype.ReadSlice.call(reader, 10))
	let line: $.Slice<number> = __goscriptTuple7[0]
	err = __goscriptTuple7[1]
	await $.println("ReadSlice:", $.bytesToString(line), err == null)
	let full = bufio.NewReaderSize($.interfaceValue<io.Reader | null>(strings.NewReader(strings.Repeat("x", 8) + "end"), "*strings.Reader", __goscriptStatic1()), 8)
	let __goscriptTuple8: any = await (full !== null && (full as any).__isVarRef !== true && (full as any).__goValue === undefined ? ((full as any) as bufio.Reader).ReadSlice(101) : bufio.Reader.prototype.ReadSlice.call(full, 101))
	let part: $.Slice<number> = __goscriptTuple8[0]
	err = __goscriptTuple8[1]
	await $.println("ReadSlice full:", $.bytesToString(part), $.comparableEqual(err, bufio.ErrBufferFull))

	// ReadBytes and ReadString return new data up to and including the delimiter.
	let __goscriptTuple9: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadBytes(10) : bufio.Reader.prototype.ReadBytes.call(reader, 10))
	let rest: $.Slice<number> = __goscriptTuple9[0]
	err = __goscriptTuple9[1]
	await $.println("ReadBytes:", $.bytesToString(rest), err == null)
	let __goscriptTuple10: any = await (reader !== null && (reader as any).__isVarRef !== true && (reader as any).__goValue === undefined ? ((reader as any) as bufio.Reader).ReadString(0x15) : bufio.Reader.prototype.ReadString.call(reader, 0x15))
	let tail: string = __goscriptTuple10[0]
	err = __goscriptTuple10[1]
	await $.println("ReadString missing:", $.stringLen(tail), $.comparableEqual(err, io.EOF))

	// Discard counts the bytes it skips, including a negative request.
	let buffered = bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader("0123456789"), "*strings.Reader", __goscriptStatic1()))
	let __goscriptTuple11: any = await (buffered !== null && (buffered as any).__isVarRef !== true && (buffered as any).__goValue === undefined ? ((buffered as any) as bufio.Reader).Discard(4) : bufio.Reader.prototype.Discard.call(buffered, 4))
	let skipped: number = __goscriptTuple11[0]
	err = __goscriptTuple11[1]
	await $.println("Discard:", skipped, err == null)
	let __goscriptTuple12: any = await (buffered !== null && (buffered as any).__isVarRef !== true && (buffered as any).__goValue === undefined ? ((buffered as any) as bufio.Reader).Discard(-1) : bufio.Reader.prototype.Discard.call(buffered, -1))
	skipped = __goscriptTuple12[0]
	err = __goscriptTuple12[1]
	await $.println("Discard negative:", skipped, $.comparableEqual(err, bufio.ErrNegativeCount))
	let __goscriptTuple13: any = await (buffered !== null && (buffered as any).__isVarRef !== true && (buffered as any).__goValue === undefined ? ((buffered as any) as bufio.Reader).Discard(100) : bufio.Reader.prototype.Discard.call(buffered, 100))
	skipped = __goscriptTuple13[0]
	err = __goscriptTuple13[1]
	await $.println("Discard past end:", skipped, $.comparableEqual(err, io.EOF))

	// A writer buffers writes until it fills or flushes.
	let out = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let writer = bufio.NewWriterSize($.interfaceValue<io.Writer | null>(out, "*bytes.Buffer", __goscriptStatic2()), 8)
	await $.println("Writer Size/Available/Buffered:", (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Size() : bufio.Writer.prototype.Size.call(writer)), (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Available() : bufio.Writer.prototype.Available.call(writer)), (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Buffered() : bufio.Writer.prototype.Buffered.call(writer)))
	let __goscriptTuple14: any = await (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).WriteString("ab") : bufio.Writer.prototype.WriteString.call(writer, "ab"))
	let n: number = __goscriptTuple14[0]
	err = __goscriptTuple14[1]
	await $.println("WriteString:", n, err == null, (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Buffered() : bufio.Writer.prototype.Buffered.call(writer)), (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Available() : bufio.Writer.prototype.Available.call(writer)))
	err = await (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).WriteByte(99) : bufio.Writer.prototype.WriteByte.call(writer, 99))
	await $.println("WriteByte:", err == null, (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Buffered() : bufio.Writer.prototype.Buffered.call(writer)))
	let __goscriptTuple15: any = await (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).WriteRune(233) : bufio.Writer.prototype.WriteRune.call(writer, 233))
	n = __goscriptTuple15[0]
	err = __goscriptTuple15[1]
	await $.println("WriteRune:", n, err == null, (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Buffered() : bufio.Writer.prototype.Buffered.call(writer)))
	let __goscriptTuple16: any = await (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Write(new Uint8Array([100, 101, 102, 103, 104, 105, 106])) : bufio.Writer.prototype.Write.call(writer, new Uint8Array([100, 101, 102, 103, 104, 105, 106])))
	let count: number = __goscriptTuple16[0]
	err = __goscriptTuple16[1]
	await $.println("Write:", count, err == null, out.value.String(), (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Buffered() : bufio.Writer.prototype.Buffered.call(writer)))
	await $.println("Flush:", await (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Flush() : bufio.Writer.prototype.Flush.call(writer)) == null, out.value.String(), (writer !== null && (writer as any).__isVarRef !== true && (writer as any).__goValue === undefined ? ((writer as any) as bufio.Writer).Buffered() : bufio.Writer.prototype.Buffered.call(writer)))

	// WriteRune reports the byte width of the rune it wrote.
	let wide = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let wideW = bufio.NewWriterSize($.interfaceValue<io.Writer | null>(wide, "*bytes.Buffer", __goscriptStatic2()), 8)
	let __goscriptTuple17: any = await (wideW !== null && (wideW as any).__isVarRef !== true && (wideW as any).__goValue === undefined ? ((wideW as any) as bufio.Writer).WriteRune(0x4e16) : bufio.Writer.prototype.WriteRune.call(wideW, 0x4e16))
	n = __goscriptTuple17[0]
	err = __goscriptTuple17[1]
	await $.println("WriteRune width:", n, err == null)
	let __goscriptTuple18: any = await (wideW !== null && (wideW as any).__isVarRef !== true && (wideW as any).__goValue === undefined ? ((wideW as any) as bufio.Writer).WriteRune(-1) : bufio.Writer.prototype.WriteRune.call(wideW, -1))
	n = __goscriptTuple18[0]
	err = __goscriptTuple18[1]
	await $.println("WriteRune invalid:", n, err == null, await (wideW !== null && (wideW as any).__isVarRef !== true && (wideW as any).__goValue === undefined ? ((wideW as any) as bufio.Writer).Flush() : bufio.Writer.prototype.Flush.call(wideW)) == null, wide.value.String())

	// ReadFrom drains a reader into the writer.
	let copied = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let drain = bufio.NewWriter($.interfaceValue<io.Writer | null>(copied, "*bytes.Buffer", __goscriptStatic2()))
	let __goscriptTuple19: any = await (drain !== null && (drain as any).__isVarRef !== true && (drain as any).__goValue === undefined ? ((drain as any) as bufio.Writer).ReadFrom($.interfaceValue<io.Reader | null>(strings.NewReader("streamed text"), "*strings.Reader", __goscriptStatic1())) : bufio.Writer.prototype.ReadFrom.call(drain, $.interfaceValue<io.Reader | null>(strings.NewReader("streamed text"), "*strings.Reader", __goscriptStatic1())))
	let _from: bigint = __goscriptTuple19[0]
	err = __goscriptTuple19[1]
	await $.println("ReadFrom:", _from, err == null, copied.value.String())
	await $.println("ReadFrom flush:", await (drain !== null && (drain as any).__isVarRef !== true && (drain as any).__goValue === undefined ? ((drain as any) as bufio.Writer).Flush() : bufio.Writer.prototype.Flush.call(drain)) == null)

	// A writer that fails stops a write and reports the error.
	let broken = (() => { const __goscriptLiteralField0 = errors.New("disk full"); return new failWriter(false, 2, undefined, __goscriptLiteralField0) })()
	let bw = bufio.NewWriterSize($.interfaceValue<io.Writer | null>(broken, "*main.failWriter", /* @__PURE__ */ $.pointerType("main.failWriter")), 16)
	let __goscriptTuple20: any = await (bw !== null && (bw as any).__isVarRef !== true && (bw as any).__goValue === undefined ? ((bw as any) as bufio.Writer).Write(new Uint8Array([97, 98, 99, 100, 101, 102])) : bufio.Writer.prototype.Write.call(bw, new Uint8Array([97, 98, 99, 100, 101, 102])))
	n = __goscriptTuple20[0]
	err = __goscriptTuple20[1]
	await $.println("Write to failing writer:", n, err != null, (err != null) && ($.stringEqual((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "disk full")))

	// A short reader surfaces its data through the buffered reader.
	let short = bufio.NewReaderSize($.interfaceValue<io.Reader | null>(new shortReader(false, new Uint8Array([97, 98, 99, 100, 101, 102, 103, 104, 105, 106]), 3), "*main.shortReader", /* @__PURE__ */ $.pointerType("main.shortReader")), 4)
	let __goscriptTuple21: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(short, "*bufio.Reader", /* @__PURE__ */ $.pointerType("bufio.Reader")))!)
	let all: $.Slice<number> = __goscriptTuple21[0]
	err = __goscriptTuple21[1]
	await $.println("ReadAll short:", $.bytesToString(all), err == null)

	// Scanner tokens split on words, lines, runes and bytes.
	let scanner: bufio.Scanner | $.VarRef<bufio.Scanner> | null = bufio.NewScanner($.interfaceValue<io.Reader | null>(strings.NewReader("one two\nthree\n"), "*strings.Reader", __goscriptStatic1()))
	void (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Split(bufio.ScanWords) : bufio.Scanner.prototype.Split.call(scanner, bufio.ScanWords))
	let words = 0
	while (await (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(scanner))) {
		words++
	}
	await $.println("ScanWords:", words, (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Err() : bufio.Scanner.prototype.Err.call(scanner)) == null)
	scanner = bufio.NewScanner($.interfaceValue<io.Reader | null>(strings.NewReader("a\nb\n"), "*strings.Reader", __goscriptStatic1()))
	let lines = 0
	while (await (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(scanner))) {
		lines++
	}
	await $.println("ScanLines:", lines)
	scanner = bufio.NewScanner($.interfaceValue<io.Reader | null>(strings.NewReader("\xe4\xb8\x96\xe7\x95\x8c"), "*strings.Reader", __goscriptStatic1()))
	void (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Split(bufio.ScanRunes) : bufio.Scanner.prototype.Split.call(scanner, bufio.ScanRunes))
	let runes = 0
	while (await (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(scanner))) {
		runes++
	}
	await $.println("ScanRunes:", runes)
	scanner = bufio.NewScanner($.interfaceValue<io.Reader | null>(strings.NewReader("abc"), "*strings.Reader", __goscriptStatic1()))
	void (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Split(bufio.ScanBytes) : bufio.Scanner.prototype.Split.call(scanner, bufio.ScanBytes))
	let nbytes = 0
	while (await (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(scanner))) {
		nbytes++
	}
	await $.println("ScanBytes:", nbytes)
	let big = bufio.NewScanner($.interfaceValue<io.Reader | null>(strings.NewReader(strings.Repeat("z", 20)), "*strings.Reader", __goscriptStatic1()))
	void (big !== null && (big as any).__isVarRef !== true && (big as any).__goValue === undefined ? ((big as any) as bufio.Scanner).Buffer($.makeSlice<number>(4, undefined, "byte"), 8) : bufio.Scanner.prototype.Buffer.call(big, $.makeSlice<number>(4, undefined, "byte"), 8))
	await $.println("Scan too long:", await (big !== null && (big as any).__isVarRef !== true && (big as any).__goValue === undefined ? ((big as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(big)), $.comparableEqual((big !== null && (big as any).__isVarRef !== true && (big as any).__goValue === undefined ? ((big as any) as bufio.Scanner).Err() : bufio.Scanner.prototype.Err.call(big)), bufio.ErrTooLong))
	await $.println("MaxScanTokenSize:", 65536)

	// Scanner stops at the first error a split function returns.
	let stop = bufio.NewScanner($.interfaceValue<io.Reader | null>(strings.NewReader("xxxx"), "*strings.Reader", __goscriptStatic1()))
	bufio.Scanner.prototype.Split.call(stop, $.functionValue((data: $.Slice<number>, atEOF: boolean): [number, $.Slice<number>, $.GoError] => {
		return [0, null, errors.New("stop here")]
	}, __goscriptStatic3()))
	await $.println("Scan error:", await (stop !== null && (stop as any).__isVarRef !== true && (stop as any).__goValue === undefined ? ((stop as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(stop)), ((stop !== null && (stop as any).__isVarRef !== true && (stop as any).__goValue === undefined ? ((stop as any) as bufio.Scanner).Err() : bufio.Scanner.prototype.Err.call(stop)) != null) && ($.stringEqual((__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>((stop !== null && (stop as any).__isVarRef !== true && (stop as any).__goValue === undefined ? ((stop as any) as bufio.Scanner).Err() : bufio.Scanner.prototype.Err.call(stop))).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "stop here")))

	// ReadWriter reads through its Reader and writes through its Writer.
	let rwOut = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let rw = bufio.NewReadWriter(bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader("in"), "*strings.Reader", __goscriptStatic1())), bufio.NewWriter($.interfaceValue<io.Writer | null>(rwOut, "*bytes.Buffer", __goscriptStatic2())))
	let __goscriptTuple22: any = await $.pointerValue<bufio.Reader>($.pointerValue<bufio.ReadWriter>(rw).Reader).ReadByte()
	let got: number = __goscriptTuple22[0]
	err = __goscriptTuple22[1]
	await $.println("ReadWriter read:", $.runeToString(got), err == null)
	let __goscriptTuple23: any = await $.pointerValue<bufio.Writer>($.pointerValue<bufio.ReadWriter>(rw).Writer).WriteString("out")
	err = __goscriptTuple23[1]
	await $.println("ReadWriter write:", err == null, await $.pointerValue<bufio.Writer>($.pointerValue<bufio.ReadWriter>(rw).Writer).Flush() == null, rwOut.value.String())

	// Errors a reader reports reach the caller.
	let failing = bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader(""), "*strings.Reader", __goscriptStatic1()))
	let __goscriptTuple24: any = await (failing !== null && (failing as any).__isVarRef !== true && (failing as any).__goValue === undefined ? ((failing as any) as bufio.Reader).ReadByte() : bufio.Reader.prototype.ReadByte.call(failing))
	err = __goscriptTuple24[1]
	await $.println("ReadByte at EOF:", $.comparableEqual(err, io.EOF))
	let __goscriptTuple25: any = await (failing !== null && (failing as any).__isVarRef !== true && (failing as any).__goValue === undefined ? ((failing as any) as bufio.Reader).ReadBytes(120) : bufio.Reader.prototype.ReadBytes.call(failing, 120))
	err = __goscriptTuple25[1]
	await $.println("ReadBytes at EOF:", $.comparableEqual(err, io.EOF))

	await $.println("test finished")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("bytes.Buffer", "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), /* @__PURE__ */ $.basicType("bool")], results: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
