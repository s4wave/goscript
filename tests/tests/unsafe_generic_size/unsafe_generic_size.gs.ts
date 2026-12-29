// Generated file based on unsafe_generic_size.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type num = any

$.registerInterfaceType(
	"main.num",
	null,
	[]
);

export class P {
	public declare X: number

	public declare Y: number

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: number) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.X, this.Y)
	}

	public __goscriptAssign(source: P): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int32") }, { name: "Y", key: "Y", type: /* @__PURE__ */ $.basicType("int32") }]
	)
}

export class In {
	public declare p: number

	public declare q: any

	constructor(__goscriptValue?: boolean, p$?: number, q$?: any) {
		this.p = p$ ?? 0
		this.q = q$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): In {
		return $.copyGenericInstance(this, new In(true, this.p, $.copyElement(this.q)))
	}

	public __goscriptAssign(source: In): this {
		this.p = source.p
		this.q = $.assignFieldValue(this.q, source.q)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.In",
		() => new In(),
		[],
		In,
		() => [{ name: "p", key: "p", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "q", key: "q", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export class G {
	public declare A: any

	public declare In: In

	public declare B: any

	public declare S: $.Slice<any>

	public declare P: P | $.VarRef<P> | null

	public declare z: {"u": number, "v": any}

	constructor(__goscriptValue?: boolean, A$?: any, In$?: In, B$?: any, S$?: $.Slice<any>, P$?: P | $.VarRef<P> | null, z$?: {"u": number, "v": any}) {
		this.A = A$ ?? (null! as any)
		this.In = In$ ?? new In(true, undefined, null)
		this.B = B$ ?? $.arrayValue(new globalThis.Array<any>(3).fill(null))
		this.S = S$ ?? (null! as $.Slice<any>)
		this.P = P$ ?? (null! as P | $.VarRef<P> | null)
		this.z = z$ ?? $.anonymousStructValue({"u": 0, "v": null}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] })
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): G {
		return $.copyGenericInstance(this, new G(true, $.copyElement(this.A), this.In.clone(), $.cloneArrayValue(this.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3)), this.S, this.P, $.markAsStructValue($.cloneStructValue(this.z))))
	}

	public __goscriptAssign(source: G): this {
		this.A = $.assignFieldValue(this.A, source.A)
		this.In.__goscriptAssign(source.In)
		this.B = $.assignFieldValue(this.B, source.B, /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3))
		this.S = source.S
		this.P = source.P
		$.assignStruct(this.z, source.z)
		return this
	}

	public sizes(__typeArgs: $.GenericTypeArgs | undefined): string {
		const g: G | $.VarRef<G> | null = this;
		const g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
		return (fmt.Sprint($.basicInterfaceValue($.typeSize($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })])))), "uintptr"), $.basicInterfaceValue($.typeAlign(__typeArgs?.["T"]?.type), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 3), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 1, 1), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 1), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.In[T]", () => ($.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 1), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 2), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 5), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "struct{u byte; v T}", () => ({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] })), 1), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 0), "uintptr"), $.basicInterfaceValue($.typeSize(__typeArgs?.["T"]?.type), "uintptr"), $.basicInterfaceValue(8, "uintptr"), $.basicInterfaceValue(4, "uintptr")) as string)
	}

	static __typeInfo = $.registerStructType(
		"main.G",
		() => new G(),
		() => [{ name: "sizes", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }],
		G,
		() => [{ name: "A", key: "A", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "In", key: "In", type: "main.In", anonymous: true }, { name: "B", key: "B", type: /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Interface, methods: [] }, 3) }, { name: "S", key: "S", type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }) }, { name: "P", key: "P", type: /* @__PURE__ */ $.pointerType("main.P"), anonymous: true }, { name: "z", key: "z", type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] } }]
	)
}

export class Two {
	public declare k: any

	public declare v: any

	public declare m: globalThis.Map<any, any> | null

