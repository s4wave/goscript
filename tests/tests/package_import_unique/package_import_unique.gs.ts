// Generated file based on package_import_unique.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"
import * as _unique from "@goscript/unique/index.js"

export type index = number

export class route {
	public declare key: any

	public declare via: zone | $.VarRef<zone> | null

	constructor(__goscriptValue?: boolean, key$?: any, via$?: zone | $.VarRef<zone> | null) {
		this.key = key$ ?? (null! as any)
		this.via = via$ ?? (null! as zone | $.VarRef<zone> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): route {
		return new route(true, this.key, this.via)
	}

	public __goscriptAssign(source: route): this {
		this.key = $.assignFieldValue(this.key, source.key)
		this.via = source.via
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.route",
		() => new route(),
		[],
		route,
		() => [{ name: "key", key: "key", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "via", key: "via", type: /* @__PURE__ */ $.pointerType("main.zone") }]
	)
}

export class zone {
	public declare name: string

	constructor(__goscriptValue?: boolean, name$?: string) {
		this.name = name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): zone {
		return new zone(true, this.name)
	}

	public __goscriptAssign(source: zone): this {
		this.name = source.name
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.zone",
		() => new zone(),
		[],
		zone,
		() => [{ name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export async function main(): globalThis.Promise<void> {
	let a = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic0(), new zone(true, "eth0")))) as _unique.Handle<zone>)
	let b = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic0(), new zone(true, "eth0")))) as _unique.Handle<zone>)
	let c = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic0(), new zone(true, "eth1")))) as _unique.Handle<zone>)

	await $.println($.structEqual(a, b))
	await $.println($.structEqual(a, c))
	await $.println($.markAsStructValue($.cloneStructValue(a)).Value().name)

	// Pointers are equal only to themselves, whatever they point to.
	let p = new zone(false, "p")
	let q = new zone(false, "p")
	let handle = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic1(), p))) as _unique.Handle<zone | $.VarRef<zone> | null>)
	$.pointerValue<zone>(p).name = "changed"
	await $.println($.structEqual(handle, _unique.Make(__goscriptStatic1(), p)), $.structEqual(_unique.Make(__goscriptStatic1(), p), _unique.Make(__goscriptStatic1(), q)))

	// Interfaces are equal with the same type and value.
	await $.println($.structEqual(_unique.Make(__goscriptStatic2(), $.basicInterfaceValue(1, "int")), _unique.Make(__goscriptStatic2(), $.basicInterfaceValue(1, "int"))), $.structEqual(_unique.Make(__goscriptStatic2(), $.basicInterfaceValue(1, "int")), _unique.Make(__goscriptStatic2(), $.basicInterfaceValue(1n, "int64"))))
	await $.println($.structEqual(_unique.Make(__goscriptStatic2(), $.namedValueInterfaceValue<any>(1, "main.index", {}, /* @__PURE__ */ $.basicType("int", "main.index"))), _unique.Make(__goscriptStatic2(), $.namedValueInterfaceValue<any>(1, "main.index", {}, /* @__PURE__ */ $.basicType("int", "main.index")))), $.structEqual(_unique.Make(__goscriptStatic2(), $.namedValueInterfaceValue<any>(1, "main.index", {}, /* @__PURE__ */ $.basicType("int", "main.index"))), _unique.Make(__goscriptStatic2(), $.basicInterfaceValue(1, "int"))))
	await $.println($.structEqual(_unique.Make(__goscriptStatic2(), $.structInterfaceValue(new zone(true, "a"), "main.zone", "main.zone")), _unique.Make(__goscriptStatic2(), $.structInterfaceValue(new zone(true, "a"), "main.zone", "main.zone"))), $.structEqual(_unique.Make(__goscriptStatic2(), $.interfaceValue(p, "*main.zone", /* @__PURE__ */ $.pointerType("main.zone"))), _unique.Make(__goscriptStatic2(), $.structInterfaceValue(($.pointerValue<zone>(p)).clone(), "main.zone", "main.zone"))))
	await $.println($.structEqual(_unique.Make(__goscriptStatic3(), new route(true, $.basicInterfaceValue(1, "int"), p)), _unique.Make(__goscriptStatic3(), new route(true, $.basicInterfaceValue(1, "int"), p))), $.structEqual(_unique.Make(__goscriptStatic3(), new route(true, $.basicInterfaceValue(1, "int"), p)), _unique.Make(__goscriptStatic3(), new route(true, $.basicInterfaceValue(1, "int"), q))))
	await $.println($.structEqual(_unique.Make(__goscriptStatic4(), "a"), _unique.Make(__goscriptStatic4(), "a")), $.structEqual(_unique.Make(__goscriptStatic5(), $.arrayValue([1, 2])), _unique.Make(__goscriptStatic5(), $.arrayValue([1, 2]))))

	// A NaN equals nothing.
	await $.println($.structEqual(_unique.Make(__goscriptStatic6(), math.NaN()), _unique.Make(__goscriptStatic6(), math.NaN())), $.structEqual(_unique.Make(__goscriptStatic6(), 0.0), _unique.Make(__goscriptStatic6(), math.Copysign(0, -1))))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.zone", zero: () => new zone(true) }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.pointerType("main.zone"), zero: () => null }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: { kind: $.TypeKind.Interface, methods: [] }, zero: () => null }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.route", zero: () => new route(true) }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("float64"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
