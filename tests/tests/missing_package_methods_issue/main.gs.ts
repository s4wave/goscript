// Generated file based on main.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as slices from "@goscript/slices/index.js"

export async function main(): globalThis.Promise<void> {
	// Test slices.Delete which was missing in the error output
	let numbers: $.Slice<number> = $.arrayToSlice<number>([1, 2, 3, 4, 5])
	fmt.Printf("Original: %v\n", $.interfaceValue(numbers, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))

	// This should work but might be missing from the slices package implementation
	numbers = (slices.Delete(numbers, 1, 3, () => (0 as number)) as $.Slice<number>)
	fmt.Printf("After delete: %v\n", $.interfaceValue(numbers, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))

	// Test slices.BinarySearchFunc which was also missing
	let data = $.arrayToSlice<number>([10, 20, 30, 40, 50])
	let [index, found] = slices.BinarySearchFunc(data, 30, $.functionValue((a: number, b: number): number => {
		if (a < b) {
			return -1
		} else {
			if (a > b) {
				return 1
			}
		}
		return 0
	}, __goscriptStatic0()))

	fmt.Printf("Index: %d, Found: %t\n", $.basicInterfaceValue(index, "int"), found)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
