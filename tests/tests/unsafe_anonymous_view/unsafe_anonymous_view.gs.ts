// Generated file based on unsafe_anonymous_view.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class named {
	public declare x: number

	public declare y: number

	constructor(__goscriptValue?: boolean, x$?: number, y$?: number) {
		this.x = x$ ?? 0
		this.y = y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): named {
		return new named(true, this.x, this.y)
	}

	public __goscriptAssign(source: named): this {
		this.x = source.x
		this.y = source.y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.named",
		() => new named(),
		[],
		named,
		() => [{ name: "x", key: "x", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("uint16") }]
	)
}

export function view(__typeArgs: $.GenericTypeArgs | undefined, p: any): string {
	let v = $.markAsStructValue($.cloneStructValue($.pointerValue<{"a": any, "b": any, "c": {"d": any}}>($.unsafeByteView<$.VarRef<{"a": any, "b": any, "c": {"d": any}}> | null>(p, $.typeTargetLayout($.typeArgInfo(__typeArgs, "struct{a T; b [2]T; c struct{d T}}", () => ({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("d", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] })))))))
	let w = $.markAsStructValue($.cloneStructValue(v))
	w.b[0] = $.copyElement(w.b[1])
	w.c.d = $.copyElement(w.a)
	return (fmt.Sprint($.genericInterfaceValue(v, "struct{a T; b [2]T; c struct{d T}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("d", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.genericInterfaceValue(w, "struct{a T; b [2]T; c struct{d T}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2), [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("d", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] })) as string)
}

export function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): void {
	fmt.Println(name, (f!() as any))
}

