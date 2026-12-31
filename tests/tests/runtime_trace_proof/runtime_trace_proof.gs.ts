// Generated file based on runtime_trace_proof.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as trace from "@goscript/runtime/trace/index.js"
import type * as io from "@goscript/io/index.js"

export class byteSink {
	public declare data: $.Slice<number>

	constructor(__goscriptValue?: boolean, data$?: $.Slice<number>) {
		this.data = data$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): byteSink {
		return new byteSink(true, this.data)
	}

	public __goscriptAssign(source: byteSink): this {
		this.data = source.data
		return this
	}

	public Write(p: $.Slice<number>): [number, $.GoError] {
		const s: byteSink | $.VarRef<byteSink> | null = this;
		const s$: byteSink = s == null ? $.pointerTarget<byteSink>(s) : (s as any).__isVarRef === true ? (s as any).value : (s as any).__goValue === undefined ? (s as any) : $.pointerTarget<byteSink>(s);
		;(s$ as byteSink).data = $.appendSlice((s$ as byteSink).data, p, $.byteSliceHint)
		return [$.sliceLen(p), null]
	}

	static __typeInfo = $.registerStructType(
		"main.byteSink",
		() => new byteSink(),
		() => [{ name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }],
		byteSink,
		() => [{ name: "data", key: "data", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")) }]
	)
}

export const hexDigits: string = "0123456789abcdef"

export function toHex(b: $.Slice<number>): string {
	let out = $.makeSlice<number>($.sliceLen(b) * 2, undefined, "byte")
	for (let __goscriptRangeTarget0 = b, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __goscriptSliceWindow0 = $.sliceRange(out), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let c = $.uint((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as number), 8);
		;(__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i * 2)] = $.indexByteString("\x30\x31\x32\x33\x34\x35\x36\x37\x38\x39\x61\x62\x63\x64\x65\x66", $.uintShr(c, 4, 8));
		;(__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, (i * 2) + 1)] = $.indexByteString("\x30\x31\x32\x33\x34\x35\x36\x37\x38\x39\x61\x62\x63\x64\x65\x66", c & 0x0f)
	}
	return $.bytesToString(out)
}

export async function main(): globalThis.Promise<void> {
	using __defer = new $.DisposableStack()
	let fr = trace.NewFlightRecorder($.markAsStructValue(new trace.FlightRecorderConfig({MaxBytes: 1048576n})))
	{
		let err = (fr !== null && (fr as any).__isVarRef !== true && (fr as any).__goValue === undefined ? ((fr as any) as trace.FlightRecorder).Start() : trace.FlightRecorder.prototype.Start.call($.pointerValue<trace.FlightRecorder>(fr)))
		if (err != null) {
			fmt.Println("ERROR:" + (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	__defer.defer(() => { (fr !== null && (fr as any).__isVarRef !== true && (fr as any).__goValue === undefined ? ((fr as any) as trace.FlightRecorder).Stop() : trace.FlightRecorder.prototype.Stop.call($.pointerValue<trace.FlightRecorder>(fr))) })
	let sink = new byteSink()
	{
		let err = trace.Start($.pointerValueOrNil($.interfaceValue<io.Writer | null>(sink, "*main.byteSink", /* @__PURE__ */ $.pointerType("main.byteSink")))!)
		if (err != null) {
			fmt.Println("ERROR:" + (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}

	let __goscriptTuple0: any = trace.NewTask($.pointerValueOrNil(context.Background())!, "proof-task")
	let ctx: context.Context | null = __goscriptTuple0[0]
	let task: trace.Task | $.VarRef<trace.Task> | null = __goscriptTuple0[1]
	await trace.WithRegion($.pointerValueOrNil(ctx)!, "proof-region", $.functionValue(() => {
		trace.Log($.pointerValueOrNil(ctx)!, "proof-key", "proof-value")
	}, __goscriptStatic0()))
	void (task !== null && (task as any).__isVarRef !== true && (task as any).__goValue === undefined ? ((task as any) as trace.Task).End() : trace.Task.prototype.End.call($.pointerValue<trace.Task>(task)))

	trace.Stop()

	let snapshot = new byteSink()
	let snapshot$: byteSink = snapshot == null ? $.pointerTarget<byteSink>(snapshot) : (snapshot as any).__isVarRef === true ? (snapshot as any).value : (snapshot as any).__goValue === undefined ? (snapshot as any) : $.pointerTarget<byteSink>(snapshot)
	let [n, err] = await trace.FlightRecorder.prototype.WriteTo.call($.pointerValue<trace.FlightRecorder>(fr), $.pointerValueOrNil($.interfaceValue<io.Writer | null>(snapshot, "*main.byteSink", /* @__PURE__ */ $.pointerType("main.byteSink")))!)
	if ((err != null) || (n != $.int64($.sliceLen((snapshot$ as byteSink).data)))) {
		fmt.Println("ERROR: invalid snapshot", $.basicInterfaceValue(n, "int64"), (err as any))
		return
	}
	fmt.Println(toHex($.pointerValue<byteSink>(sink).data))
	fmt.Println(toHex((snapshot$ as byteSink).data))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
