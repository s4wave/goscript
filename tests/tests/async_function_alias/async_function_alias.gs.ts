// Generated file based on async_function_alias.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

export type Callback = (() => $.GoError | globalThis.Promise<$.GoError>) | null

export type Opener = ((_p0: (() => $.GoError | globalThis.Promise<$.GoError>) | null) => $.GoError | globalThis.Promise<$.GoError>) | null

export function newOpener(ch: $.Channel<$.GoError> | null): ((_p0: Callback) => $.GoError | globalThis.Promise<$.GoError>) | null {
	return $.functionValue(async (cb: (() => $.GoError | globalThis.Promise<$.GoError>) | null): globalThis.Promise<$.GoError> => {
		{
			let err = (cb!() as $.GoError)
			if (err != null) {
				return err
			}
		}
		return await $.chanRecv(ch)
	}, __goscriptStatic0())
}

export async function use(op: ((_p0: Callback) => $.GoError | globalThis.Promise<$.GoError>) | null, cb: (() => $.GoError | globalThis.Promise<$.GoError>) | null): globalThis.Promise<$.GoError> {
	return op!(cb)
}

export async function main(): globalThis.Promise<void> {
	let ch = $.makeChannel<$.GoError>(1, null! as $.GoError, "both")
	await $.chanSend(ch, null)
	let err = await use(newOpener(ch), $.functionValue((): $.GoError => {
		return null
	}, __goscriptStatic1()))
	await $.println("alias opener ok", err == null)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [], results: ["error"] } as $.FunctionTypeInfo)], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
