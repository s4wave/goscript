// Generated file based on unsafe_slice_string_data.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type MyStr = string

export type Bs = $.Slice<number>

$.registerNamedType("main.Bs", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")));

export class S {
	public declare A: number

	public declare N: string

	public declare B: Uint8Array

	public declare L: $.Slice<number>

	public declare R: number[][]

	public declare E: $.Slice<string>

	constructor(__goscriptValue?: boolean, A$?: number, N$?: string, B$?: Uint8Array, L$?: $.Slice<number>, R$?: number[][], E$?: $.Slice<string>) {
		this.A = A$ ?? 0
		this.N = N$ ?? ""
		this.B = B$ ?? $.arrayValue(new Uint8Array(6))
		this.L = L$ ?? (null! as $.Slice<number>)
		this.R = R$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2))
		this.E = E$ ?? (null! as $.Slice<string>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.A, this.N, $.cloneArrayValue(this.B, __goscriptStatic0()), this.L, $.cloneArrayValue(this.R, __goscriptStatic1()), this.E)
	}

	public __goscriptAssign(source: S): this {
		this.A = source.A
		this.N = source.N
		this.B = $.assignFieldValue(this.B, source.B, __goscriptStatic0())
		this.L = source.L
		this.R = $.assignFieldValue(this.R, source.R, __goscriptStatic1())
		this.E = source.E
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int32") }, { name: "N", key: "N", type: /* @__PURE__ */ $.basicType("string") }, { name: "B", key: "B", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 6) }, { name: "L", key: "L", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")) }, { name: "R", key: "R", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2) }, { name: "E", key: "E", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }]
	)
}

export class G {
	public declare A: any

	public declare B: any

	public declare S: $.Slice<any>

	constructor(__goscriptValue?: boolean, A$?: any, B$?: any, S$?: $.Slice<any>) {
		this.A = A$ ?? (null! as any)
		this.B = B$ ?? $.arrayValue(new globalThis.Array<any>(3).fill(null))
		this.S = S$ ?? (null! as $.Slice<any>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.A), $.cloneArrayValue(this.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3)), this.S))
	}

	public __goscriptAssign(source: G): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.B = $.assignFieldValue(this.B, source.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3))
		this.S = source.S
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		[],
		G,
		() => [{ name: "A", key: "A", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "B", key: "B", type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3) }, { name: "S", key: "S", type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }) }]
	)
}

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

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int32") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.basicType("int32") }]
	)
}

export function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let e = $.recover()
				if (e != null) {
					fmt.Println(name, "PANIC", e)
				}
			}
		})() })
		let v = (f!() as any)
		fmt.Println(name, v)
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

export function data<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): any {
	return unsafe.SliceData!(s)
}

export function again<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): $.Slice<T> {
	return (unsafe.Slice!(unsafe.SliceData!(s), $.sliceLen(s), undefined, $.typeStoredLayout(__typeArgs?.["T"]?.type)) as $.Slice<T>)
}

export function str(__typeArgs: $.GenericTypeArgs | undefined, s: any): string {
	return unsafe.String!(unsafe.StringData!($.genericBytesOrStringToString(s)), $.len(s))
}

export function b2s(__goscriptParam0: $.Slice<number>): string {
	let b: $.VarRef<$.Slice<number>> = $.varRef(__goscriptParam0)
	return $.bytesToString(b.value)
}

export function b2s2(b: $.Slice<number>): string {
	return unsafe.String!(unsafe.SliceData!(b), $.sliceLen(b))
}

export function s2b(s: string): $.Slice<number> {
	return (unsafe.Slice!(unsafe.StringData!(s), $.stringLen(s), "byte") as $.Slice<number>)
}

