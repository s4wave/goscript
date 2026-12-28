// Generated file based on unsafe_nested_address.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class leaf {
	public declare tag: number

	public declare cells: number[][]

	constructor(__goscriptValue?: boolean, tag$?: number, cells$?: number[][]) {
		this.tag = tag$ ?? 0
		this.cells = cells$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): leaf {
		return new leaf(true, this.tag, $.cloneArrayValue(this.cells, __goscriptStatic0()))
	}

	public __goscriptAssign(source: leaf): this {
		this.tag = source.tag
		this.cells = $.assignFieldValue(this.cells, source.cells, __goscriptStatic0())
		return this
	}

	public cell(row: number): number {
		const l: leaf | $.VarRef<leaf> | null = this;
		return address(__goscriptStatic1(), $.indexRef($.elementPart($.fieldPart($.pointedPart<leaf>(l), "cells"), row), 1))
	}

	static __typeInfo = $.registerStructType(
		"main.leaf",
		() => new leaf(),
		() => [{ name: "cell", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("uintptr") }], pointerReceiver: true }],
		leaf,
		() => [{ name: "tag", key: "tag", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "cells", key: "cells", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2) }]
	)
}

export class branch {
	public declare id: number

	public declare leaf: leaf

	public declare leaves: leaf[]

	constructor(__goscriptValue?: boolean, id$?: number, leaf$?: leaf, leaves$?: leaf[]) {
		this.id = id$ ?? 0
		this.leaf = leaf$ ?? new leaf(true)
		this.leaves = leaves$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new leaf(true)), /* @__PURE__ */ $.arrayType("main.leaf", 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): branch {
		return new branch(true, this.id, this.leaf.clone(), $.cloneArrayValue(this.leaves, __goscriptStatic2()))
	}

	public __goscriptAssign(source: branch): this {
		this.id = source.id
		this.leaf.__goscriptAssign(source.leaf)
		this.leaves = $.assignFieldValue(this.leaves, source.leaves, __goscriptStatic2())
		return this
	}

	public last(): number {
		const b: branch | $.VarRef<branch> | null = this;
		return leaf.prototype.cell.call($.indexRef($.fieldPart($.pointedPart<branch>(b), "leaves"), 1), 1)
	}

	public cell(row: any): any {
		return leaf.prototype.cell.call($.fieldRef(this, "leaf"), row)
	}

	static __typeInfo = $.registerStructType(
		"main.branch",
		() => new branch(),
		() => [{ name: "last", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uintptr") }], pointerReceiver: true }, { name: "cell", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("uintptr") }], pointerReceiver: true }],
		branch,
		() => [{ name: "id", key: "id", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "leaf", key: "leaf", type: "main.leaf", anonymous: true }, { name: "leaves", key: "leaves", type: /* @__PURE__ */ $.arrayType("main.leaf", 2) }]
	)
}

export class tree {
	public declare size: bigint

	public declare bytes: Uint8Array

	public declare branches: branch[]

	public declare rows: number[][]

	public declare names: string[]

	public declare weight: number

	constructor(__goscriptValue?: boolean, size$?: bigint, bytes$?: Uint8Array, branches$?: branch[], rows$?: number[][], names$?: string[], weight$?: number) {
		this.size = size$ ?? 0n
		this.bytes = bytes$ ?? $.arrayValue(new Uint8Array(5))
		this.branches = branches$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new branch(true)), /* @__PURE__ */ $.arrayType("main.branch", 2))
		this.rows = rows$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(3).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2))
		this.names = names$ ?? $.arrayValue(new globalThis.Array<string>(2).fill(""))
		this.weight = weight$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): tree {
		return new tree(true, this.size, $.cloneArrayValue(this.bytes, __goscriptStatic3()), $.cloneArrayValue(this.branches, __goscriptStatic4()), $.cloneArrayValue(this.rows, __goscriptStatic5()), $.cloneArrayValue(this.names, __goscriptStatic6()), this.weight)
	}

	public __goscriptAssign(source: tree): this {
		this.size = source.size
		this.bytes = $.assignFieldValue(this.bytes, source.bytes, __goscriptStatic3())
		this.branches = $.assignFieldValue(this.branches, source.branches, __goscriptStatic4())
		this.rows = $.assignFieldValue(this.rows, source.rows, __goscriptStatic5())
		this.names = $.assignFieldValue(this.names, source.names, __goscriptStatic6())
		this.weight = source.weight
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.tree",
		() => new tree(),
		[],
		tree,
		() => [{ name: "size", key: "size", type: /* @__PURE__ */ $.basicType("int64") }, { name: "bytes", key: "bytes", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 5) }, { name: "branches", key: "branches", type: /* @__PURE__ */ $.arrayType("main.branch", 2) }, { name: "rows", key: "rows", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2) }, { name: "names", key: "names", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2) }, { name: "weight", key: "weight", type: /* @__PURE__ */ $.basicType("float64") }]
	)
}

