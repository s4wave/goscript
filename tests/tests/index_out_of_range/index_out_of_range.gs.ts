// Generated file based on index_out_of_range.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export async function recoverMsg(label: string, fn: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			{
				let r = $.recover(__goscriptPanic)
				if (r != null) {
					{
						let [err, ok] = $.typeAssertTuple<$.GoError>(r, "error")
						if (ok) {
							await $.println(label, (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
						} else {
							await $.println(label, "non-error panic")
						}
					}
				}
			}
		})() })
		void (__goscriptAwait = fn!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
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
	await recoverMsg("slice:", $.functionValue(async () => {
		let s = $.arrayToSlice<number>([1, 2, 3])
		let i = 5
		await $.println($.plainSliceIndex(s!, i))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await recoverMsg("array:", $.functionValue(async () => {
		let a: number[] = $.arrayValue(new globalThis.Array<number>(3).fill(0))
		let i = 7
		await $.println(a[$.checkArrayIndex(i, 3)])
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await recoverMsg("negative:", $.functionValue(async () => {
		let s = $.arrayToSlice<number>([1, 2, 3])
		let i = -1
		await $.println($.plainSliceIndex(s!, i))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await recoverMsg("string:", $.functionValue(async () => {
		let s = "abc"
		let i = 9
		await $.println($.indexString(s, i))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await recoverMsg("string-negative:", $.functionValue(async () => {
		let s = "abc"
		let i = -1
		await $.println($.indexString(s, i))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await recoverMsg("bytes-negative:", $.functionValue(async () => {
		let b = new Uint8Array([97, 98, 99])
		let i = -1
		await $.println($.typedSliceIndex(b!, i))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.println("done")
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
