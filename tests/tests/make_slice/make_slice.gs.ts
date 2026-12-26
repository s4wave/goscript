// Generated file based on make_slice.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	await $.println("--- Testing make() with slices ---")

	// Test 1: Basic make with length only
	await $.println("--- Basic make with length only ---")
	let s1 = $.makeSlice<number>(5, undefined, "number")
	await $.println("len(s1):", $.sliceLen(s1))
	await $.println("cap(s1):", $.cap(s1))

	// Test 2: Make with length and capacity
	await $.println("--- Make with length and capacity ---")
	let s2 = $.makeSlice<number>(3, 10, "number")
	await $.println("len(s2):", $.sliceLen(s2))
	await $.println("cap(s2):", $.cap(s2))

	// Test 3: Make bytes with zero length, large capacity
	await $.println("--- Make bytes with zero length, large capacity ---")
	let b1 = $.makeSlice<number>(0, 100000, "byte")
	await $.println("len(b1):", $.sliceLen(b1))
	await $.println("cap(b1):", $.cap(b1))

	// Test 4: Make bytes with length and capacity
	await $.println("--- Make bytes with length and capacity ---")
	let b2 = $.makeSlice<number>(10, 50, "byte")
	await $.println("len(b2):", $.sliceLen(b2))
	await $.println("cap(b2):", $.cap(b2))

	// Test 5: Make with zero capacity
	await $.println("--- Make with zero capacity ---")
	let s3 = $.makeSlice<number>(0, 0, "number")
	await $.println("len(s3):", $.sliceLen(s3))
	await $.println("cap(s3):", $.cap(s3))

	// Test 6: Make with equal length and capacity
	await $.println("--- Make with equal length and capacity ---")
	let s4 = $.makeSlice<string>(7, 7, "string")
	await $.println("len(s4):", $.sliceLen(s4))
	await $.println("cap(s4):", $.cap(s4))

	// Test 7: Append to slice with extra capacity
	await $.println("--- Append to slice with extra capacity ---")
	let s5: $.Slice<number> = $.makeSlice<number>(2, 5, "number")
	$.sliceElems(s5!)[$.sliceSlot(s5!, 0)] = 10
	$.sliceElems(s5!)[$.sliceSlot(s5!, 1)] = 20
	await $.println("Before append - len:", $.sliceLen(s5), "cap:", $.cap(s5))
	s5 = $.appendOne(s5, 30)
	await $.println("After append - len:", $.sliceLen(s5), "cap:", $.cap(s5))
	await $.println("s5[2]:", $.plainSliceIndex(s5!, 2))

	// Test 8: Append to bytes with extra capacity
	await $.println("--- Append to bytes with extra capacity ---")
	let b3: $.Slice<number> = $.makeSlice<number>(1, 10, "byte")
	$.sliceElems(b3!)[$.sliceSlot(b3!, 0)] = 65
	await $.println("Before append - len:", $.sliceLen(b3), "cap:", $.cap(b3))
	b3 = $.append(b3, 66, $.byteSliceHint)
	await $.println("After append - len:", $.sliceLen(b3), "cap:", $.cap(b3))
	await $.println("b3[0]:", $.typedSliceIndex(b3!, 0))
	await $.println("b3[1]:", $.typedSliceIndex(b3!, 1))

	// Test 9: Large capacity slice
	await $.println("--- Large capacity slice ---")
	let large = $.makeSlice<number>(5, 1000000, "number")
	await $.println("len(large):", $.sliceLen(large))
	await $.println("cap(large):", $.cap(large))

	// Test 10: Zero length, various capacities
	await $.println("--- Zero length, various capacities ---")
	let z1 = $.makeSlice<number>(0, 1, "byte")
	let z2 = $.makeSlice<number>(0, 100, "byte")
	let z3 = $.makeSlice<number>(0, 10000, "byte")
	await $.println("z1 - len:", $.sliceLen(z1), "cap:", $.cap(z1))
	await $.println("z2 - len:", $.sliceLen(z2), "cap:", $.cap(z2))
	await $.println("z3 - len:", $.sliceLen(z3), "cap:", $.cap(z3))

	// Test 11: Slice operations on made slices
	await $.println("--- Slice operations on made slices ---")
	let s6 = $.makeSlice<number>(10, 20, "number")
	for (let __goscriptSliceWindow0 = $.sliceRange(s6), i = 0; i < 10; i++) {
		;(__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] = i * 10
	}
	let sub = $.goSlice(s6, 2, 5)
	await $.println("sub - len:", $.sliceLen(sub), "cap:", $.cap(sub))
	await $.println("sub[0]:", $.plainSliceIndex(sub!, 0))
	await $.println("sub[2]:", $.plainSliceIndex(sub!, 2))

	// Test 12: String slices with capacity
	await $.println("--- String slices with capacity ---")
	let str = $.makeSlice<string>(3, 8, "string")
	$.sliceElems(str!)[$.sliceSlot(str!, 0)] = "hello"
	$.sliceElems(str!)[$.sliceSlot(str!, 1)] = "world"
	$.sliceElems(str!)[$.sliceSlot(str!, 2)] = "test"
	await $.println("str - len:", $.sliceLen(str), "cap:", $.cap(str))
	await $.println("str[1]:", $.plainSliceIndex(str!, 1))

	// Test 13: Elements nobody wrote are zero values of their own type
	await $.println("--- Unwritten elements ---")
	let u64 = $.makeSlice<bigint>(2, 4, "bigint")
	let i64 = $.makeSlice<bigint>(2, undefined, "bigint")
	let c128 = $.makeSlice<$.Complex>(2, undefined, undefined, () => $.complex(0, 0))
	await $.println("u64[1] | 4:", $.uint64Or($.plainSliceIndex(u64!, 1), 4n))
	await $.println("u64[:4][3] + 1:", $.uint64Add($.plainSliceIndex($.goSlice(u64, undefined, 4)!, 3), 1n))
	await $.println("i64[1] - 1:", $.int64Sub($.plainSliceIndex(i64!, 1), 1n))
	await $.println("zero:", $.plainSliceIndex(u64!, 0) == 0n, $.plainSliceIndex(i64!, 0) == 0n)
	$.sliceElems(c128!)[$.sliceSlot(c128!, 1)] = $.complexAdd($.sliceElems(c128!)[$.sliceSlot(c128!, 1)], $.complex(1, 2))
	await $.println("c128:", $.int($.real($.plainSliceIndex(c128!, 1))), $.arrayEqual($.plainSliceIndex(c128!, 0), $.complex(0, 0)))

	await $.println("--- All tests completed ---")

	await wide()
}

