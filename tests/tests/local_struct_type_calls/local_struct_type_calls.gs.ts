// Generated file based on local_struct_type_calls.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export function span(n: number, prev: any): [any, boolean, boolean] {
	class spanning {
		public declare N: number

		constructor(init?: Partial<{N?: number}>, __goscriptValue?: boolean) {
			this.N = init?.N ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): spanning {
			return new spanning(this, true)
		}

		public __goscriptAssign(source: spanning): this {
			this.N = source.N
			return this
		}

		static __typeInfo = __goscriptType0 ??= $.registerStructType(
			"main.spanning",
			() => new spanning(),
			[],
			spanning,
			() => [/* @__PURE__ */ $.structField("N", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
		)
	}
	let [, isValue] = $.typeAssertTuple<spanning>(prev, "main.spanning")
	let [, isPointer] = $.typeAssertTuple<spanning | $.VarRef<spanning> | null>(prev, /* @__PURE__ */ $.pointerType("main.spanning"))
	if ((n % 2) == 0) {
		return [$.interfaceValue(new spanning({N: n}), "*main.spanning", /* @__PURE__ */ $.pointerType("main.spanning")), isValue, isPointer]
	}
	return [$.structInterfaceValue($.markAsStructValue(new spanning({N: n})), "main.spanning", "main.spanning"), isValue, isPointer]
}

export async function nested(depth: number): globalThis.Promise<$.Slice<any>> {
	class level {
		public declare Depth: number

		constructor(init?: Partial<{Depth?: number}>, __goscriptValue?: boolean) {
			this.Depth = init?.Depth ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): level {
			return new level(this, true)
		}

		public __goscriptAssign(source: level): this {
			this.Depth = source.Depth
			return this
		}

		static __typeInfo = __goscriptType1 ??= $.registerStructType(
			"main.level",
			() => new level(),
			[],
			level,
			() => [/* @__PURE__ */ $.structField("Depth", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
		)
	}
	if (depth == 0) {
		return $.arrayToSlice<any>([$.structInterfaceValue($.markAsStructValue(new level()), "main.level", "main.level")])
	}
	let list = $.appendOne(await nested(depth - 1), $.structInterfaceValue($.markAsStructValue(new level({Depth: depth})), "main.level", "main.level"), $.appendZeros.nil)
	let count = 0
	for (let __goscriptRangeTarget0 = list, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any)
		{
			const __goscriptTypeSwitchValue: any = v
			switch (true) {
				case $.typeAssert<level>(__goscriptTypeSwitchValue, "main.level").ok:
					{
						let v: level = $.markAsStructValue($.cloneStructValue($.typeAssert<level>(__goscriptTypeSwitchValue, "main.level").value))
						count += v.Depth + 1
					}
					break
			}
		}
	}
	await $.println("depth", depth, count)
	return list
}

export async function main(): globalThis.Promise<void> {
	// Every call has the same type.
	let prev: any = null! as any
	for (let n = 0; n < 5; n++) {
		let [next, isValue, isPointer] = span(n, prev)
		await $.println(n, isValue, isPointer, (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(next)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		prev = next
	}

	// Values of the type of different calls are equal, and keys of a map.
	let [one, , ] = span(1, null)
	let [again, , ] = span(1, null)
	let [other, , ] = span(3, null)
	await $.println($.comparableEqual(one, again), $.comparableEqual(one, other))
	let counts = $.makeMap<any, number>([[one, 1]])
	const __goscriptMap0 = counts
	const __goscriptMapKey0 = again
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.mapGet<any, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0] + 1)
	const __goscriptMap1 = counts
	const __goscriptMapKey1 = other
	$.mapSet(__goscriptMap1, __goscriptMapKey1, $.mapGet<any, number, number>(__goscriptMap1, __goscriptMapKey1, 0)[0] + 1)
	await $.println($.len(counts), $.mapGet<any, number, number>(counts, one, 0)[0])
	await nested(3)
}

var __goscriptType0: any

var __goscriptType1: any

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
