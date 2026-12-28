// Generated file based on unsafe_generic_pointer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type celsius = number

export class point {
	public declare x: number

	public declare y: number

	constructor(__goscriptValue?: boolean, x$?: number, y$?: number) {
		this.x = x$ ?? 0
		this.y = y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): point {
		return new point(true, this.x, this.y)
	}

	public __goscriptAssign(source: point): this {
		this.x = source.x
		this.y = source.y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.point",
		() => new point(),
		[],
		point,
		() => [{ name: "x", key: "x", type: /* @__PURE__ */ $.basicType("int32") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("int32") }]
	)
}

export class entry {
	public declare key: number

	public declare value: any

	public declare more: any

	constructor(__goscriptValue?: boolean, key$?: number, value$?: any, more$?: any) {
		this.key = key$ ?? 0
		this.value = value$ ?? (null! as any)
		this.more = more$ ?? $.arrayValue(new globalThis.Array<any>(2).fill(null))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): entry {
		return $.copyGenericInstance(this, new entry(true, this.key, $.copyElement(this.value), $.cloneArrayValue(this.more, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))))
	}

	public __goscriptAssign(source: entry): this {
		this.key = source.key
		this.value = $.assignFieldValue(this.value, source.value)
		this.more = $.assignFieldValue(this.more, source.more, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2))
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.entry",
		() => new entry(),
		[],
		entry,
		() => [{ name: "key", key: "key", type: /* @__PURE__ */ $.basicType("int32") }, { name: "value", key: "value", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "more", key: "more", type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 2) }]
	)
}

export class box {
	public declare pointer: any

	constructor(__goscriptValue?: boolean, pointer$?: any) {
		this.pointer = pointer$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return $.copyGenericInstance(this, new box(true, this.pointer))
	}

	public __goscriptAssign(source: box): this {
		this.pointer = source.pointer
		return this
	}

	public load(__typeArgs: $.GenericTypeArgs | undefined): any {
		const b: box | $.VarRef<box> | null = this;
		return $.unsafeByteView<any>($.pointerValue<box>(b).pointer, $.typeTargetLayout(__typeArgs?.["T"]?.type))
	}

	public store(__typeArgs: $.GenericTypeArgs | undefined, value: any): void {
		const b: box | $.VarRef<box> | null = this;
		$.pointerValue<box>(b).pointer = $.unsafePointer(value, $.typeStoredLayout(__typeArgs?.["T"]?.type))
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		() => [{ name: "load", args: [], returns: [{ type: /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [] }) }], pointerReceiver: true }, { name: "store", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		box,
		() => [{ name: "pointer", key: "pointer", type: /* @__PURE__ */ $.basicType("unsafe.Pointer") }]
	)
}

export function read(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	return $.copyElement($.genericPointerRef($.unsafeByteView<any>(p, $.typeTargetLayout(__typeArgs?.["T"]?.type))).value)
}

export function write(__typeArgs: $.GenericTypeArgs | undefined, p: any, value: any): void {
	$.genericPointerRef($.unsafeByteView<any>(p, $.typeTargetLayout(__typeArgs?.["T"]?.type))).value = $.copyElement(value)
}

export function _as(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	return $.unsafeByteView<any>(p, $.typeTargetLayout(__typeArgs?.["T"]?.type))
}

export function cast(__typeArgs: $.GenericTypeArgs | undefined, _from: any): any {
	return $.copyElement($.genericPointerRef($.unsafeByteView<any>((_from as any), $.typeTargetLayout(__typeArgs?.["To"]?.type), $.typeStoredLayout(__typeArgs?.["From"]?.type))).value)
}

export function pair(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	return $.cloneArrayValue($.unsafeByteView<$.VarRef<any> | null>(p, $.typeTargetLayout($.typeArgInfo(__typeArgs, "[2]T", () => (/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)))))!.value, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
}

