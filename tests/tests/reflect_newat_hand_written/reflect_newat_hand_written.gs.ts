// Generated file based on reflect_newat_hand_written.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class Mu {
	public declare a: number

	public declare mu: sync.Mutex

	public declare n: number

	public declare v: $.Slice<number>

	public declare t: time.Time

	public declare b: bytes.Buffer

	public declare _in: {"x": number, "y": number}

	public declare p: Mu | $.VarRef<Mu> | null

	constructor(__goscriptValue?: boolean, a$?: number, mu$?: sync.Mutex, n$?: number, v$?: $.Slice<number>, t$?: time.Time, b$?: bytes.Buffer, _in$?: {"x": number, "y": number}, p$?: Mu | $.VarRef<Mu> | null) {
		this.a = a$ ?? 0
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.n = n$ ?? 0
		this.v = v$ ?? (null! as $.Slice<number>)
		this.t = t$ ?? $.markAsStructValue(new time.Time())
		this.b = b$ ?? $.markAsStructValue(new bytes.Buffer())
		this._in = _in$ ?? $.anonymousStructValue({"x": 0, "y": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("x", /* @__PURE__ */ $.basicType("int16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("int16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" })] })
		this.p = p$ ?? (null! as Mu | $.VarRef<Mu> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mu {
		return new Mu(true, this.a, $.markAsStructValue($.cloneStructValue(this.mu)), this.n, this.v, $.markAsStructValue($.cloneStructValue(this.t)), $.markAsStructValue($.cloneStructValue(this.b)), $.markAsStructValue($.cloneStructValue(this._in)), this.p)
	}

	public __goscriptAssign(source: Mu): this {
		this.a = source.a
		$.assignStruct(this.mu, source.mu)
		this.n = source.n
		this.v = source.v
		$.assignStruct(this.t, source.t)
		$.assignStruct(this.b, source.b)
		$.assignStruct(this._in, source._in)
		this.p = source.p
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Mu",
		() => new Mu(),
		[],
		Mu,
		() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("mu", __goscriptStatic0(), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [8, 4] }), /* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int32"), [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [3], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("t", __goscriptStatic1(), [4], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [24, 8] }), /* @__PURE__ */ $.structField("b", __goscriptStatic2(), [5], 64, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [40, 8] }), /* @__PURE__ */ $.structField("in", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("x", /* @__PURE__ */ $.basicType("int16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("int16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" })] }, [6], 104, false, { key: "_in", pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.pointerType("main.Mu"), [7], 112, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" })]
	)
}

export class Mb {
	public declare b: number

	public declare mu: sync.Mutex

	public declare c: number

	public declare t: time.Time

	public declare ms: sync.Mutex[]

	public declare bf: bytes.Buffer

	constructor(__goscriptValue?: boolean, b$?: number, mu$?: sync.Mutex, c$?: number, t$?: time.Time, ms$?: sync.Mutex[], bf$?: bytes.Buffer) {
		this.b = b$ ?? 0
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.c = c$ ?? 0
		this.t = t$ ?? $.markAsStructValue(new time.Time())
		this.ms = ms$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.markAsStructValue(new sync.Mutex())), /* @__PURE__ */ $.arrayType("sync.Mutex", 2))
		this.bf = bf$ ?? $.markAsStructValue(new bytes.Buffer())
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mb {
		return new Mb(true, this.b, $.markAsStructValue($.cloneStructValue(this.mu)), this.c, $.markAsStructValue($.cloneStructValue(this.t)), $.cloneArrayValue(this.ms, __goscriptStatic3()), $.markAsStructValue($.cloneStructValue(this.bf)))
	}

	public __goscriptAssign(source: Mb): this {
		this.b = source.b
		$.assignStruct(this.mu, source.mu)
		this.c = source.c
		$.assignStruct(this.t, source.t)
		this.ms = $.assignFieldValue(this.ms, source.ms, __goscriptStatic3())
		$.assignStruct(this.bf, source.bf)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Mb",
		() => new Mb(),
		[],
		Mb,
		() => [/* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("mu", __goscriptStatic0(), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [8, 4] }), /* @__PURE__ */ $.structField("c", /* @__PURE__ */ $.basicType("uint8"), [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("t", __goscriptStatic1(), [3], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [24, 8] }), /* @__PURE__ */ $.structField("ms", /* @__PURE__ */ $.arrayType("sync.Mutex", 2), [4], 40, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [8, 4] }), /* @__PURE__ */ $.structField("bf", __goscriptStatic2(), [5], 56, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [40, 8] })]
	)
}

export class First {
	public declare mu: sync.Mutex

	public declare n: number

	constructor(__goscriptValue?: boolean, mu$?: sync.Mutex, n$?: number) {
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): First {
		return new First(true, $.markAsStructValue($.cloneStructValue(this.mu)), this.n)
	}

	public __goscriptAssign(source: First): this {
		$.assignStruct(this.mu, source.mu)
		this.n = source.n
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.First",
		() => new First(),
		[],
		First,
		() => [/* @__PURE__ */ $.structField("mu", __goscriptStatic0(), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written", goSize: [8, 4] }), /* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int32"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" })]
	)
}

export function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let e = $.recover()
				if (e != null) {
					fmt.Println(name, "panic:", e)
				}
			}
		})() })
		fmt.Println(name, (f!() as any))
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export function at(p: any): number {
	return $.unsafeAddress(p)
}

