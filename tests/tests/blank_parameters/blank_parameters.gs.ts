// Generated file based on blank_parameters.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type blankInterface = {
	Value(): number
}

$.registerInterfaceType(
	"main.blankInterface",
	null,
	() => [{ name: "Value", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }]
);

export class blankImpl {
	public declare value: number

	constructor(__goscriptValue?: boolean, value$?: number) {
		this.value = value$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): blankImpl {
		return new blankImpl(true, this.value)
	}

	public __goscriptAssign(source: blankImpl): this {
		this.value = source.value
		return this
	}

	public Value(): number {
		const b: blankImpl | $.VarRef<blankImpl> | null = this;
		return $.pointerValue<blankImpl>(b).value
	}

	static __typeInfo = $.registerStructType(
		"main.blankImpl",
		() => new blankImpl(),
		() => [{ name: "Value", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }],
		blankImpl,
		() => [{ name: "value", key: "value", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class Packer {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Packer {
		return new Packer(true)
	}

	public __goscriptAssign(source: Packer): this {
		return this
	}

	public pack(msg: $.Slice<number>, _p1: globalThis.Map<string, number> | null, _p2: number): $.Slice<number> {
		return $.append(msg, 1, $.byteSliceHint)
	}

	static __typeInfo = $.registerStructType(
		"main.Packer",
		() => new Packer(),
		() => [{ name: "pack", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }] }],
		Packer
	)
}

export function blanks(_p0: number, _p1: string): number {
	return 7
}

export function unicodeNames(_u3c6: number, _u3b2: number): [number, number] {
	let _u3c8 = 0
	let _u3b4 = 0
	_u3c8 = _u3c6 + 1
	_u3b4 = _u3b2 + 2
	return [_u3c8, _u3b4]
}

export async function main(): globalThis.Promise<void> {
	let p = new Packer(true)
	await $.println(blanks(1, "x"))
	await $.println($.sliceLen(p.pack(null, null, 0)))

	let f = $.functionValue((_p0: number, _p1: number): number => {
		return 9
	}, __goscriptStatic0())
	await $.println(f(1, 2))

	let [left, right] = unicodeNames(3, 4)
	await $.println(left, right)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
