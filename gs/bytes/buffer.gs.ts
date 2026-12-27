import * as $ from "@goscript/builtin/index.js";
const { copy, recover } = $;

import { IndexByte } from "./bytes.gs.js";

import * as errors from "@goscript/errors/index.js"

import * as io from "@goscript/io/index.js"

import * as utf8 from "@goscript/unicode/utf8/index.js"

let smallBufferSize: number = 64

// copyLoopMax is the most bytes that copyBytes copies one by one, for which a
// typed array view and a call of set would take longer.
const copyLoopMax = 64

// copyBytes copies n bytes of src from i on to dst from at on, overlapping or
// not, as Go's copy does.
function copyBytes(dst: Uint8Array, at: number, src: Uint8Array, i: number, n: number): void {
	if (n > copyLoopMax) {
		dst.set(src.subarray(i, i + n), at)
		return
	}

	// Bytes that move up within one buffer are copied from the last one, so
	// that none is overwritten before it is read.
	if (dst.byteOffset + at > src.byteOffset + i) {
		while (n-- > 0) {
			dst[at + n] = src[i + n]
		}
		return
	}
	for (let k = 0; k < n; k++) {
		dst[at + k] = src[i + k]
	}
}

export class Buffer {
	// raw is the whole capacity of a Uint8Array buf, and n its length, so that
	// writes within the capacity store bytes without making a new view of buf
	// for every byte. view caches buf, and is undefined after such a write.
	// raw is null when buf is nil or not a Uint8Array, and view is then buf.
	private _raw: Uint8Array | null = null
	private _n: number = 0
	private _view: $.Bytes | undefined = null

	// contents are the bytes buf[off : len(buf)]
	public get buf(): $.Bytes {
		// A view out of date is made again from raw.
		let view = this._view
		if (view === undefined) {
			const raw = this._raw!
			view = this._n === raw.length ? raw : $.goSlice(raw, 0, this._n)
			this._view = view
		}
		return view
	}

	public set buf(value: $.Bytes) {
		// A Uint8Array keeps its window of capacity in __meta__ when that
		// differs from its length.
		this._view = value
		this._raw = null
		this._n = 0
		if (value instanceof Uint8Array) {
			const meta = (value as any).__meta__
			this._raw = meta === undefined ? value : meta.backing.subarray(meta.offset, meta.offset + meta.capacity)
			this._n = value.length
		}
	}

	// bufLen returns len(buf), without making a view of a Uint8Array.
	private bufLen(): number {
		return this._raw !== null ? this._n : $.len(this.buf)
	}

	// bufCap returns cap(buf).
	private bufCap(): number {
		return this._raw !== null ? this._raw.length : $.cap(this.buf)
	}

	// setBufLen reslices buf to length l, as buf = buf[:l], changing only the
	// length of a Uint8Array within its capacity.
	private setBufLen(l: number): void {
		if (this._raw !== null && l >= 0 && l <= this._raw.length) {
			this._n = l
			this._view = undefined
			return
		}
		this.buf = $.goSlice(this.buf, undefined, l)
	}

	// read at &buf[off], write at &buf[len(buf)]
	public declare off: number

	// last read operation, so that Unread* can work correctly.
	public declare lastRead: readOp

	constructor(init?: Partial<{buf?: $.Bytes, lastRead?: readOp, off?: number}>) {
		this.buf = init?.buf ?? null
		this.off = init?.off ?? 0
		this.lastRead = init?.lastRead ?? 0
	}

	public clone(): Buffer {
		const cloned = new Buffer()
		cloned.buf = this.buf
		cloned.off = this.off
		cloned.lastRead = this.lastRead
		return cloned
	}

	// Bytes returns a slice of length b.Len() holding the unread portion of the buffer.
	// The slice is valid for use only until the next buffer modification (that is,
	// only until the next call to a method like [Buffer.Read], [Buffer.Write], [Buffer.Reset], or [Buffer.Truncate]).
	// The slice aliases the buffer content at least until the next buffer modification,
	// so immediate changes to the slice will affect the result of future reads.
	public Bytes(): $.Bytes {
		const b = $.pointerValue<Buffer>(this)
		return $.goSlice(b.buf, b.off, undefined)
	}

	// AvailableBuffer returns an empty buffer with b.Available() capacity.
	// This buffer is intended to be appended to and
	// passed to an immediately succeeding [Buffer.Write] call.
	// The buffer is only valid until the next write operation on b.
	public AvailableBuffer(): $.Bytes {
		const b = $.pointerValue<Buffer>(this)
		return $.goSlice(b.buf, b.bufLen(), undefined)
	}

