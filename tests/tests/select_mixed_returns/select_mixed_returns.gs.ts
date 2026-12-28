// Generated file based on select_mixed_returns.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as time from "@goscript/time/index.js"

export async function testMixedReturns(ctx: context.Context | null): globalThis.Promise<string> {
	let ch1 = $.makeChannel<string>(1, "", "both")
	let ch2 = $.makeChannel<number>(1, 0, "both")
	let ch3 = $.makeChannel<boolean>(1, false, "both")
	let ch4 = $.makeChannel<number>(1, 0, "both")
	let ch5 = $.makeChannel<$.Slice<number>>(1, null! as $.Slice<number>, "both")

	// Pre-populate only one channel to make the test deterministic
	await $.chanSend(ch2, 42)

	const __goscriptSelect0 = await $.selectStatement([[((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null)], [ch1], [ch2], [ch3], [ch4], [ch5]], true)
	switch (__goscriptSelect0.id) {
		case 0:
		{
			await $.println("Context done, returning")
			return "context_done"
			break
		}
		case 1:
		{
			let msg = __goscriptSelect0.value
			await $.println("Received from ch1:", msg)
			return "ch1_result"
			break
		}
		case 2:
		{
			let num = __goscriptSelect0.value
			await $.println("Received from ch2:", num)
			await $.println("Processing ch2 value...")
			break
		}
		case 3:
		{
			let flag = __goscriptSelect0.value
			await $.println("Received from ch3:", flag)
			return "ch3_result"
			break
		}
		case 4:
		{
			let val = __goscriptSelect0.value
			await $.println("Received from ch4:", $.printNumber(val, "float64"))
			await $.println("Processing ch4 value...")
			break
		}
		case 5:
		{
			await $.println("Received from ch5")
			await $.println("Processing ch5 data...")
			break
		}
		default:
		{
			await $.println("No channels ready, using default")
			break
		}
	}

	// This code should execute when cases 2, 4, 5, or default are selected
	await $.println("Continuing execution after select")
	await $.println("Performing additional work...")

	// Simulate some work
	await time.Sleep(10000000n)

	return "completed_normally"
}

export async function testReturnCase(ctx: context.Context | null): globalThis.Promise<string> {
	let ch1 = $.makeChannel<string>(1, "", "both")
	let ch2 = $.makeChannel<number>(1, 0, "both")
	let ch3 = $.makeChannel<boolean>(1, false, "both")
	let ch4 = $.makeChannel<number>(1, 0, "both")
	let ch5 = $.makeChannel<$.Slice<number>>(1, null! as $.Slice<number>, "both")

	// Pre-populate ch1 to trigger a returning case
	await $.chanSend(ch1, "test_message")

	const __goscriptSelect1 = await $.selectStatement([[ch1], [ch2], [ch3], [ch4], [ch5]], true)
	switch (__goscriptSelect1.id) {
		case 0:
		{
			let msg = __goscriptSelect1.value
			await $.println("Received from ch1:", msg)
			return "ch1_result"
			break
		}
		case 1:
		{
			let num = __goscriptSelect1.value
			await $.println("Received from ch2:", num)
			await $.println("Processing ch2 value...")
			break
		}
		case 2:
		{
			let flag = __goscriptSelect1.value
			await $.println("Received from ch3:", flag)
			return "ch3_result"
			break
		}
		case 3:
		{
			let val = __goscriptSelect1.value
			await $.println("Received from ch4:", $.printNumber(val, "float64"))
			await $.println("Processing ch4 value...")
			break
		}
		case 4:
		{
			await $.println("Received from ch5")
			await $.println("Processing ch5 data...")
			break
		}
		default:
		{
			await $.println("No channels ready, using default")
			break
		}
	}

	// This code should NOT execute for ch1 case (which returns)
	await $.println("Continuing execution after select")
	await $.println("Performing additional work...")

	// Simulate some work
	await time.Sleep(10000000n)

	return "completed_normally"
}

export async function main(): globalThis.Promise<void> {
	let ctx = context.Background()

	await $.println("Test 1: Non-returning case (ch2)")
	let result1 = await testMixedReturns(ctx)
	await $.println("Final result:", result1)

	await $.println()
	await $.println("Test 2: Returning case (ch1)")
	let result2 = await testReturnCase(ctx)
	await $.println("Final result:", result2)

	await $.println()
	await $.println("All tests completed")
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
