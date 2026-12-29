// Generated file based on box.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_cross_file_method_owner from "./cross_file_method_owner.gs.ts"
import "./cross_file_method_owner.gs.ts"

export type box = number

$.registerNamedValueType(
	"main.box",
	{base: (receiver: any) => (box_base as any)(($.isVarRef(receiver) ? receiver.value : receiver)), total: (receiver: any) => (__goscript_cross_file_method_owner.box_total as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("base", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("total", [], [/* @__PURE__ */ $.basicType("int")])]
);

$.registerNamedValueType(
	"*main.box",
	{base: (receiver: any) => (box_base as any)($.pointerValue(receiver)), total: (receiver: any) => (__goscript_cross_file_method_owner.box_total as any)($.pointerValue(receiver))},
	[$.methodSignature("base", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("total", [], [/* @__PURE__ */ $.basicType("int")])]
);

export class pile {
	public declare step: number

	constructor(__goscriptValue?: boolean, step$?: number) {
		this.step = step$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pile {
		return new pile(true, this.step)
	}

	public __goscriptAssign(source: pile): this {
		this.step = source.step
		return this
	}

	public drain(items: $.Slice<number>): number {
		const p: pile | $.VarRef<pile> | null = this;
		let sum = 0
		pile.prototype.each.call(p, $.functionValue(() => {
			let stack: $.Slice<number> = $.arrayToSlice<number>([])
			void (p !== null && (p as any).__isVarRef !== true && (p as any).__goValue === undefined ? ((p as any) as pile).each($.functionValue(() => {
				stack = $.appendSlice(stack, items)
			}, __goscriptStatic0())) : pile.prototype.each.call(p, $.functionValue(() => {
				stack = $.appendSlice(stack, items)
			}, __goscriptStatic0())))
			while ($.sliceLen(stack) != 0) {
				let chunk: $.Slice<number> = $.goSlice(stack, $.max(0, $.sliceLen(stack) - $.pointerValue<pile>(p).step), undefined)
				for (let __goscriptRangeTarget0 = chunk, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
					let item = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as number)
					sum += item
				}
				stack = $.goSlice(stack, undefined, $.sliceLen(stack) - $.sliceLen(chunk))
			}
		}, __goscriptStatic0()))
		return sum
	}

	public each(fn: (() => void) | null): void {
		const p: pile | $.VarRef<pile> | null = this;
		fn!()
	}

	static __typeInfo = $.registerStructType(
		"main.pile",
		() => new pile(),
		() => [{ name: "drain", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "each", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		pile,
		() => [{ name: "step", key: "step", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export function box_base(b: box): number {
	return b
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}
