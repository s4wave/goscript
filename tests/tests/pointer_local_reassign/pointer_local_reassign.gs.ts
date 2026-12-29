// Generated file based on pointer_local_reassign.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export class node {
	public declare value: bigint

	public declare next: node | $.VarRef<node> | null

	public declare counts: number[]

	constructor(__goscriptValue?: boolean, value$?: bigint, next$?: node | $.VarRef<node> | null, counts$?: number[]) {
		this.value = value$ ?? 0n
		this.next = next$ ?? (null! as node | $.VarRef<node> | null)
		this.counts = counts$ ?? $.arrayValue(new globalThis.Array<number>(3).fill(0))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): node {
		return new node(true, this.value, this.next, $.cloneArrayValue(this.counts, __goscriptStatic0()))
	}

	public __goscriptAssign(source: node): this {
		this.value = source.value
		this.next = source.next
		this.counts = $.assignFieldValue(this.counts, source.counts, __goscriptStatic0())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.node",
		() => new node(),
		[],
		node,
		() => [{ name: "value", key: "value", type: /* @__PURE__ */ $.basicType("int64") }, { name: "next", key: "next", type: /* @__PURE__ */ $.pointerType("main.node") }, { name: "counts", key: "counts", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3) }]
	)
}

export function same(p: $.VarRef<bigint> | null): $.VarRef<bigint> | null {
	return p
}

export function pair(p: $.VarRef<bigint> | null): [$.VarRef<bigint> | null, boolean] {
	return [p, p != null]
}

export function last<T>(__typeArgs: $.GenericTypeArgs | undefined, values: $.Slice<T>, step: ((_p0: any) => any | globalThis.Promise<any>) | null): any {
	let p: any = $.indexRef(values!, 0)
	p = (step!(p) as any)
	return p
}

export async function main(): globalThis.Promise<void> {
	// The address of an element, a variable or a field is never nil, but the
	// variable that starts with it may be assigned a pointer that is.
	let values = $.arrayToSlice<bigint>([1n, 2n, 3n])
	let p: $.VarRef<bigint> | null = $.indexRef(values!, 0)
	p = same($.indexRef(values!, 1))
	await $.println("element:", $.pointerValue<bigint>(p))
	p = same(null)
	await $.println("element nil:", p == null)

	let x = $.varRef(5)
	let px: $.VarRef<number> | null = x
	px!.value = 6
	px = ((): $.VarRef<number> | null => {
		return null
	})()
	await $.println("variable:", x.value, px == null)

	let n = new node(true, 1n)
	let field: $.VarRef<bigint> | null = $.fieldRef(n, "value")
	field = same(field)
	field!.value = 7n
	await $.println("field:", n.value)
	let count: $.VarRef<number> | null = $.indexRef(n.counts, 2)
	let y = 3
	count!.value = y
	await $.println("array element:", n.counts[2])
	count = null
	await $.println("array element nil:", count == null)

	let fresh: $.VarRef<number> | null = $.varRef<number>(0)
	fresh = null
	await $.println("new:", fresh == null)
	let list: $.VarRef<$.Slice<string>> | null = $.varRef($.arrayToSlice<string>(["a"]))
	list = null
	await $.println("literal:", list == null)

	// Loops, tuples, closures and generic functions reassign in the same way.
	for (let __goscriptSliceWindow0 = $.sliceRange(values), __goscriptShadow0: $.VarRef<bigint> | null = $.indexRef(values!, 0); __goscriptShadow0 != null; __goscriptShadow0 = same(null)) {
		await $.println("loop:", $.pointerValue<bigint>(__goscriptShadow0))
	}
	for (let __goscriptSliceWindow1 = $.sliceRange(values), i = 0, __goscriptShadow1: $.VarRef<bigint> | null = $.indexRef(values!, 2); __goscriptShadow1 != null; [i, __goscriptShadow1] = [i + 1, same(null)]) {
		await $.println("loop of two:", i, $.pointerValue<bigint>(__goscriptShadow1))
	}
	for (let __goscriptSliceWindow2 = $.sliceRange(values), __goscriptTuple0 = pair($.indexRef(values!, 1)), __goscriptShadow2: $.VarRef<bigint> | null = __goscriptTuple0[0], ok: boolean = __goscriptTuple0[1]; ok; [__goscriptShadow2, ok] = pair(null)) {
		await $.println("loop of a tuple:", $.pointerValue<bigint>(__goscriptShadow2))
	}
	let q: $.VarRef<bigint> | null = $.indexRef(values!, 2)
	let ok = false
	let __goscriptTuple1: any = pair(null)
	q = __goscriptTuple1[0]
	ok = __goscriptTuple1[1]
	await $.println("tuple:", q == null, ok)
	let a: $.VarRef<bigint> | null = $.indexRef(values!, 0)
	let b: $.VarRef<$.VarRef<bigint> | null> = $.varRef($.indexRef(values!, 1))
	let __goscriptAssign0_0: $.VarRef<bigint> | null = b.value
	let __goscriptAssign0_1: $.VarRef<bigint> | null = a
	a = __goscriptAssign0_0
	b.value = __goscriptAssign0_1
	await $.println("swap:", $.pointerValue<bigint>(a), $.pointerValue<bigint>(b.value))
	let reset = $.functionValue(() => {
		a = null
	}, __goscriptStatic1())
	reset()
	await $.println("closure:", a == null)
	let pointer = b
	pointer!.value = same(null)
	await $.println("through a pointer:", b.value == null)
	await $.println("generic:", $.pointerEqual(last(__goscriptStatic2(), values, same), $.indexRef(values!, 0)), last(__goscriptStatic2(), values, $.functionValue((_p0: $.VarRef<bigint> | null): $.VarRef<bigint> | null => {
		return null
	}, __goscriptStatic3())) == null)
	{
		let __goscriptShadow3: $.VarRef<bigint> | null = $.indexRef(values!, 0)
		if (__goscriptShadow3 != null) {
			__goscriptShadow3 = same(null)
			await $.println("if:", __goscriptShadow3 == null)
		}
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64"))], results: [/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int64"))] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
