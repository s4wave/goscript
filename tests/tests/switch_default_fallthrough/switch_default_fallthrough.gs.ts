// Generated file based on switch_default_fallthrough.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class state {
	public declare kind: number

	constructor(__goscriptValue?: boolean, kind$?: number) {
		this.kind = kind$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): state {
		return new state(true, this.kind)
	}

	public __goscriptAssign(source: state): this {
		this.kind = source.kind
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.state",
		() => new state(),
		[],
		state,
		() => [{ name: "kind", key: "kind", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function classify(value: number): string {
	{
		let __goscriptSwitch0 = value
		switch (__goscriptSwitch0) {
			default:
			{
			}
			case 1:
			{
				return "one"
				break
			}
			case 2:
			{
				return "two"
				break
			}
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

export function selectKind(value: number, small: boolean): string {
	let result = ""
	switch ((true as boolean)) {
		case value > 10:
		{
			fallback: {
				if (small) {
					if (value < 20) {
						break fallback
					}
					result = "big"
					break
				}
				result = "huge"
				break
			}
		}
		default:
		{
			result += "fallback"
			break
		}
	}
	return result
}

export function active(s: state): boolean {
	{
		let __goscriptSwitch1 = s.kind
		switch (__goscriptSwitch1) {
			case 1:
			{
				if (s.kind < 0) {
					return false
				}
			}
			case 3:
			{
				return ((s.kind == 1) || (s.kind == 2)) || (s.kind == 3)
				break
			}
		}
	}
	return false
}

export async function main(): globalThis.Promise<void> {
	await $.println(active(new state(true, 1)), active(new state(true, 2)), active(new state(true, 3)))
	await $.println(classify(0))
	await $.println(classify(1))
	await $.println(classify(2))
	await $.println(selectKind(15, true))
	await $.println(selectKind(25, true))
	await $.println(selectKind(15, false))
	await $.println(selectKind(5, true))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