export async function wide(): globalThis.Promise<void> {
	let a: $.Slice<bigint> = $.appendOne($.makeSlice<bigint>(2, undefined, "bigint"), 7n)
	a = $.appendValues(a, undefined, 8n, 9n)
	let b = $.goSlice($.makeSlice<bigint>(1, 4, "bigint"), undefined, 3)
	await $.println("wide", $.plainSliceIndex(a!, 0) == 0n, $.plainSliceIndex(a!, 2) == 7n, $.plainSliceIndex(a!, 4) == 9n, $.plainSliceIndex(b!, 0) == 0n, $.plainSliceIndex(b!, 2) == 0n)
	let m = $.makeMap<bigint, string>([[0n, "zero"], [7n, "seven"]])
	await $.println("wide keys", $.mapGet<bigint, string, string>(m, $.plainSliceIndex(a!, 1), "")[0], $.mapGet<bigint, string, string>(m, $.plainSliceIndex(a!, 2), "")[0], $.comparableEqual($.basicInterfaceValue($.plainSliceIndex(a!, 0), "uint64"), $.basicInterfaceValue(0n, "uint64")), $.comparableEqual($.basicInterfaceValue($.plainSliceIndex(a!, 2), "uint64"), $.basicInterfaceValue(7n, "uint64")))
	switch ($.plainSliceIndex(a!, 1)) {
		case 0n:
		{
			await $.println("wide zero")
			break
		}
		default:
		{
			await $.println("wide other")
			break
		}
	}
	let c = $.appendOne<$.Complex>(null, $.complex(2, 0), $.appendZeros.complex)
	await $.println("complex", $.arrayEqual($.plainSliceIndex(c!, 0), $.complex(2, 0)), $.real($.plainSliceIndex(c!, 0)) == 2)
	let d = $.makeSlice<$.Complex>(1, 2, undefined, () => $.complex(0, 0))
	let e = $.makeSlice<$.Complex>(1, undefined, undefined, () => $.complex(0, 0))
	$.sliceElems(d!)[$.sliceSlot(d!, 0)] = $.complexAdd($.sliceElems(d!)[$.sliceSlot(d!, 0)], $.complex(0, 2))
	await $.println("complex made", $.imag($.plainSliceIndex(d!, 0)) == 2, $.arrayEqual($.plainSliceIndex($.goSlice(d, undefined, 2)!, 1), $.complex(0, 0)), $.comparableEqual($.basicInterfaceValue($.plainSliceIndex($.goSlice(d, undefined, 2)!, 1), "complex128"), $.basicInterfaceValue($.complex(0, 0), "complex128")), $.comparableEqual($.basicInterfaceValue($.plainSliceIndex(e!, 0), "complex64"), $.basicInterfaceValue($.complex(0, 0), "complex64")))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
