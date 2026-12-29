// Generated file based on reflect_try_send.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type Num = number

$.registerNamedValueType(
	"main.Num",
	{M: (receiver: any) => (Num_M as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*main.Num",
	{M: (receiver: any) => (Num_M as any)($.pointerValue(receiver))},
	[$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class S {
	public declare x: number

	constructor(__goscriptValue?: boolean, x$?: number) {
		this.x = x$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.x)
	}

	public __goscriptAssign(source: S): this {
		this.x = source.x
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [/* @__PURE__ */ $.structField("x", /* @__PURE__ */ $.basicType("int"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })]
	)
}

export class P {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true)
	}

	public __goscriptAssign(source: P): this {
		return this
	}

	public M(): string {
		return "P.M"
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		() => [$.methodSignature("M", [], [/* @__PURE__ */ $.basicType("string")], true)],
		P
	)
}

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			fmt.Println(name, "recover", $.recover())
		})() })
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export async function testSend(): globalThis.Promise<void> {
	let nilc: $.Channel<number> | null = null! as $.Channel<number> | null
	let full = $.makeChannel<number>(1, 0, "both")
	await $.chanSend(full, 1)
	let unb = $.makeChannel<number>(0, 0, "both")
	let ro = full
	let closed = $.makeChannel<number>(1, 0, "both")
	closed.close()
	for (let __goscriptRangeTarget1 = $.arrayToSlice<{"n": string, "c": any}>([$.anonymousStructValue({n: "nil", c: $.interfaceValue(nilc, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })] }), $.anonymousStructValue({n: "full", c: $.interfaceValue(full, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })] }), $.anonymousStructValue({n: "unb", c: $.interfaceValue(unb, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })] }), $.anonymousStructValue({n: "ro", c: $.namedValueInterfaceValue<any>(ro, "<-chan int", {}, /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "receive"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })] }), $.anonymousStructValue({n: "closed", c: $.interfaceValue(closed, "chan int", /* @__PURE__ */ $.channelType(/* @__PURE__ */ $.basicType("int"), "both"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })] }), $.anonymousStructValue({n: "int", c: $.basicInterfaceValue(3, "int")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("c", { kind: $.TypeKind.Interface, methods: [] }, [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" })] })]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let c = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as {"n": string, "c": any})))
		for (let __goscriptRangeTarget0 = $.arrayToSlice<{"n": string, "v": reflect.Value}>([$.anonymousStructValue({n: "ok", v: reflect.ValueOf($.basicInterfaceValue(3, "int"))}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("v", "reflect.Value", [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send", goSize: [24, 8] })] }), $.anonymousStructValue({n: "str", v: reflect.ValueOf("a")}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("v", "reflect.Value", [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send", goSize: [24, 8] })] }), $.anonymousStructValue({n: "zero", v: $.markAsStructValue(new reflect.Value())}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("v", "reflect.Value", [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send", goSize: [24, 8] })] }), $.anonymousStructValue({n: "ro", v: reflect.ValueOf($.structInterfaceValue(new S(true, 1), "main.S", "main.S")).Field(0)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send" }), /* @__PURE__ */ $.structField("v", "reflect.Value", [1], 16, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_try_send", goSize: [24, 8] })] })]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let x = $.markAsStructValue($.cloneStructValue((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as {"n": string, "v": reflect.Value})))
			await _try(c.n + " " + x.n, $.functionValue(async () => {
				fmt.Println(await reflect.ValueOf(c.c).TrySend(x.v))
			}, __goscriptStatic0()))
		}
	}
}

export function Num_M(recv: Num): string {
	return "Num.M"
}

export async function main(): globalThis.Promise<void> {
	await testSend()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
