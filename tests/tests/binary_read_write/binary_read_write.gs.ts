// Generated file based on binary_read_write.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as binary from "@goscript/encoding/binary/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import type * as io from "@goscript/io/index.js"
import "@goscript/runtime/index.js"

export type MyI = bigint

export type MyB = $.Slice<number>

$.registerNamedType("main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")));

export class In {
	public declare A: number

	public declare B: number

	constructor(__goscriptValue?: boolean, A$?: number, B$?: number) {
		this.A = A$ ?? 0
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): In {
		return new In(true, this.A, this.B)
	}

	public __goscriptAssign(source: In): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.In",
		() => new In(),
		[],
		In,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("int16") }]
	)
}

export class S {
	public declare A: number

	public declare B: number

	public declare C: number

	public declare D: bigint

	public declare E: number

	public declare F: number

	public declare G: Uint8Array

	public declare H: In[]

	public declare I: boolean

	public declare J: $.Complex

	public declare K: $.Complex

	public declare _blank11: Uint8Array

	public declare L: In

	public declare M: MyI

	constructor(__goscriptValue?: boolean, A$?: number, B$?: number, C$?: number, D$?: bigint, E$?: number, F$?: number, G$?: Uint8Array, H$?: In[], I$?: boolean, J$?: $.Complex, K$?: $.Complex, _blank11$?: Uint8Array, L$?: In, M$?: MyI) {
		this.A = A$ ?? 0
		this.B = B$ ?? 0
		this.C = C$ ?? 0
		this.D = D$ ?? 0n
		this.E = E$ ?? 0
		this.F = F$ ?? 0
		this.G = G$ ?? $.arrayValue(new Uint8Array(3))
		this.H = H$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new In(true)), /* @__PURE__ */ $.arrayType("main.In", 2))
		this.I = I$ ?? false
		this.J = J$ ?? $.complex(0, 0)
		this.K = K$ ?? $.complex(0, 0)
		this._blank11 = _blank11$ ?? $.arrayValue(new Uint8Array(2))
		this.L = L$ ?? new In(true)
		this.M = M$ ?? 0n
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.A, this.B, this.C, this.D, this.E, this.F, $.cloneArrayValue(this.G, __goscriptStatic0()), $.cloneArrayValue(this.H, __goscriptStatic1()), this.I, this.J, this.K, $.cloneArrayValue(this._blank11, __goscriptStatic2()), this.L.clone(), this.M)
	}

	public __goscriptAssign(source: S): this {
		this.A = source.A
		this.B = source.B
		this.C = source.C
		this.D = source.D
		this.E = source.E
		this.F = source.F
		this.G = $.assignFieldValue(this.G, source.G, __goscriptStatic0())
		this.H = $.assignFieldValue(this.H, source.H, __goscriptStatic1())
		this.I = source.I
		this.J = source.J
		this.K = source.K
		this._blank11 = $.assignFieldValue(this._blank11, source._blank11, __goscriptStatic2())
		this.L.__goscriptAssign(source.L)
		this.M = source.M
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int8") }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "C", key: "C", type: /* @__PURE__ */ $.basicType("int32") }, { name: "D", key: "D", type: /* @__PURE__ */ $.basicType("uint64") }, { name: "E", key: "E", type: /* @__PURE__ */ $.basicType("float32") }, { name: "F", key: "F", type: /* @__PURE__ */ $.basicType("float64") }, { name: "G", key: "G", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3) }, { name: "H", key: "H", type: /* @__PURE__ */ $.arrayType("main.In", 2) }, { name: "I", key: "I", type: /* @__PURE__ */ $.basicType("bool") }, { name: "J", key: "J", type: /* @__PURE__ */ $.basicType("complex64") }, { name: "K", key: "K", type: /* @__PURE__ */ $.basicType("complex128") }, { name: "_", key: "_blank11", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2) }, { name: "L", key: "L", type: "main.In" }, { name: "M", key: "M", type: /* @__PURE__ */ $.basicType("int64", "main.MyI") }]
	)
}

export class Bad {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Bad {
		return new Bad(true, this.X)
	}

