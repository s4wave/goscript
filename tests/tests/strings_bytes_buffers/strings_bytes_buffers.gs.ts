// Generated file based on strings_bytes_buffers.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as math from "@goscript/math/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import "@goscript/math/index.js"
import "@goscript/runtime/index.js"

export type rdr = {
	Len(): number
	Read(p: $.Slice<number>): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
	ReadAt(p: $.Slice<number>, off: bigint): [number, $.GoError] | globalThis.Promise<[number, $.GoError]>
	ReadByte(): [number, $.GoError]
	ReadRune(): [number, number, $.GoError]
	Seek(offset: bigint, whence: number): [bigint, $.GoError]
	Size(): bigint
	UnreadByte(): $.GoError
	UnreadRune(): $.GoError
	WriteTo(w: io.Writer | null): [bigint, $.GoError] | globalThis.Promise<[bigint, $.GoError]>
}

$.registerInterfaceType(
	"main.rdr",
	null,
	() => [{ name: "Len", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadAt", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "ReadByte", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint8") }, { type: "error" }] }, { name: "ReadRune", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int32") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }, { name: "Seek", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }, { name: "Size", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }] }, { name: "UnreadByte", args: [], returns: [{ type: "error" }] }, { name: "UnreadRune", args: [], returns: [{ type: "error" }] }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }] }]
);

