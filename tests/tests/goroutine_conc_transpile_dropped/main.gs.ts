// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as sync from "@goscript/sync/index.js"
import * as conc from "@goscript/github.com/aperturerobotics/util/conc/index.js"

export const children: number = 16

export const leaves: number = 8

export async function main(): globalThis.Promise<void> {
	let mu = $.varRef($.markAsStructValue(new sync.Mutex()))
	let completed = 0

	let q = await conc.NewConcurrentQueue(16, null)

	let leaf = $.functionValue(async () => {
		// Await-free CPU span: a tight loop with no I/O or channel op.
		let sum = 0
		for (let i = 0; i < 200000; i++) {
			sum += i * 3
		}
		sum
		await mu.value.Lock()
		completed++
		mu.value.Unlock()
	}, __goscriptStatic0())

	let child = $.functionValue(async () => {
		let jobs: $.Slice<(() => void) | null> = $.makeSlice<(() => void) | null>(0, 8)
		for (let __rangeIndex = 0; __rangeIndex < 8; __rangeIndex++) {
			jobs = $.appendOne(jobs, leaf, $.appendZeros.nil)
		}
		await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as conc.ConcurrentQueue).Enqueue(jobs) : conc.ConcurrentQueue.prototype.Enqueue.call(q, jobs))
	}, __goscriptStatic0())

	let root = $.functionValue(async () => {
		let jobs: $.Slice<(() => void) | null> = $.makeSlice<(() => void) | null>(0, 16)
		for (let __rangeIndex = 0; __rangeIndex < 16; __rangeIndex++) {
			jobs = $.appendOne(jobs, child, $.appendZeros.nil)
		}
		await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as conc.ConcurrentQueue).Enqueue(jobs) : conc.ConcurrentQueue.prototype.Enqueue.call(q, jobs))
	}, __goscriptStatic0())

	await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as conc.ConcurrentQueue).Enqueue($.arrayToSlice<(() => void) | null>([root])) : conc.ConcurrentQueue.prototype.Enqueue.call(q, $.arrayToSlice<(() => void) | null>([root])))

	{
		let err = await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as conc.ConcurrentQueue).WaitIdle(context.Background(), null) : conc.ConcurrentQueue.prototype.WaitIdle.call(q, context.Background(), null))
		if (err != null) {
			await $.println("WaitIdle error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}

	if (completed == 128) {
		await $.println("all 128 leaves completed")
	} else {
		await $.println("INCOMPLETE")
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
