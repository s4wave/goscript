// Generated file based on unsafe_pointer_address.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export type words = number[]

export function anyOverlap(x: $.Slice<number>, y: $.Slice<number>): boolean {
	return ((($.sliceLen(x) > 0) && ($.sliceLen(y) > 0)) && ($.indexByteAddress(x!, 0, 1) <= $.indexByteAddress(y!, $.sliceLen(y) - 1, 1))) && ($.indexByteAddress(y!, 0, 1) <= $.indexByteAddress(x!, $.sliceLen(x) - 1, 1))
}

export function sameStart(x: $.Slice<number>, y: $.Slice<number>): boolean {
	return (($.sliceLen(x) > 0) && ($.sliceLen(y) > 0)) && ($.indexAddress(x!, 0) == $.indexAddress(y!, 0))
}

export function parenIndexValue(x: $.Slice<number>, i: number): number {
	return $.pointerValue<number>(($.indexRef(x!, i)))
}

export function readColumn(_in: $.VarRef<words> | null, col: number, out: $.VarRef<number[]> | null): void {
	let i = $.unsafePointerAt($.wideUintAdd($.arrayPointerByteAddress(_in, 4), $.uint(col * 4, 64)))
	$.pointerValue<number[]>(out)[0] = $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress(i), 0) as any), "uint32").value, 32)
	$.pointerValue<number[]>(out)[1] = $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress(i), 16) as any), "uint32").value, 32)
}

export function copyColumn(_in: $.VarRef<words> | null, icol: number, out: $.VarRef<words> | null, ocol: number): void {
	let i = $.unsafePointerAt($.wideUintAdd($.arrayPointerByteAddress(_in, 4), $.uint(icol * 4, 64)))
	let o = $.unsafePointerAt($.wideUintAdd($.arrayPointerByteAddress(out, 4), $.uint(ocol * 4, 64)))
	$.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress(o), 0) as any), "uint32").value = $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress(i), 0) as any), "uint32").value, 32)
	$.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress(o), 16) as any), "uint32").value = $.uint($.unsafePointerRef<number>(($.wideUintAdd($.unsafeAddress(i), 16) as any), "uint32").value, 32)
}

export async function main(): globalThis.Promise<void> {
	let buf = new Uint8Array([1, 2, 3, 4]) as $.Slice<number>
	let left = $.goSlice(buf, 1, 3)
	let right = $.goSlice(buf, 2, 4)
	let other = new Uint8Array([8, 9]) as $.Slice<number>

	await $.println("overlap:", anyOverlap(left, right))
	await $.println("separate:", anyOverlap(left, other))
	await $.println("same:", sameStart(left, $.goSlice(buf, 1, undefined)))
	await $.println("different:", sameStart(left, right))
	await $.println("paren:", parenIndexValue(buf, 2))

	let m = $.varRef($.arrayValue([0, 1, 2, 0xfffffffe, 4, 5, 6, 0x80000007]))
	let col: $.VarRef<number[]> = $.varRef($.arrayValue(new globalThis.Array<number>(2).fill(0)))
	readColumn(m, 3, col)
	await $.println("column:", col.value[0], col.value[1])
	let dst: $.VarRef<words> = $.varRef($.arrayValue(new globalThis.Array<number>(8).fill(0)))
	copyColumn(m, 3, dst, 1)
	await $.println("copied:", dst.value[0], dst.value[1], dst.value[4], dst.value[5])
	let nilWords: $.VarRef<words> | null = null! as $.VarRef<words> | null
	await $.println("nil address:", $.arrayPointerByteAddress(nilWords, 4))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
