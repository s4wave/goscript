// Generated file based on unsafe_outside_pointers.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import * as nou from "@goscript/github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers/nou/index.js"
import "@goscript/unsafe/index.js"

export async function _try(name: string, f: (() => any | globalThis.Promise<any>) | null): globalThis.Promise<void> {
	fmt.Println(name, (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

export function at(p: any): number {
	return $.unsafeAddress(p)
}

export function sd<T>(__typeArgs: $.GenericTypeArgs | undefined, s: $.Slice<T>): any {
	return $.unsafePointer(unsafe.SliceData!(s), $.typeStoredLayout(__typeArgs?.["T"]?.type))
}

export function up(__typeArgs: $.GenericTypeArgs | undefined, p: any): any {
	return $.unsafePointer(p, $.typeStoredLayout(__typeArgs?.["T"]?.type))
}

export let gets: $.Slice<{"name": string, "_get": ((m: nou.Mid | $.VarRef<nou.Mid> | null) => any | globalThis.Promise<any>) | null}> = $.arrayToSlice<{"name": string, "_get": ((m: nou.Mid | $.VarRef<nou.Mid> | null) => any | globalThis.Promise<any>) | null}>([$.anonymousStructValue({name: "row0", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return sd(__goscriptStatic0(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Row(0) : nou.Mid.prototype.Row.call(m, 0)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "row1", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return sd(__goscriptStatic0(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Row(1) : nou.Mid.prototype.Row.call(m, 1)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "rowp", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic1(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).RowP(1) : nou.Mid.prototype.RowP.call(m, 1)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "leafp", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic2(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).LeafP(1) : nou.Mid.prototype.LeafP.call(m, 1)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "leafp0", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic2(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).LeafP(0) : nou.Mid.prototype.LeafP.call(m, 0)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "emb", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic2(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Emb() : nou.Mid.prototype.Emb.call(m)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "elem", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic0(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Elem(1) : nou.Mid.prototype.Elem.call(m, 1)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "w64", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic3(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).W64(2) : nou.Mid.prototype.W64.call(m, 2)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "ws", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return sd(__goscriptStatic3(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).WS() : nou.Mid.prototype.WS.call(m)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "str", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic4(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Str(1) : nou.Mid.prototype.Str.call(m, 1)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "genp", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic5(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).GenP() : nou.Mid.prototype.GenP.call(m)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "genrow", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return sd(__goscriptStatic0(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).GenRow(1) : nou.Mid.prototype.GenRow.call(m, 1)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "anon", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic6(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Anon() : nou.Mid.prototype.Anon.call(m)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "num", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return up(__goscriptStatic6(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Num() : nou.Mid.prototype.Num.call(m)))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "iface row", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	let r: nou.Rower | null = $.interfaceValue<nou.Rower | null>(m, "*nou.Mid", /* @__PURE__ */ $.pointerType("nou.Mid"))
	return sd(__goscriptStatic0(), (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<nou.Rower, null>) : $.pointerValue<Exclude<nou.Rower, null>>(r)).Row(1))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "iface leaf", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	let r: nou.Rower | null = $.interfaceValue<nou.Rower | null>(m, "*nou.Mid", /* @__PURE__ */ $.pointerType("nou.Mid"))
	return up(__goscriptStatic2(), (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<nou.Rower, null>) : $.pointerValue<Exclude<nou.Rower, null>>(r)).LeafP(1))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "iface elem", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	let r: nou.Rower | null = $.interfaceValue<nou.Rower | null>(m, "*nou.Mid", /* @__PURE__ */ $.pointerType("nou.Mid"))
	return up(__goscriptStatic0(), (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<nou.Rower, null>) : $.pointerValue<Exclude<nou.Rower, null>>(r)).Elem(0))
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "reflect", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return reflect.ValueOf($.interfaceValue((m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Row(1) : nou.Mid.prototype.Row.call(m, 1)), "[]uint16", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint16")))).UnsafePointer()
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "reflect ptr", _get: $.functionValue((m: nou.Mid | $.VarRef<nou.Mid> | null): any => {
	return reflect.ValueOf($.interfaceValue((m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).LeafP(1) : nou.Mid.prototype.LeafP.call(m, 1)), "*nou.Leaf", /* @__PURE__ */ $.pointerType("nou.Leaf"))).UnsafePointer()
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] }), $.anonymousStructValue({name: "reflect call", _get: $.functionValue(async (m: nou.Mid | $.VarRef<nou.Mid> | null): globalThis.Promise<any> => {
	return $.plainSliceIndex((await reflect.ValueOf($.interfaceValue(m, "*nou.Mid", /* @__PURE__ */ $.pointerType("nou.Mid"))).MethodByName("Row").Call($.arrayToSlice<reflect.Value>([reflect.ValueOf($.basicInterfaceValue(1, "int"))])))!, 0).UnsafePointer()
}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" }), /* @__PURE__ */ $.structField("get", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("nou.Mid")], results: [/* @__PURE__ */ $.basicType("unsafe.Pointer")] } as $.FunctionTypeInfo), [1], 16, false, { key: "_get", pkgPath: "github.com/s4wave/goscript/tests/tests/unsafe_outside_pointers" })] })])

export function __goscript_set_gets(__goscriptValue: $.Slice<{"name": string, "_get": ((m: nou.Mid | $.VarRef<nou.Mid> | null) => any | globalThis.Promise<any>) | null}>): void {
	gets = __goscriptValue
}

export async function main(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget0 = gets, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let g = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as {"name": string, "_get": ((m: nou.Mid | $.VarRef<nou.Mid> | null) => any | globalThis.Promise<any>) | null})))
		await _try(g.name, $.functionValue(async (): globalThis.Promise<any> => {
			// The part is taken before its struct, and after it.
			let m = new nou.Mid()
			let a = at((__goscriptAwait = g._get!(m), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			let first = $.uint($.wideUintSub(a, at(up(__goscriptStatic7(), m))), 64)
			let m2 = new nou.Mid()
			let b = at(up(__goscriptStatic7(), m2))
			let second = $.uint($.wideUintSub(at((__goscriptAwait = g._get!(m2), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)), b), 64)

			// The struct is an element of a slice.
			let s = $.makeSlice<nou.Mid>(3, undefined, undefined, () => new nou.Mid(true))
			let c = at((__goscriptAwait = g._get!($.indexRef(s!, 2)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			let third = $.uint($.wideUintSub(c, at(sd(__goscriptStatic7(), s))), 64)
			let s2 = $.makeSlice<nou.Mid>(3, undefined, undefined, () => new nou.Mid(true))
			let d = at(sd(__goscriptStatic7(), s2))
			let fourth = $.uint($.wideUintSub(at((__goscriptAwait = g._get!(nou.Of(s2, 1)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)), d), 64)
			let s3 = $.makeSlice<nou.Mid>(3, undefined, undefined, () => new nou.Mid(true))
			let e = at((__goscriptAwait = g._get!(nou.Of(s3, 1)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			let fifth = $.uint($.wideUintSub(e, at(sd(__goscriptStatic7(), s3))), 64)
			let sixth = at((__goscriptAwait = g._get!(nou.Of(s3, 1)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) == e

			// Pointers that arithmetic makes are equal.
			let m4 = new nou.Mid()
			let x = (__goscriptAwait = g._get!(m4), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			let y = unsafe.Add!((m4 as any), $.uint($.wideUintSub(at(x), at(up(__goscriptStatic7(), m4))), 64))
			return (fmt.Sprint($.basicInterfaceValue(first, "uintptr"), $.basicInterfaceValue(second, "uintptr"), $.basicInterfaceValue(third, "uintptr"), $.basicInterfaceValue(fourth, "uintptr"), $.basicInterfaceValue(fifth, "uintptr"), sixth, $.unsafePointerEqual(x, y), $.unsafePointerEqual(y, x)) as string)
		}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	}
	await _try("arr first", $.functionValue((): any => {
		let a = $.varRef($.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new globalThis.Array<number>(4).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4), 3)))
		let p = at(sd(__goscriptStatic0(), nou.ArrRow(a, 1)))
		return $.basicInterfaceValue($.wideUintSub(p, at(up(__goscriptStatic8(), a))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr second", $.functionValue((): any => {
		let a = $.varRef($.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new globalThis.Array<number>(4).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4), 3)))
		let q = at(up(__goscriptStatic8(), a))
		return $.basicInterfaceValue($.wideUintSub(at(sd(__goscriptStatic0(), nou.ArrRow(a, 1))), q), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr64 first", $.functionValue((): any => {
		let a = $.varRef($.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new globalThis.Array<bigint>(4).fill(0n))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 4), 3)))
		let p = at(sd(__goscriptStatic3(), nou.ArrRow64(a, 1)))
		return $.basicInterfaceValue($.wideUintSub(p, at(up(__goscriptStatic9(), a))), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("arr64 second", $.functionValue((): any => {
		let a = $.varRef($.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new globalThis.Array<bigint>(4).fill(0n))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 4), 3)))
		let q = at(up(__goscriptStatic9(), a))
		return $.basicInterfaceValue($.wideUintSub(at(sd(__goscriptStatic3(), nou.ArrRow64(a, 1))), q), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("grow", $.functionValue((): any => {
		let s: $.Slice<nou.Mid> = $.makeSlice<nou.Mid>(1, 1, undefined, () => new nou.Mid(true))
		let p = at(sd(__goscriptStatic0(), nou.RowOf(s, 0)))
		let b0 = at(sd(__goscriptStatic7(), s))
		s = $.appendOne(s, new nou.Mid(true))
		let b1 = at(sd(__goscriptStatic7(), s))
		let q = at(sd(__goscriptStatic0(), nou.RowOf(s, 0)))
		return (fmt.Sprint($.basicInterfaceValue($.wideUintSub(p, b0), "uintptr"), $.basicInterfaceValue($.wideUintSub(q, b1), "uintptr"), b0 != b1) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("read around", $.functionValue((): any => {
		let m = new nou.Mid(false, 0x01020304)
		let m$: nou.Mid = m == null ? $.pointerTarget<nou.Mid>(m) : (m as any).__isVarRef === true ? (m as any).value : (m as any).__goValue === undefined ? (m as any) : $.pointerTarget<nou.Mid>(m)
		$.assignFieldValue(((m$ as nou.Mid).L)[1].V[0], $.arrayValue([1, 2]), __goscriptStatic10())
		$.assignFieldValue(((m$ as nou.Mid).L)[1].V[1], $.arrayValue([3, 4]), __goscriptStatic10())
		let p = at(sd(__goscriptStatic0(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Row(1) : nou.Mid.prototype.Row.call(m, 1))))
		let b = at(up(__goscriptStatic7(), m))
		return (fmt.Sprint($.basicInterfaceValue($.unsafePointerRef<number>((b as any), "uint32").value, "uint32"), $.basicInterfaceValue($.unsafePointerRef<number>((p as any), "uint16").value, "uint16"), $.basicInterfaceValue($.unsafePointerRef<number>(($.wideUintAdd(p, 2) as any), "uint16").value, "uint16"), $.basicInterfaceValue($.unsafePointerRef<number>(($.wideUintSub(p, 4) as any), "uint32").value, "uint32")) as string)
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
	await _try("two parts", $.functionValue((): any => {
		let m = new nou.Mid()
		let p = at(up(__goscriptStatic2(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).Emb() : nou.Mid.prototype.Emb.call(m))))
		at(up(__goscriptStatic7(), m))
		return $.basicInterfaceValue($.wideUintSub(at(up(__goscriptStatic2(), (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as nou.Mid).LeafP(0) : nou.Mid.prototype.LeafP.call(m, 0)))), p), "uintptr")
	}, ({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo)))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint16"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), zero: () => $.arrayValue(new globalThis.Array<number>(2).fill(0)) }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "nou.Leaf", zero: () => new nou.Leaf(true) }})
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int64"), zero: () => 0n }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.genericStructType("nou.Gen", "nou.Gen[uint16]", () => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("uint16"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2), [1], 2, true)]), zero: () => new nou.Gen(true, 0, $.arrayValue(globalThis.Array.from({ length: 2 }, () => $.arrayValue(new globalThis.Array<number>(2).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2), 2))) }})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint32"), zero: () => 0 }})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "nou.Mid", zero: () => new nou.Mid(true) }})
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4), 3), zero: () => $.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new globalThis.Array<number>(4).fill(0))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 4), 3)) }})
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 4), 3), zero: () => $.arrayValue(globalThis.Array.from({ length: 3 }, () => $.arrayValue(new globalThis.Array<bigint>(4).fill(0n))), /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int64"), 4), 3)) }})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint16"), 2))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
