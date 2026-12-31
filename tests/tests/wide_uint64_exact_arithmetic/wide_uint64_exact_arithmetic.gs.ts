// Generated file based on wide_uint64_exact_arithmetic.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type mask = bigint

export async function printBoxed(u: any, i: any, m: any): globalThis.Promise<void> {
	await $.println("boxed:", $.mustTypeAssert<bigint>(u, /* @__PURE__ */ $.basicType("uint64")), $.mustTypeAssert<bigint>(i, /* @__PURE__ */ $.basicType("int64")), $.mustTypeAssert<mask>(m, /* @__PURE__ */ $.basicType("uint64", "main.mask")))
}

export async function main(): globalThis.Promise<void> {
	let acc = 1n
	acc = $.uint64Add(($.uint64Mul(acc, 6364136223846793005n)), 1442695040888963407n)
	acc = $.uint64Xor(acc, $.uint64Shr(acc, 33))
	await $.println("lcg-xor:", acc)

	let large = 9007199254740993n
	await $.println("mul-over-2^53:", $.uint64Mul(large, 3n))

	let max = 18446744073709551615n
	await $.println("wrap-add:", $.uint64Add(max, 2n))

	let mixed = 6n
	await $.println("mixed-add-shift-mod:", mixed)

	await printBoxed($.basicInterfaceValue(9223372036854775809n, "uint64"), $.basicInterfaceValue(-4611686018427387903n, "int64"), $.namedValueInterfaceValue<any>(3458764513820540928n, "main.mask", {}, /* @__PURE__ */ $.basicType("uint64", "main.mask")))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