export async function main(): globalThis.Promise<void> {
	let x = new Mu(false, 1, undefined, 5, new Uint8Array([97, 98]))
	let x$: Mu = x == null ? $.pointerTarget<Mu>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<Mu>(x);
	;(x$ as Mu)._in.y = 9
	let v = reflect.ValueOf($.interfaceValue(x, "*main.Mu", /* @__PURE__ */ $.pointerType("main.Mu")))
	let off = $.functionValue((n: string): number => {
		let [f, ] = ($.pointerValue<Exclude<reflect.Type, null>>(v.Elem().Type()).FieldByName(n) as [reflect.StructField, boolean])
		return f.Offset
	}, __goscriptStatic4())
	_try("newat off", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic5()))!, $.unsafePointerAt($.wideUintAdd(v.Pointer(), off("n")))).Elem().Int(), "int64")
	}, __goscriptStatic6()))
	_try("newat add", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic5()))!, unsafe.Add!(v.UnsafePointer(), off("n"))).Elem().Int(), "int64")
	}, __goscriptStatic6()))
	_try("newat slice", $.functionValue((): any => {
		return $.bytesToString(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic7()))!, $.unsafePointerAt($.wideUintAdd(v.Pointer(), off("v")))).Elem().Bytes())
	}, __goscriptStatic6()))
	_try("add", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>(unsafe.Add!((x as any), 12, __goscriptStatic8()), "int32").value, "int32")
	}, __goscriptStatic6()))
	_try("arith", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((x as any), __goscriptStatic8()), 12) as any), "int32").value, "int32")
	}, __goscriptStatic6()))
	_try("unsafeaddr diff", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(v.Elem().Field(2).UnsafeAddr(), v.Pointer()), "uintptr")
	}, __goscriptStatic6()))
	_try("ptr diff", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "n"), __goscriptStatic9())), at($.unsafePointer(x, __goscriptStatic8()))), "uintptr")
	}, __goscriptStatic6()))
	_try("nested", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafeNumericRef<number>($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "_in"), __goscriptStatic10()), "y"), "int16", "int16").value, "int16")
	}, __goscriptStatic6()))
	_try("nested diff", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.fieldRef($.unsafePointer($.fieldPart($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "_in"), __goscriptStatic10()), "y"), __goscriptStatic11())), at($.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "_in"), __goscriptStatic10()))), "uintptr")
	}, __goscriptStatic6()))
	_try("set", $.functionValue((): any => {
		$.unsafeNumericRef<number>($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "n"), "int32", "uint32").value = 6
		return $.basicInterfaceValue((x$ as Mu).n, "int32")
	}, __goscriptStatic6()))
	_try("unsafeaddr set", $.functionValue((): any => {
		let f = v.Elem().Field(6).Field(1)
		reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().SetInt(3n)
		return $.basicInterfaceValue((x$ as Mu)._in.y, "int16")
	}, __goscriptStatic6()))
	_try("time", $.functionValue((): any => {
		let f = v.Elem().Field(4)
		reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().Set(reflect.ValueOf($.structInterfaceValue($.markAsStructValue($.cloneStructValue(time.Unix(5n, 0n))), "time.Time", __goscriptStatic1())))
		return $.basicInterfaceValue($.markAsStructValue($.cloneStructValue((x$ as Mu).t)).Unix(), "int64")
	}, __goscriptStatic6()))
	_try("buf", $.functionValue((): any => {
		let f = v.Elem().Field(5)
		bytes.Buffer.prototype.WriteString.call($.pointerValue<bytes.Buffer>($.mustTypeAssert<bytes.Buffer | $.VarRef<bytes.Buffer> | null>(reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Interface(), /* @__PURE__ */ $.pointerType("bytes.Buffer"))), "hi")
		return (x$ as Mu).b.String()
	}, __goscriptStatic6()))
	_try("self", $.functionValue((): any => {
		let f = v.Elem().Field(7)
		reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().Set(v)
		return ((x$ as Mu).p === x || ($.pointerAliasesMade || ((x$ as Mu).p as any)?.__goElementBacking !== undefined) && $.pointerEqual((x$ as Mu).p, x))
	}, __goscriptStatic6()))
	_try("eq", $.functionValue((): any => {
		return (($.unsafePointerEqual($.unsafePointer(x, __goscriptStatic8()), v.UnsafePointer())) && ($.unsafePointerEqual($.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "a"), __goscriptStatic9()), $.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "a"), __goscriptStatic9())))) && (!$.unsafePointerEqual($.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "n"), __goscriptStatic9()), $.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "a"), __goscriptStatic9())))
	}, __goscriptStatic6()))
	_try("eq typed", $.functionValue((): any => {
		return ($.pointerEqual($.unsafeByteView<Mu | $.VarRef<Mu> | null>((x as any), __goscriptStatic8(), __goscriptStatic8()), x)) && ($.pointerEqual($.unsafeByteView<Mu | $.VarRef<Mu> | null>((v.Pointer() as any), __goscriptStatic8()), x))
	}, __goscriptStatic6()))
	_try("eq first", $.functionValue((): any => {
		return $.unsafePointerEqual($.unsafePointer(x, __goscriptStatic8()), $.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "a"), __goscriptStatic9()))
	}, __goscriptStatic6()))
	await afterByte()
	await first()
}

