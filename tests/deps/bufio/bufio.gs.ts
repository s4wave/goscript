// Generated file based on bufio.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as io from "@goscript/io/index.js"
import * as strings from "@goscript/strings/index.js"
import * as utf8 from "@goscript/unicode/utf8/index.js"
import "@goscript/io/index.js"

export class Reader {
	public declare buf: $.Slice<number>

	public declare rd: io.Reader | null

	public declare r: number

	public declare w: number

	public declare err: $.GoError

	public declare lastByte: number

	public declare lastRuneSize: number

	constructor(__goscriptValue?: boolean, buf$?: $.Slice<number>, rd$?: io.Reader | null, r$?: number, w$?: number, err$?: $.GoError, lastByte$?: number, lastRuneSize$?: number) {
		this.buf = buf$ ?? (null! as $.Slice<number>)
		this.rd = rd$ ?? (null! as io.Reader | null)
		this.r = r$ ?? 0
		this.w = w$ ?? 0
		this.err = err$ ?? (null! as $.GoError)
		this.lastByte = lastByte$ ?? 0
		this.lastRuneSize = lastRuneSize$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Reader {
		return new Reader(true, this.buf, this.rd, this.r, this.w, this.err, this.lastByte, this.lastRuneSize)
	}

	public __goscriptAssign(source: Reader): this {
		this.buf = source.buf
		this.rd = $.assignFieldValue(this.rd, source.rd)
		this.r = source.r
		this.w = source.w
		this.err = $.assignFieldValue(this.err, source.err)
		this.lastByte = source.lastByte
		this.lastRuneSize = source.lastRuneSize
		return this
	}

	public Buffered(): number {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		return (b$ as Reader).w - (b$ as Reader).r
	}

	public async Discard(n: number): globalThis.Promise<[number, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let discarded = 0
		let err: $.GoError = null! as $.GoError
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		if (n < 0) {
			return [0, ErrNegativeCount]
		}
		if (n == 0) {
			return [discarded, err]
		}

		;(b$ as Reader).lastByte = -1;
		;(b$ as Reader).lastRuneSize = -1

		let remain = n
		while (true) {
			let skip = (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).Buffered() : Reader.prototype.Buffered.call(b))
			if (skip == 0) {
				await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
				skip = (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).Buffered() : Reader.prototype.Buffered.call(b))
			}
			if (skip > remain) {
				skip = remain
			}
			;(b$ as Reader).r += skip
			remain -= skip
			if (remain == 0) {
				return [n, null]
			}
			if ((b$ as Reader).err != null) {
				return [n - remain, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async Peek(n: number): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		if (n < 0) {
			return [null, ErrNegativeCount]
		}

		;(b$ as Reader).lastByte = -1;
		;(b$ as Reader).lastRuneSize = -1

		while (((((b$ as Reader).w - (b$ as Reader).r) < n) && (((b$ as Reader).w - (b$ as Reader).r) < $.sliceLen((b$ as Reader).buf))) && ((b$ as Reader).err == null)) {
			await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
		}

		if (n > $.sliceLen((b$ as Reader).buf)) {
			return [$.goSlice((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w), ErrBufferFull]
		}

		// 0 <= n <= len(b.buf)
		let err: $.GoError = null! as $.GoError
		{
			let avail = (b$ as Reader).w - (b$ as Reader).r
			if (avail < n) {
				// not enough data in buffer
				n = avail
				err = (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))
				if (err == null) {
					err = ErrBufferFull
				}
			}
		}
		return [$.goSlice((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).r + n), err]
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let n = 0
		let err: $.GoError = null! as $.GoError
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		n = $.sliceLen(p)
		if (n == 0) {
			if ((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).Buffered() : Reader.prototype.Buffered.call(b)) > 0) {
				return [0, null]
			}
			return [0, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
		}
		if ((b$ as Reader).r == (b$ as Reader).w) {
			if ((b$ as Reader).err != null) {
				return [0, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
			}
			if ($.sliceLen(p) >= $.sliceLen((b$ as Reader).buf)) {
				// Large read, empty buffer.
				// Read directly into p to avoid copy.
				let __goscriptTuple0: any = await $.pointerValue<Exclude<io.Reader, null>>((b$ as Reader).rd).Read(p)
				n = __goscriptTuple0[0];
				;(b$ as Reader).err = __goscriptTuple0[1]
				if (n < 0) {
					$.panic((errNegativeRead as any))
				}
				if (n > 0) {
					;(b$ as Reader).lastByte = $.typedSliceIndex(p!, n - 1);
					;(b$ as Reader).lastRuneSize = -1
				}
				return [n, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
			}
			// One read.
			// Do not use b.fill, which will loop.
			;(b$ as Reader).r = 0;
			;(b$ as Reader).w = 0
			let __goscriptTuple1: any = await $.pointerValue<Exclude<io.Reader, null>>((b$ as Reader).rd).Read((b$ as Reader).buf)
			n = __goscriptTuple1[0];
			;(b$ as Reader).err = __goscriptTuple1[1]
			if (n < 0) {
				$.panic((errNegativeRead as any))
			}
			if (n == 0) {
				return [0, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
			}
			;(b$ as Reader).w += n
		}

		// copy as much as we can
		// Note: if the slice panics here, it is probably because
		// the underlying reader returned a bad count. See issue 49795.
		n = $.copy(p, $.goSlice((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w));
		;(b$ as Reader).r += n;
		;(b$ as Reader).lastByte = $.typedSliceIndex((b$ as Reader).buf!, (b$ as Reader).r - 1);
		;(b$ as Reader).lastRuneSize = -1
		return [n, null]
	}

	public async ReadByte(): globalThis.Promise<[number, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b);
		;(b$ as Reader).lastRuneSize = -1
		while ((b$ as Reader).r == (b$ as Reader).w) {
			if ((b$ as Reader).err != null) {
				return [0, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
			}
			await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
		}
		let c = $.typedSliceIndex((b$ as Reader).buf!, (b$ as Reader).r);
		;(b$ as Reader).r++;
		;(b$ as Reader).lastByte = c
		return [c, null]
	}

	public async ReadBytes(delim: number): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let __goscriptTuple2: any = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).collectFragments(delim) : Reader.prototype.collectFragments.call(b, delim))
		let full: $.Slice<$.Slice<number>> = __goscriptTuple2[0]
		let frag: $.Slice<number> = __goscriptTuple2[1]
		let n: number = __goscriptTuple2[2]
		let err: $.GoError = __goscriptTuple2[3]
		// Allocate new buffer to hold the full pieces and the fragment.
		let buf = $.makeSlice<number>(n, undefined, "byte")
		n = 0
		// Copy full pieces and fragment in.
		for (let __goscriptRangeTarget0 = full, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			n += $.copy($.goSlice(buf, n, undefined), ((__goscriptRangeWindow0.backing as any[])[__goscriptRangeWindow0.offset + i] as $.Slice<number>))
		}
		$.copy($.goSlice(buf, n, undefined), frag)
		return [buf, err]
	}

	public async ReadLine(): globalThis.Promise<[$.Slice<number>, boolean, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let line: $.Slice<number> = null! as $.Slice<number>
		let isPrefix = false
		let err: $.GoError = null! as $.GoError
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		let __goscriptTuple3: any = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).ReadSlice(10) : Reader.prototype.ReadSlice.call(b, 10))
		line = __goscriptTuple3[0]
		err = __goscriptTuple3[1]
		if ($.comparableEqual(err, ErrBufferFull)) {
			// Handle the case where "\r\n" straddles the buffer.
			if (($.sliceLen(line) > 0) && ($.typedSliceIndex(line!, $.sliceLen(line) - 1) == 13)) {
				// Put the '\r' back on buf and drop it from line.
				// Let the next call to ReadLine check for "\r\n".
				if ((b$ as Reader).r == 0) {
					// should be unreachable
					$.panic("bufio: tried to rewind past start of buffer")
				}
				;(b$ as Reader).r--
				line = $.goSlice(line, undefined, $.sliceLen(line) - 1)
			}
			return [line, true, null]
		}

		if ($.sliceLen(line) == 0) {
			if (err != null) {
				line = null
			}
			return [line, isPrefix, err]
		}
		err = null

		if ($.typedSliceIndex(line!, $.sliceLen(line) - 1) == 10) {
			let drop = 1
			if (($.sliceLen(line) > 1) && ($.typedSliceIndex(line!, $.sliceLen(line) - 2) == 13)) {
				drop = 2
			}
			line = $.goSlice(line, undefined, $.sliceLen(line) - drop)
		}
		return [line, isPrefix, err]
	}

	public async ReadRune(): globalThis.Promise<[number, number, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let r = 0
		let size = 0
		let err: $.GoError = null! as $.GoError
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		while ((((((b$ as Reader).r + utf8.UTFMax) > (b$ as Reader).w) && !utf8.FullRune((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w)) && ((b$ as Reader).err == null)) && (((b$ as Reader).w - (b$ as Reader).r) < $.sliceLen((b$ as Reader).buf))) {
			await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
		}
		;(b$ as Reader).lastRuneSize = -1
		if ((b$ as Reader).r == (b$ as Reader).w) {
			return [0, 0, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
		}
		let __goscriptTuple4: any = utf8.DecodeRune((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w)
		r = __goscriptTuple4[0]
		size = __goscriptTuple4[1];
		;(b$ as Reader).r += size;
		;(b$ as Reader).lastByte = $.typedSliceIndex((b$ as Reader).buf!, (b$ as Reader).r - 1);
		;(b$ as Reader).lastRuneSize = size
		return [r, size, null]
	}

	public async ReadSlice(delim: number): globalThis.Promise<[$.Slice<number>, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let line: $.Slice<number> = null! as $.Slice<number>
		let err: $.GoError = null! as $.GoError
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		let s = 0
		while (true) {
			// Search buffer.
			{
				let i = bytes.IndexByte((b$ as Reader).buf, delim, (b$ as Reader).r + s, (b$ as Reader).w)
				if (i >= 0) {
					i += s
					line = $.goSlice((b$ as Reader).buf, (b$ as Reader).r, ((b$ as Reader).r + i) + 1);
					;(b$ as Reader).r += i + 1
					break
				}
			}

			// Pending error?
			if ((b$ as Reader).err != null) {
				line = $.goSlice((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w);
				;(b$ as Reader).r = (b$ as Reader).w
				err = (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))
				break
			}

			// Buffer full?
			if ((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).Buffered() : Reader.prototype.Buffered.call(b)) >= $.sliceLen((b$ as Reader).buf)) {
				;(b$ as Reader).r = (b$ as Reader).w
				line = (b$ as Reader).buf
				err = ErrBufferFull
				break
			}

			s = (b$ as Reader).w - (b$ as Reader).r

			await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
		}

		// Handle last byte, if any.
		{
			let i = $.sliceLen(line) - 1
			if (i >= 0) {
				;(b$ as Reader).lastByte = $.typedSliceIndex(line!, i);
				;(b$ as Reader).lastRuneSize = -1
			}
		}

		return [line, err]
	}

	public async ReadString(delim: number): globalThis.Promise<[string, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let __goscriptTuple5: any = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).collectFragments(delim) : Reader.prototype.collectFragments.call(b, delim))
		let full: $.Slice<$.Slice<number>> = __goscriptTuple5[0]
		let frag: $.Slice<number> = __goscriptTuple5[1]
		let n: number = __goscriptTuple5[2]
		let err: $.GoError = __goscriptTuple5[3]
		// Allocate new buffer to hold the full pieces and the fragment.
		let buf = $.varRef($.markAsStructValue(new strings.Builder()))
		buf.value.Grow(n)
		// Copy full pieces and fragment in.
		for (let __goscriptRangeTarget1 = full, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let fb = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as $.Slice<number>)
			buf.value.Write(fb)
		}
		buf.value.Write(frag)
		return [buf.value.String(), err]
	}

