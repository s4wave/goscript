// Generated file based on sync_atomic_ops.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as sync from "@goscript/sync/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/math/index.js"
import "@goscript/unsafe/index.js"

export class P {
	public declare A: number

	public declare B: number

	constructor(__goscriptValue?: boolean, A$?: number, B$?: number) {
		this.A = A$ ?? 0
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.A, this.B)
	}

	public __goscriptAssign(source: P): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("int") }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class T {
	public declare n: bigint

	public declare i: atomic.Int32

	public declare u: atomic.Uint64

	public declare p: atomic.Pointer<P>

	public declare v: atomic.Value

	public declare b: atomic.Bool

	public declare ip: atomic.Uintptr

	constructor(__goscriptValue?: boolean, n$?: bigint, i$?: atomic.Int32, u$?: atomic.Uint64, p$?: atomic.Pointer<P>, v$?: atomic.Value, b$?: atomic.Bool, ip$?: atomic.Uintptr) {
		this.n = n$ ?? 0n
		this.i = i$ ?? $.markAsStructValue(new atomic.Int32())
		this.u = u$ ?? $.markAsStructValue(new atomic.Uint64())
		this.p = p$ ?? $.markAsStructValue(new atomic.Pointer<P>())
		this.v = v$ ?? $.markAsStructValue(new atomic.Value())
		this.b = b$ ?? $.markAsStructValue(new atomic.Bool())
		this.ip = ip$ ?? $.markAsStructValue(new atomic.Uintptr())
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): T {
		return new T(true, this.n, $.markAsStructValue($.cloneStructValue(this.i)), $.markAsStructValue($.cloneStructValue(this.u)), $.markAsStructValue($.cloneStructValue(this.p)), $.markAsStructValue($.cloneStructValue(this.v)), $.markAsStructValue($.cloneStructValue(this.b)), $.markAsStructValue($.cloneStructValue(this.ip)))
	}

	public __goscriptAssign(source: T): this {
		this.n = source.n
		$.assignStruct(this.i, source.i)
		$.assignStruct(this.u, source.u)
		$.assignStruct(this.p, source.p)
		$.assignStruct(this.v, source.v)
		$.assignStruct(this.b, source.b)
		$.assignStruct(this.ip, source.ip)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.T",
		() => new T(),
		[],
		T,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int64") }, { name: "i", key: "i", type: __goscriptStatic0(), goSize: [4, 4] }, { name: "u", key: "u", type: __goscriptStatic1(), goSize: [8, 8] }, { name: "p", key: "p", type: "atomic.Pointer", goSize: [8, 8] }, { name: "v", key: "v", type: __goscriptStatic2(), goSize: [16, 8] }, { name: "b", key: "b", type: __goscriptStatic3(), goSize: [4, 4] }, { name: "ip", key: "ip", type: __goscriptStatic4(), goSize: [8, 8] }]
	)
}

