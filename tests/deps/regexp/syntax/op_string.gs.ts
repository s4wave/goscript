// Generated file based on op_string.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as strconv from "@goscript/strconv/index.js"
import type * as __goscript_regexp from "./regexp.gs.ts"
import "@goscript/unicode/index.js"
import "@goscript/sort/index.js"
import "@goscript/strings/index.js"
import "@goscript/sync/index.js"
import "@goscript/unicode/utf8/index.js"
import "@goscript/slices/index.js"

export const _Op_name_0: string = "NoMatchEmptyMatchLiteralCharClassAnyCharNotNLAnyCharBeginLineEndLineBeginTextEndTextWordBoundaryNoWordBoundaryCaptureStarPlusQuestRepeatConcatAlternate"

export const _Op_name_1: string = "opPseudo"

function __goscriptBlankFunc0(): void {
	// An "invalid array index" compiler error signifies that the constant values have changed.
	// Re-run the stringer command to generate them again.
	let x: {}[] = $.arrayValue(globalThis.Array.from({ length: 1 }, () => ({})), /* @__PURE__ */ $.arrayType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, 1))
	x[1 - 1]
	x[2 - 2]
	x[3 - 3]
	x[4 - 4]
	x[5 - 5]
	x[6 - 6]
	x[7 - 7]
	x[8 - 8]
	x[9 - 9]
	x[10 - 10]
	x[11 - 11]
	x[12 - 12]
	x[13 - 13]
	x[14 - 14]
	x[15 - 15]
	x[16 - 16]
	x[17 - 17]
	x[18 - 18]
	x[19 - 19]
	x[128 - 128]
}

export let _Op_index_0: Uint8Array = $.arrayValue(new Uint8Array([0, 7, 17, 24, 33, 45, 52, 61, 68, 77, 84, 96, 110, 117, 121, 125, 130, 136, 142, 151]))

export function __goscript_set__Op_index_0(__goscriptValue: Uint8Array): void {
	_Op_index_0 = $.assignFieldValue(_Op_index_0, __goscriptValue, __goscriptStatic0())
}

export function Op_String(i: __goscript_regexp.Op): string {
	switch ((true as boolean)) {
		case (1 <= i) && (i <= 19):
		{
			i = ((i - 1) & 0xff)
			return $.sliceStringOrBytes("NoMatchEmptyMatchLiteralCharClassAnyCharNotNLAnyCharBeginLineEndLineBeginTextEndTextWordBoundaryNoWordBoundaryCaptureStarPlusQuestRepeatConcatAlternate", _Op_index_0[$.checkArrayIndex(i, 20)], _Op_index_0[$.checkArrayIndex(((i + 1) & 0xff), 20)])
			break
		}
		case i == 128:
		{
			return "opPseudo"
			break
		}
		default:
		{
			return "Op(" + strconv.FormatInt($.int64(i), 10) + ")"
			break
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint8"), 20))
}