export class box {
	public declare key: number

	public declare value: any

	public declare values: any

	constructor(__goscriptValue?: boolean, key$?: number, value$?: any, values$?: any) {
		this.key = key$ ?? 0
		this.value = value$ ?? (null! as any)
		this.values = values$ ?? $.arrayValue(new globalThis.Array<any>(2).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return $.copyGenericInstance(this, new box(true, this.key, $.copyElement(this.value), $.cloneArrayValue(this.values, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))))
	}

	public __goscriptAssign(source: box): this {
		this.key = source.key
		this.value = $.assignFieldValue(this.value, source.value)
		this.values = $.assignFieldValue(this.values, source.values, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		[],
		box,
		() => [{ name: "key", key: "key", type: /* @__PURE__ */ $.basicType("int8") }, { name: "value", key: "value", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "values", key: "values", type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2) }]
	)
}

export function address(__typeArgs: $.GenericTypeArgs | undefined, p: any): number {
	return $.unsafeAddress((p as any), $.typeStoredLayout(__typeArgs?.["T"]?.type))
}

export function row(r: $.VarRef<number[]> | null, i: number): number {
	return address(__goscriptStatic1(), $.indexRef($.pointedPart<number[]>(r), i))
}

export async function rows(): globalThis.Promise<void> {
	// The rows of an array follow each other, whichever address is first.
	let grid: $.VarRef<number[][]> = $.varRef($.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(3).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2)))
	await $.println("rows:", $.uint($.wideUintSub(address(__goscriptStatic1(), $.indexRef($.elementPart(grid.value, 1), 0)), address(__goscriptStatic1(), $.indexRef($.elementPart(grid.value, 0), 0))), 64), $.uint($.wideUintSub(address(__goscriptStatic1(), $.indexRef($.elementPart(grid.value, 1), 2)), address(__goscriptStatic7(), grid)), 64))
	await $.println("row:", $.uint($.wideUintSub(address(__goscriptStatic8(), $.indexRef(grid.value, 1)), address(__goscriptStatic7(), grid)), 64), $.uint($.wideUintSub(row($.indexRef(grid.value, 1), 2), address(__goscriptStatic1(), $.indexRef($.elementPart(grid.value, 0), 0))), 64))
	let cube: number[][][] = $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2), 2))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2), 2), 2))
	await $.println("cube:", $.uint($.wideUintSub(address(__goscriptStatic9(), $.indexRef($.elementPart($.elementPart(cube, 1), 0), 1)), address(__goscriptStatic9(), $.indexRef($.elementPart($.elementPart(cube, 0), 0), 0))), 64))
	let table = $.makeSlice<number[]>(3, undefined, undefined, () => $.arrayValue(new globalThis.Array<number>(3).fill(0)))
	await $.println("slice of rows:", $.uint($.wideUintSub(address(__goscriptStatic1(), $.indexRef($.elementPart(table!, 2), 1)), address(__goscriptStatic1(), $.indexRef($.elementPart(table!, 0), 0))), 64))

	// Arithmetic goes on from one row to the next.
	grid.value[1][0] = 7
	let end = $.unsafePointer($.indexRef($.elementPart(grid.value, 0), 2), __goscriptStatic10())
	await $.println("next row:", $.uint($.unsafePointerRef<number>(unsafe.Add!(end, 2), "uint16").value, 16), $.unsafePointerEqual(unsafe.Add!(end, 2), $.unsafePointer($.indexRef($.elementPart(grid.value, 1), 0), __goscriptStatic10())))
	$.unsafePointerRef<number>(($.wideUintSub($.indexByteAddress($.elementPart(grid.value, 1), 1, 2), 4) as any), "uint16").value = 9
	await $.println("row before:", (grid.value[0])[2])
	let flat = (unsafe.Slice!($.indexRef($.elementPart(grid.value, 0), 0), 6, "uint16") as $.Slice<number>)
	$.sliceElems(flat!)[$.sliceSlot(flat!, 5)] = 4
	await $.println("all rows:", $.typedSliceIndex(flat!, 2), $.typedSliceIndex(flat!, 3), (grid.value[1])[2], $.uint($.arrayIndex($.pointerValue<number[]>($.unsafeByteView<$.VarRef<number[]> | null>(($.indexRef(grid.value, 0) as any), __goscriptStatic11(), __goscriptStatic12())), 5), 16))
	let block: Uint8Array[] = $.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new Uint8Array(4))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), 3))
	$.unsafePointerRef<number>(unsafe.Add!(($.indexRef($.elementPart(block, 0), 0) as any), 2, __goscriptStatic13()), "uint32").value = 0x04030201
	await $.println("bytes over rows:", (block[0])[2], (block[0])[3], (block[1])[0], (block[1])[1])
}