export async function main(): globalThis.Promise<void> {
	fmt.Println("anon view", ((): any => {
		let x = $.varRef(131073)
		return $.interfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<{"a": number, "b": number}>($.unsafeByteView<$.VarRef<{"a": number, "b": number}> | null>((x as any), __goscriptStatic0(), __goscriptStatic1())))), "struct{a uint16; b uint16}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] })
	})())
	fmt.Println("anon view field", ((): any => {
		let x = $.varRef(131073)
		return $.basicInterfaceValue($.pointerValue<{"a": number, "b": number}>($.unsafeByteView<$.VarRef<{"a": number, "b": number}> | null>((x as any), __goscriptStatic0(), __goscriptStatic1())).b, "uint16")
	})())
	_try("anon view copy", $.functionValue((): any => {
		let x = $.varRef(131073)
		let p = $.unsafeByteView<$.VarRef<{"a": number, "b": number}> | null>((x as any), __goscriptStatic0(), __goscriptStatic1())
		let y = $.markAsStructValue($.cloneStructValue($.pointerValue<{"a": number, "b": number}>(p)))
		y.a = 7
		return (fmt.Sprint($.interfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<{"a": number, "b": number}>(p))), "struct{a uint16; b uint16}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.interfaceValue($.markAsStructValue($.cloneStructValue(y)), "struct{a uint16; b uint16}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.basicInterfaceValue(x.value, "uint32")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	_try("anon view assign", $.functionValue((): any => {
		let x = $.varRef(0)
		$.assignStruct($.pointerValue<{"a": number, "b": number}>($.unsafeByteView<$.VarRef<{"a": number, "b": number}> | null>((x as any), __goscriptStatic0(), __goscriptStatic1())), $.anonymousStructValue({a: 1, b: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }))
		return $.basicInterfaceValue(x.value, "uint32")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	fmt.Println("anon view nested", ((): any => {
		let x = $.varRef(1125912791875585n)
		return $.interfaceValue($.markAsStructValue($.cloneStructValue($.pointerValue<{"a": number, "b": {"c": number, "d": number}, "e": number[]}>($.unsafeByteView<$.VarRef<{"a": number, "b": {"c": number, "d": number}, "e": number[]}> | null>((x as any), __goscriptStatic2(), __goscriptStatic3())))), "struct{a uint16; b struct{c uint16; d uint16}; e [1]uint16}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("c", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("d", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("e", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 1), [2], 6, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] })
	})())
	_try("anon self", $.functionValue((): any => {
		let x = $.varRef($.anonymousStructValue({a: 1, b: 2}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }))
		let y = $.markAsStructValue($.cloneStructValue($.pointerValue<{"a": number, "b": number}>($.unsafeByteView<$.VarRef<{"a": number, "b": number}> | null>((x as any), __goscriptStatic0(), __goscriptStatic0()))))
		y.a = 5
		return (fmt.Sprint($.interfaceValue($.markAsStructValue($.cloneStructValue(x.value)), "struct{a uint16; b uint16}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.interfaceValue($.markAsStructValue($.cloneStructValue(y)), "struct{a uint16; b uint16}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] })) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	fmt.Println("anon arr", ((): any => {
		let x = $.varRef($.arrayValue([1, 2]))
		return $.interfaceValue($.cloneArrayValue($.unsafeByteView<$.VarRef<{"a": number, "b": number}[]> | null>((x as any), __goscriptStatic4(), __goscriptStatic5())!.value, __goscriptStatic6()), "[2]struct{a uint16; b uint16}", /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, 2))
	})())
	let x = $.varRef($.arrayValue([0x00020001, 0x00040003, 0x00060005, 0x00080007]))
	fmt.Println(view(__goscriptStatic8(), $.unsafePointer(x, __goscriptStatic7())), view(__goscriptStatic9(), $.unsafePointer(x, __goscriptStatic7())))

	// Copies share neither the structs nor the arrays of a view.
	let p = $.unsafeByteView<$.VarRef<{"n": named, "s": named[], "u": {"v": number, "w": number}}> | null>((x as any), __goscriptStatic10(), __goscriptStatic7())
	let p$: {"n": named, "s": named[], "u": {"v": number, "w": number}} = p == null ? $.pointerTarget<{"n": named, "s": named[], "u": {"v": number, "w": number}}>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<{"n": named, "s": named[], "u": {"v": number, "w": number}}>(p)
	let c = $.markAsStructValue($.cloneStructValue((p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}})))
	let __goscriptAssign0_0: number = 10
	let __goscriptAssign0_1: number = 11
	let __goscriptAssign0_2: number = 12
	c.n.x = __goscriptAssign0_0
	c.s[1].y = __goscriptAssign0_1
	c.u.v = __goscriptAssign0_2
	fmt.Println($.interfaceValue($.markAsStructValue($.cloneStructValue((p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}}))), "struct{n main.named; s [2]main.named; u struct{v uint16; w uint16}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", "main.named", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.arrayType("main.named", 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("u", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("w", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.interfaceValue($.markAsStructValue($.cloneStructValue(c)), "struct{n main.named; s [2]main.named; u struct{v uint16; w uint16}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", "main.named", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.arrayType("main.named", 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("u", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("w", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.interfaceValue($.cloneArrayValue(x.value), "[4]uint32", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 4)))
	let __goscriptAssign1_0: number = 20
	let __goscriptAssign1_1: number = 21
	let __goscriptAssign1_2: number = 22;
	;(p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}}).n.x = __goscriptAssign1_0;
	;((p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}}).s)[1].y = __goscriptAssign1_1;
	;(p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}}).u.v = __goscriptAssign1_2
	fmt.Println($.interfaceValue($.markAsStructValue($.cloneStructValue((p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}}))), "struct{n main.named; s [2]main.named; u struct{v uint16; w uint16}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", "main.named", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.arrayType("main.named", 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("u", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("w", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.interfaceValue($.markAsStructValue($.cloneStructValue(c)), "struct{n main.named; s [2]main.named; u struct{v uint16; w uint16}}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", "main.named", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.arrayType("main.named", 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("u", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("w", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), $.interfaceValue($.cloneArrayValue(x.value), "[4]uint32", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint32"), 4)))
	fmt.Println($.structEqual(c, (p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}})), $.structEqual((p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}}), (p$ as {"n": named, "s": named[], "u": {"v": number, "w": number}})))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 4, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), fields: [{ key: "a", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "b", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 4, align: 4, kind: "scalar", scalar: "uint32" })
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({ size: 8, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("c", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("d", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("e", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 1), [2], 6, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), fields: [{ key: "a", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "b", offset: 2, layout: { size: 4, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("c", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("d", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), fields: [{ key: "c", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "d", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } }, { key: "e", offset: 6, layout: { size: 2, align: 2, kind: "array", length: 1, element: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } } }] })
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "uint64" })
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 8, align: 2, kind: "array", length: 2, element: { size: 4, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), fields: [{ key: "a", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "b", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } })
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ size: 8, align: 4, kind: "array", length: 2, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (/* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, 2))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({ size: 16, align: 4, kind: "array", length: 4, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ size: 16, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", "main.named", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("s", /* @__PURE__ */ $.arrayType("main.named", 2), [1], 4, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("u", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("w", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }, [2], 12, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), fields: [{ key: "n", offset: 0, layout: { size: 4, align: 2, kind: "struct", create: () => new named(), fields: [{ key: "x", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "y", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } }, { key: "s", offset: 4, layout: { size: 8, align: 2, kind: "array", length: 2, element: { size: 4, align: 2, kind: "struct", create: () => new named(), fields: [{ key: "x", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "y", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } } }, { key: "u", offset: 12, layout: { size: 4, align: 2, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("v", /* @__PURE__ */ $.basicType("uint16"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" }), /* @__PURE__ */ $.structField("w", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_anonymous_view" })] }), fields: [{ key: "v", offset: 0, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }, { key: "w", offset: 2, layout: { size: 2, align: 2, kind: "scalar", scalar: "uint16" } }] } }] })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
