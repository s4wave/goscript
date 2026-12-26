// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as sync from "@goscript/sync/index.js"
import * as subpkg from "@goscript/github.com/s4wave/goscript/tests/tests/defer_panic_unwind/subpkg/index.js"

export class c1 {
	public declare name: string

	constructor(__goscriptValue?: boolean, name$?: string) {
		this.name = name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): c1 {
		return new c1(true, this.name)
	}

	public __goscriptAssign(source: c1): this {
		this.name = source.name
		return this
	}

	public Close(): void {
		const c = this;
		fmt.Println("close", c.name)
		$.panic("close " + c.name)
	}

	public Recover(): void {
		const c = this;
		fmt.Println("m", c.name, $.recover())
	}

	static __typeInfo = $.registerStructType(
		"main.c1",
		() => new c1(),
		() => [{ name: "Close", args: [], returns: [] }, { name: "Recover", args: [], returns: [] }],
		c1,
		() => [{ name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export function cleanup(s: string): void {
	fmt.Println("cleanup", s)
}

export function multi(): void {
	using __defer = new $.DisposableStack()
	__defer.defer(() => { cleanup("1") })
	__defer.defer(() => { cleanup("2") })
	const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => __receiver.Close())($.markAsStructValue($.cloneStructValue(new c1(true, "x")))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "main.c1.Close-fm")
	__defer.defer(() => { __goscriptDeferCallee0() })
	__defer.defer(() => { cleanup("3") })
}

export function multiPanic(): void {
	using __defer = new $.DisposableStack()
	__defer.defer(() => { cleanup("1") })
	const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => __receiver.Close())($.markAsStructValue($.cloneStructValue(new c1(true, "y")))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "main.c1.Close-fm")
	__defer.defer(() => { __goscriptDeferCallee1() })
	__defer.defer(() => { cleanup("3") })
	$.panic("body")
}

export function crossPkg(): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { subpkg.Handle() })
		$.panic("cross")
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export async function awaited(): globalThis.Promise<string> {
	let s = ""
	const __defer = new $.AsyncDisposableStack()
	try {
		let mu = $.varRef($.markAsStructValue(new sync.Mutex()))
		let c = $.makeChannel<number>(0, 0, "both")
		$.go(async () => {
			await $.chanSend(c, 1)
		})
		__defer.defer(async () => { await (async () => {
			using __defer = new $.DisposableStack()
			const __goscriptPanic = $.recovering()
			await $.chanRecv(c)
			await mu.value.Lock()
			__defer.defer(() => { mu.value.Unlock() })
			{
				let r = $.recover(__goscriptPanic)
				if (r != null) {
					s = (fmt.Sprint("awaited ", r) as string)
				}
			}
		})() })
		$.panic("aw")
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
	return s
}

export function helperInDefer(): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			fmt.Println("outer", $.recover())
		})() })
		__defer.defer(() => { (() => {
			void (() => {
				const __defer = new $.DisposableStack()
				try {
					__defer.defer(() => { (() => {
						fmt.Println("inner", $.recover())
					})() })
				} catch (e) {
					__defer.disposePanic(e)
					if (!$.recovered(e)) {
						throw e
					}
				} finally {
					__defer.dispose()
				}
			})()
		})() })
		$.panic("P")
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export async function main(): globalThis.Promise<void> {
	let run = $.functionValue(async (name: string, f: (() => void) | null) => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println(name, "->", $.recover())
			})() })
			void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	await run("multi", multi)
	await run("multiPanic", multiPanic)
	await run("cross", crossPkg)
	await run("awaited", $.functionValue(async () => {
		fmt.Println(await awaited())
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await run("helper", helperInDefer)
	await run("method", $.functionValue(() => {
		const __defer = new $.DisposableStack()
		try {
			const __goscriptDeferCallee2 = $.functionValue(((__receiver) => () => __receiver.Recover())($.markAsStructValue($.cloneStructValue(new c1(true, "z")))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "main.c1.Recover-fm")
			__defer.defer(() => { __goscriptDeferCallee2() })
			$.panic("mm")
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await run("methodvalue", $.functionValue(async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			let f: (() => void) | null = $.functionValue(((__receiver) => () => __receiver.Recover())($.markAsStructValue($.cloneStructValue(new c1(true, "z")))), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), "main.c1.Recover-fm")
			const __goscriptDeferCallee3 = f
			__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee3!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
			$.panic("mv")
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await run("goexit", $.functionValue(async () => {
		let done = $.makeChannel<number>(0, 0, "both")
		$.go(() => {
			const __defer = new $.DisposableStack()
			try {
				const __goscriptDeferArg0 = done
				__defer.defer(() => { __goscriptDeferArg0.close() })
				__defer.defer(() => { (() => {
					$.recover()
				})() })
				__defer.defer(() => { (() => {
					$.panic("during exit")
				})() })
				runtime.Goexit()
			} catch (e) {
				__defer.disposePanic(e)
				if (!$.recovered(e)) {
					throw e
				}
			} finally {
				__defer.dispose()
			}
		})
		await $.chanRecv(done)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await run("loop", $.functionValue(() => {
		for (let i = 0; i < 3; i++) {
			void (() => {
				const __defer = new $.DisposableStack()
				try {
					__defer.defer(() => { (() => {
						{
							let r = $.recover()
							if (r != null) {
								fmt.Println("i", $.basicInterfaceValue(i, "int"), r)
							}
						}
					})() })
					if (i == 1) {
						$.panic($.basicInterfaceValue(i, "int"))
					}
					fmt.Println("ok", $.basicInterfaceValue(i, "int"))
				} catch (e) {
					__defer.disposePanic(e)
					if (!$.recovered(e)) {
						throw e
					}
				} finally {
					__defer.dispose()
				}
			})()
		}
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
