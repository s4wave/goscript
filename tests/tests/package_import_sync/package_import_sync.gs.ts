// Generated file based on package_import_sync.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sync from "@goscript/sync/index.js"

export class embeddedMutex {
	public declare Mutex: sync.Mutex

	public declare value: number

	constructor(__goscriptValue?: boolean, Mutex$?: sync.Mutex, value$?: number) {
		this.Mutex = Mutex$ ?? $.markAsStructValue(new sync.Mutex())
		this.value = value$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): embeddedMutex {
		return new embeddedMutex(true, $.markAsStructValue($.cloneStructValue(this.Mutex)), this.value)
	}

	public __goscriptAssign(source: embeddedMutex): this {
		$.assignStruct(this.Mutex, source.Mutex)
		this.value = source.value
		return this
	}

	public Lock(): any {
		return $.pointerValue<sync.Mutex>(this.Mutex).Lock()
	}

	public TryLock(): any {
		return $.pointerValue<sync.Mutex>(this.Mutex).TryLock()
	}

	public Unlock(): any {
		return $.pointerValue<sync.Mutex>(this.Mutex).Unlock()
	}

	static __typeInfo = $.registerStructType(
		"main.embeddedMutex",
		() => new embeddedMutex(),
		() => [{ name: "Lock", args: [], returns: [], pointerReceiver: true }, { name: "TryLock", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Unlock", args: [], returns: [], pointerReceiver: true }],
		embeddedMutex,
		() => [{ name: "Mutex", key: "Mutex", type: __goscriptStatic0(), anonymous: true, goSize: [8, 4] }, { name: "value", key: "value", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class embeddedRWMutex {
	public declare RWMutex: sync.RWMutex

	public declare value: number

	constructor(__goscriptValue?: boolean, RWMutex$?: sync.RWMutex, value$?: number) {
		this.RWMutex = RWMutex$ ?? $.markAsStructValue(new sync.RWMutex())
		this.value = value$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): embeddedRWMutex {
		return new embeddedRWMutex(true, $.markAsStructValue($.cloneStructValue(this.RWMutex)), this.value)
	}

	public __goscriptAssign(source: embeddedRWMutex): this {
		$.assignStruct(this.RWMutex, source.RWMutex)
		this.value = source.value
		return this
	}

	public Lock(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).Lock()
	}

	public RLock(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).RLock()
	}

	public RLocker(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).RLocker()
	}

	public RUnlock(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).RUnlock()
	}

	public TryLock(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).TryLock()
	}

	public TryRLock(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).TryRLock()
	}

	public Unlock(): any {
		return $.pointerValue<sync.RWMutex>(this.RWMutex).Unlock()
	}

