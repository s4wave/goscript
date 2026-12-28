// Generated file based on float64.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	let a = 1.23
	let b = 4.56
	let c = 0

	c = a + b
	await $.println("a + b =", $.printNumber(c, "float64"))

	c = a - b
	await $.println("a - b =", $.printNumber(c, "float64"))

	c = a * b
	await $.println("a * b =", $.printNumber(c, "float64"))

	c = a / b
	await $.println("a / b =", $.printNumber(c, "float64"))

	// Assignment
	let d = 7.89
	c = d
	await $.println("c =", $.printNumber(c, "float64"))

	// More complex expression
	let e = ((a + b) * (c - d)) / a
	await $.println("(a + b) * (c - d) / a =", $.printNumber(e, "float64"))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
