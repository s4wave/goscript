// Generated file based on dep.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

$.registerTypePackagePath("github.com/s4wave/goscript/tests/tests/interface_slice_index_short_decl/dep", ["dep.Ref"])

export type Ref = {
	Key(): any
}

$.registerInterfaceType(
	"dep.Ref",
	null,
	() => [{ name: "Key", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }]
);

export function ToKey(v: Ref | null): any {
	if (v == null) {
		return null
	}
	return (v !== null && (v as any).__isVarRef !== true && ((v as any).__goValue === undefined || (v as any).__goType?.charCodeAt(0) !== 42) ? (v as Exclude<Ref, null>) : $.pointerValue<Exclude<Ref, null>>(v)).Key()
}
