// Generated file based on testing_async_subtest.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as testing from "@goscript/testing/index.js"
import "@goscript/testing/index.js"

export async function RunSubtest(t: testing.T | $.VarRef<testing.T> | null, ch: $.Channel<string> | null): globalThis.Promise<boolean> {
	return testing.T.prototype.Run.call($.pointerValue<testing.T>(t), "child", $.functionValue(async (t: testing.T | $.VarRef<testing.T> | null) => {
		if (!$.stringEqual(await $.chanRecv(ch), "ok")) {
			$.pointerValue<testing.T>(t).Fatalf("unexpected value")
		}
	}, __goscriptStatic0()))
}

export function CleanUp(t: testing.T | $.VarRef<testing.T> | null, tb: testing.TB | null, ch: $.Channel<string> | null, wait: ((_p0: $.Channel<string> | null) => string | globalThis.Promise<string>) | null): void {
	$.pointerValue<testing.T>(t).Cleanup($.functionValue(async () => {
		let got = (__goscriptAwait = wait!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.println("cleaned up:", got)
	}, __goscriptStatic1()))
	void (tb !== null && (tb as any).__isVarRef !== true && ((tb as any).__goValue === undefined || (tb as any).__goType?.charCodeAt(0) !== 42) ? (tb as Exclude<testing.TB, null>) : $.pointerValue<Exclude<testing.TB, null>>(tb)).Cleanup($.functionValue(async () => {
		let got = (__goscriptAwait = wait!(ch), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await $.println("cleaned up:", got)
	}, __goscriptStatic1()))
}

export async function receive(ch: $.Channel<string> | null): globalThis.Promise<string> {
	return await $.chanRecv(ch)
}

export async function main(): globalThis.Promise<void> {
	receive
	await $.println("testing async subtest compiled")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("testing.T")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
