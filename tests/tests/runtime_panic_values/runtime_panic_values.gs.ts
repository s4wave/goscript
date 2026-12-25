// Generated file based on runtime_panic_values.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as strings from "@goscript/strings/index.js"
import "@goscript/runtime/index.js"

export type closer = {
	Close(): void
}

$.registerInterfaceType(
	"main.closer",
	null,
	() => [{ name: "Close", args: [], returns: [] }]
);

export class T {
	public declare a: number[]

	public declare m: globalThis.Map<string, number> | null

	public declare p: $.VarRef<number> | null

	public declare s: $.Slice<number>

	constructor(__goscriptValue?: boolean, a$?: number[], m$?: globalThis.Map<string, number> | null, p$?: $.VarRef<number> | null, s$?: $.Slice<number>) {
		this.a = a$ ?? $.arrayValue(globalThis.Array.from({ length: 3 }, () => 0))
		this.m = m$ ?? (null! as globalThis.Map<string, number> | null)
		this.p = p$ ?? (null! as $.VarRef<number> | null)
		this.s = s$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): T {
		return new T(true, $.cloneArrayValue(this.a, __goscriptStatic0()), this.m, this.p, this.s)
	}

	public __goscriptAssign(source: T): this {
		this.a = $.assignFieldValue(this.a, source.a, __goscriptStatic0())
		this.m = source.m
		this.p = source.p
		this.s = source.s
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.T",
		() => new T(),
		[],
		T,
		() => [{ name: "a", key: "a", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3) }, { name: "m", key: "m", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")) }, { name: "p", key: "p", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }, { name: "s", key: "s", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export class named {
	public declare name: string

	constructor(__goscriptValue?: boolean, name$?: string) {
		this.name = name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): named {
		return new named(true, this.name)
	}

	public __goscriptAssign(source: named): this {
		this.name = source.name
		return this
	}

	public Close(): void {
		const n = this;
		fmt.Println(n.name)
	}

	static __typeInfo = $.registerStructType(
		"main.named",
		() => new named(),
		() => [{ name: "Close", args: [], returns: [] }],
		named,
		() => [{ name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					let [, isRt] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
					fmt.Printf("%s: panic %v rt=%v\n", name, r, isRt)
				}
			}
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

export function idx(i: number): number {
	return i
}

export async function main(): globalThis.Promise<void> {
	let arr: number[] = $.arrayValue(globalThis.Array.from({ length: 3 }, () => 0))
	let s = $.arrayToSlice<number>([1, 2, 3])
	let np: T | $.VarRef<T> | null = null! as T | $.VarRef<T> | null
	let ni: any = null! as any
	let e: any = "str"
	let z = 0
	await _try("idx", $.functionValue(() => {
		$.plainSliceIndex(s!, idx(3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("idxneg", $.functionValue(() => {
		$.plainSliceIndex(s!, idx(-1))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("arr", $.functionValue(() => {
		arr[$.checkArrayIndex(idx(5), 3)]
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("arrset", $.functionValue(() => {
		arr[$.checkArrayIndex(idx(5), 3)] = 1
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("slice1", $.functionValue(() => {
		$.goSlice(s, idx(2), idx(1))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("slice2", $.functionValue(() => {
		$.goSlice(s, undefined, idx(9))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("slice3", $.functionValue(() => {
		$.goSlice(s, idx(9), undefined)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("slice4", $.functionValue(() => {
		$.goSlice(s, 1, 2, idx(9))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("slice5", $.functionValue(() => {
		$.goSlice(s, idx(3), 2, 3)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("str", $.functionValue(() => {
		$.indexByteString("\x61\x62\x63", idx(3))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("strslice", $.functionValue(() => {
		$.sliceStringOrBytes("abc", idx(4), undefined)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("strslice2", $.functionValue(() => {
		$.sliceStringOrBytes("abc", idx(2), idx(1))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("nilptr", $.functionValue(() => {
		$.pointerValue<T>(np).a
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("nilptrset", $.functionValue(() => {
		$.pointerValue<T>(np).p = null
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("nilif", $.functionValue(async () => {
		void (__goscriptAwait = (ni !== null && (ni as any).__isVarRef !== true && ((ni as any).__goValue === undefined || (ni as any).__goType?.charCodeAt(0) !== 42) ? (ni as any) : $.pointerValue<any>(ni)).M(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("div", $.functionValue(() => {
		$.intQuo(1, z)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("mod", $.functionValue(() => {
		$.intRem(1, z)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("assert", $.functionValue(() => {
		$.mustTypeAssert<number>(e, /* @__PURE__ */ $.basicType("int"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("assert2", $.functionValue(() => {
		$.mustTypeAssert<any>(e, __goscriptStatic1())
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("assertnil", $.functionValue(() => {
		let x: any = null! as any
		$.mustTypeAssert<number>(x, /* @__PURE__ */ $.basicType("int"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("assertnil2", $.functionValue(() => {
		let x: any = null! as any
		$.mustTypeAssert<fmt.Stringer | null>(x, "fmt.Stringer")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("makeneg", $.functionValue(() => {
		$.makeSlice<number>(idx(-1), undefined, "number")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("makecap", $.functionValue(() => {
		$.makeSlice<number>(2, idx(1), "number")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("makechan", $.functionValue(() => {
		$.makeChannel<number>(idx(-1), 0, "both")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("closenil", $.functionValue(() => {
		let c: $.Channel<number> | null = null! as $.Channel<number> | null
		$.closeChannel(c)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("close2", $.functionValue(() => {
		let c = $.makeChannel<number>(0, 0, "both")
		c.close()
		c.close()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("sendclosed", $.functionValue(async () => {
		let c = $.makeChannel<number>(1, 0, "both")
		c.close()
		await $.chanSend(c, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("arrconv", $.functionValue(() => {
		$.sliceToArray<number>(s, 4)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("arrptrconv", $.functionValue(() => {
		$.sliceToArrayPointer<number>(s, 4)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("maphash", $.functionValue(() => {
		let m = $.makeMap<any, number>([])
		$.mapSet(m, $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), 2)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("maphash2", $.functionValue(() => {
		let m = $.makeMap<any, number>([])
		$.mapGet<any, number, number>(m, $.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"))), 0)[0]
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("ifcmp", $.functionValue(() => {
		let a: any = $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
		let b: any = $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
		fmt.Println($.comparableEqual(a, b))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("ifcmp2", $.functionValue(() => {
		let a: any = $.structInterfaceValue(new T(true), "main.T", "main.T")
		let b: any = $.structInterfaceValue(new T(true), "main.T", "main.T")
		fmt.Println($.comparableEqual(a, b))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("ifcmp3", $.functionValue(() => {
		let a: any = $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))
		let b: any = $.basicInterfaceValue(1, "int")
		fmt.Println($.comparableEqual(a, b))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("shift", $.functionValue(() => {
		let n = -1
		$.intShl(1, n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("nilfunc", $.functionValue(async () => {
		let f: (() => void) | null = null! as (() => void) | null
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("clear", $.functionValue(() => {
		let m: globalThis.Map<number, number> | null = null! as globalThis.Map<number, number> | null
		$.clear(m)
		$.deleteMapEntry(m, 1)
		fmt.Println($.basicInterfaceValue($.len(m), "int"), $.basicInterfaceValue($.mapGet<number, number, number>(m, 3, 0)[0], "int"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("custom", $.functionValue(() => {
		$.panic((fmt.Errorf("x %w", (errors.New("y") as any)) as any))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("nilmapstruct", $.functionValue(() => {
		let x: T = new T(true)
		const __goscriptMap0 = x.m
		const __goscriptMapKey0 = "a"
		$.mapSet(__goscriptMap0, __goscriptMapKey0, $.mapGet<string, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0] + 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("repeatneg", $.functionValue(() => {
		strings.Repeat("x", idx(-1))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	let u = 5
	let u64 = 5n
	let up = 1
	fmt.Println($.wideUintSub(0n, u) == $.uint("18446744073709551611", 64), $.basicInterfaceValue($.uint64Sub(0n, u64), "uint64"), $.uint($.wideUintSub(0n, up), 64) == $.uint("18446744073709551615", 64))
	let quad: $.VarRef<number[]> = $.varRef($.arrayValue(globalThis.Array.from({ length: 4 }, () => 0)))
	let bi = 300
	let b = $.uint(bi, 8)
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover())
			})() })
			quad.value[$.checkArrayIndex(b, 4)]++
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover())
			})() })
			let p = quad
			$.pointerValue<number[]>(p)[$.checkArrayIndex(bi, 4)] = 1
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover())
			})() })
			let m = $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => 0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), 2))
			m[$.checkArrayIndex(bi - 299, 2)][$.checkArrayIndex(bi, 2)] = 1
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover(), $.interfaceValue($.cloneArrayValue(quad.value, /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 4)), "[4]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 4)))
			})() })
			let __goscriptAssign0_0: number = 1
			let __goscriptAssign0_1: number = 2
			quad.value[$.checkArrayIndex(bi, 4)] = __goscriptAssign0_0
			quad.value[0] = __goscriptAssign0_1
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				let r = $.recover()
				let [, ok] = $.typeAssertTuple<runtime.TypeAssertionError | $.VarRef<runtime.TypeAssertionError> | null>(r, /* @__PURE__ */ $.pointerType("runtime.TypeAssertionError"))
				fmt.Println(r, ok)
			})() })
			let c: closer | null = null! as closer | null
			$.mustTypeAssert<fmt.Stringer | null>(c, "fmt.Stringer")
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				let r = $.recover()
				let [, ok] = $.typeAssertTuple<runtime.PanicNilError | $.VarRef<runtime.PanicNilError> | null>(r, /* @__PURE__ */ $.pointerType("runtime.PanicNilError"))
				fmt.Println(r, ok)
			})() })
			$.panic(null)
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover())
			})() })
			let c: any = $.structInterfaceValue(new named(true), "main.named", "main.named");
			;((c as any)?.__goType === "*main.named" && (c as any).__goValue === undefined && (c as any).__isTypedNil !== true ? ((c as any) as named | $.VarRef<named> | null) : $.mustTypeAssert<named | $.VarRef<named> | null>(c, /* @__PURE__ */ $.pointerType("main.named")))
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover())
			})() })
			let c: closer | null = $.structInterfaceValue<closer | null>(new named(true), "main.named", "main.named")
			$.mustTypeAssert<any>(c, __goscriptStatic2())
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Foo", args: [], returns: [] }] })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Aaa", args: [], returns: [] }, { name: "Close", args: [], returns: [] }] })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}
