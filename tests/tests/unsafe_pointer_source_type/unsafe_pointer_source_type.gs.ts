// Generated file based on unsafe_pointer_source_type.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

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
		() => [{ name: "x", key: "x", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("uint32") }]
	)
}

export class size {
	public declare width: number

	public declare height: number

	constructor(__goscriptValue?: boolean, width$?: number, height$?: number) {
		this.width = width$ ?? 0
		this.height = height$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): size {
		return new size(true, this.width, this.height)
	}

	public __goscriptAssign(source: size): this {
		this.width = source.width
		this.height = source.height
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.size",
		() => new size(),
		[],
		size,
		() => [{ name: "width", key: "width", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "height", key: "height", type: /* @__PURE__ */ $.basicType("uint32") }]
	)
}

export class holder {
	public declare ptr: any

	constructor(__goscriptValue?: boolean, ptr$?: any) {
		this.ptr = ptr$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.ptr)
	}

	public __goscriptAssign(source: holder): this {
		this.ptr = source.ptr
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [{ name: "ptr", key: "ptr", type: /* @__PURE__ */ $.basicType("unsafe.Pointer") }]
	)
}

export function bits(p: any): number {
	return $.uint($.unsafePointerRef<number>(p, "uint32").value, 32)
}

export function same(p: any): any {
	return p
}

export async function main(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		// An unsafe.Pointer that is kept reads the bits of what it points to.
		let f = $.varRef(1.5)
		let p = $.unsafePointer(f, __goscriptStatic0())
		await $.println("variable", $.uint($.unsafePointerRef<number>(p, "uint32").value, 32))
		await $.println("argument", bits($.unsafePointer(f, __goscriptStatic0())))
		await $.println("result", $.uint($.unsafeByteView<$.VarRef<number> | null>(same($.unsafePointer(f, __goscriptStatic0())), __goscriptStatic1(), __goscriptStatic0())!.value, 32))
		let kept = $.makeMap<string, any>([["f", $.unsafePointer(f, __goscriptStatic0())]])
		await $.println("map", $.uint($.unsafePointerRef<number>($.mapGet<string, any, any>(kept, "f", null)[0], "uint32").value, 32))
		await $.println("field", $.uint($.unsafePointerRef<number>(new holder(true, $.unsafePointer(f, __goscriptStatic0())).ptr, "uint32").value, 32))
		let _any: any = $.basicInterfaceValue<any>(p, "unsafe.Pointer")
		await $.println("interface", $.uint($.unsafePointerRef<number>($.mustTypeAssert<any>(_any, /* @__PURE__ */ $.basicType("unsafe.Pointer")), "uint32").value, 32))
		await $.println("byte", $.uint($.unsafePointerRef<number>((p as any), "uint8").value, 8), $.uint($.unsafePointerRef<number>(p, "uint16").value, 16))

		// It writes them too, and still points to the same variable.
		$.unsafePointerRef<number>(p, "uint32").value = 0x40000000
		await $.println("write", f.value == 2)
		$.unsafePointerRef<number>(p, "uint32").value = ($.unsafePointerRef<number>(p, "uint32").value ^ 2147483648) >>> 0
		await $.println("compound", f.value == -2)
		await $.println("same", $.pointerEqual($.unsafeByteView<$.VarRef<number> | null>(p, __goscriptStatic0()), f), $.unsafePointerEqual(p, $.unsafePointer(f, __goscriptStatic0())), $.unsafePointerRef<number>(p, "float32").value == -2)

		// Integers of the size of a word are numbers in JavaScript.
		let n = $.varRef(-7)
		let q = $.unsafePointer(n, __goscriptStatic2())
		await $.println("int", $.unsafePointerRef<bigint>(q, "uint64").value, $.uint($.unsafePointerRef<number>(q, "uint32").value, 32), $.int($.unsafePointerRef<number>(q, "int8").value, 8))
		let u = $.varRef(18446744073709551615n)
		await $.println("uint64", $.unsafeByteView<$.VarRef<number> | null>((u as any), __goscriptStatic2(), __goscriptStatic3())!.value)
		let flag = $.varRef(1)
		await $.println("bool", $.unsafeByteView<$.VarRef<boolean> | null>((flag as any), __goscriptStatic4(), __goscriptStatic5())!.value)

		// Elements, arrays and structs keep their layout.
		let doubles = $.arrayValue([1, 2], __goscriptStatic6())
		let e = $.unsafePointer($.indexRef(doubles, 1), __goscriptStatic7())
		await $.println("element", $.unsafePointerRef<bigint>(e, "uint64").value)
		let pt = $.varRef(new point(true, 1, 2))
		let s = (pt as any)
		await $.println("struct first", $.uint($.unsafePointerRef<number>(s, "uint32").value, 32), $.unsafePointerRef<bigint>(s, "uint64").value)
		await $.println("struct as array", $.uint($.arrayIndex($.pointerValue<number[]>($.unsafeByteView<$.VarRef<number[]> | null>(s, __goscriptStatic8())), 1), 32))
		let other = $.unsafeByteView<size | $.VarRef<size> | null>(s, size)
		let other$: size = other == null ? $.pointerTarget<size>(other) : (other as any).__isVarRef === true ? (other as any).value : (other as any).__goValue === undefined ? (other as any) : $.pointerTarget<size>(other);
		;(other$ as size).height = 9
		await $.println("struct as struct", (other$ as size).width, pt.value.y)
		let pair = $.varRef($.arrayValue([3, 4]))
		let a = $.unsafePointer(pair, __goscriptStatic8())
		await $.println("array as struct", $.pointerValue<point>($.unsafeByteView<point | $.VarRef<point> | null>(a, point)).x, $.pointerValue<point>($.unsafeByteView<point | $.VarRef<point> | null>(a, point)).y)

		// An atomic pointer to a struct leads back to it.
		let stored: $.VarRef<any> = $.varRef(null! as any)
		atomic.StorePointer(stored, (pt as any))
		$.pointerValue<point>($.unsafeByteView<point | $.VarRef<point> | null>(atomic.LoadPointer(stored), point)).x = 5
		await $.println("atomic", pt.value.x)

		// A nil pointer stays nil, and reading it panics.
		let none: $.VarRef<number> | null = null! as $.VarRef<number> | null
		let zero = $.unsafePointer(none, __goscriptStatic0())
		await $.println("nil", zero == null, $.unsafeByteView<$.VarRef<number> | null>(zero, __goscriptStatic1()) == null)
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("panics", $.recover(__goscriptPanic) != null)
		})() })
		await $.println($.uint($.unsafePointerRef<number>(zero, "uint32").value, 32))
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
	return __goscriptStatic0$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "float32" })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "uint64" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "bool" })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("float64"), 2))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "float64" })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({ size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