	// String returns the contents of the unread portion of the buffer
	// as a string. If the [Buffer] is a nil pointer, it returns "<nil>".
	//
	// To build strings more efficiently, see the [strings.Builder] type.
	public String(): string {
		const b = $.pointerValueOrNil<Buffer>(this)
		if (b == null) {
			// Special case, useful in debugging.
			return "<nil>"
		}
		if (b.buf === null) {
			return ""
		}
		return $.bytesToString($.goSlice(b.buf, b.off, undefined))
	}

	// empty reports whether the unread portion of the buffer is empty.
	public empty(): boolean {
		const b = $.pointerValue<Buffer>(this)
		return b.bufLen() <= b.off
	}

	// Len returns the number of bytes of the unread portion of the buffer;
	// b.Len() == len(b.Bytes()).
	public Len(): number {
		const b = $.pointerValue<Buffer>(this)
		return b.bufLen() - b.off
	}

	// Cap returns the capacity of the buffer's underlying byte slice, that is, the
	// total space allocated for the buffer's data.
	public Cap(): number {
		const b = $.pointerValue<Buffer>(this)
		return b.bufCap()
	}

	// Available returns how many bytes are unused in the buffer.
	public Available(): number {
		const b = $.pointerValue<Buffer>(this)
		return b.bufCap() - b.bufLen()
	}

	// Truncate discards all but the first n unread bytes from the buffer
	// but continues to use the same allocated storage.
	// It panics if n is negative or greater than the length of the buffer.
	public Truncate(n: number): void {
		const b = $.pointerValue<Buffer>(this)
		if (n == 0) {
			b.Reset()
			return 
		}
		b.lastRead = 0
		if (n < 0 || n > b.Len()) {
			$.panic("bytes.Buffer: truncation out of range")
		}
		b.setBufLen(b.off + n)
	}

	// Reset resets the buffer to be empty,
	// but it retains the underlying storage for use by future writes.
	// Reset is the same as [Buffer.Truncate](0).
	public Reset(): void {
		const b = $.pointerValue<Buffer>(this)
		b.setBufLen(0)
		b.off = 0
		b.lastRead = 0
	}

	// tryGrowByReslice is an inlineable version of grow for the fast-case where the
	// internal buffer only needs to be resliced.
	// It returns the index where bytes should be written and whether it succeeded.
	public tryGrowByReslice(n: number): [number, boolean] {
		const b = $.pointerValue<Buffer>(this)

		// A Uint8Array with room grows its length without a new view.
		const raw = b._raw
		if (raw !== null) {
			const l = b._n
			if (n <= raw.length - l) {
				b._n = l + n
				b._view = undefined
				return [l, true]
			}
			return [0, false]
		}

		// Other slices are resliced.
		if (b.buf === null) {
			return [0, false]
		}
		{
			let l = $.len(b.buf)
			if (n <= $.cap(b.buf) - l) {
				b.buf = $.goSlice(b.buf, undefined, l + n)
				return [l, true]
			}
		}
		return [0, false]
	}

	// grow grows the buffer to guarantee space for n more bytes.
	// It returns the index where bytes should be written.
	// If the buffer can't grow it will panic with ErrTooLarge.
	public grow(n: number): number {
		const b = $.pointerValue<Buffer>(this)
		let m = b.Len()
		if (m == 0 && b.off != 0) {
			b.Reset()
		}
		{
			let [i, ok] = b.tryGrowByReslice(n)
			if (ok) {
				return i
			}
		}
		if (b.buf == null) {
			// Handle null buffer case - create new buffer
			const capacity = n <= 64 ? 64 : n
			b.buf = $.makeSlice<number>(n, capacity, 'byte')
			return 0
		}
		let c = b.bufCap()
		if (n <= c / 2 - m) {
			// We can slide things down instead of allocating a new
			// slice. We only need m+n <= c to slide, but
			// we instead let capacity get twice as large so we
			// don't spend all our time copying.
			$.copy($.bytesToUint8Array(b.buf), $.bytesToUint8Array($.goSlice(b.buf, b.off, undefined)))
		} else if (c > 9223372036854775807 - c - n) {
			$.panic(ErrTooLarge)
		} else {
			// Add b.off to account for b.buf[:b.off] being sliced off the front.
			b.buf = growSlice($.goSlice(b.buf, b.off, undefined), b.off + n)
		}
		b.off = 0
		b.setBufLen(m + n)
		return m
	}