	public Reset(r: io.Reader | null): void {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		// If a Reader r is passed to NewReader, NewReader will return r.
		// Different layers of code may do that, and then later pass r
		// to Reset. Avoid infinite recursion in that case.
		if ($.comparableEqual($.interfaceValue<io.Reader | null>(b, "*bufio.Reader", /* @__PURE__ */ $.pointerType("bufio.Reader")), r)) {
			return
		}
		if ((b$ as Reader).buf == null) {
			;(b$ as Reader).buf = $.makeSlice<number>(4096, undefined, "byte")
		}
		void (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).reset((b$ as Reader).buf, r) : Reader.prototype.reset.call(b, (b$ as Reader).buf, r))
	}

	public Size(): number {
		const b: Reader | $.VarRef<Reader> | null = this;
		return $.sliceLen($.pointerValue<Reader>(b).buf)
	}

	public UnreadByte(): $.GoError {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		if (((b$ as Reader).lastByte < 0) || (((b$ as Reader).r == 0) && ((b$ as Reader).w > 0))) {
			return ErrInvalidUnreadByte
		}
		// b.r > 0 || b.w == 0
		if ((b$ as Reader).r > 0) {
			;(b$ as Reader).r--
		} else {
			// b.r == 0 && b.w == 0
			;(b$ as Reader).w = 1
		}
		$.sliceElems((b$ as Reader).buf!)[$.sliceSlot((b$ as Reader).buf!, (b$ as Reader).r)] = $.uint((b$ as Reader).lastByte, 8);
		;(b$ as Reader).lastByte = -1;
		;(b$ as Reader).lastRuneSize = -1
		return null
	}

	public UnreadRune(): $.GoError {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		if (((b$ as Reader).lastRuneSize < 0) || ((b$ as Reader).r < (b$ as Reader).lastRuneSize)) {
			return ErrInvalidUnreadRune
		}
		;(b$ as Reader).r -= (b$ as Reader).lastRuneSize;
		;(b$ as Reader).lastByte = -1;
		;(b$ as Reader).lastRuneSize = -1
		return null
	}

	public async WriteTo(w: io.Writer | null): globalThis.Promise<[bigint, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let n = 0n
		let err: $.GoError = null! as $.GoError
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b);
		;(b$ as Reader).lastByte = -1;
		;(b$ as Reader).lastRuneSize = -1

		if ((b$ as Reader).r < (b$ as Reader).w) {
			let __goscriptTuple6: any = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).writeBuf(w) : Reader.prototype.writeBuf.call(b, w))
			n = __goscriptTuple6[0]
			err = __goscriptTuple6[1]
			if (err != null) {
				return [n, err]
			}
		}

		{
			let [r, ok] = $.typeAssertTuple<io.WriterTo | null>((b$ as Reader).rd, "io.WriterTo")
			if (ok) {
				let [m, __goscriptShadow0] = await (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<io.WriterTo, null>) : $.pointerValue<Exclude<io.WriterTo, null>>(r)).WriteTo($.pointerValueOrNil(w)!)
				n = $.int64Add(n, m)
				return [n, __goscriptShadow0]
			}
		}

		let __goscriptShadow1 = w
		{
			let __goscriptTuple7: any = $.typeAssertTuple<io.ReaderFrom | null>(__goscriptShadow1, "io.ReaderFrom")
			let __goscriptShadow2: io.ReaderFrom | null = __goscriptTuple7[0]
			let ok: boolean = __goscriptTuple7[1]
			if (ok) {
				let [m, __goscriptShadow3] = await (__goscriptShadow2 !== null && (__goscriptShadow2 as any).__isVarRef !== true && ((__goscriptShadow2 as any).__goValue === undefined || (__goscriptShadow2 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow2 as Exclude<io.ReaderFrom, null>) : $.pointerValue<Exclude<io.ReaderFrom, null>>(__goscriptShadow2)).ReadFrom($.pointerValueOrNil((b$ as Reader).rd)!)
				n = $.int64Add(n, m)
				return [n, __goscriptShadow3]
			}
		}

		if (((b$ as Reader).w - (b$ as Reader).r) < $.sliceLen((b$ as Reader).buf)) {
			await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
		}

		while ((b$ as Reader).r < (b$ as Reader).w) {
			// b.r < b.w => buffer is not empty
			let [m, __goscriptShadow4] = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).writeBuf(w) : Reader.prototype.writeBuf.call(b, w))
			n = $.int64Add(n, m)
			if (__goscriptShadow4 != null) {
				return [n, __goscriptShadow4]
			}
			await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).fill() : Reader.prototype.fill.call(b))
		}

		if ($.comparableEqual((b$ as Reader).err, io.EOF)) {
			;(b$ as Reader).err = null
		}

		return [n, (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).readErr() : Reader.prototype.readErr.call(b))]
	}

	public async collectFragments(delim: number): globalThis.Promise<[$.Slice<$.Slice<number>>, $.Slice<number>, number, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		let fullBuffers: $.Slice<$.Slice<number>> = null! as $.Slice<$.Slice<number>>
		let finalFragment: $.Slice<number> = null! as $.Slice<number>
		let totalLen = 0
		let err: $.GoError = null! as $.GoError
		let frag: $.Slice<number> = null! as $.Slice<number>
		// Use ReadSlice to look for delim, accumulating full buffers.
		while (true) {
			let e: $.GoError = null! as $.GoError
			let __goscriptTuple8: any = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Reader).ReadSlice(delim) : Reader.prototype.ReadSlice.call(b, delim))
			frag = __goscriptTuple8[0]
			e = __goscriptTuple8[1]
			if (e == null) {
				break
			}
			if (!$.comparableEqual(e, ErrBufferFull)) {
				err = e
				break
			}

			// Make a copy of the buffer.
			let buf = bytes.Clone(frag)
			fullBuffers = $.appendOne(fullBuffers, buf, $.appendZeros.nil)
			totalLen += $.sliceLen(buf)
		}

		totalLen += $.sliceLen(frag)
		return [fullBuffers, frag, totalLen, err]
	}

	public async fill(): globalThis.Promise<void> {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		// Slide existing data to beginning.
		if ((b$ as Reader).r > 0) {
			$.copy((b$ as Reader).buf, $.goSlice((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w));
			;(b$ as Reader).w -= (b$ as Reader).r;
			;(b$ as Reader).r = 0
		}

		if ((b$ as Reader).w >= $.sliceLen((b$ as Reader).buf)) {
			$.panic("bufio: tried to fill full buffer")
		}

		// Read new data: try a limited number of times.
		for (let i = 100; i > 0; i--) {
			let [n, err] = await $.pointerValue<Exclude<io.Reader, null>>((b$ as Reader).rd).Read($.goSlice((b$ as Reader).buf, (b$ as Reader).w, undefined))
			if (n < 0) {
				$.panic((errNegativeRead as any))
			}
			;(b$ as Reader).w += n
			if (err != null) {
				;(b$ as Reader).err = err
				return
			}
			if (n > 0) {
				return
			}
		}
		;(b$ as Reader).err = io.ErrNoProgress
	}

	public readErr(): $.GoError {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		let err = (b$ as Reader).err;
		;(b$ as Reader).err = null
		return err
	}

	public reset(buf: $.Slice<number>, r: io.Reader | null): void {
		const b: Reader | $.VarRef<Reader> | null = this;
		$.pointerValue<Reader>(b).__goscriptAssign(new Reader(true, buf, r, undefined, undefined, undefined, -1, -1))
	}

	public async writeBuf(w: io.Writer | null): globalThis.Promise<[bigint, $.GoError]> {
		const b: Reader | $.VarRef<Reader> | null = this;
		const b$: Reader = b == null ? $.pointerTarget<Reader>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Reader>(b)
		let [n, err] = await (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(w)).Write($.goSlice((b$ as Reader).buf, (b$ as Reader).r, (b$ as Reader).w))
		if (n < 0) {
			$.panic((errNegativeWrite as any))
		}
		;(b$ as Reader).r += n
		return [$.int64(n), err]
	}

	static __typeInfo = $.registerStructType(
		"bufio.Reader",
		() => new Reader(),
		() => [{ name: "Buffered", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "Discard", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "Peek", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadByte", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint8") }, { type: "error" }], pointerReceiver: true }, { name: "ReadBytes", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadLine", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }], pointerReceiver: true }, { name: "ReadRune", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int32") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadSlice", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }], pointerReceiver: true }, { name: "ReadString", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "Reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Size", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "UnreadByte", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "UnreadRune", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "collectFragments", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))) }, { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "fill", args: [], returns: [], pointerReceiver: true }, { name: "readErr", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "writeBuf", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }],
		Reader,
		() => [{ name: "buf", key: "buf", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "rd", key: "rd", type: "io.Reader" }, { name: "r", key: "r", type: /* @__PURE__ */ $.basicType("int") }, { name: "w", key: "w", type: /* @__PURE__ */ $.basicType("int") }, { name: "err", key: "err", type: "error" }, { name: "lastByte", key: "lastByte", type: /* @__PURE__ */ $.basicType("int") }, { name: "lastRuneSize", key: "lastRuneSize", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class Writer {
	public declare err: $.GoError

	public declare buf: $.Slice<number>

	public declare n: number

	public declare wr: io.Writer | null

	constructor(__goscriptValue?: boolean, err$?: $.GoError, buf$?: $.Slice<number>, n$?: number, wr$?: io.Writer | null) {
		this.err = err$ ?? (null! as $.GoError)
		this.buf = buf$ ?? (null! as $.Slice<number>)
		this.n = n$ ?? 0
		this.wr = wr$ ?? (null! as io.Writer | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Writer {
		return new Writer(true, this.err, this.buf, this.n, this.wr)
	}

	public __goscriptAssign(source: Writer): this {
		this.err = $.assignFieldValue(this.err, source.err)
		this.buf = source.buf
		this.n = source.n
		this.wr = $.assignFieldValue(this.wr, source.wr)
		return this
	}

	public Available(): number {
		const b: Writer | $.VarRef<Writer> | null = this;
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		return $.sliceLen((b$ as Writer).buf) - (b$ as Writer).n
	}

	public AvailableBuffer(): $.Slice<number> {
		const b: Writer | $.VarRef<Writer> | null = this;
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		return $.goSlice($.goSlice((b$ as Writer).buf, (b$ as Writer).n, undefined), undefined, 0)
	}

	public Buffered(): number {
		const b: Writer | $.VarRef<Writer> | null = this;
		return $.pointerValue<Writer>(b).n
	}

	public async Flush(): globalThis.Promise<$.GoError> {
		const b: Writer | $.VarRef<Writer> | null = this;
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		if ((b$ as Writer).err != null) {
			return (b$ as Writer).err
		}
		if ((b$ as Writer).n == 0) {
			return null
		}
		let __goscriptTuple10: any = await $.pointerValue<Exclude<io.Writer, null>>((b$ as Writer).wr).Write($.goSlice((b$ as Writer).buf, 0, (b$ as Writer).n))
		let n: number = __goscriptTuple10[0]
		let err: $.GoError = __goscriptTuple10[1]
		if ((n < (b$ as Writer).n) && (err == null)) {
			err = io.ErrShortWrite
		}
		if (err != null) {
			if ((n > 0) && (n < (b$ as Writer).n)) {
				$.copy($.goSlice((b$ as Writer).buf, 0, (b$ as Writer).n - n), $.goSlice((b$ as Writer).buf, n, (b$ as Writer).n))
			}
			;(b$ as Writer).n -= n;
			;(b$ as Writer).err = err
			return err
		}
		;(b$ as Writer).n = 0
		return null
	}

	public async ReadFrom(r: io.Reader | null): globalThis.Promise<[bigint, $.GoError]> {
		const b: Writer | $.VarRef<Writer> | null = this;
		let n = 0n
		let err: $.GoError = null! as $.GoError
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		if ((b$ as Writer).err != null) {
			return [0n, (b$ as Writer).err]
		}
		let [readerFrom, readerFromOK] = $.typeAssertTuple<io.ReaderFrom | null>((b$ as Writer).wr, "io.ReaderFrom")
		let m = 0
		while (true) {
			if ((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b)) == 0) {
				{
					let err1 = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Flush() : Writer.prototype.Flush.call(b))
					if (err1 != null) {
						return [n, err1]
					}
				}
			}
			if (readerFromOK && ((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Buffered() : Writer.prototype.Buffered.call(b)) == 0)) {
				let [nn, __goscriptShadow5] = await (readerFrom !== null && (readerFrom as any).__isVarRef !== true && ((readerFrom as any).__goValue === undefined || (readerFrom as any).__goType?.charCodeAt(0) !== 42) ? (readerFrom as Exclude<io.ReaderFrom, null>) : $.pointerValue<Exclude<io.ReaderFrom, null>>(readerFrom)).ReadFrom($.pointerValueOrNil(r)!);
				;(b$ as Writer).err = __goscriptShadow5
				n = $.int64Add(n, nn)
				return [n, __goscriptShadow5]
			}
			let nr = 0
			while (nr < 100) {
				let __goscriptTuple11: any = await (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<io.Reader, null>) : $.pointerValue<Exclude<io.Reader, null>>(r)).Read($.goSlice((b$ as Writer).buf, (b$ as Writer).n, undefined))
				m = __goscriptTuple11[0]
				err = __goscriptTuple11[1]
				if ((m != 0) || (err != null)) {
					break
				}
				nr++
			}
			if (nr == 100) {
				return [n, io.ErrNoProgress]
			}
			;(b$ as Writer).n += m
			n = $.int64Add(n, $.int64(m))
			if (err != null) {
				break
			}
		}
		if ($.comparableEqual(err, io.EOF)) {
			// If we filled the buffer exactly, flush preemptively.
			if ((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b)) == 0) {
				err = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Flush() : Writer.prototype.Flush.call(b))
			} else {
				err = null
			}
		}
		return [n, err]
	}

	public Reset(w: io.Writer | null): void {
		const b: Writer | $.VarRef<Writer> | null = this;
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		// If a Writer w is passed to NewWriter, NewWriter will return w.
		// Different layers of code may do that, and then later pass w
		// to Reset. Avoid infinite recursion in that case.
		if ($.comparableEqual($.interfaceValue<io.Writer | null>(b, "*bufio.Writer", /* @__PURE__ */ $.pointerType("bufio.Writer")), w)) {
			return
		}
		if ((b$ as Writer).buf == null) {
			;(b$ as Writer).buf = $.makeSlice<number>(4096, undefined, "byte")
		}
		;(b$ as Writer).err = null;
		;(b$ as Writer).n = 0;
		;(b$ as Writer).wr = w
	}

	public Size(): number {
		const b: Writer | $.VarRef<Writer> | null = this;
		return $.sliceLen($.pointerValue<Writer>(b).buf)
	}

	public async Write(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const b: Writer | $.VarRef<Writer> | null = this;
		let nn = 0
		let err: $.GoError = null! as $.GoError
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		while (($.sliceLen(p) > (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b))) && ((b$ as Writer).err == null)) {
			let n = 0
			if ((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Buffered() : Writer.prototype.Buffered.call(b)) == 0) {
				// Large write, empty buffer.
				// Write directly from p to avoid copy.
				let __goscriptTuple12: any = await $.pointerValue<Exclude<io.Writer, null>>((b$ as Writer).wr).Write(p)
				n = __goscriptTuple12[0];
				;(b$ as Writer).err = __goscriptTuple12[1]
			} else {
				n = $.copy($.goSlice((b$ as Writer).buf, (b$ as Writer).n, undefined), p);
				;(b$ as Writer).n += n
				await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Flush() : Writer.prototype.Flush.call(b))
			}
			nn += n
			p = $.goSlice(p, n, undefined)
		}
		if ((b$ as Writer).err != null) {
			return [nn, (b$ as Writer).err]
		}
		let n = $.copy($.goSlice((b$ as Writer).buf, (b$ as Writer).n, undefined), p);
		;(b$ as Writer).n += n
		nn += n
		return [nn, null]
	}

	public async WriteByte(c: number): globalThis.Promise<$.GoError> {
		const b: Writer | $.VarRef<Writer> | null = this;
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		if ((b$ as Writer).err != null) {
			return (b$ as Writer).err
		}
		if (((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b)) <= 0) && (await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Flush() : Writer.prototype.Flush.call(b)) != null)) {
			return (b$ as Writer).err
		}
		$.sliceElems((b$ as Writer).buf!)[$.sliceSlot((b$ as Writer).buf!, (b$ as Writer).n)] = c;
		;(b$ as Writer).n++
		return null
	}

	public async WriteRune(r: number): globalThis.Promise<[number, $.GoError]> {
		const b: Writer | $.VarRef<Writer> | null = this;
		let size = 0
		let err: $.GoError = null! as $.GoError
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		// Compare as uint32 to correctly handle negative runes.
		if ($.uint(r, 32) < 128) {
			err = await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).WriteByte($.uint(r, 8)) : Writer.prototype.WriteByte.call(b, $.uint(r, 8)))
			if (err != null) {
				return [0, err]
			}
			return [1, null]
		}
		if ((b$ as Writer).err != null) {
			return [0, (b$ as Writer).err]
		}
		let n = (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b))
		if (n < 4) {
			{
				await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Flush() : Writer.prototype.Flush.call(b))
				if ((b$ as Writer).err != null) {
					return [0, (b$ as Writer).err]
				}
			}
			n = (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b))
			if (n < 4) {
				// Can only happen if buffer is silly small.
				return (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).WriteString($.runeToString(r)) : Writer.prototype.WriteString.call(b, $.runeToString(r)))
			}
		}
		size = utf8.EncodeRune((b$ as Writer).buf, r, (b$ as Writer).n);
		;(b$ as Writer).n += size
		return [size, null]
	}

	public async WriteString(s: string): globalThis.Promise<[number, $.GoError]> {
		const b: Writer | $.VarRef<Writer> | null = this;
		const b$: Writer = b == null ? $.pointerTarget<Writer>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<Writer>(b)
		let sw: io.StringWriter | null = null! as io.StringWriter | null
		let tryStringWriter = true

		let nn = 0
		while (($.stringLen(s) > (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Available() : Writer.prototype.Available.call(b))) && ((b$ as Writer).err == null)) {
			let n = 0
			if ((((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Buffered() : Writer.prototype.Buffered.call(b)) == 0) && (sw == null)) && tryStringWriter) {
				// Check at most once whether b.wr is a StringWriter.
				let __goscriptTuple13: any = $.typeAssertTuple<io.StringWriter | null>((b$ as Writer).wr, "io.StringWriter")
				sw = __goscriptTuple13[0]
				tryStringWriter = __goscriptTuple13[1]
			}
			if (((b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Buffered() : Writer.prototype.Buffered.call(b)) == 0) && tryStringWriter) {
				// Large write, empty buffer, and the underlying writer supports
				// WriteString: forward the write to the underlying StringWriter.
				// This avoids an extra copy.
				let __goscriptTuple14: any = await (sw !== null && (sw as any).__isVarRef !== true && ((sw as any).__goValue === undefined || (sw as any).__goType?.charCodeAt(0) !== 42) ? (sw as Exclude<io.StringWriter, null>) : $.pointerValue<Exclude<io.StringWriter, null>>(sw)).WriteString(s)
				n = __goscriptTuple14[0];
				;(b$ as Writer).err = __goscriptTuple14[1]
			} else {
				n = $.copy($.goSlice((b$ as Writer).buf, (b$ as Writer).n, undefined), s);
				;(b$ as Writer).n += n
				await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Writer).Flush() : Writer.prototype.Flush.call(b))
			}
			nn += n
			s = $.sliceStringOrBytes(s, n, undefined)
		}
		if ((b$ as Writer).err != null) {
			return [nn, (b$ as Writer).err]
		}
		let n = $.copy($.goSlice((b$ as Writer).buf, (b$ as Writer).n, undefined), s);
		;(b$ as Writer).n += n
		nn += n
		return [nn, null]
	}

	static __typeInfo = $.registerStructType(
		"bufio.Writer",
		() => new Writer(),
		() => [{ name: "Available", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "AvailableBuffer", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }], pointerReceiver: true }, { name: "Buffered", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "Flush", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "Reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "Size", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteByte", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "WriteRune", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteString", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		Writer,
		() => [{ name: "err", key: "err", type: "error" }, { name: "buf", key: "buf", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }, { name: "wr", key: "wr", type: "io.Writer" }]
	)
}

