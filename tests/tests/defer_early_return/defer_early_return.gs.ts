// Generated file based on defer_early_return.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export function done(name: string): (() => void) | null {
	return $.functionValue(async () => {
		await $.println("deferred", name)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

export async function voidReturn(early: boolean): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let release: (() => void) | null = done("void")
		const __goscriptDeferCallee0 = release
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee0!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		if (early) {
			await $.println("void early")
			return
		}
		await $.println("void end")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

export async function valueReturn(early: boolean): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let n = 1
		let release = $.functionValue(async () => {
			n += 10
			await $.println("deferred value", n)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
		const __goscriptDeferCallee1 = release
		__defer.defer(async () => { await __goscriptDeferCallee1() })
		if (early) {
			return n
		}
		n++
		return n
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function tupleReturn(early: boolean): globalThis.Promise<[number, string]> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let n = 1
		let release = $.functionValue(async () => {
			n += 10
			await $.println("deferred tuple", n)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
		const __goscriptDeferCallee2 = release
		__defer.defer(async () => { await __goscriptDeferCallee2() })
		if (early) {
			return [n, "early"]
		}
		return [n + 1, "end"]
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return [0, ""]
}

export async function laterDefer(early: boolean): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await $.println("deferred plain") })
		if (early) {
			return 1
		}
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("recovered", $.recover(__goscriptPanic) != null)
		})() })
		$.panic("later")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function loopReturn(): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		for (let i = 0; ; i++) {
			if (i == 2) {
				return i
			}
			let release: (() => void) | null = done("loop")
			const __goscriptDeferCallee3 = release
			__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee3!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		}
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function namedLoopReturn(): globalThis.Promise<number> {
	let n = 0
	const __defer = new $.DisposableStack()
	try {
		for (let i = 0; ; i++) {
			if (i == 2) {
				const __goscriptReturn0: number = i
				n = __goscriptReturn0
				await __defer.dispose()
				return n
			}
			let release = $.functionValue(() => {
				n += 10
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
			const __goscriptDeferCallee4 = release
			__defer.defer(() => { __goscriptDeferCallee4() })
		}
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return n
}

export async function gotoReturn(): globalThis.Promise<number> {
	let n = 0
	const __defer = new $.DisposableStack()
	try {
		let i = 0
		again: while (true) {
			if (i == 2) {
				const __goscriptReturn1: number = i
				n = __goscriptReturn1
				await __defer.dispose()
				return n
			}

			var release = $.functionValue(() => {
				n += 10
			}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
			const __goscriptDeferCallee5 = release
			__defer.defer(() => { __goscriptDeferCallee5() })
			i++
			continue again
			break
		}
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return n
}

export async function each(_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): globalThis.Promise<void> {
	for (let i = 0; i < 2; i++) {
		if (!(__goscriptAwait = _yield!(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			return
		}
	}
}

export async function rangeReturn(): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let release: (() => void) | null = done("range")
		const __goscriptDeferCallee6 = release
		__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee6!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
		let __goscriptRangeReturn0 = false
		let __goscriptRangeReturnValue0: number | undefined
		;await (async () => {
			await each!(async (i) => {
				if (i == 1) {
					__goscriptRangeReturn0 = true
					__goscriptRangeReturnValue0 = i
					return false
				}
				return true
			})
		})()
		if (__goscriptRangeReturn0) {
			return __goscriptRangeReturnValue0!
		}
		return -1
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function rangeNamedReturn(bare: boolean): globalThis.Promise<[number, string]> {
	let n = 0
	let s = ""
	const __defer = new $.DisposableStack()
	try {
		let release = $.functionValue(() => {
			n += 10
			s += " deferred"
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
		const __goscriptDeferCallee7 = release
		__defer.defer(() => { __goscriptDeferCallee7() })
		let __goscriptRangeReturn1 = false
		let __goscriptRangeReturnValue1: [number, string] | undefined
		;await (async () => {
			await each!(async (i) => {
				let __goscriptRangeReturn2 = false
				let __goscriptRangeReturnValue2: [number, string] | undefined
				;await (async () => {
					await each!(async (j) => {
						if ((i == 1) && bare) {
							let __goscriptAssign0_0: number = 5
							let __goscriptAssign0_1: string = "bare"
							n = __goscriptAssign0_0
							s = __goscriptAssign0_1
							__goscriptRangeReturn2 = true
							__goscriptRangeReturnValue2 = [n, s]
							return false
						}
						if ((i == 1) && (j == 1)) {
							__goscriptRangeReturn2 = true
							__goscriptRangeReturnValue2 = [i, "range"]
							return false
						}
						return true
					})
				})()
				if (__goscriptRangeReturn2) {
					__goscriptRangeReturn1 = true
					__goscriptRangeReturnValue1 = __goscriptRangeReturnValue2!
					return false
				}
				return true
			})
		})()
		if (__goscriptRangeReturn1) {
			const __goscriptReturn2: [number, string] = __goscriptRangeReturnValue1!
			n = __goscriptReturn2[0]
			s = __goscriptReturn2[1]
			await __defer.dispose()
			return [n, s]
		}
		const __goscriptReturn3: [number, string] = [-1, ""]
		n = __goscriptReturn3[0]
		s = __goscriptReturn3[1]
		await __defer.dispose()
		return [n, s]
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return [n, s]
}

export async function panicOnReturn(): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("recovered", $.mustTypeAssert<string>($.recover(__goscriptPanic), /* @__PURE__ */ $.basicType("string")))
		})() })
		__defer.defer(() => { (() => {
			$.panic("in deferred call")
		})() })
		return 7
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function asyncReturn(early: boolean, ch: $.Channel<number> | null): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let release = $.functionValue(async () => {
			await $.println("deferred receive", await $.chanRecv(ch))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
		const __goscriptDeferCallee8 = release
		__defer.defer(async () => { await __goscriptDeferCallee8() })
		if (early) {
			await $.chanSend(ch, 1)
			return 1
		}
		await $.chanSend(ch, 2)
		return 2
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function asyncLoopReturn(ch: $.Channel<number> | null): globalThis.Promise<number> {
	const __defer = new $.AsyncDisposableStack()
	try {
		for (let i = 0; ; i++) {
			if (i == 1) {
				return await receive(ch)
			}
			let release: (() => void) | null = done("async loop")
			const __goscriptDeferCallee9 = release
			__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee9!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
			await $.chanSend(ch, 3)
		}
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return 0
}

export async function receive(ch: $.Channel<number> | null): globalThis.Promise<number> {
	let n: number = await $.chanRecv(ch)
	await $.println("received", n)
	return n
}

export async function asyncLaterDefer(early: boolean, ch: $.Channel<number> | null): globalThis.Promise<number> {
	let n = 0
	const __defer = new $.AsyncDisposableStack()
	try {
		let first = $.functionValue(() => {
			n++
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
		const __goscriptDeferCallee10 = first
		__defer.defer(() => { __goscriptDeferCallee10() })
		let second = $.functionValue(() => {
			n *= 10
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
		const __goscriptDeferCallee11 = second
		__defer.defer(() => { __goscriptDeferCallee11() })
		if (early) {
			const __goscriptReturn4: number = 2
			n = __goscriptReturn4
			await __defer.dispose()
			return n
		}
		__defer.defer(async () => { await (async () => {
			n += await $.chanRecv(ch)
		})() })
		await $.chanSend(ch, 4)
		const __goscriptReturn5: number = 3
		n = __goscriptReturn5
		await __defer.dispose()
		return n
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return n
}

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = $.arrayToSlice<boolean>([true, false]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let early = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as boolean)
		await voidReturn(early)
		await $.println(await valueReturn(early))
		await $.println(...await tupleReturn(early))
		await $.println(await laterDefer(early))
		await $.println(...await rangeNamedReturn(early))
	}
	await $.println(await loopReturn())
	await $.println(await namedLoopReturn())
	await $.println(await gotoReturn())
	await $.println(await rangeReturn())
	await $.println(await panicOnReturn())

	let ch = $.makeChannel<number>(1, 0, "both")
	await $.println(await asyncReturn(true, ch))
	await $.println(await asyncReturn(false, ch))
	await $.println(await asyncLoopReturn(ch))
	await $.println(await asyncLaterDefer(true, ch))
	await $.println(await asyncLaterDefer(false, ch))

	// A function literal returns as a declared function does.
	await (async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			let release: (() => void) | null = done("literal")
			const __goscriptDeferCallee12 = release
			__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee12!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
			if ($.len(ch) == 0) {
				return
			}
			await $.println("not reached")
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	})()
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}
