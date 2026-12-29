// Generated file based on package_import_maps.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as maps from "@goscript/maps/index.js"
import * as slices from "@goscript/slices/index.js"
import type * as iter from "@goscript/iter/index.js"

export function getValue(): [string, number] {
	return ["test", 42]
}

export function simpleIterator(m: globalThis.Map<string, number> | null): ((_p0: ((_p0: string, _p1: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null {
	return $.functionValue(async (_yield: ((_p0: string, _p1: number) => boolean | globalThis.Promise<boolean>) | null) => {
		for (const [k, v] of m?.entries() ?? []) {
			if (!(__goscriptAwait = _yield!(k, v), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				break
			}
		}
	}, __goscriptStatic0())
}

export async function main(): globalThis.Promise<void> {
	// Create a map to test with
	let m = $.makeMap<string, number>([["a", 1], ["b", 2], ["c", 3]])

	// Collect results in a slice to ensure deterministic output
	let results: $.Slice<string> = null! as $.Slice<string>

	// Test maps.All which returns an iterator function (this tests the maps package import)
	let __goscriptRangeReturn0 = false
	;await (async () => {
		await maps.All(m)!(async (k, v) => {
			// Simple assignment that should trigger the error
			let [x, y] = getValue()
			let result = k + x + $.runeToString($.int(v + y, 32))
			results = $.appendOne(results, result)
			return true
		})
	})()
	if (__goscriptRangeReturn0) {
		return
	}

	// Also test simpleIterator to ensure our local iterator works
	let __goscriptRangeReturn1 = false
	;await (async () => {
		await simpleIterator(m)!(async (k, v) => {
			let [x, y] = getValue()
			let result = k + x + $.runeToString($.int(v + y, 32)) + "_local"
			results = $.appendOne(results, result)
			return true
		})
	})()
	if (__goscriptRangeReturn1) {
		return
	}

	// Sort results for deterministic output
	slices.Sort(results)

	// Print sorted results
	for (let __goscriptRangeTarget0 = results, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let result = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		await $.println("Result:", result)
	}

	let dst = $.makeMap<string, number>([["base", 1]])
	let src = $.makeMap<string, number>([["copied", 2]])
	maps.Copy(dst, src)
	let nilSrc: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
	maps.Copy(dst, nilSrc)
	await $.println("Copy result:", $.mapGet<string, number, number>(dst, "base", 0)[0], $.mapGet<string, number, number>(dst, "copied", 0)[0], $.len(dst))
	let cloned = (maps.Clone(dst) as globalThis.Map<string, number> | null)
	let nilMap: globalThis.Map<string, number> | null = null! as globalThis.Map<string, number> | null
	await $.println("Clone result:", $.mapGet<string, number, number>(cloned, "base", 0)[0], $.mapGet<string, number, number>(cloned, "copied", 0)[0], maps.Clone(nilMap) == null)

	await $.println("test finished")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
