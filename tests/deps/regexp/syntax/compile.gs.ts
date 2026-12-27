// Generated file based on compile.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as unicode from "@goscript/unicode/index.js"
import type * as __goscript_op_string from "./op_string.gs.ts"
import type * as __goscript_parse from "./parse.gs.ts"
import * as __goscript_prog from "./prog.gs.ts"
import type * as __goscript_regexp from "./regexp.gs.ts"
import type * as __goscript_simplify from "./simplify.gs.ts"
import "@goscript/strconv/index.js"
import "@goscript/sort/index.js"
import "@goscript/strings/index.js"
import "@goscript/sync/index.js"
import "@goscript/unicode/utf8/index.js"
import "@goscript/slices/index.js"

$.registerTypePackagePath("regexp/syntax", ["syntax.patchList", "syntax.frag", "syntax.compiler"])

export class patchList {
	public declare head: number

	public declare tail: number

	constructor(__goscriptValue?: boolean, head$?: number, tail$?: number) {
		this.head = head$ ?? 0
		this.tail = tail$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): patchList {
		return new patchList(true, this.head, this.tail)
	}

	public __goscriptAssign(source: patchList): this {
		this.head = source.head
		this.tail = source.tail
		return this
	}

	public append(p: __goscript_prog.Prog | $.VarRef<__goscript_prog.Prog> | null, l2: patchList, __goscriptBorrow?: boolean): patchList {
		const l1 = this;
		if (l1.head == 0) {
			return (__goscriptBorrow === true ? l2 : (l2).clone())
		}
		if (l2.head == 0) {
			return (l1).clone()
		}

		let i = $.indexRef($.pointerValue<__goscript_prog.Prog>(p).Inst!, $.uintShr(l1.tail, 1, 32))
		let i$: __goscript_prog.Inst = i == null ? $.pointerTarget<__goscript_prog.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<__goscript_prog.Inst>(i)
		if ($.uint((((l1.tail & 1) >>> 0)), 32) == 0) {
			;(i$ as __goscript_prog.Inst).Out = l2.head
		} else {
			;(i$ as __goscript_prog.Inst).Arg = l2.head
		}
		return new patchList(true, l1.head, l2.tail)
	}

	public patch(p: __goscript_prog.Prog | $.VarRef<__goscript_prog.Prog> | null, val: number): void {
		const l = this;
		let head = l.head
		while (head != 0) {
			let i: __goscript_prog.Inst | $.VarRef<__goscript_prog.Inst> | null = $.indexRef($.pointerValue<__goscript_prog.Prog>(p).Inst!, $.uintShr(head, 1, 32))
			let i$: __goscript_prog.Inst = i == null ? $.pointerTarget<__goscript_prog.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<__goscript_prog.Inst>(i)
			if ($.uint((((head & 1) >>> 0)), 32) == 0) {
				head = (i$ as __goscript_prog.Inst).Out;
				;(i$ as __goscript_prog.Inst).Out = val
			} else {
				head = (i$ as __goscript_prog.Inst).Arg;
				;(i$ as __goscript_prog.Inst).Arg = val
			}
		}
	}

