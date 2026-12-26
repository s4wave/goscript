// Generated file based on embedded_interface_assertion.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type Reader = {
	Read(_p0: $.Slice<number>): [number, $.GoError]
}

$.registerInterfaceType(
	"main.Reader",
	null,
	() => [{ name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }]
);

export type Closer = {
	Close(): $.GoError
}

$.registerInterfaceType(
	"main.Closer",
	null,
	() => [{ name: "Close", args: [], returns: [{ type: "error" }] }]
);

export type ReadCloser = {
	Close(): $.GoError
	Read(_p0: $.Slice<number>): [number, $.GoError]
}

$.registerInterfaceType(
	"main.ReadCloser",
	null,
	() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }]
);

export class MyStruct {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): MyStruct {
		return new MyStruct(true)
	}

	public __goscriptAssign(source: MyStruct): this {
		return this
	}

	public Close(): $.GoError {
		const m = this;
		// Dummy implementation
		return null
	}

	public Read(p: $.Slice<number>): [number, $.GoError] {
		const m = this;
		// Dummy implementation
		return [0, null]
	}

	static __typeInfo = $.registerStructType(
		"main.MyStruct",
		() => new MyStruct(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }] }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }] }],
		MyStruct
	)
}

export async function main(): globalThis.Promise<void> {
	let rwc: ReadCloser | null = null! as ReadCloser | null
	let s = new MyStruct(true)
	rwc = $.structInterfaceValue<ReadCloser | null>(s, "main.MyStruct", "main.MyStruct")

	let [, ok] = $.typeAssertTuple<ReadCloser | null>(rwc, "main.ReadCloser")
	if (ok) {
		await $.println("Embedded interface assertion successful")
	} else {
		await $.println("Embedded interface assertion failed")
	}
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
