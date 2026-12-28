// Generated file based on reflect_value_equal.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export class P {
	public declare X: number

	public declare Y: string

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: string) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.X, this.Y)
	}

	public __goscriptAssign(source: P): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("string"), [1], 8, true)]
	)
}

export async function main(): globalThis.Promise<void> {
	let v = $.varRef(1)
	let w = $.varRef(1)
	let pv: $.VarRef<$.VarRef<number> | null> = $.varRef(v)
	let pw = w
	await $.println(reflect.ValueOf($.interfaceValue(pv.value, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).Equal(reflect.ValueOf($.interfaceValue(pv.value, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))), reflect.ValueOf($.interfaceValue(pv.value, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).Equal(reflect.ValueOf($.interfaceValue(pw, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))))
	await $.println(reflect.ValueOf($.basicInterfaceValue(v.value, "int")).Equal(reflect.ValueOf($.basicInterfaceValue(w.value, "int"))), reflect.ValueOf($.basicInterfaceValue(1n, "int64")).Equal(reflect.ValueOf($.basicInterfaceValue(1, "int"))))
	await $.println(reflect.ValueOf($.interfaceValue(pv, "**int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))).Elem().Equal(reflect.ValueOf($.interfaceValue(pv.value, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))))
	let n1: $.VarRef<number> | null = null! as $.VarRef<number> | null
	let n2: $.VarRef<number> | null = null! as $.VarRef<number> | null
	await $.println(reflect.ValueOf($.interfaceValue(n1, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).Equal(reflect.ValueOf($.interfaceValue(n2, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))), reflect.ValueOf($.interfaceValue(n1, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).Equal(reflect.ValueOf($.interfaceValue(pv.value, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))))))
	await $.println(reflect.ValueOf($.structInterfaceValue(new P(true, 1, "a"), "main.P", "main.P")).Equal(reflect.ValueOf($.structInterfaceValue(new P(true, 1, "a"), "main.P", "main.P"))), reflect.ValueOf($.structInterfaceValue(new P(true, 1, "a"), "main.P", "main.P")).Equal(reflect.ValueOf($.structInterfaceValue(new P(true, 1, "b"), "main.P", "main.P"))))
	await $.println(reflect.ValueOf(null).Equal(reflect.ValueOf(null)), reflect.ValueOf(null).Equal(reflect.ValueOf($.basicInterfaceValue(1, "int"))))

	class Z {
		public declare S: $.Slice<number>

		public declare M: globalThis.Map<string, number> | null

		public declare P: $.VarRef<number> | null

		public declare F: number

		public declare B: boolean

		public declare T: string

		constructor(init?: Partial<{S?: $.Slice<number>, M?: globalThis.Map<string, number> | null, P?: $.VarRef<number> | null, F?: number, B?: boolean, T?: string}>, __goscriptValue?: boolean) {
			this.S = init?.S ?? (null! as $.Slice<number>)
			this.M = init?.M ?? (null! as globalThis.Map<string, number> | null)
			this.P = init?.P ?? (null! as $.VarRef<number> | null)
			this.F = init?.F ?? (0 as number)
			this.B = init?.B ?? (false as boolean)
			this.T = init?.T ?? ("" as string)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): Z {
			return new Z(this, true)
		}

		public __goscriptAssign(source: Z): this {
			this.S = source.S
			this.M = source.M
			this.P = source.P
			this.F = source.F
			this.B = source.B
			this.T = source.T
			return this
		}

		static __typeInfo = __goscriptType0 ??= $.registerStructType(
			"main.Z",
			() => new Z(),
			[],
			Z,
			() => [/* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, true), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [1], 24, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")), [2], 32, true), /* @__PURE__ */ $.structField("F", /* @__PURE__ */ $.basicType("float64"), [3], 40, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("bool"), [4], 48, true), /* @__PURE__ */ $.structField("T", /* @__PURE__ */ $.basicType("string"), [5], 56, true)]
		)
	}
	let z = $.markAsStructValue(new Z())
	let zv = reflect.ValueOf($.structInterfaceValue(z, "main.Z", "main.Z"))
	for (let i = 0; i < zv.NumField(); i++) {
		await $.println(((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(zv.Type()).Field(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField).Name, zv.Field(i).IsZero())
	}
	await $.println(zv.IsZero(), reflect.ValueOf($.structInterfaceValue($.markAsStructValue(new Z({T: "x"})), "main.Z", "main.Z")).IsZero())
	await $.println(reflect.ValueOf($.interfaceValue($.arrayToSlice<number>([]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))).IsZero(), reflect.ValueOf($.interfaceValue($.makeMap<string, number>([]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")))).IsZero())
}

var __goscriptType0: any

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
