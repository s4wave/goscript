// Generated file based on unsafe_slice_reassign.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class box {
	public declare p: any

	constructor(__goscriptValue?: boolean, p$?: any) {
		this.p = p$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return new box(true, this.p)
	}

	public __goscriptAssign(source: box): this {
		this.p = source.p
		return this
	}

	public ["get"](): number {
		const b = this;
		return $.unsafeByteView<$.VarRef<number> | null>(b.p, __goscriptStatic0())!.value
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		() => [{ name: "get", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }],
		box,
		() => [{ name: "p", key: "p", type: /* @__PURE__ */ $.basicType("unsafe.Pointer") }]
	)
}

export class list {
	public declare n: number

	public declare ptrs: $.Slice<$.VarRef<number> | null>

	constructor(__goscriptValue?: boolean, n$?: number, ptrs$?: $.Slice<$.VarRef<number> | null>) {
		this.n = n$ ?? 0
		this.ptrs = ptrs$ ?? (null! as $.Slice<$.VarRef<number> | null>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): list {
		return new list(true, this.n, this.ptrs)
	}

	public __goscriptAssign(source: list): this {
		this.n = source.n
		this.ptrs = source.ptrs
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.list",
		() => new list(),
		[],
		list,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }, { name: "ptrs", key: "ptrs", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))) }]
	)
}

export function reslice(ptr: $.VarRef<number> | null, n: number): void {
	let s: $.Slice<number> = (unsafe.Slice!(ptr, n, "byte") as $.Slice<number>)
	s = $.goSlice(s, 1, undefined)
	s
}

export function boxed(p: any): $.VarRef<$.Slice<box>> | null {
	return $.unsafeByteView<$.VarRef<$.Slice<box>> | null>(unsafe.Add!(p, 8), __goscriptStatic1())
}

export async function main(): globalThis.Promise<void> {
	let x = $.varRef(1)
	let y = $.varRef(2)
	let z = $.varRef(3)
	let a = $.arrayToSlice<$.VarRef<number> | null>([null, x, null])
	let l = new list(false, undefined, $.goSlice(a, 1, 2))
	let l$: list = l == null ? $.pointerTarget<list>(l) : (l as any).__isVarRef === true ? (l as any).value : (l as any).__goValue === undefined ? (l as any) : $.pointerTarget<list>(l)
	let view = boxed((l as any))
	await $.println("window", $.sliceLen($.pointerValue<$.Slice<box>>(view)), $.cap($.pointerValue<$.Slice<box>>(view)), $.plainSliceIndex(($.pointerValue<$.Slice<box>>(view))!, 0).get())
	$.plainSliceIndex(($.pointerValue<$.Slice<box>>(view))!, 0).p = $.unsafePointer(y, __goscriptStatic0())
	view!.value = $.appendOne($.pointerValue<$.Slice<box>>(view), new box(true, $.unsafePointer(z, __goscriptStatic0())))
	await $.println("shared", $.pointerValue<number>($.plainSliceIndex(a!, 1)), $.pointerValue<number>($.plainSliceIndex(a!, 2)), $.sliceLen((l$ as list).ptrs), $.pointerValue<number>($.plainSliceIndex((l$ as list).ptrs!, 1)))
	view!.value = $.appendOne($.pointerValue<$.Slice<box>>(view), new box(true, $.unsafePointer(x, __goscriptStatic0())))
	$.sliceElems((l$ as list).ptrs!)[$.sliceSlot((l$ as list).ptrs!, 0)] = z
	await $.println("grown", $.pointerValue<number>($.plainSliceIndex((l$ as list).ptrs!, 2)), $.plainSliceIndex(($.pointerValue<$.Slice<box>>(view))!, 0).get(), $.pointerValue<number>($.plainSliceIndex(a!, 1)))
	await $.println("ok")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 24, align: 8, kind: "reference", reference: "slice", pointerElement: { key: "p", create: () => new box() } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
