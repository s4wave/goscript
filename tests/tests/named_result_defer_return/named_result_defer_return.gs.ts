// Generated file based on named_result_defer_return.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"

export function syncReturn(): [number, string] {
	let value = 0
	let err = ""
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		err = "deferred"
	})() })
	const __goscriptReturn0: [number, string] = [7, ""]
	value = __goscriptReturn0[0]
	err = __goscriptReturn0[1]
	__defer.dispose()
	return [value, err]
	throw new globalThis.Error("goscript: unreachable return")
}

export async function asyncReturn(ch: $.Channel<string> | null): globalThis.Promise<[number, string]> {
	let value = 0
	let err = ""
	await using __defer = new $.AsyncDisposableStack()
	__defer.defer(async () => { await (async () => {
		err = await $.chanRecv(ch)
	})() })
	await $.chanSend(ch, "async deferred")
	const __goscriptReturn1: [number, string] = [11, ""]
	value = __goscriptReturn1[0]
	err = __goscriptReturn1[1]
	await __defer.dispose()
	return [value, err]
	throw new globalThis.Error("goscript: unreachable return")
}

export function blankReturn(): [number, string] {
	let err = ""
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		err = "blank deferred"
	})() })
	const __goscriptReturn2: [number, string] = [13, ""]
	err = __goscriptReturn2[1]
	__defer.dispose()
	return [__goscriptReturn2[0], err]
	throw new globalThis.Error("goscript: unreachable return")
}

