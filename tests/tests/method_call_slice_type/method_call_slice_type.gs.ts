// Generated file based on method_call_slice_type.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type MySlice = $.Slice<number>

$.registerNamedType("main.MySlice", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

$.registerNamedValueType(
	"main.MySlice",
	{Sum: (receiver: any) => (MySlice_Sum as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Sum", [], [/* @__PURE__ */ $.basicType("int")])]
);

$.registerNamedValueType(
	"*main.MySlice",
	{Add: (receiver: any, ...args: any[]) => (MySlice_Add as any)(receiver, ...$.stripGenericTypeArgs(args)), Sum: (receiver: any) => (MySlice_Sum as any)($.pointerValue(receiver))},
	[$.methodSignature("Add", [["val", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Sum", [], [/* @__PURE__ */ $.basicType("int")])]
);

export function MySlice_Add(s: $.VarRef<MySlice> | null, val: number): void {
	s!.value = ($.appendOne(($.pointerValue<MySlice>(s) as MySlice), val) as MySlice)
}

export function MySlice_Sum(s: MySlice): number {
	let total = 0
	for (let __goscriptRangeTarget0 = s, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let v = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		total += v
	}
	return total
}

export async function main(): globalThis.Promise<void> {
	let myList: $.VarRef<MySlice> = $.varRef(null! as MySlice)
	MySlice_Add(myList, 10)
	MySlice_Add(myList, 20)
	let ptr = myList
	await $.println("length:", $.sliceLen((myList.value as MySlice)))
	await $.println("first:", $.plainSliceIndex(myList.value!, 0))
	await $.println("second:", $.plainSliceIndex(myList.value!, 1))
	await $.println("sum:", MySlice_Sum($.pointerValue<MySlice>(ptr)))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