export async function parts(): globalThis.Promise<void> {
	// The address of a part, taken first, is in the struct that holds it.
	let t = new tree()
	let t$: tree = t == null ? $.pointerTarget<tree>(t) : (t as any).__isVarRef === true ? (t as any).value : (t as any).__goValue === undefined ? (t as any) : $.pointerTarget<tree>(t)
	let byteAddress = address(__goscriptStatic14(), $.indexRef($.fieldPart($.pointedPart<tree>(t), "bytes"), 2))
	let cell = address(__goscriptStatic1(), $.indexRef($.elementPart($.fieldPart($.elementPart($.fieldPart($.elementPart($.fieldPart($.pointedPart<tree>(t), "branches"), 1), "leaves"), 0), "cells"), 1), 0))
	let item = address(__goscriptStatic1(), $.indexRef($.elementPart($.fieldPart($.pointedPart<tree>(t), "rows"), 1), 1))
	let name = address(__goscriptStatic15(), $.indexRef($.fieldPart($.pointedPart<tree>(t), "names"), 1))
	let base = address(__goscriptStatic16(), t)
	await $.println("elements:", $.uint($.wideUintSub(byteAddress, base), 64), $.uint($.wideUintSub(cell, base), 64), $.uint($.wideUintSub(item, base), 64), $.uint($.wideUintSub(name, base), 64))
	let u = new tree()
	let u$: tree = u == null ? $.pointerTarget<tree>(u) : (u as any).__isVarRef === true ? (u as any).value : (u as any).__goValue === undefined ? (u as any) : $.pointerTarget<tree>(u)
	let id = address(__goscriptStatic17(), $.fieldRef($.elementPart($.fieldPart($.pointedPart<tree>(u), "branches"), 1), "id"))
	let tag = address(__goscriptStatic14(), $.fieldRef($.fieldPart($.elementPart($.fieldPart($.pointedPart<tree>(u), "branches"), 0), "leaf"), "tag"))
	await $.println("fields:", $.uint($.wideUintSub(id, address(__goscriptStatic16(), u)), 64), $.uint($.wideUintSub(tag, address(__goscriptStatic16(), u)), 64), $.uint($.wideUintSub(address(__goscriptStatic9(), $.fieldRef($.pointedPart<tree>(u), "weight")), address(__goscriptStatic16(), u)), 64))

	// Pointers, slices, methods and functions lead there as well.
	let v = new tree()
	let b = $.indexRef($.fieldPart($.pointedPart<tree>(v), "branches"), 1)
	let b$: branch = b == null ? $.pointerTarget<branch>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<branch>(b)
	let cells = $.fieldRef($.elementPart($.fieldPart($.pointedPart<branch>(b), "leaves"), 1), "cells")
	let last = $.indexRef($.pointedPart<number[][]>(cells), 1)
	await $.println("pointers:", $.uint($.wideUintSub(address(__goscriptStatic1(), $.indexRef($.pointedPart<number[]>(last), 1)), address(__goscriptStatic16(), v)), 64), $.uint($.wideUintSub(address(__goscriptStatic18(), $.fieldRef($.pointedPart<branch>(b), "leaf")), address(__goscriptStatic16(), v)), 64))
	let w = new tree()
	let window = $.goSlice($.fieldPart($.pointedPart<tree>(w), "bytes"), 1, undefined)
	await $.println("slice:", $.uint($.wideUintSub(address(__goscriptStatic14(), $.indexRef(window!, 2)), address(__goscriptStatic16(), w)), 64))
	let x = new tree()
	let x$: tree = x == null ? $.pointerTarget<tree>(x) : (x as any).__isVarRef === true ? (x as any).value : (x as any).__goValue === undefined ? (x as any) : $.pointerTarget<tree>(x)
	await $.println("methods:", $.uint($.wideUintSub(branch.prototype.last.call($.indexRef($.fieldPart($.pointedPart<tree>(x), "branches"), 1)), address(__goscriptStatic16(), x)), 64), $.uint($.wideUintSub(leaf.prototype.cell.call($.fieldRef($.elementPart($.fieldPart($.pointedPart<tree>(x), "branches"), 1), "leaf"), 0), address(__goscriptStatic16(), x)), 64), $.uint($.wideUintSub(row($.indexRef($.fieldPart($.pointedPart<tree>(x), "rows"), 1), 0), address(__goscriptStatic16(), x)), 64))
	let forest = $.makeSlice<tree>(3, undefined, undefined, () => new tree(true))
	await $.println("slice of structs:", $.uint($.wideUintSub(address(__goscriptStatic1(), $.indexRef($.elementPart($.fieldPart($.elementPart(forest!, 2), "rows"), 0), 1)), address(__goscriptStatic16(), $.indexRef(forest!, 0))), 64))
	let small = new box(false, undefined, 0, $.arrayValue(new globalThis.Array<number>(2).fill(0)))
	let wide = new box(false, undefined, "", $.arrayValue(new globalThis.Array<string>(2).fill("")))
	await $.println("generic:", $.uint($.wideUintSub(address(__goscriptStatic20(), $.indexRef($.fieldPart($.unsafePointer($.pointedPart<box>(small), __goscriptStatic19()), "values"), 1)), address(__goscriptStatic21(), small)), 64), $.uint($.wideUintSub(address(__goscriptStatic15(), $.indexRef($.fieldPart($.unsafePointer($.pointedPart<box>(wide), __goscriptStatic22()), "values"), 1)), address(__goscriptStatic23(), wide)), 64))
	let local: $.VarRef<{"first": number, "pairs": {"a": number, "b": number}[]}> = $.varRef($.anonymousStructValue({"first": 0, "pairs": $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.anonymousStructValue({"a": 0, "b": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] })), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, 2))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("first", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("pairs", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }))
	await $.println("unnamed:", $.uint($.wideUintSub(address(__goscriptStatic17(), $.fieldRef($.unsafePointer($.elementPart($.fieldPart($.unsafePointer(local.value, __goscriptStatic24()), "pairs"), 1), __goscriptStatic25()), "b")), address(__goscriptStatic26(), local)), 64))
}

