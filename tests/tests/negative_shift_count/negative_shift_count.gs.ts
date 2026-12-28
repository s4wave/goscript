// Generated file based on negative_shift_count.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class flags {
	public declare bits: number

	constructor(__goscriptValue?: boolean, bits$?: number) {
		this.bits = bits$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): flags {
		return new flags(true, this.bits)
	}

	public __goscriptAssign(source: flags): this {
		this.bits = source.bits
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.flags",
		() => new flags(),
		[],
		flags,
		() => [{ name: "bits", key: "bits", type: /* @__PURE__ */ $.basicType("uint8") }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function count(n: number): number {
	calls++
	return n
}

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			{
				let e = $.recover(__goscriptPanic)
				if (e != null) {
					await $.println(name, "panics:", (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>(e, "error")).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
				}
			}
		})() })
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.println(name, "returns")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

export async function signedCounts(n: number): globalThis.Promise<void> {
	let i8 = 1
	let i16 = 1
	let i32 = -64
	let i64 = 1n
	let i = 1
	await _try("int8 <<", $.functionValue(async () => {
		await $.println($.int((n < 32 ? ((i8 << (n < 0 ? $.shiftCount(n) : n)) << 24 >> 24) : 0), 8))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int8 >>", $.functionValue(async () => {
		await $.println($.int((i8 >> (n < 32 ? (n < 0 ? $.shiftCount(n) : n) : 31)), 8))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int16 <<", $.functionValue(async () => {
		await $.println($.int((n < 32 ? ((i16 << (n < 0 ? $.shiftCount(n) : n)) << 16 >> 16) : 0), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int16 >>", $.functionValue(async () => {
		await $.println($.int((i16 >> (n < 32 ? (n < 0 ? $.shiftCount(n) : n) : 31)), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int32 <<", $.functionValue(async () => {
		await $.println($.int((n < 32 ? (i32 << (n < 0 ? $.shiftCount(n) : n)) : 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int32 >>", $.functionValue(async () => {
		await $.println($.int((i32 >> (n < 32 ? (n < 0 ? $.shiftCount(n) : n) : 31)), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int64 <<", $.functionValue(async () => {
		await $.println($.int64Shl(i64, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int64 >>", $.functionValue(async () => {
		await $.println($.int64Shr(i64, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int <<", $.functionValue(async () => {
		await $.println($.intShl(i, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int >>", $.functionValue(async () => {
		await $.println($.intShr(i, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function unsignedValues(n: number): globalThis.Promise<void> {
	let u8 = 200
	let u16 = 1
	let u32 = 1
	let u64 = 1n
	let u = 1
	let p = 1
	await _try("uint8 <<", $.functionValue(async () => {
		await $.println($.uint((n < 32 ? ((u8 << (n < 0 ? $.shiftCount(n) : n)) & 0xff) : 0), 8))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint8 >>", $.functionValue(async () => {
		await $.println($.uint($.uintShr(u8, n, 8), 8))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint16 <<", $.functionValue(async () => {
		await $.println($.uint((n < 32 ? ((u16 << (n < 0 ? $.shiftCount(n) : n)) & 0xffff) : 0), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint16 >>", $.functionValue(async () => {
		await $.println($.uint($.uintShr(u16, n, 16), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint32 <<", $.functionValue(async () => {
		await $.println($.uint((n < 32 ? ((u32 << (n < 0 ? $.shiftCount(n) : n)) >>> 0) : 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint32 >>", $.functionValue(async () => {
		await $.println($.uint($.uintShr(u32, n, 32), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint64 <<", $.functionValue(async () => {
		await $.println($.uint64Shl(u64, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint64 >>", $.functionValue(async () => {
		await $.println($.uint64Shr(u64, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint <<", $.functionValue(async () => {
		await $.println($.wideUintShl(u, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint >>", $.functionValue(async () => {
		await $.println($.wideUintShr(u, n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uintptr <<", $.functionValue(async () => {
		await $.println($.uint($.wideUintShl(p, n), 64))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uintptr >>", $.functionValue(async () => {
		await $.println($.uint($.wideUintShr(p, n), 64))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("one", $.functionValue(async () => {
		await $.println($.int64Bit(n), $.uint64Bit(n))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function countTypes(a: number, b: number, c: number, d: bigint): globalThis.Promise<void> {
	let x = 3
	await _try("int8 count", $.functionValue(async () => {
		await $.println($.int((a < 32 ? (x << (a < 0 ? $.shiftCount(a) : a)) : 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int16 count", $.functionValue(async () => {
		await $.println($.int((x >> (b < 32 ? (b < 0 ? $.shiftCount(b) : b) : 31)), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int32 count", $.functionValue(async () => {
		await $.println($.int((c < 32 ? (x << (c < 0 ? $.shiftCount(c) : c)) : 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int64 count", $.functionValue(async () => {
		await $.println($.int((x >> ($.int64ToNumber(d) < 32 ? ($.int64ToNumber(d) < 0 ? $.shiftCount($.int64ToNumber(d)) : $.int64ToNumber(d)) : 31)), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("count expression", $.functionValue(async () => {
		await $.println($.int(((((a - 1) << 24 >> 24)) < 32 ? (x << ((((a - 1) << 24 >> 24)) < 0 ? $.shiftCount((((a - 1) << 24 >> 24))) : (((a - 1) << 24 >> 24)))) : 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("count remainder", $.functionValue(async () => {
		await $.println($.int((x << ((c % 8) < 0 ? $.shiftCount((c % 8)) : (c % 8))), 32), $.int((x >> ((c % 8) < 0 ? $.shiftCount((c % 8)) : (c % 8))), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("count mask", $.functionValue(async () => {
		await $.println($.int(x << (c & 7), 32), $.int(x >> (c & 7), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function assigns(n: number): globalThis.Promise<void> {
	let u8 = 1
	let i16 = -2
	let u32 = 1
	let i64 = 1n
	let u64 = 1n
	let u = 1
	await _try("uint8 <<=", $.functionValue(async () => {
		u8 = (($.narrowShl(u8, (n))) & 0xff)
		await $.println(u8)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint8 >>=", $.functionValue(async () => {
		u8 = $.uintShr(u8, (n), 8)
		await $.println(u8)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int16 <<=", $.functionValue(async () => {
		i16 = (($.narrowShl(i16, (n))) << 16 >> 16)
		await $.println(i16)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int16 >>=", $.functionValue(async () => {
		i16 = $.narrowShr(i16, (n))
		await $.println(i16)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint32 <<=", $.functionValue(async () => {
		u32 = (($.narrowShl(u32, (n))) >>> 0)
		await $.println(u32)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint32 >>=", $.functionValue(async () => {
		u32 = $.uintShr(u32, (n), 32)
		await $.println(u32)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int64 <<=", $.functionValue(async () => {
		i64 = $.int64Shl(i64, n)
		await $.println(i64)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("int64 >>=", $.functionValue(async () => {
		i64 = $.int64Shr(i64, n)
		await $.println(i64)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint64 <<=", $.functionValue(async () => {
		u64 = $.uint64Shl(u64, n)
		await $.println(u64)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint64 >>=", $.functionValue(async () => {
		u64 = $.uint64Shr(u64, n)
		await $.println(u64)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("uint <<=", $.functionValue(async () => {
		u = $.wideUintShl(u, n)
		await $.println(u)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))

	// Elements, map entries, fields and pointers shift the same way.
	let values = new Uint8Array([1]) as $.Slice<number>
	let entries = $.makeMap<string, number>([["k", 1]])
	let f = new flags(false, 1)
	let f$: flags = f == null ? $.pointerTarget<flags>(f) : (f as any).__isVarRef === true ? (f as any).value : (f as any).__goValue === undefined ? (f as any) : $.pointerTarget<flags>(f)
	let target = $.indexRef(values!, 0)
	await _try("element <<=", $.functionValue(async () => {
		$.sliceElems(values!)[$.sliceSlot(values!, 0)] = (($.narrowShl($.sliceElems(values!)[$.sliceSlot(values!, 0)], (n))) & 0xff)
		await $.println($.typedSliceIndex(values!, 0))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("map <<=", $.functionValue(async () => {
		const __goscriptMap0 = entries
		const __goscriptMapKey0 = "k"
		$.mapSet(__goscriptMap0, __goscriptMapKey0, (($.narrowShl($.mapGet<string, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0], (n))) & 0xff))
		await $.println($.mapGet<string, number, number>(entries, "k", 0)[0])
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("field <<=", $.functionValue(async () => {
		;(f$ as flags).bits = (($.narrowShl((f$ as flags).bits, (n))) & 0xff)
		await $.println((f$ as flags).bits)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("pointer <<=", $.functionValue(async () => {
		target!.value = (($.narrowShl(target!.value, (n))) & 0xff)
		await $.println($.pointerValue<number>(target))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("call <<=", $.functionValue(async () => {
		u8 = (($.narrowShl(u8, (count(n)))) & 0xff)
		await $.println(u8)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<number>([-1, 0, 2, 40, 256, 257]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let n = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		await $.println("count", n)
		await signedCounts(n)
		await unsignedValues(n)
		await assigns(n)
	}
	await countTypes(-1, -2, -3, -4n)
	await countTypes(1, 2, 3, 4n)

	// A count with side effects is evaluated once.
	let x = 5
	calls = 0
	await _try("call count", $.functionValue(async () => {
		await $.println($.int((($.narrowShl(x, count(-1))) << 16 >> 16), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("call count", $.functionValue(async () => {
		await $.println($.int((($.narrowShl(x, count(3))) << 16 >> 16), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.println("calls", calls)
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
