// Generated file based on exec.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as io from "@goscript/io/index.js"
import * as syntax from "@goscript/regexp/syntax/index.js"
import * as sync from "@goscript/sync/index.js"
import type * as iter from "@goscript/iter/index.js"
import type * as __goscript_backtrack from "./backtrack.gs.ts"
import type * as __goscript_onepass from "./onepass.gs.ts"
import * as __goscript_regexp from "./regexp.gs.ts"
import "@goscript/io/index.js"

export type lazyFlag = bigint

$.registerNamedValueType(
	"regexp.lazyFlag",
	{match: (receiver: any, ...args: any[]) => (lazyFlag_match as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("match", [["op", /* @__PURE__ */ $.basicType("uint8", "syntax.EmptyOp")]], [/* @__PURE__ */ $.basicType("bool")])]
);

$.registerNamedValueType(
	"*regexp.lazyFlag",
	{match: (receiver: any, ...args: any[]) => (lazyFlag_match as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args))},
	[$.methodSignature("match", [["op", /* @__PURE__ */ $.basicType("uint8", "syntax.EmptyOp")]], [/* @__PURE__ */ $.basicType("bool")])]
);

export class queue {
	public declare sparse: $.Slice<number>

	public declare dense: $.Slice<entry>

	constructor(__goscriptValue?: boolean, sparse$?: $.Slice<number>, dense$?: $.Slice<entry>) {
		this.sparse = sparse$ ?? (null! as $.Slice<number>)
		this.dense = dense$ ?? (null! as $.Slice<entry>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): queue {
		return new queue(true, this.sparse, this.dense)
	}

	public __goscriptAssign(source: queue): this {
		this.sparse = source.sparse
		this.dense = source.dense
		return this
	}

	static __typeInfo = $.registerStructType(
		"regexp.queue",
		() => new queue(),
		[],
		queue,
		() => [{ name: "sparse", key: "sparse", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint32")) }, { name: "dense", key: "dense", type: /* @__PURE__ */ $.sliceType("regexp.entry") }]
	)
}

export class entry {
	public declare pc: number

	public declare t: thread | $.VarRef<thread> | null

	constructor(__goscriptValue?: boolean, pc$?: number, t$?: thread | $.VarRef<thread> | null) {
		this.pc = pc$ ?? 0
		this.t = t$ ?? (null! as thread | $.VarRef<thread> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): entry {
		return new entry(true, this.pc, this.t)
	}

	public __goscriptAssign(source: entry): this {
		this.pc = source.pc
		this.t = source.t
		return this
	}

	static __typeInfo = $.registerStructType(
		"regexp.entry",
		() => new entry(),
		[],
		entry,
		() => [{ name: "pc", key: "pc", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "t", key: "t", type: /* @__PURE__ */ $.pointerType("regexp.thread") }]
	)
}

export class thread {
	public declare inst: syntax.Inst | $.VarRef<syntax.Inst> | null

	public declare cap: $.Slice<number>

	constructor(__goscriptValue?: boolean, inst$?: syntax.Inst | $.VarRef<syntax.Inst> | null, cap$?: $.Slice<number>) {
		this.inst = inst$ ?? (null! as syntax.Inst | $.VarRef<syntax.Inst> | null)
		this.cap = cap$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): thread {
		return new thread(true, this.inst, this.cap)
	}

	public __goscriptAssign(source: thread): this {
		this.inst = source.inst
		this.cap = source.cap
		return this
	}

	static __typeInfo = $.registerStructType(
		"regexp.thread",
		() => new thread(),
		[],
		thread,
		() => [{ name: "inst", key: "inst", type: /* @__PURE__ */ $.pointerType("syntax.Inst") }, { name: "cap", key: "cap", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export class inputs {
	// cached inputs, to avoid allocation
	public declare bytes: __goscript_regexp.inputBytes

	public declare _string: __goscript_regexp.inputString

	public declare reader: __goscript_regexp.inputReader

	constructor(__goscriptValue?: boolean, bytes$?: __goscript_regexp.inputBytes, _string$?: __goscript_regexp.inputString, reader$?: __goscript_regexp.inputReader) {
		this.bytes = bytes$ ?? new __goscript_regexp.inputBytes(true)
		this._string = _string$ ?? new __goscript_regexp.inputString(true)
		this.reader = reader$ ?? new __goscript_regexp.inputReader(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): inputs {
		return new inputs(true, this.bytes.clone(), this._string.clone(), this.reader.clone())
	}

	public __goscriptAssign(source: inputs): this {
		this.bytes.__goscriptAssign(source.bytes)
		this._string.__goscriptAssign(source._string)
		this.reader.__goscriptAssign(source.reader)
		return this
	}

	public clear(): void {
		const i: inputs | $.VarRef<inputs> | null = this;
		const i$: inputs = i == null ? $.pointerTarget<inputs>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<inputs>(i)
		// We need to clear 1 of these.
		// Avoid the expense of clearing the others (pointer write barrier).
		if ((i$ as inputs).bytes.str != null) {
			;(i$ as inputs).bytes.str = null
		} else {
			if ((i$ as inputs).reader.r != null) {
				;(i$ as inputs).reader.r = null
			} else {
				;(i$ as inputs)._string.str = ""
			}
		}
	}

	public init(r: io.RuneReader | null, b: $.Slice<number>, s: string): [__goscript_regexp.input | null, number] {
		const i: inputs | $.VarRef<inputs> | null = this;
		if (r != null) {
			return [(i !== null && (i as any).__isVarRef !== true && (i as any).__goValue === undefined ? ((i as any) as inputs).newReader(r) : inputs.prototype.newReader.call(i, r)), 0]
		}
		if (b != null) {
			return [(i !== null && (i as any).__isVarRef !== true && (i as any).__goValue === undefined ? ((i as any) as inputs).newBytes(b) : inputs.prototype.newBytes.call(i, b)), $.sliceLen(b)]
		}
		return [(i !== null && (i as any).__isVarRef !== true && (i as any).__goValue === undefined ? ((i as any) as inputs).newString(s) : inputs.prototype.newString.call(i, s)), $.stringLen(s)]
	}

	public newBytes(b: $.Slice<number>): __goscript_regexp.input | null {
		const i: inputs | $.VarRef<inputs> | null = this;
		const i$: inputs = i == null ? $.pointerTarget<inputs>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<inputs>(i);
		;(i$ as inputs).bytes.str = b
		return $.interfaceValue<__goscript_regexp.input | null>($.fieldRef((i$ as inputs), "bytes"), "*regexp.inputBytes", /* @__PURE__ */ $.pointerType("regexp.inputBytes"))
	}

	public newReader(r: io.RuneReader | null): __goscript_regexp.input | null {
		const i: inputs | $.VarRef<inputs> | null = this;
		const i$: inputs = i == null ? $.pointerTarget<inputs>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<inputs>(i);
		;(i$ as inputs).reader.r = r;
		;(i$ as inputs).reader.atEOT = false;
		;(i$ as inputs).reader.pos = 0
		return $.interfaceValue<__goscript_regexp.input | null>($.fieldRef((i$ as inputs), "reader"), "*regexp.inputReader", /* @__PURE__ */ $.pointerType("regexp.inputReader"))
	}

	public newString(s: string): __goscript_regexp.input | null {
		const i: inputs | $.VarRef<inputs> | null = this;
		const i$: inputs = i == null ? $.pointerTarget<inputs>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<inputs>(i);
		;(i$ as inputs)._string.str = s
		return $.interfaceValue<__goscript_regexp.input | null>($.fieldRef((i$ as inputs), "_string"), "*regexp.inputString", /* @__PURE__ */ $.pointerType("regexp.inputString"))
	}

	static __typeInfo = $.registerStructType(
		"regexp.inputs",
		() => new inputs(),
		() => [{ name: "clear", args: [], returns: [], pointerReceiver: true }, { name: "init", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "regexp.input" }, { type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "newBytes", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "regexp.input" }], pointerReceiver: true }, { name: "newReader", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "regexp.input" }], pointerReceiver: true }, { name: "newString", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "regexp.input" }], pointerReceiver: true }],
		inputs,
		() => [{ name: "bytes", key: "bytes", type: "regexp.inputBytes" }, { name: "string", key: "_string", type: "regexp.inputString" }, { name: "reader", key: "reader", type: "regexp.inputReader" }]
	)
}

export class machine {
	public declare re: __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null

	public declare p: syntax.Prog | $.VarRef<syntax.Prog> | null

	public declare q0: queue

	public declare q1: queue

	public declare pool: $.Slice<thread | $.VarRef<thread> | null>

	public declare matched: boolean

	public declare matchcap: $.Slice<number>

	public declare inputs: inputs

	constructor(__goscriptValue?: boolean, re$?: __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null, p$?: syntax.Prog | $.VarRef<syntax.Prog> | null, q0$?: queue, q1$?: queue, pool$?: $.Slice<thread | $.VarRef<thread> | null>, matched$?: boolean, matchcap$?: $.Slice<number>, inputs$?: inputs) {
		this.re = re$ ?? (null! as __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null)
		this.p = p$ ?? (null! as syntax.Prog | $.VarRef<syntax.Prog> | null)
		this.q0 = q0$ ?? new queue(true)
		this.q1 = q1$ ?? new queue(true)
		this.pool = pool$ ?? (null! as $.Slice<thread | $.VarRef<thread> | null>)
		this.matched = matched$ ?? false
		this.matchcap = matchcap$ ?? (null! as $.Slice<number>)
		this.inputs = inputs$ ?? new inputs(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): machine {
		return new machine(true, this.re, this.p, this.q0.clone(), this.q1.clone(), this.pool, this.matched, this.matchcap, this.inputs.clone())
	}

	public __goscriptAssign(source: machine): this {
		this.re = source.re
		this.p = source.p
		this.q0.__goscriptAssign(source.q0)
		this.q1.__goscriptAssign(source.q1)
		this.pool = source.pool
		this.matched = source.matched
		this.matchcap = source.matchcap
		this.inputs.__goscriptAssign(source.inputs)
		return this
	}

	public add(q: queue | $.VarRef<queue> | null, pc: number, pos: number, cap: $.Slice<number>, cond: $.VarRef<lazyFlag> | null, t: thread | $.VarRef<thread> | null): thread | $.VarRef<thread> | null {
		const m: machine | $.VarRef<machine> | null = this;
		const q$: queue = q == null ? $.pointerTarget<queue>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<queue>(q)
		Again: while (true) {
			if (pc == 0) {
				return t
			}

			{
				var j = $.typedSliceIndex((q$ as queue).sparse!, pc)
				if ((j < $.uint($.sliceLen((q$ as queue).dense), 32)) && ($.plainSliceIndex((q$ as queue).dense!, j).pc == pc)) {
					return t
				}
			}

			var j = $.sliceLen((q$ as queue).dense);
			;(q$ as queue).dense = $.goSlice((q$ as queue).dense, undefined, j + 1)
			var d = $.indexRef((q$ as queue).dense!, j)
			$.pointerValue<entry>(d).t = null
			$.pointerValue<entry>(d).pc = pc
			$.sliceElems((q$ as queue).sparse!)[$.sliceSlot((q$ as queue).sparse!, pc)] = $.uint(j, 32)

			var i: syntax.Inst | $.VarRef<syntax.Inst> | null = $.indexRef($.pointerValue<syntax.Prog>($.pointerValue<machine>(m).p).Inst!, pc)
			switch ($.pointerValue<syntax.Inst>(i).Op) {
				default:
				{
					$.panic("unhandled")
					break
				}
				case syntax.InstFail:
				{
					break
				}
				case syntax.InstAlt:
				case syntax.InstAltMatch:
				{
					t = (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).add(q, $.pointerValue<syntax.Inst>(i).Out, pos, cap, cond, t) : machine.prototype.add.call(m, q, $.pointerValue<syntax.Inst>(i).Out, pos, cap, cond, t))
					pc = $.pointerValue<syntax.Inst>(i).Arg
					continue Again
					break
				}
				case syntax.InstEmptyWidth:
				{
					if (lazyFlag_match($.pointerValue<lazyFlag>(cond), $.uint($.pointerValue<syntax.Inst>(i).Arg, 8))) {
						pc = $.pointerValue<syntax.Inst>(i).Out
						continue Again
					}
					break
				}
				case syntax.InstNop:
				{
					pc = $.pointerValue<syntax.Inst>(i).Out
					continue Again
					break
				}
				case syntax.InstCapture:
				{
					if ($.pointerValue<syntax.Inst>(i).Arg < $.sliceLen(cap)) {
						let opos = $.plainSliceIndex(cap!, $.pointerValue<syntax.Inst>(i).Arg)
						$.sliceElems(cap!)[$.sliceSlot(cap!, $.pointerValue<syntax.Inst>(i).Arg)] = pos
						void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).add(q, $.pointerValue<syntax.Inst>(i).Out, pos, cap, cond, null) : machine.prototype.add.call(m, q, $.pointerValue<syntax.Inst>(i).Out, pos, cap, cond, null))
						$.sliceElems(cap!)[$.sliceSlot(cap!, $.pointerValue<syntax.Inst>(i).Arg)] = opos
					} else {
						pc = $.pointerValue<syntax.Inst>(i).Out
						continue Again
					}
					break
				}
				case syntax.InstMatch:
				case syntax.InstRune:
				case syntax.InstRune1:
				case syntax.InstRuneAny:
				case syntax.InstRuneAnyNotNL:
				{
					if (t == null) {
						t = (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).alloc(i) : machine.prototype.alloc.call(m, i))
					} else {
						$.pointerValue<thread>(t).inst = i
					}
					if (($.sliceLen(cap) > 0) && ($.indexAddress($.pointerValue<thread>(t).cap!, 0) != $.indexAddress(cap!, 0))) {
						$.copy($.pointerValue<thread>(t).cap, cap)
					}
					$.pointerValue<entry>(d).t = t
					t = null
					break
				}
			}
			return t
			break
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public alloc(i: syntax.Inst | $.VarRef<syntax.Inst> | null): thread | $.VarRef<thread> | null {
		const m: machine | $.VarRef<machine> | null = this;
		const m$: machine = m == null ? $.pointerTarget<machine>(m) : (m as any).__isVarRef === true ? (m as any).value : (m as any).__goValue === undefined ? (m as any) : $.pointerTarget<machine>(m)
		let t: thread | $.VarRef<thread> | null = null! as thread | $.VarRef<thread> | null
		{
			let n = $.sliceLen((m$ as machine).pool)
			if (n > 0) {
				t = $.plainSliceIndex((m$ as machine).pool!, n - 1);
				;(m$ as machine).pool = $.goSlice((m$ as machine).pool, undefined, n - 1)
			} else {
				t = new thread()
				$.pointerValue<thread>(t).cap = $.makeSlice<number>($.sliceLen((m$ as machine).matchcap), $.cap((m$ as machine).matchcap), "number")
			}
		}
		$.pointerValue<thread>(t).inst = i
		return t
	}

	public clear(q: queue | $.VarRef<queue> | null): void {
		const m: machine | $.VarRef<machine> | null = this;
		const m$: machine = m == null ? $.pointerTarget<machine>(m) : (m as any).__isVarRef === true ? (m as any).value : (m as any).__goValue === undefined ? (m as any) : $.pointerTarget<machine>(m)
		const q$: queue = q == null ? $.pointerTarget<queue>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<queue>(q)
		for (let __goscriptRangeTarget0 = (q$ as queue).dense, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let d = ((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as entry)).clone()
			if (d.t != null) {
				;(m$ as machine).pool = $.appendOne((m$ as machine).pool, d.t, $.appendZeros.nil)
			}
		}
		;(q$ as queue).dense = $.goSlice((q$ as queue).dense, undefined, 0)
	}

	public init(ncap: number): void {
		const m: machine | $.VarRef<machine> | null = this;
		const m$: machine = m == null ? $.pointerTarget<machine>(m) : (m as any).__isVarRef === true ? (m as any).value : (m as any).__goValue === undefined ? (m as any) : $.pointerTarget<machine>(m)
		for (let __goscriptRangeTarget1 = (m$ as machine).pool, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let t = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as thread | $.VarRef<thread> | null)
			$.pointerValue<thread>(t).cap = $.goSlice($.pointerValue<thread>(t).cap, undefined, ncap)
		}
		;(m$ as machine).matchcap = $.goSlice((m$ as machine).matchcap, undefined, ncap)
	}

	public async match(i: __goscript_regexp.input | null, pos: number): globalThis.Promise<boolean> {
		const m: machine | $.VarRef<machine> | null = this;
		const m$: machine = m == null ? $.pointerTarget<machine>(m) : (m as any).__isVarRef === true ? (m as any).value : (m as any).__goValue === undefined ? (m as any) : $.pointerTarget<machine>(m)
		let startCond = $.pointerValue<__goscript_regexp.Regexp>((m$ as machine).re).cond
		if (startCond == 255) {
			return false
		}
		;(m$ as machine).matched = false
		for (let __goscriptRangeTarget2 = (m$ as machine).matchcap, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), i = 0; i < __goscriptRangeWindow2.length; i++) {
			$.sliceElems((m$ as machine).matchcap!)[$.sliceSlot((m$ as machine).matchcap!, i)] = -1
		}
		let runq: queue | $.VarRef<queue> | null = $.fieldRef((m$ as machine), "q0")
		let nextq: queue | $.VarRef<queue> | null = $.fieldRef((m$ as machine), "q1")
		let r = -1
		let r1 = -1
		let width = 0
		let width1 = 0
		let __goscriptTuple0: any = ((__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).step(pos), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number])
		r = __goscriptTuple0[0]
		width = __goscriptTuple0[1]
		if (r != -1) {
			let __goscriptTuple1: any = ((__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).step(pos + width), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number])
			r1 = __goscriptTuple1[0]
			width1 = __goscriptTuple1[1]
		}
		let flag: $.VarRef<lazyFlag> = $.varRef(0n)
		if (pos == 0) {
			flag.value = newLazyFlag(-1, r)
		} else {
			flag.value = (__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).context(pos), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
		while (true) {
			if ($.sliceLen($.pointerValue<queue>(runq).dense) == 0) {
				if (($.uint((startCond & syntax.EmptyBeginText), 8) != 0) && (pos != 0)) {
					// Anchored match, past beginning of text.
					break
				}
				if ((m$ as machine).matched) {
					// Have match; finished exploring alternatives.
					break
				}
				if ((($.stringLen($.pointerValue<__goscript_regexp.Regexp>((m$ as machine).re).prefix) > 0) && (r1 != $.pointerValue<__goscript_regexp.Regexp>((m$ as machine).re).prefixRune)) && (__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).canCheckPrefix(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
					// Match requires literal prefix; fast search for it.
					let advance = (__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).index((m$ as machine).re, pos), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
					if (advance < 0) {
						break
					}
					pos += advance
					let __goscriptTuple2: any = ((__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).step(pos), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number])
					r = __goscriptTuple2[0]
					width = __goscriptTuple2[1]
					let __goscriptTuple3: any = ((__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).step(pos + width), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number])
					r1 = __goscriptTuple3[0]
					width1 = __goscriptTuple3[1]
				}
			}
			if (!(m$ as machine).matched) {
				if ($.sliceLen((m$ as machine).matchcap) > 0) {
					$.sliceElems((m$ as machine).matchcap!)[$.sliceSlot((m$ as machine).matchcap!, 0)] = pos
				}
				void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).add(runq, $.uint($.pointerValue<syntax.Prog>((m$ as machine).p).Start, 32), pos, (m$ as machine).matchcap, flag, null) : machine.prototype.add.call(m, runq, $.uint($.pointerValue<syntax.Prog>((m$ as machine).p).Start, 32), pos, (m$ as machine).matchcap, flag, null))
			}
			flag.value = newLazyFlag(r, r1)
			void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).step(runq, nextq, pos, pos + width, r, flag) : machine.prototype.step.call(m, runq, nextq, pos, pos + width, r, flag))
			if (width == 0) {
				break
			}
			if (($.sliceLen((m$ as machine).matchcap) == 0) && (m$ as machine).matched) {
				// Found a match and not paying attention
				// to where it is, so any match will do.
				break
			}
			pos += width
			let __goscriptAssign0_0: number = r1
			let __goscriptAssign0_1: number = width1
			r = __goscriptAssign0_0
			width = __goscriptAssign0_1
			if (r != -1) {
				let __goscriptTuple4: any = ((__goscriptAwait = (i !== null && (i as any).__isVarRef !== true && ((i as any).__goValue === undefined || (i as any).__goType?.charCodeAt(0) !== 42) ? (i as Exclude<__goscript_regexp.input, null>) : $.pointerValue<Exclude<__goscript_regexp.input, null>>(i)).step(pos + width), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, number])
				r1 = __goscriptTuple4[0]
				width1 = __goscriptTuple4[1]
			}
			let __goscriptAssign1_0: queue | $.VarRef<queue> | null = nextq
			let __goscriptAssign1_1: queue | $.VarRef<queue> | null = runq
			runq = __goscriptAssign1_0
			nextq = __goscriptAssign1_1
		}
		void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).clear(nextq) : machine.prototype.clear.call(m, nextq))
		return (m$ as machine).matched
	}

	public step(runq: queue | $.VarRef<queue> | null, nextq: queue | $.VarRef<queue> | null, pos: number, nextPos: number, c: number, nextCond: $.VarRef<lazyFlag> | null): void {
		const m: machine | $.VarRef<machine> | null = this;
		const m$: machine = m == null ? $.pointerTarget<machine>(m) : (m as any).__isVarRef === true ? (m as any).value : (m as any).__goValue === undefined ? (m as any) : $.pointerTarget<machine>(m)
		let longest = $.pointerValue<__goscript_regexp.Regexp>((m$ as machine).re).longest
		for (let j = 0; j < $.sliceLen($.pointerValue<queue>(runq).dense); j++) {
			let d = $.indexRef($.pointerValue<queue>(runq).dense!, j)
			let t: thread | $.VarRef<thread> | null = $.pointerValue<entry>(d).t
			if (t == null) {
				continue
			}
			if (((longest && (m$ as machine).matched) && ($.sliceLen($.pointerValue<thread>(t).cap) > 0)) && ($.plainSliceIndex((m$ as machine).matchcap!, 0) < $.plainSliceIndex($.pointerValue<thread>(t).cap!, 0))) {
				;(m$ as machine).pool = $.appendOne((m$ as machine).pool, t, $.appendZeros.nil)
				continue
			}
			let i: syntax.Inst | $.VarRef<syntax.Inst> | null = $.pointerValue<thread>(t).inst
			let i$: syntax.Inst = i == null ? $.pointerTarget<syntax.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<syntax.Inst>(i)
			let add = false
			switch ((i$ as syntax.Inst).Op) {
				default:
				{
					$.panic("bad inst")
					break
				}
				case syntax.InstMatch:
				{
					if (($.sliceLen($.pointerValue<thread>(t).cap) > 0) && ((!longest || !(m$ as machine).matched) || ($.plainSliceIndex((m$ as machine).matchcap!, 1) < pos))) {
						$.sliceElems($.pointerValue<thread>(t).cap!)[$.sliceSlot($.pointerValue<thread>(t).cap!, 1)] = pos
						$.copy((m$ as machine).matchcap, $.pointerValue<thread>(t).cap)
					}
					if (!longest) {
						// First-match mode: cut off all lower-priority threads.
						for (let __goscriptRangeTarget3 = $.goSlice($.pointerValue<queue>(runq).dense, j + 1, undefined), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
							let d = ((__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as entry)).clone()
							if (d.t != null) {
								;(m$ as machine).pool = $.appendOne((m$ as machine).pool, d.t, $.appendZeros.nil)
							}
						}
						$.pointerValue<queue>(runq).dense = $.goSlice($.pointerValue<queue>(runq).dense, undefined, 0)
					}
					;(m$ as machine).matched = true
					break
				}
				case syntax.InstRune:
				{
					add = (i !== null && (i as any).__isVarRef !== true && (i as any).__goValue === undefined ? ((i as any) as syntax.Inst).MatchRune(c) : syntax.Inst.prototype.MatchRune.call(i, c))
					break
				}
				case syntax.InstRune1:
				{
					add = c == $.typedSliceIndex((i$ as syntax.Inst).Rune!, 0)
					break
				}
				case syntax.InstRuneAny:
				{
					add = true
					break
				}
				case syntax.InstRuneAnyNotNL:
				{
					add = c != 10
					break
				}
			}
			if (add) {
				t = (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as machine).add(nextq, (i$ as syntax.Inst).Out, nextPos, $.pointerValue<thread>(t).cap, nextCond, t) : machine.prototype.add.call(m, nextq, (i$ as syntax.Inst).Out, nextPos, $.pointerValue<thread>(t).cap, nextCond, t))
			}
			if (t != null) {
				;(m$ as machine).pool = $.appendOne((m$ as machine).pool, t, $.appendZeros.nil)
			}
		}
		$.pointerValue<queue>(runq).dense = $.goSlice($.pointerValue<queue>(runq).dense, undefined, 0)
	}

	static __typeInfo = $.registerStructType(
		"regexp.machine",
		() => new machine(),
		() => [{ name: "add", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("regexp.thread") }], pointerReceiver: true }, { name: "alloc", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("regexp.thread") }], pointerReceiver: true }, { name: "clear", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "init", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }, { name: "match", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "step", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		machine,
		() => [{ name: "re", key: "re", type: /* @__PURE__ */ $.pointerType("regexp.Regexp") }, { name: "p", key: "p", type: /* @__PURE__ */ $.pointerType("syntax.Prog") }, { name: "q0", key: "q0", type: "regexp.queue" }, { name: "q1", key: "q1", type: "regexp.queue" }, { name: "pool", key: "pool", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("regexp.thread")) }, { name: "matched", key: "matched", type: /* @__PURE__ */ $.basicType("bool") }, { name: "matchcap", key: "matchcap", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }, { name: "inputs", key: "inputs", type: "regexp.inputs" }]
	)
}