export async function afterByte(): globalThis.Promise<void> {
	let x = new Mb()
	let x$: Mb = x == null ? $.pointerTarget<Mb>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<Mb>(x)
	let v = reflect.ValueOf($.interfaceValue(x, "*main.Mb", /* @__PURE__ */ $.pointerType("main.Mb"))).Elem()
	let base = reflect.ValueOf($.interfaceValue(x, "*main.Mb", /* @__PURE__ */ $.pointerType("main.Mb"))).Pointer()
	for (let __goscriptRangeCount0 = v.NumField(), i = 0; i < __goscriptRangeCount0; i++) {
		let f = v.Field(i)
		let p = reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr()))
		fmt.Println("after byte", $.basicInterfaceValue(((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(v.Type()).Field(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField).Offset, "uintptr"), $.basicInterfaceValue($.wideUintSub(f.UnsafeAddr(), base), "uintptr"), p.Pointer() == f.UnsafeAddr())
	}
	fmt.Println("direct", $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mb>(x), __goscriptStatic12()), "mu"), __goscriptStatic13())), base), "uintptr"), $.basicInterfaceValue(4, "uintptr"), $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.fieldRef($.unsafePointer($.pointedPart<Mb>(x), __goscriptStatic12()), "t"), __goscriptStatic14())), base), "uintptr"), $.basicInterfaceValue(16, "uintptr"))

	let m = reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic15()))!, $.unsafePointerAt(v.Field(4).Index(1).UnsafeAddr())).Interface()
	await sync.Mutex.prototype.Lock.call($.pointerValue<sync.Mutex>(((m as any)?.__goType === "*sync.Mutex" && (m as any).__goValue === undefined && (m as any).__isTypedNil !== true ? ((m as any) as sync.Mutex | $.VarRef<sync.Mutex> | null) : $.mustTypeAssert<sync.Mutex | $.VarRef<sync.Mutex> | null>(m, /* @__PURE__ */ $.pointerType("sync.Mutex")))))
	fmt.Println("array", $.comparableEqual(m, $.interfaceValue($.indexRef($.fieldPart($.unsafePointer($.pointedPart<Mb>(x), __goscriptStatic12()), "ms"), 1), "*sync.Mutex", __goscriptStatic16())), ((x$ as Mb).ms)[1].TryLock(), ((x$ as Mb).ms)[0].TryLock())

	let t = $.unsafeByteView<time.Time | $.VarRef<time.Time> | null>((v.Field(3).UnsafeAddr() as any), __goscriptStatic14())
	$.assignStruct($.pointerValue<time.Time>(t), time.Unix(7n, 0n))
	fmt.Println("time", $.basicInterfaceValue($.markAsStructValue($.cloneStructValue((x$ as Mb).t)).Unix(), "int64"), $.pointerEqual(t, $.fieldRef($.unsafePointer($.pointedPart<Mb>(x), __goscriptStatic12()), "t")))
	bytes.Buffer.prototype.WriteString.call($.pointerValue<bytes.Buffer>($.unsafeByteView<bytes.Buffer | $.VarRef<bytes.Buffer> | null>((v.Field(5).UnsafeAddr() as any), __goscriptStatic17())), "yo")
	fmt.Println("buffer", (x$ as Mb).bf.String())

	let s = $.makeSlice<Mb>(3, undefined, undefined, () => new Mb(true))
	let w = reflect.ValueOf($.interfaceValue(s, "[]main.Mb", /* @__PURE__ */ $.sliceType("main.Mb")))
	fmt.Println("slice", $.basicInterfaceValue($.wideUintSub(w.Index(1).UnsafeAddr(), w.Pointer()), "uintptr"), $.basicInterfaceValue($.wideUintSub(w.Index(2).Field(3).UnsafeAddr(), w.Pointer()), "uintptr"), $.basicInterfaceValue($.wideUintSub(at($.unsafePointer($.fieldRef($.unsafePointer($.elementPart(s!, 2), __goscriptStatic12()), "t"), __goscriptStatic14())), at($.unsafePointer($.indexRef(s!, 0), __goscriptStatic12()))), "uintptr"))
}

