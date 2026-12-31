// Generated file based on io_errors_and_nil.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import "@goscript/runtime/index.js"

export class errW {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): errW {
		return new errW(true, this.n)
	}

	public __goscriptAssign(source: errW): this {
		this.n = source.n
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		const w = this;
		if ($.sliceLen(p) > w.n) {
			return [w.n, errors.New("werr")]
		}
		return [$.sliceLen(p), null]
	}

	static __typeInfo = $.registerStructType(
		"main.errW",
		() => new errW(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		errW,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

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
		return [$.pointerValue<badR>(r).n, null]
	}

	static __typeInfo = $.registerStructType(
		"main.badR",
		() => new badR(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		badR,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class dataErr {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): dataErr {
		return new dataErr(true, this.s)
	}

	public __goscriptAssign(source: dataErr): this {
		this.s = source.s
		return this
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		const r: dataErr | $.VarRef<dataErr> | null = this;
		const r$: dataErr = r == null ? $.pointerTarget<dataErr>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<dataErr>(r)
		let n = $.copy(p, (r$ as dataErr).s);
		;(r$ as dataErr).s = $.sliceStringOrBytes((r$ as dataErr).s, n, undefined)
		return [n, io.EOF]
	}

	static __typeInfo = $.registerStructType(
		"main.dataErr",
		() => new dataErr(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		dataErr,
		() => [{ name: "s", key: "s", type: /* @__PURE__ */ $.basicType("string") }]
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
			let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
			fmt.Println(name, "PANIC", ok, r)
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

export async function testIO(): globalThis.Promise<void> {
	let b = $.makeSlice<number>(5, undefined, "byte")
	fmt.Println(...(await (async () => { const __goscriptTupleArg0 = await io.ReadFull($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abc"), "*strings.Reader", __goscriptStatic0()))!, b); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), (__goscriptTupleArg0[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg1 = await io.ReadFull($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(""), "*strings.Reader", __goscriptStatic0()))!, b); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int"), (__goscriptTupleArg1[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg2 = await io.ReadFull($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abcdef"), "*strings.Reader", __goscriptStatic0()))!, b); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "int"), (__goscriptTupleArg2[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg3 = await io.ReadFull($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abcdef"), "*strings.Reader", __goscriptStatic0()))!, null); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "int"), (__goscriptTupleArg3[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg4 = await io.ReadAtLeast($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abcdef"), "*strings.Reader", __goscriptStatic0()))!, b, 9); return [$.basicInterfaceValue(__goscriptTupleArg4[0], "int"), (__goscriptTupleArg4[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg5 = await io.ReadAtLeast($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("ab"), "*strings.Reader", __goscriptStatic0()))!, b, 3); return [$.basicInterfaceValue(__goscriptTupleArg5[0], "int"), (__goscriptTupleArg5[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg6 = await io.ReadAtLeast($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abc"), "*strings.Reader", __goscriptStatic0()))!, b, 2); return [$.basicInterfaceValue(__goscriptTupleArg6[0], "int"), (__goscriptTupleArg6[1] as any)] as [any, any] })()))
	let w = $.varRef($.markAsStructValue(new bytes.Buffer()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg7 = await io.Copy($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic1()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic0()))!); return [$.basicInterfaceValue(__goscriptTupleArg7[0], "int64"), (__goscriptTupleArg7[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg8 = await io.CopyN($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic1()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic0()))!, 3n); return [$.basicInterfaceValue(__goscriptTupleArg8[0], "int64"), (__goscriptTupleArg8[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg9 = await io.CopyN($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic1()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hi"), "*strings.Reader", __goscriptStatic0()))!, 3n); return [$.basicInterfaceValue(__goscriptTupleArg9[0], "int64"), (__goscriptTupleArg9[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg10 = await io.CopyN($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic1()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hi"), "*strings.Reader", __goscriptStatic0()))!, 0n); return [$.basicInterfaceValue(__goscriptTupleArg10[0], "int64"), (__goscriptTupleArg10[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg11 = await io.CopyBuffer($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic1()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hey"), "*strings.Reader", __goscriptStatic0()))!, $.makeSlice<number>(2, undefined, "byte")); return [$.basicInterfaceValue(__goscriptTupleArg11[0], "int64"), (__goscriptTupleArg11[1] as any)] as [any, any] })()))
	await _try("cb", $.functionValue(async () => {
		await io.CopyBuffer($.structInterfaceValue<io.Writer | null>(new errW(true, 9), "main.errW", "main.errW")!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(new dataErr(false, "q"), "*main.dataErr", /* @__PURE__ */ $.pointerType("main.dataErr")))!, new Uint8Array([]) as $.Slice<number>)
	}, __goscriptStatic2()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg12 = await io.Copy($.structInterfaceValue<io.Writer | null>(new errW(true, 2), "main.errW", "main.errW")!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic0()))!); return [$.basicInterfaceValue(__goscriptTupleArg12[0], "int64"), (__goscriptTupleArg12[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg13 = await io.Copy($.structInterfaceValue<io.Writer | null>(new errW(true, 2), "main.errW", "main.errW")!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(new dataErr(false, "hello"), "*main.dataErr", /* @__PURE__ */ $.pointerType("main.dataErr")))!); return [$.basicInterfaceValue(__goscriptTupleArg13[0], "int64"), (__goscriptTupleArg13[1] as any)] as [any, any] })()))
	fmt.Println(w.value.String())
	let l = (() => { const __goscriptLiteralField0 = $.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic0()); return new io.LimitedReader({R: __goscriptLiteralField0, N: 3n}) })()
	let l$: io.LimitedReader = l == null ? $.pointerTarget<io.LimitedReader>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<io.LimitedReader>(l)
	fmt.Println(...(await (async () => { const __goscriptTupleArg14 = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(l, "*io.LimitedReader", __goscriptStatic3()))!); return [$.interfaceValue(__goscriptTupleArg14[0], "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptTupleArg14[1] as any)] as [any, any] })()))
	fmt.Println($.basicInterfaceValue((l$ as io.LimitedReader).N, "int64"), (l$ as io.LimitedReader).R != null)
	let __goscriptTuple0: any = await io.ReadAll($.pointerValueOrNil(io.LimitReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic0()))!, -1n))!)
	let x: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	fmt.Println($.interfaceValue(x, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), x == null, (err as any))
	let s = io.NewSectionReader($.pointerValueOrNil($.interfaceValue<io.ReaderAt | null>(strings.NewReader("0123456789"), "*strings.Reader", __goscriptStatic0()))!, 2n, 5n)
	fmt.Println($.basicInterfaceValue((s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Size() : io.SectionReader.prototype.Size.call($.pointerValue<io.SectionReader>(s))), "int64"))
	fmt.Println(...(await (async () => { const __goscriptTupleArg15 = await (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Read(b) : io.SectionReader.prototype.Read.call($.pointerValue<io.SectionReader>(s), b)); return [$.basicInterfaceValue(__goscriptTupleArg15[0], "int"), (__goscriptTupleArg15[1] as any)] as [any, any] })()))
	fmt.Println($.bytesToString(b))
	fmt.Println(...(await (async () => { const __goscriptTupleArg16 = await (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Read(b) : io.SectionReader.prototype.Read.call($.pointerValue<io.SectionReader>(s), b)); return [$.basicInterfaceValue(__goscriptTupleArg16[0], "int"), (__goscriptTupleArg16[1] as any)] as [any, any] })()))
	fmt.Println(...(() => { const __goscriptTupleArg17 = (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Seek(-2n, 2) : io.SectionReader.prototype.Seek.call($.pointerValue<io.SectionReader>(s), -2n, 2)); return [$.basicInterfaceValue(__goscriptTupleArg17[0], "int64"), (__goscriptTupleArg17[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg18 = (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Seek(-20n, 2) : io.SectionReader.prototype.Seek.call($.pointerValue<io.SectionReader>(s), -20n, 2)); return [$.basicInterfaceValue(__goscriptTupleArg18[0], "int64"), (__goscriptTupleArg18[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg19 = (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Seek(0n, 7) : io.SectionReader.prototype.Seek.call($.pointerValue<io.SectionReader>(s), 0n, 7)); return [$.basicInterfaceValue(__goscriptTupleArg19[0], "int64"), (__goscriptTupleArg19[1] as any)] as [any, any] })())
	fmt.Println(...(await (async () => { const __goscriptTupleArg20 = await (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).ReadAt(b, 1n) : io.SectionReader.prototype.ReadAt.call($.pointerValue<io.SectionReader>(s), b, 1n)); return [$.basicInterfaceValue(__goscriptTupleArg20[0], "int"), (__goscriptTupleArg20[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg21 = await (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).ReadAt(b, 9n) : io.SectionReader.prototype.ReadAt.call($.pointerValue<io.SectionReader>(s), b, 9n)); return [$.basicInterfaceValue(__goscriptTupleArg21[0], "int"), (__goscriptTupleArg21[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg22 = await (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).ReadAt($.goSlice(b, undefined, 2), 0n) : io.SectionReader.prototype.ReadAt.call($.pointerValue<io.SectionReader>(s), $.goSlice(b, undefined, 2), 0n)); return [$.basicInterfaceValue(__goscriptTupleArg22[0], "int"), (__goscriptTupleArg22[1] as any)] as [any, any] })()))
	let [o, off, n] = (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as io.SectionReader).Outer() : io.SectionReader.prototype.Outer.call($.pointerValue<io.SectionReader>(s)))
	fmt.Println(o != null, $.basicInterfaceValue(off, "int64"), $.basicInterfaceValue(n, "int64"))
	let mr = io.MultiReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("ab"), "*strings.Reader", __goscriptStatic0()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(""), "*strings.Reader", __goscriptStatic0()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("cd"), "*strings.Reader", __goscriptStatic0()))!)
	fmt.Println(...(await (async () => { const __goscriptTupleArg23 = await (mr !== null && (mr as any).__isVarRef !== true && ((mr as any).__goValue === undefined || (mr as any).__goType?.charCodeAt(0) !== 42) ? (mr as Exclude<io.Reader, null>) : $.pointerValue<Exclude<io.Reader, null>>(mr)).Read(b); return [$.basicInterfaceValue(__goscriptTupleArg23[0], "int"), (__goscriptTupleArg23[1] as any)] as [any, any] })()))
	let __goscriptTuple1: any = await io.ReadAll($.pointerValueOrNil(mr)!)
	let all: $.Slice<number> = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	fmt.Println($.bytesToString(all), (err as any))
	fmt.Println(...(await (async () => { const __goscriptTupleArg24 = await (mr !== null && (mr as any).__isVarRef !== true && ((mr as any).__goValue === undefined || (mr as any).__goType?.charCodeAt(0) !== 42) ? (mr as Exclude<io.Reader, null>) : $.pointerValue<Exclude<io.Reader, null>>(mr)).Read(b); return [$.basicInterfaceValue(__goscriptTupleArg24[0], "int"), (__goscriptTupleArg24[1] as any)] as [any, any] })()))
	let w2 = $.varRef($.markAsStructValue(new bytes.Buffer()))
	let mw = io.MultiWriter($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic1()))!, $.pointerValueOrNil($.interfaceValue<io.Writer | null>(w2, "*bytes.Buffer", __goscriptStatic1()))!, $.structInterfaceValue<io.Writer | null>(new errW(true, 3), "main.errW", "main.errW")!)
	fmt.Println(...(await (async () => { const __goscriptTupleArg25 = await (mw !== null && (mw as any).__isVarRef !== true && ((mw as any).__goValue === undefined || (mw as any).__goType?.charCodeAt(0) !== 42) ? (mw as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(mw)).Write(new Uint8Array([120, 121, 122])); return [$.basicInterfaceValue(__goscriptTupleArg25[0], "int"), (__goscriptTupleArg25[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg26 = await (mw !== null && (mw as any).__isVarRef !== true && ((mw as any).__goValue === undefined || (mw as any).__goType?.charCodeAt(0) !== 42) ? (mw as Exclude<io.Writer, null>) : $.pointerValue<Exclude<io.Writer, null>>(mw)).Write(new Uint8Array([120, 121, 122, 122])); return [$.basicInterfaceValue(__goscriptTupleArg26[0], "int"), (__goscriptTupleArg26[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg27 = await io.WriteString($.pointerValueOrNil(mw)!, "q"); return [$.basicInterfaceValue(__goscriptTupleArg27[0], "int"), (__goscriptTupleArg27[1] as any)] as [any, any] })()))
	fmt.Println(w2.value.String())
	let tr = io.TeeReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("tee"), "*strings.Reader", __goscriptStatic0()))!, $.pointerValueOrNil($.interfaceValue<io.Writer | null>(w2, "*bytes.Buffer", __goscriptStatic1()))!)
	fmt.Println(...(await (async () => { const __goscriptTupleArg28 = await (tr !== null && (tr as any).__isVarRef !== true && ((tr as any).__goValue === undefined || (tr as any).__goType?.charCodeAt(0) !== 42) ? (tr as Exclude<io.Reader, null>) : $.pointerValue<Exclude<io.Reader, null>>(tr)).Read(b); return [$.basicInterfaceValue(__goscriptTupleArg28[0], "int"), (__goscriptTupleArg28[1] as any)] as [any, any] })()))
	fmt.Println(w2.value.String())
	fmt.Println(...(await (async () => { const __goscriptTupleArg29 = await $.pointerValue<Exclude<io.Reader, null>>(io.TeeReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("tee"), "*strings.Reader", __goscriptStatic0()))!, $.structInterfaceValue<io.Writer | null>(new errW(true, 1), "main.errW", "main.errW")!)).Read(b); return [$.basicInterfaceValue(__goscriptTupleArg29[0], "int"), (__goscriptTupleArg29[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg30 = await io.WriteString($.structInterfaceValue<io.Writer | null>(new errW(true, 1), "main.errW", "main.errW")!, "abc"); return [$.basicInterfaceValue(__goscriptTupleArg30[0], "int"), (__goscriptTupleArg30[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg31 = await $.pointerValue<Exclude<io.Writer, null>>(io.Discard).Write(new Uint8Array([97, 98, 99])); return [$.basicInterfaceValue(__goscriptTupleArg31[0], "int"), (__goscriptTupleArg31[1] as any)] as [any, any] })()))
	fmt.Println((await $.pointerValue<Exclude<io.ReadCloser, null>>(io.NopCloser($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("a"), "*strings.Reader", __goscriptStatic0()))!)).Close() as any))
	let [, ok] = $.typeAssertTuple<io.WriterTo | null>(io.NopCloser($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("a"), "*strings.Reader", __goscriptStatic0()))!), "io.WriterTo")
	fmt.Println(ok)
	let __goscriptTuple2: any = io.Pipe()
	let pr: io.PipeReader | $.VarRef<io.PipeReader> | null = __goscriptTuple2[0]
	let pw: io.PipeWriter | $.VarRef<io.PipeWriter> | null = __goscriptTuple2[1]
	$.go(async () => {
		let [__goscriptShadow0, __goscriptShadow1] = await (pw !== null && (pw as any).__isVarRef !== true && (pw as any).__goValue === undefined ? ((pw as any) as io.PipeWriter).Write(new Uint8Array([112, 105, 112, 101, 32, 100, 97, 116, 97])) : io.PipeWriter.prototype.Write.call($.pointerValue<io.PipeWriter>(pw), new Uint8Array([112, 105, 112, 101, 32, 100, 97, 116, 97])))
		fmt.Println("w", $.basicInterfaceValue(__goscriptShadow0, "int"), (__goscriptShadow1 as any))
		void (pw !== null && (pw as any).__isVarRef !== true && (pw as any).__goValue === undefined ? ((pw as any) as io.PipeWriter).CloseWithError($.pointerValueOrNil(errors.New("done"))!) : io.PipeWriter.prototype.CloseWithError.call($.pointerValue<io.PipeWriter>(pw), $.pointerValueOrNil(errors.New("done"))!))
	})
	let __goscriptTuple3: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(pr, "*io.PipeReader", __goscriptStatic4()))!)
	all = __goscriptTuple3[0]
	err = __goscriptTuple3[1]
	fmt.Println($.bytesToString(all), (err as any))
	void (pr !== null && (pr as any).__isVarRef !== true && (pr as any).__goValue === undefined ? ((pr as any) as io.PipeReader).Close() : io.PipeReader.prototype.Close.call($.pointerValue<io.PipeReader>(pr)))
	fmt.Println(...(await (async () => { const __goscriptTupleArg32 = await (pw !== null && (pw as any).__isVarRef !== true && (pw as any).__goValue === undefined ? ((pw as any) as io.PipeWriter).Write(new Uint8Array([120])) : io.PipeWriter.prototype.Write.call($.pointerValue<io.PipeWriter>(pw), new Uint8Array([120]))); return [$.basicInterfaceValue(__goscriptTupleArg32[0], "int"), (__goscriptTupleArg32[1] as any)] as [any, any] })()))
	let __goscriptTuple4: any = io.Pipe()
	pr = __goscriptTuple4[0]
	pw = __goscriptTuple4[1]
	void (pr !== null && (pr as any).__isVarRef !== true && (pr as any).__goValue === undefined ? ((pr as any) as io.PipeReader).CloseWithError($.pointerValueOrNil(errors.New("rc"))!) : io.PipeReader.prototype.CloseWithError.call($.pointerValue<io.PipeReader>(pr), $.pointerValueOrNil(errors.New("rc"))!))
	fmt.Println(...(await (async () => { const __goscriptTupleArg33 = await (pw !== null && (pw as any).__isVarRef !== true && (pw as any).__goValue === undefined ? ((pw as any) as io.PipeWriter).Write(new Uint8Array([120])) : io.PipeWriter.prototype.Write.call($.pointerValue<io.PipeWriter>(pw), new Uint8Array([120]))); return [$.basicInterfaceValue(__goscriptTupleArg33[0], "int"), (__goscriptTupleArg33[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg34 = await (pr !== null && (pr as any).__isVarRef !== true && (pr as any).__goValue === undefined ? ((pr as any) as io.PipeReader).Read(b) : io.PipeReader.prototype.Read.call($.pointerValue<io.PipeReader>(pr), b)); return [$.basicInterfaceValue(__goscriptTupleArg34[0], "int"), (__goscriptTupleArg34[1] as any)] as [any, any] })()))
	let ow = io.NewOffsetWriter(null!, 5n)
	fmt.Println(...(() => { const __goscriptTupleArg35 = (ow !== null && (ow as any).__isVarRef !== true && (ow as any).__goValue === undefined ? ((ow as any) as io.OffsetWriter).Seek(3n, 0) : io.OffsetWriter.prototype.Seek.call($.pointerValue<io.OffsetWriter>(ow), 3n, 0)); return [$.basicInterfaceValue(__goscriptTupleArg35[0], "int64"), (__goscriptTupleArg35[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg36 = (ow !== null && (ow as any).__isVarRef !== true && (ow as any).__goValue === undefined ? ((ow as any) as io.OffsetWriter).Seek(-9n, 0) : io.OffsetWriter.prototype.Seek.call($.pointerValue<io.OffsetWriter>(ow), -9n, 0)); return [$.basicInterfaceValue(__goscriptTupleArg36[0], "int64"), (__goscriptTupleArg36[1] as any)] as [any, any] })())
	fmt.Println((io.EOF as any), (io.ErrUnexpectedEOF as any), (io.ErrShortBuffer as any), (io.ErrShortWrite as any), (io.ErrNoProgress as any), (io.ErrClosedPipe as any))
	fmt.Printf("%v %+v %T %#v\n", (io.EOF as any), (io.EOF as any), (io.EOF as any), $.comparableEqual(io.EOF, errors.New("EOF")))
}

export async function testNil(): globalThis.Promise<void> {
	await _try("copynilr", $.functionValue(async () => {
		await io.Copy($.pointerValueOrNil(io.Discard)!, null!)
	}, __goscriptStatic2()))
	await _try("copynilr2", $.functionValue(async () => {
		await io.Copy($.pointerValueOrNil($.interfaceValue<io.Writer | null>(new bytes.Buffer(), "*bytes.Buffer", __goscriptStatic1()))!, null!)
	}, __goscriptStatic2()))
	await _try("copynilw", $.functionValue(async () => {
		await io.Copy(null!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("x"), "*strings.Reader", __goscriptStatic0()))!)
	}, __goscriptStatic2()))
	await _try("copynilw2", $.functionValue(async () => {
		await io.Copy(null!, $.pointerValueOrNil(io.LimitReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("x"), "*strings.Reader", __goscriptStatic0()))!, 1n))!)
	}, __goscriptStatic2()))
	await _try("nopnil", $.functionValue(async () => {
		await $.pointerValue<Exclude<io.ReadCloser, null>>(io.NopCloser(null!)).Read(null)
	}, __goscriptStatic2()))
	await _try("nopnilc", $.functionValue(async () => {
		fmt.Println((await $.pointerValue<Exclude<io.ReadCloser, null>>(io.NopCloser(null!)).Close() as any))
	}, __goscriptStatic2()))
	await _try("limnil", $.functionValue(async () => {
		await $.pointerValue<Exclude<io.Reader, null>>(io.LimitReader(null!, 1n)).Read($.makeSlice<number>(1, undefined, "byte"))
	}, __goscriptStatic2()))
	await _try("mrnil", $.functionValue(async () => {
		await $.pointerValue<Exclude<io.Reader, null>>(io.MultiReader(null!)).Read($.makeSlice<number>(1, undefined, "byte"))
	}, __goscriptStatic2()))
	await _try("mwnil", $.functionValue(async () => {
		await $.pointerValue<Exclude<io.Writer, null>>(io.MultiWriter(null!)).Write($.makeSlice<number>(1, undefined, "byte"))
	}, __goscriptStatic2()))
	await _try("teenil", $.functionValue(async () => {
		await $.pointerValue<Exclude<io.Reader, null>>(io.TeeReader(null!, null!)).Read($.makeSlice<number>(1, undefined, "byte"))
	}, __goscriptStatic2()))
	await _try("teenil2", $.functionValue(async () => {
		await $.pointerValue<Exclude<io.Reader, null>>(io.TeeReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("a"), "*strings.Reader", __goscriptStatic0()))!, null!)).Read($.makeSlice<number>(1, undefined, "byte"))
	}, __goscriptStatic2()))
	await _try("readall", $.functionValue(async () => {
		await io.ReadAll(null!)
	}, __goscriptStatic2()))
	await _try("readfull", $.functionValue(async () => {
		await io.ReadFull(null!, $.makeSlice<number>(1, undefined, "byte"))
	}, __goscriptStatic2()))
	await _try("ws", $.functionValue(async () => {
		await io.WriteString(null!, "a")
	}, __goscriptStatic2()))
	let n = io.NopCloser($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("a"), "*strings.Reader", __goscriptStatic0()))!)
	fmt.Println(...(await (async () => { const __goscriptTupleArg37 = await io.Copy($.pointerValueOrNil(io.Discard)!, $.pointerValueOrNil((n as io.Reader | null))!); return [$.basicInterfaceValue(__goscriptTupleArg37[0], "int64"), (__goscriptTupleArg37[1] as any)] as [any, any] })()))
}

export async function main(): globalThis.Promise<void> {
	let rf: io.ReaderFrom | null = $.interfaceValue<io.ReaderFrom | null>(new bytes.Buffer(), "*bytes.Buffer", __goscriptStatic1())
	let readFrom: ((r: io.Reader | null) => [bigint, $.GoError] | globalThis.Promise<[bigint, $.GoError]>) | null = ($.functionValue(((__receiver) => (r: io.Reader | null) => __receiver.ReadFrom(r))((rf !== null && (rf as any).__isVarRef !== true && ((rf as any).__goValue === undefined || (rf as any).__goType?.charCodeAt(0) !== 42) ? (rf as Exclude<io.ReaderFrom, null>) : $.pointerValue<Exclude<io.ReaderFrom, null>>(rf))), __goscriptStatic5(), "io.ReaderFrom.ReadFrom-fm") as ((r: io.Reader | null) => [bigint, $.GoError] | globalThis.Promise<[bigint, $.GoError]>) | null)
	let [n, err] = ((__goscriptAwait = readFrom!($.interfaceValue<io.Reader | null>(strings.NewReader("abc"), "*strings.Reader", __goscriptStatic0())), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [bigint, $.GoError])
	fmt.Println("ReadFrom method value", $.basicInterfaceValue(n, "int64"), (err as any))

	await testIO()
	await testNil()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("io.LimitedReader"), "io.LimitedReader", () => [$.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true)]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("io.PipeReader"), "io.PipeReader", () => [$.methodSignature("Close", [], ["error"], true), $.methodSignature("CloseWithError", [["err", "error"]], ["error"], true), $.methodSignature("Read", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true)]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: ["io.Reader"], results: [/* @__PURE__ */ $.basicType("int64"), "error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
