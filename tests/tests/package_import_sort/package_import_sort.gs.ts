// Generated file based on package_import_sort.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as slices from "@goscript/slices/index.js"
import * as sort2 from "@goscript/sort/index.js"

export type byFreq = $.Slice<number>

$.registerNamedType("main.byFreq", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

$.registerNamedValueType(
	"main.byFreq",
	{Len: (receiver: any) => (byFreq_Len as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Less: (receiver: any, ...args: any[]) => (byFreq_Less as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Swap: (receiver: any, ...args: any[]) => (byFreq_Swap as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]])]
);

$.registerNamedValueType(
	"*main.byFreq",
	{Len: (receiver: any) => (byFreq_Len as any)($.pointerValue(receiver)), Less: (receiver: any, ...args: any[]) => (byFreq_Less as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Swap: (receiver: any, ...args: any[]) => (byFreq_Swap as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), sort: (receiver: any, ...args: any[]) => (byFreq_sort as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("sort", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]])]
);

export type pairList = $.Slice<number[]>

$.registerNamedType("main.pairList", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)));

$.registerNamedValueType(
	"main.pairList",
	{Len: (receiver: any) => (pairList_Len as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Less: (receiver: any, ...args: any[]) => (pairList_Less as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Swap: (receiver: any, ...args: any[]) => (pairList_Swap as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]])]
);

$.registerNamedValueType(
	"*main.pairList",
	{Len: (receiver: any) => (pairList_Len as any)($.pointerValue(receiver)), Less: (receiver: any, ...args: any[]) => (pairList_Less as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Swap: (receiver: any, ...args: any[]) => (pairList_Swap as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]])]
);

export type nameList = $.Slice<string>

