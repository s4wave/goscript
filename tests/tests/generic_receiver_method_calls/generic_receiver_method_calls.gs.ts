// Generated file based on generic_receiver_method_calls.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type reader = {
	Value(__typeArgs: $.GenericTypeArgs | undefined): any
}

$.registerInterfaceType(
	"main.reader",
	null,
	() => [{ name: "Value", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }]
);

export type list = $.Slice<any>

export class box {
	public declare value: any

	constructor(__goscriptValue?: boolean, value$?: any) {
		this.value = value$ ?? (null! as any)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): box {
		return $.copyGenericInstance(this, new box(true, $.copyElement(this.value)))
	}

	public __goscriptAssign(source: box): this {
		this.value = $.assignFieldValue(this.value, source.value)
		return this
	}

	public Value(__typeArgs: $.GenericTypeArgs | undefined): any {
		const b: box | $.VarRef<box> | null = this;
		return $.copyElement($.pointerValue<box>(b).value)
	}

	static __typeInfo = $.registerStructType(
		"main.box",
		() => new box(),
		() => [{ name: "Value", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }], pointerReceiver: true }],
		box,
		() => [{ name: "value", key: "value", type: { kind: $.TypeKind.Interface, methods: [] } }]
	)
}

export class holder {
	public declare box: box

	constructor(__goscriptValue?: boolean, box$?: box) {
		this.box = box$ ?? $.genericInstance(new box(true, null), () => [{Value: (receiver: any) => (box.prototype.Value as any).call($.pointerValueOrNil(receiver), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})}, [$.methodSignature("Value", [], [{ kind: $.TypeKind.Interface, methods: [] }], true, false)]])
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return $.copyGenericInstance(this, new holder(true, this.box.clone()))
	}

	public __goscriptAssign(source: holder): this {
		this.box.__goscriptAssign(source.box)
		return this
	}

	public Value(__typeArgs: $.GenericTypeArgs | undefined): any {
		return $.pointerValue<box>(this.box).Value({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		() => [{ name: "Value", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }], pointerReceiver: true }],
		holder,
		() => [{ name: "box", key: "box", type: "main.box", anonymous: true }]
	)
}

export class names {
	public declare list: list

	constructor(__goscriptValue?: boolean, list$?: list) {
		this.list = list$ ?? (null! as list)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): names {
		return new names(true, this.list)
	}

	public __goscriptAssign(source: names): this {
		this.list = source.list
		return this
	}

	public At(i: any): any {
		return list_At(this.list, __goscriptStatic0(), i)
	}

	public Push(v: any): any {
		return list_Push($.fieldRef(this, "list"), __goscriptStatic0(), v)
	}

