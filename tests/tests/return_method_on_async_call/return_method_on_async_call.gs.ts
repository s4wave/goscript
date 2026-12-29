// Generated file based on return_method_on_async_call.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class point {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.X, this.Y)
	}

	public __goscriptAssign(source: point): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	public Add(q: point): point {
		const p = this;
		return new point(true, p.X + q.X, p.Y + q.Y)
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		() => [{ name: "Add", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "main.point" }] }],
		point,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export async function at(): globalThis.Promise<point> {
	let c = $.makeChannel<point>(1, new point(true), "both")
	await $.chanSend(c, new point(true, 35, 35))
	return (await $.chanRecv(c)).clone()
}

export async function moved(_from: (() => point | globalThis.Promise<point>) | null): globalThis.Promise<point> {
	return ((__goscriptAwait = _from!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as point).Add(new point(true, 6, 0))
}

export async function movedFunc(_from: (() => point | globalThis.Promise<point>) | null): globalThis.Promise<(() => point | globalThis.Promise<point>) | null> {
	return $.functionValue(async (): globalThis.Promise<point> => {
		return ((__goscriptAwait = _from!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as point).Add(new point(true, 6, 0))
	}, __goscriptStatic0())
}

export async function main(): globalThis.Promise<void> {
	let p = await moved(at)
	await $.println("moved:", p.X, p.Y)
	let q = (((__goscriptAwait = (await movedFunc(at))!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as point)).clone()
	await $.println("movedFunc:", q.X, q.Y)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: ["main.point"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