	static __typeInfo = $.registerStructType(
		"syntax.patchList",
		() => new patchList(),
		() => [{ name: "append", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.patchList" }] }, { name: "patch", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }],
		patchList,
		() => [{ name: "head", key: "head", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "tail", key: "tail", type: /* @__PURE__ */ $.basicType("uint32") }]
	)
}

export class frag {
	public declare i: number

	public declare out: patchList

	public declare nullable: boolean

	constructor(__goscriptValue?: boolean, i$?: number, out$?: patchList, nullable$?: boolean) {
		this.i = i$ ?? 0
		this.out = out$ ?? new patchList(true)
		this.nullable = nullable$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): frag {
		return new frag(true, this.i, this.out.clone(), this.nullable)
	}

	public __goscriptAssign(source: frag): this {
		this.i = source.i
		this.out.__goscriptAssign(source.out)
		this.nullable = source.nullable
		return this
	}

	static __typeInfo = $.registerStructType(
		"syntax.frag",
		() => new frag(),
		[],
		frag,
		() => [{ name: "i", key: "i", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "out", key: "out", type: "syntax.patchList" }, { name: "nullable", key: "nullable", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export class compiler {
	public declare p: __goscript_prog.Prog | $.VarRef<__goscript_prog.Prog> | null

	constructor(__goscriptValue?: boolean, p$?: __goscript_prog.Prog | $.VarRef<__goscript_prog.Prog> | null) {
		this.p = p$ ?? (null! as __goscript_prog.Prog | $.VarRef<__goscript_prog.Prog> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): compiler {
		return new compiler(true, this.p)
	}

	public __goscriptAssign(source: compiler): this {
		this.p = source.p
		return this
	}

	public alt(f1: frag, f2: frag, __goscriptBorrow?: boolean): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		const c$: compiler = c == null ? $.pointerTarget<compiler>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<compiler>(c)
		// alt of failure is other
		if (f1.i == 0) {
			return (__goscriptBorrow === true ? f2 : (f2).clone())
		}
		if (f2.i == 0) {
			return (f1).clone()
		}

		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(0) : compiler.prototype.inst.call(c, 0))
		let i = $.indexRef($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst!, f.i)
		let i$: __goscript_prog.Inst = i == null ? $.pointerTarget<__goscript_prog.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<__goscript_prog.Inst>(i);
		;(i$ as __goscript_prog.Inst).Out = f1.i;
		;(i$ as __goscript_prog.Inst).Arg = f2.i
		f.out.__goscriptAssign(f1.out.append((c$ as compiler).p, f2.out))
		f.nullable = f1.nullable || f2.nullable
		return f
	}

	public cap(arg: number): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		const c$: compiler = c == null ? $.pointerTarget<compiler>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<compiler>(c)
		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(2) : compiler.prototype.inst.call(c, 2))
		f.out.__goscriptAssign(makePatchList($.uint(((f.i << 1) >>> 0), 32)))
		$.plainSliceIndex($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst!, f.i).Arg = arg

		if ($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).NumCap < (arg + 1)) {
			$.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).NumCap = arg + 1
		}
		return f
	}

	public cat(f1: frag, f2: frag): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		// concat of failure is failure
		if ((f1.i == 0) || (f2.i == 0)) {
			return new frag(true)
		}

		// TODO: elide nop

		f1.out.patch($.pointerValue<compiler>(c).p, f2.i)
		return new frag(true, f1.i, (f2.out).clone(), f1.nullable && f2.nullable)
	}

