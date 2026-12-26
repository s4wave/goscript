// Generated file based on value_receiver_address.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class Counter {
	public declare value: number

	constructor(__goscriptValue?: boolean, value$?: number) {
		this.value = value$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Counter {
		return new Counter(true, this.value)
	}

	public __goscriptAssign(source: Counter): this {
		this.value = source.value
		return this
	}

	public PointerAfterIncrement(): Counter | $.VarRef<Counter> | null {
		const c = $.varRef<Counter>(this);
		c.value.value++
		return c
	}

	public Value(): number {
		const c: Counter | $.VarRef<Counter> | null = this;
		return $.pointerValue<Counter>(c).value
	}

	static __typeInfo = $.registerStructType(
		"main.Counter",
		() => new Counter(),
		() => [{ name: "PointerAfterIncrement", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType("main.Counter") }] }, { name: "Value", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		Counter,
		() => [{ name: "value", key: "value", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export async function main(): globalThis.Promise<void> {
	let original = $.varRef(new Counter(true, 10))
	let pointerFromValue = $.markAsStructValue($.cloneStructValue(original.value)).PointerAfterIncrement()

	await $.println("Value receiver pointer value:", (pointerFromValue !== null && (pointerFromValue as any).__isVarRef !== true && (pointerFromValue as any).__goValue === undefined ? ((pointerFromValue as any) as Counter).Value() : Counter.prototype.Value.call(pointerFromValue)))
	await $.println("Original after PointerAfterIncrement:", original.value.Value())
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