	// Grow grows the buffer's capacity, if necessary, to guarantee space for
	// another n bytes. After Grow(n), at least n bytes can be written to the
	// buffer without another allocation.
	// If n is negative, Grow will panic.
	// If the buffer can't grow it will panic with [ErrTooLarge].
	public Grow(n: number): void {
		const b = $.pointerValue<Buffer>(this)
		if (n < 0) {
			$.panic("bytes.Buffer.Grow: negative count")
		}
		let m = b.grow(n)
		b.setBufLen(m)
	}

	// Write appends the contents of p to the buffer, growing the buffer as
	// needed. The return value n is the length of p; err is always nil. If the
	// buffer becomes too large, Write will panic with [ErrTooLarge].
	public Write(p: $.Bytes): [number, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		b.lastRead = 0
		let [m, ok] = b.tryGrowByReslice($.len(p))
		if (!ok) {
			m = b.grow($.len(p))
		}

		// Bytes are stored in place, without a view of their window.
		if (b._raw !== null && p instanceof Uint8Array) {
			copyBytes(b._raw, m, p, 0, p.length)
			return [p.length, null]
		}
		const targetSlice = $.goSlice(b.buf, m, m + $.len(p))
		$.copy(targetSlice, p)
		return [$.len(p), null]
	}

	// WriteString appends the contents of s to the buffer, growing the buffer as
	// needed. The return value n is the length of s; err is always nil. If the
	// buffer becomes too large, WriteString will panic with [ErrTooLarge].
	public WriteString(s: string): [number, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		b.lastRead = 0
		let [m, ok] = b.tryGrowByReslice($.len(s))
		if (!ok) {
			m = b.grow($.len(s))
		}

		// The bytes of a string, its characters, are stored in place.
		const raw = b._raw
		if (raw !== null) {
			for (let i = 0; i < s.length; i++) {
				raw[m + i] = s.charCodeAt(i)
			}
			return [s.length, null]
		}
		const targetSlice = $.goSlice(b.buf, m, m + $.len(s))
		$.copy(targetSlice, s)
		return [$.len(s), null]
	}

	// ReadFrom reads data from r until EOF and appends it to the buffer, growing
	// the buffer as needed. The return value n is the number of bytes read. Any
	// error except io.EOF encountered during the read is also returned. If the
	// buffer becomes too large, ReadFrom will panic with [ErrTooLarge].
	public ReadFrom(r: io.Reader): [bigint, $.GoError] {
		return (async (): Promise<[bigint, $.GoError]> => {
			const b = $.pointerValue<Buffer>(this)
			b.lastRead = 0
			let n = 0n
			for (; ; ) {
				let i = b.grow(512)
				b.setBufLen(i)
				let [m, e] = await (r!.Read($.bytesToUint8Array($.goSlice(b.buf, i, $.cap(b.buf)))) as any)
				if (m < 0) {
					$.panic(errNegativeRead)
				}

				b.setBufLen(i + m)
				n += BigInt(m as number)

				// e is EOF, so return nil explicitly
				if (e == io.EOF) {
					return [n, null]
				}
				if (e != null) {
					return [n, e]
				}
			}
		})() as any
	}

	// WriteTo writes data to w until the buffer is drained or an error occurs.
	// The return value n is the number of bytes written; it always fits into an
	// int, but it is int64 to match the [io.WriterTo] interface. Any error
	// encountered during the write is also returned.
	public WriteTo(w: io.Writer): [bigint, $.GoError] {
		return (async (): Promise<[bigint, $.GoError]> => {
			const b = $.pointerValue<Buffer>(this)
			b.lastRead = 0
			let n = 0n
			{
				let nBytes = b.Len()
				if (nBytes > 0) {
					let [m, e] = await (w!.Write($.bytesToUint8Array($.goSlice(b.buf, b.off, undefined))) as any)
					if (m > nBytes) {
						$.panic("bytes.Buffer.WriteTo: invalid Write count")
					}
					b.off += m
					n = BigInt(m as number)
					if (e != null) {
						return [n, e]
					}
					// all bytes should have been written, by definition of
					// Write method in io.Writer
					if (m != nBytes) {
						return [n, io.ErrShortWrite]
					}
				}
			}
			b.Reset()
			return [n, null]
		})() as any
	}

