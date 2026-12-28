// Generated file based on pointers.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class MyStruct {
	public declare Val: number

	constructor(__goscriptValue?: boolean, Val$?: number) {
		this.Val = Val$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): MyStruct {
		return new MyStruct(true, this.Val)
	}

	public __goscriptAssign(source: MyStruct): this {
		this.Val = source.Val
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.MyStruct",
		() => new MyStruct(),
		[],
		MyStruct,
		() => [{ name: "Val", key: "Val", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export async function main(): globalThis.Promise<void> {
	let s1 = $.varRef(new MyStruct(true, 1))
	let s2 = $.varRef(new MyStruct(true, 2))

	let p1: $.VarRef<MyStruct | $.VarRef<MyStruct> | null> = $.varRef(s1)
	let p2: $.VarRef<MyStruct | $.VarRef<MyStruct> | null> = $.varRef(s1)
	let p3: $.VarRef<MyStruct | $.VarRef<MyStruct> | null> = $.varRef(s2)

	let p4 = s1
	p4

	let pp1: $.VarRef<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null> = $.varRef(p1)
	let pp2 = p2
	let pp3 = p3

	let ppp1 = pp1

	await $.println("--- Initial Values ---")
	await $.println("s1.Val:", s1.value.Val)
	await $.println("s2.Val:", s2.value.Val)
	await $.println("p1==p2:", (p1.value === p2.value || ($.pointerAliasesMade || (p1.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(p1.value, p2.value)))
	await $.println("p1==p3:", (p1.value === p3.value || ($.pointerAliasesMade || (p1.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(p1.value, p3.value)))

	// --- Pointer Comparisons ---
	await $.println("\n--- Pointer Comparisons ---")
	await $.println("pp1==pp2:", (pp1.value === pp2 || ($.pointerAliasesMade || (pp1.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(pp1.value, pp2)))
	await $.println("pp1==pp3:", (pp1.value === pp3 || ($.pointerAliasesMade || (pp1.value as any)?.__goElementBacking !== undefined) && $.pointerEqual(pp1.value, pp3)))
	await $.println("*pp1==*pp2:", ($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value) === $.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp2) || ($.pointerAliasesMade || ($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value) as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value), $.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp2))))
	await $.println("*pp1==*pp3:", ($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value) === $.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp3) || ($.pointerAliasesMade || ($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value) as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value), $.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp3))))
	await $.println("(**pp1).Val == (**pp2).Val:", ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value))).Val == ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp2))).Val)
	await $.println("(**pp1).Val == (**pp3).Val:", ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value))).Val == ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp3))).Val)

	// Triple pointer comparisons
	await $.println("ppp1==ppp1:", (ppp1 === ppp1 || ($.pointerAliasesMade || (ppp1 as any)?.__goElementBacking !== undefined) && $.pointerEqual(ppp1, ppp1)))
	await $.println("*ppp1==pp1:", ($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1) === pp1.value || ($.pointerAliasesMade || ($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1) as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1), pp1.value)))
	await $.println("**ppp1==p1:", ($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1)) === p1.value || ($.pointerAliasesMade || ($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1)) as any)?.__goElementBacking !== undefined) && $.pointerEqual($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1)), p1.value)))
	await $.println("(***ppp1).Val == s1.Val:", ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1)))).Val == s1.value.Val)

	// --- Modifications through Pointers ---
	await $.println("\n--- Modifications ---")
	$.pointerValue<MyStruct>(p1.value).__goscriptAssign(new MyStruct(true, 10))
	await $.println("After *p1 = {Val: 10}:")
	await $.println("  s1.Val:", s1.value.Val)
	await $.println("  (*p2).Val:", ($.pointerValue<MyStruct>(p2.value)).Val)
	await $.println("  (**pp1).Val:", ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp1.value))).Val)
	await $.println("  (***ppp1).Val:", ($.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>($.pointerValue<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null>(ppp1)))).Val)
	await $.println("  s2.Val:", s2.value.Val)

	$.pointerValue<MyStruct>($.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(pp3)).__goscriptAssign(new MyStruct(true, 20))
	await $.println("After **pp3 = {Val: 20}:")
	await $.println("  s2.Val:", s2.value.Val)
	await $.println("  (*p3).Val:", ($.pointerValue<MyStruct>(p3.value)).Val)
	await $.println("  s1.Val:", s1.value.Val)

	// --- Nil Pointers ---
	await $.println("\n--- Nil Pointers ---")
	let np: $.VarRef<MyStruct | $.VarRef<MyStruct> | null> = $.varRef(null)
	let npp: $.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null = null
	let nppp: $.VarRef<$.VarRef<MyStruct | $.VarRef<MyStruct> | null> | null> | null = null

	await $.println("np == nil:", np.value == null)
	await $.println("npp == nil:", npp == null)
	await $.println("nppp == nil:", nppp == null)

	npp = np
	await $.println("After npp = &np:")
	await $.println("  npp == nil:", npp == null)
	await $.println("  *npp == nil:", $.pointerValue<MyStruct | $.VarRef<MyStruct> | null>(npp) == null)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