export async function containers(): globalThis.Promise<void> {
	// Arithmetic leads from a part to its struct and to the fields around it.
	let t = new tree(false, 5n)
	let t$: tree = t == null ? $.pointerTarget<tree>(t) : (t as any).__isVarRef === true ? (t as any).value : (t as any).__goValue === undefined ? (t as any) : $.pointerTarget<tree>(t);
	;(t$ as tree).weight = 1.5
	let first = $.unsafePointer($.indexRef($.fieldPart($.pointedPart<tree>(t), "bytes"), 0), __goscriptStatic13())
	await $.println("struct:", $.pointerEqual($.unsafeByteView<tree | $.VarRef<tree> | null>(unsafe.Add!(first, -8), tree), t), $.unsafePointerRef<bigint>(unsafe.Add!(first, -8), "int64").value)
	let branches = $.arrayToSlice<branch>([new branch(true, 1), new branch(true, 2)])
	let inner = ($.indexRef($.fieldPart($.elementPart(branches!, 1), "leaves"), 1) as any)
	let offset = 24
	await $.println("container:", $.pointerEqual($.unsafeByteView<branch | $.VarRef<branch> | null>(unsafe.Add!(inner, -$.int(offset)), branch), $.indexRef(branches!, 1)))
	let last = $.unsafePointer($.indexRef($.fieldPart($.pointedPart<tree>(t), "names"), 1), __goscriptStatic27())
	await $.println("after an array:", $.unsafePointerRef<number>(unsafe.Add!(last, 16), "float64").value == 1.5)

	// An address stays when values are assigned, and copies have their own.
	let kept = address(__goscriptStatic1(), $.indexRef($.elementPart($.fieldPart($.fieldPart($.elementPart(branches!, 1), "leaf"), "cells"), 1), 0))
	$.sliceElems(branches!)[$.sliceSlot(branches!, 1)].__goscriptAssign(new branch(true, 3, new leaf(true, undefined, $.arrayValue([$.arrayValue([1, 2]), $.arrayValue([3, 4])], __goscriptStatic0()))))
	await $.println("assigned:", kept == address(__goscriptStatic1(), $.indexRef($.elementPart($.fieldPart($.fieldPart($.elementPart(branches!, 1), "leaf"), "cells"), 1), 0)), $.uint($.unsafePointerRef<number>((kept as any), "uint16").value, 16))
	let copied = $.varRef(((t$ as tree)).clone())
	await $.println("copied:", $.uint($.wideUintSub(address(__goscriptStatic14(), $.indexRef($.fieldPart(copied.value, "bytes"), 1)), address(__goscriptStatic16(), copied)), 64), address(__goscriptStatic16(), copied) != address(__goscriptStatic16(), t))
	let grown = $.appendOne(branches, new branch(true))
	await $.println("grown:", $.uint($.wideUintSub(address(__goscriptStatic17(), $.fieldRef($.elementPart(grown!, 1), "id")), address(__goscriptStatic28(), $.indexRef(grown!, 0))), 64), address(__goscriptStatic28(), $.indexRef(grown!, 0)) != address(__goscriptStatic28(), $.indexRef(branches!, 0)))
}

