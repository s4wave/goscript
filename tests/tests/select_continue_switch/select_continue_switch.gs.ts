// Generated file based on select_continue_switch.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function run(frames: $.Channel<number> | null, done: $.Channel<string> | null): globalThis.Promise<string> {
	let command = true
	let out = ""
	while (true) {
		if (command) {
			const __goscriptSelect0 = await $.selectStatement([[done]], true)
			switch (__goscriptSelect0.id) {
				case 0:
				{
					let result = __goscriptSelect0.value
					out += result
					command = false
					continue
					break
				}
				default:
				{
					break
				}
			}
		}
		const __goscriptSelect1 = await $.selectStatement([[frames], [done]])
		switch (__goscriptSelect1.id) {
			case 0:
			{
				let frame = __goscriptSelect1.value
				switch (frame) {
					case 1:
					{
						if (command) {
							out += "busy "
							continue
						}
						out += "input "
						break
					}
					case 2:
					{
						out += "resize "
						continue
						break
					}
					case 3:
					{
						return out + "close"
						break
					}
				}
				break
			}
			default:
			{
				let result = __goscriptSelect1.value
				out += result
				command = false
				break
			}
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function first(ch: $.Channel<number> | null, skip: boolean): globalThis.Promise<number> {
	const __goscriptSelect2 = await $.selectStatement([[ch]])
	switch (__goscriptSelect2.id) {
		default:
		{
			let v = __goscriptSelect2.value
			let ok = __goscriptSelect2.ok
			if (skip || !ok) {
				break
			}
			return v
			break
		}
	}
	return -1
}

export async function drain(ch: $.Channel<number> | null): globalThis.Promise<number> {
	let sum = 0
	loop: while (true) {
		wait: {
			const __goscriptSelect3 = await $.selectStatement([[ch]])
			switch (__goscriptSelect3.id) {
				default:
				{
					let v = __goscriptSelect3.value
					for (let __rangeIndex = 0; __rangeIndex < 3; __rangeIndex++) {
						if (v == 2) {
							break wait
						}
						if (v == 3) {
							break loop
						}
						sum += v
					}
					continue loop
					break
				}
			}
		}
		sum += 100
	}
	return sum
}

export async function retry(ch: $.Channel<number> | null): globalThis.Promise<number> {
	let tries = 0
	const __goscriptSelect4 = await $.selectStatement([[ch]])
	__goscriptSwitch0: switch (__goscriptSelect4.id) {
		default:
		{
			let v = __goscriptSelect4.value
			again: while (true) {
				tries++

				if (tries < v) {
					continue again
				}
				break
			}
			if (tries == v) {
				break __goscriptSwitch0
			}
			return 0
			break
		}
	}
	return tries
}

export async function serve(started: $.Channel<boolean> | null): globalThis.Promise<number> {
	await $.chanSend(started, true)
	const __goscriptSelect5 = await $.selectStatement([])
	switch (__goscriptSelect5.id) {
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function main(): globalThis.Promise<void> {
	let frames = $.makeChannel<number>(3, 0, "both")
	let done = $.makeChannel<string>(1, "", "both")
	await $.chanSend(frames, 2)
	await $.chanSend(frames, 1)
	await $.chanSend(frames, 3)
	await $.chanSend(done, "done ")
	await $.println(await run(frames, done))

	let nums = $.makeChannel<number>(4, 0, "both")
	await $.chanSend(nums, 7)
	await $.chanSend(nums, 8)
	await $.println(await first(nums, false), await first(nums, true))
	await $.chanSend(nums, 1)
	await $.chanSend(nums, 2)
	await $.chanSend(nums, 3)
	await $.println(await drain(nums))
	await $.chanSend(nums, 4)
	await $.println(await retry(nums))
	let started = $.makeChannel<boolean>(0, false, "both")
	const __goscriptDeferArg0 = started
	$.go(async () => { await serve(__goscriptDeferArg0) })
	await $.println(await $.chanRecv(started))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