export function second(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	return $.copyElement(($.pointerValue<entry>($.unsafeByteView<entry | $.VarRef<entry> | null>(p, $.typeTargetLayout($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer.entry[T]", () => ($.genericStructType("main.entry", $.genericTypeName("main.entry", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("key", /* @__PURE__ */ $.basicType("int32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer" }), /* @__PURE__ */ $.structField("value", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer" }), /* @__PURE__ */ $.structField("more", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer" })])))))).more)[1])
}

export function next(__typeArgs: $.GenericTypeArgs | undefined, p: any, size: number): any {
	return $.unsafeByteView<any>(unsafe.Add!((p as any), size, $.typeStoredLayout(__typeArgs?.["T"]?.type)), $.typeTargetLayout(__typeArgs?.["T"]?.type))
}

export function address(__typeArgs: $.GenericTypeArgs | undefined, p: any): number {
	return $.unsafeAddress((p as any), $.typeStoredLayout(__typeArgs?.["T"]?.type))
}

export function views<To, From>(__typeArgs: $.GenericTypeArgs | undefined, values: $.Slice<From>, length: number): $.Slice<To> {
	return (unsafe.Slice!($.unsafeByteView<any>(($.indexRef(values!, 0) as any), $.typeTargetLayout(__typeArgs?.["To"]?.type), $.typeStoredLayout(__typeArgs?.["From"]?.type)), length, undefined, $.typeStoredLayout(__typeArgs?.["To"]?.type)) as $.Slice<To>)
}

export function bits(__typeArgs: $.GenericTypeArgs | undefined, value: any): number {
	let copies = $.genericArrayValue(__typeArgs, "T", [value, value])
	return $.uint($.unsafeByteView<$.VarRef<number> | null>(($.indexRef(copies, 1) as any), __goscriptStatic0(), $.typeStoredLayout(__typeArgs?.["T"]?.type))!.value, 32)
}

export function double(__typeArgs: $.GenericTypeArgs | undefined, p: any): void {
	$.genericPointerRef($.unsafeByteView<any>(p, $.typeTargetLayout(__typeArgs?.["T"]?.type))).value = $.genericFloat(__typeArgs, "T", ($.genericPointerRef($.unsafeByteView<any>(p, $.typeTargetLayout(__typeArgs?.["T"]?.type))).value as any) * (2 as any))
}

export async function main(): globalThis.Promise<void> {
	// A type argument reads and writes the bits at the pointer.
	let f = $.varRef(1.5)
	let p = $.unsafePointer(f, __goscriptStatic1())
	await $.println("read:", read(__goscriptStatic2(), p), read(__goscriptStatic3(), p), read(__goscriptStatic4(), p) == 1.5, read(__goscriptStatic5(), p) == 1.5)
	let array = ($.cloneArrayValue(read(__goscriptStatic6(), p)) as Uint8Array)
	await $.println("read array:", array[0], array[1], array[2], array[3])
	write(__goscriptStatic2(), p, 0x40400000)
	await $.println("write:", f.value == 3)
	_as(__goscriptStatic2(), p)!.value = 0x40800000
	await $.println("write through the pointer:", f.value == 4)
	double(__goscriptStatic5(), p)
	await $.println("compound assignment:", f.value == 8)
	await $.println("same type:", $.pointerEqual(_as(__goscriptStatic4(), p), f), _as(__goscriptStatic4(), null) == null)

	// The type that the pointer comes from may be a type argument, too.
	let wide = $.varRef(2.5)
	await $.println("cast:", cast(__goscriptStatic7(), f), cast(__goscriptStatic8(), wide), bits(__goscriptStatic4(), 1), bits(__goscriptStatic3(), -1))
	await $.println("address:", read(__goscriptStatic2(), $.unsafePointerAt(address(__goscriptStatic4(), f))))

	// Structs, arrays and generic structs of type arguments are laid out.
	let spot = $.varRef(new point(true, 1, 2))
	await $.println("struct bits:", read(__goscriptStatic9(), (spot as any)))
	let copied = ((read(__goscriptStatic10(), (spot as any))).clone() as point)
	copied.x = 9
	await $.println("struct copy:", spot.value.x, copied.x, $.pointerEqual(_as(__goscriptStatic10(), (spot as any)), spot))
	write(__goscriptStatic11(), (spot as any), $.arrayValue([5, 6]))
	await $.println("struct written as an array:", spot.value.x, spot.value.y)
	let halves = (pair(__goscriptStatic3(), (spot as any)) as number[])
	await $.println("array of a type argument:", halves[0], halves[1])
	let words = $.varRef($.arrayValue([1, 2, 3, 0x3f800000]))
	await $.println("generic struct:", second(__goscriptStatic4(), $.unsafePointer(words, __goscriptStatic12())) == 1)
	let item = $.varRef(new entry(true, 1, 2, $.arrayValue([3, 4], __goscriptStatic13())))
	await $.println("instances:", (read(__goscriptStatic15(), $.unsafePointer(item, __goscriptStatic14())).more)[1])

	// Arithmetic and slices step over elements of the type argument.
	let floats = ($.typedSliceOf(Float32Array, [1, 2, 3]) as $.Slice<number>)
	await $.println("next:", $.pointerValue<number>(next(__goscriptStatic4(), $.indexRef(floats!, 1), 4)) == 3)
	let names = $.arrayToSlice<string>(["a", "b"])
	await $.println("next string:", $.pointerValue<string>(next(__goscriptStatic16(), $.indexRef(names!, 0), 16)))
	let numbers = (views(__goscriptStatic7(), floats, 3) as $.Slice<number>)
	$.sliceElems(numbers!)[$.sliceSlot(numbers!, 0)] = 0x40a00000
	await $.println("slice:", $.typedSliceIndex(numbers!, 1), $.typedSliceIndex(floats!, 0) == 5)

	let held: $.VarRef<box> = $.varRef($.genericInstance(new box(true), __goscriptStatic17))
	await $.println("empty box:", held.value.load(__goscriptStatic10()) == null)
	held.value.store(__goscriptStatic10(), spot)
	$.pointerValue<point>(held.value.load(__goscriptStatic10())).x = 7
	await $.println("box:", spot.value.x, $.pointerEqual(held.value.load(__goscriptStatic10()), spot))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float32", "main.celsius"), zero: () => 0 }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), zero: () => $.arrayValue(new Uint8Array(4)) }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, To: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }, From: { type: /* @__PURE__ */ $.basicType("float32"), zero: () => 0 }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, To: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }, From: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.point", zero: () => new point(true) }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int32"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({ size: 16, align: 4, kind: "array", length: 4, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float32"), 2))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({ size: 16, align: 4, kind: "struct", create: () => new entry(), fields: [{ key: "key", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "value", offset: 4, layout: { size: 4, align: 4, kind: "scalar", scalar: "float32" } }, { key: "more", offset: 8, layout: { size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "float32" } } }] })
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.genericStructType("main.entry", "main.entry[uint32]", () => [/* @__PURE__ */ $.structField("key", /* @__PURE__ */ $.basicType("int32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer" }), /* @__PURE__ */ $.structField("value", /* @__PURE__ */ $.basicType("uint32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer" }), /* @__PURE__ */ $.structField("more", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), [2], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_pointer" })]), zero: () => new entry(true, undefined, 0, $.arrayValue(new globalThis.Array<number>(2).fill(0))) }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ([{load: (receiver: any) => (box.prototype.load as any).call($.pointerValueOrNil(receiver), __goscriptStatic10()), store: (receiver: any, ...args: any[]) => (box.prototype.store as any).call($.pointerValueOrNil(receiver), __goscriptStatic10(), ...$.stripGenericTypeArgs(args))}, [$.methodSignature("load", [], [/* @__PURE__ */ $.pointerType("main.point")], true, false), $.methodSignature("store", [/* @__PURE__ */ $.pointerType("main.point")], [], true, false)]])
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