export function _try(name: string, f: (() => void) | null): void {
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
		f!()
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export function testFuncs(): void {
	let i32 = $.varRef(2147483647)
	let u32 = $.varRef(4294967295)
	let i64 = $.varRef(9223372036854775807n)
	let u64 = $.varRef(18446744073709551615n)
	let up = $.varRef(4294967295)
	fmt.Println($.basicInterfaceValue(atomic.AddInt32(i32, 1), "int32"), $.basicInterfaceValue(atomic.AddUint32(u32, 2), "uint32"), $.basicInterfaceValue(atomic.AddInt64(i64, 1n), "int64"), $.basicInterfaceValue(atomic.AddUint64(u64, 2n), "uint64"), $.basicInterfaceValue(atomic.AddUintptr(up, 2), "uintptr"))
	fmt.Println($.basicInterfaceValue(atomic.AddUint32(u32, 4294967295), "uint32"), $.basicInterfaceValue(atomic.AddUint64(u64, 18446744073709551611n), "uint64"), $.basicInterfaceValue(atomic.AddUintptr(up, $.uint("18446744073709551615", 64)), "uintptr"))
	fmt.Println($.basicInterfaceValue(up.value, "uintptr"))
	fmt.Println($.basicInterfaceValue(atomic.AddInt32(i32, -1), "int32"), $.basicInterfaceValue(atomic.AddInt64(i64, -9223372036854775808n), "int64"))
	fmt.Println($.basicInterfaceValue(atomic.AndInt32(i32, -16), "int32"))
	fmt.Println($.basicInterfaceValue(i32.value, "int32"))
	fmt.Println($.basicInterfaceValue(atomic.OrInt32(i32, -8), "int32"))
	fmt.Println($.basicInterfaceValue(i32.value, "int32"))
	fmt.Println($.basicInterfaceValue(atomic.AndUint32(u32, 0xf0f0f0f0), "uint32"))
	fmt.Println($.basicInterfaceValue(u32.value, "uint32"))
	fmt.Println($.basicInterfaceValue(atomic.OrUint32(u32, 2147483648), "uint32"))
	fmt.Println($.basicInterfaceValue(u32.value, "uint32"))
	let __goscriptAssign0_0: number = 0xffffffff
	let __goscriptAssign0_1: bigint = 9223372036854775813n
	let __goscriptAssign0_2: number = 1099511627783
	u32.value = __goscriptAssign0_0
	u64.value = __goscriptAssign0_1
	up.value = __goscriptAssign0_2
	fmt.Println($.basicInterfaceValue(atomic.AndUint32(u32, 0x80000001), "uint32"))
	fmt.Println($.basicInterfaceValue(u32.value, "uint32"))
	fmt.Println($.basicInterfaceValue(atomic.OrUint32(u32, 0x40000000), "uint32"))
	fmt.Println($.basicInterfaceValue(u32.value, "uint32"))
	fmt.Println($.basicInterfaceValue(atomic.AndUint64(u64, 9223372036854775812n), "uint64"))
	fmt.Println($.basicInterfaceValue(u64.value, "uint64"))
	fmt.Println($.basicInterfaceValue(atomic.OrUint64(u64, 4611686018427387904n), "uint64"))
	fmt.Println($.basicInterfaceValue(u64.value, "uint64"))
	fmt.Println($.basicInterfaceValue(atomic.AndInt64(i64, -1n), "int64"))
	fmt.Println($.basicInterfaceValue(i64.value, "int64"))
	fmt.Println($.basicInterfaceValue(atomic.OrInt64(i64, -9223372036854775808n), "int64"))
	fmt.Println($.basicInterfaceValue(i64.value, "int64"))
	fmt.Println($.basicInterfaceValue(atomic.AndUintptr(up, 1099511627779), "uintptr"))
	fmt.Println($.basicInterfaceValue(up.value, "uintptr"))
	fmt.Println($.basicInterfaceValue(atomic.OrUintptr(up, 8589934592), "uintptr"))
	fmt.Println($.basicInterfaceValue(up.value, "uintptr"))
	fmt.Println(atomic.CompareAndSwapInt32(i32, i32.value, -9))
	fmt.Println($.basicInterfaceValue(i32.value, "int32"))
	fmt.Println(atomic.CompareAndSwapInt32(i32, 0, 1), atomic.CompareAndSwapUint32(u32, u32.value, 2147483648))
	fmt.Println($.basicInterfaceValue(u32.value, "uint32"))
	fmt.Println(atomic.CompareAndSwapInt64(i64, i64.value, -9n))
	fmt.Println($.basicInterfaceValue(i64.value, "int64"))
	fmt.Println(atomic.CompareAndSwapUint64(u64, u64.value, 9223372036854775808n))
	fmt.Println($.basicInterfaceValue(u64.value, "uint64"))
	fmt.Println(atomic.CompareAndSwapUintptr(up, up.value, 1125899906842624))
	fmt.Println($.basicInterfaceValue(up.value, "uintptr"))
	fmt.Println($.basicInterfaceValue(atomic.SwapInt32(i32, 4), "int32"), $.basicInterfaceValue(atomic.SwapUint32(u32, 5), "uint32"), $.basicInterfaceValue(atomic.SwapInt64(i64, 6n), "int64"), $.basicInterfaceValue(atomic.SwapUint64(u64, 7n), "uint64"), $.basicInterfaceValue(atomic.SwapUintptr(up, 8), "uintptr"))
	fmt.Println($.basicInterfaceValue(atomic.LoadInt32(i32), "int32"), $.basicInterfaceValue(atomic.LoadUint32(u32), "uint32"), $.basicInterfaceValue(atomic.LoadInt64(i64), "int64"), $.basicInterfaceValue(atomic.LoadUint64(u64), "uint64"), $.basicInterfaceValue(atomic.LoadUintptr(up), "uintptr"))
	atomic.StoreInt32(i32, -1)
	atomic.StoreUint32(u32, 2147483648)
	atomic.StoreInt64(i64, -9223372036854775808n)
	atomic.StoreUint64(u64, 9223372036854775808n)
	atomic.StoreUintptr(up, $.uint("9223372036854775808", 64))
	fmt.Println($.basicInterfaceValue(i32.value, "int32"), $.basicInterfaceValue(u32.value, "uint32"), $.basicInterfaceValue(i64.value, "int64"), $.basicInterfaceValue(u64.value, "uint64"), $.basicInterfaceValue(up.value, "uintptr"))
	let x = new T()
	let x$: T = x == null ? $.pointerTarget<T>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<T>(x)
	atomic.AddInt64($.fieldRef($.unsafePointer($.pointedPart<T>(x), __goscriptStatic5()), "n"), 5n)
	let arr = ($.typedSliceOf(Int32Array, [1, 2]) as $.Slice<number>)
	atomic.AddInt32($.indexRef(arr!, 1), 5)
	fmt.Println($.basicInterfaceValue((x$ as T).n, "int64"), $.interfaceValue(arr, "[]int32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32"))))
	let np: $.VarRef<number> | null = null! as $.VarRef<number> | null
	_try("nil", $.functionValue(() => {
		atomic.AddInt32(np, 1)
	}, __goscriptStatic6()))
	let a = $.varRef(1)
	let ptr = $.varRef($.unsafePointer(a, __goscriptStatic7()))
	let b = $.varRef(2)
	fmt.Println($.basicInterfaceValue($.unsafeByteView<$.VarRef<number> | null>(atomic.LoadPointer(ptr), __goscriptStatic7())!.value, "int"), atomic.CompareAndSwapPointer(ptr, $.unsafePointer(a, __goscriptStatic7()), $.unsafePointer(b, __goscriptStatic7())), $.basicInterfaceValue($.unsafeByteView<$.VarRef<number> | null>(ptr.value, __goscriptStatic7())!.value, "int"))
	fmt.Println($.basicInterfaceValue($.unsafeByteView<$.VarRef<number> | null>(atomic.SwapPointer(ptr, $.unsafePointer(a, __goscriptStatic7())), __goscriptStatic7())!.value, "int"), $.basicInterfaceValue($.unsafeByteView<$.VarRef<number> | null>(ptr.value, __goscriptStatic7())!.value, "int"))
	atomic.StorePointer(ptr, null)
	fmt.Println(ptr.value == null)
}