	constructor(__goscriptValue?: boolean, k$?: any, v$?: any, m$?: globalThis.Map<any, any> | null) {
		this.k = k$ ?? (null! as any)
		this.v = v$ ?? (null! as any)
		this.m = m$ ?? (null! as globalThis.Map<any, any> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Two {
		return $.copyGenericInstance(this, new Two(true, this.k, $.copyElement(this.v), this.m))
	}

	public __goscriptAssign(source: Two): this {
		this.k = $.assignFieldValue(this.k, source.k)
		this.v = $.assignFieldValue(this.v, source.v)
		this.m = source.m
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Two",
		() => new Two(),
		[],
		Two,
		() => [{ name: "k", key: "k", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "v", key: "v", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "m", key: "m", type: /* @__PURE__ */ $.mapType({ kind: $.TypeKind.Interface, methods: [] }, { kind: $.TypeKind.Interface, methods: [] }) }]
	)
}

export function size(__typeArgs: $.GenericTypeArgs | undefined): number {
	let z: any = $.genericZero(__typeArgs, "T", null)
	return $.typeSize(__typeArgs?.["T"]?.type)
}

export function align(__typeArgs: $.GenericTypeArgs | undefined): number {
	let z: any = $.genericZero(__typeArgs, "T", null)
	return $.typeAlign(__typeArgs?.["T"]?.type)
}

export function arr(__typeArgs: $.GenericTypeArgs | undefined): number {
	let z: any = $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 3 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))
	return $.typeSize($.typeArgInfo(__typeArgs, "[3]T", () => (/* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))))
}

export function ga(__typeArgs: $.GenericTypeArgs | undefined): number {
	let z: G = $.genericInstance(new G(true, $.genericZero(__typeArgs, "T", null), undefined, $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 3 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))), () => [{sizes: (receiver: any) => (G.prototype.sizes as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})}, [$.methodSignature("sizes", [], [/* @__PURE__ */ $.basicType("string")], true, false)]])
	return $.typeSize($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))))
}

export function sl(__typeArgs: $.GenericTypeArgs | undefined): number {
	return 24
}

export function st(__typeArgs: $.GenericTypeArgs | undefined): number {
	class loc {
		public declare a: number

		public declare b: any

		public declare c: number

		constructor(init?: Partial<{a?: number, b?: any, c?: number}>, __goscriptValue?: boolean, __goscriptFresh?: boolean) {
			this.a = init?.a ?? (0 as number)
			this.b = init?.b !== undefined ? (__goscriptFresh === true ? init.b : $.copyElement(init.b)) : (null! as any)
			this.c = init?.c ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): loc {
			return new loc(this, true)
		}

		public __goscriptAssign(source: loc): this {
			this.a = source.a
			this.b = $.assignFieldValue(this.b, source.b)
			this.c = source.c
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.loc·1oaom20",
			() => new loc(),
			[],
			loc,
			() => [{ name: "a", key: "a", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "b", key: "b", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }, { name: "c", key: "c", type: /* @__PURE__ */ $.basicType("uint8") }]
		)
	}
	return $.uint($.wideUintAdd($.typeSize(loc.__typeInfo), ($.wideUintMul(1000, $.typeFieldOffset(loc.__typeInfo, 2)))), 64)
}