export async function first(): globalThis.Promise<void> {
	let x = new First()
	let x$: First = x == null ? $.pointerTarget<First>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<First>(x)
	let f = reflect.ValueOf($.interfaceValue(x, "*main.First", /* @__PURE__ */ $.pointerType("main.First"))).Elem().Field(0)
	let p = reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Interface()
	await sync.Mutex.prototype.Lock.call($.pointerValue<sync.Mutex>(((p as any)?.__goType === "*sync.Mutex" && (p as any).__goValue === undefined && (p as any).__isTypedNil !== true ? ((p as any) as sync.Mutex | $.VarRef<sync.Mutex> | null) : $.mustTypeAssert<sync.Mutex | $.VarRef<sync.Mutex> | null>(p, /* @__PURE__ */ $.pointerType("sync.Mutex")))))
	fmt.Println("first", $.comparableEqual(p, $.interfaceValue($.fieldRef($.unsafePointer($.pointedPart<First>(x), __goscriptStatic18()), "mu"), "*sync.Mutex", __goscriptStatic16())), (x$ as First).mu.TryLock(), f.UnsafeAddr() == at($.unsafePointer(x, __goscriptStatic18())))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("sync.Mutex", "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("bytes.Buffer", "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType("sync.Mutex", 2))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("uintptr")] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 120, align: 8, kind: "struct", create: () => new Mu(), fields: [{ key: "a", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "n", offset: 12, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "v", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }, { key: "t", offset: 40, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "b", offset: 64, layout: { size: 40, align: 8, kind: "reference", reference: "bytes.Buffer" } }, { key: "_in", offset: 104, layout: { size: 4, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("x", /* @__PURE__ */ $.basicType("int16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("int16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" })] }), fields: [{ key: "x", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "int16" } }, { key: "y", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "int16" } }] } }, { key: "p", offset: 112, layout: { size: 8, align: 8, kind: "reference", reference: "pointer" } }] })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "int32" })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 4, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("x", /* @__PURE__ */ $.basicType("int16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" }), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("int16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_newat_hand_written" })] }), fields: [{ key: "x", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "int16" } }, { key: "y", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "int16" } }] })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "int16" })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 96, align: 8, kind: "struct", create: () => new Mb(), fields: [{ key: "b", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "mu", offset: 4, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "c", offset: 12, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "t", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "ms", offset: 40, layout: { size: 16, align: 4, kind: "array", length: 2, element: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } } }, { key: "bf", offset: 56, layout: { size: 40, align: 8, kind: "reference", reference: "bytes.Buffer" } }] })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ size: 8, align: 4, kind: "reference", reference: "sync.Mutex" })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({ size: 24, align: 8, kind: "reference", reference: "time.Time" })
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: __goscriptStatic0(), zero: () => $.markAsStructValue(new sync.Mutex()) }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("sync.Mutex"), "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({ size: 40, align: 8, kind: "reference", reference: "bytes.Buffer" })
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({ size: 12, align: 4, kind: "struct", create: () => new First(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "n", offset: 8, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }] })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
