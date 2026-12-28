// Generated file based on unsafe_struct_pointer_arithmetic.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class inner {
	public declare p: number

	public declare q: number

	constructor(__goscriptValue?: boolean, p$?: number, q$?: number) {
		this.p = p$ ?? 0
		this.q = q$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): inner {
		return new inner(true, this.p, this.q)
	}

	public __goscriptAssign(source: inner): this {
		this.p = source.p
		this.q = source.q
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.inner",
		() => new inner(),
		[],
		inner,
		() => [{ name: "p", key: "p", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "q", key: "q", type: /* @__PURE__ */ $.basicType("uint32") }]
	)
}

export class record {
	public declare a: number

	public declare b: number

	public declare c: number

	public declare d: bigint

	public declare e: number[]

	public declare f: inner

	public declare g: number

	public declare h: boolean

	public declare name: string

	public declare list: $.Slice<number>

	public declare next: record | $.VarRef<record> | null

	constructor(__goscriptValue?: boolean, a$?: number, b$?: number, c$?: number, d$?: bigint, e$?: number[], f$?: inner, g$?: number, h$?: boolean, name$?: string, list$?: $.Slice<number>, next$?: record | $.VarRef<record> | null) {
		this.a = a$ ?? 0
		this.b = b$ ?? 0
		this.c = c$ ?? 0
		this.d = d$ ?? 0n
		this.e = e$ ?? $.arrayValue(new globalThis.Array<number>(3).fill(0))
		this.f = f$ ?? new inner(true)
		this.g = g$ ?? 0
		this.h = h$ ?? false
		this.name = name$ ?? ""
		this.list = list$ ?? (null! as $.Slice<number>)
		this.next = next$ ?? (null! as record | $.VarRef<record> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): record {
		return new record(true, this.a, this.b, this.c, this.d, $.cloneArrayValue(this.e, __goscriptStatic0()), this.f.clone(), this.g, this.h, this.name, this.list, this.next)
	}

	public __goscriptAssign(source: record): this {
		this.a = source.a
		this.b = source.b
		this.c = source.c
		this.d = source.d
		this.e = $.assignFieldValue(this.e, source.e, __goscriptStatic0())
		this.f.__goscriptAssign(source.f)
		this.g = source.g
		this.h = source.h
		this.name = source.name
		this.list = source.list
		this.next = source.next
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.record",
		() => new record(),
		[],
		record,
		() => [{ name: "a", key: "a", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "b", key: "b", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "c", key: "c", type: /* @__PURE__ */ $.basicType("float32") }, { name: "d", key: "d", type: /* @__PURE__ */ $.basicType("uint64") }, { name: "e", key: "e", type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3) }, { name: "f", key: "f", type: "main.inner" }, { name: "g", key: "g", type: /* @__PURE__ */ $.basicType("int") }, { name: "h", key: "h", type: /* @__PURE__ */ $.basicType("bool") }, { name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }, { name: "list", key: "list", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }, { name: "next", key: "next", type: /* @__PURE__ */ $.pointerType("main.record") }]
	)
}

export class box {
	public declare n: number

	public declare value: any

	public declare last: number

	constructor(__goscriptValue?: boolean, n$?: number, value$?: any, last$?: number) {
		this.n = n$ ?? 0
		this.value = value$ ?? (null! as any)
		this.last = last$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return $.copyGenericInstance(this, new box(true, this.n, $.copyElement(this.value), this.last))
	}

	public __goscriptAssign(source: box): this {
		this.n = source.n
		this.value = $.assignFieldValue(this.value, source.value)
		this.last = source.last
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		[],
		box,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int32") }, { name: "value", key: "value", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "last", key: "last", type: /* @__PURE__ */ $.basicType("int16") }]
	)
}

export let calls = 0

export function __goscript_set_calls(__goscriptValue: number): void {
	calls = __goscriptValue
}

export function _get(r: record | $.VarRef<record> | null): record | $.VarRef<record> | null {
	calls++
	return r
}

export function field(r: record | $.VarRef<record> | null, offset: number): any {
	return $.unsafePointerAt($.wideUintAdd($.unsafeAddress((r as any)), offset))
}

