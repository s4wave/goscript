// Generated file based on main_return_exits.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as time from "@goscript/time/index.js"

export async function main(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	// A ticker that nobody stops, and a goroutine that receives from it.
	let ticker = time.NewTicker(3600000000000n)
	$.go(async () => {
		while (true) {
			let __goscriptRange0 = await $.chanRecvWithOk($.pointerValue<time.Ticker>(ticker).C)
			if (!__goscriptRange0.ok) {
				break
			}
			await $.println("tick")
		}
	})

	// A timer that would print after main has returned.
	time.AfterFunc(2000000000n, $.functionValue(async () => {
		await $.println("timer fired after main")
	}, __goscriptStatic0()))

	// A goroutine that waits forever.
	let started = $.makeChannel<boolean>(0, false, "both")
	$.go(async () => {
		await $.chanSend(started, true)
		await $.chanRecv($.makeChannel<boolean>(0, false, "both"))
	})
	await $.chanRecv(started)

	__defer.defer(async () => { await $.println("deferred") })
	await $.println("main returns")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
