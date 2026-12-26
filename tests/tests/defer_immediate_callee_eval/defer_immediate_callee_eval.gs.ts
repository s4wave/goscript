// Generated file based on defer_immediate_callee_eval.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function register(cb: (() => void) | null): globalThis.Promise<(() => void) | null> {
	await $.println("register")
	void (__goscriptAwait = cb!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	return $.functionValue(async () => {
		await $.println("release")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

export async function main(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		const __goscriptDeferCallee0 = await register($.functionValue(async () => {
			await $.println("callback")
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee0!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		await $.println("body")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
