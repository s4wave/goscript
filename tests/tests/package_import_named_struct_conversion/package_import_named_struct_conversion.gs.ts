// Generated file based on package_import_named_struct_conversion.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as big from "@goscript/math/big/index.js"
import * as time from "@goscript/time/index.js"

export class LocalTime {
	public declare __goscriptBacking: time.Time

	constructor(__goscriptValue?: boolean, __goscriptBacking$?: time.Time) {
		this.__goscriptBacking = __goscriptBacking$ ?? $.markAsStructValue(new time.Time())
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): LocalTime {
		return new LocalTime(true, $.markAsStructValue($.cloneStructValue(this.__goscriptBacking)))
	}

	public __goscriptAssign(source: LocalTime): this {
		$.assignStruct(this.__goscriptBacking, source.__goscriptBacking)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.LocalTime",
		() => new LocalTime(),
		[],
		LocalTime,
		() => [{ name: "wall", key: "wall", type: /* @__PURE__ */ $.basicType("uint64") }, { name: "ext", key: "ext", type: /* @__PURE__ */ $.basicType("int64") }, { name: "loc", key: "loc", type: __goscriptStatic0() }]
	)
}

export class amount {
	public declare __goscriptBacking: big.Int

	constructor(__goscriptValue?: boolean, __goscriptBacking$?: big.Int) {
		this.__goscriptBacking = __goscriptBacking$ ?? $.markAsStructValue(new big.Int())
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): amount {
		return new amount(true, $.markAsStructValue($.cloneStructValue(this.__goscriptBacking)))
	}

	public __goscriptAssign(source: amount): this {
		$.assignStruct(this.__goscriptBacking, source.__goscriptBacking)
		return this
	}

	public negative(): string {
		const a = this;
		let v = $.varRef($.markAsStructValue($.cloneStructValue($.namedStructConversion<big.Int>((a).__goscriptBacking))))
		return big.Int.prototype.String.call($.pointerValue<big.Int>(v.value.Neg(v)))
	}

	static __typeInfo = $.registerStructType(
		"main.amount",
		() => new amount(),
		() => [{ name: "negative", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		amount,
		() => [{ name: "neg", key: "neg", type: /* @__PURE__ */ $.basicType("bool") }, { name: "abs", key: "abs", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint", "big.Word"), "big.nat") }]
	)
}

export async function negate(x: any): globalThis.Promise<string> {
	return (x !== null && (x as any).__isVarRef !== true && ((x as any).__goValue === undefined || (x as any).__goType?.charCodeAt(0) !== 42) ? (x as any) : $.pointerValue<any>(x)).negative()
}

export function asTime(t: LocalTime): time.Time {
	return $.markAsStructValue($.cloneStructValue($.namedStructConversion<time.Time>((t).__goscriptBacking)))
}

export function asLocal(t: time.Time): LocalTime {
	return (new LocalTime(true, $.cloneStructValue(t))).clone()
}

export async function main(): globalThis.Promise<void> {
	let first = (new LocalTime(true, $.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Unix(11n, 0n))).UTC()))).clone()
	await $.println("as time:", $.markAsStructValue($.cloneStructValue(asTime(first))).Unix())

	let second = asLocal($.markAsStructValue($.cloneStructValue(time.Unix(22n, 0n))).UTC())
	await $.println("as local:", $.markAsStructValue($.cloneStructValue($.namedStructConversion<time.Time>((second).__goscriptBacking))).Unix())

	let a = $.varRef((new amount(true, $.cloneStructValue($.pointerValue<big.Int>(big.NewInt(75n))))).clone())
	let b = (a.value).clone()
	a.value = a.value.__goscriptAssign(new amount(true, $.cloneStructValue($.pointerValue<big.Int>(big.NewInt(-12n)))))
	await $.println(await negate($.structInterfaceValue((b).clone(), "main.amount", "main.amount")), await negate($.structInterfaceValue((a.value).clone(), "main.amount", "main.amount")), await negate($.structInterfaceValue(new amount(true), "main.amount", "main.amount")))
	let v = $.varRef($.markAsStructValue($.cloneStructValue($.namedStructConversion<big.Int>((b).__goscriptBacking))))
	await $.println(v.value.String())

	let p = $.unsafePointerCast<big.Int | $.VarRef<big.Int> | null>(a, big.Int, "__goscriptBacking")
	void (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as big.Int).SetInt64(9n) : big.Int.prototype.SetInt64.call($.pointerValue<big.Int>(p), 9n))
	await $.println(await negate($.structInterfaceValue((a.value).clone(), "main.amount", "main.amount")), $.pointerEqual($.unsafePointerCast<amount | $.VarRef<amount> | null>(p, amount, "__goscriptBacking"), a))
	let n = big.NewInt(10n)
	let ap = $.unsafePointerCast<amount | $.VarRef<amount> | null>(n, amount, "__goscriptBacking")
	void (n !== null && (n as any).__isVarRef !== true && (n as any).__goValue === undefined ? ((n as any) as big.Int).SetInt64(17n) : big.Int.prototype.SetInt64.call($.pointerValue<big.Int>(n), 17n))
	await $.println(await negate($.structInterfaceValue(($.pointerValue<amount>(ap)).clone(), "main.amount", "main.amount")), $.pointerEqual($.unsafePointerCast<big.Int | $.VarRef<big.Int> | null>(ap, big.Int, "__goscriptBacking"), n))
	let empty: amount | $.VarRef<amount> | null = null! as amount | $.VarRef<amount> | null
	await $.println($.unsafePointerCast<big.Int | $.VarRef<big.Int> | null>(empty, big.Int, "__goscriptBacking") == null)

	// The values compare by the time they hold, also as map keys.
	let same = asLocal($.markAsStructValue($.cloneStructValue(time.Unix(22n, 0n))).UTC())
	let later = asLocal($.markAsStructValue($.cloneStructValue(time.Unix(23n, 0n))).UTC())
	let seen = $.makeMap<LocalTime, number>([[(second).clone(), 1]])
	const __goscriptMap0 = seen
	const __goscriptMapKey0 = (same).clone()
	$.mapSet(__goscriptMap0, __goscriptMapKey0, $.mapGet<LocalTime, number, number>(__goscriptMap0, __goscriptMapKey0, 0)[0] + 1)
	$.mapSet(seen, (later).clone(), 5)
	await $.println("compare:", $.structEqual(second, same), $.structEqual(second, later), $.comparableEqual($.structInterfaceValue((second).clone(), "main.LocalTime", "main.LocalTime"), $.structInterfaceValue((same).clone(), "main.LocalTime", "main.LocalTime")))
	await $.println("keys:", $.len(seen), $.mapGet<LocalTime, number, number>(seen, second, 0)[0], $.mapGet<LocalTime, number, number>(seen, later, 0)[0])
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("time.Location"), "time.Location", () => [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