	// WriteByte appends the byte c to the buffer, growing the buffer as needed.
	// The returned error is always nil, but is included to match [bufio.Writer]'s
	// WriteByte. If the buffer becomes too large, WriteByte will panic with
	// [ErrTooLarge].
	public WriteByte(c: number): $.GoError {
		const b = $.pointerValue<Buffer>(this)
		b.lastRead = 0

		// A byte that fits in the capacity is stored in place.
		const raw = b._raw
		if (raw !== null && b._n < raw.length) {
			raw[b._n++] = c
			b._view = undefined
			return null
		}

		// Otherwise the buffer grows first.
		let [m, ok] = b.tryGrowByReslice(1)
		if (!ok) {
			m = b.grow(1)
		}
		$.sliceElems(b.buf!)[$.sliceSlot(b.buf!, m)] = c
		return null
	}

	// WriteRune appends the UTF-8 encoding of Unicode code point r to the
	// buffer, returning its length and an error, which is always nil but is
	// included to match [bufio.Writer]'s WriteRune. The buffer is grown as needed;
	// if it becomes too large, WriteRune will panic with [ErrTooLarge].
	public WriteRune(r: number): [number, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		if ((r as number) < utf8.RuneSelf) {
			b.WriteByte($.byte(r))
			return [1, null]
		}
		b.lastRead = 0
		let [m, ok] = b.tryGrowByReslice(utf8.UTFMax)
		if (!ok) {
			m = b.grow(utf8.UTFMax)
		}

		// The room that the buffer has for any rune is cut to that of r.
		if (b._raw !== null) {
			const n = utf8.EncodeRune(b._raw, r, m)
			b.setBufLen(m + n)
			return [n, null]
		}
		b.buf = utf8.AppendRune($.bytesToUint8Array($.goSlice(b.buf, undefined, m)), r)
		return [b.bufLen() - m, null]
	}

	// Read reads the next len(p) bytes from the buffer or until the buffer
	// is drained. The return value n is the number of bytes read. If the
	// buffer has no data to return, err is [io.EOF] (unless len(p) is zero);
	// otherwise it is nil.
	public Read(p: $.Bytes): [number, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		b.lastRead = 0
		if (b.empty()) {
			// Buffer is empty, reset to recover space.
			b.Reset()
			if ($.len(p) == 0) {
				return [0, null]
			}
			return [0, io.EOF]
		}
		let n: number
		if (b._raw !== null && p instanceof Uint8Array) {
			n = Math.min(p.length, b._n - b.off)
			copyBytes(p, 0, b._raw, b.off, n)
		} else {
			n = $.copy(p, $.goSlice(b.buf, b.off, undefined))
		}
		b.off += n
		if (n > 0) {
			b.lastRead = -1
		}
		return [n, null]
	}

	// Next returns a slice containing the next n bytes from the buffer,
	// advancing the buffer as if the bytes had been returned by [Buffer.Read].
	// If there are fewer than n bytes in the buffer, Next returns the entire buffer.
	// The slice is only valid until the next call to a read or write method.
	public Next(n: number): $.Bytes {
		const b = $.pointerValue<Buffer>(this)
		b.lastRead = 0
		let m = b.Len()
		if (n > m) {
			n = m
		}
		let data = $.goSlice(b.buf, b.off, b.off + n)
		b.off += n
		if (n > 0) {
			b.lastRead = -1
		}
		return data
	}

	// Peek returns the next n bytes without advancing the buffer.
	// If fewer than n bytes are available, it returns the unread bytes and io.EOF.
	public Peek(n: number): [$.Bytes, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		if (n < 0) {
			return [null, errors.New("bytes.Buffer.Peek: negative count")]
		}
		if (b.empty()) {
			b.Reset()
			if (n == 0) {
				return [new Uint8Array(0), null]
			}
			return [new Uint8Array(0), io.EOF]
		}
		let unread = $.goSlice(b.buf, b.off, undefined)
		if (n > $.len(unread)) {
			return [unread, io.EOF]
		}
		return [$.goSlice(b.buf, b.off, b.off + n), null]
	}

	// ReadByte reads and returns the next byte from the buffer.
	// If no byte is available, it returns error [io.EOF].
	public ReadByte(): [number, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		if (b.empty()) {
			// Buffer is empty, reset to recover space.
			b.Reset()
			return [0, io.EOF]
		}
		let c = $.arrayIndex(b.buf!, b.off)
		b.off++
		b.lastRead = -1
		return [c, null]
	}

