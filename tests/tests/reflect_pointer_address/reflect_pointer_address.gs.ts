// Generated file based on reflect_pointer_address.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import * as sync from "@goscript/sync/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type Row = number[]

$.registerNamedType("main.Row", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3));

export type PS = P | $.VarRef<P> | null

export type Ints = $.Slice<number>

$.registerNamedType("main.Ints", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export type Fn = (() => void) | null

export class P {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.X, this.Y)
	}

	public __goscriptAssign(source: P): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	public M(): void {
		const p: P | $.VarRef<P> | null = this;
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		() => [$.methodSignature("M", [], [], true)],
		P,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int32"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("int32"), [1], 4, true)]
	)
}

export class S {
	public declare A: number

	public declare B: number

	public declare C: number

	public declare E: number[]

	public declare F: P

	public declare N: string

	public declare R: number[][]

	public declare L: $.Slice<number>

	public declare M: globalThis.Map<string, number> | null

	public declare U: any

	public declare W: bigint

	public declare h: number

	public declare p: P | $.VarRef<P> | null

	public declare Z: {"q": number, "r": bigint[]}

	constructor(__goscriptValue?: boolean, A$?: number, B$?: number, C$?: number, E$?: number[], F$?: P, N$?: string, R$?: number[][], L$?: $.Slice<number>, M$?: globalThis.Map<string, number> | null, U$?: any, W$?: bigint, h$?: number, p$?: P | $.VarRef<P> | null, Z$?: {"q": number, "r": bigint[]}) {
		this.A = A$ ?? 0
		this.B = B$ ?? 0
		this.C = C$ ?? 0
		this.E = E$ ?? $.arrayValue(new globalThis.Array<number>(3).fill(0))
		this.F = F$ ?? new P(true)
		this.N = N$ ?? ""
		this.R = R$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
		this.L = L$ ?? (null! as $.Slice<number>)
		this.M = M$ ?? (null! as globalThis.Map<string, number> | null)
		this.U = U$ ?? (null! as any)
		this.W = W$ ?? 0n
		this.h = h$ ?? 0
		this.p = p$ ?? (null! as P | $.VarRef<P> | null)
		this.Z = Z$ ?? $.anonymousStructValue({"q": 0, "r": $.arrayValue(new globalThis.Array<bigint>(2).fill(0n))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("q", /* @__PURE__ */ $.basicType("int8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("r", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 2), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" })] })
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.A, this.B, this.C, $.cloneArrayValue(this.E, __goscriptStatic0()), this.F.clone(), this.N, $.cloneArrayValue(this.R, __goscriptStatic1()), this.L, this.M, this.U, this.W, this.h, this.p, $.markAsStructValue($.cloneStructValue(this.Z)))
	}

	public __goscriptAssign(source: S): this {
		this.A = source.A
		this.B = source.B
		this.C = source.C
		this.E = $.assignFieldValue(this.E, source.E, __goscriptStatic0())
		this.F.__goscriptAssign(source.F)
		this.N = source.N
		this.R = $.assignFieldValue(this.R, source.R, __goscriptStatic1())
		this.L = source.L
		this.M = source.M
		this.U = source.U
		this.W = source.W
		this.h = source.h
		this.p = source.p
		$.assignStruct(this.Z, source.Z)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("uint32"), [1], 4, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("float32"), [2], 8, true), /* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), [3], 12, true), /* @__PURE__ */ $.structField("F", "main.P", [4], 20, true), /* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("string"), [5], 32, true), /* @__PURE__ */ $.structField("R", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2), [6], 48, true), /* @__PURE__ */ $.structField("L", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")), [7], 56, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [8], 80, true), /* @__PURE__ */ $.structField("U", /* @__PURE__ */ $.basicType("unsafe.Pointer"), [9], 88, true), /* @__PURE__ */ $.structField("W", /* @__PURE__ */ $.basicType("int64"), [10], 96, true), /* @__PURE__ */ $.structField("h", /* @__PURE__ */ $.basicType("uint16"), [11], 104, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.pointerType("main.P"), [12], 112, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("Z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("q", /* @__PURE__ */ $.basicType("int8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("r", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 2), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" })] }, [13], 120, true)]
	)
}

export class G {
	public declare A: any

	public declare B: any

	public declare C: $.Slice<any>

	constructor(__goscriptValue?: boolean, A$?: any, B$?: any, C$?: $.Slice<any>) {
		this.A = A$ ?? (null! as any)
		this.B = B$ ?? $.arrayValue(new globalThis.Array<any>(2).fill(null))
		this.C = C$ ?? (null! as $.Slice<any>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.A), $.cloneArrayValue(this.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2)), this.C))
	}

	public __goscriptAssign(source: G): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.B = $.assignFieldValue(this.B, source.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))
		this.C = source.C
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [/* @__PURE__ */ $.structField("A", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2), [1], 0, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), [2], 0, true)]
	)
}

export class Mu {
	public declare mu: sync.Mutex

	public declare n: number

	public declare v: $.Slice<number>

