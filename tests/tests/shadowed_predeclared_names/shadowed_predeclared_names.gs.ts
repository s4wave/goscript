// Generated file based on shadowed_predeclared_names.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"

export type any2 = any

export class SH {
	public declare _true: number

	public declare nil: number

	constructor(__goscriptValue?: boolean, _true$?: number, nil$?: number) {
		this._true = _true$ ?? 0
		this.nil = nil$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): SH {
		return new SH(true, this._true, this.nil)
	}

	public __goscriptAssign(source: SH): this {
		this._true = source._true
		this.nil = source.nil
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.SH",
		() => new SH(),
		[],
		SH,
		() => [{ name: "true", key: "_true", type: /* @__PURE__ */ $.basicType("int") }, { name: "nil", key: "nil", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function shadow(_true: boolean, nil: number, len: string, iota: number): [boolean, number, string, number] {
	let f = $.functionValue((): boolean => {
		return _true
	}, __goscriptStatic0())
	let _false = !f()
	return [_false, nil, len, iota]
}

export function testShadow(): void {
	fmt.Println(...(() => { const __goscriptTupleArg0 = shadow(false, 3, "x", 4); return [__goscriptTupleArg0[0], $.basicInterfaceValue(__goscriptTupleArg0[1], "int"), __goscriptTupleArg0[2], $.basicInterfaceValue(__goscriptTupleArg0[3], "int")] as [any, any, any, any] })())
	let cap = $.functionValue((x: number): number => {
		return x + 1
	}, __goscriptStatic1())
	let max = 1
	let min = 2
	let _new = $.functionValue((s: string): string => {
		return "new" + s
	}, __goscriptStatic2())
	let append = $.arrayToSlice<number>([1])
	let copy = 1
	let _delete = 2
	let print = 3
	let panic = 4
	let recover = 5
	let close = 6
	let make = 7
	let real = 8
	let complex = 9
	let imag = 10
	let clear = 11
	fmt.Println($.basicInterfaceValue(cap(1), "int"), $.basicInterfaceValue(max, "int"), $.basicInterfaceValue(min, "int"), _new("q"), $.interfaceValue(append, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))), $.basicInterfaceValue(copy, "int"), $.basicInterfaceValue(_delete, "int"), $.basicInterfaceValue(print, "int"), $.basicInterfaceValue(panic, "int"), $.basicInterfaceValue(recover, "int"), $.basicInterfaceValue(close, "int"), $.basicInterfaceValue(make, "int"), $.basicInterfaceValue(real, "int"), $.basicInterfaceValue(complex, "int"), $.basicInterfaceValue(imag, "int"), $.basicInterfaceValue(clear, "int"))
	let int = 5
	let _string = "s"
	let error = 3.5
	let _any = int + 1
	let byte = $.functionValue((): bigint => {
		return 7n
	}, __goscriptStatic3())
	fmt.Println($.basicInterfaceValue(int, "int"), _string, $.basicInterfaceValue(error, "float64"), $.basicInterfaceValue(_any, "int"), $.basicInterfaceValue(byte(), "int64"))
	for (let _true = 0; _true < 2; _true++) {
		fmt.Println($.basicInterfaceValue(_true, "int"))
	}
	const nil: number = 9
	{
		const _true: boolean = false
		fmt.Println(false, $.basicInterfaceValue(9, "int"))
	}
	let s = new SH(true, 1, 2)
	fmt.Println($.basicInterfaceValue(s._true, "int"), $.basicInterfaceValue(s.nil, "int"))
	let p = true2
	p!.value = 4
	fmt.Println($.basicInterfaceValue(true2.value, "int"))
	fmt.Println(nilv(7))
}

export let true2 = $.varRef(3)

export function __goscript_set_true2(__goscriptValue: number): void {
	true2.value = __goscriptValue
}

export function nilv(nil: number): boolean {
	let x = 7
	return x == nil
}

export async function main(): globalThis.Promise<void> {
	testShadow()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int64")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