export function two(__typeArgs: $.GenericTypeArgs | undefined): string {
	let t: Two = new Two(true, $.genericZero(__typeArgs, "K", null), $.genericZero(__typeArgs, "V", null))
	return (fmt.Sprint($.basicInterfaceValue($.typeSize($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.Two[K, V]", () => ($.genericStructType("main.Two", $.genericTypeName("main.Two", [__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("k", __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("m", /* @__PURE__ */ $.mapType(__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })])))), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.Two[K, V]", () => ($.genericStructType("main.Two", $.genericTypeName("main.Two", [__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("k", __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("m", /* @__PURE__ */ $.mapType(__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 1), "uintptr"), $.basicInterfaceValue($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.Two[K, V]", () => ($.genericStructType("main.Two", $.genericTypeName("main.Two", [__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("k", __typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("m", /* @__PURE__ */ $.mapType(__typeArgs?.["K"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, __typeArgs?.["V"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [2], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 2), "uintptr"), $.basicInterfaceValue($.typeAlign(__typeArgs?.["V"]?.type), "uintptr")) as string)
}

export function boom(__typeArgs: $.GenericTypeArgs | undefined): any {
	$.panic("evaluated")
	throw new globalThis.Error("goscript: unreachable return")
}

export function noeval(__typeArgs: $.GenericTypeArgs | undefined): number {
	return $.typeSize(__typeArgs?.["T"]?.type)
}

export function all(__typeArgs: $.GenericTypeArgs | undefined, name: string): void {
	let f = $.functionValue((): number => {
		let z: any = $.genericZero(__typeArgs, "T", null)
		return $.typeSize(__typeArgs?.["T"]?.type)
	}, __goscriptStatic0())
	fmt.Println(name, $.basicInterfaceValue(size({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), $.basicInterfaceValue(align({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), $.basicInterfaceValue(arr({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), $.basicInterfaceValue(ga({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), $.basicInterfaceValue(sl({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), $.basicInterfaceValue(st({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), $.basicInterfaceValue(noeval({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), "uintptr"), G.prototype.sizes.call(($.genericInstance(new G(false, $.genericZero(__typeArgs, "T", null), undefined, $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 3 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3))), () => [{sizes: (receiver: any) => (G.prototype.sizes as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})}, [$.methodSignature("sizes", [], [/* @__PURE__ */ $.basicType("string")], true, false)]])), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), $.basicInterfaceValue(f(), "uintptr"), two({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }, V: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), two({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, K: { type: /* @__PURE__ */ $.basicType("int8"), zero: () => 0 }, V: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}))
}

export function sum<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): any {
	let t: any = $.genericZero(__typeArgs, "T", null)
	let p = $.unsafePointer(unsafe.SliceData!(s), $.typeStoredLayout(__typeArgs?.["T"]?.type))
	for (let __goscriptRangeTarget0 = s, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		t = $.genericBinary(__typeArgs, "T", "+", t, $.genericPointerRef($.unsafeByteView<any>(unsafe.Add!(p, $.uint($.wideUintMul($.uint(i, 64), $.typeSize(__typeArgs?.["T"]?.type)), 64)), $.typeTargetLayout(__typeArgs?.["T"]?.type))).value)
	}
	return t
}

export function field(__typeArgs: $.GenericTypeArgs | undefined, g: G | $.VarRef<G> | null): any {
	const g$: G = g == null ? $.pointerTarget<G>(g) : (g as any).__isVarRef === true ? (g as any).value : (g as any).__goValue === undefined ? (g as any) : $.pointerTarget<G>(g)
	return $.copyElement($.genericPointerRef($.unsafeByteView<any>(unsafe.Add!((g as any), $.uint($.wideUintAdd($.typeFieldOffset($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))), 2), $.typeSize(__typeArgs?.["T"]?.type)), 64), $.typeStoredLayout($.typeArgInfo(__typeArgs, "github.com/s4wave/goscript/tests/tests/unsafe_generic_size.G[T]", () => ($.genericStructType("main.G", $.genericTypeName("main.G", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("A", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, true), /* @__PURE__ */ $.structField("In", $.genericStructType("main.In", $.genericTypeName("main.In", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), [1], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 3), [2], 0, true), /* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.sliceType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }), [3], 0, true), /* @__PURE__ */ $.structField("P", /* @__PURE__ */ $.pointerType("main.P"), [4], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("z", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("u", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("v", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [1], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, [5], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]))))), $.typeTargetLayout(__typeArgs?.["T"]?.type))).value)
}

export function bits(__typeArgs: $.GenericTypeArgs | undefined, v: any): number {
	return $.int($.wideUintMul($.typeSize(__typeArgs?.["T"]?.type), 8))
}

export function shift(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
	return $.genericBinary(__typeArgs, "T", ">>", v, ($.wideUintSub(($.wideUintMul($.typeSize(__typeArgs?.["T"]?.type), 8)), 1)))
}

export function view(__typeArgs: $.GenericTypeArgs | undefined, p: any): string {
	class loc {
		public declare a: number

		public declare b: any

		public declare c: number

		constructor(init?: Partial<{a?: number, b?: any, c?: number}>, __goscriptValue?: boolean, __goscriptFresh?: boolean) {
			this.a = init?.a ?? (0 as number)
			this.b = init?.b !== undefined ? (__goscriptFresh === true ? init.b : $.copyElement(init.b)) : (null! as any)
			this.c = init?.c ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): loc {
			return new loc(this, true)
		}

		public __goscriptAssign(source: loc): this {
			this.a = source.a
			this.b = $.assignFieldValue(this.b, source.b)
			this.c = source.c
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.loc·14o3wl",
			() => new loc(),
			[],
			loc,
			() => [{ name: "a", key: "a", type: /* @__PURE__ */ $.basicType("uint8") }, { name: "b", key: "b", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }, { name: "c", key: "c", type: /* @__PURE__ */ $.basicType("uint8") }]
		)
	}
	let v = $.unsafeByteView<loc | $.VarRef<loc> | null>(p, loc)
	let v$: loc = v == null ? $.pointerTarget<loc>(v) : (v as any).__isVarRef === true ? (v as any).value : (v as any).__goValue === undefined ? (v as any) : $.pointerTarget<loc>(v)
	let c = $.markAsStructValue($.cloneStructValue((v$ as loc)))
	let q = $.unsafeByteView<$.VarRef<loc[]> | null>(p, $.typeTargetLayout($.arrayType(loc.__typeInfo, 2)))
	return (fmt.Sprintf("%v %v %+v %v", $.basicInterfaceValue((v$ as loc).a, "uint8"), $.typeParamInterfaceValue<any>((v$ as loc).b, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }), $.genericInterfaceValue(c, "main.loc·14o3wl", "main.loc·14o3wl"), $.typeParamInterfaceValue<any>($.arrayIndex($.pointerValue<loc[]>(q), 1).b, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })) as string)
}

export function back(__typeArgs: $.GenericTypeArgs | undefined, v: any): string {
	class loc {
		public declare a: any

		public declare b: any

		constructor(init?: Partial<{a?: any, b?: any}>, __goscriptValue?: boolean, __goscriptFresh?: boolean) {
			this.a = init?.a !== undefined ? (__goscriptFresh === true ? init.a : $.copyElement(init.a)) : (null! as any)
			this.b = init?.b !== undefined ? $.cloneArrayValue(init.b, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2)) : $.genericArrayValue(__typeArgs, "T", globalThis.Array.from({ length: 2 }, () => $.genericZero(__typeArgs, "T", null)), /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): loc {
			return new loc(this, true)
		}

		public __goscriptAssign(source: loc): this {
			this.a = $.assignFieldValue(this.a, source.a)
			this.b = $.assignFieldValue(this.b, source.b, /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))
			return this
		}

		static __typeInfo = $.registerStructType(
			"main.loc·1n5yap5",
			() => new loc(),
			[],
			loc,
			() => [{ name: "a", key: "a", type: __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }, { name: "b", key: "b", type: /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2) }]
		)
	}
	let x = new loc({a: $.copyElement(v), b: $.genericArrayValue(__typeArgs, "T", [$.copyElement(v), $.copyElement(v)], /* @__PURE__ */ $.arrayType(__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, 2))})
	let d = $.uint($.wideUintSub($.unsafeAddress(($.indexRef($.fieldPart($.pointedPart<loc>(x), "b"), 1) as any), $.typeStoredLayout(__typeArgs?.["T"]?.type)), $.unsafeAddress((x as any))), 64)
	return (fmt.Sprint($.basicInterfaceValue(d, "uintptr"), $.typeParamInterfaceValue<any>($.genericPointerRef($.unsafeByteView<any>(unsafe.Add!((x as any), $.typeSize(__typeArgs?.["T"]?.type)), $.typeTargetLayout(__typeArgs?.["T"]?.type))).value, __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null })) as string)
}

export async function main(): globalThis.Promise<void> {
	all(__goscriptStatic1(), "uint8")
	all(__goscriptStatic2(), "uint16")
	all(__goscriptStatic3(), "int32")
	all(__goscriptStatic4(), "int")
	all(__goscriptStatic5(), "string")
	all(__goscriptStatic6(), "P")
	all(__goscriptStatic7(), "*P")
	all(__goscriptStatic8(), "any")
	all(__goscriptStatic9(), "error")
	all(__goscriptStatic10(), "bool")
	all(__goscriptStatic11(), "c64")
	all(__goscriptStatic12(), "c128")
	all(__goscriptStatic13(), "arr")
	all(__goscriptStatic14(), "empty")
	all(__goscriptStatic15(), "zero")
	all(__goscriptStatic16(), "In")
	all(__goscriptStatic17(), "anon")
	all(__goscriptStatic18(), "func")
	all(__goscriptStatic19(), "chan")
	all(__goscriptStatic20(), "map")
	all(__goscriptStatic21(), "slice")
	fmt.Println($.basicInterfaceValue(sum(__goscriptStatic1(), new Uint8Array([1, 2]) as $.Slice<number>), "uint8"), $.basicInterfaceValue(sum(__goscriptStatic2(), ($.typedSliceOf(Uint16Array, [1, 2, 3]) as $.Slice<number>)), "uint16"), $.basicInterfaceValue(sum(__goscriptStatic22(), ($.typedSliceOf(Float64Array, [1, 2, 3]) as $.Slice<number>)), "float64"), $.basicInterfaceValue(sum(__goscriptStatic4(), $.arrayToSlice<number>([4, 5])), "int"), $.basicInterfaceValue(sum(__goscriptStatic23(), $.arrayToSlice<bigint>([4n, 5n])), "int64"))
	fmt.Println($.basicInterfaceValue(field(__goscriptStatic2(), $.genericInstance(new G(false, 0, undefined, $.arrayValue([1, 2, 3])), __goscriptStatic24)), "uint16"), field(__goscriptStatic5(), $.genericInstance(new G(false, "", undefined, $.arrayValue(["a", "b", ""])), __goscriptStatic25)))
	fmt.Println($.basicInterfaceValue(bits(__goscriptStatic3(), 1), "int"), $.basicInterfaceValue(bits(__goscriptStatic26(), 1n), "int"), $.basicInterfaceValue(shift(__goscriptStatic3(), -5), "int32"), $.basicInterfaceValue(shift(__goscriptStatic26(), 9223372036854775808n), "uint64"))

	let b = $.varRef($.arrayValue([0x04030201, 0x08070605, 0x0c0b0a09, 0x01010101, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
	for (let __rangeIndex = 0; __rangeIndex < 2; __rangeIndex++) {
		fmt.Println(view(__goscriptStatic1(), $.unsafePointer(b, __goscriptStatic27())))
		fmt.Println(view(__goscriptStatic2(), $.unsafePointer(b, __goscriptStatic27())))
		fmt.Println(view(__goscriptStatic3(), $.unsafePointer(b, __goscriptStatic27())))
		fmt.Println(back(__goscriptStatic1(), 1), back(__goscriptStatic2(), 2), back(__goscriptStatic5(), "a"), back(__goscriptStatic4(), 3))
	}
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("uintptr")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int32"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.P", zero: () => new P(true) }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.P"), zero: () => null }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "error", zero: () => null, methods: {Error: (receiver: any) => receiver.Error()} }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("bool"), zero: () => false }})
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex64"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("complex128"), zero: () => $.complex(0, 0) }})
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 5), zero: () => $.arrayValue(new globalThis.Array<number>(5).fill(0)) }})
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [] }, zero: () => {} }})
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 0), zero: () => $.arrayValue(new globalThis.Array<bigint>(0).fill(0n)) }})
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.genericStructType("main.In", "main.In[uint16]", () => [/* @__PURE__ */ $.structField("p", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("q", /* @__PURE__ */ $.basicType("uint16"), [1], 2, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })]), zero: () => new In(true, undefined, 0) }})
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("int64"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }, zero: () => $.anonymousStructValue({"a": 0, "b": 0n}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("a", /* @__PURE__ */ $.basicType("uint8"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" }), /* @__PURE__ */ $.structField("b", /* @__PURE__ */ $.basicType("int64"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_generic_size" })] }) }})
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"), zero: () => null }})
}

