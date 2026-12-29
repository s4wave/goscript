// Generated file based on unsafe_array_pointer_orders.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type NS = $.Slice<number>

$.registerNamedType("main.NS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")));

export type NA = number[]

$.registerNamedType("main.NA", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2));

export type PA = $.VarRef<number[]> | null

export class S {
	public declare A: number

	public declare B: number[]

	public declare C: $.Slice<number>

	public declare D: {"X": number, "Y": number}[]

	constructor(__goscriptValue?: boolean, A$?: number, B$?: number[], C$?: $.Slice<number>, D$?: {"X": number, "Y": number}[]) {
		this.A = A$ ?? 0
		this.B = B$ ?? $.arrayValue(new globalThis.Array<number>(6).fill(0))
		this.C = C$ ?? (null! as $.Slice<number>)
		this.D = D$ ?? $.arrayValue(globalThis.Array.from({ length: 3 }, () => $.anonymousStructValue({"X": 0, "Y": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] })), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }, 3))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.A, $.cloneArrayValue(this.B, __goscriptStatic0()), this.C, $.cloneArrayValue(this.D, __goscriptStatic1()))
	}

	public __goscriptAssign(source: S): this {
		this.A = source.A
		this.B = $.assignFieldValue(this.B, source.B, __goscriptStatic0())
		this.C = source.C
		this.D = $.assignFieldValue(this.D, source.D, __goscriptStatic1())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 6), [1], 2, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")), [2], 16, true), /* @__PURE__ */ $.structField("D", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }, 3), [3], 40, true)]
	)
}

export class G {
	public declare H: any

	public declare V: $.Slice<any>

	public declare W: any

	constructor(__goscriptValue?: boolean, H$?: any, V$?: $.Slice<any>, W$?: any) {
		this.H = H$ ?? (null! as any)
		this.V = V$ ?? (null! as $.Slice<any>)
		this.W = W$ ?? $.arrayValue(new globalThis.Array<any>(4).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.H), this.V, $.cloneArrayValue(this.W, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 4))))
	}

	public __goscriptAssign(source: G): this {
		this.H = $.assignFieldValue(this.H, source.H)
		this.V = source.V
		this.W = $.assignFieldValue(this.W, source.W, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 4))
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [/* @__PURE__ */ $.structField("H", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), [1], 0, true), /* @__PURE__ */ $.structField("W", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 4), [2], 0, true)]
	)
}

export function u(p: any): number {
	return $.unsafeAddress(p)
}

export function gen(__typeArgs: $.GenericTypeArgs | undefined, s: any): [$.VarRef<any> | null, any] {
	return [$.sliceToArrayPointer<any>($.goSlice(s, 1, undefined), 2), $.unsafePointer($.indexRef(s!, 1), $.typeStoredLayout(__typeArgs?.["E"]?.type))]
}

export function genA(__typeArgs: $.GenericTypeArgs | undefined, s: any): [any, $.VarRef<any> | null, any] {
	let x = $.cloneArrayValue($.sliceToArray<any>($.goSlice(s, 1, undefined), 2), /* @__PURE__ */ $.arrayType(__typeArgs?.["E"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
	let y = $.sliceToArrayPointer<any>($.goSlice(s, 2, undefined), 1)
	x[0] = $.copyElement($.arrayIndex(s!, 0))
	$.pointerValue<any>(y)[0] = $.copyElement($.arrayIndex(s!, 1))
	return [x, y, $.cloneArrayValue($.sliceToArray<any>(s, 0), /* @__PURE__ */ $.arrayType(__typeArgs?.["E"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 0))]
}

export function genB(__typeArgs: $.GenericTypeArgs | undefined, s: any): [Uint8Array, $.VarRef<Uint8Array> | null] {
	return [$.cloneArrayValue(($.sliceToArray<number>($.goSlice(s, 1, undefined), 2, "byte") as Uint8Array)), ($.sliceToArrayPointer<number>($.goSlice(s, 2, undefined), 1, "byte") as $.VarRef<Uint8Array> | null)]
}

export function genR(__typeArgs: $.GenericTypeArgs | undefined, g: G | $.VarRef<G> | null): number {
	return $.uint($.wideUintSub(reflect.ValueOf($.genericInterfaceValue($.sliceToArrayPointer<any>(($.goSlice(($.fieldPart($.unsafePointer($.pointedPart<G>(g), $.typeStoredLayout($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_array_pointer_orders.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("H", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [1], 0, true), /* @__PURE__ */ $.structField("W", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 4), [2], 0, true)]))))), "W") as any[]), 1, undefined) as $.Slice<any>), 2), "*[2]T", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))).Pointer(), reflect.ValueOf($.genericInterfaceValue(g, "*main.G", /* @__PURE__ */ $.pointerType($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("H", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("V", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [1], 0, true), /* @__PURE__ */ $.structField("W", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 4), [2], 0, true)])))).Pointer()), 64)
}

