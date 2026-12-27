// Generated file based on backtrack.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syntax from "@goscript/regexp/syntax/index.js"
import * as sync from "@goscript/sync/index.js"
import * as io from "@goscript/io/index.js"
import type * as iter from "@goscript/iter/index.js"
import * as __goscript_exec from "./exec.gs.ts"
import type * as __goscript_onepass from "./onepass.gs.ts"
import type * as __goscript_regexp from "./regexp.gs.ts"
import "@goscript/regexp/syntax/index.js"
import "@goscript/io/index.js"

export class job {
	public declare pc: number

	public declare arg: boolean

	public declare pos: number

	constructor(__goscriptValue?: boolean, pc$?: number, arg$?: boolean, pos$?: number) {
		this.pc = pc$ ?? 0
		this.arg = arg$ ?? false
		this.pos = pos$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): job {
		return new job(true, this.pc, this.arg, this.pos)
	}

	public __goscriptAssign(source: job): this {
		this.pc = source.pc
		this.arg = source.arg
		this.pos = source.pos
		return this
	}

	static __typeInfo = $.registerStructType(
		"regexp.job",
		() => new job(),
		[],
		job,
		() => [{ name: "pc", key: "pc", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "arg", key: "arg", type: /* @__PURE__ */ $.basicType("bool") }, { name: "pos", key: "pos", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class bitState {
	public declare end: number

	public declare cap: $.Slice<number>

	public declare matchcap: $.Slice<number>

	public declare jobs: $.Slice<job>

	public declare visited: $.Slice<number>

	public declare inputs: __goscript_exec.inputs

	constructor(__goscriptValue?: boolean, end$?: number, cap$?: $.Slice<number>, matchcap$?: $.Slice<number>, jobs$?: $.Slice<job>, visited$?: $.Slice<number>, inputs$?: __goscript_exec.inputs) {
		this.end = end$ ?? 0
		this.cap = cap$ ?? (null! as $.Slice<number>)
		this.matchcap = matchcap$ ?? (null! as $.Slice<number>)
		this.jobs = jobs$ ?? (null! as $.Slice<job>)
		this.visited = visited$ ?? (null! as $.Slice<number>)
		this.inputs = inputs$ ?? new __goscript_exec.inputs(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): bitState {
		return new bitState(true, this.end, this.cap, this.matchcap, this.jobs, this.visited, this.inputs.clone())
	}

	public __goscriptAssign(source: bitState): this {
		this.end = source.end
		this.cap = source.cap
		this.matchcap = source.matchcap
		this.jobs = source.jobs
		this.visited = source.visited
		this.inputs.__goscriptAssign(source.inputs)
		return this
	}

	public push(re: __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null, pc: number, pos: number, arg: boolean): void {
		const b: bitState | $.VarRef<bitState> | null = this;
		const b$: bitState = b == null ? $.pointerTarget<bitState>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<bitState>(b)
		// Only check shouldVisit when arg is false.
		// When arg is true, we are continuing a previous visit.
		if (($.plainSliceIndex($.pointerValue<syntax.Prog>($.pointerValue<__goscript_regexp.Regexp>(re).prog).Inst!, pc).Op != 5) && (arg || (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as bitState).shouldVisit(pc, pos) : bitState.prototype.shouldVisit.call(b, pc, pos)))) {
			;(b$ as bitState).jobs = $.appendOne((b$ as bitState).jobs, new job(true, pc, arg, pos))
		}
	}

	public reset(prog: syntax.Prog | $.VarRef<syntax.Prog> | null, end: number, ncap: number): void {
		const b: bitState | $.VarRef<bitState> | null = this;
		const b$: bitState = b == null ? $.pointerTarget<bitState>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<bitState>(b);
		;(b$ as bitState).end = end

		if ($.cap((b$ as bitState).jobs) == 0) {
			;(b$ as bitState).jobs = $.makeSlice<job>(0, 256, undefined, () => new job(true))
		} else {
			;(b$ as bitState).jobs = $.goSlice((b$ as bitState).jobs, undefined, 0)
		}

		let visitedSize = globalThis.Math.trunc(((($.sliceLen($.pointerValue<syntax.Prog>(prog).Inst) * (end + 1)) + 32) - 1) / 32)
		if ($.cap((b$ as bitState).visited) < visitedSize) {
			;(b$ as bitState).visited = $.makeSlice<number>(visitedSize, globalThis.Math.trunc(262144 / 32), "uint32")
		} else {
			;(b$ as bitState).visited = $.goSlice((b$ as bitState).visited, undefined, visitedSize)
			$.clear((b$ as bitState).visited, () => 0)
		}

		if ($.cap((b$ as bitState).cap) < ncap) {
			;(b$ as bitState).cap = $.makeSlice<number>(ncap, undefined, "number")
		} else {
			;(b$ as bitState).cap = $.goSlice((b$ as bitState).cap, undefined, ncap)
		}
		for (let __goscriptRangeTarget0 = (b$ as bitState).cap, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			$.sliceElems((b$ as bitState).cap!)[$.sliceSlot((b$ as bitState).cap!, i)] = -1
		}

		if ($.cap((b$ as bitState).matchcap) < ncap) {
			;(b$ as bitState).matchcap = $.makeSlice<number>(ncap, undefined, "number")
		} else {
			;(b$ as bitState).matchcap = $.goSlice((b$ as bitState).matchcap, undefined, ncap)
		}
		for (let __goscriptRangeTarget1 = (b$ as bitState).matchcap, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
			$.sliceElems((b$ as bitState).matchcap!)[$.sliceSlot((b$ as bitState).matchcap!, i)] = -1
		}
	}

	public shouldVisit(pc: number, pos: number): boolean {
		const b: bitState | $.VarRef<bitState> | null = this;
		const b$: bitState = b == null ? $.pointerTarget<bitState>(b) : (b as any).__isVarRef === true ? (b as any).value : (b as any).__goValue === undefined ? (b as any) : $.pointerTarget<bitState>(b)
		let n = $.uint((pc * ((b$ as bitState).end + 1)) + pos, 64)
		if ($.uint(((($.typedSliceIndex((b$ as bitState).visited!, $.wideUintDiv(n, 32)) & (((1 << ($.wideUintAnd(n, 31))) >>> 0))) >>> 0)), 32) != 0) {
			return false
		}
		$.sliceElems((b$ as bitState).visited!)[$.sliceSlot((b$ as bitState).visited!, $.wideUintDiv(n, 32))] = ($.sliceElems((b$ as bitState).visited!)[$.sliceSlot((b$ as bitState).visited!, $.wideUintDiv(n, 32))] | ($.uint(((1 << ($.wideUintAnd(n, 31))) >>> 0), 32))) >>> 0
		return true
	}

	static __typeInfo = $.registerStructType(
		"regexp.bitState",
		() => new bitState(),
		() => [{ name: "push", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "reset", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "shouldVisit", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		bitState,
		() => [{ name: "end", key: "end", type: /* @__PURE__ */ $.basicType("int") }, { name: "cap", key: "cap", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }, { name: "matchcap", key: "matchcap", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }, { name: "jobs", key: "jobs", type: /* @__PURE__ */ $.sliceType("regexp.job") }, { name: "visited", key: "visited", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")) }, { name: "inputs", key: "inputs", type: "regexp.inputs" }]
	)
}

export const visitedBits: number = 32

export const maxBacktrackProg: number = 500

export const maxBacktrackVector: number = 262144

export let bitStatePool = $.varRef($.markAsStructValue(new sync.Pool()))

export function __goscript_set_bitStatePool(__goscriptValue: sync.Pool): void {
	$.assignStruct(bitStatePool.value, __goscriptValue)
}

export async function newBitState(): globalThis.Promise<bitState | $.VarRef<bitState> | null> {
	let __goscriptTuple0: any = $.typeAssertTuple<bitState | $.VarRef<bitState> | null>(await bitStatePool.value.Get(), /* @__PURE__ */ $.pointerType("regexp.bitState"))
	let b: bitState | $.VarRef<bitState> | null = __goscriptTuple0[0]
	let ok: boolean = __goscriptTuple0[1]
	if (!ok) {
		b = new bitState()
	}
	return b
}

export function freeBitState(b: bitState | $.VarRef<bitState> | null): void {
	$.pointerValue<bitState>(b).inputs.clear()
	bitStatePool.value.Put($.interfaceValue(b, "*regexp.bitState", /* @__PURE__ */ $.pointerType("regexp.bitState")))
}

export function maxBitStateLen(prog: syntax.Prog | $.VarRef<syntax.Prog> | null): number {
	if (!shouldBacktrack(prog)) {
		return 0
	}
	return $.intQuo(262144, $.sliceLen($.pointerValue<syntax.Prog>(prog).Inst))
}

export function shouldBacktrack(prog: syntax.Prog | $.VarRef<syntax.Prog> | null): boolean {
	return $.sliceLen($.pointerValue<syntax.Prog>(prog).Inst) <= 500
}