export class ReadWriter {
	public declare Reader: Reader | $.VarRef<Reader> | null

	public declare Writer: Writer | $.VarRef<Writer> | null

	constructor(__goscriptValue?: boolean, Reader$?: Reader | $.VarRef<Reader> | null, Writer$?: Writer | $.VarRef<Writer> | null) {
		this.Reader = Reader$ ?? (null! as Reader | $.VarRef<Reader> | null)
		this.Writer = Writer$ ?? (null! as Writer | $.VarRef<Writer> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): ReadWriter {
		return new ReadWriter(true, this.Reader, this.Writer)
	}

	public __goscriptAssign(source: ReadWriter): this {
		this.Reader = source.Reader
		this.Writer = source.Writer
		return this
	}

	public Buffered(): any {
		return $.pointerValue<Reader>(this.Reader).Buffered()
	}

	public async Discard(n: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).Discard(n)
	}

	public async Peek(n: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).Peek(n)
	}

	public async Read(p: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).Read(p)
	}

	public async ReadByte(): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).ReadByte()
	}

	public async ReadBytes(delim: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).ReadBytes(delim)
	}

	public async ReadLine(): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).ReadLine()
	}

	public async ReadRune(): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).ReadRune()
	}

	public async ReadSlice(delim: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).ReadSlice(delim)
	}

	public async ReadString(delim: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).ReadString(delim)
	}

	public Reset(r: any): any {
		return $.pointerValue<Reader>(this.Reader).Reset(r)
	}

	public Size(): any {
		return $.pointerValue<Reader>(this.Reader).Size()
	}

	public UnreadByte(): any {
		return $.pointerValue<Reader>(this.Reader).UnreadByte()
	}

	public UnreadRune(): any {
		return $.pointerValue<Reader>(this.Reader).UnreadRune()
	}

	public async WriteTo(w: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).WriteTo(w)
	}

	public async collectFragments(delim: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).collectFragments(delim)
	}

	public async fill(): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).fill()
	}

	public readErr(): any {
		return $.pointerValue<Reader>(this.Reader).readErr()
	}

	public reset(buf: any, r: any): any {
		return $.pointerValue<Reader>(this.Reader).reset(buf, r)
	}

	public async writeBuf(w: any): globalThis.Promise<any> {
		return await $.pointerValue<Reader>(this.Reader).writeBuf(w)
	}

	public Available(): any {
		return $.pointerValue<Writer>(this.Writer).Available()
	}

	public AvailableBuffer(): any {
		return $.pointerValue<Writer>(this.Writer).AvailableBuffer()
	}

	public async Flush(): globalThis.Promise<any> {
		return await $.pointerValue<Writer>(this.Writer).Flush()
	}

	public async ReadFrom(r: any): globalThis.Promise<any> {
		return await $.pointerValue<Writer>(this.Writer).ReadFrom(r)
	}

	public async Write(p: any): globalThis.Promise<any> {
		return await $.pointerValue<Writer>(this.Writer).Write(p)
	}

	public async WriteByte(c: any): globalThis.Promise<any> {
		return await $.pointerValue<Writer>(this.Writer).WriteByte(c)
	}

	public async WriteRune(r: any): globalThis.Promise<any> {
		return await $.pointerValue<Writer>(this.Writer).WriteRune(r)
	}

	public async WriteString(s: any): globalThis.Promise<any> {
		return await $.pointerValue<Writer>(this.Writer).WriteString(s)
	}

	static __typeInfo = $.registerStructType(
		"bufio.ReadWriter",
		() => new ReadWriter(),
		() => [{ name: "Buffered", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "Discard", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "Peek", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadByte", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint8") }, { type: "error" }] }, { name: "ReadBytes", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "ReadLine", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }] }, { name: "ReadRune", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int32") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadSlice", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: "error" }] }, { name: "ReadString", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }] }, { name: "Reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }, { name: "Size", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "UnreadByte", args: [], returns: [{ type: "error" }] }, { name: "UnreadRune", args: [], returns: [{ type: "error" }] }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "collectFragments", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))) }, { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "fill", args: [], returns: [] }, { name: "readErr", args: [], returns: [{ type: "error" }] }, { name: "reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }, { name: "writeBuf", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "Available", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "AvailableBuffer", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }] }, { name: "Flush", args: [], returns: [{ type: "error" }] }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "WriteByte", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }] }, { name: "WriteRune", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "WriteString", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		ReadWriter,
		() => [{ name: "Reader", key: "Reader", type: /* @__PURE__ */ $.pointerType("bufio.Reader"), anonymous: true }, { name: "Writer", key: "Writer", type: /* @__PURE__ */ $.pointerType("bufio.Writer"), anonymous: true }]
	)
}

