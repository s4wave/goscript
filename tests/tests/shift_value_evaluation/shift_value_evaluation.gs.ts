// Generated file based on shift_value_evaluation.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type getter = {
	get(): number
}

$.registerInterfaceType(
	"main.getter",
	null,
	() => [{ name: "get", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint32") }] }]
);

export class holder {
	public declare bits: number

	public declare array: Uint8Array

	constructor(__goscriptValue?: boolean, bits$?: number, array$?: Uint8Array) {
		this.bits = bits$ ?? 0
		this.array = array$ ?? $.arrayValue(new Uint8Array(2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.bits, $.cloneArrayValue(this.array, __goscriptStatic0()))
	}

	public __goscriptAssign(source: holder): this {
		this.bits = source.bits
		this.array = $.assignFieldValue(this.array, source.array, __goscriptStatic0())
		return this
	}

	public ["get"](): number {
		const h: holder | $.VarRef<holder> | null = this;
		calls++
		return $.pointerValue<holder>(h).bits
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		() => [{ name: "get", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint32") }], pointerReceiver: true }],
		holder,
		() => [{ name: "bits", key: "bits", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "array", key: "array", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2) }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function next(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	calls++
	return v
}

export async function count(name: string, n: number): globalThis.Promise<number> {
	await $.println("count", name, "after", calls, "calls")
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

export async function variableCounts(n: number, i: number): globalThis.Promise<void> {
	calls = 0
	await $.println("int8", $.int((($.narrowShl(next(__goscriptStatic1(), 1), n)) << 24 >> 24), 8), $.int((next(__goscriptStatic1(), -1) >> (n < 32 ? n : 31)), 8), calls)
	await $.println("int16", $.int((($.narrowShl(next(__goscriptStatic2(), 1), n)) << 16 >> 16), 16), $.int((next(__goscriptStatic2(), -1) >> (n < 32 ? n : 31)), 16), calls)
	await $.println("int32", $.int($.narrowShl(next(__goscriptStatic3(), 1), n), 32), $.int((next(__goscriptStatic3(), -1) >> (n < 32 ? n : 31)), 32), calls)
	await $.println("uint8", $.uint((($.narrowShl(next(__goscriptStatic4(), 1), n)) & 0xff), 8), $.uint($.uintShr(next(__goscriptStatic4(), 200), n, 8), 8), calls)
	await $.println("uint16", $.uint((($.narrowShl(next(__goscriptStatic5(), 1), n)) & 0xffff), 16), $.uint($.uintShr(next(__goscriptStatic5(), 200), n, 16), 16), calls)
	await $.println("uint32", $.uint((($.narrowShl(next(__goscriptStatic6(), 1), n)) >>> 0), 32), $.uint($.uintShr(next(__goscriptStatic6(), 200), n, 32), 32), calls)
	await $.println("int", $.intShl(next(__goscriptStatic7(), 1), ($.wideUintMod(n, 32))), $.intShr(next(__goscriptStatic7(), -9), n), calls)
	await $.println("int64", $.int64Shl(next(__goscriptStatic8(), 1n), n), $.int64Shr(next(__goscriptStatic8(), -9n), n), calls)
	await $.println("uint64", $.uint64Shl(next(__goscriptStatic9(), 1n), n), $.uint64Shr(next(__goscriptStatic9(), 9n), n), calls)
	await $.println("signed count", $.int((($.narrowShl(next(__goscriptStatic2(), 3), i)) << 16 >> 16), 16), $.uint((($.narrowShl(next(__goscriptStatic6(), 3), i)) >>> 0), 32), calls)
	await $.println("expression", $.uint((($.narrowShl((((next(__goscriptStatic6(), 3) + 1) >>> 0)), n)) >>> 0), 32), $.uint((($.narrowShl($.uint(next(__goscriptStatic6(), 259), 8), n)) & 0xff), 8), $.int($.narrowShl(((-next(__goscriptStatic3(), 5)) | 0), n), 32), calls)
	await $.println("nested", $.uint((($.narrowShl(((($.narrowShl(next(__goscriptStatic6(), 1), n)) >>> 0)), n)) >>> 0), 32), $.uint((($.narrowShl((((((($.narrowShl(next(__goscriptStatic6(), 1), n)) >>> 0)) | 1) >>> 0)), ($.wideUintAdd(n, 1)))) >>> 0), 32), calls)
}

export async function constantCounts(): globalThis.Promise<void> {
	calls = 0
	await $.println("int8", $.int((($.narrowShl(next(__goscriptStatic1(), 1), 32)) << 24 >> 24), 8), $.int((next(__goscriptStatic1(), -1) >> 31), 8), calls)
	await $.println("uint32", $.uint((($.narrowShl(next(__goscriptStatic6(), 1), 40)) >>> 0), 32), $.uint($.uintShr(next(__goscriptStatic6(), 1), 40, 32), 32), calls)
	await $.println("int64", $.int64Shl(next(__goscriptStatic8(), 1n), 64), $.int64Shr(next(__goscriptStatic8(), -1n), 64), calls)
	await $.println("small", $.int(next(__goscriptStatic3(), 1) << 4, 32), $.uint(((next(__goscriptStatic4(), 255) << 4) & 0xff), 8), calls)
	await $.println("wide", $.uint(((next(__goscriptStatic5(), 1) << 20) & 0xffff), 16), $.uint(((next(__goscriptStatic4(), 1) << 31) & 0xff), 8), calls)
}

export async function operands(n: number): globalThis.Promise<void> {
	calls = 0
	let h = new holder(false, 5)
	let h$: holder = h == null ? $.pointerTarget<holder>(h) : (h as any).__isVarRef === true ? (h as any).value : (h as any).__goValue === undefined ? (h as any) : $.pointerTarget<holder>(h)
	let g: getter | null = $.interfaceValue<getter | null>(h, "*main.holder", /* @__PURE__ */ $.pointerType("main.holder"))
	await $.println("method", $.uint((($.narrowShl((h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as holder)["get"]() : holder.prototype.get.call(h)), n)) >>> 0), 32), $.uint((($.narrowShl((__goscriptAwait = (g !== null && (g as any).__isVarRef !== true && ((g as any).__goValue === undefined || (g as any).__goType?.charCodeAt(0) !== 42) ? (g as Exclude<getter, null>) : $.pointerValue<Exclude<getter, null>>(g)).get(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), n)) >>> 0), 32), calls)
	let fn = $.functionValue((): number => {
		calls++
		return 7
	}, ({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("uint16")] } as $.FunctionTypeInfo))
	await $.println("function value", $.uint((($.narrowShl(fn(), n)) & 0xffff), 16), $.int((($.narrowShl(((): number => {
		calls++
		return 1
	})(), n)) << 24 >> 24), 8), calls)
	let ch = $.makeChannel<number>(2, 0, "both")
	await $.chanSend(ch, 1)
	await $.chanSend(ch, 2)
	await $.println("receive", $.uint((($.narrowShl(await $.chanRecv(ch), n)) >>> 0), 32), $.len(ch))
	await $.println("field", $.uint((($.narrowShl((h$ as holder).bits, n)) >>> 0), 32), $.uint((($.narrowShl(((h$ as holder).array)[1], n)) & 0xff), 8), $.uint((n < 32 ? (($.uint(2, 32) << n) >>> 0) : 0), 32))
	await $.println("order", $.uint((($.narrowShl(next(__goscriptStatic6(), 1), await count("variable", n))) >>> 0), 32), $.uint((($.narrowShl(next(__goscriptStatic6(), 1), await count("again", 3))) >>> 0), 32))
	let u8 = 1
	u8 = (($.narrowShl(u8, ((next(__goscriptStatic10(), n) as number)))) & 0xff)
	let bits = $.arrayToSlice<number>([1, 2])
	const __goscriptOperand0 = next(__goscriptStatic7(), 1)
	$.sliceElems(bits!)[$.sliceSlot(bits!, __goscriptOperand0)] = (($.narrowShl($.sliceElems(bits!)[$.sliceSlot(bits!, __goscriptOperand0)], (n))) & 0xffff)
	await $.println("assign", u8, $.typedSliceIndex(bits!, 0), $.typedSliceIndex(bits!, 1), calls)
}

export async function panics(n: number): globalThis.Promise<void> {
	let values = $.arrayToSlice<number>([1])
	let idx = 1
	let h: holder | $.VarRef<holder> | null = null! as holder | $.VarRef<holder> | null
	let p: $.VarRef<number> | null = null! as $.VarRef<number> | null
	let v: any = "text"
	let zero = 0
	let negative = -1
	await _try("index", $.functionValue(async () => {
		await $.println($.uint((($.narrowShl($.typedSliceIndex(values!, idx), n)) >>> 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("field", $.functionValue(async () => {
		await $.println($.uint((($.narrowShl($.pointerValue<holder>(h).bits, n)) >>> 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("dereference", $.functionValue(async () => {
		await $.println($.int((($.narrowShl($.pointerValue<number>(p), n)) << 16 >> 16), 16))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("division", $.functionValue(async () => {
		await $.println($.uint((($.narrowShl(($.intQuo(8, zero)), n)) >>> 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("shift", $.functionValue(async () => {
		await $.println($.uint((($.narrowShl(((negative < 32 ? ((zero << (negative < 0 ? $.shiftCount(negative) : negative)) >>> 0) : 0)), n)) >>> 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("assertion", $.functionValue(async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				await $.println("recovered", $.recover(__goscriptPanic) != null)
			})() })
			await $.println($.int($.narrowShl($.mustTypeAssert<number>(v, /* @__PURE__ */ $.basicType("int32")), n), 32))
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("constant count", $.functionValue(async () => {
		await $.println($.uint((($.narrowShl($.typedSliceIndex(values!, idx), 32)) >>> 0), 32))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<number>([0, 3, 31, 32, 33, 64]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let n = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		await $.println("shift by", n)
		await variableCounts(n, $.int(n))
		await operands(n)
	}
	await constantCounts()
	await panics(2)
	await panics(32)
	await panics(100)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 2))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int16"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint"), zero: () => 0 }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