	static __typeInfo = $.registerStructType(
		"main.embeddedRWMutex",
		() => new embeddedRWMutex(),
		() => [{ name: "Lock", args: [], returns: [], pointerReceiver: true }, { name: "RLock", args: [], returns: [], pointerReceiver: true }, { name: "RLocker", args: [], returns: [{ type: "sync.Locker" }], pointerReceiver: true }, { name: "RUnlock", args: [], returns: [], pointerReceiver: true }, { name: "TryLock", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "TryRLock", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Unlock", args: [], returns: [], pointerReceiver: true }],
		embeddedRWMutex,
		() => [{ name: "RWMutex", key: "RWMutex", type: __goscriptStatic1(), anonymous: true, goSize: [24, 4] }, { name: "value", key: "value", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class queue {
	public declare Mu: sync.Mutex

	public declare Cond: sync.Cond

	public declare items: $.Slice<number>

	constructor(__goscriptValue?: boolean, Mu$?: sync.Mutex, Cond$?: sync.Cond, items$?: $.Slice<number>) {
		this.Mu = Mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.Cond = Cond$ ?? $.markAsStructValue(new sync.Cond())
		this.items = items$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): queue {
		return new queue(true, $.markAsStructValue($.cloneStructValue(this.Mu)), $.markAsStructValue($.cloneStructValue(this.Cond)), this.items)
	}

	public __goscriptAssign(source: queue): this {
		$.assignStruct(this.Mu, source.Mu)
		$.assignStruct(this.Cond, source.Cond)
		this.items = source.items
		return this
	}

	public async lockAndInit(): globalThis.Promise<void> {
		const q: queue | $.VarRef<queue> | null = this;
		const q$: queue = q == null ? $.pointerTarget<queue>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<queue>(q)
		await (q$ as queue).Mu.Lock()
		if ((q$ as queue).Cond.L == null) {
			;(q$ as queue).Cond.L = $.interfaceValue<sync.Locker | null>($.fieldRef((q$ as queue), "Mu"), "*sync.Mutex", __goscriptStatic3())
		}
	}

	public async pop(): globalThis.Promise<number> {
		const q: queue | $.VarRef<queue> | null = this;
		using __defer = new $.DisposableStack()
		const q$: queue = q == null ? $.pointerTarget<queue>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<queue>(q)
		await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as queue).lockAndInit() : queue.prototype.lockAndInit.call(q))
		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef((q$ as queue), "Mu")), __goscriptStatic4(), "sync.(*Mutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee0() })
		while ($.sliceLen((q$ as queue).items) == 0) {
			await (q$ as queue).Cond.Wait()
		}
		let v = $.plainSliceIndex((q$ as queue).items!, 0);
		;(q$ as queue).items = $.goSlice((q$ as queue).items, 1, undefined)
		return v
	}

	public async push(v: number): globalThis.Promise<void> {
		const q: queue | $.VarRef<queue> | null = this;
		const q$: queue = q == null ? $.pointerTarget<queue>(q) : (q as any).__isVarRef === true ? (q as any).value : (q as any).__goValue === undefined ? (q as any) : $.pointerTarget<queue>(q)
		await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as queue).lockAndInit() : queue.prototype.lockAndInit.call(q));
		;(q$ as queue).items = $.appendOne((q$ as queue).items, v)
		void (q$ as queue).Cond.Signal()
		void (q$ as queue).Mu.Unlock()
	}

	static __typeInfo = $.registerStructType(
		"main.queue",
		() => new queue(),
		() => [{ name: "lockAndInit", args: [], returns: [], pointerReceiver: true }, { name: "pop", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "push", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		queue,
		() => [{ name: "Mu", key: "Mu", type: __goscriptStatic0(), goSize: [8, 4] }, { name: "Cond", key: "Cond", type: __goscriptStatic2(), goSize: [56, 8] }, { name: "items", key: "items", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export async function main(): globalThis.Promise<void> {
	// Test Mutex
	let mu = $.varRef($.markAsStructValue(new sync.Mutex()))
	await mu.value.Lock()
	await $.println("Mutex locked")
	mu.value.Unlock()
	await $.println("Mutex unlocked")

	let embedded: $.VarRef<embeddedMutex> = $.varRef(new embeddedMutex(true))
	await embedded.value.Mutex.Lock()
	embedded.value.value = 7
	embedded.value.Mutex.Unlock()
	await $.println("Embedded Mutex value:", embedded.value.value)

	let embeddedRW: $.VarRef<embeddedRWMutex> = $.varRef(new embeddedRWMutex(true))
	await embeddedRW.value.RWMutex.RLock()
	await $.println("Embedded RWMutex read lock")
	embeddedRW.value.RWMutex.RUnlock()
	await embeddedRW.value.RWMutex.Lock()
	embeddedRW.value.value = 9
	embeddedRW.value.RWMutex.Unlock()
	await $.println("Embedded RWMutex value:", embeddedRW.value.value)

	// Test TryLock
	if (mu.value.TryLock()) {
		await $.println("TryLock succeeded")
		mu.value.Unlock()
	} else {
		await $.println("TryLock failed")
	}

	// Test WaitGroup
	let wg = $.varRef($.markAsStructValue(new sync.WaitGroup()))
	wg.value.Add(1)
	await $.println("WaitGroup counter set to 1")
	wg.value.Done()
	await $.println("WaitGroup counter decremented")
	await wg.value.Wait()
	await $.println("WaitGroup wait completed")

	// Test Once
	let once = $.varRef($.markAsStructValue(new sync.Once()))
	let counter = 0
	await once.value.Do($.functionValue(async () => {
		counter++
		await $.println("Once function executed, counter:", counter)
	}, __goscriptStatic4()))
	await once.value.Do($.functionValue(async () => {
		counter++
		await $.println("This should not execute")
	}, __goscriptStatic4()))
	await $.println("Final counter:", counter)

	// Test OnceFunc
	let onceFunc: (() => void) | null = sync.OnceFunc($.functionValue(async () => {
		await $.println("OnceFunc executed")
	}, __goscriptStatic4()))
	void (__goscriptAwait = onceFunc!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	void (__goscriptAwait = onceFunc!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)

	// Test OnceValue
	let onceValue: (() => number | globalThis.Promise<number>) | null = (sync.OnceValue($.functionValue(async (): globalThis.Promise<number> => {
		await $.println("OnceValue function executed")
		return 42
	}, __goscriptStatic5())) as (() => number | globalThis.Promise<number>) | null)
	let val1 = (__goscriptAwait = onceValue!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let val2 = (__goscriptAwait = onceValue!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	await $.println("OnceValue results:", val1, val2)

	// Test sync.Map
	let m = $.varRef($.markAsStructValue(new sync.Map()))
	m.value.Store("key1", "value1")
	await $.println("Stored key1")

	{
		let [val, ok] = m.value.Load("key1")
		if (ok) {
			await $.println("Loaded key1:", val)
		}
	}

	{
		let [val, loaded] = m.value.LoadOrStore("key2", "value2")
		if (!loaded) {
			await $.println("Stored key2:", val)
		}
	}

	{
		let [val, loaded] = m.value.Swap("key2", "value3")
		if (loaded) {
			await $.println("Swapped key2 previous:", val)
		}
	}
	{
		let [val, ok] = m.value.Load("key2")
		if (ok) {
			await $.println("Loaded key2 after swap:", val)
		}
	}
	if (!m.value.CompareAndDelete("key2", "other")) {
		await $.println("CompareAndDelete mismatch preserved key2")
	}
	if (m.value.CompareAndDelete("key2", "value3")) {
		await $.println("CompareAndDelete removed key2")
	}
	{
		let [, ok] = m.value.Load("key2")
		if (!ok) {
			await $.println("key2 compare deleted successfully")
		}
	}

	await m.value.Range($.functionValue(async (key: any, value: any): globalThis.Promise<boolean> => {
		await $.println("Range:", key, "->", value)
		return true
	}, __goscriptStatic6()))

	m.value.Delete("key1")
	{
		let [, ok] = m.value.Load("key1")
		if (!ok) {
			await $.println("key1 deleted successfully")
		}
	}

	// Test Pool
	let pool = new sync.Pool({New: $.functionValue(async (): globalThis.Promise<any> => {
		await $.println("Pool creating new object")
		return "new object"
	}, __goscriptStatic7())})

	let obj1 = await (pool !== null && (pool as any).__isVarRef !== true && (pool as any).__goValue === undefined ? ((pool as any) as sync.Pool).Get() : sync.Pool.prototype.Get.call($.pointerValue<sync.Pool>(pool)))
	await $.println("Got from pool:", obj1)
	void (pool !== null && (pool as any).__isVarRef !== true && (pool as any).__goValue === undefined ? ((pool as any) as sync.Pool).Put("reused object") : sync.Pool.prototype.Put.call($.pointerValue<sync.Pool>(pool), "reused object"))
	let obj2 = await (pool !== null && (pool as any).__isVarRef !== true && (pool as any).__goValue === undefined ? ((pool as any) as sync.Pool).Get() : sync.Pool.prototype.Get.call($.pointerValue<sync.Pool>(pool)))
	await $.println("Got from pool:", obj2)

	await condZeroValue()
	await mapKeys()

	await $.println("test finished")
}

export async function mapKeys(): globalThis.Promise<void> {
	class point {
		public declare x: number

		public declare y: number

		constructor(init?: Partial<{x?: number, y?: number}>, __goscriptValue?: boolean) {
			this.x = init?.x ?? (0 as number)
			this.y = init?.y ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): point {
			return new point(this, true)
		}

		public __goscriptAssign(source: point): this {
			this.x = source.x
			this.y = source.y
			return this
		}

		static __typeInfo = __goscriptType8 ??= $.registerStructType(
			"main.point",
			() => new point(),
			[],
			point,
			() => [{ name: "x", key: "x", type: /* @__PURE__ */ $.basicType("int") }, { name: "y", key: "y", type: /* @__PURE__ */ $.basicType("int") }]
		)
	}
	let m = $.varRef($.markAsStructValue(new sync.Map()))
	let pointer = $.varRef<number>(0)
	m.value.Store($.basicInterfaceValue(1, "int"), "int")
	m.value.Store($.basicInterfaceValue(1n, "int64"), "int64")
	m.value.Store($.structInterfaceValue($.markAsStructValue(new point({x: 1, y: 2})), "main.point", "main.point"), "point")
	m.value.Store($.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), "array")
	m.value.Store($.interfaceValue(pointer, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), "pointer")
	m.value.Store(null, "nil")
	for (let __goscriptRangeTarget0 = $.arrayToSlice<any>([$.basicInterfaceValue(1, "int"), $.basicInterfaceValue(1n, "int64"), $.basicInterfaceValue(1, "int32"), "1", $.structInterfaceValue($.markAsStructValue(new point({x: 1, y: 2})), "main.point", "main.point"), $.structInterfaceValue($.markAsStructValue(new point({x: 2, y: 1})), "main.point", "main.point"), $.interfaceValue($.arrayValue([1, 2]), "[2]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 2)), $.interfaceValue(pointer, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), $.interfaceValue($.varRef<number>(0), "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int"))), null]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let key = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as any)
		let [value, ok] = m.value.Load(key)
		await $.println("typed key:", value == null, ok)
	}
	let [previous, loaded] = m.value.Swap($.structInterfaceValue($.markAsStructValue(new point({x: 1, y: 2})), "main.point", "main.point"), "moved")
	await $.println("typed swap:", $.mustTypeAssert<string>(previous, /* @__PURE__ */ $.basicType("string")), loaded, m.value.CompareAndSwap($.basicInterfaceValue(1, "int32"), "int", "x"), m.value.CompareAndDelete($.basicInterfaceValue(1n, "int64"), "int64"))
	let __goscriptTuple0: any = m.value.LoadAndDelete($.basicInterfaceValue(1n, "int64"))
	let missing: any = __goscriptTuple0[0]
	loaded = __goscriptTuple0[1]
	await $.println("missing is nil:", missing == null, loaded)

	// Every method hashes its key, even on an empty map.
	for (let __goscriptRangeTarget1 = $.arrayToSlice<((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => void) | null>([$.functionValue((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => {
		void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Map).Load(key) : sync.Map.prototype.Load.call($.pointerValue<sync.Map>(m), key))
	}, __goscriptStatic9()), $.functionValue((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => {
		void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Map).Store(key, $.basicInterfaceValue(1, "int")) : sync.Map.prototype.Store.call($.pointerValue<sync.Map>(m), key, $.basicInterfaceValue(1, "int")))
	}, __goscriptStatic9()), $.functionValue((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => {
		void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Map).Delete(key) : sync.Map.prototype.Delete.call($.pointerValue<sync.Map>(m), key))
	}, __goscriptStatic9()), $.functionValue((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => {
		void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Map).LoadOrStore(key, $.basicInterfaceValue(1, "int")) : sync.Map.prototype.LoadOrStore.call($.pointerValue<sync.Map>(m), key, $.basicInterfaceValue(1, "int")))
	}, __goscriptStatic9()), $.functionValue((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => {
		void (m !== null && (m as any).__isVarRef !== true && (m as any).__goValue === undefined ? ((m as any) as sync.Map).CompareAndDelete(key, $.basicInterfaceValue(1, "int")) : sync.Map.prototype.CompareAndDelete.call($.pointerValue<sync.Map>(m), key, $.basicInterfaceValue(1, "int")))
	}, __goscriptStatic9())]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let use = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as ((m: sync.Map | $.VarRef<sync.Map> | null, key: any) => void) | null)
		await (async () => {
			const __defer = new $.AsyncDisposableStack()
			try {
				__defer.defer(async () => { await (async () => {
					const __goscriptPanic = $.recovering()
					await $.println("unhashable:", i, (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>($.mustTypeAssert<$.GoError>($.recover(__goscriptPanic), "error")).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
				})() })
				use!(new sync.Map(), $.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))))
			} catch (e) {
				await __defer.disposePanic(e)
				if (!$.recovered(e)) {
					throw e
				}
			} finally {
				await __defer.dispose()
			}
		})()
	}
}

export async function condZeroValue(): globalThis.Promise<void> {
	let zero = $.markAsStructValue(new sync.Cond())
	await $.println("zero L is nil:", zero.L == null)

	// The consumer starts first and each push waits for its pop to print,
	// so that the consumer waits on the Cond for every value.
	let q = new queue()
	let started = $.makeChannel<boolean>(0, false, "both")
	let results = $.makeChannel<number>(0, 0, "both")
	$.go(async () => {
		await $.chanSend(started, true)
		for (let __rangeIndex = 0; __rangeIndex < 3; __rangeIndex++) {
			await $.chanSend(results, await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as queue).pop() : queue.prototype.pop.call(q)))
		}
	})
	await $.chanRecv(started)
	for (let i = 1; i <= 3; i++) {
		await (q !== null && (q as any).__isVarRef !== true && (q as any).__goValue === undefined ? ((q as any) as queue).push(i * 10) : queue.prototype.push.call(q, i * 10))
		await $.println("got:", await $.chanRecv(results))
	}

	let c = sync.NewCond($.pointerValueOrNil($.interfaceValue<sync.Locker | null>(new sync.Mutex(), "*sync.Mutex", __goscriptStatic3()))!)
	await $.println("NewCond L is nil:", $.pointerValue<sync.Cond>(c).L == null)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("sync.Mutex", "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("sync.RWMutex", "sync.RWMutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("RLock", [], [], true), $.methodSignature("RLocker", [], ["sync.Locker"], true), $.methodSignature("RUnlock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("TryRLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("sync.Cond", "sync.Cond", () => [$.methodSignature("Broadcast", [], [], true), $.methodSignature("Signal", [], [], true), $.methodSignature("Wait", [], [], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("sync.Mutex"), "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }, { kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= (({ kind: $.TypeKind.Function, params: [], results: [{ kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))
}

var __goscriptType8: any

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("sync.Map"), { kind: $.TypeKind.Interface, methods: [] }], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}
