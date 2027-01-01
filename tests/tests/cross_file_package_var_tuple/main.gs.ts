// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_pick from "./pick.gs.ts"
import * as __goscript_package_init from "./__goscript_package_init.gs.ts"

export const defaultName: string = "default"

export var calls: number

export function __goscript_init_calls(): void {
	if (((calls) as any) === undefined) {
		calls = 0
	}
}

export function __goscript_get_calls(): number {
	if (((calls) as any) === undefined) {
		__goscript_init_calls()
	}
	return calls
}

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function count(): [number, number] {
	__goscript_set_calls(__goscript_get_calls() + 1)
	return [__goscript_get_calls(), __goscript_get_calls() * 10]
}

export let jobs: $.Channel<number> | null = await filledJobs()

export function __goscript_set_jobs(__goscriptValue: $.Channel<number> | null): void {
	jobs = __goscriptValue
}

export async function filledJobs(): globalThis.Promise<$.Channel<number> | null> {
	let filled = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(filled, 7)
	filled.close()
	return filled
}

export async function main(): globalThis.Promise<void> {
	await $.println(__goscript_pick.__goscript_get_name(), __goscript_pick.__goscript_get_known(), __goscript_pick.__goscript_get_size())
	await $.println("calls", __goscript_get_calls(), __goscript_pick.__goscript_get_second(), __goscript_pick.__goscript_get_third().value)
	await $.println("job", (await __goscript_pick.__goscript_init_job(), __goscript_pick.__goscript_get_job()), (await __goscript_pick.__goscript_init_open(), __goscript_pick.__goscript_get_open()))

	// Another file assigns the results, also through a pointer.
	let __goscriptAssign0_0: string = "changed"
	let __goscriptAssign0_1: number = 3
	__goscript_pick.__goscript_set_name(__goscriptAssign0_0)
	__goscript_pick.__goscript_set_size(__goscriptAssign0_1)
	__goscript_pick.__goscript_set_job(8)
	let p = __goscript_pick.__goscript_get_third()
	p!.value = 30
	await $.println("assigned", __goscript_pick.__goscript_get_name(), __goscript_pick.__goscript_get_size(), (await __goscript_pick.__goscript_init_job(), __goscript_pick.__goscript_get_job()), __goscript_pick.__goscript_get_third().value)

	// A receive declares its two results in a function too.
	const __goscriptTuple0 = await $.chanRecvWithOk(jobs)
	let value: number = __goscriptTuple0.value
	let ok: boolean = __goscriptTuple0.ok
	await $.println("closed", value, ok)
}

await __goscript_package_init.__goscript_package_init()

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