var __goscriptStatic20$value: any
function __goscriptStatic20(): any {
	return __goscriptStatic20$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")), zero: () => null }})
}

var __goscriptStatic21$value: any
function __goscriptStatic21(): any {
	return __goscriptStatic21$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), zero: () => null }})
}

var __goscriptStatic22$value: any
function __goscriptStatic22(): any {
	return __goscriptStatic22$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

var __goscriptStatic23$value: any
function __goscriptStatic23(): any {
	return __goscriptStatic23$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic24$value: any
function __goscriptStatic24(): any {
	return __goscriptStatic24$value ??= ([{sizes: (receiver: any) => (G.prototype.sizes as any).call($.pointerValueOrNil(receiver), __goscriptStatic2())}, [$.methodSignature("sizes", [], [/* @__PURE__ */ $.basicType("string")], true, false)]])
}

var __goscriptStatic25$value: any
function __goscriptStatic25(): any {
	return __goscriptStatic25$value ??= ([{sizes: (receiver: any) => (G.prototype.sizes as any).call($.pointerValueOrNil(receiver), __goscriptStatic5())}, [$.methodSignature("sizes", [], [/* @__PURE__ */ $.basicType("string")], true, false)]])
}

var __goscriptStatic26$value: any
function __goscriptStatic26(): any {
	return __goscriptStatic26$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint64"), zero: () => 0n }})
}

var __goscriptStatic27$value: any
function __goscriptStatic27(): any {
	return __goscriptStatic27$value ??= ({ size: 96, align: 4, kind: "array", length: 24, element: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
