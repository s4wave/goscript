// Generated file based on issue_118_goroutine_starvation.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as time from "@goscript/time/index.js"

export async function main(): globalThis.Promise<void> {
	// A host timer must progress while another goroutine keeps yielding.
	let done = $.makeChannel<{}>(0, {}, "both")
	time.AfterFunc(1000000n, $.functionValue(() => {
		done.close()
	}, __goscriptStatic0()))

	// Gosched crosses a host task boundary rather than merely a microtask.
	while (true) {
		const __goscriptSelect0 = await $.selectStatement([[done]], true)
		switch (__goscriptSelect0.id) {
			case 0:
			{
				await $.println("host task ran")
				return
				break
			}
			default:
			{
				await runtime.Gosched()
				break
			}
		}
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
