// Generated file based on anonymous_struct_embedded_interface.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as io from "@goscript/io/index.js"
import * as strings from "@goscript/strings/index.js"

export type labeler = {
	Label(): string
}

$.registerInterfaceType(
	"main.labeler",
	null,
	() => [{ name: "Label", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

export type label = string

$.registerNamedValueType(
	"main.label",
	{Label: (receiver: any) => (label_Label as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Label", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.label",
	{Label: (receiver: any) => (label_Label as any)($.pointerValue(receiver))},
	[$.methodSignature("Label", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class closer {
	public declare name: string

	constructor(__goscriptValue?: boolean, name$?: string) {
		this.name = name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): closer {
		return new closer(true, this.name)
	}

	public __goscriptAssign(source: closer): this {
		this.name = source.name
		return this
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const c: closer | $.VarRef<closer> | null = this;
		await $.println("close:", $.pointerValue<closer>(c).name)
		return null
	}

	static __typeInfo = $.registerStructType(
		"main.closer",
		() => new closer(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		closer,
		() => [{ name: "name", key: "name", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export class counter {
	public declare n: number

	constructor(__goscriptValue?: boolean, n$?: number) {
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): counter {
		return new counter(true, this.n)
	}

	public __goscriptAssign(source: counter): this {
		this.n = source.n
		return this
	}

	public Bump(): void {
		const c: counter | $.VarRef<counter> | null = this;
		const c$: counter = c == null ? $.pointerTarget<counter>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<counter>(c);
		;(c$ as counter).n++
	}

	public Count(): number {
		const c = this;
		return c.n
	}

	static __typeInfo = $.registerStructType(
		"main.counter",
		() => new counter(),
		() => [{ name: "Bump", args: [], returns: [], pointerReceiver: true }, { name: "Count", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }],
		counter,
		() => [{ name: "n", key: "n", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class closerBox {
	public declare Closer: io.Closer | null

	constructor(__goscriptValue?: boolean, Closer$?: io.Closer | null) {
		this.Closer = Closer$ ?? (null! as io.Closer | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): closerBox {
		return new closerBox(true, this.Closer)
	}

	public __goscriptAssign(source: closerBox): this {
		this.Closer = $.assignFieldValue(this.Closer, source.Closer)
		return this
	}

	public async Close(): globalThis.Promise<any> {
		return await $.pointerValue<Exclude<io.Closer | null, null>>(this.Closer).Close()
	}

	static __typeInfo = $.registerStructType(
		"main.closerBox",
		() => new closerBox(),
		() => [{ name: "Close", args: [], returns: [{ type: "error" }] }],
		closerBox,
		() => [{ name: "Closer", key: "Closer", type: __goscriptStatic1(), anonymous: true }]
	)
}

export class holder {
	public declare rc: {"Reader": io.Reader | null, "Closer": io.Closer | null}

	constructor(__goscriptValue?: boolean, rc$?: {"Reader": io.Reader | null, "Closer": io.Closer | null}) {
		this.rc = rc$ ?? $.anonymousStructValue({"Reader": null, "Closer": null}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, $.markAsStructValue($.cloneStructValue(this.rc)))
	}

	public __goscriptAssign(source: holder): this {
		$.assignStruct(this.rc, source.rc)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [{ name: "rc", key: "rc", type: { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] } }]
	)
}

export function label_Label(l: label): string {
	return l
}

export async function consume(rc: io.ReadCloser | null): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => __receiver.Close())((rc !== null && (rc as any).__isVarRef !== true && ((rc as any).__goValue === undefined || (rc as any).__goType?.charCodeAt(0) !== 42) ? (rc as Exclude<io.ReadCloser, null>) : $.pointerValue<Exclude<io.ReadCloser, null>>(rc))), __goscriptStatic0(), "io.Closer.Close-fm")
	__defer.defer(async () => { await __goscriptDeferCallee0() })
	let __goscriptTuple0: any = await io.ReadAll($.pointerValueOrNil((rc as io.Reader | null))!)
	let b: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	await $.println("read:", $.bytesToString(b), err == null)
}

export function newWriteCloser(w: io.Writer | null, c: io.Closer | null): io.WriteCloser | null {
	return $.interfaceValue<io.WriteCloser | null>($.varRef($.anonymousStructValue({Writer: w, Closer: c}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Writer", $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Writer", "io.Writer", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })), "*struct{io.Writer; io.Closer}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Writer", $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Writer", "io.Writer", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] }))
}

export async function useDeferred(v: {"Reader": io.Reader | null, "Closer": io.Closer | null}): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => __receiver.Close())($.pointerValue<Exclude<io.Closer, null>>(v.Closer)), __goscriptStatic0(), "io.Closer.Close-fm")
	__defer.defer(async () => { await __goscriptDeferCallee1() })
	await $.println("deferred body")
}

export async function main(): globalThis.Promise<void> {
	let v = $.anonymousStructValue({Reader: $.interfaceValue<io.Reader | null>(strings.NewReader("hi"), "*strings.Reader", __goscriptStatic2()), Closer: $.interfaceValue<io.Closer | null>(new closer(false, "v"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })
	await $.println("direct:", await $.pointerValue<Exclude<io.Closer, null>>(v.Closer).Close() == null)
	await consume($.interfaceValue<io.ReadCloser | null>($.markAsStructValue($.cloneStructValue(v)), "struct{io.Reader; io.Closer}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] }))
	await useDeferred(v)

	let p = $.varRef($.anonymousStructValue({Reader: $.interfaceValue<io.Reader | null>(strings.NewReader("ptr"), "*strings.Reader", __goscriptStatic2()), Closer: $.interfaceValue<io.Closer | null>(new closer(false, "p"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] }))
	await consume($.interfaceValue<io.ReadCloser | null>(p, "*struct{io.Reader; io.Closer}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })))
	await $.pointerValue<Exclude<io.Closer, null>>($.pointerValue<{"Reader": io.Reader | null, "Closer": io.Closer | null}>(p).Closer).Close()

	let sb = $.varRef($.markAsStructValue(new strings.Builder()))
	let wc = newWriteCloser($.interfaceValue<io.Writer | null>(sb, "*strings.Builder", __goscriptStatic3()), $.interfaceValue<io.Closer | null>(new closer(false, "wc"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer")))
	await io.WriteString($.pointerValueOrNil((wc as io.Writer | null))!, "written")
	await (wc !== null && (wc as any).__isVarRef !== true && ((wc as any).__goValue === undefined || (wc as any).__goType?.charCodeAt(0) !== 42) ? (wc as Exclude<io.WriteCloser, null>) : $.pointerValue<Exclude<io.WriteCloser, null>>(wc)).Close()
	await $.println("builder:", sb.value.String())

	let x: any = $.interfaceValue($.markAsStructValue($.cloneStructValue(v)), "struct{io.Reader; io.Closer}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })
	{
		let [c, ok] = $.typeAssertTuple<io.Closer | null>(x, "io.Closer")
		if (ok) {
			await $.println("assert closer:", await (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<io.Closer, null>) : $.pointerValue<Exclude<io.Closer, null>>(c)).Close() == null)
		}
	}
	let [, isWriter] = $.typeAssertTuple<io.Writer | null>(x, "io.Writer")
	await $.println("is writer:", isWriter)
	{
		let [rc, ok] = $.typeAssertTuple<io.ReadCloser | null>(x, "io.ReadCloser")
		if (ok) {
			await (rc !== null && (rc as any).__isVarRef !== true && ((rc as any).__goValue === undefined || (rc as any).__goType?.charCodeAt(0) !== 42) ? (rc as Exclude<io.ReadCloser, null>) : $.pointerValue<Exclude<io.ReadCloser, null>>(rc)).Close()
		}
	}
	let y: any = $.interfaceValue(p, "*struct{io.Reader; io.Closer}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] }))
	let [, ok] = $.typeAssertTuple<io.ReadCloser | null>(y, "io.ReadCloser")
	await $.println("ptr readcloser:", ok)

	let l = $.anonymousStructValue({labeler: __goscriptStatic7()}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("labeler", $.methodSignature("Label", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("labeler", "main.labeler", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true })] })
	let fn: (() => string | globalThis.Promise<string>) | null = $.functionValue(((__receiver) => () => __receiver.Label())($.pointerValue<Exclude<labeler, null>>(l.labeler)), __goscriptStatic8(), "main.labeler.Label-fm")
	await $.println("method value:", (fn!() as string))
	let lab: labeler | null = $.interfaceValue<labeler | null>($.markAsStructValue($.cloneStructValue(l)), "struct{main.labeler}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("labeler", $.methodSignature("Label", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("labeler", "main.labeler", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true })] })
	await $.println("labeler:", (__goscriptAwait = (lab !== null && (lab as any).__isVarRef !== true && ((lab as any).__goValue === undefined || (lab as any).__goType?.charCodeAt(0) !== 42) ? (lab as Exclude<labeler, null>) : $.pointerValue<Exclude<labeler, null>>(lab)).Label(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	let h: holder = new holder(true)
	h.rc.Closer = $.interfaceValue<io.Closer | null>(new closer(false, "field"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))
	await $.pointerValue<Exclude<io.Closer, null>>(h.rc.Closer).Close()

	let n = $.anonymousStructValue({In: ($.anonymousStructValue({"Closer": null}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"]))], fields: [/* @__PURE__ */ $.structField("Closer", "io.Closer", [0], 0, true, { anonymous: true })] }) as {"Closer": io.Closer | null})}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("In", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"]))], fields: [/* @__PURE__ */ $.structField("Closer", "io.Closer", [0], 0, true, { anonymous: true })] }, [0], 0, true)] })
	n.In.Closer = $.interfaceValue<io.Closer | null>(new closer(false, "nested"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))
	await $.pointerValue<Exclude<io.Closer, null>>(n.In.Closer).Close()
	let z: any = $.interfaceValue($.markAsStructValue($.cloneStructValue(n.In)), "struct{io.Closer}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"]))], fields: [/* @__PURE__ */ $.structField("Closer", "io.Closer", [0], 0, true, { anonymous: true })] })
	let __goscriptTuple1: any = $.typeAssertTuple<io.Closer | null>(z, "io.Closer")
	ok = __goscriptTuple1[1]
	await $.println("nested closer:", ok)

	let w = $.anonymousStructValue({closerBox: (new closerBox(true) as closerBox)}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("closerBox", $.methodSignature("Close", [], ["error"]))], fields: [/* @__PURE__ */ $.structField("closerBox", "main.closerBox", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true })] })
	w.closerBox.Closer = $.interfaceValue<io.Closer | null>(new closer(false, "wrapped"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))
	await $.pointerValue<Exclude<io.Closer, null>>(w.closerBox.Closer).Close()
	let __goscriptTuple2: any = $.typeAssertTuple<io.Closer | null>($.interfaceValue($.markAsStructValue($.cloneStructValue(w)), "struct{main.closerBox}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("closerBox", $.methodSignature("Close", [], ["error"]))], fields: [/* @__PURE__ */ $.structField("closerBox", "main.closerBox", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true })] }), "io.Closer")
	ok = __goscriptTuple2[1]
	await $.println("wrapped closer:", ok)

	let cp = $.markAsStructValue($.cloneStructValue(v))
	cp.Closer = $.interfaceValue<io.Closer | null>(new closer(false, "copy"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))
	await $.pointerValue<Exclude<io.Closer, null>>(cp.Closer).Close()
	await $.pointerValue<Exclude<io.Closer, null>>(v.Closer).Close()

	let s = $.varRef($.anonymousStructValue({counter: new counter(true, 1), Closer: $.interfaceValue<io.Closer | null>(new closer(false, "mixed"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer"))}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("counter", $.methodSignature("Bump", [], [], true)), $.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("counter", $.methodSignature("Count", [], [/* @__PURE__ */ $.basicType("int")]))], fields: [/* @__PURE__ */ $.structField("counter", "main.counter", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 8, true, { anonymous: true })] }))
	s.value.counter.Bump()
	await $.println("count:", s.value.counter.Count())
	let count: (() => number | globalThis.Promise<number>) | null = $.functionValue(((__receiver) => () => __receiver.Count())($.markAsStructValue($.cloneStructValue(s.value.counter))), __goscriptStatic9(), "main.counter.Count-fm")
	await $.println("count value:", (count!() as number))
	await $.pointerValue<Exclude<io.Closer, null>>(s.value.Closer).Close()
	let cnt: any = $.interfaceValue($.markAsStructValue($.cloneStructValue(s.value)), "struct{main.counter; io.Closer}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("counter", $.methodSignature("Bump", [], [], true)), $.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("counter", $.methodSignature("Count", [], [/* @__PURE__ */ $.basicType("int")]))], fields: [/* @__PURE__ */ $.structField("counter", "main.counter", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 8, true, { anonymous: true })] })
	await $.println("iface count:", (__goscriptAwait = (cnt !== null && (cnt as any).__isVarRef !== true && ((cnt as any).__goValue === undefined || (cnt as any).__goType?.charCodeAt(0) !== 42) ? (cnt as any) : $.pointerValue<any>(cnt)).Count(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	let __goscriptTuple3: any = $.typeAssertTuple<any>($.interfaceValue($.markAsStructValue($.cloneStructValue(s.value)), "struct{main.counter; io.Closer}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("counter", $.methodSignature("Bump", [], [], true)), $.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("counter", $.methodSignature("Count", [], [/* @__PURE__ */ $.basicType("int")]))], fields: [/* @__PURE__ */ $.structField("counter", "main.counter", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 8, true, { anonymous: true })] }), __goscriptStatic10())
	ok = __goscriptTuple3[1]
	await $.println("value has Bump:", ok)
	let __goscriptTuple4: any = $.typeAssertTuple<any>($.interfaceValue(s, "*struct{main.counter; io.Closer}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [$.promotedMethod("counter", $.methodSignature("Bump", [], [], true)), $.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("counter", $.methodSignature("Count", [], [/* @__PURE__ */ $.basicType("int")]))], fields: [/* @__PURE__ */ $.structField("counter", "main.counter", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 8, true, { anonymous: true })] })), __goscriptStatic10())
	ok = __goscriptTuple4[1]
	await $.println("pointer has Bump:", ok)

	let sh = $.anonymousStructValue({Closer: $.interfaceValue<io.Closer | null>(new closer(false, "shadow"), "*main.closer", /* @__PURE__ */ $.pointerType("main.closer")), name: "x"}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"]))], fields: [/* @__PURE__ */ $.structField("Closer", "io.Closer", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface" })] })
	await $.pointerValue<Exclude<io.Closer, null>>(sh.Closer).Close()

	let nilv: {"Reader": io.Reader | null, "Closer": io.Closer | null} = $.anonymousStructValue({"Reader": null, "Closer": null}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })
	await (async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				let r = $.recover(__goscriptPanic)
				await $.println("nil panicked:", r != null)
			})() })
			await $.pointerValue<Exclude<io.Closer, null>>(nilv.Closer).Close()
			await $.println("unreachable")
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	})()
	await (async () => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				let r = $.recover(__goscriptPanic)
				await $.println("nil iface panicked:", r != null)
			})() })
			let nc: io.Closer | null = $.interfaceValue<io.Closer | null>($.markAsStructValue($.cloneStructValue(nilv)), "struct{io.Reader; io.Closer}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Closer", $.methodSignature("Close", [], ["error"])), $.promotedMethod("Reader", $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]]))], fields: [/* @__PURE__ */ $.structField("Reader", "io.Reader", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Closer", "io.Closer", [1], 16, true, { anonymous: true })] })
			await (nc !== null && (nc as any).__isVarRef !== true && ((nc as any).__goValue === undefined || (nc as any).__goType?.charCodeAt(0) !== 42) ? (nc as Exclude<io.Closer, null>) : $.pointerValue<Exclude<io.Closer, null>>(nc)).Close()
			await $.println("unreachable")
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	})()

	let e = $.anonymousStructValue({error: errors.New("boom")}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("error", $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("error", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true })] })
	let err: $.GoError = $.interfaceValue<$.GoError>($.markAsStructValue($.cloneStructValue(e)), "struct{error}", { kind: $.TypeKind.Struct, methods: [$.promotedMethod("error", $.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]))], fields: [/* @__PURE__ */ $.structField("error", "error", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/anonymous_struct_embedded_interface", anonymous: true })] })
	await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("io.Closer", "io.Closer", () => [$.methodSignature("Close", [], ["error"])]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Builder"), "strings.Builder", () => [$.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({Label: (receiver: any) => (label_Label as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.basicType("string", "main.label"))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ([$.methodSignature("Label", [], [/* @__PURE__ */ $.basicType("string")])])
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.namedValueInterfaceValue<labeler | null>("lv", "main.label", __goscriptStatic4(), __goscriptStatic5(), __goscriptStatic6()))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("string")] } as $.FunctionTypeInfo))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Bump", args: [], returns: [] }] })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