	// ReadRune reads and returns the next UTF-8-encoded
	// Unicode code point from the buffer.
	// If no bytes are available, the error returned is io.EOF.
	// If the bytes are an erroneous UTF-8 encoding, it
	// consumes one byte and returns U+FFFD, 1.
	public ReadRune(): [number, number, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		if (b.empty()) {
			// Buffer is empty, reset to recover space.
			b.Reset()
			return [0, 0, io.EOF]
		}
		let c = $.arrayIndex(b.buf!, b.off)
		if (c < utf8.RuneSelf) {
			b.off++
			b.lastRead = 1
			return [(c as number), 1, null]
		}
		let r: number
		let n: number
		[r, n] = utf8.DecodeRune(b.buf, b.off)
		b.off += n
		b.lastRead = (n as readOp)
		return [r, n, null]
	}

	// UnreadRune unreads the last rune returned by [Buffer.ReadRune].
	// If the most recent read or write operation on the buffer was
	// not a successful [Buffer.ReadRune], UnreadRune returns an error.  (In this regard
	// it is stricter than [Buffer.UnreadByte], which will unread the last byte
	// from any read operation.)
	public UnreadRune(): $.GoError {
		const b = $.pointerValue<Buffer>(this)
		if (b.lastRead <= 0) {
			return errors.New("bytes.Buffer: UnreadRune: previous operation was not a successful ReadRune")
		}
		if (b.off >= $.int(b.lastRead)) {
			b.off -= $.int(b.lastRead)
		}
		b.lastRead = 0
		return null
	}

	// UnreadByte unreads the last byte returned by the most recent successful
	// read operation that read at least one byte. If a write has happened since
	// the last read, if the last read returned an error, or if the read read zero
	// bytes, UnreadByte returns an error.
	public UnreadByte(): $.GoError {
		const b = $.pointerValue<Buffer>(this)
		if (b.lastRead == 0) {
			return errUnreadByte
		}
		b.lastRead = 0
		if (b.off > 0) {
			b.off--
		}
		return null
	}

	// ReadBytes reads until the first occurrence of delim in the input,
	// returning a slice containing the data up to and including the delimiter.
	// If ReadBytes encounters an error before finding a delimiter,
	// it returns the data read before the error and the error itself (often [io.EOF]).
	// ReadBytes returns err != nil if and only if the returned data does not end in
	// delim.
	public ReadBytes(delim: number): [$.Bytes, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		let [slice, err] = b.readSlice(delim)
		// Appending no bytes to a nil slice, as Go does here, leaves it nil.
		if ($.len(slice) === 0) {
			return [null, err]
		}
		return [$.bytesToUint8Array(slice).slice(), err]
	}

	// readSlice is like ReadBytes but returns a reference to internal buffer data.
	public readSlice(delim: number): [$.Bytes, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		let i = IndexByte(b.buf, delim, b.off)
		let end = b.off + i + 1
		let err: $.GoError = null
		let line: $.Bytes
		if (i < 0) {
			end = $.len(b.buf)
			err = io.EOF
		}
		line = $.goSlice(b.buf, b.off, end)
		b.off = end
		b.lastRead = -1
		return [line, err]
	}

