// Generated file based on package_import_named_struct_conversion.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as time from "@goscript/time/index.js"

export class LocalTime {
	public declare wall: bigint

	public declare ext: bigint

	public declare loc: time.Location | $.VarRef<time.Location> | null

	constructor(__goscriptValue?: boolean, wall$?: bigint, ext$?: bigint, loc$?: time.Location | $.VarRef<time.Location> | null) {
		this.wall = wall$ ?? 0n
		this.ext = ext$ ?? 0n
		this.loc = loc$ ?? (null! as time.Location | $.VarRef<time.Location> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): LocalTime {
		return new LocalTime(true, this.wall, this.ext, this.loc)
	}

	public __goscriptAssign(source: LocalTime): this {
		this.wall = source.wall
		this.ext = source.ext
		this.loc = source.loc
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.LocalTime",
		() => new LocalTime(),
		[],
		LocalTime,
		() => [{ name: "wall", key: "wall", type: /* @__PURE__ */ $.basicType("uint64") }, { name: "ext", key: "ext", type: /* @__PURE__ */ $.basicType("int64") }, { name: "loc", key: "loc", type: /* @__PURE__ */ $.pointerType("time.Location") }]
	)
}

export function asTime(t: LocalTime): time.Time {
	return $.markAsStructValue($.cloneStructValue($.namedStructConversion<time.Time>(t)))
}

export function asLocal(t: time.Time): LocalTime {
	return ($.namedStructConversion<LocalTime>(t)).clone()
}

export async function main(): globalThis.Promise<void> {
	let first = ($.namedStructConversion<LocalTime>($.markAsStructValue($.cloneStructValue(time.Unix(11n, 0n))).UTC())).clone()
	await $.println("as time:", $.markAsStructValue($.cloneStructValue(asTime(first))).Unix())

	let second = asLocal($.markAsStructValue($.cloneStructValue(time.Unix(22n, 0n))).UTC())
	await $.println("as local:", $.markAsStructValue($.cloneStructValue($.namedStructConversion<time.Time>(second))).Unix())
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
