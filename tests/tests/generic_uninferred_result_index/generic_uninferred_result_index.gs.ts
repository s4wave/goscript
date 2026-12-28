// Generated file based on generic_uninferred_result_index.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type named = {
	Name(): string
}

$.registerInterfaceType(
	"main.named",
	null,
	() => [{ name: "Name", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

export class cat {
	public declare kittens: $.Slice<string>

	constructor(__goscriptValue?: boolean, kittens$?: $.Slice<string>) {
		this.kittens = kittens$ ?? (null! as $.Slice<string>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): cat {
		return new cat(true, this.kittens)
	}

	public __goscriptAssign(source: cat): this {
		this.kittens = source.kittens
		return this
	}

	public Name(): string {
		const c: cat | $.VarRef<cat> | null = this;
		return "cat"
	}

	static __typeInfo = $.registerStructType(
		"main.cat",
		() => new cat(),
		() => [{ name: "Name", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }],
		cat,
		() => [{ name: "kittens", key: "kittens", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }]
	)
}

export class dog {
	public declare age: number

	constructor(__goscriptValue?: boolean, age$?: number) {
		this.age = age$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): dog {
		return new dog(true, this.age)
	}

	public __goscriptAssign(source: dog): this {
		this.age = source.age
		return this
	}

	public Name(): string {
		const d = this;
		return "dog"
	}

	static __typeInfo = $.registerStructType(
		"main.dog",
		() => new dog(),
		() => [{ name: "Name", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		dog,
		() => [{ name: "age", key: "age", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function only<T>(__typeArgs: $.GenericTypeArgs | undefined, values: $.Slice<named | null>): $.Slice<T> {
	let matches: $.Slice<T> = null! as $.Slice<T>
	for (let __goscriptRangeTarget0 = values, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let value = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as named | null)
		{
			let [match, ok] = $.typeAssertTuple<any>(value, __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])] })
			if (ok) {
				matches = $.append(matches, match, $.appendZero(() => ($.genericZero(__typeArgs, "T", null) as T)))
			}
		}
	}
	return matches
}

export function byName(__typeArgs: $.GenericTypeArgs | undefined, values: $.Slice<named | null>): globalThis.Map<string, any> | null {
	let matches = $.makeMap<string, any>([])
	for (let __goscriptRangeTarget1 = only({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [$.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")])] }, zero: () => null }}, values), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let match = $.copyElement((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as any))
		$.mapSet(matches, $.callGenericMethod(__typeArgs, "T", "Name", match), $.copyElement(match))
	}
	return matches
}

export async function main(): globalThis.Promise<void> {
	let values = $.arrayToSlice<named | null>([$.interfaceValue<named | null>(new cat(false, $.arrayToSlice<string>(["a", "b"])), "*main.cat", /* @__PURE__ */ $.pointerType("main.cat")), $.structInterfaceValue<named | null>(new dog(true, 3), "main.dog", "main.dog")])
	await $.println($.sliceLen($.pointerValue<cat>($.plainSliceIndex((only(__goscriptStatic0(), values) as $.Slice<cat | $.VarRef<cat> | null>)!, 0)).kittens))
	await $.println($.plainSliceIndex((only(__goscriptStatic1(), values) as $.Slice<dog>)!, 0).age)
	await $.println($.plainSliceIndex($.pointerValue<cat>($.mapGet<string, cat | $.VarRef<cat> | null, cat | $.VarRef<cat> | null>((byName(__goscriptStatic0(), values) as globalThis.Map<string, cat | $.VarRef<cat> | null> | null), "cat", null)[0]).kittens!, 1))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.cat"), zero: () => null, methods: {Name: (receiver: any) => (cat.prototype.Name as any).call($.pointerValueOrNil(receiver))} }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.dog", zero: () => new dog(true), methods: {Name: (receiver: any) => $.pointerValue(receiver).Name()} }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