	public __goscriptAssign(source: Bad): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Bad",
		() => new Bad(),
		[],
		Bad,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class Bad2 {
	public declare X: string

	constructor(__goscriptValue?: boolean, X$?: string) {
		this.X = X$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Bad2 {
		return new Bad2(true, this.X)
	}

	public __goscriptAssign(source: Bad2): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Bad2",
		() => new Bad2(),
		[],
		Bad2,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class Bad3 {
	public declare X: $.Slice<number>

	constructor(__goscriptValue?: boolean, X$?: $.Slice<number>) {
		this.X = X$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Bad3 {
		return new Bad3(true, this.X)
	}

	public __goscriptAssign(source: Bad3): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Bad3",
		() => new Bad3(),
		[],
		Bad3,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")) }]
	)
}

export class errR {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): errR {
		return new errR(true)
	}

	public __goscriptAssign(source: errR): this {
		return this
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		return [0, errors.New("rerr")]
	}

	static __typeInfo = $.registerStructType(
		"main.errR",
		() => new errR(),
		() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		errR
	)
}

export class Un {
	public declare a: number

	public declare B: number

	constructor(__goscriptValue?: boolean, a$?: number, B$?: number) {
		this.a = a$ ?? 0
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Un {
		return new Un(true, this.a, this.B)
	}

	public __goscriptAssign(source: Un): this {
		this.a = source.a
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Un",
		() => new Un(),
		[],
		Un,
		() => [{ name: "a", key: "a", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("uint8") }]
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

export async function testRW(): globalThis.Promise<void> {
	let s = $.varRef((() => { const __goscriptLiteralField0 = math.Inf(-1); return new S(true, -1, 0xfffe, -3, 9223372036854775808n, 1.5, __goscriptLiteralField0, $.arrayValue(new Uint8Array([1, 2, 3])), $.arrayValue([new In(true, 1, -2), new In(true, 3, 4)], __goscriptStatic1()), true, $.complex64($.complex(1, 2)), $.complex(3, -4), $.arrayValue(new Uint8Array([9, 9])), new In(true, 5, 6), -7n) })())
	for (let __goscriptRangeTarget2 = $.arrayToSlice<binary.ByteOrder | null>([$.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.LittleEndian))), "binary.littleEndian", __goscriptStatic3()), $.structInterfaceValue<binary.ByteOrder | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(binary.BigEndian))), "binary.bigEndian", __goscriptStatic4())]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let o = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as binary.ByteOrder | null)
		let w = $.varRef($.markAsStructValue(new bytes.Buffer()))
		fmt.Println((await binary.Write($.pointerValueOrNil($.interfaceValue<io.Writer | null>(w, "*bytes.Buffer", __goscriptStatic5()))!, $.pointerValueOrNil(o)!, $.structInterfaceValue((s.value).clone(), "main.S", "main.S")) as any), $.basicInterfaceValue(binary.Size($.structInterfaceValue((s.value).clone(), "main.S", "main.S")), "int"), $.basicInterfaceValue(binary.Size($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))), "int"), $.basicInterfaceValue(w.value.Len(), "int"))
		fmt.Println($.interfaceValue(w.value.Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		let r: $.VarRef<S> = $.varRef(new S(true))
		fmt.Println((await binary.Read($.pointerValueOrNil($.interfaceValue<io.Reader | null>(bytes.NewReader(w.value.Bytes()), "*bytes.Reader", __goscriptStatic6()))!, $.pointerValueOrNil(o)!, $.interfaceValue(r, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as any), $.structInterfaceValue((r.value).clone(), "main.S", "main.S"))
		let [n, err] = binary.Decode(w.value.Bytes(), $.pointerValueOrNil(o)!, $.interfaceValue(r, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
		fmt.Println($.basicInterfaceValue(n, "int"), (err as any))
		let __goscriptTuple0: any = binary.Decode($.goSlice(w.value.Bytes(), undefined, 5), $.pointerValueOrNil(o)!, $.interfaceValue(r, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
		n = __goscriptTuple0[0]
		err = __goscriptTuple0[1]
		fmt.Println($.basicInterfaceValue(n, "int"), (err as any))
		let buf: $.Slice<number> = $.makeSlice<number>(100, undefined, "byte")
		let __goscriptTuple1: any = binary.Encode(buf, $.pointerValueOrNil(o)!, $.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
		n = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		fmt.Println($.basicInterfaceValue(n, "int"), (err as any), $.interfaceValue($.goSlice(buf, undefined, n), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		let __goscriptTuple2: any = binary.Encode($.goSlice(buf, undefined, 3), $.pointerValueOrNil(o)!, $.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
		n = __goscriptTuple2[0]
		err = __goscriptTuple2[1]
		fmt.Println($.basicInterfaceValue(n, "int"), (err as any))
		let __goscriptTuple3: any = binary.Append(new Uint8Array([1]) as $.Slice<number>, $.pointerValueOrNil(o)!, $.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S")))
		buf = __goscriptTuple3[0]
		err = __goscriptTuple3[1]
		fmt.Println($.interfaceValue(buf, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
		for (let __goscriptRangeTarget0 = $.arrayToSlice<any>([$.basicInterfaceValue(-1, "int8"), $.basicInterfaceValue(2, "uint8"), $.basicInterfaceValue(-3, "int16"), $.basicInterfaceValue(4, "uint16"), $.basicInterfaceValue(-5, "int32"), $.basicInterfaceValue(6, "uint32"), $.basicInterfaceValue(-7n, "int64"), $.basicInterfaceValue(8n, "uint64"), $.basicInterfaceValue(1.5, "float32"), $.basicInterfaceValue(2.5, "float64"), true, false, $.basicInterfaceValue($.complex(0, 1), "complex64"), $.basicInterfaceValue($.complex(0, 2), "complex128"), $.interfaceValue(($.typedSliceOf(Int8Array, [-1, 2]) as $.Slice<number>), "[]int8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int8"))), $.interfaceValue(new Uint8Array([1, 2]) as $.Slice<number>, "[]uint8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(($.typedSliceOf(Int16Array, [-1]) as $.Slice<number>), "[]int16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int16"))), $.interfaceValue(($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))), $.interfaceValue(($.typedSliceOf(Int32Array, [-1, 2]) as $.Slice<number>), "[]int32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32"))), $.interfaceValue(($.typedSliceOf(Uint32Array, [2147483648]) as $.Slice<number>), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.interfaceValue($.arrayToSlice<bigint>([-1n]), "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64"))), $.interfaceValue($.arrayToSlice<bigint>([9223372036854775808n]), "[]uint64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint64"))), $.interfaceValue(($.typedSliceOf(Float32Array, [1.5]) as $.Slice<number>), "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))), $.interfaceValue(($.typedSliceOf(Float64Array, [2.5]) as $.Slice<number>), "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue($.arrayToSlice<boolean>([true, false, true]), "[]bool", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("bool"))), $.interfaceValue($.arrayValue([1, 2]), "[2]int16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int16"), 2)), $.interfaceValue($.arrayToSlice<In>([new In(true, 1, 2), new In(true, 3, 4)]), "[]main.In", /* @__PURE__ */ $.sliceType("main.In")), $.namedValueInterfaceValue<any>(5n, "main.MyI", {}, /* @__PURE__ */ $.basicType("int64", "main.MyI")), $.interfaceValue(new Uint8Array([1, 2]) as $.Slice<number>, "main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyB")), $.interfaceValue($.arrayToSlice<$.Complex>([$.complex64($.complex(0, 1))]), "[]complex64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("complex64"))), $.interfaceValue($.arrayToSlice<Uint8Array>([$.arrayValue(new Uint8Array([1, 2])), $.arrayValue(new Uint8Array([3, 4]))]), "[][2]uint8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))), {}, $.interfaceValue($.arrayToSlice<MyI>([1n, -1n]), "[]main.MyI", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64", "main.MyI"))), $.interfaceValue(new Uint8Array([]) as $.Slice<number>, "[]uint8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(null, "[]int32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32"))), $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(6, "uint"), "abc", $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.structInterfaceValue(new Bad(true, 1), "main.Bad", "main.Bad"), $.structInterfaceValue(new Bad2(true, "x"), "main.Bad2", "main.Bad2"), $.structInterfaceValue(new Bad3(true), "main.Bad3", "main.Bad3"), null, $.interfaceValue($.arrayToSlice<string>(["a"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.varRef($.anonymousStructValue({A: 1, B: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [1], 1, true)] })), "*struct{A uint8; B uint8}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint8"), [1], 1, true)] })), $.interfaceValue($.arrayToSlice<any>([$.basicInterfaceValue(1, "uint8")]), "[]interface{}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })), $.basicInterfaceValue(3, "uintptr")]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow1.length; i++) {
			let v = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as any)
			let __goscriptShadow0 = $.varRef($.markAsStructValue(new bytes.Buffer()))
			await _try("write", $.functionValue(async () => {
				fmt.Println($.basicInterfaceValue(i, "int"), (await binary.Write($.pointerValueOrNil($.interfaceValue<io.Writer | null>(__goscriptShadow0, "*bytes.Buffer", __goscriptStatic5()))!, $.pointerValueOrNil(o)!, v) as any), $.interfaceValue(__goscriptShadow0.value.Bytes(), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
			await _try("size", $.functionValue(() => {
				fmt.Println($.basicInterfaceValue(binary.Size(v), "int"))
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
			await _try("append", $.functionValue(() => {
				fmt.Println(...(() => { const __goscriptTupleArg0 = binary.Append(null, $.pointerValueOrNil(o)!, v); return [$.interfaceValue(__goscriptTupleArg0[0], "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptTupleArg0[1] as any)] as [any, any] })())
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		}
		let d = new Uint8Array([255, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]) as $.Slice<number>
		let i8 = $.varRef(0)
		let u8 = $.varRef(0)
		let i16 = $.varRef(0)
		let u16 = $.varRef(0)
		let i32 = $.varRef(0)
		let u32 = $.varRef(0)
		let i64 = $.varRef(0n)
		let u64 = $.varRef(0n)
		let f32 = $.varRef(0)
		let f64 = $.varRef(0)
		let bo = $.varRef(false)
		let c64: $.VarRef<$.Complex> = $.varRef($.complex(0, 0))
		let c128: $.VarRef<$.Complex> = $.varRef($.complex(0, 0))
		let my: $.VarRef<MyI> = $.varRef(0n)
		let ar: $.VarRef<number[]> = $.varRef($.arrayValue(new globalThis.Array<number>(3).fill(0)))
		let sl: $.VarRef<$.Slice<number>> = $.varRef($.makeSlice<number>(3, undefined, "int16"))
		let sb = $.makeSlice<boolean>(3, undefined, "boolean")
		let si = $.makeSlice<In>(2, undefined, undefined, () => new In(true))
		let sf = $.makeSlice<number>(2, undefined, "float32")
		let s64 = $.makeSlice<bigint>(2, undefined, "bigint")
		let mb = ($.makeSlice<number>(2, undefined, "byte") as MyB)
		let un: $.VarRef<Un> = $.varRef(new Un(true))
		let i = $.varRef(0)
		let st = $.varRef("")
		let e: $.VarRef<{}> = $.varRef({})
		for (let __goscriptRangeTarget1 = $.arrayToSlice<any>([$.interfaceValue(i8, "*int8", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int8"))), $.interfaceValue(u8, "*uint8", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(i16, "*int16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int16"))), $.interfaceValue(u16, "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16"))), $.interfaceValue(i32, "*int32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int32"))), $.interfaceValue(u32, "*uint32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32"))), $.interfaceValue(i64, "*int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64"))), $.interfaceValue(u64, "*uint64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint64"))), $.interfaceValue(f32, "*float32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32"))), $.interfaceValue(f64, "*float64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float64"))), $.interfaceValue(bo, "*bool", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("bool"))), $.interfaceValue(c64, "*complex64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("complex64"))), $.interfaceValue(c128, "*complex128", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("complex128"))), $.interfaceValue(my, "*main.MyI", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64", "main.MyI"))), $.interfaceValue(ar, "*[3]int16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int16"), 3))), $.interfaceValue(sl.value, "[]int16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int16"))), $.interfaceValue(sb, "[]bool", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("bool"))), $.interfaceValue(si, "[]main.In", /* @__PURE__ */ $.sliceType("main.In")), $.interfaceValue(sf, "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))), $.interfaceValue(s64, "[]uint64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint64"))), $.interfaceValue(mb, "main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyB")), $.interfaceValue(e, "*struct{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [] })), $.interfaceValue(($.typedSliceOf(Int16Array, []) as $.Slice<number>), "[]int16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int16"))), $.interfaceValue(i, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(st, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))), $.basicInterfaceValue(i.value, "int"), $.basicInterfaceValue(5, "int"), $.basicInterfaceValue(u8.value, "uint8"), null, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.cloneArrayValue(ar.value), "[3]int16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int16"), 3)), $.interfaceValue(sl, "*[]int16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int16")))), $.interfaceValue(un, "*main.Un", /* @__PURE__ */ $.pointerType("main.Un"))]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget1), k = 0; k < __goscriptRangeWindow2.length; k++) {
			let p = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + k] as any)
			await _try("read", $.functionValue(async () => {
				fmt.Println($.basicInterfaceValue(k, "int"), (await binary.Read($.pointerValueOrNil($.interfaceValue<io.Reader | null>(bytes.NewReader(d), "*bytes.Reader", __goscriptStatic6()))!, $.pointerValueOrNil(o)!, p) as any))
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
			await _try("decode", $.functionValue(() => {
				fmt.Println(...(() => { const __goscriptTupleArg1 = binary.Decode($.goSlice(d, undefined, 2), $.pointerValueOrNil(o)!, p); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int"), (__goscriptTupleArg1[1] as any)] as [any, any] })())
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		}
		fmt.Println($.basicInterfaceValue(i8.value, "int8"), $.basicInterfaceValue(u8.value, "uint8"), $.basicInterfaceValue(i16.value, "int16"), $.basicInterfaceValue(u16.value, "uint16"), $.basicInterfaceValue(i32.value, "int32"), $.basicInterfaceValue(u32.value, "uint32"), $.basicInterfaceValue(i64.value, "int64"), $.basicInterfaceValue(u64.value, "uint64"), bo.value, $.namedValueInterfaceValue<any>(my.value, "main.MyI", {}, /* @__PURE__ */ $.basicType("int64", "main.MyI")), $.interfaceValue($.cloneArrayValue(ar.value), "[3]int16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int16"), 3)), $.interfaceValue(sl.value, "[]int16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int16"))), $.interfaceValue(sb, "[]bool", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("bool"))), $.interfaceValue(si, "[]main.In", /* @__PURE__ */ $.sliceType("main.In")), $.interfaceValue(s64, "[]uint64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint64"))), $.interfaceValue(mb, "main.MyB", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "main.MyB")), $.structInterfaceValue((un.value).clone(), "main.Un", "main.Un"))
		fmt.Println($.basicInterfaceValue(f32.value, "float32"), $.basicInterfaceValue(f64.value, "float64"), $.basicInterfaceValue(c64.value, "complex64"), $.basicInterfaceValue(c128.value, "complex128"), $.interfaceValue(sf, "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))))
		fmt.Println((await binary.Read($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(""), "*strings.Reader", __goscriptStatic7()))!, $.pointerValueOrNil(o)!, $.interfaceValue(u16, "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))) as any), (await binary.Read($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("a"), "*strings.Reader", __goscriptStatic7()))!, $.pointerValueOrNil(o)!, $.interfaceValue(u16, "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))) as any), (await binary.Read($.structInterfaceValue<io.Reader | null>(new errR(true), "main.errR", "main.errR")!, $.pointerValueOrNil(o)!, $.interfaceValue(u16, "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))) as any), (await binary.Read($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("abc"), "*strings.Reader", __goscriptStatic7()))!, $.pointerValueOrNil(o)!, $.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as any))
	}
}

export async function main(): globalThis.Promise<void> {
	await testRW()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType("main.In", 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods("binary.littleEndian", "binary.littleEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods("binary.bigEndian", "binary.bigEndian", () => [$.methodSignature("AppendUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PutUint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint16")]]), $.methodSignature("PutUint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint32")]]), $.methodSignature("PutUint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["v", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Uint16", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint16")]), $.methodSignature("Uint32", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint32")]), $.methodSignature("Uint64", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("uint64")])]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Reader"), "bytes.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
