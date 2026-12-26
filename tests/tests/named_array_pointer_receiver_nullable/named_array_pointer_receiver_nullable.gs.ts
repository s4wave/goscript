// Generated file based on named_array_pointer_receiver_nullable.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type words = bigint[]

$.registerNamedType("main.words", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uint64"), 1));

$.registerNamedValueType(
	"*main.words",
	{Rsh: (receiver: any, ...args: any[]) => (words_Rsh as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("Rsh", [["n", /* @__PURE__ */ $.basicType("uint")]], [/* @__PURE__ */ $.basicType("uint64")])]
);

export function setWords(w: $.VarRef<words> | null): [$.VarRef<words> | null, boolean] {
	$.pointerValue<bigint[]>(w)[0] = 4n
	return [w, true]
}

export function words_Rsh(w: $.VarRef<words> | null, n: number): bigint {
	return $.uint64Shr($.arrayIndex($.pointerValue<bigint[]>(w), 0), n)
}

export async function main(): globalThis.Promise<void> {
	let __goscriptTuple0: any = setWords($.varRef<words>($.arrayValue(new globalThis.Array<bigint>(1).fill(0n))))
	let w: $.VarRef<words> | null = __goscriptTuple0[0]
	let ok: boolean = __goscriptTuple0[1]
	if (!ok) {
		await $.println("missing")
		return
	}
	await $.println(words_Rsh(w, 1))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
