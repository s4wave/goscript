// Generated file based on var_init_order.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class settings {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): settings {
		return new settings(true, this.n)
	}

	public __goscriptAssign(source: settings): this {
		this.n = source.n
		return this
	}

	public double(): settings {
		const s = this;
		return new settings(true, 2 * s.n)
	}

	static __typeInfo = $.registerStructType(
		"main.settings",
		() => new settings(),
		() => [{ name: "double", args: [], returns: [{ type: "main.settings" }] }],
		settings,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export let a = 10

export function __goscript_set_a(__goscriptValue: number): void {
	a = __goscriptValue
}

export let b: number = a + 5

export function __goscript_set_b(__goscriptValue: number): void {
	b = __goscriptValue
}

export let c: number = b * 2

export function __goscript_set_c(__goscriptValue: number): void {
	c = __goscriptValue
}

export var initial: settings

export function __goscript_init_initial(): void {
	if (((initial) as any) === undefined) {
		initial = load()
	}
}

export function __goscript_get_initial(): settings {
	if (((initial) as any) === undefined) {
		__goscript_init_initial()
	}
	return initial
}

export function __goscript_set_initial(__goscriptValue: settings): void {
	$.assignStruct(initial, __goscriptValue)
}

export var derived: settings

export function __goscript_init_derived(): void {
	if (((derived) as any) === undefined) {
		derived = __goscript_get_initial().double()
	}
}

export function __goscript_get_derived(): settings {
	if (((derived) as any) === undefined) {
		__goscript_init_derived()
	}
	return derived
}

export function __goscript_set_derived(__goscriptValue: settings): void {
	$.assignStruct(derived, __goscriptValue)
}

export var cached: number

export function __goscript_init_cached(): void {
	if (((cached) as any) === undefined) {
		cached = __goscript_get_derived().n
	}
}

export function __goscript_get_cached(): number {
	if (((cached) as any) === undefined) {
		__goscript_init_cached()
	}
	return cached
}

export function __goscript_set_cached(__goscriptValue: number): void {
	cached = __goscriptValue
}

export let table: globalThis.Map<string, number> | null = $.makeMap<string, number>([["n", 7]])

export function __goscript_set_table(__goscriptValue: globalThis.Map<string, number> | null): void {
	table = __goscriptValue
}

export var forward: number

export function __goscript_init_forward(): void {
	if (((forward) as any) === undefined) {
		forward = delayed
	}
}

export function __goscript_get_forward(): number {
	if (((forward) as any) === undefined) {
		__goscript_init_forward()
	}
	return forward
}

export function __goscript_set_forward(__goscriptValue: number): void {
	forward = __goscriptValue
}

export var seen: number

export function __goscript_init_seen(): void {
	if (((seen) as any) === undefined) {
		seen = __goscript_get_forward()
	}
}

export function __goscript_get_seen(): number {
	if (((seen) as any) === undefined) {
		__goscript_init_seen()
	}
	return seen
}

export function __goscript_set_seen(__goscriptValue: number): void {
	seen = __goscriptValue
}

export let delayed = 4

export function __goscript_set_delayed(__goscriptValue: number): void {
	delayed = __goscriptValue
}

export function load(): settings {
	return new settings(true, $.mapGet<string, number, number>(table, "n", 0)[0])
}

export async function main(): globalThis.Promise<void> {
	await $.println("a:", a)
	await $.println("b:", b)
	await $.println("c:", c)
	await $.println("derived:", __goscript_get_cached(), __goscript_get_derived().n, __goscript_get_initial().n)
	await $.println("forward:", __goscript_get_seen(), __goscript_get_forward(), delayed)
}

__goscript_init_initial()

__goscript_init_derived()

__goscript_init_cached()

__goscript_init_forward()

__goscript_init_seen()

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
