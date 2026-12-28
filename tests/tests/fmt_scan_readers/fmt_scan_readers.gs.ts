// Generated file based on fmt_scan_readers.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import * as iotest from "@goscript/testing/iotest/index.js"

export class slowR {
	public declare s: string

	public declare i: number

	public declare c: $.Channel<number> | null

	constructor(__goscriptValue?: boolean, s$?: string, i$?: number, c$?: $.Channel<number> | null) {
		this.s = s$ ?? ""
		this.i = i$ ?? 0
		this.c = c$ ?? (null! as $.Channel<number> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): slowR {
		return new slowR(true, this.s, this.i, this.c)
	}

	public __goscriptAssign(source: slowR): this {
		this.s = source.s
		this.i = source.i
		this.c = source.c
		return this
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const r: slowR | $.VarRef<slowR> | null = this;
		const r$: slowR = r == null ? $.pointerTarget<slowR>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<slowR>(r)
		await runtime.Gosched()
		if ((r$ as slowR).i >= $.stringLen((r$ as slowR).s)) {
			return [0, io.EOF]
		}
		$.sliceElems(p!)[$.sliceSlot(p!, 0)] = $.indexString((r$ as slowR).s, (r$ as slowR).i);
		;(r$ as slowR).i++
		return [1, null]
	}

	static __typeInfo = $.registerStructType(
		"main.slowR",
		() => new slowR(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		slowR,
		() => [{ name: "s", key: "s", type: /* @__PURE__ */ $.basicType("string") }, { name: "i", key: "i", type: /* @__PURE__ */ $.basicType("int") }, { name: "c", key: "c", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both") }]
	)
}

export class errR {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): errR {
		return new errR(true, this.n)
	}

	public __goscriptAssign(source: errR): this {
		this.n = source.n
		return this
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		const r: errR | $.VarRef<errR> | null = this;
		const r$: errR = r == null ? $.pointerTarget<errR>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<errR>(r);
		;(r$ as errR).n++
		if ((r$ as errR).n < 3) {
			$.sliceElems(p!)[$.sliceSlot(p!, 0)] = 49
			return [1, null]
		}
		return [0, errors.New("rerr")]
	}

	static __typeInfo = $.registerStructType(
		"main.errR",
		() => new errR(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		errR,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class pt {
	public declare x: number

	public declare y: number

	constructor(__goscriptValue?: boolean, x$?: number, y$?: number) {
		this.x = x$ ?? 0
		this.y = y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pt {
		return new pt(true, this.x, this.y)
	}

	public __goscriptAssign(source: pt): this {
		this.x = source.x
		this.y = source.y
		return this
	}

	public Scan(st: fmt.ScanState | null, verb: number): $.GoError {
		const p: pt | $.VarRef<pt> | null = this;
		const p$: pt = p == null ? $.pointerTarget<pt>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<pt>(p)
		void (st !== null && (st as any).__isVarRef !== true && ((st as any).__goValue === undefined || (st as any).__goType?.charCodeAt(0) !== 42) ? (st as Exclude<fmt.ScanState, null>) : $.pointerValue<Exclude<fmt.ScanState, null>>(st)).SkipSpace()
		let [r, , err] = ((st !== null && (st as any).__isVarRef !== true && ((st as any).__goValue === undefined || (st as any).__goType?.charCodeAt(0) !== 42) ? (st as Exclude<fmt.ScanState, null>) : $.pointerValue<Exclude<fmt.ScanState, null>>(st)).ReadRune() as [number, number, $.GoError])
		if (err != null) {
			return err
		}
		if (r != 60) {
			return errors.New("no <")
		}
		let __goscriptTuple0: any = (fmt.Fscanf($.pointerValueOrNil((st as io.Reader | null))!, "%d,%d>", $.interfaceValue($.fieldRef((p$ as pt), "x"), "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.fieldRef((p$ as pt), "y"), "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as [number, $.GoError])
		err = __goscriptTuple0[1]
		return err
	}

	static __typeInfo = $.registerStructType(
		"main.pt",
		() => new pt(),
		() => [{ name: "Scan", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		pt,
		() => [{ name: "x", key: "x", type: /* @__PURE__ */ $.basicType("int") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export async function testReaders(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<((_p0: string) => io.Reader | null | globalThis.Promise<io.Reader | null>) | null>([$.functionValue((s: string): io.Reader | null => {
		return $.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic0())
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["io.Reader"] } as $.FunctionTypeInfo)), $.functionValue((s: string): io.Reader | null => {
		return $.interfaceValue<io.Reader | null>(bytes.NewBufferString(s), "*bytes.Buffer", __goscriptStatic1())
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["io.Reader"] } as $.FunctionTypeInfo)), $.functionValue((s: string): io.Reader | null => {
		return $.interfaceValue<io.Reader | null>(bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic0())), "*bufio.Reader", /* @__PURE__ */ $.pointerType("bufio.Reader"))
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["io.Reader"] } as $.FunctionTypeInfo)), $.functionValue((s: string): io.Reader | null => {
		return $.interfaceValue<io.Reader | null>(bufio.NewReader($.interfaceValue<io.Reader | null>(new slowR(false, s), "*main.slowR", /* @__PURE__ */ $.pointerType("main.slowR"))), "*bufio.Reader", /* @__PURE__ */ $.pointerType("bufio.Reader"))
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["io.Reader"] } as $.FunctionTypeInfo)), $.functionValue((s: string): io.Reader | null => {
		return $.interfaceValue<io.Reader | null>(new slowR(false, s), "*main.slowR", /* @__PURE__ */ $.pointerType("main.slowR"))
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["io.Reader"] } as $.FunctionTypeInfo)), $.functionValue((s: string): io.Reader | null => {
		return iotest.OneByteReader($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic0()))
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["io.Reader"] } as $.FunctionTypeInfo))]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), k = 0; k < __goscriptRangeWindow0.length; k++) {
		let mk = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + k] as ((_p0: string) => io.Reader | null | globalThis.Promise<io.Reader | null>) | null)
		let r = (mk!("3 12 -7\nh\xc3\xa9llo 2.5e3 true (1+2i)\n0x1F 'q'\nlast \xffz") as io.Reader | null)
		let n = $.varRef(0)
		let a = $.varRef(0)
		let b = $.varRef(0)
		let s = $.varRef("")
		let s2 = $.varRef("")
		let f = $.varRef(0)
		let bo = $.varRef(false)
		let c: $.VarRef<$.Complex> = $.varRef($.complex(0, 0))
		fmt.Println(...(await (async () => { const __goscriptTupleArg0 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(n, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), (__goscriptTupleArg0[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg1 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(b, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int"), (__goscriptTupleArg1[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg2 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(s, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(f, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(bo, "*bool", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("bool"))), $.interfaceValue(c, "*complex128", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("complex128")))); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "int"), (__goscriptTupleArg2[1] as any)] as [any, any] })()))
		fmt.Println($.basicInterfaceValue(n.value, "int"), $.basicInterfaceValue(a.value, "int"), $.basicInterfaceValue(b.value, "int"), s.value, $.basicInterfaceValue(f.value, "float64"), bo.value, $.basicInterfaceValue(c.value, "complex128"))
		fmt.Println(...(await (async () => { const __goscriptTupleArg3 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(s2, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "int"), (__goscriptTupleArg3[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg4 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(s, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(s2, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))); return [$.basicInterfaceValue(__goscriptTupleArg4[0], "int"), (__goscriptTupleArg4[1] as any)] as [any, any] })()))
		fmt.Printf("%d %q %q\n", $.basicInterfaceValue(a.value, "int"), s.value, s2.value)
		fmt.Println(...(await (async () => { const __goscriptTupleArg5 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(s, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))); return [$.basicInterfaceValue(__goscriptTupleArg5[0], "int"), (__goscriptTupleArg5[1] as any)] as [any, any] })()))
		r = (mk!("1 2\n3\n\n4 5 6\n7 8") as io.Reader | null)
		for (let i = 0; i < 6; i++) {
			let [x, err] = await fmt.Fscanln($.pointerValueOrNil(r)!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(b, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
			fmt.Println($.basicInterfaceValue(k, "int"), $.basicInterfaceValue(x, "int"), (err as any), $.basicInterfaceValue(a.value, "int"), $.basicInterfaceValue(b.value, "int"))
		}
		r = (mk!("a=1;b=22\na=3;b=4\nzz") as io.Reader | null)
		for (let i = 0; i < 4; i++) {
			let [x, err] = await fmt.Fscanf($.pointerValueOrNil(r)!, "a=%d;b=%d\n", $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(b, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))
			fmt.Println($.basicInterfaceValue(k, "int"), $.basicInterfaceValue(x, "int"), (err as any), $.basicInterfaceValue(a.value, "int"), $.basicInterfaceValue(b.value, "int"))
		}
		r = (mk!("12345678 abc%") as io.Reader | null)
		let [x, err] = await fmt.Fscanf($.pointerValueOrNil(r)!, "%3d%2d%s %2s%c%%", $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(b, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(s, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(s2, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue($.varRef<number>(0), "*rune", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int32"))))
		fmt.Println($.basicInterfaceValue(x, "int"), (err as any), $.basicInterfaceValue(a.value, "int"), $.basicInterfaceValue(b.value, "int"), s.value, s2.value)
		let __goscriptTuple1: any = await io.ReadAll($.pointerValueOrNil(r)!)
		let rest: $.Slice<number> = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		fmt.Printf("%q %v\n", $.interfaceValue(rest, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
		let p: $.VarRef<pt> = $.varRef(new pt(true))
		let q: $.VarRef<pt> = $.varRef(new pt(true))
		r = (mk!(" <1,22> <333,4>") as io.Reader | null)
		let __goscriptTuple2: any = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(p, "*main.pt", /* @__PURE__ */ $.pointerType("main.pt")), $.interfaceValue(q, "*main.pt", /* @__PURE__ */ $.pointerType("main.pt")))
		x = __goscriptTuple2[0]
		err = __goscriptTuple2[1]
		fmt.Println($.basicInterfaceValue(x, "int"), (err as any), $.structInterfaceValue((p.value).clone(), "main.pt", "main.pt"), $.structInterfaceValue((q.value).clone(), "main.pt", "main.pt"))
		r = (mk!("5x") as io.Reader | null)
		fmt.Println(...(await (async () => { const __goscriptTupleArg6 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))); return [$.basicInterfaceValue(__goscriptTupleArg6[0], "int"), (__goscriptTupleArg6[1] as any)] as [any, any] })()))
		fmt.Println(...(await (async () => { const __goscriptTupleArg7 = await fmt.Fscan($.pointerValueOrNil(r)!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))); return [$.basicInterfaceValue(__goscriptTupleArg7[0], "int"), (__goscriptTupleArg7[1] as any)] as [any, any] })()))
		let __goscriptTuple3: any = await io.ReadAll($.pointerValueOrNil(r)!)
		rest = __goscriptTuple3[0]
		fmt.Printf("%q\n", $.interfaceValue(rest, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	}
	let a = $.varRef(0)
	fmt.Println(...(() => { const __goscriptTupleArg8 = (fmt.Fscan($.pointerValueOrNil($.interfaceValue<io.Reader | null>(new errR(), "*main.errR", /* @__PURE__ */ $.pointerType("main.errR")))!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as [number, $.GoError]); return [$.basicInterfaceValue(__goscriptTupleArg8[0], "int"), (__goscriptTupleArg8[1] as any)] as [any, any] })())
	fmt.Println(...(await (async () => { const __goscriptTupleArg9 = await fmt.Fscan($.pointerValueOrNil($.interfaceValue<io.Reader | null>(bufio.NewReader($.interfaceValue<io.Reader | null>(new errR(), "*main.errR", /* @__PURE__ */ $.pointerType("main.errR"))), "*bufio.Reader", /* @__PURE__ */ $.pointerType("bufio.Reader")))!, $.interfaceValue(a, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))); return [$.basicInterfaceValue(__goscriptTupleArg9[0], "int"), (__goscriptTupleArg9[1] as any)] as [any, any] })()))
	fmt.Println($.basicInterfaceValue(a.value, "int"))
}

export async function main(): globalThis.Promise<void> {
	await testReaders()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
