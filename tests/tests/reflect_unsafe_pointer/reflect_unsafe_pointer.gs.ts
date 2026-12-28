// Generated file based on reflect_unsafe_pointer.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type numbers = $.Slice<number>

$.registerNamedType("main.numbers", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")));

export type handle = $.VarRef<number> | null

export class cell {
	public declare kind: number

	public declare size: number[][]

	constructor(__goscriptValue?: boolean, kind$?: number, size$?: number[][]) {
		this.kind = kind$ ?? 0
		this.size = size$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): cell {
		return new cell(true, this.kind, $.cloneArrayValue(this.size, __goscriptStatic0()))
	}

	public __goscriptAssign(source: cell): this {
		this.kind = source.kind
		this.size = $.assignFieldValue(this.size, source.size, __goscriptStatic0())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.cell",
		() => new cell(),
		[],
		cell,
		() => [/* @__PURE__ */ $.structField("kind", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("size", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })]
	)
}

export class sheet {
	public declare id: number

	public declare scale: number

	public declare cells: cell[]

	public declare name: string

	public declare data: Uint8Array

	constructor(__goscriptValue?: boolean, id$?: number, scale$?: number, cells$?: cell[], name$?: string, data$?: Uint8Array) {
		this.id = id$ ?? 0
		this.scale = scale$ ?? 0
		this.cells = cells$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => new cell(true)), /* @__PURE__ */ $.arrayType("main.cell", 2))
		this.name = name$ ?? ""
		this.data = data$ ?? $.arrayValue(new Uint8Array(4))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): sheet {
		return new sheet(true, this.id, this.scale, $.cloneArrayValue(this.cells, __goscriptStatic1()), this.name, $.cloneArrayValue(this.data, __goscriptStatic2()))
	}

	public __goscriptAssign(source: sheet): this {
		this.id = source.id
		this.scale = source.scale
		this.cells = $.assignFieldValue(this.cells, source.cells, __goscriptStatic1())
		this.name = source.name
		this.data = $.assignFieldValue(this.data, source.data, __goscriptStatic2())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.sheet",
		() => new sheet(),
		[],
		sheet,
		() => [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("int32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("scale", /* @__PURE__ */ $.basicType("float32"), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("cells", /* @__PURE__ */ $.arrayType("main.cell", 2), [2], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [3], 32, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("data", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [4], 48, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })]
	)
}

export class packet {
	public declare id: any

	public declare body: Uint8Array

	constructor(__goscriptValue?: boolean, id$?: any, body$?: Uint8Array) {
		this.id = id$ ?? (null! as any)
		this.body = body$ ?? $.arrayValue(new Uint8Array(4))
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): packet {
		return $.copyGenericInstance(this, new packet(true, $.copyElement(this.id), $.cloneArrayValue(this.body, __goscriptStatic2())))
	}

	public __goscriptAssign(source: packet): this {
		this.id = $.assignFieldValue(this.id, source.id)
		this.body = $.assignFieldValue(this.body, source.body, __goscriptStatic2())
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.packet",
		() => new packet(),
		[],
		packet,
		() => [/* @__PURE__ */ $.structField("id", { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("body", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })]
	)
}

export class record {
	public declare id: number

	public declare rows: number[][]

	public declare note: {"tag": number, "keys": number[]}

	public declare inner: packet

	constructor(__goscriptValue?: boolean, id$?: number, rows$?: number[][], note$?: {"tag": number, "keys": number[]}, inner$?: packet) {
		this.id = id$ ?? 0
		this.rows = rows$ ?? $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(3).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2))
		this.note = note$ ?? $.anonymousStructValue({"tag": 0, "keys": $.arrayValue(new globalThis.Array<number>(2).fill(0))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("tag", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("keys", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })] })
		this.inner = inner$ ?? new packet(true, 0)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): record {
		return new record(true, this.id, $.cloneArrayValue(this.rows, __goscriptStatic3()), $.markAsStructValue($.cloneStructValue(this.note)), this.inner.clone())
	}

	public __goscriptAssign(source: record): this {
		this.id = source.id
		this.rows = $.assignFieldValue(this.rows, source.rows, __goscriptStatic3())
		$.assignStruct(this.note, source.note)
		this.inner.__goscriptAssign(source.inner)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.record",
		() => new record(),
		[],
		record,
		() => [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("int32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("rows", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("note", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("tag", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("keys", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })] }, [2], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("inner", /* @__PURE__ */ $.genericStructType("main.packet", "main.packet[uint16]", () => [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("body", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })]), [3], 28, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })]
	)
}

export function offset(_get: ((v: reflect.Value) => any | globalThis.Promise<any>) | null): number {
	let r = new record()
	let p = $.unsafeAddress((_get!(reflect.ValueOf($.interfaceValue(r, "*main.record", /* @__PURE__ */ $.pointerType("main.record"))).Elem()) as any))
	return $.uint($.wideUintSub(p, $.unsafeAddress(reflect.ValueOf($.interfaceValue(r, "*main.record", /* @__PURE__ */ $.pointerType("main.record"))).UnsafePointer())), 64)
}

export async function nested(): globalThis.Promise<void> {
	// A slice of an array is in the struct around it.
	await $.println("slice of an array:", offset($.functionValue((v: reflect.Value): any => {
		return v.Field(1).Index(1).Slice(1, 3).UnsafePointer()
	}, ({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))), offset($.functionValue((v: reflect.Value): any => {
		return v.Field(1).Index(1).Slice3(0, 2, 3).Slice(1, 2).UnsafePointer()
	}, ({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))), offset($.functionValue((v: reflect.Value): any => {
		return v.Field(1).Slice(1, 2).Index(0).Index(2).Addr().UnsafePointer()
	}, ({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))))
	await $.println("converted slice:", offset($.functionValue((v: reflect.Value): any => {
		return v.Field(1).Index(1).Slice(1, 3).Convert($.pointerValueOrNil(reflect.TypeOf($.interfaceValue((null as numbers), "main.numbers", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16"), "main.numbers"))))!).UnsafePointer()
	}, ({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))))

	// So are the parts of unnamed and generic structs.
	await $.println("unnamed struct:", offset($.functionValue((v: reflect.Value): any => {
		return v.Field(2).Field(1).Index(1).Addr().UnsafePointer()
	}, ({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))))
	await $.println("generic struct:", offset($.functionValue((v: reflect.Value): any => {
		return v.Field(3).Field(1).Index(2).Addr().UnsafePointer()
	}, ({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))))
	let x = $.varRef($.anonymousStructValue({id: 7, body: ($.arrayValue(new Uint8Array(4)) as Uint8Array)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("body", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })] }))
	let body = reflect.ValueOf($.interfaceValue(x, "*struct{id uint32; body [4]byte}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("body", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })] }))).Elem().Field(1).Index(2).Addr().UnsafePointer()
	await $.println("around it:", $.uint($.unsafePointerRef<number>(unsafe.Add!(body, -6), "uint32").value, 32), $.uint($.wideUintSub($.unsafeAddress(body), $.unsafeAddress((x as any), __goscriptStatic4())), 64))
	let y = new packet(false, 8n)
	body = reflect.ValueOf($.interfaceValue(y, "*main.packet", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.packet", "main.packet[int64]", () => [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("int64"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("body", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })])))).Elem().Field(1).Slice(1, 3).UnsafePointer()
	await $.println("around a generic one:", $.unsafePointerRef<bigint>(unsafe.Add!(body, -9), "int64").value, $.uint($.wideUintSub($.unsafeAddress(body), $.unsafeAddress((y as any), __goscriptStatic5())), 64))
}

export async function main(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		// The data behind a pointer reads as the bits of another type.
		let f = $.varRef(1.5)
		let p = reflect.ValueOf($.interfaceValue(f, "*float32", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32")))).UnsafePointer()
		await $.println("bits:", $.uint($.unsafePointerRef<number>(p, "uint32").value, 32), $.uint($.unsafePointerRef<number>(reflect.ValueOf($.namedValueInterfaceValue<any>(f, "main.handle", {}, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("float32"), "main.handle"))).UnsafePointer(), "uint32").value, 32))
		await $.println("same:", $.pointerEqual($.unsafeByteView<$.VarRef<number> | null>(p, __goscriptStatic6()), f), $.unsafePointerEqual(p, $.unsafePointer(f, __goscriptStatic6())))
		$.unsafePointerRef<number>(p, "uint32").value = 0x40000000
		await $.println("written:", f.value == 2)
		let fresh = reflect.New($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0, "float64")))!)
		fresh.Elem().SetFloat(2.5)
		await $.println("new:", $.unsafePointerRef<bigint>(fresh.UnsafePointer(), "uint64").value)

		// unsafe.Add reaches the fields of a struct.
		let s = new sheet(false, 1, 0.5, undefined, "sheet")
		let s$: sheet = s == null ? $.pointerTarget<sheet>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<sheet>(s)
		let v = reflect.ValueOf($.interfaceValue(s, "*main.sheet", /* @__PURE__ */ $.pointerType("main.sheet")))
		await $.println("field:", $.uint($.unsafePointerRef<number>(unsafe.Add!(v.UnsafePointer(), 4), "uint32").value, 32))
		await $.println("string field:", $.unsafeByteView<$.VarRef<string> | null>(unsafe.Add!(v.UnsafePointer(), 32), __goscriptStatic7())!.value)
		await $.println("back:", $.pointerEqual($.unsafeByteView<sheet | $.VarRef<sheet> | null>(unsafe.Add!(v.Elem().Field(1).Addr().UnsafePointer(), -4), sheet), s))

		// The elements of slices and arrays follow each other.
		let floats = reflect.ValueOf($.interfaceValue(($.typedSliceOf(Float32Array, [1, 2, 3]) as $.Slice<number>), "[]float32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("float32"))))
		await $.println("slice:", $.uint($.unsafePointerRef<number>(unsafe.Add!(floats.UnsafePointer(), 8), "uint32").value, 32), $.uint($.unsafePointerRef<number>(floats.Index(1).Addr().UnsafePointer(), "uint32").value, 32))
		let names = reflect.ValueOf($.interfaceValue($.arrayToSlice<string>(["a", "b"]), "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))
		await $.println("strings:", $.unsafeByteView<$.VarRef<string> | null>(unsafe.Add!(names.UnsafePointer(), 16), __goscriptStatic7())!.value)
		let words = (unsafe.Slice!($.unsafeByteView<$.VarRef<number> | null>(reflect.ValueOf($.interfaceValue(($.typedSliceOf(Uint32Array, [0x10002]) as $.Slice<number>), "[]uint32", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")))).UnsafePointer(), __goscriptStatic8()), 2, "uint16") as $.Slice<number>)
		await $.println("slice view:", $.typedSliceIndex(words!, 0), $.typedSliceIndex(words!, 1))
		let empty = reflect.MakeSlice($.pointerValueOrNil(reflect.TypeOf($.interfaceValue(null, "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))))!, 0, 2)
		$.unsafePointerRef<number>(empty.UnsafePointer(), "uint32").value = 0x30004
		await $.println("capacity:", empty.Slice(0, 2).Index(1).Uint())
		let array = reflect.New($.pointerValueOrNil(reflect.ArrayOf(2, $.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0, "int16")))!))!)
		array.Elem().Index(1).SetInt(-1n)
		await $.println("array:", $.uint($.unsafePointerRef<number>(array.UnsafePointer(), "uint32").value, 32))

		// The address of a nested element is in the struct around it.
		let t = new sheet()
		let w = reflect.ValueOf($.interfaceValue(t, "*main.sheet", /* @__PURE__ */ $.pointerType("main.sheet")))
		let inner = w.Elem().Field(2).Index(1).Field(1).Index(1).Index(1).Addr().UnsafePointer()
		let tail = w.Elem().Field(4).Index(3).Addr().UnsafePointer()
		await $.println("nested:", $.uint($.wideUintSub($.unsafeAddress(inner), $.unsafeAddress(w.UnsafePointer())), 64), $.uint($.wideUintSub($.unsafeAddress(tail), $.unsafeAddress((t as any))), 64))

		await nested()

		// Strings, nil and kinds without a pointer.
		await $.println("string:", $.uint($.unsafePointerRef<number>(unsafe.Add!(reflect.ValueOf("text").UnsafePointer(), 1), "uint8").value, 8))
		await $.println("nil:", reflect.ValueOf($.interfaceValue(null, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).UnsafePointer() == null, reflect.ValueOf($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))).UnsafePointer() == null)
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("panic:", (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>($.recover(__goscriptPanic), "error")).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		})() })
		reflect.ValueOf($.basicInterfaceValue(1, "int")).UnsafePointer()
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.arrayType("main.cell", 2))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 3), 2))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 8, align: 4, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("id", /* @__PURE__ */ $.basicType("uint32"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" }), /* @__PURE__ */ $.structField("body", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 4), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_unsafe_pointer" })] }), fields: [{ key: "id", offset: 0, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }, { key: "body", offset: 4, layout: { size: 4, align: 1, kind: "array", length: 4, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } } }] })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 16, align: 8, kind: "struct", create: () => new packet(), fields: [{ key: "id", offset: 0, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "body", offset: 8, layout: { size: 4, align: 1, kind: "array", length: 4, element: { size: 1, align: 1, kind: "scalar", scalar: "uint8" } } }] })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 16, align: 8, kind: "reference", reference: "string" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 2, align: 2, kind: "scalar", scalar: "uint16" })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