export async function main(): globalThis.Promise<void> {
	_try("slicedata eq", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		return $.pointerEqual(unsafe.SliceData!(s), $.indexRef(s!, 0))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata eq typed ptr", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		return $.pointerEqual($.indexRef(s!, 1), unsafe.SliceData!($.goSlice(s, 1, undefined)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata uptr", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer(unsafe.SliceData!($.goSlice(s, 1, undefined)), __goscriptStatic2())), at($.unsafePointer($.indexRef(s!, 0), __goscriptStatic2()))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata deref", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		let p = unsafe.SliceData!($.goSlice(s, 1, undefined))
		p!.value = 9
		return (fmt.Sprint($.basicInterfaceValue($.pointerValue<number>(p), "uint32"), $.interfaceValue(s, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata deref str", $.functionValue((): any => {
		let s = $.arrayToSlice<string>(["a", "b"])
		let p = unsafe.SliceData!(s)
		p!.value = "z"
		return (fmt.Sprint($.pointerValue<string>(p), $.interfaceValue(s, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata deref struct", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		let p = unsafe.SliceData!($.goSlice(s, 1, undefined))
		let p$: P = p == null ? $.pointerTarget<P>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<P>(p);
		;(p$ as P).X = 7
		return (fmt.Sprint($.basicInterfaceValue((p$ as P).X, "int32"), $.structInterfaceValue(((p$ as P)).clone(), "main.P", "main.P"), $.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata add", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		return $.basicInterfaceValue($.unsafePointerRef<number>(unsafe.Add!((unsafe.SliceData!(s) as any), 8, __goscriptStatic2()), "uint32").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata add struct", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		return $.structInterfaceValue(($.pointerValue<P>($.unsafeByteView<P | $.VarRef<P> | null>(unsafe.Add!((unsafe.SliceData!(s) as any), 8), P))).clone(), "main.P", "main.P")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata add str", $.functionValue((): any => {
		let s = $.arrayToSlice<string>(["a", "b"])
		return $.unsafeByteView<$.VarRef<string> | null>(unsafe.Add!((unsafe.SliceData!(s) as any), 16, __goscriptStatic3()), __goscriptStatic3())!.value
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata add i64", $.functionValue((): any => {
		let s = $.arrayToSlice<bigint>([1n, -2n])
		return $.basicInterfaceValue($.unsafePointerRef<bigint>(unsafe.Add!((unsafe.SliceData!(s) as any), 8, __goscriptStatic4()), "uint64").value, "uint64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata add int", $.functionValue((): any => {
		let s = $.arrayToSlice<number>([1, -2])
		return $.basicInterfaceValue($.unsafeByteView<$.VarRef<number> | null>(unsafe.Add!((unsafe.SliceData!(s) as any), 8, __goscriptStatic5()), __goscriptStatic5())!.value, "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cast", $.functionValue((): any => {
		let s = ($.typedSliceOf(Float32Array, [1, 2]) as $.Slice<number>)
		return $.basicInterfaceValue($.unsafePointerRef<number>((unsafe.SliceData!(s) as any), "uint32", "float32").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cast arr", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2]) as $.Slice<number>)
		return $.interfaceValue($.cloneArrayValue($.unsafeByteView<$.VarRef<Uint8Array> | null>((unsafe.SliceData!(s) as any), __goscriptStatic6(), __goscriptStatic2())!.value), "[8]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 8))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cast struct", $.functionValue((): any => {
		let s = ($.typedSliceOf(Int32Array, [1, 2]) as $.Slice<number>)
		return $.structInterfaceValue(($.pointerValue<P>($.unsafeByteView<P | $.VarRef<P> | null>((unsafe.SliceData!(s) as any), P, __goscriptStatic7()))).clone(), "main.P", "main.P")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata struct cast", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2)])
		return $.interfaceValue($.cloneArrayValue($.unsafeByteView<$.VarRef<number[]> | null>((unsafe.SliceData!(s) as any), __goscriptStatic8())!.value), "[2]int32", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int32"), 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata nil", $.functionValue((): any => {
		let s: $.Slice<number> = null! as $.Slice<number>
		return unsafe.SliceData!(s) == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata empty", $.functionValue((): any => {
		return unsafe.SliceData!($.arrayToSlice<number>([])) != null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata empty add", $.functionValue((): any => {
		let p = unsafe.SliceData!($.arrayToSlice<number>([]))
		return (unsafe.Slice!(p, 0, undefined, __goscriptStatic5()) as $.Slice<number>) != null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cap", $.functionValue((): any => {
		let s = $.makeSlice<number>(0, 4, "uint16")
		let p = unsafe.SliceData!(s)
		p!.value = 5
		return $.interfaceValue($.goSlice(s, undefined, 1), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cap str", $.functionValue((): any => {
		let s = $.makeSlice<string>(0, 4, "string")
		let p = unsafe.SliceData!(s)
		p!.value = "q"
		return $.interfaceValue($.goSlice(s, undefined, 1), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cap eq", $.functionValue((): any => {
		let s = $.makeSlice<number>(1, 4, "uint16")
		return $.pointerEqual(unsafe.SliceData!($.goSlice(s, undefined, 0)), $.indexRef(s!, 0))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata cap uptr", $.functionValue((): any => {
		let s = $.makeSlice<number>(2, 4, "uint16")
		return $.basicInterfaceValue($.wideUintSub(at($.unsafePointer(unsafe.SliceData!($.goSlice(s, 2, undefined)), __goscriptStatic9())), at($.unsafePointer($.indexRef(s!, 0), __goscriptStatic9()))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata end", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		return unsafe.SliceData!($.goSlice(s, 2, undefined)) != null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata stable", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		return $.pointerEqual(unsafe.SliceData!(s), unsafe.SliceData!($.goSlice(s, undefined, 1)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata differs", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		return $.pointerEqual(unsafe.SliceData!(s), unsafe.SliceData!($.goSlice(s, 1, undefined)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata key", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		let m = $.makeMap<$.VarRef<number> | null, number>([[$.indexRef(s!, 0), 4]], /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))
		return $.basicInterfaceValue($.mapGet<$.VarRef<number> | null, number, number>(m, unsafe.SliceData!(s), 0)[0], "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata iface", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		let a: any = $.interfaceValue(unsafe.SliceData!(s), "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))
		let b: any = $.interfaceValue($.indexRef(s!, 0), "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))
		return $.comparableEqual(a, b)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata iface assert", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		let a: any = $.interfaceValue(unsafe.SliceData!(s), "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))
		let __goscriptTuple0: any = $.typeAssertTuple<$.VarRef<number> | null>(a, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))
		let p: $.VarRef<number> | null = __goscriptTuple0[0]
		let ok: boolean = __goscriptTuple0[1]
		return (fmt.Sprint(ok, $.basicInterfaceValue($.pointerValue<number>(p), "uint16")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata printT", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		return (fmt.Sprintf("%T", $.interfaceValue(unsafe.SliceData!(s), "*uint16", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata ptr param", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint16Array, [1, 2]) as $.Slice<number>)
		let f = $.functionValue((p: $.VarRef<number> | null) => {
			p!.value = ((p!.value + 5) & 0xffff)
		}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uint16"))], results: [] } as $.FunctionTypeInfo))
		f(unsafe.SliceData!($.goSlice(s, 1, undefined)))
		return $.interfaceValue(s, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata struct method", $.functionValue((): any => {
		let s = $.arrayToSlice<S>([new S(true, 1), new S(true, 2)])
		let p = unsafe.SliceData!($.goSlice(s, 1, undefined))
		$.pointerValue<S>(p).B[1] = 3
		return (fmt.Sprint($.basicInterfaceValue($.plainSliceIndex(s!, 1).A, "int32"), $.interfaceValue($.cloneArrayValue($.plainSliceIndex(s!, 1).B), "[6]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 6))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slicedata uptr cmp nil", $.functionValue((): any => {
		let s: $.Slice<number> = null! as $.Slice<number>
		return $.basicInterfaceValue(at($.unsafePointer(unsafe.SliceData!(s), __goscriptStatic10())), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("again", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		let r = (again(__goscriptStatic11(), $.goSlice(s, 1, undefined)) as $.Slice<number>)
		$.sliceElems(r!)[$.sliceSlot(r!, 0)] = 8
		return (fmt.Sprint($.interfaceValue(s, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.interfaceValue(r, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.basicInterfaceValue($.sliceLen(r), "int"), $.basicInterfaceValue($.cap(r), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("again str", $.functionValue((): any => {
		let s = $.arrayToSlice<string>(["a", "b"])
		let r = (again(__goscriptStatic12(), s) as $.Slice<string>)
		$.sliceElems(r!)[$.sliceSlot(r!, 0)] = "c"
		return (fmt.Sprint($.interfaceValue(s, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(r, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("again nil", $.functionValue((): any => {
		return again(__goscriptStatic13(), null) == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("again empty", $.functionValue((): any => {
		return again(__goscriptStatic13(), $.arrayToSlice<number>([])) == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("again struct", $.functionValue((): any => {
		let s = $.arrayToSlice<P>([new P(true, 1, 2)])
		let r = (again(__goscriptStatic14(), s) as $.Slice<P>)
		$.plainSliceIndex(r!, 0).X = 5
		return (fmt.Sprint($.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.interfaceValue(r, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("data gen", $.functionValue((): any => {
		let s = ($.typedSliceOf(Float64Array, [1, 2]) as $.Slice<number>)
		return $.basicInterfaceValue($.pointerValue<number>(data(__goscriptStatic15(), $.goSlice(s, 1, undefined))), "float64")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice over", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3, 4]) as $.Slice<number>)
		return $.interfaceValue((unsafe.Slice!(unsafe.SliceData!($.goSlice(s, undefined, 1)), 4, "uint32") as $.Slice<number>), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice other", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2]) as $.Slice<number>)
		return $.interfaceValue((unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>((unsafe.SliceData!(s) as any), __goscriptStatic9(), __goscriptStatic2()), 4, "uint16") as $.Slice<number>), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of var", $.functionValue((): any => {
		let x = $.varRef(16909060)
		let s = (unsafe.Slice!(x, 1, "uint32") as $.Slice<number>)
		$.sliceElems(s!)[$.sliceSlot(s!, 0)] = (($.sliceElems(s!)[$.sliceSlot(s!, 0)] + 1) >>> 0)
		return $.basicInterfaceValue(x.value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of var str", $.functionValue((): any => {
		let x = $.varRef("a")
		let s = (unsafe.Slice!(x, 1, undefined, __goscriptStatic3()) as $.Slice<string>)
		$.sliceElems(s!)[$.sliceSlot(s!, 0)] = "b"
		return (fmt.Sprint(x.value, $.basicInterfaceValue($.sliceLen(s), "int"), $.basicInterfaceValue($.cap(s), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of var struct", $.functionValue((): any => {
		let x = $.varRef(new P(true, 1, 2))
		let s = (unsafe.Slice!(x, 1) as $.Slice<P>)
		$.plainSliceIndex(s!, 0).Y = 5
		return (fmt.Sprint($.structInterfaceValue((x.value).clone(), "main.P", "main.P"), $.interfaceValue(s, "[]main.P", /* @__PURE__ */ $.sliceType("main.P"))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of var bytes", $.functionValue((): any => {
		let x = $.varRef(16909060)
		return $.interfaceValue((unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>((x as any), __goscriptStatic10(), __goscriptStatic2()), 4, "byte") as $.Slice<number>), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of field", $.functionValue((): any => {
		let s = new S(false, 4)
		let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
		let x = (unsafe.Slice!($.fieldRef($.pointedPart<S>(s), "A"), 1, "int32") as $.Slice<number>)
		$.sliceElems(x!)[$.sliceSlot(x!, 0)] = 6
		return $.basicInterfaceValue((s$ as S).A, "int32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of field str", $.functionValue((): any => {
		let s = new S(false, undefined, "n")
		let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
		let x = (unsafe.Slice!($.fieldRef($.pointedPart<S>(s), "N"), 1, undefined, __goscriptStatic3()) as $.Slice<string>)
		$.sliceElems(x!)[$.sliceSlot(x!, 0)] = "m"
		return (s$ as S).N
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice of ptr", $.functionValue((): any => {
		let p: $.VarRef<P | $.VarRef<P> | null> = $.varRef(new P())
		let x = (unsafe.Slice!(p, 1, undefined, __goscriptStatic16()) as $.Slice<P | $.VarRef<P> | null>)
		$.sliceElems(x!)[$.sliceSlot(x!, 0)] = null
		return p.value == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice nil 0", $.functionValue((): any => {
		return (unsafe.Slice!(null, 0, undefined, __goscriptStatic5()) as $.Slice<number>) == null
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice nil 1", $.functionValue((): any => {
		let n = 1
		return $.interfaceValue((unsafe.Slice!(null, n, undefined, __goscriptStatic5()) as $.Slice<number>), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice neg", $.functionValue((): any => {
		let n = -1
		let x = $.varRef(1)
		return $.interfaceValue((unsafe.Slice!(x, n, undefined, __goscriptStatic5()) as $.Slice<number>), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice neg elem", $.functionValue((): any => {
		let n = -1
		let x = $.arrayToSlice<number>([1])
		return $.interfaceValue((unsafe.Slice!($.indexRef(x!, 0), n, undefined, __goscriptStatic5()) as $.Slice<number>), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice 0", $.functionValue((): any => {
		let x = $.varRef(1)
		let s = (unsafe.Slice!(x, 0, undefined, __goscriptStatic5()) as $.Slice<number>)
		return (fmt.Sprint(s == null, $.basicInterfaceValue($.sliceLen(s), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice array", $.functionValue((): any => {
		let a = $.arrayValue([1, 2, 3, 4])
		let s = (unsafe.Slice!($.indexRef(a, 1), 2, "uint16") as $.Slice<number>)
		$.sliceElems(s!)[$.sliceSlot(s!, 1)] = 9
		return (fmt.Sprint($.interfaceValue($.cloneArrayValue(a), "[4]uint16", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4)), $.basicInterfaceValue($.sliceLen(s), "int"), $.basicInterfaceValue($.cap(s), "int")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice big", $.functionValue((): any => {
		let n = 2n
		let x = $.arrayToSlice<number>([1, 2])
		return $.interfaceValue((unsafe.Slice!($.indexRef(x!, 0), n, undefined, __goscriptStatic5()) as $.Slice<number>), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("slice u8 len", $.functionValue((): any => {
		let n = 2
		let x = $.arrayToSlice<number>([1, 2])
		return $.interfaceValue((unsafe.Slice!($.indexRef(x!, 0), n, undefined, __goscriptStatic5()) as $.Slice<number>), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string", $.functionValue((): any => {
		return unsafe.String!(unsafe.StringData!("h\xc3\xa9llo"), 6)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string part", $.functionValue((): any => {
		return unsafe.String!(unsafe.StringData!("h\xc3\xa9llo"), 3)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string empty", $.functionValue((): any => {
		return (fmt.Sprintf("%q", unsafe.String!(unsafe.StringData!(""), 0)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string nil", $.functionValue((): any => {
		return (fmt.Sprintf("%q", unsafe.String!(null, 0)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string nil 1", $.functionValue((): any => {
		let n = 1
		return unsafe.String!(null, n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string neg", $.functionValue((): any => {
		let n = -1
		return unsafe.String!(unsafe.StringData!("a"), n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string neg bytes", $.functionValue((): any => {
		let n = -1
		let b = new Uint8Array([97])
		return unsafe.String!($.indexRef(b!, 0), n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string gen", $.functionValue((): any => {
		return str(__goscriptStatic17(), "abc")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from slice", $.functionValue((): any => {
		let b = new Uint8Array([97, 98, 99])
		return b2s2($.goSlice(b, 1, undefined))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from elem", $.functionValue((): any => {
		let b = new Uint8Array([97, 98, 99])
		return unsafe.String!($.indexRef(b!, 1), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from arr", $.functionValue((): any => {
		let b = $.arrayValue(new Uint8Array([97, 98, 99, 100]))
		return unsafe.String!($.indexRef(b, 1), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from field", $.functionValue((): any => {
		let s = new S(false, undefined, undefined, $.arrayValue(new Uint8Array([97, 98, 99, 0, 0, 0])))
		return unsafe.String!($.indexRef($.fieldPart($.pointedPart<S>(s), "B"), 1), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from u32", $.functionValue((): any => {
		let x = $.varRef(1684234849)
		return unsafe.String!($.unsafeByteView<$.VarRef<number> | null>((x as any), __goscriptStatic10(), __goscriptStatic2()), 4)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from u32s", $.functionValue((): any => {
		let x = ($.typedSliceOf(Uint32Array, [0x64636261, 0x65]) as $.Slice<number>)
		return unsafe.String!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(x!, 0) as any), __goscriptStatic10(), __goscriptStatic2()), 5)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string from empty slice", $.functionValue((): any => {
		return ($.stringEqual(b2s2(new Uint8Array([]) as $.Slice<number>), "")) && ($.stringEqual(b2s2(null), ""))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("string invalid utf8", $.functionValue((): any => {
		return (fmt.Sprintf("%q", b2s2(new Uint8Array([255, 97, 195]) as $.Slice<number>)) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata bytes", $.functionValue((): any => {
		return $.interfaceValue(s2b("h\xc3\xa9llo"), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata bytes empty", $.functionValue((): any => {
		return $.basicInterfaceValue($.sliceLen(s2b("")), "int")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata deref", $.functionValue((): any => {
		let s = "xyz"
		return $.basicInterfaceValue($.pointerValue<number>(unsafe.StringData!($.sliceStringOrBytes(s, 1, undefined))), "byte", "uint8")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata add", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>(unsafe.Add!((unsafe.StringData!("xyz") as any), 2, __goscriptStatic10()), "uint8").value, "byte", "uint8")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata u32", $.functionValue((): any => {
		return $.basicInterfaceValue($.unsafePointerRef<number>((unsafe.StringData!("abcd") as any), "uint32", "uint8").value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata same", $.functionValue((): any => {
		let s = "xyz"
		return (unsafe.StringData!(s) === unsafe.StringData!(s) || ($.pointerAliasesMade || (unsafe.StringData!(s) as any)?.__goElementBacking !== undefined) && $.pointerEqual(unsafe.StringData!(s), unsafe.StringData!(s)))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata ptr var", $.functionValue((): any => {
		let s = "xyz"
		let p = unsafe.StringData!(s)
		return ((p === p || ($.pointerAliasesMade || (p as any)?.__goElementBacking !== undefined) && $.pointerEqual(p, p))) && (p != null)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata arr", $.functionValue((): any => {
		return $.interfaceValue($.cloneArrayValue($.unsafeByteView<$.VarRef<Uint8Array> | null>((unsafe.StringData!("xyz") as any), __goscriptStatic18(), __goscriptStatic10())!.value), "[3]byte", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata add string", $.functionValue((): any => {
		let s = "wxyz"
		return unsafe.String!($.unsafeByteView<$.VarRef<number> | null>(unsafe.Add!((unsafe.StringData!(s) as any), 1, __goscriptStatic10()), __goscriptStatic10()), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("stringdata slice window", $.functionValue((): any => {
		let s = "wxyz"
		let b = $.goSlice(s2b(s), 1, 3)
		return b2s2(b)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("b2s header", $.functionValue((): any => {
		return b2s(new Uint8Array([104, 100, 114]))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("bs named", $.functionValue((): any => {
		let b = (new Uint8Array([97, 98, 99]) as Bs)
		return unsafe.String!(unsafe.SliceData!(b), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field L", $.functionValue((): any => {
		let s = new S(false, undefined, undefined, undefined, ($.typedSliceOf(Uint16Array, [1, 2, 3]) as $.Slice<number>))
		let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
		let p = unsafe.SliceData!((s$ as S).L)
		$.unsafePointerRef<number>(unsafe.Add!((p as any), 2, __goscriptStatic9()), "uint16").value = 9
		return $.interfaceValue((s$ as S).L, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field via view", $.functionValue((): any => {
		let s = new S(false, undefined, undefined, undefined, ($.typedSliceOf(Uint16Array, [1, 2, 3]) as $.Slice<number>))
		let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
		let l = $.unsafePointerRef<$.Slice<number>>(($.fieldRef($.pointedPart<S>(s), "L") as any)).value
		$.sliceElems(l!)[$.sliceSlot(l!, 0)] = 5
		return $.interfaceValue((s$ as S).L, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field via add", $.functionValue((): any => {
		let s = new S(false, undefined, undefined, undefined, ($.typedSliceOf(Uint16Array, [1, 2, 3]) as $.Slice<number>))
		let l = $.unsafeByteView<$.VarRef<$.Slice<number>> | null>(unsafe.Add!((s as any), 32), __goscriptStatic19())!.value
		return $.interfaceValue((unsafe.Slice!(unsafe.SliceData!(l), 2, "uint16") as $.Slice<number>), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field E", $.functionValue((): any => {
		let s = new S(false, undefined, undefined, undefined, undefined, undefined, $.arrayToSlice<string>(["p", "q"]))
		return $.interfaceValue((unsafe.Slice!(unsafe.SliceData!($.pointerValue<S>(s).E), 2, undefined, __goscriptStatic3()) as $.Slice<string>), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field R flat", $.functionValue((): any => {
		let s = new S()
		let s$: S = s == null ? $.pointerTarget<S>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<S>(s)
		let f = (unsafe.Slice!($.indexRef($.elementPart($.fieldPart($.pointedPart<S>(s), "R"), 0), 0), 4, "float32") as $.Slice<number>)
		$.sliceElems(f!)[$.sliceSlot(f!, 3)] = 2
		return $.interfaceValue($.cloneArrayValue((s$ as S).R, __goscriptStatic1()), "[2][2]float32", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field R slicedata", $.functionValue((): any => {
		let s = new S()
		let p = $.unsafePointer(unsafe.SliceData!($.goSlice($.elementPart($.fieldPart($.pointedPart<S>(s), "R"), 1), undefined, undefined)), __goscriptStatic20())
		return $.basicInterfaceValue($.wideUintSub(at(p), at((s as any))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field B slicedata", $.functionValue((): any => {
		let s = new S()
		let p = $.unsafePointer(unsafe.SliceData!($.goSlice($.fieldPart($.pointedPart<S>(s), "B"), 2, undefined)), __goscriptStatic10())
		return $.basicInterfaceValue($.wideUintSub(at(p), at((s as any))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field B slicedata empty", $.functionValue((): any => {
		let s = new S()
		let p = $.unsafePointer(unsafe.SliceData!($.goSlice($.fieldPart($.pointedPart<S>(s), "B"), 2, 2)), __goscriptStatic10())
		return $.basicInterfaceValue($.wideUintSub(at(p), at((s as any))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("field B string", $.functionValue((): any => {
		let s = new S(false, undefined, undefined, $.arrayValue(new Uint8Array([65, 66, 67, 0, 0, 0])))
		return unsafe.String!(unsafe.SliceData!($.goSlice($.fieldPart($.pointedPart<S>(s), "B"), undefined, undefined)), 3)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("gen", $.functionValue((): any => {
		let g = new G(false, 0, $.arrayValue([1, 2, 3]), ($.typedSliceOf(Uint32Array, [4, 5]) as $.Slice<number>))
		let g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
		return (fmt.Sprint($.interfaceValue((unsafe.Slice!($.indexRef($.fieldPart($.unsafePointer($.pointedPart<G>(g), __goscriptStatic21()), "B"), 0), 3, "uint32") as $.Slice<number>), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.interfaceValue(again(__goscriptStatic11(), (g$ as G).S), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.basicInterfaceValue($.wideUintSub(at($.unsafePointer(unsafe.SliceData!($.goSlice($.fieldPart($.unsafePointer($.pointedPart<G>(g), __goscriptStatic21()), "B"), 1, undefined)), __goscriptStatic2())), at($.unsafePointer(g, __goscriptStatic21()))), "uintptr")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("gen str", $.functionValue((): any => {
		let g = new G(false, "", $.arrayValue(["1", "2", "3"]), $.arrayToSlice<string>(["4"]))
		let g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
		return (fmt.Sprint($.interfaceValue((unsafe.Slice!($.indexRef($.fieldPart($.unsafePointer($.pointedPart<G>(g), __goscriptStatic22()), "B"), 1), 2, undefined, __goscriptStatic3()) as $.Slice<string>), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue(again(__goscriptStatic12(), (g$ as G).S), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.basicInterfaceValue($.wideUintSub(at($.unsafePointer(unsafe.SliceData!($.goSlice($.fieldPart($.unsafePointer($.pointedPart<G>(g), __goscriptStatic22()), "B"), 1, undefined)), __goscriptStatic3())), at($.unsafePointer(g, __goscriptStatic22()))), "uintptr")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("gen u8", $.functionValue((): any => {
		let g = new G(false, 0, $.arrayValue(new Uint8Array(3)), new Uint8Array([4, 5]) as $.Slice<number>)
		return ($.interfaceValue(again(__goscriptStatic23(), $.pointerValue<G>(g).S), "[]uint8", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))) as any)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("view then data", $.functionValue((): any => {
		let x = ($.typedSliceOf(Uint32Array, [1, 2]) as $.Slice<number>)
		let v = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(x!, 0) as any), __goscriptStatic10(), __goscriptStatic2()), 8, "byte") as $.Slice<number>)
		let p = unsafe.SliceData!($.goSlice(v, 4, undefined))
		p!.value = 7
		return (fmt.Sprint($.interfaceValue(x, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32"))), $.basicInterfaceValue($.wideUintSub(at($.unsafePointer(p, __goscriptStatic10())), at($.unsafePointer($.indexRef(x!, 0), __goscriptStatic2()))), "uintptr")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("view struct then data", $.functionValue((): any => {
		let x = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		let v = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(x!, 0) as any), __goscriptStatic7()), 4, "int32") as $.Slice<number>)
		let p = unsafe.SliceData!($.goSlice(v, 2, undefined))
		p!.value = 7
		return (fmt.Sprint($.interfaceValue(x, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.interfaceValue(v, "[]int32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32")))) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("view struct slice", $.functionValue((): any => {
		let x = $.arrayToSlice<P>([new P(true, 1, 2), new P(true, 3, 4)])
		let v = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(x!, 0) as any), __goscriptStatic7()), 4, "int32") as $.Slice<number>)
		let w = (unsafe.Slice!($.unsafeByteView<P | $.VarRef<P> | null>((unsafe.SliceData!(v) as any), P, __goscriptStatic7()), 2) as $.Slice<P>)
		$.plainSliceIndex(w!, 1).Y = 8
		return (fmt.Sprint($.interfaceValue(x, "[]main.P", /* @__PURE__ */ $.sliceType("main.P")), $.structInterfaceValue(($.plainSliceIndex(w!, 0)).clone(), "main.P", "main.P")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("view string", $.functionValue((): any => {
		let x = $.arrayToSlice<P>([new P(true, 25185, 2)])
		return unsafe.String!($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(x!, 0) as any), __goscriptStatic10()), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("ptr array of slicedata", $.functionValue((): any => {
		let s = ($.typedSliceOf(Uint32Array, [1, 2, 3]) as $.Slice<number>)
		let a = $.unsafeByteView<$.VarRef<number[]> | null>((unsafe.SliceData!(s) as any), __goscriptStatic24(), __goscriptStatic2())
		$.pointerValue<number[]>(a)[1] = 7
		return $.interfaceValue(s, "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("ptr array of slicedata str", $.functionValue((): any => {
		let s = $.arrayToSlice<string>(["1", "2"])
		let a = $.unsafeByteView<$.VarRef<string[]> | null>((unsafe.SliceData!(s) as any), __goscriptStatic25(), __goscriptStatic3())
		$.pointerValue<string[]>(a)[1] = "7"
		return $.interfaceValue(s, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 6))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2), 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int64" })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 8, align: 1, kind: "array", length: 8, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "int32" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "int32" } })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.P", zero: () => new P(true) }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({ size: 8, align: 8, kind: "reference", reference: "pointer" })
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string", "main.MyStr"), zero: () => "" }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({ size: 3, align: 1, kind: "array", length: 3, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } })
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({ size: 24, align: 8, kind: "reference", reference: "slice" })
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({ size: 40, align: 8, kind: "struct", create: () => new G(), fields: [{ key: "A", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }, { key: "B", offset: 4, layout: { size: 12, align: 4, kind: "array", length: 3, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } } }, { key: "S", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }] })
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({ size: 88, align: 8, kind: "struct", create: () => new G(), fields: [{ key: "A", offset: 0, layout: { size: 16, align: 8, kind: "reference", reference: "string" } }, { key: "B", offset: 16, layout: { size: 48, align: 8, kind: "array", length: 3, element: { size: 16, align: 8, kind: "reference", reference: "string" } } }, { key: "S", offset: 64, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }] })
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({ size: 12, align: 4, kind: "array", length: 3, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({ size: 32, align: 8, kind: "array", length: 2, element: { size: 16, align: 8, kind: "reference", reference: "string" } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
