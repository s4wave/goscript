// Generated file based on func_lit_pointer_receiver_named_value.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type state = number

$.registerNamedValueType(
	"*main.state",
	{set: (receiver: any, ...args: any[]) => (state__set as any)(receiver, ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("set", [["v", /* @__PURE__ */ $.basicType("int")]])]
);

export function state__set(s: $.VarRef<state> | null, v: number): void {
	s!.value = v
}

export function call(fn: (() => void) | null): void {
	fn!()
}

export async function main(): globalThis.Promise<void> {
	let s: $.VarRef<state> = $.varRef(0)
	call($.functionValue(() => {
		state__set(s, 7)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.println(s.value)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