export async function rangeBare(): globalThis.Promise<[number, string]> {
	let n = 0
	let s = ""
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += 100
			s += " after"
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn0 = false
	;await (async () => {
		await it!(async (i) => {
			let __goscriptAssign0_0: number = i
			let __goscriptAssign0_1: string = "bare"
			n = __goscriptAssign0_0
			s = __goscriptAssign0_1
			__goscriptRangeReturn0 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn0) {
		return [n, s]
	}
	return [n, s]
}

export async function rangeExplicit(): globalThis.Promise<[number, string]> {
	let n = 0
	let s = ""
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += 100
			s += " after"
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn1 = false
	;await (async () => {
		await it!(async (i) => {
			const __goscriptReturn3: [number, string] = [i, "explicit"]
			n = __goscriptReturn3[0]
			s = __goscriptReturn3[1]
			__goscriptRangeReturn1 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn1) {
		return [n, s]
	}
	return [n, s]
}

export async function rangeSingle(): globalThis.Promise<number> {
	let n = 0
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		using __defer = new $.DisposableStack()
		__defer.defer(() => { (() => {
			n *= 2
		})() })
		void (__goscriptAwait = _yield!(5), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn2 = false
	;await (async () => {
		await it!(async (i) => {
			const __goscriptReturn4: number = i
			n = __goscriptReturn4
			__goscriptRangeReturn2 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn2) {
		return n
	}
	return n
}

export async function rangeBlank(bare: boolean): globalThis.Promise<[number, string]> {
	let s = ""
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(6), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			s += " after"
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn3 = false
	let __goscriptRangeReturnValue0: [number, string] | undefined
	;await (async () => {
		await it!(async (i) => {
			if (bare) {
				s = "bare blank"
				__goscriptRangeReturnValue0 = [0, s]
				__goscriptRangeReturn3 = true
				return false
			}
			const __goscriptReturn5: [number, string] = [i, "blank"]
			s = __goscriptReturn5[1]
			__goscriptRangeReturnValue0 = __goscriptReturn5
			__goscriptRangeReturn3 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn3) {
		return [__goscriptRangeReturnValue0![0], s]
	}
	return [0, s]
}

export async function rangeNested(): globalThis.Promise<[number, string]> {
	let n = 0
	let s = ""
	let outer = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += 100
			s += " outer"
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let inner = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(2), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += 10
			s += " inner"
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn4 = false
	;await (async () => {
		await outer!(async (i) => {
			let __goscriptRangeReturn5 = false
			;await (async () => {
				await inner!(async (j) => {
					const __goscriptReturn6: [number, string] = [i + j, "nested"]
					n = __goscriptReturn6[0]
					s = __goscriptReturn6[1]
					__goscriptRangeReturn5 = true
					return false
					return true
				})
			})()
			if (__goscriptRangeReturn5) {
				__goscriptRangeReturn4 = true
				return false
			}
			return true
		})
	})()
	if (__goscriptRangeReturn4) {
		return [n, s]
	}
	return [n, s]
}

export async function rangeSwap(): globalThis.Promise<[number, number]> {
	let a = 0
	let b = 0
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			a += 100
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptAssign1_0: number = 1
	let __goscriptAssign1_1: number = 2
	a = __goscriptAssign1_0
	b = __goscriptAssign1_1
	let __goscriptRangeReturn6 = false
	;await (async () => {
		await it!(async (__goscriptRange6_0) => {
			const __goscriptReturn7: [number, number] = [b, a]
			a = __goscriptReturn7[0]
			b = __goscriptReturn7[1]
			__goscriptRangeReturn6 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn6) {
		return [a, b]
	}
	return [a, b]
}

export async function rangePointer(): globalThis.Promise<number> {
	let n = $.varRef(0)
	let p = n
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			p!.value += 100
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn7 = false
	;await (async () => {
		await it!(async (__goscriptRange7_0) => {
			const __goscriptReturn8: number = 7
			n.value = __goscriptReturn8
			__goscriptRangeReturn7 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn7) {
		return n.value
	}
	return n.value
}

export async function rangeDeferred(bare: boolean): globalThis.Promise<[number, string]> {
	let n = 0
	let s = ""
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		n *= 2
		s += " deferred"
	})() })
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += 100
			s += " after"
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn8 = false
	;await (async () => {
		await it!(async (i) => {
			if (bare) {
				let __goscriptAssign2_0: number = i
				let __goscriptAssign2_1: string = "bare"
				n = __goscriptAssign2_0
				s = __goscriptAssign2_1
				__goscriptRangeReturn8 = true
				return false
			}
			const __goscriptReturn9: [number, string] = [i + 1, "explicit"]
			n = __goscriptReturn9[0]
			s = __goscriptReturn9[1]
			__goscriptRangeReturn8 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn8) {
		await __defer.dispose()
		return [n, s]
	}
	await __defer.dispose()
	return [n, s]
	throw new globalThis.Error("goscript: unreachable return")
}

export async function rangeRecovered(): globalThis.Promise<number> {
	let n = 0
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			$.recover()
			n++
		})() })
		let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
			if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				$.panic("after")
			}
		}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
		let __goscriptRangeReturn9 = false
		;await (async () => {
			await it!(async (__goscriptRange9_0) => {
				const __goscriptReturn10: number = 7
				n = __goscriptReturn10
				__goscriptRangeReturn9 = true
				return false
				return true
			})
		})()
		if (__goscriptRangeReturn9) {
			await __defer.dispose()
			return n
		}
		await __defer.dispose()
		return n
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

export async function rangeAsync(ch: $.Channel<number> | null): globalThis.Promise<number> {
	let n = 0
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += await $.chanRecv(ch)
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn10 = false
	;await (async () => {
		await it!(async (__goscriptRange10_0) => {
			await $.chanSend(ch, 5)
			const __goscriptReturn11: number = 7
			n = __goscriptReturn11
			__goscriptRangeReturn10 = true
			return false
			return true
		})
	})()
	if (__goscriptRangeReturn10) {
		return n
	}
	return n
}

export async function rangeShadow(): globalThis.Promise<[number, $.GoError]> {
	let n = 0
	let err: $.GoError = null! as $.GoError
	let it = $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
		if (!(__goscriptAwait = _yield!(1), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
			n += 100
			err = errors.New((__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) + " after")
		}
	}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	let __goscriptRangeReturn11 = false
	;await (async () => {
		await it!(async (__goscriptShadow0) => {
			{
				let __goscriptShadow1 = errors.New("shadow")
				if (__goscriptShadow1 != null) {
					const __goscriptReturn12: [number, $.GoError] = [__goscriptShadow0, __goscriptShadow1]
					n = __goscriptReturn12[0]
					err = __goscriptReturn12[1]
					__goscriptRangeReturn11 = true
					return false
				}
			}
			return true
		})
	})()
	if (__goscriptRangeReturn11) {
		return [n, err]
	}
	return [n, err]
}

export async function shadowRange(kind: number): globalThis.Promise<number> {
	let n = 0
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		n++
	})() })
	switch (kind) {
		case 0:
		{
			for (let __goscriptShadow2 = 0; __goscriptShadow2 < 9; __goscriptShadow2++) {
				if (__goscriptShadow2 == 5) {
					const __goscriptReturn13: number = __goscriptShadow2
					n = __goscriptReturn13
					await __defer.dispose()
					return n
				}
			}
			break
		}
		case 1:
		{
			for (let __goscriptRangeTarget0 = $.arrayToSlice<number>([5]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
				let __goscriptShadow3 = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
				const __goscriptReturn14: number = __goscriptShadow3
				n = __goscriptReturn14
				await __defer.dispose()
				return n
			}
			break
		}
		case 2:
		{
			for (const [__goscriptShadow4, __rangeValue] of $.makeMap<number, boolean>([[5, true]])?.entries() ?? []) {
				const __goscriptReturn15: number = __goscriptShadow4
				n = __goscriptReturn15
				await __defer.dispose()
				return n
			}
			break
		}
		case 3:
		{
			let __goscriptRangeReturn12 = false
			;await (async () => {
				await $.functionValue(async (_yield: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => {
	void (__goscriptAwait = _yield!(5), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))!(async (__goscriptShadow5) => {
					const __goscriptReturn16: number = __goscriptShadow5
					n = __goscriptReturn16
					__goscriptRangeReturn12 = true
					return false
					return true
				})
			})()
			if (__goscriptRangeReturn12) {
				await __defer.dispose()
				return n
			}
			break
		}
	}
	await __defer.dispose()
	return n
	throw new globalThis.Error("goscript: unreachable return")
}

export function shadowConst(): number {
	let n = 0
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		n++
	})() })
	{
		const __goscriptShadow6: number = 5
		const __goscriptReturn17: number = 5
		n = __goscriptReturn17
		__defer.dispose()
		return n
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export function shadowTypeSwitch(value: any): any {
	let n: any = null! as any
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		n = $.basicInterfaceValue($.mustTypeAssert<number>(n, /* @__PURE__ */ $.basicType("int")) + 1, "int")
	})() })
	{
		const __goscriptTypeSwitchValue: any = value
		switch (true) {
			case $.is(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("int")) || $.is(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("string")):
				{
					let __goscriptShadow7 = __goscriptTypeSwitchValue
					const __goscriptReturn18: any = __goscriptShadow7
					n = __goscriptReturn18
					__defer.dispose()
					return n
				}
				break
			default:
				{
					let __goscriptShadow7: any = __goscriptTypeSwitchValue
					const __goscriptReturn19: any = __goscriptShadow7
					n = __goscriptReturn19
					__defer.dispose()
					return n
				}
				break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function shadowSelect(ch: $.Channel<number> | null): globalThis.Promise<number> {
	let n = 0
	using __defer = new $.DisposableStack()
	__defer.defer(() => { (() => {
		n++
	})() })
	const __goscriptSelect0 = await $.selectStatement([[ch]])
	switch (__goscriptSelect0.id) {
		default:
		{
			let __goscriptShadow8 = __goscriptSelect0.value
			const __goscriptReturn20: number = __goscriptShadow8
			n = __goscriptReturn20
			await __defer.dispose()
			return n
			break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export async function main(): globalThis.Promise<void> {
	let [v, err] = syncReturn()
	await $.println("sync", v, err)

	let ch = $.makeChannel<string>(1, "", "both")
	let __goscriptTuple0: any = await asyncReturn(ch)
	v = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	await $.println("async", v, err)

	let __goscriptTuple1: any = blankReturn()
	v = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	await $.println("blank", v, err)

	await $.println(...await rangeBare())
	await $.println(...await rangeExplicit())
	await $.println(await rangeSingle())
	await $.println(...await rangeNested())
	await $.println(...await rangeSwap())
	await $.println(await rangePointer())
	for (let __goscriptRangeTarget1 = $.arrayToSlice<boolean>([true, false]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let bare = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as boolean)
		await $.println(...await rangeBlank(bare))
		await $.println(...await rangeDeferred(bare))
	}
	await $.println(await rangeRecovered())
	let ints = $.makeChannel<number>(1, 0, "both")
	await $.println(await rangeAsync(ints))

	let [n, shadowErr] = await rangeShadow()
	await $.println(n, (__goscriptAwait = (shadowErr !== null && (shadowErr as any).__isVarRef !== true && ((shadowErr as any).__goValue === undefined || (shadowErr as any).__goType?.charCodeAt(0) !== 42) ? (shadowErr as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(shadowErr)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	for (let kind = 0; kind < 4; kind++) {
		await $.println("shadow range", kind, await shadowRange(kind))
	}
	await $.println("shadow const", shadowConst())
	await $.println("shadow type switch", $.mustTypeAssert<number>(shadowTypeSwitch($.basicInterfaceValue(5, "int")), /* @__PURE__ */ $.basicType("int")))
	await $.chanSend(ints, 5)
	await $.println("shadow select", await shadowSelect(ints))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
