// Generated file based on interface_multi_param_return.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type MultiParamReturner = {
	Process(data: $.Slice<number>, count: number, _p2: string): [boolean, $.GoError] | globalThis.Promise<[boolean, $.GoError]>
}

$.registerInterfaceType(
	"main.MultiParamReturner",
	null,
	() => [{ name: "Process", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }] }]
);

export class MyProcessor {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): MyProcessor {
		return new MyProcessor(true)
	}

	public __goscriptAssign(source: MyProcessor): this {
		return this
	}

	public async Process(data: $.Slice<number>, count: number, _p2: string): globalThis.Promise<[boolean, $.GoError]> {
		const p = this;
		// Dummy implementation
		if ((count > 0) && ($.sliceLen(data) > 0)) {
			await $.println("Processing successful")
			return [true, null]
		}
		await $.println("Processing failed")
		return [false, null]
	}

	static __typeInfo = $.registerStructType(
		"main.MyProcessor",
		() => new MyProcessor(),
		() => [{ name: "Process", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }] }],
		MyProcessor
	)
}

export async function main(): globalThis.Promise<void> {
	let processor: MultiParamReturner | null = $.structInterfaceValue<MultiParamReturner | null>(new MyProcessor(true), "main.MyProcessor", "main.MyProcessor")

	let data = new Uint8Array([1, 2, 3]) as $.Slice<number>
	let [success, ] = ((__goscriptAwait = (processor !== null && (processor as any).__isVarRef !== true && ((processor as any).__goValue === undefined || (processor as any).__goType?.charCodeAt(0) !== 42) ? (processor as Exclude<MultiParamReturner, null>) : $.pointerValue<Exclude<MultiParamReturner, null>>(processor)).Process(data, 5, "unused"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [boolean, $.GoError])

	if (success) {
		await $.println("Main: Success reported")
	} else {
		await $.println("Main: Failure reported")
	}

	// test case: re-use success variable, ignore second variable
	let __goscriptTuple0: any = ((__goscriptAwait = (processor !== null && (processor as any).__isVarRef !== true && ((processor as any).__goValue === undefined || (processor as any).__goType?.charCodeAt(0) !== 42) ? (processor as Exclude<MultiParamReturner, null>) : $.pointerValue<Exclude<MultiParamReturner, null>>(processor)).Process(data, 5, "unused"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [boolean, $.GoError])
	success = __goscriptTuple0[0]
	if (success) {
		await $.println("Main: Success reported")
	} else {
		await $.println("Main: Failure reported")
	}
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