	constructor(__goscriptValue?: boolean, mu$?: sync.Mutex, n$?: number, v$?: $.Slice<number>) {
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.n = n$ ?? 0
		this.v = v$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Mu {
		return new Mu(true, $.markAsStructValue($.cloneStructValue(this.mu)), this.n, this.v)
	}

	public __goscriptAssign(source: Mu): this {
		$.assignStruct(this.mu, source.mu)
		this.n = source.n
		this.v = source.v
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Mu",
		() => new Mu(),
		[],
		Mu,
		() => [/* @__PURE__ */ $.structField("mu", "sync.Mutex", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address", goSize: [8, 4] }), /* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int32"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [2], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" })]
	)
}

export async function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): globalThis.Promise<void> {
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
		fmt.Println(name, (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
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

export function top(): void {
}

export async function testPointer(): globalThis.Promise<void> {
	let i = $.varRef(5)
	let str = $.varRef("abc")
	let s: $.VarRef<S | $.VarRef<S> | null> = $.varRef(new S(false, undefined, undefined, undefined, undefined, undefined, undefined, undefined, ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)))
	let a = $.varRef($.arrayValue([1, 2, 3]))
	let sl = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
	let ss = $.arrayToSlice<string>(["a", "b"])
	let ps = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
	let m: $.VarRef<globalThis.Map<number, number> | null> = $.varRef($.makeMap<number, number>([]))
	let c = $.makeChannel<number>(0, 0, "both")
	let bs = new Uint8Array([104, 101, 108, 108, 111])
	let g = new G(false, 0, $.arrayValue(new globalThis.Array<number>(2).fill(0)), ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>))
	let pp = s
	let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf
	await _try("ptr", $.functionValue((): any => {
		return (V!($.interfaceValue(i, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer() == at($.unsafePointer(i, __goscriptStatic2()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr str", $.functionValue((): any => {
		return (V!($.interfaceValue(str, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Pointer() == at($.unsafePointer(str, __goscriptStatic3()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr struct", $.functionValue((): any => {
		return (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer() == at((s.value as any))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr struct2", $.functionValue((): any => {
		return ((V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer() == (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()) && ((V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer() != (V!($.interfaceValue(new S(), "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr arr", $.functionValue((): any => {
		return ((V!($.interfaceValue(a, "*[3]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3)))) as reflect.Value).Pointer() == at($.unsafePointer(a, __goscriptStatic4()))) && ((V!($.interfaceValue(a, "*[3]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3)))) as reflect.Value).Pointer() == at($.unsafePointer($.indexRef(a.value, 0), __goscriptStatic5())))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr elem", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.indexRef(a.value, 1), "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Pointer(), (V!($.interfaceValue(a, "*[3]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3)))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr field", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.fieldRef($.pointedPart<S>(s.value), "F"), "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Pointer(), (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr field sc", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.fieldRef($.pointedPart<S>(s.value), "W"), "*int64", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64")))) as reflect.Value).Pointer(), (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr field first", $.functionValue((): any => {
		let x = new S()
		let p = (V!($.interfaceValue($.indexRef($.fieldPart($.pointedPart<S>(x), "R"), 1), "*[2]uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))) as reflect.Value).Pointer()
		return $.basicInterfaceValue($.wideUintSub(p, (V!($.interfaceValue(x, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr ptr", $.functionValue((): any => {
		return ((V!($.interfaceValue(pp, "**main.S", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.S")))) as reflect.Value).Pointer() == at($.unsafePointer(pp, __goscriptStatic6()))) && ((V!($.interfaceValue(pp, "**main.S", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.S")))) as reflect.Value).Elem().Pointer() == (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr gen", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.indexRef($.fieldPart($.unsafePointer($.pointedPart<G>(g), __goscriptStatic7()), "B"), 1), "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Pointer(), (V!($.interfaceValue(g, "*main.G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[uint16]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint16"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), [1], 2, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")), [2], 8, true)])))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr mutex", $.functionValue((): any => {
		let x = new Mu()
		return ((V!($.interfaceValue(x, "*main.Mu", /* @__PURE__ */ $.pointerType("main.Mu"))) as reflect.Value).Pointer() == at($.unsafePointer(x, __goscriptStatic8()))) && ((V!($.interfaceValue(x, "*main.Mu", /* @__PURE__ */ $.pointerType("main.Mu"))) as reflect.Value).Pointer() != 0)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice", $.functionValue((): any => {
		return (V!($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer() == at($.unsafePointer($.indexRef(sl!, 0), __goscriptStatic9()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice off", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.goSlice(sl, 1, undefined), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer(), (V!($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice off2", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.indexRef(sl!, 2), "*uint32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer(), (V!($.interfaceValue($.goSlice(sl, 1, undefined), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice str off", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.goSlice(ss, 1, undefined), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Pointer(), (V!($.interfaceValue(ss, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice struct off", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.goSlice(ps, 1, undefined), "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Pointer(), (V!($.interfaceValue(ps, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice struct elem", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.fieldRef($.elementPart(ps!, 1), "Y"), "*int32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int32")))) as reflect.Value).Pointer(), (V!($.interfaceValue(ps, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice bytes", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.goSlice(bs, 2, undefined), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value).Pointer(), at($.unsafePointer($.indexRef(bs!, 0), __goscriptStatic10()))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice field", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.goSlice($.elementPart($.fieldPart($.pointedPart<S>(s.value), "R"), 1), undefined, undefined), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Pointer(), (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice reflect", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Slice(1, 2).Pointer(), (V!($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice empty", $.functionValue((): any => {
		return (V!($.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer() != 0
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice empty str", $.functionValue((): any => {
		return (V!($.interfaceValue($.arrayToSlice<string>([]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Pointer() != 0
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice empty str up", $.functionValue((): any => {
		return (V!($.interfaceValue($.arrayToSlice<string>([]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).UnsafePointer() != null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice empty up", $.functionValue((): any => {
		return true
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice len0", $.functionValue((): any => {
		return (V!($.interfaceValue($.goSlice(sl, undefined, 0), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer() == (V!($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice len0 end", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue($.goSlice(sl, 1, 1), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer(), (V!($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice end cap0", $.functionValue((): any => {
		return (V!($.interfaceValue($.goSlice(sl, 3, undefined), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer() != 0
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice make0", $.functionValue((): any => {
		return (V!($.interfaceValue($.makeSlice<number>(0, 4, "byte"), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value).Pointer() != 0
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice nil", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice nil up", $.functionValue((): any => {
		return (V!($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).UnsafePointer() == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice data", $.functionValue((): any => {
		return $.unsafePointerEqual((V!($.interfaceValue($.goSlice(sl, 1, undefined), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).UnsafePointer(), $.unsafePointer(unsafe.SliceData!($.goSlice(sl, 1, undefined)), __goscriptStatic9()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice named", $.functionValue((): any => {
		return (V!($.interfaceValue($.goSlice($.arrayToSlice<number>([1, 2]), 1, undefined), "main.Ints", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.Ints"))) as reflect.Value).Pointer() != 0
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice made", $.functionValue((): any => {
		let x = reflect.MakeSlice($.pointerValueOrNil(reflect.TypeOf($.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))))!, 2, 2)
		return $.basicInterfaceValue($.wideUintSub(x.Index(1).Addr().Pointer(), x.Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("map", $.functionValue((): any => {
		return (((V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer() != 0) && ((V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer() == (V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer())) && ($.unsafeAddress((V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).UnsafePointer()) == (V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("map ne", $.functionValue((): any => {
		return (V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer() == (V!($.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("map nil", $.functionValue((): any => {
		return (fmt.Sprint($.basicInterfaceValue((V!($.interfaceValue(null, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer(), "uintptr"), (V!($.interfaceValue(null, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).UnsafePointer() == null) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("map word", $.functionValue((): any => {
		return $.unsafePointerEqual($.unsafePointerRef<any>((m as any)).value, (V!($.interfaceValue(m.value, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")))) as reflect.Value).UnsafePointer())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan", $.functionValue((): any => {
		return ((V!($.interfaceValue(c, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value).Pointer() != 0) && ($.unsafeAddress((V!($.interfaceValue(c, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value).UnsafePointer()) == (V!($.interfaceValue(c, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value).Pointer())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan dir", $.functionValue((): any => {
		return (V!($.namedValueInterfaceValue<any>(c, "<-chan int", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"))) as reflect.Value).Pointer() == (V!($.interfaceValue(c, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("chan nil", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.interfaceValue(null, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("func", $.functionValue((): any => {
		return ((V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer() != 0) && ((V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer() == (V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer())
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("func up", $.functionValue((): any => {
		return $.unsafeAddress((V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).UnsafePointer()) == (V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("func name", $.functionValue((): any => {
		return strings.HasSuffix(runtime.Func.prototype.Name.call($.pointerValueOrNil(runtime.FuncForPC((V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer()))), "main.top")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("func ne", $.functionValue((): any => {
		return (V!($.interfaceValue($.goFunc(top, "main.top"), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer() == (V!($.interfaceValue($.goFunc(at, "main.at"), "func(p unsafe.Pointer) uintptr", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("unsafe.Pointer")], results: [/* @__PURE__ */ $.basicType("uintptr")] } as $.FunctionTypeInfo))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("func nil", $.functionValue((): any => {
		return (fmt.Sprint($.basicInterfaceValue((V!($.interfaceValue(null, "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer(), "uintptr"), (V!($.interfaceValue($.namedFunction(null, "main.Fn", ({ kind: $.TypeKind.Function, name: "main.Fn", params: [], results: [] } as $.FunctionTypeInfo)), "main.Fn", ({ kind: $.TypeKind.Function, name: "main.Fn", params: [], results: [] } as $.FunctionTypeInfo))) as reflect.Value).UnsafePointer() == null) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("func method", $.functionValue((): any => {
		return (V!($.interfaceValue($.functionValue((p: P | $.VarRef<P> | null): void => (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as P).M() : P.prototype.M.call(p)), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("main.P")], results: [] } as $.FunctionTypeInfo)), "func(*main.P)", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("main.P")], results: [] } as $.FunctionTypeInfo))) as reflect.Value).Pointer() != 0
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("uptr", $.functionValue((): any => {
		return (V!($.basicInterfaceValue<any>($.unsafePointer(i, __goscriptStatic2()), "unsafe.Pointer")) as reflect.Value).Pointer() == (V!($.interfaceValue(i, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("uptr nil", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.basicInterfaceValue<any>((null as any), "unsafe.Pointer")) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("uptr add", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub((V!($.basicInterfaceValue<any>(unsafe.Add!((s.value as any), 4), "unsafe.Pointer")) as reflect.Value).Pointer(), (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("uptr up", $.functionValue((): any => {
		return $.unsafePointerEqual((V!($.basicInterfaceValue<any>((s.value as any), "unsafe.Pointer")) as reflect.Value).UnsafePointer(), (s.value as any))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("uptr struct field", $.functionValue((): any => {
		$.pointerValue<S>(s.value).U = $.unsafePointer($.fieldRef($.pointedPart<S>(s.value), "B"), __goscriptStatic9())
		return $.basicInterfaceValue($.wideUintSub((V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("U").Pointer(), (V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("string", $.functionValue((): any => {
		return (V!("xyz") as reflect.Value).Pointer() == at($.unsafePointer(unsafe.StringData!("xyz"), __goscriptStatic10()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("string up", $.functionValue((): any => {
		return $.unsafePointerEqual((V!("xyz") as reflect.Value).UnsafePointer(), $.unsafePointer(unsafe.StringData!("xyz"), __goscriptStatic10()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("string read", $.functionValue((): any => {
		return $.interfaceValue($.cloneArrayValue($.unsafeByteView<$.VarRef<Uint8Array> | null>((V!("xyz") as reflect.Value).UnsafePointer(), __goscriptStatic11())!.value), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("nil ptr", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.interfaceValue(null, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("nil named", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.namedValueInterfaceValue<any>(null, "main.PS", {}, /* @__PURE__ */ $.pointerType("main.P", "main.PS"))) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("named ptr", $.functionValue((): any => {
		let p = new P()
		return (V!($.namedValueInterfaceValue<any>(p, "main.PS", {}, /* @__PURE__ */ $.pointerType("main.P", "main.PS"))) as reflect.Value).Pointer() == (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("bad int", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.basicInterfaceValue(3, "int")) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("bad struct", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.structInterfaceValue(new P(true), "main.P", "main.P")) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("bad arr", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.interfaceValue($.cloneArrayValue(a.value), "[3]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3))) as reflect.Value).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("bad iface", $.functionValue((): any => {
		let x: $.VarRef<any> = $.varRef($.basicInterfaceValue(3, "int"))
		return $.basicInterfaceValue((V!($.interfaceValue(x, "*interface{}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }))) as reflect.Value).Elem().Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("bad zero", $.functionValue((): any => {
		return $.basicInterfaceValue($.markAsStructValue(new reflect.Value()).Pointer(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("fmt p", $.functionValue((): any => {
		return (($.stringEqual((fmt.Sprintf("%p", $.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as string), (fmt.Sprintf("%#x", $.basicInterfaceValue((V!($.interfaceValue(s.value, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer(), "uintptr")) as string))) && ($.stringEqual((fmt.Sprintf("%p", $.interfaceValue(sl, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as string), (fmt.Sprintf("%#x", $.basicInterfaceValue(at($.unsafePointer($.indexRef(sl!, 0), __goscriptStatic9())), "uintptr")) as string)))) && ($.stringEqual((fmt.Sprintf("%p", $.interfaceValue($.indexRef(sl!, 1), "*uint32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32")))) as string), (fmt.Sprintf("%#x", $.basicInterfaceValue(at($.unsafePointer($.indexRef(sl!, 1), __goscriptStatic9())), "uintptr")) as string)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("fmt v", $.functionValue((): any => {
		return $.stringEqual((fmt.Sprint($.basicInterfaceValue<any>($.unsafePointer(i, __goscriptStatic2()), "unsafe.Pointer")) as string), (fmt.Sprintf("%#x", $.basicInterfaceValue((V!($.interfaceValue(i, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Pointer(), "uintptr")) as string))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("fmt up", $.functionValue((): any => {
		return $.stringEqual((fmt.Sprintf("%p", $.basicInterfaceValue<any>($.unsafePointer($.fieldRef($.pointedPart<S>(s.value), "B"), __goscriptStatic9()), "unsafe.Pointer")) as string), (fmt.Sprintf("%#x", $.basicInterfaceValue((V!($.interfaceValue($.fieldRef($.pointedPart<S>(s.value), "B"), "*uint32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint32")))) as reflect.Value).Pointer(), "uintptr")) as string))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("fmt nil", $.functionValue((): any => {
		return (fmt.Sprintf("%p %p %p %v", $.interfaceValue(null, "*main.P", /* @__PURE__ */ $.pointerType("main.P")), $.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue(null, "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue<any>((null as any), "unsafe.Pointer")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testAddr(): globalThis.Promise<void> {
	let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf
	let s = new S(false, 1, 2, 2.5, $.arrayValue([4, 5, 6]), new P(true, 7, 8), "n", undefined, ($.typedSliceOf(Uint32Array, [1, 2]) as $.Slice<number>), undefined, undefined, -3n, 9, new P(false, 1, 1))
	let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
	let v = (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem()
	for (let __goscriptRangeTarget0 = $.arrayToSlice<boolean>([true, false]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let first = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as boolean)
		let x: S | $.VarRef<S> | null = new S()
		let base = 0
		if (first) {
			base = (V!($.interfaceValue(x, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()
		}
		for (let __goscriptRangeCount0 = v.NumField(), i = 0; i < __goscriptRangeCount0; i++) {
			if (!first) {
				x = new S()
			}
			let f = (V!($.interfaceValue(x, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().Field(i)
			let a = f.UnsafeAddr()
			if (!first) {
				base = (V!($.interfaceValue(x, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()
			}
			fmt.Println(first, ((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(v.Type()).Field(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField).Name, $.uint(($.wideUintSub(a, base)), 64) == ((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(v.Type()).Field(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField).Offset)
		}
	}
	await _try("self", $.functionValue((): any => {
		return v.UnsafeAddr() == (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr elem", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(v.FieldByName("R").Index(1).Index(1).UnsafeAddr(), v.UnsafeAddr()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice elem", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(v.FieldByName("L").Index(1).UnsafeAddr(), v.FieldByName("L").Pointer()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice elem str", $.functionValue((): any => {
		let x = (V!($.interfaceValue($.arrayToSlice<string>(["a", "b"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value)
		return $.basicInterfaceValue($.wideUintSub(x.Index(1).UnsafeAddr(), x.Index(0).UnsafeAddr()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("slice elem struct", $.functionValue((): any => {
		let x = (V!($.interfaceValue($.arrayToSlice<P>([new P(true), new P(true)]), "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value)
		return $.basicInterfaceValue($.wideUintSub(x.Index(1).Field(1).UnsafeAddr(), x.Index(0).UnsafeAddr()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("anon", $.functionValue((): any => {
		return $.basicInterfaceValue($.wideUintSub(v.FieldByName("Z").Field(1).Index(1).UnsafeAddr(), v.UnsafeAddr()), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("var", $.functionValue((): any => {
		let x = $.varRef(3)
		return (V!($.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))) as reflect.Value).Elem().UnsafeAddr() == at($.unsafePointer(x, __goscriptStatic2()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("read", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>((v.FieldByName("C").UnsafeAddr() as any), "uint32").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("read slice", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>((v.FieldByName("L").Index(1).UnsafeAddr() as any), "uint32").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("read str", $.functionValue((): any => {
		return $.unsafeByteView<$.VarRef<string> | null>((v.FieldByName("N").UnsafeAddr() as any), __goscriptStatic3())!.value
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("read slice hdr", $.functionValue((): any => {
		return $.interfaceValue($.unsafeByteView<$.VarRef<$.Slice<number>> | null>((v.FieldByName("L").UnsafeAddr() as any), __goscriptStatic12())!.value, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("write", $.functionValue((): any => {
		$.unsafePointerRef<number>((v.FieldByName("h").UnsafeAddr() as any), "uint16").value = 10
		return $.basicInterfaceValue((s$ as S).h, "uint16")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("write ptr", $.functionValue((): any => {
		$.unsafeByteView<$.VarRef<P | $.VarRef<P> | null> | null>((v.FieldByName("p").UnsafeAddr() as any), __goscriptStatic6())!.value = new P(false, 5, 6)
		return $.structInterfaceValue(($.pointerValue<P>((s$ as S).p)).clone(), "main.P", "main.P")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unexported set", $.functionValue((): any => {
		let f = v.FieldByName("h")
		reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().SetUint(77n)
		return $.basicInterfaceValue((s$ as S).h, "uint16")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unexported set ptr", $.functionValue((): any => {
		let f = v.FieldByName("p")
		reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().Set((V!($.interfaceValue(new P(false, 8, 9), "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value))
		return $.structInterfaceValue(($.pointerValue<P>((s$ as S).p)).clone(), "main.P", "main.P")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unexported get", $.functionValue((): any => {
		let f = v.FieldByName("Z").Field(1)
		return reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unexported mutex", $.functionValue((): any => {
		let x = new Mu(false, undefined, 4, new Uint8Array([97, 98]))
		let x$: Mu = x == null ? $.pointerTarget<Mu>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<Mu>(x)
		let f = (V!($.interfaceValue(x, "*main.Mu", /* @__PURE__ */ $.pointerType("main.Mu"))) as reflect.Value).Elem().Field(1)
		let h = (V!($.interfaceValue(x, "*main.Mu", /* @__PURE__ */ $.pointerType("main.Mu"))) as reflect.Value).Elem().Field(2)
		reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Elem().SetInt(44n)
		reflect.NewAt($.pointerValueOrNil(h.Type())!, $.unsafePointerAt(h.UnsafeAddr())).Elem().SetBytes(new Uint8Array([99, 100]))
		return (fmt.Sprint($.basicInterfaceValue((x$ as Mu).n, "int32"), $.bytesToString((x$ as Mu).v)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unexported mutex self", $.functionValue(async (): globalThis.Promise<any> => {
		let x = new Mu()
		let x$: Mu = x == null ? $.pointerTarget<Mu>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<Mu>(x)
		let f = (V!($.interfaceValue(x, "*main.Mu", /* @__PURE__ */ $.pointerType("main.Mu"))) as reflect.Value).Elem().Field(0)
		let m = $.unsafeByteView<sync.Mutex | $.VarRef<sync.Mutex> | null>((f.UnsafeAddr() as any), __goscriptStatic13())
		await (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Mutex).Lock() : sync.Mutex.prototype.Lock.call($.pointerValue<sync.Mutex>(m)))
		return (fmt.Sprint((x$ as Mu).mu.TryLock(), $.comparableEqual(reflect.NewAt($.pointerValueOrNil(f.Type())!, $.unsafePointerAt(f.UnsafeAddr())).Interface(), $.interfaceValue($.fieldRef($.unsafePointer($.pointedPart<Mu>(x), __goscriptStatic8()), "mu"), "*sync.Mutex", __goscriptStatic14()))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unaddressable", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.structInterfaceValue(new P(true), "main.P", "main.P")) as reflect.Value).Field(0).UnsafeAddr(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("unaddressable zero", $.functionValue((): any => {
		return $.basicInterfaceValue($.markAsStructValue(new reflect.Value()).UnsafeAddr(), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arith", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>(($.wideUintAdd(v.UnsafeAddr(), 4) as any), "uint32").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("gen", $.functionValue((): any => {
		let g = new G(false, 0, $.arrayValue(new Uint8Array([3, 4])))
		let x = (V!($.interfaceValue(g, "*main.G", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.G", "main.G[uint8]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint8"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2), [1], 1, true), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), [2], 8, true)])))) as reflect.Value).Elem()
		return (fmt.Sprint($.basicInterfaceValue($.wideUintSub(x.Field(1).Index(1).UnsafeAddr(), x.UnsafeAddr()), "uintptr"), $.basicInterfaceValue($.unsafePointerRef<number>((x.Field(1).Index(1).UnsafeAddr() as any), "uint8").value, "uint8")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testNewAt(): globalThis.Promise<void> {
	let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf
	let T = reflect.TypeFor(__goscriptStatic15())
	let f = $.varRef(2)
	let s = new S(false, 1, 2, 2.5, $.arrayValue([4, 5, 6]), new P(true, 7, 8), "n", $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic1()))
	let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
	let fs = ($.typedSliceOf(Float32Array, [1, 2, 3]) as $.Slice<number>)
	await _try("bits", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(T)!, $.unsafePointer(f, __goscriptStatic16())).Elem().Uint(), "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("set bits", $.functionValue((): any => {
		reflect.NewAt($.pointerValueOrNil(T)!, $.unsafePointer(f, __goscriptStatic16())).Elem().SetUint(1065353216n)
		return $.basicInterfaceValue(f.value, "float32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("same", $.functionValue((): any => {
		return $.comparableEqual(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic17()))!, $.unsafePointer(f, __goscriptStatic16())).Interface(), $.interfaceValue(f, "*float32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("add", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(T)!, unsafe.Add!((s as any), 4)).Elem().Uint(), "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("elem", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(T)!, $.unsafePointer($.indexRef(fs!, 1), __goscriptStatic16())).Elem().Uint(), "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("elem arr", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic18()))!, $.unsafePointer($.indexRef(fs!, 1), __goscriptStatic16())).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("elem arr set", $.functionValue((): any => {
		reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic18()))!, $.unsafePointer($.indexRef(fs!, 1), __goscriptStatic16())).Elem().Index(1).SetUint(1073741824n)
		return $.interfaceValue(fs, "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("struct", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic19()))!, ($.fieldRef($.pointedPart<S>(s), "F") as any)).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("struct of arr", $.functionValue((): any => {
		let x = $.varRef($.arrayValue([5, 6]))
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic19()))!, $.unsafePointer(x, __goscriptStatic20())).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("struct of arr ptr", $.functionValue((): any => {
		let x = $.varRef($.arrayValue([5, 6]))
		$.pointerValue<P>($.mustTypeAssert<P | $.VarRef<P> | null>(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic19()))!, $.unsafePointer(x, __goscriptStatic20())).Interface(), /* @__PURE__ */ $.pointerType("main.P"))).Y = 9
		return $.interfaceValue($.cloneArrayValue(x.value), "[2]int32", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int32"), 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("struct field", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic21()))!, (s as any)).Elem().Field(5).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr of struct", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic22()))!, ($.fieldRef($.pointedPart<S>(s), "F") as any)).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("row", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic23()))!, $.unsafePointer($.fieldRef($.pointedPart<S>(s), "R"), __goscriptStatic24())).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("string", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic25()))!, $.unsafePointer($.fieldRef($.pointedPart<S>(s), "N"), __goscriptStatic3())).Elem().String()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("anon", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic26()))!, $.unsafePointer($.indexRef($.fieldPart($.pointedPart<S>(s), "R"), 1), __goscriptStatic27())).Elem().Field(1).Uint(), "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("structof", $.functionValue((): any => {
		let ty = reflect.StructOf($.arrayToSlice<reflect.StructField>([(() => { const __goscriptLiteralField0 = reflect.TypeFor(__goscriptStatic28()); return $.markAsStructValue(new reflect.StructField({Name: "A", Type: __goscriptLiteralField0})) })(), (() => { const __goscriptLiteralField1 = reflect.TypeFor(__goscriptStatic28()); return $.markAsStructValue(new reflect.StructField({Name: "B", Type: __goscriptLiteralField1})) })()]))
		let x = $.varRef(458758)
		let e = reflect.NewAt($.pointerValueOrNil(ty)!, $.unsafePointer(x, __goscriptStatic9())).Elem()
		e.Field(0).SetUint(1n)
		return (fmt.Sprint($.basicInterfaceValue(e.Field(1).Uint(), "uint64"), $.basicInterfaceValue(x.value, "uint32")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("nil", $.functionValue((): any => {
		let n = reflect.NewAt($.pointerValueOrNil(T)!, null)
		return (fmt.Sprint(n.IsNil(), (n.Type() as any)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("type", $.functionValue((): any => {
		return (reflect.NewAt($.pointerValueOrNil(T)!, $.unsafePointer(f, __goscriptStatic16())).Type() as any)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr", $.functionValue((): any => {
		let p: $.VarRef<P | $.VarRef<P> | null> = $.varRef(new P(false, 1, 2))
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic29()))!, $.unsafePointer(p, __goscriptStatic6())).Elem().Elem().Field(1).Int(), "int64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("pointer back", $.functionValue((): any => {
		return reflect.NewAt($.pointerValueOrNil(T)!, $.unsafePointer(f, __goscriptStatic16())).Pointer() == at($.unsafePointer(f, __goscriptStatic16()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("from Pointer", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.NewAt($.pointerValueOrNil(T)!, $.unsafePointerAt($.wideUintAdd((V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Pointer(), 4))).Elem().Uint(), "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat", $.functionValue((): any => {
		return reflect.SliceAt($.pointerValueOrNil(T)!, $.unsafePointer($.indexRef(fs!, 0), __goscriptStatic16()), 3).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat same", $.functionValue((): any => {
		let x = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		let r = reflect.SliceAt($.pointerValueOrNil(T)!, $.unsafePointer($.indexRef(x!, 1), __goscriptStatic9()), 2)
		r.Index(0).SetUint(9n)
		return (fmt.Sprint($.interfaceValue(x, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.basicInterfaceValue(r.Len(), "int"), $.basicInterfaceValue(r.Cap(), "int"), (r.Type() as any)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat struct", $.functionValue((): any => {
		let x = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		return reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic30()))!, ($.indexRef(x!, 0) as any), 4).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat var", $.functionValue((): any => {
		let x = $.varRef(72623859790382856n)
		return reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic31()))!, $.unsafePointer(x, __goscriptStatic32()), 8).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat str", $.functionValue((): any => {
		let x = $.arrayToSlice<string>(["a", "b"])
		return reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic25()))!, $.unsafePointer($.indexRef(x!, 0), __goscriptStatic3()), 2).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat data", $.functionValue((): any => {
		return reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic31()))!, $.unsafePointer(unsafe.StringData!("hey"), __goscriptStatic10()), 3).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat nil", $.functionValue((): any => {
		return reflect.SliceAt($.pointerValueOrNil(T)!, null, 0).IsNil()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat nil 1", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.SliceAt($.pointerValueOrNil(T)!, null, 1).Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat neg", $.functionValue((): any => {
		return $.basicInterfaceValue(reflect.SliceAt($.pointerValueOrNil(T)!, $.unsafePointer(f, __goscriptStatic16()), -1).Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("sliceat 0", $.functionValue((): any => {
		let r = reflect.SliceAt($.pointerValueOrNil(T)!, $.unsafePointer(f, __goscriptStatic16()), 0)
		return (fmt.Sprint(r.IsNil(), $.basicInterfaceValue(r.Len(), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testSet(): globalThis.Promise<void> {
	let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf
	let f = $.varRef(2)
	await _try("setptr", $.functionValue((): any => {
		let u: $.VarRef<any> = $.varRef(null! as any)
		void (V!($.interfaceValue(u, "*unsafe.Pointer", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("unsafe.Pointer")))) as reflect.Value).Elem().SetPointer($.unsafePointer(f, __goscriptStatic16()))
		return $.basicInterfaceValue($.unsafePointerRef<number>(u.value, "uint32").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setptr field", $.functionValue((): any => {
		let s = new S()
		void (V!($.interfaceValue(s, "*main.S", /* @__PURE__ */ $.pointerType("main.S"))) as reflect.Value).Elem().FieldByName("U").SetPointer((s as any))
		return $.unsafePointerEqual($.pointerValue<S>(s).U, (s as any))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setptr nil", $.functionValue((): any => {
		let u = $.varRef($.unsafePointer(f, __goscriptStatic16()))
		void (V!($.interfaceValue(u, "*unsafe.Pointer", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("unsafe.Pointer")))) as reflect.Value).Elem().SetPointer(null)
		return u.value == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setptr ptr", $.functionValue((): any => {
		let p: $.VarRef<P | $.VarRef<P> | null> = $.varRef(new P())
		void (V!($.interfaceValue(p, "**main.P", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.P")))) as reflect.Value).Elem().SetPointer(null)
		return $.interfaceValue(p.value, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("setptr unaddr", $.functionValue((): any => {
		void (V!($.basicInterfaceValue<any>($.unsafePointer(f, __goscriptStatic16()), "unsafe.Pointer")) as reflect.Value).SetPointer(null)
		return $.basicInterfaceValue(0, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("set up", $.functionValue((): any => {
		let u: $.VarRef<any> = $.varRef(null! as any)
		void (V!($.interfaceValue(u, "*unsafe.Pointer", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("unsafe.Pointer")))) as reflect.Value).Elem().Set((V!($.basicInterfaceValue<any>($.unsafePointer(f, __goscriptStatic16()), "unsafe.Pointer")) as reflect.Value))
		return $.unsafePointerEqual(u.value, $.unsafePointer(f, __goscriptStatic16()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("iszero", $.functionValue((): any => {
		return (fmt.Sprint((V!($.basicInterfaceValue<any>((null as any), "unsafe.Pointer")) as reflect.Value).IsZero(), (V!($.basicInterfaceValue<any>($.unsafePointer(f, __goscriptStatic16()), "unsafe.Pointer")) as reflect.Value).IsNil(), $.namedValueInterfaceValue<any>((V!($.basicInterfaceValue<any>($.unsafePointer(f, __goscriptStatic16()), "unsafe.Pointer")) as reflect.Value).Kind(), "reflect.Kind", __goscriptStatic33(), __goscriptStatic34(), __goscriptStatic35()), ((V!($.basicInterfaceValue<any>($.unsafePointer(f, __goscriptStatic16()), "unsafe.Pointer")) as reflect.Value).Type() as any)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("up kind panics", $.functionValue((): any => {
		return $.basicInterfaceValue<any>((V!($.basicInterfaceValue(f.value, "float32")) as reflect.Value).UnsafePointer(), "unsafe.Pointer")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("up interface", $.functionValue((): any => {
		return $.unsafePointerEqual($.mustTypeAssert<any>((V!($.basicInterfaceValue<any>($.unsafePointer(f, __goscriptStatic16()), "unsafe.Pointer")) as reflect.Value).Interface(), /* @__PURE__ */ $.basicType("unsafe.Pointer")), $.unsafePointer(f, __goscriptStatic16()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function testConvert(): globalThis.Promise<void> {
	let V: ((i: any) => reflect.Value | globalThis.Promise<reflect.Value>) | null = reflect.ValueOf
	let sl = ($.typedSliceOf(Uint16Array, [1, 2, 3, 4]) as $.Slice<number>)
	await _try("arr ptr", $.functionValue((): any => {
		let p = (V!($.interfaceValue($.goSlice(sl, 1, undefined), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic36()))!)
		return (fmt.Sprint(p.Elem().Interface(), (p.Type() as any), $.basicInterfaceValue($.wideUintSub(p.Pointer(), (V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Pointer()), "uintptr")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr write", $.functionValue((): any => {
		let p = $.mustTypeAssert<$.VarRef<number[]> | null>((V!($.interfaceValue($.goSlice(sl, 1, undefined), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic36()))!).Interface(), /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))
		$.pointerValue<number[]>(p)[1] = 30
		return $.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr set", $.functionValue((): any => {
		void (V!($.interfaceValue($.goSlice(sl, 1, undefined), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic36()))!).Elem().Set((V!($.interfaceValue($.arrayValue([8, 9]), "[2]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2))) as reflect.Value))
		return $.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr eq", $.functionValue((): any => {
		return $.unsafePointerEqual((V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic36()))!).UnsafePointer(), $.unsafePointer($.indexRef(sl!, 0), __goscriptStatic5()))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr named", $.functionValue((): any => {
		return ((V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic37()))!).Type() as any)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr long", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic38()))!).Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr nil", $.functionValue((): any => {
		return (V!($.interfaceValue(null, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic39()))!).IsNil()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr empty", $.functionValue((): any => {
		return (V!($.interfaceValue(($.typedSliceOf(Uint16Array, []) as $.Slice<number>), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic39()))!).IsNil()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr str", $.functionValue((): any => {
		let x = $.arrayToSlice<string>(["a", "b"])
		let p = (V!($.interfaceValue(x, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic40()))!)
		p.Elem().Index(0).SetString("z")
		return $.interfaceValue(x, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr ptr struct", $.functionValue((): any => {
		let x = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		let p = (V!($.interfaceValue($.goSlice(x, 1, undefined), "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic41()))!)
		p.Elem().Index(0).Field(0).SetInt(7n)
		return (fmt.Sprint($.interfaceValue(x, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.basicInterfaceValue($.wideUintSub(p.Pointer(), (V!($.interfaceValue(x, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as reflect.Value).Pointer()), "uintptr")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr", $.functionValue((): any => {
		let x = (V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic42()))!)
		let y = $.cloneArrayValue($.mustTypeAssert<number[]>(x.Interface(), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)))
		y[0] = 99
		return (fmt.Sprint($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))), $.interfaceValue($.cloneArrayValue(y), "[2]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)), (x.Type() as any)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr long", $.functionValue((): any => {
		return $.basicInterfaceValue((V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic43()))!).Len(), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr copy", $.functionValue((): any => {
		let x = (V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic42()))!)
		$.sliceElems(sl!)[$.sliceSlot(sl!, 0)] = 50
		return $.basicInterfaceValue(x.Index(0).Uint(), "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr named", $.functionValue((): any => {
		return (fmt.Sprintf("%T", (V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic44()))!).Interface()) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("bytes arr", $.functionValue((): any => {
		return (V!($.interfaceValue(new Uint8Array([1, 2, 3]) as $.Slice<number>, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic45()))!).Elem().Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("can", $.functionValue((): any => {
		return (fmt.Sprint((V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).CanConvert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic46()))!), (V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).CanConvert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic38()))!), (V!($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))) as reflect.Value).CanConvert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic42()))!)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("convertible", $.functionValue((): any => {
		return ($.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf($.interfaceValue(sl, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"))))).ConvertibleTo($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic47()))!) as boolean)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("ptr conv", $.functionValue((): any => {
		let p = new P(false, 1, 2)
		return (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Convert($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic48()))!).Pointer() == (V!($.interfaceValue(p, "*main.P", /* @__PURE__ */ $.pointerType("main.P"))) as reflect.Value).Pointer()
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	await testPointer()
	await testAddr()
	await testNewAt()
	await testSet()
	await testConvert()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 6, align: 2, kind: "array", length: 3, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 8, align: 8, kind: "reference", reference: "pointer" })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 32, align: 8, kind: "struct", create: () => new G(), fields: [{ key: "A", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "B", offset: 2, layout: { size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } } }, { key: "C", offset: 8, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }] })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 40, align: 8, kind: "struct", create: () => new Mu(), fields: [{ key: "mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "n", offset: 8, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "v", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }] })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ size: 3, align: 1, kind: "array", length: 3, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 24, align: 8, kind: "reference", reference: "slice" })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ size: 8, align: 4, kind: "reference", reference: "sync.Mutex" })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("sync.Mutex"), "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.P", zero: () => new P(true) }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({ size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "int32" } })
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.S", zero: () => new S(true) }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int32"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4), zero: () => $.arrayValue(new globalThis.Array<number>(4).fill(0)) }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({ size: 8, align: 2, kind: "array", length: 2, element: { size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } } })
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" })] }, zero: () => $.anonymousStructValue({"a": 0, "b": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_pointer_address" })] }) }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({ size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic29$value: any
function __goscriptStatic29(): any {
	return __goscriptStatic29$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.P"), zero: () => null, methods: {M: (receiver: any) => (P.prototype.M as any).call($.pointerValueOrNil(receiver))} }})
}

var __goscriptStatic30$value: any
function __goscriptStatic30(): any {
	return __goscriptStatic30$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic31$value: any
function __goscriptStatic31(): any {
	return __goscriptStatic31$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic32$value: any
function __goscriptStatic32(): any {
	return __goscriptStatic32$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "uint64" })
}

var __goscriptStatic33$value: any
function __goscriptStatic33(): any {
	return __goscriptStatic33$value ??= ({String: (receiver: any) => (reflect.Kind_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic34$value: any
function __goscriptStatic34(): any {
	return __goscriptStatic34$value ??= (/* @__PURE__ */ $.basicType("uint", "reflect.Kind"))
}

var __goscriptStatic35$value: any
function __goscriptStatic35(): any {
	return __goscriptStatic35$value ??= ([$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic36$value: any
function __goscriptStatic36(): any {
	return __goscriptStatic36$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2)), zero: () => null }})
}

var __goscriptStatic37$value: any
function __goscriptStatic37(): any {
	return __goscriptStatic37$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.Row"), zero: () => null }})
}

var __goscriptStatic38$value: any
function __goscriptStatic38(): any {
	return __goscriptStatic38$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 5)), zero: () => null }})
}

var __goscriptStatic39$value: any
function __goscriptStatic39(): any {
	return __goscriptStatic39$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 0)), zero: () => null }})
}

var __goscriptStatic40$value: any
function __goscriptStatic40(): any {
	return __goscriptStatic40$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2)), zero: () => null }})
}

var __goscriptStatic41$value: any
function __goscriptStatic41(): any {
	return __goscriptStatic41$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType("main.P", 1)), zero: () => null }})
}

var __goscriptStatic42$value: any
function __goscriptStatic42(): any {
	return __goscriptStatic42$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic43$value: any
function __goscriptStatic43(): any {
	return __goscriptStatic43$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 5), zero: () => $.arrayValue(new globalThis.Array<number>(5).fill(0)) }})
}

var __goscriptStatic44$value: any
function __goscriptStatic44(): any {
	return __goscriptStatic44$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.Row", zero: () => $.arrayValue(new globalThis.Array<number>(3).fill(0)) }})
}

var __goscriptStatic45$value: any
function __goscriptStatic45(): any {
	return __goscriptStatic45$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2)), zero: () => null }})
}

var __goscriptStatic46$value: any
function __goscriptStatic46(): any {
	return __goscriptStatic46$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4)), zero: () => null }})
}

var __goscriptStatic47$value: any
function __goscriptStatic47(): any {
	return __goscriptStatic47$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 9)), zero: () => null }})
}

var __goscriptStatic48$value: any
function __goscriptStatic48(): any {
	return __goscriptStatic48$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.P", "main.PS"), zero: () => null }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
