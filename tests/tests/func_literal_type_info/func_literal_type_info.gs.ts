// Generated file based on func_literal_type_info.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type op = ((_p0: number) => number | globalThis.Promise<number>) | null

export class counter {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): counter {
		return new counter(true, this.n)
	}

	public __goscriptAssign(source: counter): this {
		this.n = source.n
		return this
	}

	public add(n: number): number {
		const c: counter | $.VarRef<counter> | null = this;
		const c$: counter = c == null ? $.pointerTarget<counter>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<counter>(c);
		;(c$ as counter).n += n
		return (c$ as counter).n
	}

	static __typeInfo = $.registerStructType(
		"main.counter",
		() => new counter(),
		() => [$.methodSignature("add", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int")], true)],
		counter,
		() => [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/func_literal_type_info" })]
	)
}

export let double: ((n: number) => number | globalThis.Promise<number>) | null = $.functionValue((n: number): number => {
	return 2 * n
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))

export function __goscript_set_double(__goscriptValue: ((n: number) => number | globalThis.Promise<number>) | null): void {
	double = __goscriptValue
}

export function adders(): $.Slice<any> {
	let fns: $.Slice<any> = null! as $.Slice<any>
	for (let i = 0; i < 3; i++) {
		fns = $.appendOne(fns, $.interfaceValue($.functionValue((n: number): number => {
			return n + i
		}, __goscriptStatic0()), "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)), $.appendZeros.nil)
	}
	return fns
}

export function local(n: number): any {
	class pair {
		public declare a: number

		public declare b: number

		constructor(init?: Partial<{a?: number, b?: number}>, __goscriptValue?: boolean) {
			this.a = init?.a ?? (0 as number)
			this.b = init?.b ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): pair {
			return new pair(this, true)
		}

		public __goscriptAssign(source: pair): this {
			this.a = source.a
			this.b = source.b
			return this
		}

		static __typeInfo = __goscriptType1 ??= $.registerStructType(
			"main.pair",
			() => new pair(),
			[],
			pair,
			() => [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/func_literal_type_info" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/func_literal_type_info" })]
		)
	}
	return $.interfaceValue($.functionValue((): pair => {
		return $.markAsStructValue(new pair({a: n, b: n + 1}))
	}, ({ kind: $.TypeKind.Function, params: [], results: ["main.pair"] } as $.FunctionTypeInfo)), "func() main.pair", ({ kind: $.TypeKind.Function, params: [], results: ["main.pair"] } as $.FunctionTypeInfo))
}

export function describe(v: any): string {
	{
		const __goscriptTypeSwitchValue: any = v
		switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic2())) {
			case 0:
				{
					return "op"
				}
				break
			case 1:
				{
					return "func(int) int"
				}
				break
			case 2:
				{
					return "func(...int) int"
				}
				break
		}
	}
	return "other"
}

export async function main(): globalThis.Promise<void> {
	// Values with the same signature share its type, and are called apart.
	for (let __goscriptRangeTarget0 = adders(), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let fn = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any)
		await $.println(describe(fn), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(fn)).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), ($.mustTypeAssert<((_p0: number) => number | globalThis.Promise<number>) | null>(fn, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))!(10) as number))
	}
	await $.println(describe($.interfaceValue(double, "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), (double!(4) as number))

	// A named type with that signature is another type.
	let inc = $.functionValue((n: number): number => {
		return n + 1
	}, __goscriptStatic0())
	await $.println(describe($.interfaceValue(inc, "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), describe($.interfaceValue($.namedFunction(inc, "main.op", __goscriptStatic3()), "main.op", ({ kind: $.TypeKind.Function, name: "main.op", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf($.interfaceValue($.namedFunction(inc, "main.op", __goscriptStatic3()), "main.op", ({ kind: $.TypeKind.Function, name: "main.op", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), describe($.interfaceValue(inc, "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))))
	await $.println($.comparableEqual(reflect.TypeOf($.interfaceValue(inc, "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), reflect.TypeOf($.interfaceValue(double, "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))), $.comparableEqual(reflect.TypeOf($.interfaceValue(inc, "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), reflect.TypeOf($.interfaceValue($.namedFunction(inc, "main.op", __goscriptStatic3()), "main.op", ({ kind: $.TypeKind.Function, name: "main.op", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo)))))

	// A variadic one is another type, too.
	await $.println(describe($.interfaceValue($.functionValue((ns: $.Slice<number>): number => {
		return $.sliceLen(ns)
	}, __goscriptStatic4()), "func(ns ...int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [/* @__PURE__ */ $.basicType("int")], isVariadic: true } as $.FunctionTypeInfo))))

	// Method values and expressions.
	let c = new counter()
	await $.println(describe($.interfaceValue($.functionValue(((__receiver) => (n: number) => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as counter).add(n) : counter.prototype.add.call(__receiver, n)))(c), __goscriptStatic0(), "main.(*counter).add-fm"), "func(n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))), (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as counter).add(2) : counter.prototype.add.call(c, 2)), describe($.interfaceValue($.functionValue((c: counter | $.VarRef<counter> | null, n: number): number => (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as counter).add(n) : counter.prototype.add.call(c, n)), __goscriptStatic5()), "func(c *main.counter, n int) int", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("main.counter"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))))

	// A value whose type refers to a local type.
	await $.println(describe(local(1)), (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(reflect.TypeOf(local(1))).Out(0), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)).NumField(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptType1: any

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.typeSwitchSite([({ kind: $.TypeKind.Function, name: "main.op", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [/* @__PURE__ */ $.basicType("int")], isVariadic: true } as $.FunctionTypeInfo)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, name: "main.op", params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))], results: [/* @__PURE__ */ $.basicType("int")], isVariadic: true } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("main.counter"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