	static __typeInfo = $.registerStructType(
		"main.names",
		() => new names(),
		() => [{ name: "At", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Push", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		names,
		() => [{ name: "list", key: "list", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"), "main.list"), anonymous: true }]
	)
}

export class embedded {
	public declare names: names

	constructor(__goscriptValue?: boolean, names$?: names) {
		this.names = names$ ?? new names(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): embedded {
		return new embedded(true, this.names.clone())
	}

	public __goscriptAssign(source: embedded): this {
		this.names.__goscriptAssign(source.names)
		return this
	}

	public At(i: any): any {
		return list_At($.pointerValue<names>(this.names).list, __goscriptStatic0(), i)
	}

	public Push(v: any): any {
		return list_Push($.fieldRef($.pointerValue<names>(this.names), "list"), __goscriptStatic0(), v)
	}

	static __typeInfo = $.registerStructType(
		"main.embedded",
		() => new embedded(),
		() => [{ name: "At", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Push", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		embedded,
		() => [{ name: "names", key: "names", type: "main.names", anonymous: true }]
	)
}

export class typed {
	public declare list: list

	constructor(__goscriptValue?: boolean, list$?: list) {
		this.list = list$ ?? (null! as list)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): typed {
		return $.copyGenericInstance(this, new typed(true, this.list))
	}

	public __goscriptAssign(source: typed): this {
		this.list = source.list
		return this
	}

	public At(__typeArgs: $.GenericTypeArgs | undefined, i: any): any {
		return list_At(this.list, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["U"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, i)
	}

	public Push(__typeArgs: $.GenericTypeArgs | undefined, v: any): any {
		return list_Push($.fieldRef(this, "list"), {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["U"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}, v)
	}

	static __typeInfo = $.registerStructType(
		"main.typed",
		() => new typed(),
		() => [{ name: "At", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }, { name: "Push", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		typed,
		() => [{ name: "list", key: "list", type: /* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }, "main.list"), anonymous: true }]
	)
}

export function direct(__typeArgs: $.GenericTypeArgs | undefined, b: box | $.VarRef<box> | null): any {
	return (box.prototype.Value.call(b, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}) as any)
}

export async function throughInterface(__typeArgs: $.GenericTypeArgs | undefined, r: reader | null): globalThis.Promise<any> {
	return $.callInterfaceMethod((r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<reader, null>) : $.pointerValue<Exclude<reader, null>>(r)), "Value", {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

export function promoted(__typeArgs: $.GenericTypeArgs | undefined, h: holder | $.VarRef<holder> | null): any {
	return ($.pointerValue<holder>(h).box.Value({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}) as any)
}

export function methodExpression(__typeArgs: $.GenericTypeArgs | undefined, b: box | $.VarRef<box> | null): any {
	let value: ((_p0: box | $.VarRef<box> | null) => any | globalThis.Promise<any>) | null = $.functionValue((b: box | $.VarRef<box> | null): any => box.prototype.Value.call(b, {[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: __typeArgs?.["T"] ?? { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }}), ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType($.genericStructType("main.box", $.genericTypeName("main.box", [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }]), () => [/* @__PURE__ */ $.structField("value", __typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }, [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_receiver_method_calls" })]))], results: [__typeArgs?.["T"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
	return (value!(b) as any)
}

export function list_At(l: list, __typeArgs: $.GenericTypeArgs | undefined, i: number): any {
	return $.copyElement($.arrayIndex(l!, i))
}

export function list_Push(l: $.VarRef<list> | null, __typeArgs: $.GenericTypeArgs | undefined, v: any): void {
	l!.value = ($.append(($.pointerValue<list>(l) as list), v, $.appendZero(() => ($.genericZero(__typeArgs, "T", null) as any))) as list)
}

export async function main(): globalThis.Promise<void> {
	let n: $.VarRef<embedded> = $.varRef(new embedded(true))
	list_Push($.fieldRef(n.value.names, "list"), __goscriptStatic0(), "Ada")
	let v: $.VarRef<typed> = $.varRef($.genericInstance(new typed(true), __goscriptStatic2))
	list_Push($.fieldRef(v.value, "list"), __goscriptStatic3(), 34n)
	await $.println("slices:", list_At(n.value.names.list, __goscriptStatic0(), 0), list_At(v.value.list, __goscriptStatic3(), 0))
	let b = $.genericInstance(new box(false, 7), __goscriptStatic5)
	await $.println("direct:", direct(__goscriptStatic4(), b))
	await $.println("interface:", await throughInterface(__goscriptStatic4(), $.namedValueInterfaceValue<reader | null>(b, "*main.box", __goscriptStatic6(), __goscriptStatic7(), __goscriptStatic8())))
	await $.println("promoted:", promoted(__goscriptStatic4(), $.genericInstance(new holder(false, ($.pointerValue<box>(b)).clone()), __goscriptStatic9)))
	await $.println("expression:", methodExpression(__goscriptStatic4(), b))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, U: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([{At: (receiver: any, ...args: any[]) => $.pointerValue(receiver).At(__goscriptStatic1(), ...$.stripGenericTypeArgs(args)), Push: (receiver: any, ...args: any[]) => $.pointerValue(receiver).Push(__goscriptStatic1(), ...$.stripGenericTypeArgs(args))}, [$.methodSignature("At", [/* @__PURE__ */ $.basicType("int")], [/* @__PURE__ */ $.basicType("int64")], false, false), $.methodSignature("Push", [/* @__PURE__ */ $.basicType("int64")], [], true, false)]])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ([{Value: (receiver: any) => (box.prototype.Value as any).call($.pointerValueOrNil(receiver), __goscriptStatic4())}, [$.methodSignature("Value", [], [/* @__PURE__ */ $.basicType("int")], true, false)]])
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({Value: (receiver: any) => (box.prototype.Value as any).call($.pointerValueOrNil(receiver), __goscriptStatic4())})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.genericStructType("main.box", "main.box[int]", () => [/* @__PURE__ */ $.structField("value", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/generic_receiver_method_calls" })])))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ([$.methodSignature("Value", [], [/* @__PURE__ */ $.basicType("int")])])
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ([{Value: (receiver: any) => $.pointerValue(receiver).Value(__goscriptStatic4())}, [$.methodSignature("Value", [], [/* @__PURE__ */ $.basicType("int")], true, false)]])
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