export const defaultBufSize: number = 4096

export const minReadBufferSize: number = 16

export const maxConsecutiveEmptyReads: number = 100

export let ErrInvalidUnreadByte: $.GoError = errors.New("bufio: invalid use of UnreadByte")

export function __goscript_set_ErrInvalidUnreadByte(__goscriptValue: $.GoError): void {
	ErrInvalidUnreadByte = __goscriptValue
}

export let ErrInvalidUnreadRune: $.GoError = errors.New("bufio: invalid use of UnreadRune")

export function __goscript_set_ErrInvalidUnreadRune(__goscriptValue: $.GoError): void {
	ErrInvalidUnreadRune = __goscriptValue
}

export let ErrBufferFull: $.GoError = errors.New("bufio: buffer full")

export function __goscript_set_ErrBufferFull(__goscriptValue: $.GoError): void {
	ErrBufferFull = __goscriptValue
}

export let ErrNegativeCount: $.GoError = errors.New("bufio: negative count")

export function __goscript_set_ErrNegativeCount(__goscriptValue: $.GoError): void {
	ErrNegativeCount = __goscriptValue
}

export function NewReaderSize(rd: io.Reader | null, size: number): Reader | $.VarRef<Reader> | null {
	// Is it already a Reader?
	let __goscriptTuple9: any = $.typeAssertTuple<Reader | $.VarRef<Reader> | null>(rd, /* @__PURE__ */ $.pointerType("bufio.Reader"))
	let b: Reader | $.VarRef<Reader> | null = __goscriptTuple9[0]
	let ok: boolean = __goscriptTuple9[1]
	if (ok && ($.sliceLen($.pointerValue<Reader>(b).buf) >= size)) {
		return b
	}
	let r = new Reader()
	void (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as Reader).reset($.makeSlice<number>($.max(size, 16), undefined, "byte"), rd) : Reader.prototype.reset.call(r, $.makeSlice<number>($.max(size, 16), undefined, "byte"), rd))
	return r
}

