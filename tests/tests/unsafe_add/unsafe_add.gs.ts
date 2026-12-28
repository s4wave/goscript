// Generated file based on unsafe_add.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class item {
	public declare id: number

	public declare size: number

	public declare name: string

	constructor(__goscriptValue?: boolean, id$?: number, size$?: number, name$?: string) {
		this.id = id$ ?? 0
		this.size = size$ ?? 0
		this.name = name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): item {
		return new item(true, this.id, this.size, this.name)
	}

	public __goscriptAssign(source: item): this {
		this.id = source.id
		this.size = source.size
		this.name = source.name
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.item",
		() => new item(),
		[],
		item,
		() => [{ name: "id", key: "id", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "size", key: "size", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export let calls: $.Slice<string> = null! as $.Slice<string>

export function __goscript_set_calls(__goscriptValue: $.Slice<string>): void {
	calls = __goscriptValue
}

export function ptr(p: any): any {
	calls = $.appendOne(calls, "ptr")
	return p
}

export function offset(n: number): number {
	calls = $.appendOne(calls, "offset")
	return n
}

export function value(n: number): number {
	calls = $.appendOne(calls, "value")
	return n
}

export async function printCalls(): globalThis.Promise<void> {
	await $.print("calls")
	for (let __goscriptRangeTarget0 = calls, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let call = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		await $.print(" ", call)
	}
	await $.println()
	calls = null
}

export async function main(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		// Add reaches the elements before and after a pointer.
		let words = ($.typedSliceOf(Uint32Array, [10, 20, 30, 40]) as $.Slice<number>)
		let first = $.unsafePointer($.indexRef(words!, 0), __goscriptStatic0())
		await $.println("forward", $.uint($.unsafePointerRef<number>(unsafe.Add!(first, 8), "uint32").value, 32))
		await $.println("backward", $.uint($.unsafePointerRef<number>(unsafe.Add!(($.indexRef(words!, 3) as any), -8, __goscriptStatic0()), "uint32").value, 32))
		let window = $.goSlice(words, 2, undefined)
		await $.println("window", $.uint($.unsafePointerRef<number>(unsafe.Add!(($.indexRef(window!, 0) as any), -4, __goscriptStatic0()), "uint32").value, 32))
		await $.println("unaligned", $.uint($.unsafePointerRef<number>(unsafe.Add!(first, 2), "uint16").value, 16), $.uint($.unsafePointerRef<number>(unsafe.Add!(first, 3), "uint32").value, 32))
		let wide = -4n
		let small = 4
		await $.println("lengths", $.uint($.unsafePointerRef<number>(unsafe.Add!(($.indexRef(words!, 1) as any), wide, __goscriptStatic0()), "uint32").value, 32), $.uint($.unsafePointerRef<number>(unsafe.Add!(first, small), "uint32").value, 32))
		await $.println("twice", $.uint($.unsafePointerRef<number>(unsafe.Add!(unsafe.Add!(first, 1), 3), "uint32").value, 32))

		// Its operands are evaluated once, in order.
		$.unsafePointerRef<number>(unsafe.Add!(ptr(first), offset(4)), "uint32").value = value(21)
		await printCalls()
		const __goscriptOperand0 = unsafe.Add!(ptr(first), offset(4))
		$.unsafePointerRef<number>(__goscriptOperand0, "uint32").value = (($.unsafePointerRef<number>(__goscriptOperand0, "uint32").value + (value(4))) >>> 0)
		await printCalls()
		await $.println("written", $.typedSliceIndex(words!, 1))

		// It walks over memory, and may point to its end.
		let sum = 0
		let p = first
		for (let __goscriptRangeTarget1 = words, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			sum = ((sum + ($.uint($.unsafePointerRef<number>(p, "uint32").value, 32))) >>> 0)
			p = unsafe.Add!(p, 4)
		}
		await $.println("sum", sum)
		await $.println("end", $.uint($.unsafePointerRef<number>(unsafe.Add!(p, -4), "uint32").value, 32), $.uint($.wideUintSub($.unsafeAddress(p), $.unsafeAddress(first)), 64))

		// Pointers to the same byte are equal.
		await $.println("equal", $.pointerEqual(unsafe.Add!(first, 4), $.unsafePointer($.indexRef(words!, 1), __goscriptStatic0())), $.pointerEqual($.unsafeByteView<$.VarRef<number> | null>(unsafe.Add!(first, 4), __goscriptStatic0()), $.indexRef(words!, 1)))
		await $.println("not equal", $.pointerEqual(unsafe.Add!(first, 1), $.unsafePointer($.indexRef(words!, 1), __goscriptStatic0())), (unsafe.Add!(first, 0) === first || ($.pointerAliasesMade || (unsafe.Add!(first, 0) as any)?.__goElementBacking !== undefined) && $.pointerEqual(unsafe.Add!(first, 0), first)))
		let _set = $.makeMap<any, string>([[$.unsafePointer($.indexRef(words!, 2), __goscriptStatic0()), "third"]])
		await $.println("key", $.mapGet<any, string, string>(_set, unsafe.Add!(first, 8), "")[0])

		// Every kind of element, a struct and a variable are memory.
		let doubles = $.varRef($.arrayValue([1.5, 2.5, 3.5], __goscriptStatic1()))
		await $.println("array", $.unsafePointerRef<number>(unsafe.Add!((doubles as any), 16, __goscriptStatic2()), "float64").value == 3.5)
		let ints = $.arrayToSlice<number>([100, 200, 300])
		$.unsafeByteView<$.VarRef<number> | null>(unsafe.Add!(($.indexRef(ints!, 0) as any), 8, __goscriptStatic3()), __goscriptStatic3())!.value = -5
		await $.println("ints", $.plainSliceIndex(ints!, 1))
		let names = $.arrayToSlice<string>(["a", "b", "c"])
		await $.println("strings", $.unsafeByteView<$.VarRef<string> | null>(unsafe.Add!(($.indexRef(names!, 0) as any), 16, __goscriptStatic4()), __goscriptStatic4())!.value)
		let items = $.arrayToSlice<item>([new item(true, 1, 2, "x"), new item(true, 3, 4, "y")])
		let second = $.unsafeByteView<item | $.VarRef<item> | null>(unsafe.Add!(($.indexRef(items!, 0) as any), 24), item)
		let second$: item = second == null ? $.pointerTarget<item>(second) : (second as any).__isVarRef === true ? (second as any).value : (second as any).__goValue === undefined ? (second as any) : $.pointerTarget<item>(second);
		;(second$ as item).size = 44
		await $.println("structs", $.plainSliceIndex(items!, 1).size, (second$ as item).name, $.pointerEqual(second, $.indexRef(items!, 1)))
		await $.println("fields", $.uint($.unsafePointerRef<number>(unsafe.Add!((second as any), 4), "uint32").value, 32), $.unsafeByteView<$.VarRef<string> | null>(unsafe.Add!((second as any), 8), __goscriptStatic4())!.value)
		let x = $.varRef(16909060)
		await $.println("variable", $.uint($.unsafePointerRef<number>(unsafe.Add!((x as any), 1, __goscriptStatic0()), "uint8").value, 8))
		let text = "hello"
		await $.println("string", $.uint($.unsafePointerRef<number>(unsafe.Add!((unsafe.StringData!(text) as any), 1, __goscriptStatic5()), "uint8").value, 8))
		await $.println("slice data", $.uint($.unsafePointerRef<number>(unsafe.Add!((unsafe.SliceData!(words) as any), 12, __goscriptStatic0()), "uint32").value, 32))
		let part = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(unsafe.Add!(first, 4), __goscriptStatic0()), 2, "uint32") as $.Slice<number>)
		$.sliceElems(part!)[$.sliceSlot(part!, 1)] = 31
		await $.println("slice", $.sliceLen(part), $.typedSliceIndex(part!, 0), $.typedSliceIndex(words!, 2))
		let letters = new Uint8Array([97, 98, 99, 100, 101, 102])
		await $.println("text", unsafe.String!($.unsafeByteView<$.VarRef<number> | null>(unsafe.Add!(($.indexRef(letters!, 0) as any), 1, __goscriptStatic5()), __goscriptStatic5()), 3))

		// Adding to nil gives an address without memory.
		await $.println("nil", unsafe.Add!(null, 0) == null, unsafe.Add!((null as any), 4) == null, $.unsafeAddress(unsafe.Add!((null as any), 4)))
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("panics", $.recover(__goscriptPanic) != null)
		})() })
		let none: $.VarRef<number> | null = null! as $.VarRef<number> | null
		await $.println($.uint($.unsafePointerRef<number>((none as any), "uint32").value, 32))
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 3))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 24, align: 8, kind: "array", length: 3, element: { size: 8, align: 8, kind: "scalar", scalar: "float64" } })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