export async function main(): globalThis.Promise<void> {
	let p = $.functionValue((a: $.Slice<any>) => {
		fmt.Println(...(a ?? []))
	}, __goscriptStatic2())
	{
		let s: $.VarRef<S> = $.varRef(new S(true))
		let e = u($.unsafePointer($.indexRef($.fieldPart(s.value, "B"), 3), __goscriptStatic3()))
		let a = $.sliceToArrayPointer<number>($.goSlice($.fieldPart(s.value, "B"), 2, undefined), 2)
		let w = u($.unsafePointer($.fieldRef(s.value, "B"), __goscriptStatic4()))
		p($.arrayToSlice<any>([$.basicInterfaceValue($.wideUintSub(e, w), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer(a, __goscriptStatic5())), w), "uintptr"), $.basicInterfaceValue($.wideUintSub(w, u((s as any))), "uintptr")]))
	}
	{
		let s: $.VarRef<S> = $.varRef(new S(true))
		let w = u((s as any))
		let a = $.sliceToArrayPointer<number>($.goSlice($.fieldPart(s.value, "B"), 2, 4), 2)
		p($.arrayToSlice<any>([$.basicInterfaceValue($.wideUintSub(u($.unsafePointer(a, __goscriptStatic5())), w), "uintptr"), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef($.pointedPart<number[]>(a), 1), __goscriptStatic3())), w), "uintptr"), $.basicInterfaceValue($.wideUintSub(reflect.ValueOf($.interfaceValue(a, "*[2]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))).Pointer(), w), "uintptr"), $.basicInterfaceValue($.wideUintSub(reflect.ValueOf($.interfaceValue($.goSlice($.pointedPart<number[]>(a), 1, undefined), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))).Pointer(), w), "uintptr")]))
	}
	{
		let s: $.VarRef<S> = $.varRef(new S(true))
		let a = $.sliceToArrayPointer<number>($.goSlice($.fieldPart(s.value, "B"), 2, 4), 2)
		let x = reflect.ValueOf($.interfaceValue(a, "*[2]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))).Pointer()
		p($.arrayToSlice<any>([$.basicInterfaceValue($.wideUintSub(x, reflect.ValueOf($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))).Pointer()), "uintptr"), $.basicInterfaceValue($.wideUintSub(x, u($.unsafePointer($.indexRef($.fieldPart(s.value, "B"), 0), __goscriptStatic3()))), "uintptr")]))
		let n = $.sliceToArrayPointer<number>($.goSlice($.fieldPart(s.value, "B"), 2, 4), 2)
		$.pointerValue<number[]>(n)[1] = 9
		p($.arrayToSlice<any>([$.interfaceValue($.cloneArrayValue(s.value.B), "[6]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 6)), $.interfaceValue($.cloneArrayValue($.pointerValue<number[]>(a)), "[2]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)), $.unsafePointerEqual($.unsafePointer(n, __goscriptStatic5()), $.unsafePointer(a, __goscriptStatic5())), $.pointerEqual(a, $.sliceToArrayPointer<number>($.goSlice($.fieldPart(s.value, "B"), 2, 4), 2))]))
		$.assignFieldValue($.pointerValue<number[]>(a), $.arrayValue([4, 5]), __goscriptStatic6())
		p($.arrayToSlice<any>([$.interfaceValue($.cloneArrayValue(s.value.B), "[6]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 6)), $.basicInterfaceValue($.arrayIndex($.pointerValue<number[]>(n), 0), "uint16"), $.basicInterfaceValue($.sliceLen($.goSlice($.pointedPart<number[]>(a), undefined, undefined)), "int"), $.basicInterfaceValue($.cap($.goSlice($.pointedPart<number[]>(a), undefined, 1)), "int")]))
	}
	{
		let s: $.VarRef<S> = $.varRef(new S(true))
		let a = $.sliceToArrayPointer<{"X": number, "Y": number}>($.goSlice($.fieldPart(s.value, "D"), 1, undefined), 2)
		let y = u($.unsafePointer($.fieldRef($.unsafePointer($.elementPart($.pointedPart<{"X": number, "Y": number}[]>(a), 1), __goscriptStatic7()), "Y"), __goscriptStatic8()))
		$.arrayIndex($.pointerValue<{"X": number, "Y": number}[]>(a), 1).Y = 7
		p($.arrayToSlice<any>([$.basicInterfaceValue($.wideUintSub(y, u((s as any))), "uintptr"), $.basicInterfaceValue($.wideUintSub(y, u($.unsafePointer(a, __goscriptStatic9()))), "uintptr"), $.interfaceValue($.cloneArrayValue(s.value.D, __goscriptStatic1()), "[3]struct{X int32; Y int32}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }, 3)), $.basicInterfaceValue($.unsafePointerRef<number>(unsafe.Add!((s as any), $.uint($.wideUintSub(y, u((s as any))), 64)), "int32").value, "int32")]))
		p($.arrayToSlice<any>([reflect.ValueOf($.interfaceValue(a, "*[2]struct{X int32; Y int32}", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }, 2)))).Elem().Index(1).Field(1).UnsafeAddr() == y, $.basicInterfaceValue($.wideUintSub(reflect.ValueOf($.interfaceValue($.goSlice($.fieldPart(s.value, "D"), 1, undefined), "[]struct{X int32; Y int32}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }))).Pointer(), reflect.ValueOf($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))).Pointer()), "uintptr")]))
	}
	{
		let s = (($.typedSliceOf(Uint16Array, [1, 2, 3, 4]) as $.Slice<number>) as NS)
		let __goscriptTuple0: any = gen(__goscriptStatic10(), (s as NS))
		let a: $.VarRef<number[]> | null = (__goscriptTuple0[0] as $.VarRef<number[]> | null)
		let q: any = __goscriptTuple0[1]
		p($.arrayToSlice<any>([$.unsafePointerEqual($.unsafePointer(a, __goscriptStatic5()), q), $.basicInterfaceValue($.wideUintSub(u(q), u($.unsafePointer(unsafe.SliceData!(s), __goscriptStatic3()))), "uintptr"), $.interfaceValue($.cloneArrayValue($.pointerValue<number[]>(a)), "[2]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2))]))
		let __goscriptTuple1: any = gen(__goscriptStatic11(), $.arrayToSlice<string>(["a", "b", "c"]))
		let b: $.VarRef<string[]> | null = (__goscriptTuple1[0] as $.VarRef<string[]> | null)
		let q2: any = __goscriptTuple1[1]
		p($.arrayToSlice<any>([$.unsafePointerEqual($.unsafePointer(b, __goscriptStatic12()), q2), $.interfaceValue($.cloneArrayValue($.pointerValue<string[]>(b)), "[2]string", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)), reflect.ValueOf($.interfaceValue(b, "*[2]string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)))).Pointer() == u(q2)]))
		p($.arrayToSlice<any>([$.basicInterfaceValue(genR(__goscriptStatic13(), new G(false, 0, undefined, $.arrayValue(new globalThis.Array<number>(4).fill(0)))), "uintptr"), $.basicInterfaceValue(genR(__goscriptStatic14(), new G(false, "", undefined, $.arrayValue(new globalThis.Array<string>(4).fill("")))), "uintptr"), $.basicInterfaceValue(genR(__goscriptStatic15(), new G(false, $.anonymousStructValue({"A": 0n}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] }), undefined, $.arrayValue(globalThis.Array.from({ length: 4 }, () => $.anonymousStructValue({"A": 0n}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] })), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] }, 4)))), "uintptr"), $.basicInterfaceValue(genR(__goscriptStatic16(), new G(false, null! as $.VarRef<number> | null, undefined, $.arrayValue(new globalThis.Array<$.VarRef<number> | null>(4).fill(null)))), "uintptr")]))
	}
	{
		let s = (($.typedSliceOf(Uint16Array, [1, 2, 3, 4]) as $.Slice<number>) as NS)
		let __goscriptTuple2: any = genA(__goscriptStatic10(), (s as NS))
		let a: number[] = (__goscriptTuple2[0] as number[])
		let b: $.VarRef<number[]> | null = (__goscriptTuple2[1] as $.VarRef<number[]> | null)
		let c: number[] = (__goscriptTuple2[2] as number[])
		p($.arrayToSlice<any>([$.interfaceValue(a, "[2]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)), $.interfaceValue($.cloneArrayValue($.pointerValue<number[]>(b)), "[1]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 1)), $.interfaceValue(c, "[0]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 0)), $.interfaceValue(s, "main.NS", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"), "main.NS")), $.unsafePointerEqual($.unsafePointer(b, __goscriptStatic17()), $.unsafePointer($.indexRef(s!, 2), __goscriptStatic3()))]))
		let s2 = new Uint8Array([1, 2, 3, 4]) as $.Slice<number>
		let __goscriptTuple3: any = genA(__goscriptStatic18(), s2)
		let a2: Uint8Array = (__goscriptTuple3[0] as Uint8Array)
		let b2: $.VarRef<Uint8Array> | null = (__goscriptTuple3[1] as $.VarRef<Uint8Array> | null)
		let c2: Uint8Array = (__goscriptTuple3[2] as Uint8Array)
		p($.arrayToSlice<any>([$.interfaceValue($.cloneArrayValue(a2), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), $.interfaceValue($.cloneArrayValue($.pointerValue<Uint8Array>(b2)), "[1]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 1)), $.interfaceValue(c2, "[0]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 0)), $.interfaceValue(s2, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.unsafePointerEqual($.unsafePointer(b2, __goscriptStatic19()), $.unsafePointer($.indexRef(s2!, 2), __goscriptStatic20()))]))
		fmt.Printf("%T %T %x\n", $.interfaceValue($.cloneArrayValue(a2), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), $.interfaceValue(b2, "*[1]byte", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 1))), $.interfaceValue($.cloneArrayValue(a2), "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)))
		let __goscriptTuple4: any = genB(__goscriptStatic21(), s2)
		let a3: Uint8Array = __goscriptTuple4[0]
		let b3: $.VarRef<Uint8Array> | null = __goscriptTuple4[1]
		$.pointerValue<Uint8Array>(b3)[0] = 9
		p($.arrayToSlice<any>([$.interfaceValue(a3, "[2]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), $.interfaceValue($.cloneArrayValue($.pointerValue<Uint8Array>(b3)), "[1]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 1)), $.interfaceValue(s2, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))]))
		let s4 = $.arrayToSlice<{"A": number}>([$.anonymousStructValue({A: 1}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), $.anonymousStructValue({A: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), $.anonymousStructValue({A: 3}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] })])
		let __goscriptTuple5: any = genA(__goscriptStatic22(), s4)
		let a4: {"A": number}[] = (__goscriptTuple5[0] as {"A": number}[])
		let b4: $.VarRef<{"A": number}[]> | null = (__goscriptTuple5[1] as $.VarRef<{"A": number}[]> | null)
		a4[1].A = 50
		p($.arrayToSlice<any>([$.interfaceValue(a4, "[2]struct{A int}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, 2)), $.interfaceValue($.cloneArrayValue($.pointerValue<{"A": number}[]>(b4), __goscriptStatic23()), "[1]struct{A int}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, 1)), $.interfaceValue(s4, "[]struct{A int}", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }))]))
	}
	{
		let x = $.varRef($.arrayValue([0x04030201, 0x08070605, 0x0c0b0a09]))
		let bs = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(x.value, 0) as any), __goscriptStatic20(), __goscriptStatic24()), 12, "byte") as $.Slice<number>)
		let a = ($.sliceToArrayPointer<number>($.goSlice(bs, 6, undefined), 4, "byte") as $.VarRef<Uint8Array> | null)
		p($.arrayToSlice<any>([$.interfaceValue($.cloneArrayValue($.pointerValue<Uint8Array>(a)), "[4]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4)), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer(a, __goscriptStatic25())), u($.unsafePointer(x, __goscriptStatic26()))), "uintptr"), $.basicInterfaceValue($.wideUintSub(reflect.ValueOf($.interfaceValue(a, "*[4]byte", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4)))).Pointer(), u($.unsafePointer($.indexRef(x.value, 1), __goscriptStatic24()))), "uintptr")]))
		$.pointerValue<Uint8Array>(a)[0] = 0xff
		p($.arrayToSlice<any>([$.basicInterfaceValue(x.value[1], "uint32"), reflect.ValueOf($.interfaceValue($.goSlice(bs, 6, undefined), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))).Pointer() == reflect.ValueOf($.interfaceValue(a, "*[4]byte", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4)))).Pointer()]))
		let h = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(bs!, 2) as any), __goscriptStatic3(), __goscriptStatic20()), 3, "uint16") as $.Slice<number>)
		p($.arrayToSlice<any>([$.interfaceValue(h, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.sliceToArrayPointer<number>($.goSlice(h, 1, undefined), 2), __goscriptStatic5())), u($.unsafePointer(x, __goscriptStatic26()))), "uintptr")]))
	}
	{
		let s = $.arrayToSlice<bigint>([1n, 2n, 3n, 4n])
		let i: any = $.interfaceValue($.sliceToArrayPointer<bigint>($.goSlice(s, 2, undefined), 2), "*[2]int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 2)))
		let m = $.makeMap<string, any>([["k", i]])
		p($.arrayToSlice<any>([$.basicInterfaceValue($.wideUintSub(reflect.ValueOf($.mapGet<string, any, any>(m, "k", null)[0]).Pointer(), reflect.ValueOf($.interfaceValue(s, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64")))).Pointer()), "uintptr"), $.basicInterfaceValue($.wideUintSub(reflect.ValueOf($.interfaceValue(m, "map[string]interface{}", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), { kind: $.TypeKind.Interface, methods: [] }))).MapIndex(reflect.ValueOf("k")).Elem().Pointer(), reflect.ValueOf($.interfaceValue($.indexRef(s!, 0), "*int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64")))).Pointer()), "uintptr")]))
		let v = reflect.ValueOf($.interfaceValue(s, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64")))).Slice(1, 3)
		let c = v.Convert($.pointerValueOrNil(reflect.TypeOf($.interfaceValue(null, "*[2]int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 2)))))!)
		p($.arrayToSlice<any>([$.basicInterfaceValue($.wideUintSub(c.Pointer(), reflect.ValueOf($.interfaceValue(s, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64")))).Pointer()), "uintptr"), $.comparableEqual(c.Interface(), $.interfaceValue($.sliceToArrayPointer<bigint>($.goSlice(s, 1, undefined), 2), "*[2]int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 2))))]))
		c.Elem().Index(0).SetInt(77n)
		p($.arrayToSlice<any>([$.interfaceValue(s, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64")))]))
		let q = reflect.NewAt($.pointerValueOrNil(reflect.TypeOf($.interfaceValue($.arrayValue(new globalThis.Array<bigint>(2).fill(0n)), "[2]int64", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 2))))!, $.unsafePointer($.indexRef(s!, 1), __goscriptStatic27()))
		p($.arrayToSlice<any>([q.Elem().Interface(), q.Pointer() == c.Pointer()]))
		q.Elem().Index(1).SetInt(5n)
		p($.arrayToSlice<any>([$.interfaceValue(s, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64")))]))
		let nn: $.Slice<bigint> = null! as $.Slice<bigint>
		p($.arrayToSlice<any>([$.sliceToArrayPointer<bigint>(nn, 0) == null, $.basicInterfaceValue(reflect.ValueOf($.interfaceValue($.sliceToArrayPointer<bigint>(nn, 0), "*[0]int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 0)))).Pointer(), "uintptr"), $.sliceToArrayPointer<bigint>($.goSlice(s, 4, undefined), 0) != null]))
	}
	{
		let s: $.Slice<number> = $.makeSlice<number>(2, 8, "uint16")
		let a = $.sliceToArrayPointer<number>(s, 2)
		let b = u($.unsafePointer($.indexRef(s!, 0), __goscriptStatic3()))
		s = $.appendValues(s, $.typedSliceHints.uint16, 3, 4)
		p($.arrayToSlice<any>([u($.unsafePointer(a, __goscriptStatic5())) == b, $.unsafePointerEqual($.unsafePointer($.sliceToArrayPointer<number>(s, 4), __goscriptStatic28()), $.unsafePointer(a, __goscriptStatic5())), $.basicInterfaceValue($.wideUintSub(u($.unsafePointer($.indexRef(s!, 3), __goscriptStatic3())), b), "uintptr")]))
		s = $.appendSlice(s, $.makeSlice<number>(9, undefined, "uint16"), $.typedSliceHints.uint16)
		p($.arrayToSlice<any>([$.unsafePointerEqual($.unsafePointer($.sliceToArrayPointer<number>(s, 4), __goscriptStatic28()), $.unsafePointer(a, __goscriptStatic5()))]))
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 6))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }, 3))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] })], results: [], isVariadic: true } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 12, align: 2, kind: "array", length: 6, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 8, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }), fields: [{ key: "X", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "Y", offset: 4, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }] })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "int32" })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 16, align: 4, kind: "array", length: 2, element: { size: 8, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)] }), fields: [{ key: "X", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "Y", offset: 4, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }] } })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"), "main.NS"), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 32, align: 8, kind: "array", length: 2, element: { size: 16, align: 8, kind: "reference", reference: "string" } })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] }, zero: () => $.anonymousStructValue({"A": 0n}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] }) }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({ size: 2, align: 2, kind: "array", length: 1, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }, E: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({ size: 1, align: 1, kind: "array", length: 1, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, S: { type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }), zero: () => null }, E: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, zero: () => $.anonymousStructValue({"A": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }) }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= (/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true)] }, 1))
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({ size: 4, align: 1, kind: "array", length: 4, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({ size: 12, align: 4, kind: "array", length: 3, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int64" })
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({ size: 8, align: 2, kind: "array", length: 4, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