$.registerNamedType("main.nameList", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")));

$.registerNamedValueType(
	"main.nameList",
	{First: (receiver: any) => (nameList_First as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("First", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.nameList",
	{First: (receiver: any) => (nameList_First as any)($.pointerValue(receiver))},
	[$.methodSignature("First", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class descending {
	public declare values: $.Slice<number>

	constructor(__goscriptValue?: boolean, values$?: $.Slice<number>) {
		this.values = values$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): descending {
		return new descending(true, this.values)
	}

	public __goscriptAssign(source: descending): this {
		this.values = source.values
		return this
	}

	public Len(): number {
		const d = this;
		return $.sliceLen(d.values)
	}

	public Less(i: number, j: number): boolean {
		const d = this;
		return $.plainSliceIndex(d.values!, i) > $.plainSliceIndex(d.values!, j)
	}

	public Swap(i: number, j: number): void {
		const d = this;
		const __goscriptOperand0 = d.values
		let __goscriptAssign0_0: number = $.plainSliceIndex(d.values!, j)
		let __goscriptAssign0_1: number = $.plainSliceIndex(d.values!, i)
		$.sliceElems(d.values!)[$.sliceSlot(d.values!, i)] = __goscriptAssign0_0
		$.sliceElems(__goscriptOperand0!)[$.sliceSlot(__goscriptOperand0!, j)] = __goscriptAssign0_1
	}

	static __typeInfo = $.registerStructType(
		"main.descending",
		() => new descending(),
		() => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]])],
		descending,
		() => [/* @__PURE__ */ $.structField("values", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/package_import_sort" })]
	)
}

export function byFreq_sort(s: $.VarRef<byFreq> | null, a: $.Slice<number>): void {
	s!.value = ((a as byFreq) as byFreq)
	sort2.Sort($.pointerValueOrNil($.namedValueInterfaceValue<sort2.Interface | null>(s, "*main.byFreq", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))!)
}

export function byFreq_Len(s: byFreq): number {
	return $.sliceLen((s as byFreq))
}

export function byFreq_Less(s: byFreq, i: number, j: number): boolean {
	return $.plainSliceIndex(s!, i) < $.plainSliceIndex(s!, j)
}

export function byFreq_Swap(s: byFreq, i: number, j: number): void {
	let __goscriptAssign1_0: number = $.plainSliceIndex(s!, j)
	let __goscriptAssign1_1: number = $.plainSliceIndex(s!, i)
	$.sliceElems(s!)[$.sliceSlot(s!, i)] = __goscriptAssign1_0
	$.sliceElems(s!)[$.sliceSlot(s!, j)] = __goscriptAssign1_1
}

export async function main(): globalThis.Promise<void> {
	// Test basic slice sorting
	let ints = $.arrayToSlice<number>([3, 1, 4, 1, 5, 9])
	await $.println("Original ints:", $.plainSliceIndex(ints!, 0), $.plainSliceIndex(ints!, 1), $.plainSliceIndex(ints!, 2), $.plainSliceIndex(ints!, 3), $.plainSliceIndex(ints!, 4), $.plainSliceIndex(ints!, 5))
	sort2.Ints(ints)
	await $.println("Sorted ints:", $.plainSliceIndex(ints!, 0), $.plainSliceIndex(ints!, 1), $.plainSliceIndex(ints!, 2), $.plainSliceIndex(ints!, 3), $.plainSliceIndex(ints!, 4), $.plainSliceIndex(ints!, 5))

	// Test if sorted
	let isSorted = sort2.IntsAreSorted(ints)
	await $.println("Ints are sorted:", isSorted)

	// Test string sorting
	let strings = $.arrayToSlice<string>(["banana", "apple", "cherry"])
	await $.println("Original strings:", $.plainSliceIndex(strings!, 0), $.plainSliceIndex(strings!, 1), $.plainSliceIndex(strings!, 2))
	sort2.Strings(strings)
	await $.println("Sorted strings:", $.plainSliceIndex(strings!, 0), $.plainSliceIndex(strings!, 1), $.plainSliceIndex(strings!, 2))

	// Test if strings are sorted
	let stringSorted = sort2.StringsAreSorted(strings)
	await $.println("Strings are sorted:", stringSorted)

	// Test float64 sorting
	let floats = ($.typedSliceOf(Float64Array, [3.14, 2.71, 1.41]) as $.Slice<number>)
	await $.println("Original floats:", $.printNumber($.typedSliceIndex(floats!, 0), "float64"), $.printNumber($.typedSliceIndex(floats!, 1), "float64"), $.printNumber($.typedSliceIndex(floats!, 2), "float64"))
	sort2.Float64s(floats)
	await $.println("Sorted floats:", $.printNumber($.typedSliceIndex(floats!, 0), "float64"), $.printNumber($.typedSliceIndex(floats!, 1), "float64"), $.printNumber($.typedSliceIndex(floats!, 2), "float64"))

	// Test if floats are sorted
	let floatSorted = sort2.Float64sAreSorted(floats)
	await $.println("Floats are sorted:", floatSorted)

	// Test search functions
	let intIndex = sort2.SearchInts(ints, 4)
	await $.println("Index of 4 in sorted ints:", intIndex)

	let stringIndex = sort2.SearchStrings(strings, "banana")
	await $.println("Index of 'banana' in sorted strings:", stringIndex)

	let floatIndex = sort2.SearchFloat64s(floats, 2.71)
	await $.println("Index of 2.71 in sorted floats:", floatIndex)

	// Test generic Search function
	let searchResult = sort2.Search($.sliceLen(ints), $.functionValue((i: number): boolean => {
		return $.plainSliceIndex(ints!, i) >= 5
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	await $.println("First index where value >= 5:", searchResult)

	// A predicate that receives from a channel makes Search suspend.
	let gate = $.makeChannel<number>(8, 0, "both")
	for (let __goscriptRangeCount0 = $.cap(gate), __rangeIndex = 0; __rangeIndex < __goscriptRangeCount0; __rangeIndex++) {
		await $.chanSend(gate, 0)
	}
	let asyncSearch = await sort2.Search($.sliceLen(ints), $.functionValue(async (i: number): globalThis.Promise<boolean> => {
		return ($.plainSliceIndex(ints!, i) + await $.chanRecv(gate)) >= 4
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	await $.println("First index where value >= 4:", asyncSearch)
	let [findIndex, found] = sort2.Find($.sliceLen(ints), $.functionValue((i: number): number => {
		return 5 - $.plainSliceIndex(ints!, i)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))
	await $.println("Find 5:", findIndex, found)
	await $.println("Sorted pair:", sortedPair(2, 1))

	// Test Slice function with custom comparator
	let testSlice = $.arrayToSlice<number>([5, 2, 8, 1, 9])
	slices.Sort(testSlice)
	await $.println("Custom sorted slice:", $.plainSliceIndex(testSlice!, 0), $.plainSliceIndex(testSlice!, 1), $.plainSliceIndex(testSlice!, 2), $.plainSliceIndex(testSlice!, 3), $.plainSliceIndex(testSlice!, 4))

	let asyncSlice = $.arrayToSlice<number>([2, 1])
	let ready = $.makeChannel<boolean>(1, false, "both")
	await $.chanSend(ready, true)
	await sort2.Slice($.interfaceValue(asyncSlice, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.functionValue(async (i: number, j: number): globalThis.Promise<boolean> => {
		await $.chanRecv(ready)
		return $.plainSliceIndex(asyncSlice!, i) < $.plainSliceIndex(asyncSlice!, j)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	await $.println("Async sorted slice:", $.plainSliceIndex(asyncSlice!, 0), $.plainSliceIndex(asyncSlice!, 1))

	// Test SliceIsSorted
	let isSliceSorted = sort2.SliceIsSorted($.interfaceValue(testSlice, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.functionValue((i: number, j: number): boolean => {
		return $.plainSliceIndex(testSlice!, i) < $.plainSliceIndex(testSlice!, j)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	await $.println("Custom slice is sorted:", isSliceSorted)

	// Test custom sort.Interface values.
	let custom = new descending(true, $.arrayToSlice<number>([1, 3, 2]))
	sort2.Sort($.structInterfaceValue<sort2.Interface | null>((custom).clone(), "main.descending", "main.descending")!)
	await $.println("Custom interface sort:", $.plainSliceIndex(custom.values!, 0), $.plainSliceIndex(custom.values!, 1), $.plainSliceIndex(custom.values!, 2))

	let namedSlice = $.arrayToSlice<number>([4, 1, 3])
	let namedSliceSorter: $.VarRef<byFreq> = $.varRef(null! as byFreq)
	byFreq_sort(namedSliceSorter, namedSlice)
	await $.println("Named slice pointer sort:", $.plainSliceIndex(namedSlice!, 0), $.plainSliceIndex(namedSlice!, 1), $.plainSliceIndex(namedSlice!, 2))

	// sort.Slice takes the slice as an any, such as from reflect
	let anySlice = $.arrayToSlice<number>([3, 1, 2])
	sort2.Slice(reflect.ValueOf($.interfaceValue(anySlice, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))).Interface(), $.functionValue((i: number, j: number): boolean => {
		return $.plainSliceIndex(anySlice!, i) < $.plainSliceIndex(anySlice!, j)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	await $.println("Any slice sort:", $.plainSliceIndex(anySlice!, 0), $.plainSliceIndex(anySlice!, 1), $.plainSliceIndex(anySlice!, 2))
	await $.println("Any slice sorted:", sort2.SliceIsSorted(reflect.ValueOf($.interfaceValue(anySlice, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))).Interface(), $.functionValue((i: number, j: number): boolean => {
		return $.plainSliceIndex(anySlice!, i) < $.plainSliceIndex(anySlice!, j)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))))

	// a named slice type with methods passed as an any
	let names = ($.arrayToSlice<string>(["c", "a", "b"]) as nameList)
	sort2.Slice($.namedValueInterfaceValue<any>(names, "main.nameList", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic5()), $.functionValue((i: number, j: number): boolean => {
		return $.stringCompare($.plainSliceIndex(names!, i), $.plainSliceIndex(names!, j)) < 0
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	await $.println("Named slice any sort:", nameList_First(names), $.plainSliceIndex(names!, 1), $.plainSliceIndex(names!, 2))

	// Test the named slice types and their methods.
	let wordSlice = $.arrayToSlice<string>(["c", "a", "b"])
	sort2.StringSlice_Sort((wordSlice as sort2.StringSlice))
	await $.println("StringSlice sort:", $.plainSliceIndex(wordSlice!, 0), $.plainSliceIndex(wordSlice!, 1), $.plainSliceIndex(wordSlice!, 2), sort2.StringSlice_Search((wordSlice as sort2.StringSlice), "b"))
	let floatSlice = (($.typedSliceOf(Float64Array, [2.5, 1.5]) as $.Slice<number>) as sort2.Float64Slice)
	sort2.Float64Slice_Sort(floatSlice)
	await $.println("Float64Slice sort:", sort2.Float64Slice_Len(floatSlice), sort2.Float64Slice_Less(floatSlice, 0, 1), sort2.Float64Slice_Search(floatSlice, 2.5))
	let sorter: sort2.Interface | null = $.namedValueInterfaceValue<sort2.Interface | null>(($.arrayToSlice<number>([3, 1, 2]) as sort2.IntSlice), "sort.IntSlice", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic8())
	sort2.Sort($.pointerValueOrNil(sorter)!)
	let intSlice = ($.mustTypeAssert<sort2.IntSlice>(sorter, /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "sort.IntSlice")) as sort2.IntSlice)
	await $.println("IntSlice interface sort:", $.plainSliceIndex(intSlice!, 0), $.plainSliceIndex(intSlice!, 1), $.plainSliceIndex(intSlice!, 2), (__goscriptAwait = (sorter !== null && (sorter as any).__isVarRef !== true && ((sorter as any).__goValue === undefined || (sorter as any).__goType?.charCodeAt(0) !== 42) ? (sorter as Exclude<sort2.Interface, null>) : $.pointerValue<Exclude<sort2.Interface, null>>(sorter)).Len(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	sort2.Sort($.pointerValueOrNil(sort2.Reverse($.pointerValueOrNil($.namedValueInterfaceValue<sort2.Interface | null>(intSlice, "sort.IntSlice", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic8()))!))!)
	sort2.IntSlice_Swap(intSlice, 0, 2)
	await $.println("IntSlice reverse and swap:", $.plainSliceIndex(intSlice!, 0), $.plainSliceIndex(intSlice!, 1), $.plainSliceIndex(intSlice!, 2))

	// A NaN sorts before every other number.
	let nan = math.NaN()
	let float64s = ($.typedSliceOf(Float64Array, [3, nan, -1, math.Inf(1), 2, nan, math.Inf(-1), 0.5]) as $.Slice<number>)
	sort2.Float64s($.goSlice(float64s, 1, 7))
	fmt.Println("Float64s in part:", $.interfaceValue(float64s, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))))
	slices.Sort(float64s)
	fmt.Println("Float64 slice:", $.interfaceValue(float64s, "[]float64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float64"))), slices.IsSorted(float64s))
	let float32s = ($.typedSliceOf(Float32Array, [3, globalThis.Math.fround(nan), -1, 2]) as $.Slice<number>)
	slices.Sort(float32s)
	fmt.Println("Float32 slice:", $.interfaceValue(float32s, "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))))
	let int32s = ($.typedSliceOf(Int32Array, [5, -3, 100, 2, 10]) as $.Slice<number>)
	slices.Sort($.goSlice(int32s, undefined, 3))
	fmt.Println("Int32 slice:", $.interfaceValue(int32s, "[]int32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int32"))))
	let int64s = $.arrayToSlice<bigint>([5n, -9223372036854775808n, 10n, 9223372036854775807n, -3n])
	slices.Sort(int64s)
	fmt.Println("Int64 slice:", $.interfaceValue(int64s, "[]int64", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int64"))))
	let texts = $.arrayToSlice<string>(["z", "\xf0\x90\x80\x80", "\xee\x80\x80", "a", "\xc3\xa9", ""])
	sort2.Strings(texts)
	fmt.Printf("Strings by byte: %+q %d\n", $.interfaceValue(texts, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.basicInterfaceValue(sort2.SearchStrings(texts, "\xee\x80\x80"), "int"))

	// Stable keeps the order of equal elements, also in many merged blocks.
	for (let __goscriptRangeTarget1 = $.arrayToSlice<number>([0, 1, 20, 21, 41, 1000]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let n = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
		let pairs = ($.makeSlice<number[]>(n, undefined, undefined, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))) as pairList)
		for (let __goscriptRangeTarget0 = pairs, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow1.length; i++) {
			$.assignFieldValue((__goscriptRangeWindow1.backing as any[])[__goscriptRangeWindow1.offset + i], $.arrayValue([(i * 7919) % 13, i]), __goscriptStatic9())
		}
		sort2.Stable($.pointerValueOrNil($.namedValueInterfaceValue<sort2.Interface | null>(pairs, "main.pairList", __goscriptStatic10(), __goscriptStatic11(), __goscriptStatic12()))!)
		let ordered = slices.IsSortedFunc((pairs as pairList), $.functionValue((a: number[], b: number[]): number => {
			return slices.Compare($.goSlice(a, undefined, undefined), $.goSlice(b, undefined, undefined))
		}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))
		sort2.Sort($.pointerValueOrNil(sort2.Reverse($.pointerValueOrNil($.namedValueInterfaceValue<sort2.Interface | null>(pairs, "main.pairList", __goscriptStatic10(), __goscriptStatic11(), __goscriptStatic12()))!))!)
		fmt.Println("Stable:", $.basicInterfaceValue(n, "int"), ordered, (sort2.IsSorted($.pointerValueOrNil(sort2.Reverse($.pointerValueOrNil($.namedValueInterfaceValue<sort2.Interface | null>(pairs, "main.pairList", __goscriptStatic10(), __goscriptStatic11(), __goscriptStatic12()))!))!) as boolean))
	}

	// A function variable can be nil, which only matters when it is called.
	let [byLength, err] = lessByLength(texts)
	await sort2.SliceStable($.interfaceValue(texts, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), byLength)
	fmt.Printf("By length: %+q %v %v\n", $.interfaceValue(texts, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), await sort2.SliceIsSorted($.interfaceValue(texts, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), byLength), (err as any))
	let __goscriptTuple0: any = lessByLength(null)
	byLength = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	await sort2.Slice($.interfaceValue($.goSlice(texts, undefined, 1), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), byLength)
	fmt.Println("Nil less:", byLength == null, await sort2.SliceIsSorted($.interfaceValue($.goSlice(texts, undefined, 1), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), byLength), (err as any))

	await $.println("test finished")
}

export function lessByLength(texts: $.Slice<string>): [((i: number, j: number) => boolean | globalThis.Promise<boolean>) | null, $.GoError] {
	if ($.sliceLen(texts) == 0) {
		return [(null as ((i: number, j: number) => boolean | globalThis.Promise<boolean>) | null), fmt.Errorf("no texts")]
	}
	return [$.functionValue((i: number, j: number): boolean => {
		return $.stringLen($.plainSliceIndex(texts!, i)) < $.stringLen($.plainSliceIndex(texts!, j))
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)), null]
}

export function pairList_Len(p: pairList): number {
	return $.sliceLen((p as pairList))
}

export function pairList_Less(p: pairList, i: number, j: number): boolean {
	return ($.plainSliceIndex(p!, i))[0] < ($.plainSliceIndex(p!, j))[0]
}

export function pairList_Swap(p: pairList, i: number, j: number): void {
	let __goscriptAssign2_0: number[] = $.cloneArrayValue($.plainSliceIndex(p!, j))
	let __goscriptAssign2_1: number[] = $.cloneArrayValue($.plainSliceIndex(p!, i))
	$.assignFieldValue($.sliceElems(p!)[$.sliceSlot(p!, i)], __goscriptAssign2_0, __goscriptStatic9())
	$.assignFieldValue($.sliceElems(p!)[$.sliceSlot(p!, j)], __goscriptAssign2_1, __goscriptStatic9())
}

export function nameList_First(n: nameList): string {
	return $.plainSliceIndex(n!, 0)
}

export function sortedPair(a: number, b: number): number {
	let pair = $.arrayToSlice<number>([a, b])
	sort2.Slice($.interfaceValue(pair, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.functionValue((i: number, j: number): boolean => {
		return $.plainSliceIndex(pair!, i) < $.plainSliceIndex(pair!, j)
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)))
	return ($.plainSliceIndex(pair!, 0) * 10) + $.plainSliceIndex(pair!, 1)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Len: (receiver: any) => (byFreq_Len as any)($.pointerValue(receiver)), Less: (receiver: any, ...args: any[]) => (byFreq_Less as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Swap: (receiver: any, ...args: any[]) => (byFreq_Swap as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), sort: (receiver: any, ...args: any[]) => (byFreq_sort as any)(receiver, ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.byFreq")))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("sort", [["a", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({First: (receiver: any) => (nameList_First as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"), "main.nameList"))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([$.methodSignature("First", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({Len: (receiver: any) => (sort2.IntSlice_Len as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Less: (receiver: any, ...args: any[]) => (sort2.IntSlice_Less as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Search: (receiver: any, ...args: any[]) => (sort2.IntSlice_Search as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Sort: (receiver: any) => (sort2.IntSlice_Sort as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Swap: (receiver: any, ...args: any[]) => (sort2.IntSlice_Swap as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "sort.IntSlice"))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ([$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Search", [["x", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Sort"), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]])])
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({Len: (receiver: any) => (pairList_Len as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Less: (receiver: any, ...args: any[]) => (pairList_Less as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Swap: (receiver: any, ...args: any[]) => (pairList_Swap as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), "main.pairList"))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ([$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Less", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Swap", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]])])
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
