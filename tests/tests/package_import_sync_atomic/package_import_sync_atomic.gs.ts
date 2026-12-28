// Generated file based on package_import_sync_atomic.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"

export class pointerNode {
	public declare value: string

	constructor(__goscriptValue?: boolean, value$?: string) {
		this.value = value$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): pointerNode {
		return new pointerNode(true, this.value)
	}

	public __goscriptAssign(source: pointerNode): this {
		this.value = source.value
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.pointerNode",
		() => new pointerNode(),
		[],
		pointerNode,
		() => [{ name: "value", key: "value", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export function makeAtomicCallback(): [(() => void) | null, $.GoError] {
	return [$.functionValue(async () => {
		await $.println("Pointer function callback called")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), null]
}

export async function main(): globalThis.Promise<void> {
	// Test atomic.Int32
	let i32 = $.varRef($.markAsStructValue(new atomic.Int32()))
	i32.value.Store(42)
	await $.println("Int32 stored 42, value:", i32.value.Load())

	let old = i32.value.Swap(100)
	await $.println("Int32 swapped to 100, old value:", old, "new value:", i32.value.Load())

	let newVal = i32.value.Add(5)
	await $.println("Int32 added 5, new value:", newVal)

	if (i32.value.CompareAndSwap(105, 200)) {
		await $.println("Int32 CompareAndSwap 105->200 succeeded, value:", i32.value.Load())
	}

	// Test atomic.Int64
	let i64 = $.varRef($.markAsStructValue(new atomic.Int64()))
	i64.value.Store(1000n)
	await $.println("Int64 stored 1000, value:", i64.value.Load())

	i64.value.Add(-100n)
	await $.println("Int64 after subtracting 100:", i64.value.Load())

	// Test atomic.Uint32
	let u32 = $.varRef($.markAsStructValue(new atomic.Uint32()))
	u32.value.Store(50)
	await $.println("Uint32 stored 50, value:", u32.value.Load())

	u32.value.Add(25)
	await $.println("Uint32 after adding 25:", u32.value.Load())

	// Test atomic.Uint64
	let u64 = $.varRef($.markAsStructValue(new atomic.Uint64()))
	u64.value.Store(2000n)
	await $.println("Uint64 stored 2000, value:", u64.value.Load())

	// Test atomic.Bool
	let b = $.varRef($.markAsStructValue(new atomic.Bool()))
	b.value.Store(true)
	await $.println("Bool stored true, value:", b.value.Load())

	let old_bool = b.value.Swap(false)
	await $.println("Bool swapped to false, old value:", old_bool, "new value:", b.value.Load())

	// Test atomic.Pointer
	let ptr: $.VarRef<atomic.Pointer<string>> = $.varRef($.markAsStructValue(new atomic.Pointer<string>()))
	let str1 = $.varRef("hello")
	let str2 = $.varRef("world")

	ptr.value.Store(str1)
	let loaded: $.VarRef<string> | null = (ptr.value.Load() as $.VarRef<string> | null)
	if (loaded != null) {
		await $.println("Pointer loaded:", $.pointerValue<string>(loaded))
	}

	let old_ptr = (ptr.value.Swap(str2) as $.VarRef<string> | null)
	if (old_ptr != null) {
		await $.println("Pointer swapped, old:", $.pointerValue<string>(old_ptr))
	}
	loaded = (ptr.value.Load() as $.VarRef<string> | null)
	if (loaded != null) {
		await $.println("Pointer new value:", $.pointerValue<string>(loaded))
	}

	let fnPtr: $.VarRef<atomic.Pointer<(() => void) | null>> = $.varRef($.markAsStructValue(new atomic.Pointer<(() => void) | null>()))
	let __goscriptTuple0: any = makeAtomicCallback()
	let callback: $.VarRef<(() => void) | null> = $.varRef(__goscriptTuple0[0])
	let callbackErr: $.GoError = __goscriptTuple0[1]
	if (callbackErr != null) {
		await $.println("Pointer function error:", (__goscriptAwait = (callbackErr !== null && (callbackErr as any).__isVarRef !== true && ((callbackErr as any).__goValue === undefined || (callbackErr as any).__goType?.charCodeAt(0) !== 42) ? (callbackErr as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(callbackErr)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	} else {
		fnPtr.value.Store(callback)
		let loadedFn = (fnPtr.value.Load() as $.VarRef<(() => void) | null> | null)
		if (loadedFn != null) {
			void (__goscriptAwait = ($.pointerValue<(() => void) | null>(loadedFn))!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		}
	}

	let structPtr: $.VarRef<atomic.Pointer<pointerNode>> = $.varRef($.markAsStructValue(new atomic.Pointer<pointerNode>()))
	let node = new pointerNode()
	$.pointerValue<pointerNode>(node).value = "node"
	if (structPtr.value.CompareAndSwap(null, node)) {
		let loadedNode = (structPtr.value.Load() as pointerNode | $.VarRef<pointerNode> | null)
		if (loadedNode != null) {
			await $.println("Pointer struct CAS:", $.pointerValue<pointerNode>(loadedNode).value)
		}
	}

	// Test atomic.Value
	let val = $.varRef($.markAsStructValue(new atomic.Value()))
	val.value.Store("atomic value")
	{
		let loaded_val = val.value.Load()
		if (loaded_val != null) {
			{
				let [str, ok] = $.typeAssertTuple<string>(loaded_val, /* @__PURE__ */ $.basicType("string"))
				if (ok) {
					await $.println("Value loaded:", str)
				}
			}
		}
	}

	let old_val = val.value.Swap("new atomic value")
	if (old_val != null) {
		{
			let [str, ok] = $.typeAssertTuple<string>(old_val, /* @__PURE__ */ $.basicType("string"))
			if (ok) {
				await $.println("Value swapped, old:", str)
			}
		}
	}
	{
		let loaded_val = val.value.Load()
		if (loaded_val != null) {
			{
				let [str, ok] = $.typeAssertTuple<string>(loaded_val, /* @__PURE__ */ $.basicType("string"))
				if (ok) {
					await $.println("Value new:", str)
				}
			}
		}
	}

	await typedValue()
	await $.println("atomic test finished")
}

export async function typedValue(): globalThis.Promise<void> {
	let v = $.varRef($.markAsStructValue(new atomic.Value()))
	let _try = $.functionValue(async (name: string, f: (() => void) | null) => {
		const __defer = new $.AsyncDisposableStack()
		try {
			__defer.defer(async () => { await (async () => {
				const __goscriptPanic = $.recovering()
				await $.println(name, $.mustTypeAssert<string>($.recover(__goscriptPanic), /* @__PURE__ */ $.basicType("string")))
			})() })
			void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		} catch (e) {
			await __defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			await __defer.dispose()
		}
	}, ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
	await $.println("Value empty:", v.value.Load() == null, v.value.CompareAndSwap($.basicInterfaceValue(1, "int"), $.basicInterfaceValue(2, "int")), v.value.CompareAndSwap(null, $.basicInterfaceValue(1, "int")))
	await _try("store nil:", $.functionValue(() => {
		v.value.Store(null)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("store other:", $.functionValue(() => {
		v.value.Store("s")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("swap other:", $.functionValue(() => {
		v.value.Swap($.basicInterfaceValue(2n, "int64"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("cas other old:", $.functionValue(() => {
		v.value.CompareAndSwap("x", $.basicInterfaceValue(3, "int"))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("cas other new:", $.functionValue(() => {
		v.value.CompareAndSwap(null, "x")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await _try("cas nil:", $.functionValue(() => {
		v.value.CompareAndSwap($.basicInterfaceValue(1, "int"), null)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.println("Value CAS:", v.value.CompareAndSwap($.basicInterfaceValue(1, "int"), $.basicInterfaceValue(3, "int")), v.value.CompareAndSwap($.basicInterfaceValue(1, "int"), $.basicInterfaceValue(4, "int")), $.mustTypeAssert<number>(v.value.Load(), /* @__PURE__ */ $.basicType("int")))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo), zero: () => null }})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.pointerNode", zero: () => new pointerNode(true) }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