export function testTypes(): void {
	let x: T = new T(true)
	fmt.Println($.basicInterfaceValue(x.i.Load(), "int32"), $.basicInterfaceValue(x.u.Load(), "uint64"), x.p.Load() == null, x.v.Load() == null, x.b.Load(), $.basicInterfaceValue(x.ip.Load(), "uintptr"))
	fmt.Println($.basicInterfaceValue(x.i.Add(2147483647), "int32"), $.basicInterfaceValue(x.i.Add(1), "int32"), $.basicInterfaceValue(x.i.And(-1), "int32"), $.basicInterfaceValue(x.i.Or(1), "int32"), $.basicInterfaceValue(x.i.Load(), "int32"), $.basicInterfaceValue(x.i.Swap(3), "int32"), x.i.CompareAndSwap(3, 4), x.i.CompareAndSwap(3, 5), $.basicInterfaceValue(x.i.Load(), "int32"))
	fmt.Println($.basicInterfaceValue(x.u.Add(18446744073709551615n), "uint64"), $.basicInterfaceValue(x.u.Add(2n), "uint64"), $.basicInterfaceValue(x.u.Or(9223372036854775808n), "uint64"), $.basicInterfaceValue(x.u.And(9223372036854775808n), "uint64"), $.basicInterfaceValue(x.u.Load(), "uint64"), $.basicInterfaceValue(x.u.Swap(1n), "uint64"), x.u.CompareAndSwap(1n, 2n), $.basicInterfaceValue(x.u.Load(), "uint64"))
	fmt.Println($.basicInterfaceValue(x.ip.Add(4294967295), "uintptr"), $.basicInterfaceValue(x.ip.Add(3), "uintptr"), $.basicInterfaceValue(x.ip.Or(35184372088832), "uintptr"), $.basicInterfaceValue(x.ip.And(35184372088834), "uintptr"), $.basicInterfaceValue(x.ip.Load(), "uintptr"), $.basicInterfaceValue(x.ip.Swap(1), "uintptr"), x.ip.CompareAndSwap(1, 1099511627776), $.basicInterfaceValue(x.ip.Load(), "uintptr"))
	let i64 = $.varRef($.markAsStructValue(new atomic.Int64()))
	fmt.Println($.basicInterfaceValue(i64.value.Add(9223372036854775807n), "int64"), $.basicInterfaceValue(i64.value.Add(1n), "int64"), $.basicInterfaceValue(i64.value.And(-2n), "int64"), $.basicInterfaceValue(i64.value.Or(3n), "int64"), $.basicInterfaceValue(i64.value.Load(), "int64"), $.basicInterfaceValue(i64.value.Swap(-1n), "int64"), i64.value.CompareAndSwap(-1n, 7n), $.basicInterfaceValue(i64.value.Load(), "int64"))
	let u32 = $.varRef($.markAsStructValue(new atomic.Uint32()))
	fmt.Println($.basicInterfaceValue(u32.value.Add(4294967295), "uint32"), $.basicInterfaceValue(u32.value.Add(2), "uint32"), $.basicInterfaceValue(u32.value.Or(2147483648), "uint32"), $.basicInterfaceValue(u32.value.And(2147483648), "uint32"), $.basicInterfaceValue(u32.value.Load(), "uint32"), $.basicInterfaceValue(u32.value.Swap(9), "uint32"), u32.value.CompareAndSwap(9, 2147483648), $.basicInterfaceValue(u32.value.Load(), "uint32"))
	fmt.Println(x.b.Swap(true), x.b.Load(), x.b.CompareAndSwap(true, false), x.b.CompareAndSwap(true, false), x.b.Load())
	x.b.Store(true)
	let p = new P(false, 1, 2)
	let q = new P(false, 1, 2)
	x.p.Store(p)
	fmt.Println($.pointerEqual(x.p.Load(), p), $.pointerEqual(x.p.Load(), q), x.p.CompareAndSwap(q, p), x.p.CompareAndSwap(p, q), $.pointerEqual(x.p.Load(), q), $.pointerEqual(x.p.Swap(null), q), x.p.Load() == null)
	x.p.Store(p)
	$.pointerValue<P>(x.p.Load()).A = 7
	fmt.Println($.structInterfaceValue(($.pointerValue<P>(p)).clone(), "main.P", "main.P"), x.p.CompareAndSwap(p, null), x.p.CompareAndSwap(null, q), $.structInterfaceValue(($.pointerValue<P>(x.p.Load())).clone(), "main.P", "main.P"))
	let pi: $.VarRef<atomic.Pointer<number>> = $.varRef($.markAsStructValue(new atomic.Pointer<number>()))
	let n = $.varRef(5)
	pi.value.Store(n)
	pi.value.Load()!.value++
	fmt.Println($.basicInterfaceValue(n.value, "int"), $.pointerEqual(pi.value.Load(), n), pi.value.CompareAndSwap(n, null), pi.value.Load() == null)
	let ps: $.VarRef<atomic.Pointer<$.Slice<string>>> = $.varRef($.markAsStructValue(new atomic.Pointer<$.Slice<string>>()))
	let s: $.VarRef<$.Slice<string>> = $.varRef($.arrayToSlice<string>(["a"]))
	ps.value.Store(s)
	ps.value.Load()!.value = $.appendOne($.pointerValue<$.Slice<string>>(ps.value.Load()), "b")
	fmt.Println($.interfaceValue(s.value, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.basicInterfaceValue($.sliceLen($.pointerValue<$.Slice<string>>(ps.value.Load())), "int"))
	let pm: $.VarRef<atomic.Pointer<globalThis.Map<string, number> | null>> = $.varRef($.markAsStructValue(new atomic.Pointer<globalThis.Map<string, number> | null>()))
	let m: $.VarRef<globalThis.Map<string, number> | null> = $.varRef($.makeMap<string, number>([["a", 1]]))
	pm.value.Store(m)
	$.mapSet(($.pointerValue<globalThis.Map<string, number> | null>(pm.value.Load())), "b", 2)
	fmt.Println($.interfaceValue(m.value, "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	let np: atomic.Int32 | $.VarRef<atomic.Int32> | null = null! as atomic.Int32 | $.VarRef<atomic.Int32> | null
	_try("nilm", $.functionValue(() => {
		void (np !== null && (np as any).__isVarRef !== true && (np as any).__goValue === undefined ? ((np as any) as atomic.Int32).Add(1) : atomic.Int32.prototype.Add.call($.pointerValue<atomic.Int32>(np), 1))
	}, __goscriptStatic6()))
	let arr = $.makeSlice<atomic.Int64>(3, undefined, undefined, () => $.markAsStructValue(new atomic.Int64()))
	$.plainSliceIndex(arr!, 1).Add(4n)
	fmt.Println($.basicInterfaceValue($.plainSliceIndex(arr!, 1).Load(), "int64"), $.basicInterfaceValue($.plainSliceIndex(arr!, 0).Load(), "int64"))
	let mp = $.makeMap<string, atomic.Int64 | $.VarRef<atomic.Int64> | null>([["a", new atomic.Int64()]])
	atomic.Int64.prototype.Add.call($.pointerValue<atomic.Int64>($.mapGet<string, atomic.Int64 | $.VarRef<atomic.Int64> | null, atomic.Int64 | $.VarRef<atomic.Int64> | null>(mp, "a", null)[0]), 3n)
	fmt.Println($.basicInterfaceValue(atomic.Int64.prototype.Load.call($.pointerValue<atomic.Int64>($.mapGet<string, atomic.Int64 | $.VarRef<atomic.Int64> | null, atomic.Int64 | $.VarRef<atomic.Int64> | null>(mp, "a", null)[0])), "int64"))
	let tp = new T()
	let tp$: T = tp == null ? $.pointerTarget<T>(tp) : (tp as any).__isVarRef === true ? (tp as any).value : (tp as any).__goValue === undefined ? (tp as any) : $.pointerTarget<T>(tp)
	void (tp$ as T).i.Store(5)
	let f: ((delta: number) => number | globalThis.Promise<number>) | null = $.functionValue(((__receiver) => (delta: number) => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as atomic.Int32).Add(delta) : atomic.Int32.prototype.Add.call($.pointerValue<atomic.Int32>(__receiver), delta)))($.fieldRef($.unsafePointer($.pointedPart<T>(tp), __goscriptStatic5()), "i")), __goscriptStatic12(), "sync/atomic.(*Int32).Add-fm")
	f!(3)
	fmt.Println($.basicInterfaceValue((tp$ as T).i.Load(), "int32"))
}

export function testValue(): void {
	let v = $.varRef($.markAsStructValue(new atomic.Value()))
	fmt.Println(v.value.Load())
	_try("cas nil new", $.functionValue(() => {
		v.value.CompareAndSwap(null, null)
	}, __goscriptStatic6()))
	_try("store nil", $.functionValue(() => {
		v.value.Store(null)
	}, __goscriptStatic6()))
	_try("swap nil", $.functionValue(() => {
		v.value.Swap(null)
	}, __goscriptStatic6()))
	fmt.Println(v.value.Swap($.basicInterfaceValue(1, "int")), v.value.Load())
	_try("store type", $.functionValue(() => {
		v.value.Store("a")
	}, __goscriptStatic6()))
	_try("swap type", $.functionValue(() => {
		v.value.Swap($.basicInterfaceValue(1n, "int64"))
	}, __goscriptStatic6()))
	_try("cas type", $.functionValue(() => {
		v.value.CompareAndSwap($.basicInterfaceValue(1, "int"), "b")
	}, __goscriptStatic6()))
	_try("cas old type", $.functionValue(() => {
		fmt.Println(v.value.CompareAndSwap("a", $.basicInterfaceValue(2, "int")))
	}, __goscriptStatic6()))
	fmt.Println(v.value.CompareAndSwap($.basicInterfaceValue(2, "int"), $.basicInterfaceValue(3, "int")), v.value.CompareAndSwap($.basicInterfaceValue(1, "int"), $.basicInterfaceValue(3, "int")), v.value.Load())
	let w = $.varRef($.markAsStructValue(new atomic.Value()))
	w.value.Store($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	_try("cas uncomparable", $.functionValue(() => {
		w.value.CompareAndSwap($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.arrayToSlice<number>([2]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	}, __goscriptStatic6()))
	w.value.Store($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
	fmt.Println($.mustTypeAssert<$.Slice<number>>(w.value.Load(), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))) == null)
	let z = $.varRef($.markAsStructValue(new atomic.Value()))
	z.value.Store($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"))
	fmt.Println(z.value.CompareAndSwap($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"), $.structInterfaceValue(new P(true, 3, 4), "main.P", "main.P")), z.value.Load(), z.value.CompareAndSwap($.structInterfaceValue(new P(true, 1, 2), "main.P", "main.P"), $.structInterfaceValue(new P(true), "main.P", "main.P")))
	_try("ptr type", $.functionValue(() => {
		z.value.Store($.interfaceValue(new P(), "*main.P", /* @__PURE__ */ $.pointerType("main.P")))
	}, __goscriptStatic6()))
	let y = $.varRef($.markAsStructValue(new atomic.Value()))
	fmt.Println(y.value.CompareAndSwap(null, "x"), y.value.Load(), y.value.CompareAndSwap(null, "z"), y.value.Load())
	let e = $.varRef($.markAsStructValue(new atomic.Value()))
	e.value.Store($.interfaceValue($.makeMap<string, number>([["a", 1]]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	$.mapSet($.mustTypeAssert<globalThis.Map<string, number> | null>(e.value.Load(), /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))), "b", 2)
	fmt.Println(e.value.Load())
	let fn = $.varRef($.markAsStructValue(new atomic.Value()))
	fn.value.Store($.interfaceValue($.functionValue((): number => {
		return 4
	}, __goscriptStatic13()), "func() int", ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))
	fmt.Println($.basicInterfaceValue(($.mustTypeAssert<(() => number | globalThis.Promise<number>) | null>(fn.value.Load(), ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))!() as number), "int"))
	type my = number
	_try("named", $.functionValue(() => {
		v.value.Store($.namedValueInterfaceValue<any>(1, "main.my", {}, /* @__PURE__ */ $.basicType("int", "main.my")))
	}, __goscriptStatic6()))
	let ev = $.varRef($.markAsStructValue(new atomic.Value()))
	ev.value.Store((fmt.Errorf("a") as any))
	_try("err", $.functionValue(() => {
		ev.value.Store((null as any))
	}, __goscriptStatic6()))
}

export async function testConc(): globalThis.Promise<void> {
	let wg = $.varRef($.markAsStructValue(new sync.WaitGroup()))
	let n = $.varRef($.markAsStructValue(new atomic.Int64()))
	let c = $.varRef(0)
	for (let i = 0; i < 50; i++) {
		wg.value.Add(1)
		$.go(async () => {
			using __defer = new $.DisposableStack()
			__defer.defer(() => { wg.value.Done() })
			while (true) {
				let o = atomic.LoadInt32(c)
				if (atomic.CompareAndSwapInt32(c, o, $.int(((o + 1) | 0), 32))) {
					break
				}
				await runtime.Gosched()
			}
			n.value.Add($.int64(i))
		})
	}
	await wg.value.Wait()
	fmt.Println($.basicInterfaceValue(n.value.Load(), "int64"), $.basicInterfaceValue(c.value, "int32"))
	let once = $.varRef($.markAsStructValue(new atomic.Bool()))
	let hits = 0
	for (let __rangeIndex = 0; __rangeIndex < 3; __rangeIndex++) {
		if (once.value.CompareAndSwap(false, true)) {
			hits++
		}
	}
	fmt.Println($.basicInterfaceValue(hits, "int"))
}

export async function main(): globalThis.Promise<void> {
	testFuncs()
	testTypes()
	testValue()
	await testConc()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("atomic.Int32", "atomic.Int32", () => [$.methodSignature("Add", [["delta", /* @__PURE__ */ $.basicType("int32")]], [["new", /* @__PURE__ */ $.basicType("int32")]], true), $.methodSignature("And", [["mask", /* @__PURE__ */ $.basicType("int32")]], [["old", /* @__PURE__ */ $.basicType("int32")]], true), $.methodSignature("CompareAndSwap", [["old", /* @__PURE__ */ $.basicType("int32")], ["new", /* @__PURE__ */ $.basicType("int32")]], [["swapped", /* @__PURE__ */ $.basicType("bool")]], true), $.methodSignature("Load", [], [/* @__PURE__ */ $.basicType("int32")], true), $.methodSignature("Or", [["mask", /* @__PURE__ */ $.basicType("int32")]], [["old", /* @__PURE__ */ $.basicType("int32")]], true), $.methodSignature("Store", [["val", /* @__PURE__ */ $.basicType("int32")]], [], true), $.methodSignature("Swap", [["new", /* @__PURE__ */ $.basicType("int32")]], [["old", /* @__PURE__ */ $.basicType("int32")]], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("atomic.Uint64", "atomic.Uint64", () => [$.methodSignature("Add", [["delta", /* @__PURE__ */ $.basicType("uint64")]], [["new", /* @__PURE__ */ $.basicType("uint64")]], true), $.methodSignature("And", [["mask", /* @__PURE__ */ $.basicType("uint64")]], [["old", /* @__PURE__ */ $.basicType("uint64")]], true), $.methodSignature("CompareAndSwap", [["old", /* @__PURE__ */ $.basicType("uint64")], ["new", /* @__PURE__ */ $.basicType("uint64")]], [["swapped", /* @__PURE__ */ $.basicType("bool")]], true), $.methodSignature("Load", [], [/* @__PURE__ */ $.basicType("uint64")], true), $.methodSignature("Or", [["mask", /* @__PURE__ */ $.basicType("uint64")]], [["old", /* @__PURE__ */ $.basicType("uint64")]], true), $.methodSignature("Store", [["val", /* @__PURE__ */ $.basicType("uint64")]], [], true), $.methodSignature("Swap", [["new", /* @__PURE__ */ $.basicType("uint64")]], [["old", /* @__PURE__ */ $.basicType("uint64")]], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("atomic.Value", "atomic.Value", () => [$.methodSignature("CompareAndSwap", [["old", { kind: $.TypeKind.Interface, methods: [] }], ["new", { kind: $.TypeKind.Interface, methods: [] }]], [["swapped", /* @__PURE__ */ $.basicType("bool")]], true), $.methodSignature("Load", [], [["val", { kind: $.TypeKind.Interface, methods: [] }]], true), $.methodSignature("Store", [["val", { kind: $.TypeKind.Interface, methods: [] }]], [], true), $.methodSignature("Swap", [["new", { kind: $.TypeKind.Interface, methods: [] }]], [["old", { kind: $.TypeKind.Interface, methods: [] }]], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods("atomic.Bool", "atomic.Bool", () => [$.methodSignature("CompareAndSwap", [["old", /* @__PURE__ */ $.basicType("bool")], ["new", /* @__PURE__ */ $.basicType("bool")]], [["swapped", /* @__PURE__ */ $.basicType("bool")]], true), $.methodSignature("Load", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Store", [["val", /* @__PURE__ */ $.basicType("bool")]], [], true), $.methodSignature("Swap", [["new", /* @__PURE__ */ $.basicType("bool")]], [["old", /* @__PURE__ */ $.basicType("bool")]], true)]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods("atomic.Uintptr", "atomic.Uintptr", () => [$.methodSignature("Add", [["delta", /* @__PURE__ */ $.basicType("uintptr")]], [["new", /* @__PURE__ */ $.basicType("uintptr")]], true), $.methodSignature("And", [["mask", /* @__PURE__ */ $.basicType("uintptr")]], [["old", /* @__PURE__ */ $.basicType("uintptr")]], true), $.methodSignature("CompareAndSwap", [["old", /* @__PURE__ */ $.basicType("uintptr")], ["new", /* @__PURE__ */ $.basicType("uintptr")]], [["swapped", /* @__PURE__ */ $.basicType("bool")]], true), $.methodSignature("Load", [], [/* @__PURE__ */ $.basicType("uintptr")], true), $.methodSignature("Or", [["mask", /* @__PURE__ */ $.basicType("uintptr")]], [["old", /* @__PURE__ */ $.basicType("uintptr")]], true), $.methodSignature("Store", [["val", /* @__PURE__ */ $.basicType("uintptr")]], [], true), $.methodSignature("Swap", [["new", /* @__PURE__ */ $.basicType("uintptr")]], [["old", /* @__PURE__ */ $.basicType("uintptr")]], true)]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 64, align: 8, kind: "struct", create: () => new T(), fields: [{ key: "n", offset: 0, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "i", offset: 8, layout: { size: 4, align: 4, kind: "reference", reference: "sync/atomic.Int32" } }, { key: "u", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "sync/atomic.Uint64" } }, { key: "p", offset: 24, layout: { size: 8, align: 8, kind: "reference", reference: "sync/atomic.Pointer" } }, { key: "v", offset: 32, layout: { size: 16, align: 8, kind: "reference", reference: "sync/atomic.Value" } }, { key: "b", offset: 48, layout: { size: 4, align: 4, kind: "reference", reference: "sync/atomic.Bool" } }, { key: "ip", offset: 56, layout: { size: 8, align: 8, kind: "reference", reference: "sync/atomic.Uintptr" } }] })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.P", zero: () => new P(true) }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")), zero: () => null }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int32")], results: [/* @__PURE__ */ $.basicType("int32")] } as $.FunctionTypeInfo))
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
