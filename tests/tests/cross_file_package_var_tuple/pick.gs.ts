// Generated file based on pick.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as __goscript_main from "./main.gs.ts"

export var name: string

export function __goscript_get_name(): string {
	if (((name) as any) === undefined) {
		__goscript_init___goscriptTuple0()
	}
	return name
}

export function __goscript_set_name(__goscriptValue: string): void {
	name = __goscriptValue
}

export var known: boolean

export function __goscript_get_known(): boolean {
	if (((known) as any) === undefined) {
		__goscript_init___goscriptTuple0()
	}
	return known
}

export function __goscript_set_known(__goscriptValue: boolean): void {
	known = __goscriptValue
}

export var size: number

export function __goscript_get_size(): number {
	if (((size) as any) === undefined) {
		__goscript_init___goscriptTuple0()
	}
	return size
}

export function __goscript_set_size(__goscriptValue: number): void {
	size = __goscriptValue
}

var __goscriptTuple0: any

export function __goscript_init___goscriptTuple0(): void {
	if (__goscriptTuple0 === undefined) {
		__goscriptTuple0 = pick("")
		name = __goscriptTuple0[0]
		known = __goscriptTuple0[1]
		size = __goscriptTuple0[2]
	}
}

export var second: number

export function __goscript_get_second(): number {
	if (((second) as any) === undefined) {
		__goscript_init___goscriptTuple1()
	}
	return second
}

export function __goscript_set_second(__goscriptValue: number): void {
	second = __goscriptValue
}

var __goscriptTuple1: any

export function __goscript_init___goscriptTuple1(): void {
	if (__goscriptTuple1 === undefined) {
		__goscriptTuple1 = __goscript_main.count()
		second = __goscriptTuple1[1]
	}
}

export var unread: number

export function __goscript_get_unread(): number {
	if (((unread) as any) === undefined) {
		__goscript_init___goscriptTuple2()
	}
	return unread
}

export function __goscript_set_unread(__goscriptValue: number): void {
	unread = __goscriptValue
}

var __goscriptTuple2: any

export function __goscript_init___goscriptTuple2(): void {
	if (__goscriptTuple2 === undefined) {
		__goscriptTuple2 = __goscript_main.count()
		unread = __goscriptTuple2[0]
	}
}

export var third: $.VarRef<number>

export function __goscript_get_third(): $.VarRef<number> {
	if (((third) as any) === undefined) {
		__goscript_init___goscriptTuple3()
	}
	return third
}

export function __goscript_set_third(__goscriptValue: number): void {
	__goscript_get_third().value = __goscriptValue
}

var __goscriptTuple3: any

export function __goscript_init___goscriptTuple3(): void {
	if (__goscriptTuple3 === undefined) {
		__goscriptTuple3 = __goscript_main.count()
		third = $.varRef(__goscriptTuple3[0])
	}
}

export var job: number

export function __goscript_init_job(): globalThis.Promise<void> {
	return __goscript_init___goscriptTuple4()
}

export function __goscript_get_job(): number {
	if (((job) as any) === undefined) {
		throw new globalThis.Error("goscript package variable job read before initialization")
	}
	return job
}

export function __goscript_set_job(__goscriptValue: number): void {
	job = __goscriptValue
}

export var open: boolean

export function __goscript_init_open(): globalThis.Promise<void> {
	return __goscript_init___goscriptTuple4()
}

export function __goscript_get_open(): boolean {
	if (((open) as any) === undefined) {
		throw new globalThis.Error("goscript package variable open read before initialization")
	}
	return open
}

export function __goscript_set_open(__goscriptValue: boolean): void {
	open = __goscriptValue
}

var __goscriptTuple4Pending: globalThis.Promise<void> | undefined

export function __goscript_init___goscriptTuple4(): globalThis.Promise<void> {
	return __goscriptTuple4Pending ??= (async () => {
		const __goscriptTuple4 = await $.chanRecvWithOk(__goscript_main.jobs)
		job = __goscriptTuple4.value
		open = __goscriptTuple4.ok
	})()
}

export function pick(value: string): [string, boolean, number] {
	if ($.stringEqual(value, "")) {
		value = "default"
	}
	return [value, true, $.stringLen(value)]
}
