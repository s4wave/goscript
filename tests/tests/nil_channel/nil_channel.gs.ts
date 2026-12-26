// Generated file based on nil_channel.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	// Test nil channel operations

	// Test 1: Using nil channel in select with default
	await $.println("Test 1: Select with nil channel and default")
	let nilCh: $.Channel<number> | null = null! as $.Channel<number> | null

	const __goscriptSelect0 = await $.selectStatement([[nilCh, 42], [nilCh]], true)
	switch (__goscriptSelect0.id) {
		case 0:
		{
			await $.println("ERROR: Should not send to nil channel")
			break
		}
		case 1:
		{
			await $.println("ERROR: Should not receive from nil channel")
			break
		}
		default:
		{
			await $.println("PASS: Default case executed correctly")
			break
		}
	}

	// Test 2: Multiple nil channels in select with default
	await $.println("\nTest 2: Select with multiple nil channels and default")
	let nilCh1: $.Channel<string> | null = null! as $.Channel<string> | null
	let nilCh2: $.Channel<string> | null = null! as $.Channel<string> | null

	const __goscriptSelect1 = await $.selectStatement([[nilCh1, "test"], [nilCh2], [nilCh1]], true)
	switch (__goscriptSelect1.id) {
		case 0:
		{
			await $.println("ERROR: Should not send to nil channel 1")
			break
		}
		case 1:
		{
			await $.println("ERROR: Should not receive from nil channel 2")
			break
		}
		case 2:
		{
			let msg = __goscriptSelect1.value
			await $.println("ERROR: Should not receive from nil channel 1:", msg)
			break
		}
		default:
		{
			await $.println("PASS: Default case executed with multiple nil channels")
			break
		}
	}

	// Test 3: Mix of nil and valid channels in select
	await $.println("\nTest 3: Select with mix of nil and valid channels")
	let nilCh3: $.Channel<boolean> | null = null! as $.Channel<boolean> | null
	let validCh = $.makeChannel<boolean>(1, false, "both")
	await $.chanSend(validCh, true)

	const __goscriptSelect2 = await $.selectStatement([[nilCh3, true], [nilCh3], [validCh]], true)
	switch (__goscriptSelect2.id) {
		case 0:
		{
			await $.println("ERROR: Should not send to nil channel")
			break
		}
		case 1:
		{
			await $.println("ERROR: Should not receive from nil channel")
			break
		}
		case 2:
		{
			let val = __goscriptSelect2.value
			await $.println("PASS: Received from valid channel:", val)
			break
		}
		default:
		{
			await $.println("ERROR: Should not hit default with valid channel ready")
			break
		}
	}

	// Test 4: Short-declared channel can later be disabled by assigning nil
	await $.println("\nTest 4: Short-declared channel can be nilled")
	let ch: $.Channel<number> | null = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(ch, 7)

	const __goscriptSelect3 = await $.selectStatement([[ch]], true)
	switch (__goscriptSelect3.id) {
		case 0:
		{
			let val = __goscriptSelect3.value
			await $.println("PASS: Received from short-declared channel:", val)
			break
		}
		default:
		{
			await $.println("ERROR: Short-declared channel should be ready")
			break
		}
	}

	ch = null
	const __goscriptSelect4 = await $.selectStatement([[ch]], true)
	switch (__goscriptSelect4.id) {
		case 0:
		{
			await $.println("ERROR: Should not receive from nilled short-declared channel")
			break
		}
		default:
		{
			await $.println("PASS: Nilled short-declared channel is disabled")
			break
		}
	}

	await $.println("\nAll nil channel tests completed")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