	public compile(re: __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		const re$: __goscript_regexp.Regexp = re == null ? $.pointerTarget<__goscript_regexp.Regexp>(re) : (re as any).__isVarRef === true ? (re as any).value : (re as any).__goValue === undefined ? (re as any) : $.pointerTarget<__goscript_regexp.Regexp>(re)
		switch ((re$ as __goscript_regexp.Regexp).Op) {
			case 1:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).fail() : compiler.prototype.fail.call(c))
				break
			}
			case 2:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).nop() : compiler.prototype.nop.call(c))
				break
			}
			case 3:
			{
				if ($.sliceLen((re$ as __goscript_regexp.Regexp).Rune) == 0) {
					return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).nop() : compiler.prototype.nop.call(c))
				}
				let f: frag = new frag(true)
				for (let __goscriptRangeTarget0 = (re$ as __goscript_regexp.Regexp).Rune, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), j = 0; j < __goscriptRangeWindow0.length; j++) {
					let f1 = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).rune($.goSlice((re$ as __goscript_regexp.Regexp).Rune, j, j + 1), (re$ as __goscript_regexp.Regexp).Flags) : compiler.prototype.rune.call(c, $.goSlice((re$ as __goscript_regexp.Regexp).Rune, j, j + 1), (re$ as __goscript_regexp.Regexp).Flags))
					if (j == 0) {
						f = f.__goscriptAssign(f1)
					} else {
						f = f.__goscriptAssign((c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).cat(f, f1) : compiler.prototype.cat.call(c, f, f1)))
					}
				}
				return f
				break
			}
			case 4:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).rune((re$ as __goscript_regexp.Regexp).Rune, (re$ as __goscript_regexp.Regexp).Flags) : compiler.prototype.rune.call(c, (re$ as __goscript_regexp.Regexp).Rune, (re$ as __goscript_regexp.Regexp).Flags))
				break
			}
			case 5:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).rune(anyRuneNotNL, 0) : compiler.prototype.rune.call(c, anyRuneNotNL, 0))
				break
			}
			case 6:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).rune(anyRune, 0) : compiler.prototype.rune.call(c, anyRune, 0))
				break
			}
			case 7:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).empty(1) : compiler.prototype.empty.call(c, 1))
				break
			}
			case 8:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).empty(2) : compiler.prototype.empty.call(c, 2))
				break
			}
			case 9:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).empty(4) : compiler.prototype.empty.call(c, 4))
				break
			}
			case 10:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).empty(8) : compiler.prototype.empty.call(c, 8))
				break
			}
			case 11:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).empty(16) : compiler.prototype.empty.call(c, 16))
				break
			}
			case 12:
			{
				return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).empty(32) : compiler.prototype.empty.call(c, 32))
				break
			}
			case 13:
			{
				let bra = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).cap($.uint($.intShl((re$ as __goscript_regexp.Regexp).Cap, 1), 32)) : compiler.prototype.cap.call(c, $.uint($.intShl((re$ as __goscript_regexp.Regexp).Cap, 1), 32)))
				let sub = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile($.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0)) : compiler.prototype.compile.call(c, $.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0)))
				let ket = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).cap($.uint($.intOr(($.intShl((re$ as __goscript_regexp.Regexp).Cap, 1)), 1), 32)) : compiler.prototype.cap.call(c, $.uint($.intOr(($.intShl((re$ as __goscript_regexp.Regexp).Cap, 1)), 1), 32)))
				return compiler.prototype.cat.call(c, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).cat(bra, sub) : compiler.prototype.cat.call(c, bra, sub)), ket)
				break
			}
			case 14:
			{
				return compiler.prototype.star.call(c, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile($.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0)) : compiler.prototype.compile.call(c, $.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0))), $.uint(((re$ as __goscript_regexp.Regexp).Flags & 32), 16) != 0)
				break
			}
			case 15:
			{
				return compiler.prototype.plus.call(c, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile($.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0)) : compiler.prototype.compile.call(c, $.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0))), $.uint(((re$ as __goscript_regexp.Regexp).Flags & 32), 16) != 0)
				break
			}
			case 16:
			{
				return compiler.prototype.quest.call(c, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile($.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0)) : compiler.prototype.compile.call(c, $.plainSliceIndex((re$ as __goscript_regexp.Regexp).Sub!, 0))), $.uint(((re$ as __goscript_regexp.Regexp).Flags & 32), 16) != 0)
				break
			}
			case 18:
			{
				if ($.sliceLen((re$ as __goscript_regexp.Regexp).Sub) == 0) {
					return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).nop() : compiler.prototype.nop.call(c))
				}
				let f: frag = new frag(true)
				for (let __goscriptRangeTarget1 = (re$ as __goscript_regexp.Regexp).Sub, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
					let sub = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null)
					if (i == 0) {
						f = f.__goscriptAssign((c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile(sub) : compiler.prototype.compile.call(c, sub)))
					} else {
						f = f.__goscriptAssign(compiler.prototype.cat.call(c, f, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile(sub) : compiler.prototype.compile.call(c, sub))))
					}
				}
				return f
				break
			}
			case 19:
			{
				let f: frag = new frag(true)
				for (let __goscriptRangeTarget2 = (re$ as __goscript_regexp.Regexp).Sub, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
					let sub = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null)
					f = f.__goscriptAssign(compiler.prototype.alt.call(c, f, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).compile(sub) : compiler.prototype.compile.call(c, sub))))
				}
				return f
				break
			}
		}
		$.panic("regexp: unhandled case in compile")
		throw new globalThis.Error("goscript: unreachable return")
	}

	public empty(op: __goscript_prog.EmptyOp): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(3) : compiler.prototype.inst.call(c, 3))
		$.plainSliceIndex($.pointerValue<__goscript_prog.Prog>($.pointerValue<compiler>(c).p).Inst!, f.i).Arg = op
		f.out.__goscriptAssign(makePatchList($.uint(((f.i << 1) >>> 0), 32)))
		return f
	}

	public fail(): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		return new frag(true)
	}

	public init(): void {
		const c: compiler | $.VarRef<compiler> | null = this;
		const c$: compiler = c == null ? $.pointerTarget<compiler>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<compiler>(c);
		;(c$ as compiler).p = new __goscript_prog.Prog()
		$.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).NumCap = 2
		void (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(5) : compiler.prototype.inst.call(c, 5))
	}

	public inst(op: __goscript_prog.InstOp): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		const c$: compiler = c == null ? $.pointerTarget<compiler>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<compiler>(c)
		// TODO: impose length limit
		let f = new frag(true, $.uint($.sliceLen($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst), 32), undefined, true)
		$.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst = $.appendOne($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst, new __goscript_prog.Inst(true, op))
		return f
	}

	public loop(f1: frag, nongreedy: boolean): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		const c$: compiler = c == null ? $.pointerTarget<compiler>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<compiler>(c)
		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(0) : compiler.prototype.inst.call(c, 0))
		let i = $.indexRef($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst!, f.i)
		let i$: __goscript_prog.Inst = i == null ? $.pointerTarget<__goscript_prog.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<__goscript_prog.Inst>(i)
		if (nongreedy) {
			;(i$ as __goscript_prog.Inst).Arg = f1.i
			f.out.__goscriptAssign(makePatchList($.uint(((f.i << 1) >>> 0), 32)))
		} else {
			;(i$ as __goscript_prog.Inst).Out = f1.i
			f.out.__goscriptAssign(makePatchList($.uint((((((f.i << 1) >>> 0)) | 1) >>> 0), 32)))
		}
		f1.out.patch((c$ as compiler).p, f.i)
		return f
	}

	public nop(): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(6) : compiler.prototype.inst.call(c, 6))
		f.out.__goscriptAssign(makePatchList($.uint(((f.i << 1) >>> 0), 32)))
		return f
	}

	public plus(f1: frag, nongreedy: boolean): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		return new frag(true, f1.i, ((c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).loop(f1, nongreedy) : compiler.prototype.loop.call(c, f1, nongreedy)).out).clone(), f1.nullable)
	}

	public quest(f1: frag, nongreedy: boolean): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		const c$: compiler = c == null ? $.pointerTarget<compiler>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<compiler>(c)
		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(0) : compiler.prototype.inst.call(c, 0))
		let i = $.indexRef($.pointerValue<__goscript_prog.Prog>((c$ as compiler).p).Inst!, f.i)
		let i$: __goscript_prog.Inst = i == null ? $.pointerTarget<__goscript_prog.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<__goscript_prog.Inst>(i)
		if (nongreedy) {
			;(i$ as __goscript_prog.Inst).Arg = f1.i
			f.out.__goscriptAssign(makePatchList($.uint(((f.i << 1) >>> 0), 32)))
		} else {
			;(i$ as __goscript_prog.Inst).Out = f1.i
			f.out.__goscriptAssign(makePatchList($.uint((((((f.i << 1) >>> 0)) | 1) >>> 0), 32)))
		}
		f.out.__goscriptAssign(f.out.append((c$ as compiler).p, f1.out))
		return f
	}

	public rune(r: $.Slice<number>, flags: __goscript_parse.Flags): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		let f = (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).inst(7) : compiler.prototype.inst.call(c, 7))
		f.nullable = false
		let i = $.indexRef($.pointerValue<__goscript_prog.Prog>($.pointerValue<compiler>(c).p).Inst!, f.i)
		let i$: __goscript_prog.Inst = i == null ? $.pointerTarget<__goscript_prog.Inst>(i) : (i as any).__isVarRef === true ? (i as any).value : (i as any).__goValue === undefined ? (i as any) : $.pointerTarget<__goscript_prog.Inst>(i);
		;(i$ as __goscript_prog.Inst).Rune = r
		flags &= 1
		if (($.sliceLen(r) != 1) || (unicode.SimpleFold($.typedSliceIndex(r!, 0)) == $.typedSliceIndex(r!, 0))) {
			// and sometimes not even that
			flags = flags & ~(1)
		}
		;(i$ as __goscript_prog.Inst).Arg = flags
		f.out.__goscriptAssign(makePatchList($.uint(((f.i << 1) >>> 0), 32)))

		// Special cases for exec machine.
		switch ((true as boolean)) {
			case ($.uint((flags & 1), 16) == 0) && (($.sliceLen(r) == 1) || (($.sliceLen(r) == 2) && ($.typedSliceIndex(r!, 0) == $.typedSliceIndex(r!, 1)))):
			{
				;(i$ as __goscript_prog.Inst).Op = 8
				break
			}
			case (($.sliceLen(r) == 2) && ($.typedSliceIndex(r!, 0) == 0)) && ($.typedSliceIndex(r!, 1) == 1114111):
			{
				;(i$ as __goscript_prog.Inst).Op = 9
				break
			}
			case (((($.sliceLen(r) == 4) && ($.typedSliceIndex(r!, 0) == 0)) && ($.typedSliceIndex(r!, 1) == 9)) && ($.typedSliceIndex(r!, 2) == 11)) && ($.typedSliceIndex(r!, 3) == 1114111):
			{
				;(i$ as __goscript_prog.Inst).Op = 10
				break
			}
		}

		return f
	}

	public star(f1: frag, nongreedy: boolean): frag {
		const c: compiler | $.VarRef<compiler> | null = this;
		if (f1.nullable) {
			// Use (f1+)? to get priority match order correct.
			// See golang.org/issue/46123.
			return compiler.prototype.quest.call(c, (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).plus(f1, nongreedy) : compiler.prototype.plus.call(c, f1, nongreedy)), nongreedy)
		}
		return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as compiler).loop(f1, nongreedy) : compiler.prototype.loop.call(c, f1, nongreedy))
	}

	static __typeInfo = $.registerStructType(
		"syntax.compiler",
		() => new compiler(),
		() => [{ name: "alt", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "cap", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "cat", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "compile", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "empty", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "fail", args: [], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "init", args: [], returns: [], pointerReceiver: true }, { name: "inst", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "loop", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "nop", args: [], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "plus", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "quest", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "rune", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }, { name: "star", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "syntax.frag" }], pointerReceiver: true }],
		compiler,
		() => [{ name: "p", key: "p", type: /* @__PURE__ */ $.pointerType("syntax.Prog") }]
	)
}

export function makePatchList(n: number): patchList {
	return new patchList(true, n, n)
}

export function Compile(re: __goscript_regexp.Regexp | $.VarRef<__goscript_regexp.Regexp> | null): [__goscript_prog.Prog | $.VarRef<__goscript_prog.Prog> | null, $.GoError] {
	let c: $.VarRef<compiler> = $.varRef(new compiler(true))
	c.value.init()
	let f = c.value.compile(re)
	f.out.patch(c.value.p, c.value.inst(4).i)
	$.pointerValue<__goscript_prog.Prog>(c.value.p).Start = f.i
	return [c.value.p, null]
}

export let anyRuneNotNL: $.Slice<number> = ($.typedSliceOf(Int32Array, [0, 9, 11, 1114111]) as $.Slice<number>)

export function __goscript_set_anyRuneNotNL(__goscriptValue: $.Slice<number>): void {
	anyRuneNotNL = __goscriptValue
}

export let anyRune: $.Slice<number> = ($.typedSliceOf(Int32Array, [0, 1114111]) as $.Slice<number>)

export function __goscript_set_anyRune(__goscriptValue: $.Slice<number>): void {
	anyRune = __goscriptValue
}
