// Generated file based on select_statement.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function main(): globalThis.Promise<void> {
	// Test 1: Simple deterministic select with default
	// Create a buffered channel so sends don't block
	let ch1 = $.makeChannel<string>(1, "", "both")

	// First test: empty channel, should hit default
	const __goscriptSelect0 = await $.selectStatement([[ch1]], true)
	switch (__goscriptSelect0.id) {
		case 0:
		{
			let msg = __goscriptSelect0.value
			await $.println("TEST1: Received unexpected value:", msg)
			break
		}
		default:
		{
			await $.println("TEST1: Default case hit correctly")
			break
		}
	}

	// Now put something in the channel
	await $.chanSend(ch1, "hello")

	// Second test: should read from channel
	const __goscriptSelect1 = await $.selectStatement([[ch1]], true)
	switch (__goscriptSelect1.id) {
		case 0:
		{
			let msg = __goscriptSelect1.value
			await $.println("TEST2: Received expected value:", msg)
			break
		}
		default:
		{
			await $.println("TEST2: Default case hit unexpectedly")
			break
		}
	}

	// Test 3: Select with channel closing and ok value
	let ch2 = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(ch2, 42)
	ch2.close()

	// First receive gets the buffered value
	const __goscriptSelect2 = await $.selectStatement([[ch2]], true)
	switch (__goscriptSelect2.id) {
		case 0:
		{
			let val = __goscriptSelect2.value
			let ok = __goscriptSelect2.ok
			if (ok) {
				await $.println("TEST3: Received buffered value with ok==true:", val)
			} else {
				await $.println("TEST3: Unexpected ok==false")
			}
			break
		}
		default:
		{
			await $.println("TEST3: Default hit unexpectedly")
			break
		}
	}

	// Second receive gets the zero value with ok==false
	const __goscriptSelect3 = await $.selectStatement([[ch2]], true)
	switch (__goscriptSelect3.id) {
		case 0:
		{
			let val = __goscriptSelect3.value
			let ok = __goscriptSelect3.ok
			if (ok) {
				await $.println("TEST4: Unexpected ok==true:", val)
			} else {
				await $.println("TEST4: Received zero value with ok==false:", val)
			}
			break
		}
		default:
		{
			await $.println("TEST4: Default hit unexpectedly")
			break
		}
	}

	// Test 5: Send operations
	let ch3 = $.makeChannel<number>(1, 0, "both")

	// First send should succeed (buffer not full)
	const __goscriptSelect4 = await $.selectStatement([[ch3, 5]], true)
	switch (__goscriptSelect4.id) {
		case 0:
		{
			await $.println("TEST5: Sent value successfully")
			break
		}
		default:
		{
			await $.println("TEST5: Default hit unexpectedly")
			break
		}
	}

	// Second send should hit default (buffer full)
	const __goscriptSelect5 = await $.selectStatement([[ch3, 10]], true)
	switch (__goscriptSelect5.id) {
		case 0:
		{
			await $.println("TEST6: Sent unexpectedly")
			break
		}
		default:
		{
			await $.println("TEST6: Default hit correctly (channel full)")
			break
		}
	}

	// Test 7: Multiple channel select (with known values)
	let ch4 = $.makeChannel<string>(1, "", "both")
	let ch5 = $.makeChannel<string>(1, "", "both")

	await $.chanSend(ch4, "from ch4")

	// Should select ch4 because it has data, ch5 is empty
	const __goscriptSelect6 = await $.selectStatement([[ch4], [ch5]])
	switch (__goscriptSelect6.id) {
		case 0:
		{
			let msg = __goscriptSelect6.value
			await $.println("TEST7: Selected ch4 correctly:", msg)
			break
		}
		default:
		{
			let msg = __goscriptSelect6.value
			await $.println("TEST7: Selected ch5 unexpectedly:", msg)
			break
		}
	}

	// Now ch4 is empty and ch5 is empty
	await $.chanSend(ch5, "from ch5")

	// Should select ch5 because it has data, ch4 is empty
	const __goscriptSelect7 = await $.selectStatement([[ch4], [ch5]])
	switch (__goscriptSelect7.id) {
		case 0:
		{
			let msg = __goscriptSelect7.value
			await $.println("TEST8: Selected ch4 unexpectedly:", msg)
			break
		}
		default:
		{
			let msg = __goscriptSelect7.value
			await $.println("TEST8: Selected ch5 correctly:", msg)
			break
		}
	}

	// Test 9: Channel closing test case for a separate test
	let chClose = $.makeChannel<boolean>(0, false, "both")
	chClose.close()
	let __goscriptRecv0 = await $.chanRecvWithOk(chClose)
	let val: boolean = __goscriptRecv0.value
	let ok: boolean = __goscriptRecv0.ok
	if (!ok) {
		await $.println("TEST9: Channel is closed, ok is false, val:", val)
	} else {
		await $.println("TEST9: Channel reports as not closed")
	}

	// Empty cases communicate; an empty default leaves the channel alone.
	let empty = $.makeChannel<number>(1, 0, "both")
	const __goscriptSelect8 = await $.selectStatement([[empty, 17]], true)
	switch (__goscriptSelect8.id) {
		case 0:
		{
			break
		}
		default:
		{
			$.panic("empty send case did not send")
			break
		}
	}
	const __goscriptSelect9 = await $.selectStatement([[empty]], true)
	switch (__goscriptSelect9.id) {
		case 0:
		{
			break
		}
		default:
		{
			$.panic("empty receive case did not receive")
			break
		}
	}
	const __goscriptSelect10 = await $.selectStatement([[empty]], true)
	switch (__goscriptSelect10.id) {
		case 0:
		{
			$.panic("empty default case received unexpectedly")
			break
		}
		default:
		{
			break
		}
	}

	// An empty body retains its receive assignment and closed-channel readiness.
	let value = 0
	await $.chanSend(empty, 23)
	const __goscriptSelect11 = await $.selectStatement([[empty]])
	switch (__goscriptSelect11.id) {
		default:
		{
			value = __goscriptSelect11.value
			break
		}
	}
	empty.close()
	const __goscriptSelect12 = await $.selectStatement([[empty]])
	switch (__goscriptSelect12.id) {
		default:
		{
			break
		}
	}
	await $.println("TEST10: Empty cases completed:", value, $.len(empty))

	// Each blocked select consumes exactly one of two concurrent sends.
	for (let __rangeIndex = 0; __rangeIndex < 16; __rangeIndex++) {
		let first = $.makeChannel<number>(1, 0, "both")
		let second = $.makeChannel<number>(1, 0, "both")
		let sent = $.makeChannel<{}>(2, {}, "both")
		$.go(async () => {
			await $.chanSend(first, 7)
			await $.chanSend(sent, {})
		})
		$.go(async () => {
			await $.chanSend(second, 9)
			await $.chanSend(sent, {})
		})
		let total = 0
		const __goscriptSelect13 = await $.selectStatement([[first], [second]])
		switch (__goscriptSelect13.id) {
			case 0:
			{
				total = __goscriptSelect13.value
				break
			}
			default:
			{
				total = __goscriptSelect13.value
				break
			}
		}
		await $.chanRecv(sent)
		await $.chanRecv(sent)
		if (($.len(first) + $.len(second)) != 1) {
			$.panic("select consumed an unselected value")
		}
		const __goscriptSelect14 = await $.selectStatement([[first], [second]])
		switch (__goscriptSelect14.id) {
			case 0:
			{
				let remaining = __goscriptSelect14.value
				total += remaining
				break
			}
			default:
			{
				let remaining = __goscriptSelect14.value
				total += remaining
				break
			}
		}
		if (total != 16) {
			$.panic("select lost a value")
		}
	}
	await $.println("TEST11: Concurrent select values preserved")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