	// ReadString reads until the first occurrence of delim in the input,
	// returning a string containing the data up to and including the delimiter.
	// If ReadString encounters an error before finding a delimiter,
	// it returns the data read before the error and the error itself (often [io.EOF]).
	// ReadString returns err != nil if and only if the returned data does not end
	// in delim.
	public ReadString(delim: number): [string, $.GoError] {
		const b = $.pointerValue<Buffer>(this)
		let slice: $.Bytes
		let err: $.GoError
		[slice, err] = b.readSlice(delim)
		return [$.bytesToString(slice), err]
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'bytes.Buffer',
	  new Buffer(),
	  [{ name: "Bytes", args: [], returns: [{ type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }] }, { name: "AvailableBuffer", args: [], returns: [{ type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }] }, { name: "String", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "string" } }] }, { name: "empty", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Len", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Cap", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Available", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Truncate", args: [{ name: "n", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [] }, { name: "Reset", args: [], returns: [] }, { name: "tryGrowByReslice", args: [{ name: "n", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "grow", args: [{ name: "n", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Grow", args: [{ name: "n", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [] }, { name: "Write", args: [{ name: "p", type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] }, { name: "WriteString", args: [{ name: "s", type: { kind: $.TypeKind.Basic, name: "string" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] }, { name: "ReadFrom", args: [{ name: "r", type: "Reader" }], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }, { type: $.errorInterfaceType }] }, { name: "WriteTo", args: [{ name: "w", type: "Writer" }], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }, { type: $.errorInterfaceType }] }, { name: "WriteByte", args: [{ name: "c", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: $.errorInterfaceType }] }, { name: "WriteRune", args: [{ name: "r", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] }, { name: "Read", args: [{ name: "p", type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] }, { name: "Next", args: [{ name: "n", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }] }, { name: "ReadByte", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] }, { name: "ReadRune", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] }, { name: "UnreadRune", args: [], returns: [{ type: $.errorInterfaceType }] }, { name: "UnreadByte", args: [], returns: [{ type: $.errorInterfaceType }] }, { name: "ReadBytes", args: [{ name: "delim", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }, { type: $.errorInterfaceType }] }, { name: "readSlice", args: [{ name: "delim", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }, { type: $.errorInterfaceType }] }, { name: "ReadString", args: [{ name: "delim", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "string" } }, { type: $.errorInterfaceType }] }],
	  Buffer,
	  [{ name: "buf", key: "buf", type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }, { name: "off", key: "off", type: { kind: $.TypeKind.Basic, name: "number" } }, { name: "lastRead", key: "lastRead", type: "readOp" }]
	);
}

type readOp = number;

// Any other read operation.
let opRead: readOp = -1

// Non-read operation.
let opInvalid: readOp = 0

// Read rune of size 1.
let opReadRune1: readOp = 1

// Read rune of size 2.
let opReadRune2: readOp = 2

// Read rune of size 3.
let opReadRune3: readOp = 3

// Read rune of size 4.
let opReadRune4: readOp = 4

export let ErrTooLarge: $.GoError = errors.New("bytes.Buffer: too large")

let errNegativeRead: $.GoError = errors.New("bytes.Buffer: reader returned negative count from Read")

let maxInt: number = $.int((~(0 as number) >> 1))

export let MinRead: number = 512

// growSlice grows b by n, preserving the original content of b.
// If the allocation fails, it panics with ErrTooLarge.
export function growSlice(b: $.Bytes, n: number): $.Bytes {
	using __defer = new $.DisposableStack();
	__defer.defer(() => {
		if (recover() != null) {
			$.panic(ErrTooLarge)
		}
	});
	// TODO(http://golang.org/issue/51462): We should rely on the append-make
	// pattern so that the compiler can call runtime.growslice. For example:
	//	return append(b, make([]byte, n)...)
	// This avoids unnecessary zero-ing of the first len(b) bytes of the
	// allocated slice, but this pattern causes b to escape onto the heap.
	//
	// Instead use the append-make pattern with a nil slice to ensure that
	// we allocate buffers rounded up to the closest size class.
	let c = $.len(b) + n // ensure enough space for n elements

	// The growth rate has historically always been 2x. In the future,
	// we could rely purely on append to determine the growth rate.
	if (c < 2 * $.cap(b)) {
		// The growth rate has historically always been 2x. In the future,
		// we could rely purely on append to determine the growth rate.
		c = 2 * $.cap(b)
	}
	let b2 = $.makeSlice<number>(c, c, 'byte')
	let i = $.copy(b2, b)
	return $.goSlice(b2, undefined, i)
}

let errUnreadByte: $.GoError = errors.New("bytes.Buffer: UnreadByte: previous operation was not a successful read")

// NewBuffer creates and initializes a new [Buffer] using buf as its
// initial contents. The new [Buffer] takes ownership of buf, and the
// caller should not use buf after this call. NewBuffer is intended to
// prepare a [Buffer] to read existing data. It can also be used to set
// the initial size of the internal buffer for writing. To do that,
// buf should have the desired capacity but a length of zero.
//
// In most cases, new([Buffer]) (or just declaring a [Buffer] variable) is
// sufficient to initialize a [Buffer].
export function NewBuffer(buf: $.Bytes): Buffer | null {
	return new Buffer({buf: buf})
}

// NewBufferString creates and initializes a new [Buffer] using string s as its
// initial contents. It is intended to prepare a buffer to read an existing
// string.
//
// In most cases, new([Buffer]) (or just declaring a [Buffer] variable) is
// sufficient to initialize a [Buffer].
export function NewBufferString(s: string): Buffer | null {
	return new Buffer({buf: $.stringToBytes(s)})
}
