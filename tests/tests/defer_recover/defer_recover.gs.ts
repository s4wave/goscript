// Generated file based on defer_recover.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function safeDivide(a: number, b: number): [number, boolean] {
	let result = 0
	let ok = false
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					result = -1
					ok = false
				}
			}
		})() })
		if (b == 0) {
			$.panic("division by zero")
		}
		const __goscriptReturn0: [number, boolean] = [$.intQuo(a, b), true]
		result = __goscriptReturn0[0]
		ok = __goscriptReturn0[1]
		__defer.dispose()
		return [result, ok]
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return [result, ok]
}

export async function mustPanic(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			{
				let r = $.recover(__goscriptPanic)
				if (r != null) {
					await $.println("recovered:", $.mustTypeAssert<string>(r, /* @__PURE__ */ $.basicType("string")))
				}
			}
		})() })
		$.panic("boom")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

export async function noPanic(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			{
				let r = $.recover(__goscriptPanic)
				if (r != null) {
					await $.println("should not happen")
				} else {
					await $.println("nothing to recover")
				}
			}
		})() })
		await $.println("noPanic body")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

export async function main(): globalThis.Promise<void> {
	let [q, ok] = safeDivide(10, 2)
	await $.println("10/2 =", q, ok)
	let __goscriptTuple0: any = safeDivide(1, 0)
	q = __goscriptTuple0[0]
	ok = __goscriptTuple0[1]
	await $.println("1/0 =", q, ok)
	await mustPanic()
	await noPanic()
	await $.println("main done")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
