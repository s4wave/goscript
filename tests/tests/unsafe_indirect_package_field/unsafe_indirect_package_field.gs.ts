// Generated file based on unsafe_indirect_package_field.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import * as file from "@goscript/github.com/s4wave/goscript/tests/tests/unsafe_indirect_package_field/file/index.js"
import "@goscript/unsafe/index.js"

export function names(f: file.File | $.VarRef<file.File> | null): $.VarRef<$.Slice<string>> | null {
	return $.fieldRef($.unsafePointer($.pointedPart<file.File>(f), __goscriptStatic0()), "Names")
}

export async function main(): globalThis.Promise<void> {
	let f = new file.File(false, undefined, undefined, $.arrayToSlice<string>(["a", "b"]))
	let f$: file.File = f == null ? $.pointerTarget<file.File>(f) : (f as any).__isVarRef === true ? (f as any).value : (f as any).__goValue === undefined ? (f as any) : $.pointerTarget<file.File>(f)
	names(f)!.value = $.appendOne($.pointerValue<$.Slice<string>>(names(f)), "c")
	await $.println($.sliceLen((f$ as file.File).Names), $.plainSliceIndex((f$ as file.File).Names!, 2))

	let word = $.varRef(7)
	await $.println($.uint($.unsafeNumericRef<number>(word, "uint32", "uint32").value, 32))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 40, align: 8, kind: "struct", create: () => new file.File(), fields: [{ key: "Mu", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "Saved", offset: 8, layout: { size: 8, align: 8, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Sec", /* @__PURE__ */ $.basicType("int64"), [0], 0, true)] }), fields: [{ key: "Sec", offset: 0, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }] } }, { key: "Names", offset: 16, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }] })
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