export async function main(): globalThis.Promise<void> {
	await rows()
	await parts()
	await containers()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType("main.leaf", 2))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 5))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.arrayType("main.branch", 2))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2), zero: () => $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(3).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2)) }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), zero: () => $.arrayValue(new globalThis.Array<number>(3).fill(0)) }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({ size: 12, align: 2, kind: "array", length: 6, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 6, align: 2, kind: "array", length: 3, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.tree", zero: () => new tree(true) }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.leaf", zero: () => new leaf(true) }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({ size: 8, align: 2, kind: "struct", create: () => new box(), fields: [{ key: "key", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "int8" } }, { key: "value", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "int16" } }, { key: "values", offset: 4, layout: { size: 4, align: 2, kind: "array", length: 2, element: { size: 2, align: 2, kind: "scalar", scalar: "int16" } } }] })
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int16"), zero: () => 0 }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.genericStructType("main.box", "main.box[int16]", () => [/* @__PURE__ */ $.structField("key", /* @__PURE__ */ $.basicType("int8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("value", /* @__PURE__ */ $.basicType("int16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("values", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int16"), 2), [2], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })]), zero: () => new box(true, undefined, 0, $.arrayValue(new globalThis.Array<number>(2).fill(0))) }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({ size: 56, align: 8, kind: "struct", create: () => new box(), fields: [{ key: "key", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "int8" } }, { key: "value", offset: 8, layout: { size: 16, align: 8, kind: "reference", reference: "string" } }, { key: "values", offset: 24, layout: { size: 32, align: 8, kind: "array", length: 2, element: { size: 16, align: 8, kind: "reference", reference: "string" } } }] })
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.genericStructType("main.box", "main.box[string]", () => [/* @__PURE__ */ $.structField("key", /* @__PURE__ */ $.basicType("int8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("value", /* @__PURE__ */ $.basicType("string"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("values", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 2), [2], 24, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })]), zero: () => new box(true, undefined, "", $.arrayValue(new globalThis.Array<string>(2).fill(""))) }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ({ size: 20, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("first", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("pairs", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }), fields: [{ key: "first", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } }, { key: "pairs", offset: 4, layout: { size: 16, align: 4, kind: "array", length: 2, element: { size: 8, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }), fields: [{ key: "a", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }, { key: "b", offset: 4, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }] } } }] })
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ({ size: 8, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }), fields: [{ key: "a", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }, { key: "b", offset: 4, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }] })
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("first", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("pairs", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, zero: () => $.anonymousStructValue({"first": 0, "pairs": $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.anonymousStructValue({"a": 0, "b": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] })), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, 2))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("first", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("pairs", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }, 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_nested_address" })] }) }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic28$value: any
function __goscriptStatic28(): any {
	return __goscriptStatic28$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.branch", zero: () => new branch(true) }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