export function NewReader(rd: io.Reader | null): Reader | $.VarRef<Reader> | null {
	return NewReaderSize(rd, 4096)
}

export let errNegativeRead: $.GoError = errors.New("bufio: reader returned negative count from Read")

export function __goscript_set_errNegativeRead(__goscriptValue: $.GoError): void {
	errNegativeRead = __goscriptValue
}

export let errNegativeWrite: $.GoError = errors.New("bufio: writer returned negative count from Write")

export function __goscript_set_errNegativeWrite(__goscriptValue: $.GoError): void {
	errNegativeWrite = __goscriptValue
}

export function NewWriterSize(w: io.Writer | null, size: number): Writer | $.VarRef<Writer> | null {
	// Is it already a Writer?
	let __goscriptTuple15: any = $.typeAssertTuple<Writer | $.VarRef<Writer> | null>(w, /* @__PURE__ */ $.pointerType("bufio.Writer"))
	let b: Writer | $.VarRef<Writer> | null = __goscriptTuple15[0]
	let ok: boolean = __goscriptTuple15[1]
	if (ok && ($.sliceLen($.pointerValue<Writer>(b).buf) >= size)) {
		return b
	}
	if (size <= 0) {
		size = 4096
	}
	return new Writer(false, undefined, $.makeSlice<number>(size, undefined, "byte"), undefined, w)
}

export function NewWriter(w: io.Writer | null): Writer | $.VarRef<Writer> | null {
	return NewWriterSize(w, 4096)
}

export function NewReadWriter(r: Reader | $.VarRef<Reader> | null, w: Writer | $.VarRef<Writer> | null): ReadWriter | $.VarRef<ReadWriter> | null {
	return new ReadWriter(false, r, w)
}
