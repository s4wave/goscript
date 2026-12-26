// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as visit from "@goscript/github.com/s4wave/goscript/tests/tests/interface_whole_program_package/visit/index.js"

export class doubler {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): doubler {
		return new doubler(true)
	}

	public __goscriptAssign(source: doubler): this {
		return this
	}

	public Visit(n: number): number {
		return n * 2
	}

	static __typeInfo = $.registerStructType(
		"main.doubler",
		() => new doubler(),
		() => [{ name: "Visit", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }],
		doubler
	)
}

export class chanFetcher {
	public declare ch: $.Channel<number> | null

	constructor(__goscriptValue?: boolean, ch$?: $.Channel<number> | null) {
		this.ch = ch$ ?? (null! as $.Channel<number> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): chanFetcher {
		return new chanFetcher(true, this.ch)
	}

	public __goscriptAssign(source: chanFetcher): this {
		this.ch = source.ch
		return this
	}

	public async Fetch(): globalThis.Promise<number> {
		const c: chanFetcher | $.VarRef<chanFetcher> | null = this;
		const c$: chanFetcher = c == null ? $.pointerTarget<chanFetcher>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<chanFetcher>(c)
		await $.chanSend((c$ as chanFetcher).ch, 21)
		return await $.chanRecv((c$ as chanFetcher).ch)
	}

	static __typeInfo = $.registerStructType(
		"main.chanFetcher",
		() => new chanFetcher(),
		() => [{ name: "Fetch", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		chanFetcher,
		() => [{ name: "ch", key: "ch", type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both") }]
	)
}

export async function main(): globalThis.Promise<void> {
	await $.println("walk:", visit.Walk($.structInterfaceValue<visit.Visitor | null>(new doubler(true), "main.doubler", "main.doubler"), $.arrayToSlice<number>([1, 2, 3])))
	await $.println("fetch:", await visit.Fetch($.interfaceValue<visit.Fetcher | null>(new chanFetcher(false, $.makeChannel<number>(1, 0, "both")), "*main.chanFetcher", /* @__PURE__ */ $.pointerType("main.chanFetcher"))))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