export class onePassMachine {
	public declare inputs: inputs

	public declare matchcap: $.Slice<number>

	constructor(__goscriptValue?: boolean, inputs$?: inputs, matchcap$?: $.Slice<number>) {
		this.inputs = inputs$ ?? new inputs(true)
		this.matchcap = matchcap$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): onePassMachine {
		return new onePassMachine(true, this.inputs.clone(), this.matchcap)
	}

	public __goscriptAssign(source: onePassMachine): this {
		this.inputs.__goscriptAssign(source.inputs)
		this.matchcap = source.matchcap
		return this
	}

	static __typeInfo = $.registerStructType(
		"regexp.onePassMachine",
		() => new onePassMachine(),
		[],
		onePassMachine,
		() => [{ name: "inputs", key: "inputs", type: "regexp.inputs" }, { name: "matchcap", key: "matchcap", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export function newLazyFlag(r1: number, r2: number): lazyFlag {
	return ($.uint64Add(($.uint64Shl($.uint64(r1), 32)), $.uint64($.uint(r2, 32))))
}

export function lazyFlag_match(f: lazyFlag, op: syntax.EmptyOp): boolean {
	if (op == 0) {
		return true
	}
	let r1 = $.intFromWide($.uint64Shr(f, 32), 32)
	if ($.uint((op & syntax.EmptyBeginLine), 8) != 0) {
		if ((r1 != 10) && (r1 >= 0)) {
			return false
		}
		op = op & ~(1)
	}
	if ($.uint((op & syntax.EmptyBeginText), 8) != 0) {
		if (r1 >= 0) {
			return false
		}
		op = op & ~(4)
	}
	if (op == 0) {
		return true
	}
	let r2 = $.intFromWide(f, 32)
	if ($.uint((op & syntax.EmptyEndLine), 8) != 0) {
		if ((r2 != 10) && (r2 >= 0)) {
			return false
		}
		op = op & ~(2)
	}
	if ($.uint((op & syntax.EmptyEndText), 8) != 0) {
		if (r2 >= 0) {
			return false
		}
		op = op & ~(8)
	}
	if (op == 0) {
		return true
	}
	if (syntax.IsWordChar(r1) != syntax.IsWordChar(r2)) {
		op = op & ~(16)
	} else {
		op = op & ~(32)
	}
	return op == 0
}

export let onePassPool = $.varRef($.markAsStructValue(new sync.Pool()))

export function __goscript_set_onePassPool(__goscriptValue: sync.Pool): void {
	$.assignStruct(onePassPool.value, __goscriptValue)
}

export async function newOnePassMachine(): globalThis.Promise<onePassMachine | $.VarRef<onePassMachine> | null> {
	let __goscriptTuple5: any = $.typeAssertTuple<onePassMachine | $.VarRef<onePassMachine> | null>(await onePassPool.value.Get(), /* @__PURE__ */ $.pointerType("regexp.onePassMachine"))
	let m: onePassMachine | $.VarRef<onePassMachine> | null = __goscriptTuple5[0]
	let ok: boolean = __goscriptTuple5[1]
	if (!ok) {
		m = new onePassMachine()
	}
	return m
}

export function freeOnePassMachine(m: onePassMachine | $.VarRef<onePassMachine> | null): void {
	$.pointerValue<onePassMachine>(m).inputs.clear()
	onePassPool.value.Put($.interfaceValue(m, "*regexp.onePassMachine", /* @__PURE__ */ $.pointerType("regexp.onePassMachine")))
}

export let arrayNoInts: number[] = $.arrayValue(new globalThis.Array<number>(0).fill(0))

export function __goscript_set_arrayNoInts(__goscriptValue: number[]): void {
	arrayNoInts = __goscriptValue
}

var __goscriptAwait: any