export class badR {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): badR {
		return new badR(true, this.n)
	}

	public __goscriptAssign(source: badR): this {
		this.n = source.n
		return this
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		const r: badR | $.VarRef<badR> | null = this;
		const r$: badR = r == null ? $.pointerTarget<badR>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<badR>(r);
		;(r$ as badR).n++
		if ((r$ as badR).n == 1) {
			return [$.copy(p, "xy"), null]
		}
		return [0, errors.New("bad")]
	}

	static __typeInfo = $.registerStructType(
		"main.badR",
		() => new badR(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		badR,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class negR {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): negR {
		return new negR(true)
	}

	public __goscriptAssign(source: negR): this {
		return this
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		return [-1, null]
	}

	static __typeInfo = $.registerStructType(
		"main.negR",
		() => new negR(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		negR
	)
}

export class shortW {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): shortW {
		return new shortW(true)
	}

	public __goscriptAssign(source: shortW): this {
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		return [globalThis.Math.trunc($.sliceLen(p) / 2), null]
	}

	static __typeInfo = $.registerStructType(
		"main.shortW",
		() => new shortW(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		shortW
	)
}

export class longW {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): longW {
		return new longW(true)
	}

	public __goscriptAssign(source: longW): this {
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		return [$.sliceLen(p) + 1, null]
	}

	static __typeInfo = $.registerStructType(
		"main.longW",
		() => new longW(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		longW
	)
}

export class errW {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): errW {
		return new errW(true)
	}

	public __goscriptAssign(source: errW): this {
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		return [1, errors.New("werr")]
	}

	static __typeInfo = $.registerStructType(
		"main.errW",
		() => new errW(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		errW
	)
}

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			let r = $.recover()
			if (r == null) {
				return
			}
			let k = "other"
			{
				let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
				if (ok) {
					k = "runtime"
				} else {
					{
						let [, __goscriptShadow0] = $.typeAssertTuple<$.GoError>(r, "error")
						if (__goscriptShadow0) {
							k = "error"
						} else {
							{
								let [, __goscriptShadow1] = $.typeAssertTuple<string>(r, /* @__PURE__ */ $.basicType("string"))
								if (__goscriptShadow1) {
									k = "string"
								}
							}
						}
					}
				}
			}
			fmt.Println(name, "PANIC", k, r)
		})() })
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export async function testBuilder(): globalThis.Promise<void> {
	let b = $.varRef($.markAsStructValue(new strings.Builder()))
	fmt.Println($.basicInterfaceValue(b.value.Len(), "int"), $.basicInterfaceValue(b.value.Cap(), "int"), $.stringEqual(b.value.String(), ""))
	b.value.Grow(10)
	fmt.Println($.basicInterfaceValue(b.value.Len(), "int"), b.value.Cap() >= 10)
	fmt.Println(...(() => { const __goscriptTupleArg0 = b.value.Write(new Uint8Array([97, 98])); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), (__goscriptTupleArg0[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg1 = b.value.WriteRune(233); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int"), (__goscriptTupleArg1[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg2 = b.value.WriteRune(-1); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "int"), (__goscriptTupleArg2[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg3 = b.value.WriteRune(0x110000); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "int"), (__goscriptTupleArg3[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg4 = b.value.WriteRune(0xD800); return [$.basicInterfaceValue(__goscriptTupleArg4[0], "int"), (__goscriptTupleArg4[1] as any)] as [any, any] })())
	b.value.WriteString("x")
	fmt.Println((b.value.WriteByte(0xff) as any))
	fmt.Printf("%q %d %t\n", b.value.String(), $.basicInterfaceValue(b.value.Len(), "int"), b.value.Cap() >= b.value.Len())
	fmt.Println(...(() => { const __goscriptTupleArg5 = b.value.Write(null); return [$.basicInterfaceValue(__goscriptTupleArg5[0], "int"), (__goscriptTupleArg5[1] as any)] as [any, any] })())
	fmt.Fprintf($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*strings.Builder", __goscriptStatic0()))!, "%d", $.basicInterfaceValue(5, "int"))
	await io.WriteString($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*strings.Builder", __goscriptStatic0()))!, "z")
	await io.Copy($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*strings.Builder", __goscriptStatic0()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("copied"), "*strings.Reader", __goscriptStatic1()))!)
	fmt.Printf("%q\n", b.value.String())
	b.value.Reset()
	fmt.Println($.basicInterfaceValue(b.value.Len(), "int"), $.basicInterfaceValue(b.value.Cap(), "int"), b.value.String())
}

export async function testBuffer(): globalThis.Promise<void> {
	let b = $.varRef($.markAsStructValue(new bytes.Buffer()))
	fmt.Println($.basicInterfaceValue(b.value.Len(), "int"), $.basicInterfaceValue(b.value.Cap(), "int"), $.basicInterfaceValue(b.value.Available(), "int"), b.value.Bytes() == null, $.stringEqual(b.value.String(), ""))
	let p = $.makeSlice<number>(3, undefined, "byte")
	fmt.Println(...(() => { const __goscriptTupleArg6 = b.value.Read(p); return [$.basicInterfaceValue(__goscriptTupleArg6[0], "int"), (__goscriptTupleArg6[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg7 = b.value.Read(null); return [$.basicInterfaceValue(__goscriptTupleArg7[0], "int"), (__goscriptTupleArg7[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg8 = b.value.ReadByte(); return [$.basicInterfaceValue(__goscriptTupleArg8[0], "uint8"), (__goscriptTupleArg8[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg9 = b.value.ReadRune(); return [$.basicInterfaceValue(__goscriptTupleArg9[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg9[1], "int"), (__goscriptTupleArg9[2] as any)] as [any, any, any] })())
	fmt.Println((b.value.UnreadByte() as any), (b.value.UnreadRune() as any))
	fmt.Println(...(() => { const __goscriptTupleArg10 = b.value.ReadBytes(97); return [$.interfaceValue(__goscriptTupleArg10[0], "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptTupleArg10[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg11 = b.value.ReadString(97); return [__goscriptTupleArg11[0], (__goscriptTupleArg11[1] as any)] as [any, any] })())
	b.value.WriteString("h\xc3\xa9llo\nworld\n\xff")
	fmt.Println(...(() => { const __goscriptTupleArg12 = b.value.Peek(3); return [$.interfaceValue(__goscriptTupleArg12[0], "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptTupleArg12[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg13 = b.value.Peek(100); return [$.interfaceValue(__goscriptTupleArg13[0], "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptTupleArg13[1] as any)] as [any, any] })())
	await _try("peekneg", $.functionValue(() => {
		fmt.Println(...(() => { const __goscriptTupleArg14 = b.value.Peek(-1); return [$.interfaceValue(__goscriptTupleArg14[0], "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptTupleArg14[1] as any)] as [any, any] })())
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	fmt.Println(...(() => { const __goscriptTupleArg15 = b.value.ReadByte(); return [$.basicInterfaceValue(__goscriptTupleArg15[0], "uint8"), (__goscriptTupleArg15[1] as any)] as [any, any] })())
	fmt.Println((b.value.UnreadRune() as any))
	fmt.Println((b.value.UnreadByte() as any))
	fmt.Println((b.value.UnreadByte() as any))
	b.value.ReadByte()
	fmt.Println(...(() => { const __goscriptTupleArg16 = b.value.ReadRune(); return [$.basicInterfaceValue(__goscriptTupleArg16[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg16[1], "int"), (__goscriptTupleArg16[2] as any)] as [any, any, any] })())
	fmt.Println((b.value.UnreadRune() as any), (b.value.UnreadRune() as any))
	b.value.ReadRune()
	fmt.Println((b.value.UnreadByte() as any))
	fmt.Printf("%q\n", b.value.String())
	fmt.Println(...(() => { const __goscriptTupleArg17 = b.value.ReadString(10); return [__goscriptTupleArg17[0], (__goscriptTupleArg17[1] as any)] as [any, any] })())
	let __goscriptTuple0: any = b.value.ReadBytes(10)
	let x: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	fmt.Printf("%q %v\n", $.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
	fmt.Println(...(() => { const __goscriptTupleArg18 = b.value.ReadRune(); return [$.basicInterfaceValue(__goscriptTupleArg18[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg18[1], "int"), (__goscriptTupleArg18[2] as any)] as [any, any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg19 = b.value.ReadRune(); return [$.basicInterfaceValue(__goscriptTupleArg19[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg19[1], "int"), (__goscriptTupleArg19[2] as any)] as [any, any, any] })())
	fmt.Println($.basicInterfaceValue(b.value.Len(), "int"), b.value.Bytes() == null, $.basicInterfaceValue($.sliceLen(b.value.Bytes()), "int"))
	fmt.Println(...(() => { const __goscriptTupleArg20 = b.value.WriteRune(-1); return [$.basicInterfaceValue(__goscriptTupleArg20[0], "int"), (__goscriptTupleArg20[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg21 = b.value.WriteRune(0x110000); return [$.basicInterfaceValue(__goscriptTupleArg21[0], "int"), (__goscriptTupleArg21[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg22 = b.value.WriteRune(233); return [$.basicInterfaceValue(__goscriptTupleArg22[0], "int"), (__goscriptTupleArg22[1] as any)] as [any, any] })())
	fmt.Printf("%q\n", $.interfaceValue(b.value.Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	b.value.Truncate(2)
	fmt.Printf("%q %d\n", $.interfaceValue(b.value.Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue(b.value.Len(), "int"))
	b.value.Truncate(0)
	fmt.Println($.basicInterfaceValue(b.value.Len(), "int"))
	b.value.WriteString("abcdef")
	fmt.Printf("%q\n", $.interfaceValue(b.value.Next(2), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	fmt.Printf("%q %d\n", $.interfaceValue(b.value.Next(100), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue(b.value.Len(), "int"))
	fmt.Printf("%q %t\n", $.interfaceValue(b.value.Next(1), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), b.value.Next(1) == null)
	await _try("nextneg", $.functionValue(() => {
		b.value.Next(-1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let __goscriptTuple1: any = await b.value.ReadFrom($.pointerValueOrNil($.interfaceValue<io.Reader | null>(new badR(), "*main.badR", /* @__PURE__ */ $.pointerType("main.badR")))!)
	let n: bigint = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	fmt.Println($.basicInterfaceValue(n, "int64"), (err as any), b.value.String())
	await _try("neg", $.functionValue(async () => {
		await b.value.ReadFrom($.structInterfaceValue<io.Reader | null>(new negR(true), "main.negR", "main.negR")!)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<io.Writer | null>([$.structInterfaceValue<io.Writer | null>(new shortW(true), "main.shortW", "main.shortW"), $.structInterfaceValue<io.Writer | null>(new errW(true), "main.errW", "main.errW")]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let w = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as io.Writer | null)
		let c = $.varRef($.markAsStructValue(new bytes.Buffer()))
		c.value.WriteString("123456")
		let [__goscriptShadow2, __goscriptShadow3] = await c.value.WriteTo($.pointerValueOrNil(w)!)
		fmt.Println($.basicInterfaceValue(__goscriptShadow2, "int64"), (__goscriptShadow3 as any), c.value.String())
	}
	await _try("long", $.functionValue(async () => {
		let c = bytes.NewBufferString("12")
		fmt.Println(...(await (async () => { const __goscriptTupleArg23 = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as bytes.Buffer).WriteTo($.structInterfaceValue<io.Writer | null>(new longW(true), "main.longW", "main.longW")!) : bytes.Buffer.prototype.WriteTo.call($.pointerValue<bytes.Buffer>(c), $.structInterfaceValue<io.Writer | null>(new longW(true), "main.longW", "main.longW")!)); return [$.basicInterfaceValue(__goscriptTupleArg23[0], "int64"), (__goscriptTupleArg23[1] as any)] as [any, any] })()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let nb: bytes.Buffer | $.VarRef<bytes.Buffer> | null = bytes.NewBuffer(new Uint8Array([97, 98, 99]))
	void (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).WriteString("def") : bytes.Buffer.prototype.WriteString.call($.pointerValue<bytes.Buffer>(nb), "def"))
	fmt.Println((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).String() : bytes.Buffer.prototype.String.call($.pointerValue<bytes.Buffer>(nb))))
	let raw = $.makeSlice<number>(0, 10, "byte")
	nb = bytes.NewBuffer(raw)
	void (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).WriteString("hey") : bytes.Buffer.prototype.WriteString.call($.pointerValue<bytes.Buffer>(nb), "hey"))
	fmt.Println($.bytesToString($.goSlice(raw, undefined, 3)), $.basicInterfaceValue((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Cap() : bytes.Buffer.prototype.Cap.call($.pointerValue<bytes.Buffer>(nb))), "int"), $.basicInterfaceValue((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Available() : bytes.Buffer.prototype.Available.call($.pointerValue<bytes.Buffer>(nb))), "int"))
	let ab: $.Slice<number> = (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).AvailableBuffer() : bytes.Buffer.prototype.AvailableBuffer.call($.pointerValue<bytes.Buffer>(nb)))
	ab = $.appendSlice(ab, $.stringToBytes("zz"), $.byteSliceHint)
	fmt.Println($.basicInterfaceValue($.sliceLen(ab), "int"), $.basicInterfaceValue($.cap(ab), "int"))
	void (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Write(ab) : bytes.Buffer.prototype.Write.call($.pointerValue<bytes.Buffer>(nb), ab))
	fmt.Println((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).String() : bytes.Buffer.prototype.String.call($.pointerValue<bytes.Buffer>(nb))), $.bytesToString($.goSlice(raw, undefined, 5)))
	let by = (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Bytes() : bytes.Buffer.prototype.Bytes.call($.pointerValue<bytes.Buffer>(nb)))
	$.sliceElems(by!)[$.sliceSlot(by!, 0)] = 72
	fmt.Println((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).String() : bytes.Buffer.prototype.String.call($.pointerValue<bytes.Buffer>(nb))))
	void (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Reset() : bytes.Buffer.prototype.Reset.call($.pointerValue<bytes.Buffer>(nb)))
	fmt.Println($.basicInterfaceValue((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Len() : bytes.Buffer.prototype.Len.call($.pointerValue<bytes.Buffer>(nb))), "int"), $.basicInterfaceValue((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Cap() : bytes.Buffer.prototype.Cap.call($.pointerValue<bytes.Buffer>(nb))), "int"))
	void (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Grow(100) : bytes.Buffer.prototype.Grow.call($.pointerValue<bytes.Buffer>(nb), 100))
	fmt.Println((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Cap() : bytes.Buffer.prototype.Cap.call($.pointerValue<bytes.Buffer>(nb))) >= 100, (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Available() : bytes.Buffer.prototype.Available.call($.pointerValue<bytes.Buffer>(nb))) >= 100)
	nb = bytes.NewBuffer(null)
	fmt.Println((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Bytes() : bytes.Buffer.prototype.Bytes.call($.pointerValue<bytes.Buffer>(nb))) == null, $.basicInterfaceValue((nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Cap() : bytes.Buffer.prototype.Cap.call($.pointerValue<bytes.Buffer>(nb))), "int"))
	await io.Copy($.pointerValueOrNil($.interfaceValue<io.Writer | null>(nb, "*bytes.Buffer", __goscriptStatic2()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abc"), "*strings.Reader", __goscriptStatic1()))!)
	fmt.Println($.interfaceValue(nb, "*bytes.Buffer", __goscriptStatic2()))
	fmt.Printf("%v %s\n", $.interfaceValue(nb, "*bytes.Buffer", __goscriptStatic2()), $.interfaceValue(nb, "*bytes.Buffer", __goscriptStatic2()))
	await _try("toolarge", $.functionValue(() => {
		void (nb !== null && (nb as any).__isVarRef !== true && (nb as any).__goValue === undefined ? ((nb as any) as bytes.Buffer).Grow($.int("9223372036854775807", 64)) : bytes.Buffer.prototype.Grow.call($.pointerValue<bytes.Buffer>(nb), $.int("9223372036854775807", 64)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function testReader(): globalThis.Promise<void> {
	let sr = strings.NewReader("h\xc3\xa9llo\xffz")
	let br = bytes.NewReader(new Uint8Array([104, 195, 169, 108, 108, 111, 255, 122]))
	for (let __goscriptRangeTarget1 = $.arrayToSlice<rdr | null>([$.interfaceValue<rdr | null>(sr, "*strings.Reader", __goscriptStatic1()), $.interfaceValue<rdr | null>(br, "*bytes.Reader", __goscriptStatic3()), $.interfaceValue<rdr | null>(new strings.Reader(), "*strings.Reader", __goscriptStatic1()), $.interfaceValue<rdr | null>(new bytes.Reader(), "*bytes.Reader", __goscriptStatic3()), $.interfaceValue<rdr | null>(bytes.NewReader(null), "*bytes.Reader", __goscriptStatic3())]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let r = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as rdr | null)
		let p = $.makeSlice<number>(3, undefined, "byte")
		fmt.Println($.basicInterfaceValue(i, "int"), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Len(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int64"))
		fmt.Println(((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).UnreadByte(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).UnreadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
		fmt.Println(...(await (async () => { const __goscriptTupleArg24 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Read(p), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg24[0], "int"), (__goscriptTupleArg24[1] as any)] as [any, any] })()))
		fmt.Println($.interfaceValue(p, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Len(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int64"))
		fmt.Println(...(await (async () => { const __goscriptTupleArg25 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Read(null), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg25[0], "int"), (__goscriptTupleArg25[1] as any)] as [any, any] })()))
		fmt.Println(((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).UnreadByte(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
		fmt.Println(...(await (async () => { const __goscriptTupleArg26 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadByte(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg26[0], "uint8"), (__goscriptTupleArg26[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg27 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg27[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg27[1], "int"), (__goscriptTupleArg27[2] as any)] as [any, any, any] })()))
		fmt.Println(((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).UnreadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
		fmt.Println(((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).UnreadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any))
		fmt.Println(...(await (async () => { const __goscriptTupleArg28 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadAt(p, 0n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg28[0], "int"), (__goscriptTupleArg28[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg29 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadAt(p, 7n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg29[0], "int"), (__goscriptTupleArg29[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg30 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadAt(p, 100n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg30[0], "int"), (__goscriptTupleArg30[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg31 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadAt(p, -1n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg31[0], "int"), (__goscriptTupleArg31[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg32 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadAt(null, 0n), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg32[0], "int"), (__goscriptTupleArg32[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg33 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(2n, 0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg33[0], "int64"), (__goscriptTupleArg33[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg34 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(-1n, 1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg34[0], "int64"), (__goscriptTupleArg34[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg35 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg35[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg35[1], "int"), (__goscriptTupleArg35[2] as any)] as [any, any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg36 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(-2n, 2), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg36[0], "int64"), (__goscriptTupleArg36[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg37 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg37[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg37[1], "int"), (__goscriptTupleArg37[2] as any)] as [any, any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg38 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(-200n, 2), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg38[0], "int64"), (__goscriptTupleArg38[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg39 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(0n, 9), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg39[0], "int64"), (__goscriptTupleArg39[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg40 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(1099511627776n, 0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg40[0], "int64"), (__goscriptTupleArg40[1] as any)] as [any, any] })()))
		fmt.Println($.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Len(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int64"))
		fmt.Println(...(await (async () => { const __goscriptTupleArg41 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Read(p), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg41[0], "int"), (__goscriptTupleArg41[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg42 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadByte(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg42[0], "uint8"), (__goscriptTupleArg42[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg43 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).ReadRune(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg43[0], "int32"), $.basicInterfaceValue(__goscriptTupleArg43[1], "int"), (__goscriptTupleArg43[2] as any)] as [any, any, any] })()))
		void (__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(0n, 0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		let w = $.varRef($.markAsStructValue(new bytes.Buffer()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg44 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).WriteTo($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic2())), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg44[0], "int64"), (__goscriptTupleArg44[1] as any)] as [any, any] })()))
		fmt.Printf("%q %d\n", w.value.String(), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Len(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"))
		fmt.Println(...(await (async () => { const __goscriptTupleArg45 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).WriteTo($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic2())), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg45[0], "int64"), (__goscriptTupleArg45[1] as any)] as [any, any] })()))
		void (__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(1n, 0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		fmt.Println(...(await (async () => { const __goscriptTupleArg46 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).WriteTo($.structInterfaceValue<io.Writer | null>(new shortW(true), "main.shortW", "main.shortW")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg46[0], "int64"), (__goscriptTupleArg46[1] as any)] as [any, any] })()))
		void (__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(1n, 0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		fmt.Println(...(await (async () => { const __goscriptTupleArg47 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).WriteTo($.structInterfaceValue<io.Writer | null>(new errW(true), "main.errW", "main.errW")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg47[0], "int64"), (__goscriptTupleArg47[1] as any)] as [any, any] })()))
		await _try("longw", $.functionValue(async () => {
			void (__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).Seek(1n, 0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			fmt.Println(...(await (async () => { const __goscriptTupleArg48 = ((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<rdr, null>) : $.pointerValue<Exclude<rdr, null>>(r)).WriteTo($.structInterfaceValue<io.Writer | null>(new longW(true), "main.longW", "main.longW")), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg48[0], "int64"), (__goscriptTupleArg48[1] as any)] as [any, any] })()))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		let __goscriptTuple2: any = await io.ReadAll($.pointerValueOrNil((r as io.Reader | null))!)
		let all: $.Slice<number> = __goscriptTuple2[0]
		let err: $.GoError = __goscriptTuple2[1]
		fmt.Println($.interfaceValue(all, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
	}
	void (sr !== null && (sr as any).__isVarRef !== true && (sr as any).__goValue === undefined ? ((sr as any) as strings.Reader).Reset("new") : strings.Reader.prototype.Reset.call($.pointerValue<strings.Reader>(sr), "new"))
	void (br !== null && (br as any).__isVarRef !== true && (br as any).__goValue === undefined ? ((br as any) as bytes.Reader).Reset(new Uint8Array([110, 101, 119])) : bytes.Reader.prototype.Reset.call($.pointerValue<bytes.Reader>(br), new Uint8Array([110, 101, 119])))
	let __goscriptTuple3: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(sr, "*strings.Reader", __goscriptStatic1()))!)
	let a: $.Slice<number> = __goscriptTuple3[0]
	let __goscriptTuple4: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(br, "*bytes.Reader", __goscriptStatic3()))!)
	let b: $.Slice<number> = __goscriptTuple4[0]
	fmt.Println($.bytesToString(a), $.bytesToString(b))
}

export async function main(): globalThis.Promise<void> {
	await testBuilder()
	await testBuffer()
	await testReader()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Builder"), "strings.Builder", () => [$.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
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
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Reader"), "bytes.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
