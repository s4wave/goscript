// Generated file based on package_import_crypto_subtle_xor_bytes.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as subtle from "@goscript/crypto/subtle/index.js"

export function panics(f: (() => void) | null): boolean {
	let panicked = false
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			panicked = $.recover() != null
		})() })
		f!()
		const __goscriptReturn0: boolean = false
		panicked = __goscriptReturn0
		__defer.dispose()
		return panicked
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return panicked
}

export async function main(): globalThis.Promise<void> {
	let dst = $.makeSlice<number>(4, undefined, "byte")
	let n = subtle.XORBytes(dst, new Uint8Array([15, 240, 85, 170]) as $.Slice<number>, new Uint8Array([51, 15, 170, 85]) as $.Slice<number>)
	await $.println("normal count", n)
	await $.println("normal value", bytes.Equal(dst, new Uint8Array([60, 255, 255, 255]) as $.Slice<number>))

	let unequal = new Uint8Array([99, 99, 99, 99]) as $.Slice<number>
	n = subtle.XORBytes(unequal, new Uint8Array([1, 2, 3, 4]) as $.Slice<number>, new Uint8Array([4, 6]) as $.Slice<number>)
	await $.println("unequal count", n)
	await $.println("unequal value", bytes.Equal(unequal, new Uint8Array([5, 4, 99, 99]) as $.Slice<number>))

	let short = new Uint8Array([7]) as $.Slice<number>
	await $.println("short panics", panics($.functionValue(() => {
		subtle.XORBytes(short, new Uint8Array([1, 2]) as $.Slice<number>, new Uint8Array([3, 4]) as $.Slice<number>)
	}, __goscriptStatic0())))
	await $.println("short unchanged", bytes.Equal(short, new Uint8Array([7]) as $.Slice<number>))

	let exact = new Uint8Array([1, 2, 3, 4]) as $.Slice<number>
	n = subtle.XORBytes(exact, exact, new Uint8Array([4, 3, 2, 1]) as $.Slice<number>)
	await $.println("exact count", n)
	await $.println("exact value", bytes.Equal(exact, new Uint8Array([5, 1, 1, 5]) as $.Slice<number>))

	let inexact = new Uint8Array([1, 2, 3, 4]) as $.Slice<number>
	await $.println("inexact panics", panics($.functionValue(() => {
		subtle.XORBytes($.goSlice(inexact, 1, undefined), $.goSlice(inexact, undefined, 3), new Uint8Array([4, 5, 6]) as $.Slice<number>)
	}, __goscriptStatic0())))
	await $.println("inexact unchanged", bytes.Equal(inexact, new Uint8Array([1, 2, 3, 4]) as $.Slice<number>))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