export async function main(): globalThis.Promise<void> {
	let r = new record(false, 1, 2, 2.5, 4n, $.arrayValue([5, 6, 7]), new inner(true, 8, 9), 10, true, "name", $.arrayToSlice<number>([1, 2]))
	let r$: record = r == null ? $.pointerTarget<record>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<record>(r);
	;(r$ as record).next = r

	// Every field is at its offset from the pointer.
	await $.println("a", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((r as any)), 0) as any), "uint8").value, 8))
	await $.println("b", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((r as any)), 4) as any), "uint32").value, 32))
	await $.println("c", $.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((r as any)), 8) as any), "float32").value == 2.5)
	await $.println("c bits", $.uint($.unsafePointerRef<number>(field(r, 8), "uint32").value, 32))
	await $.println("d", $.unsafePointerRef<bigint>(field(r, 16), "uint64").value)
	await $.println("e", $.uint($.arrayIndex($.pointerValue<number[]>($.unsafeByteView<$.VarRef<number[]> | null>(field(r, 24), __goscriptStatic1())), 2), 16))
	await $.println("e[1]", $.uint($.unsafePointerRef<number>(field(r, 26), "uint16").value, 16))
	await $.println("f", $.pointerValue<inner>($.unsafeByteView<inner | $.VarRef<inner> | null>(field(r, 32), inner)).q)
	await $.println("f.q", $.uint($.unsafePointerRef<number>(field(r, 36), "uint32").value, 32))
	await $.println("g", $.unsafeByteView<$.VarRef<number> | null>(field(r, 40), __goscriptStatic2())!.value)
	await $.println("h", $.unsafeByteView<$.VarRef<boolean> | null>(field(r, 48), __goscriptStatic3())!.value)
	await $.println("name", $.unsafeByteView<$.VarRef<string> | null>(field(r, 56), __goscriptStatic4())!.value)
	await $.println("list", $.sliceLen($.unsafeByteView<$.VarRef<$.Slice<number>> | null>(field(r, 72), __goscriptStatic5())!.value))
	await $.println("next", $.pointerEqual($.unsafeByteView<$.VarRef<record | $.VarRef<record> | null> | null>(field(r, 96), __goscriptStatic6())!.value, r))

	// Writes go to the fields.
	const __goscriptOperand0 = _get(r)
	const __goscriptOperand1 = 4
	$.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((__goscriptOperand0 as any)), 4) as any), "uint32").value = (($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((__goscriptOperand0 as any)), 4) as any), "uint32").value + 75) >>> 0)
	const __goscriptOperand2 = field(r, 8)
	$.unsafePointerRef<number>(__goscriptOperand2, "float32").value = globalThis.Math.fround($.unsafePointerRef<number>(__goscriptOperand2, "float32").value * 2)
	$.unsafePointerRef<number>(field(r, 28), "uint16").value = 70
	$.pointerValue<inner>($.unsafeByteView<inner | $.VarRef<inner> | null>(field(r, 32), inner)).__goscriptAssign(new inner(true, 80, 90))
	$.unsafeByteView<$.VarRef<boolean> | null>(field(r, 48), __goscriptStatic3())!.value = false
	$.unsafeByteView<$.VarRef<string> | null>(field(r, 56), __goscriptStatic4())!.value = "new"
	await $.println("written", (r$ as record).b, (r$ as record).c == 5, ((r$ as record).e)[2], (r$ as record).f.p, (r$ as record).f.q, (r$ as record).h, (r$ as record).name, calls)

	// Addresses of the struct and its fields agree with their offsets.
	let base = (r as any)
	await $.println("field address", $.uint(($.wideUintSub($.pointerByteAddress($.fieldRef($.pointedPart<record>(r), "c"), "float32"), $.unsafeAddress(base))), 64) == 8)
	await $.println("nested address", $.uint(($.wideUintSub($.pointerByteAddress($.fieldRef($.fieldPart($.pointedPart<record>(r), "f"), "q"), "uint32"), $.unsafeAddress(base))), 64) == 36)
	await $.println("element address", $.uint(($.wideUintSub($.indexByteAddress($.fieldPart($.pointedPart<record>(r), "e"), 1, 2), $.unsafeAddress(base))), 64) == 26)
	await $.println("container", $.pointerEqual($.unsafeByteView<record | $.VarRef<record> | null>(($.wideUintSub($.pointerByteAddress($.fieldRef($.pointedPart<record>(r), "c"), "float32"), 8) as any), record), r))
	await $.println("same field", $.pointerEqual($.unsafeByteView<$.VarRef<number> | null>(field(r, 4), __goscriptStatic7()), $.fieldRef($.pointedPart<record>(r), "b")), $.unsafePointerEqual(field(r, 32), ($.fieldRef($.pointedPart<record>(r), "f") as any)))
	await $.println("aligned", $.uint(($.wideUintMod($.unsafeAddress(base), 8)), 64) == 0, $.unsafePointerEqual((base as any), base))

	// Elements, variables, and generic and unnamed structs have fields as well.
	let records = $.arrayToSlice<record>([new record(true, undefined, 1), new record(true, undefined, 2)])
	await $.println("element", $.uint($.unsafePointerRef<number>(($.wideUintAdd(($.wideUintAdd($.unsafeAddress(($.indexRef(records!, 0) as any)), 104)), 4) as any), "uint32").value, 32))
	let local: $.VarRef<record> = $.varRef(new record(true))
	$.unsafeByteView<$.VarRef<number> | null>(($.wideUintAdd($.unsafeAddress((local as any)), 40) as any), __goscriptStatic2())!.value = 11
	await $.println("variable", local.value.g)
	let generic = new box(false, 1, 2.5, 3)
	await $.println("generic", $.int($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((generic as any), __goscriptStatic8()), 16) as any), "int16").value, 16))
	let unnamed = $.varRef($.anonymousStructValue({a: -1, b: 1.5}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_struct_pointer_arithmetic" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("float32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_struct_pointer_arithmetic" })] }))
	await $.println("unnamed", $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress((unnamed as any), __goscriptStatic9()), 4) as any), "uint32").value, 32))

	let none: record | $.VarRef<record> | null = null! as record | $.VarRef<record> | null
	await $.println("nil", $.unsafeAddress((none as any)))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 6, align: 2, kind: "array", length: 3, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "bool" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 24, align: 8, kind: "reference", reference: "slice" })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 8, align: 8, kind: "reference", reference: "pointer" })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 24, align: 8, kind: "struct", create: () => new box(), fields: [{ key: "n", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "int32" } }, { key: "value", offset: 8, layout: { size: 8, align: 8, kind: "scalar", scalar: "float64" } }, { key: "last", offset: 16, layout: { size: 2, align: 2, kind: "scalar", scalar: "int16" } }] })
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({ size: 8, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("int8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_struct_pointer_arithmetic" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("float32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_struct_pointer_arithmetic" })] }), fields: [{ key: "a", offset: 0, layout: { size: 1, align: 1, kind: "scalar", scalar: "int8" } }, { key: "b", offset: 4, layout: { size: 4, align: 4, kind: "scalar", scalar: "float32" } }] })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
