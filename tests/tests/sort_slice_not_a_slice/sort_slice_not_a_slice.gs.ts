// Generated file based on sort_slice_not_a_slice.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as sort from "@goscript/sort/index.js"

export type ints = $.Slice<number>

$.registerNamedType("main.ints", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export class st {
	public declare a: number

	constructor(__goscriptValue?: boolean, a$?: number) {
		this.a = a$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): st {
		return new st(true, this.a)
	}

	public __goscriptAssign(source: st): this {
		this.a = source.a
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.st",
		() => new st(),
		[],
		st,
		() => [{ name: "a", key: "a", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function _try(name: string, f: (() => void) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					fmt.Println(name, "PANIC", r)
				}
			}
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

export async function main(): globalThis.Promise<void> {
	let less = $.functionValue((i: number, j: number): boolean => {
		return false
	}, __goscriptStatic0())
	for (let __goscriptRangeTarget0 = $.arrayToSlice<any>([$.basicInterfaceValue(5, "int"), null, "s", $.basicInterfaceValue(1.5, "float64"), $.structInterfaceValue(new st(true), "main.st", "main.st"), $.interfaceValue(new st(), "*main.st", /* @__PURE__ */ $.pointerType("main.st")), $.interfaceValue($.makeMap<number, number>([]), "map[int]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.functionValue(() => {
	}, __goscriptStatic1()), "func()", ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.interfaceValue($.makeChannel<number>(0, 0, "both"), "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both")), true, $.basicInterfaceValue(3, "uint8"), {}]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let x = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as any)
		_try((fmt.Sprint($.basicInterfaceValue(i, "int")) as string), $.functionValue(() => {
			sort.Slice(x, $.syncFunction(less))
		}, __goscriptStatic1()))
	}
	sort.Slice($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.syncFunction(less))
	sort.Slice($.interfaceValue((null as ints), "main.ints", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.ints")), $.syncFunction(less))
	sort.Slice($.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.syncFunction(less))
	let s = ($.arrayToSlice<number>([3, 1, 2]) as ints)
	sort.Slice($.interfaceValue(s, "main.ints", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.ints")), $.functionValue((i: number, j: number): boolean => {
		return $.plainSliceIndex(s!, i) < $.plainSliceIndex(s!, j)
	}, __goscriptStatic0()))
	fmt.Println($.interfaceValue(s, "main.ints", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.ints")))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
