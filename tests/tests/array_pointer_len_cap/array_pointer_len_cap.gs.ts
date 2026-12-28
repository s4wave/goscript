// Generated file based on array_pointer_len_cap.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type ring = string[]

$.registerNamedType("main.ring", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 3));

$.registerNamedValueType(
	"main.ring",
	{size: (receiver: any) => (ring_size as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("size", [], [/* @__PURE__ */ $.basicType("int")])]
);

$.registerNamedValueType(
	"*main.ring",
	{size: (receiver: any) => (ring_size as any)($.pointerValue(receiver))},
	[$.methodSignature("size", [], [/* @__PURE__ */ $.basicType("int")])]
);

export class holder {
	public declare r: $.VarRef<ring> | null

	constructor(__goscriptValue?: boolean, r$?: $.VarRef<ring> | null) {
		this.r = r$ ?? (null! as $.VarRef<ring> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.r)
	}

	public __goscriptAssign(source: holder): this {
		this.r = source.r
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [{ name: "r", key: "r", type: /* @__PURE__ */ $.pointerType("main.ring") }]
	)
}

export function sum(values: $.VarRef<number[]> | null): number {
	let out = 8
	for (let i = 0; i < 4; i++) {
		out += $.arrayIndex($.pointerValue<number[]>(values), i)
	}
	return out
}

export async function main(): globalThis.Promise<void> {
	let values = $.varRef($.arrayValue([1, 2, 3, 4]))
	await $.println(sum(values))
	await constants()
}

export function ring_size(r: ring): number {
	return 3
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function makeRing(): ring {
	calls++
	return $.arrayValue(["a", "bc", ""])
}

export async function constants(): globalThis.Promise<void> {
	let none: $.VarRef<ring> | null = null! as $.VarRef<ring> | null
	let h: holder | $.VarRef<holder> | null = null! as holder | $.VarRef<holder> | null
	await $.println(3, 3, 3, 3, 5)
	await $.println($.len(makeRing()), $.cap(makeRing()))
	await $.println($.stringLen((makeRing())[1]), ring_size(makeRing()))
	await $.println(calls)
	let boxed: any = $.basicInterfaceValue(3, "int")
	let [n, ok] = $.typeAssertTuple<number>(boxed, /* @__PURE__ */ $.basicType("int"))
	await $.println(n, ok, 3298534883328n, -1n, $.printNumber(1.5, "float64"))
	const text: string = "h\xc3\xa9llo"
	const size: number = 9
	await $.println(9, 6, 2, -2)
	let counts: number[] = $.arrayValue(new globalThis.Array<number>(6).fill(0))
	for (let i = 0; i < 20; i++) {
		const __goscriptOperand0 = i % 6
		counts[$.checkArrayIndex(__goscriptOperand0, 6)] += 6 - i
	}
	await $.println(counts[0], counts[5], $.sliceLen($.goSlice(counts, 1, undefined)))
	switch ((6 as number)) {
		case 6:
		{
			await $.println("six")
			break
		}
	}
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
