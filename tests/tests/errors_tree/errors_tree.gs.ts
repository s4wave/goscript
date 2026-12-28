// Generated file based on errors_tree.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as fs from "@goscript/io/fs/index.js"
import * as runtime from "@goscript/runtime/index.js"
import "@goscript/io/index.js"
import "@goscript/runtime/index.js"

export type slE = $.Slice<number>

$.registerNamedType("main.slE", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

$.registerNamedValueType(
	"main.slE",
	{Error: (receiver: any) => (slE_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.slE",
	{Error: (receiver: any) => (slE_Error as any)($.pointerValue(receiver))},
	[$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class myE {
	public declare s: string

	constructor(__goscriptValue?: boolean, s$?: string) {
		this.s = s$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): myE {
		return new myE(true, this.s)
	}

	public __goscriptAssign(source: myE): this {
		this.s = source.s
		return this
	}

	public As(t: any): boolean {
		const e: myE | $.VarRef<myE> | null = this;
		let __goscriptTuple0: any = $.typeAssertTuple<$.VarRef<fs.PathError | $.VarRef<fs.PathError> | null> | null>(t, /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("fs.PathError")))
		let p: $.VarRef<fs.PathError | $.VarRef<fs.PathError> | null> | null = __goscriptTuple0[0]
		let ok: boolean = __goscriptTuple0[1]
		if (ok) {
			p!.value = new fs.PathError({Op: "x"})
		}
		return ok
	}

	public Error(): string {
		const e: myE | $.VarRef<myE> | null = this;
		return $.pointerValue<myE>(e).s
	}

	public Is(t: $.GoError): boolean {
		const e: myE | $.VarRef<myE> | null = this;
		return $.comparableEqual(t, io.EOF)
	}

	static __typeInfo = $.registerStructType(
		"main.myE",
		() => new myE(),
		() => [{ name: "As", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Is", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		myE,
		() => [{ name: "s", key: "s", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class valE {
	public declare c: number

	constructor(__goscriptValue?: boolean, c$?: number) {
		this.c = c$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): valE {
		return new valE(true, this.c)
	}

	public __goscriptAssign(source: valE): this {
		this.c = source.c
		return this
	}

	public Error(): string {
		const v = this;
		return (fmt.Sprint("v", $.basicInterfaceValue(v.c, "int")) as string)
	}

	static __typeInfo = $.registerStructType(
		"main.valE",
		() => new valE(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }],
		valE,
		() => [{ name: "c", key: "c", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class wrapped {
	public declare msg: string

	public declare err: $.GoError

	constructor(__goscriptValue?: boolean, msg$?: string, err$?: $.GoError) {
		this.msg = msg$ ?? ""
		this.err = err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): wrapped {
		return new wrapped(true, this.msg, this.err)
	}

	public __goscriptAssign(source: wrapped): this {
		this.msg = source.msg
		this.err = $.assignFieldValue(this.err, source.err)
		return this
	}

	public Error(): string {
		const e = this;
		return e.msg
	}

	public Unwrap(): $.GoError {
		const e = this;
		return e.err
	}

	static __typeInfo = $.registerStructType(
		"main.wrapped",
		() => new wrapped(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Unwrap", args: [], returns: [{ type: "error" }] }],
		wrapped,
		() => [{ name: "msg", key: "msg", type: /* @__PURE__ */ $.basicType("string") }, { name: "err", key: "err", type: "error" }]
	)
}

export function _try(name: string, f: (() => void) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			let r = $.recover()
			if (r == null) {
				return
			}
			let [, ok] = $.typeAssertTuple<runtime.Error | null>(r, "runtime.Error")
			fmt.Println(name, "PANIC", ok, r)
		})() })
		f!()
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export function slE_Error(recv: slE): string {
	return "sl"
}

export async function testErrors(): globalThis.Promise<void> {
	let a = errors.New("a")
	let b = errors.New("a")
	fmt.Println($.comparableEqual(a, b), errors.Is($.pointerValueOrNil(a)!, $.pointerValueOrNil(b)!), errors.Is(null!, null!), errors.Is($.pointerValueOrNil(a)!, null!), errors.Is(null!, $.pointerValueOrNil(a)!))
	let j = errors.Join($.pointerValueOrNil(a)!, null!, $.pointerValueOrNil(fmt.Errorf("w %w", (io.EOF as any)))!)
	fmt.Printf("%q %t %t\n", (__goscriptAwait = (j !== null && (j as any).__isVarRef !== true && ((j as any).__goValue === undefined || (j as any).__goType?.charCodeAt(0) !== 42) ? (j as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(j)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), errors.Is($.pointerValueOrNil(j)!, $.pointerValueOrNil(io.EOF)!), errors.Is($.pointerValueOrNil(j)!, $.pointerValueOrNil(a)!))
	fmt.Println(errors.Join() == null, errors.Join(null!, null!) == null, (errors.Unwrap($.pointerValueOrNil(j)!) as any))
	let [u, ok] = $.typeAssertTuple<any>(j, __goscriptStatic0())
	fmt.Println(ok)
	if (ok) {
		fmt.Println($.basicInterfaceValue($.sliceLen(((__goscriptAwait = (u !== null && (u as any).__isVarRef !== true && ((u as any).__goValue === undefined || (u as any).__goType?.charCodeAt(0) !== 42) ? (u as any) : $.pointerValue<any>(u)).Unwrap(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<$.GoError>)), "int"), $.comparableEqual($.plainSliceIndex(((__goscriptAwait = (u !== null && (u as any).__isVarRef !== true && ((u as any).__goValue === undefined || (u as any).__goType?.charCodeAt(0) !== 42) ? (u as any) : $.pointerValue<any>(u)).Unwrap(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Slice<$.GoError>)!, 0), a))
	}
	let w = fmt.Errorf("x: %w", $.interfaceValue(new myE(false, "m"), "*main.myE", /* @__PURE__ */ $.pointerType("main.myE")))
	let me: $.VarRef<myE | $.VarRef<myE> | null> = $.varRef(null! as myE | $.VarRef<myE> | null)
	fmt.Println(errors.As($.pointerValueOrNil(w)!, $.interfaceValue(me, "**main.myE", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.myE")))), $.interfaceValue(me.value, "*main.myE", /* @__PURE__ */ $.pointerType("main.myE")), errors.Is($.pointerValueOrNil(w)!, $.pointerValueOrNil(io.EOF)!), (errors.Unwrap($.pointerValueOrNil(errors.Unwrap($.pointerValueOrNil(w)!))!) as any))
	let pe: $.VarRef<fs.PathError | $.VarRef<fs.PathError> | null> = $.varRef(null! as fs.PathError | $.VarRef<fs.PathError> | null)
	fmt.Println(errors.As($.pointerValueOrNil(w)!, $.interfaceValue(pe, "**fs.PathError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("fs.PathError")))), $.pointerValue<fs.PathError>(pe.value).Op)
	let v: $.VarRef<valE> = $.varRef(new valE(true))
	fmt.Println(errors.As($.pointerValueOrNil(fmt.Errorf("%w", $.structInterfaceValue(new valE(true, 3), "main.valE", "main.valE")))!, $.interfaceValue(v, "*main.valE", /* @__PURE__ */ $.pointerType("main.valE"))), $.basicInterfaceValue(v.value.c, "int"), errors.Is($.pointerValueOrNil(fmt.Errorf("%w", $.structInterfaceValue(new valE(true, 3), "main.valE", "main.valE")))!, $.structInterfaceValue<$.GoError>(new valE(true, 3), "main.valE", "main.valE")!), errors.Is($.structInterfaceValue<$.GoError>(new valE(true, 3), "main.valE", "main.valE")!, $.structInterfaceValue<$.GoError>(new valE(true, 4), "main.valE", "main.valE")!))
	let ie: $.VarRef<any> = $.varRef(null! as any)
	fmt.Println(errors.As($.pointerValueOrNil(w)!, $.interfaceValue(ie, "*interface{Is(error) bool}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [$.methodSignature("Is", ["error"], [/* @__PURE__ */ $.basicType("bool")])] }))), ie.value != null)
	fmt.Println(errors.Is($.pointerValueOrNil($.namedValueInterfaceValue<$.GoError>($.arrayToSlice<number>([1]), "main.slE", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))!, $.pointerValueOrNil($.namedValueInterfaceValue<$.GoError>($.arrayToSlice<number>([1]), "main.slE", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))!))
	_try("asnil", $.functionValue(() => {
		errors.As($.pointerValueOrNil(a)!, null)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("asnonptr", $.functionValue(() => {
		errors.As($.pointerValueOrNil(a)!, $.basicInterfaceValue(5, "int"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("asnilptr", $.functionValue(() => {
		let p: $.VarRef<myE | $.VarRef<myE> | null> | null = null! as $.VarRef<myE | $.VarRef<myE> | null> | null
		errors.As($.pointerValueOrNil(a)!, $.interfaceValue(p, "**main.myE", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("main.myE"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	_try("asbad", $.functionValue(() => {
		let s = $.varRef("")
		errors.As($.pointerValueOrNil(a)!, $.interfaceValue(s, "*string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("string"))))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	fmt.Println(errors.As(null!, $.basicInterfaceValue(5, "int")))
	let __goscriptTuple1: any = errors.AsType(__goscriptStatic4(), $.pointerValueOrNil(w)!)
	let q: myE | $.VarRef<myE> | null = (__goscriptTuple1[0] as myE | $.VarRef<myE> | null)
	ok = __goscriptTuple1[1]
	fmt.Println($.interfaceValue(q, "*main.myE", /* @__PURE__ */ $.pointerType("main.myE")), ok)
	fmt.Printf("%T %v\n", (errors.ErrUnsupported as any), (errors.ErrUnsupported as any))
	fmt.Println(errors.Is($.pointerValueOrNil(fmt.Errorf("%w + %w", (a as any), (io.EOF as any)))!, $.pointerValueOrNil(io.EOF)!), (errors.Unwrap($.pointerValueOrNil(fmt.Errorf("%w + %w", (a as any), (io.EOF as any)))!) as any))
}

export function testTable(): void {
	let one = errors.New("1")
	let two = new wrapped(true, "2", one)
	for (let __goscriptRangeTarget0 = $.arrayToSlice<{"err": $.GoError, "want": $.GoError}>([$.anonymousStructValue({err: $.structInterfaceValue<$.GoError>((two).clone(), "main.wrapped", "main.wrapped"), want: one}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("err", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/errors_tree" }), /* @__PURE__ */ $.structField("want", "error", [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/errors_tree" })] }), $.anonymousStructValue({err: $.structInterfaceValue<$.GoError>(new wrapped(true, "3", $.structInterfaceValue<$.GoError>((two).clone(), "main.wrapped", "main.wrapped")), "main.wrapped", "main.wrapped"), want: $.structInterfaceValue<$.GoError>((two).clone(), "main.wrapped", "main.wrapped")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("err", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/errors_tree" }), /* @__PURE__ */ $.structField("want", "error", [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/errors_tree" })] })]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let c = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as {"err": $.GoError, "want": $.GoError})))
		let __goscriptShadow0 = c
		let __goscriptShadow1 = $.markAsStructValue($.cloneStructValue(__goscriptShadow0))
		fmt.Println($.comparableEqual(errors.Unwrap($.pointerValueOrNil(__goscriptShadow1.err)!), __goscriptShadow1.want))
	}
	let j = errors.Join($.pointerValueOrNil(io.EOF)!)
	fmt.Printf("%T %v %t %q\n", (j as any), (j as any), $.comparableEqual(j, io.EOF), (j as any))
	fmt.Printf("%T %#v\n", (io.EOF as any), errors.Is($.pointerValueOrNil(j)!, $.pointerValueOrNil(io.EOF)!))
}

export async function main(): globalThis.Promise<void> {
	await testErrors()
	testTable()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Unwrap", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.sliceType("error") }] }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Error: (receiver: any) => (slE_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.slE"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, E: { type: /* @__PURE__ */ $.pointerType("main.myE"), zero: () => null, methods: {As: (receiver: any, ...args: any[]) => (myE.prototype.As as any).call($.pointerValueOrNil(receiver), ...$.stripGenericTypeArgs(args)), Error: (receiver: any) => (myE.prototype.Error as any).call($.pointerValueOrNil(receiver)), Is: (receiver: any, ...args: any[]) => (myE.prototype.Is as any).call($.pointerValueOrNil(receiver), ...$.stripGenericTypeArgs(args))} }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
