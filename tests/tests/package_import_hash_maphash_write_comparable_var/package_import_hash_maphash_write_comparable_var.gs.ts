// Generated file based on package_import_hash_maphash_write_comparable_var.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as maphash from "@goscript/hash/maphash/index.js"

export async function main(): globalThis.Promise<void> {
	let seed = $.markAsStructValue($.cloneStructValue(maphash.MakeSeed()))
	let a = $.varRef($.markAsStructValue(new maphash.Hash()))
	let b = $.varRef($.markAsStructValue(new maphash.Hash()))
	a.value.SetSeed($.markAsStructValue($.cloneStructValue(seed)))
	b.value.SetSeed(seed)
	maphash.WriteComparable(__goscriptStatic0(), a, 42)
	maphash.WriteComparable(__goscriptStatic0(), b, 42)
	await $.println(a.value.Sum64() == b.value.Sum64())
	maphash.WriteComparable(__goscriptStatic1(), b, "x")
	await $.println(a.value.Sum64() == b.value.Sum64())
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
