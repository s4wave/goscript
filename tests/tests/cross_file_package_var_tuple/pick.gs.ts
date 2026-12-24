// Generated file based on pick.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import type * as __goscript_main from "./main.gs.ts"

var __goscriptTuple0: any = undefined as any

function __goscript_get___goscriptTuple0(): any {
	if (((__goscriptTuple0) as any) === undefined) {
		__goscriptTuple0 = pick("")
	}
	return __goscriptTuple0
}

export var name: string

export function __goscript_get_name(): string {
	if (((name) as any) === undefined) {
		name = __goscript_get___goscriptTuple0()[0]
	}
	return name
}

export var known: boolean

export function __goscript_get_known(): boolean {
	if (((known) as any) === undefined) {
		known = __goscript_get___goscriptTuple0()[1]
	}
	return known
}

export var size: number

export function __goscript_get_size(): number {
	if (((size) as any) === undefined) {
		size = __goscript_get___goscriptTuple0()[2]
	}
	return size
}

export function pick(value: string): [string, boolean, number] {
	if ($.stringEqual(value, "")) {
		value = "default"
	}
	return [value, true, $.stringLen(value)]
}
