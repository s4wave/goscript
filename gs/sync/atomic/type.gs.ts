import * as $ from "@goscript/builtin/index.js";
import { AddInt32, AddUint32, AddUintptr, AndInt32, AndUint32, AndUintptr, CompareAndSwapInt32, CompareAndSwapPointer, CompareAndSwapUint32, CompareAndSwapUintptr, LoadInt32, LoadPointer, LoadUint32, LoadUintptr, OrInt32, OrUint32, OrUintptr, StoreInt32, StorePointer, StoreUint32, StoreUintptr, SwapInt32, SwapPointer, SwapUint32, SwapUintptr, uintptr } from "./doc.gs.js";
import { AddInt64, AddUint64, AndInt64, AndUint64, CompareAndSwapInt64, CompareAndSwapUint64, LoadInt64, LoadUint64, OrInt64, OrUint64, StoreInt64, StoreUint64, SwapInt64, SwapUint64 } from "./doc_64.gs.js";

import * as unsafe from "@goscript/unsafe/index.js"

// PointerValue is the value of a pointer to T: a struct is its own pointer, and
// any other value, which is a primitive, an array or can be nil, has a VarRef.
export type PointerValue<T> =
	| (null extends T ? never
	  : [T] extends [number | bigint | string | boolean | ArrayLike<unknown>] ? never
	  : T)
	| $.VarRef<T>
	| null

export class Bool {
	public declare v: number

	constructor(init?: Partial<{v?: number}>) {
		this.v = init?.v ?? 0
	}

	public clone(): Bool {
		const cloned = new Bool()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): boolean {
		const x = this
		return LoadUint32($.fieldRef(x, "v")) != 0
	}

	// Store atomically stores val into x.
	public Store(val: boolean): void {
		const x = this
		StoreUint32($.fieldRef(x, "v"), b32(val))
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: boolean): boolean {
		const x = this
		return SwapUint32($.fieldRef(x, "v"), b32(_new)) != 0
	}

	// CompareAndSwap executes the compare-and-swap operation for the boolean value x.
	public CompareAndSwap(old: boolean, _new: boolean): boolean {
		const x = this
		return CompareAndSwapUint32($.fieldRef(x, "v"), b32(old), b32(_new))
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'atomic.Bool',
	  new Bool(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Basic, name: "boolean" } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Basic, name: "boolean" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Basic, name: "boolean" } }, { name: "new", type: { kind: $.TypeKind.Basic, name: "boolean" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }],
	  Bool,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "number" } }]
	);
}

// b32 returns a uint32 0 or 1 representing b.
export function b32(b: boolean): number {
	if (b) {
		return 1
	}
	return 0
}

export class Pointer<T> {
	public declare v: PointerValue<T>

	constructor(init?: Partial<{v?: PointerValue<T>}>) {
		this.v = init?.v ?? null
	}

	public clone(): Pointer<T> {
		const cloned = new Pointer<T>()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): PointerValue<T> {
		const x = this
		return LoadPointer($.fieldRef(x, "v")) as PointerValue<T>
	}

	// Store atomically stores val into x.
	public Store(val: PointerValue<T>): void {
		const x = this
		if (val === null) {
			StorePointer($.fieldRef(x, "v"), null)
		} else {
			StorePointer($.fieldRef(x, "v"), unsafe.Pointer(val))
		}
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: PointerValue<T>): PointerValue<T> {
		const x = this
		if (_new === null) {
			return SwapPointer($.fieldRef(x, "v"), null) as PointerValue<T>
		}
		return SwapPointer($.fieldRef(x, "v"), unsafe.Pointer(_new)) as PointerValue<T>
	}

	// CompareAndSwap executes the compare-and-swap operation for x.
	public CompareAndSwap(old: PointerValue<T>, _new: PointerValue<T>): boolean {
		const x = this
		return CompareAndSwapPointer($.fieldRef(x, "v"), old ? unsafe.Pointer(old) : null, _new ? unsafe.Pointer(_new) : null)
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'atomic.Pointer',
	  new Pointer(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Pointer, elemType: { kind: $.TypeKind.Interface, methods: [] } } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Pointer, elemType: { kind: $.TypeKind.Interface, methods: [] } } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Pointer, elemType: { kind: $.TypeKind.Interface, methods: [] } } }], returns: [{ type: { kind: $.TypeKind.Pointer, elemType: { kind: $.TypeKind.Interface, methods: [] } } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Pointer, elemType: { kind: $.TypeKind.Interface, methods: [] } } }, { name: "new", type: { kind: $.TypeKind.Pointer, elemType: { kind: $.TypeKind.Interface, methods: [] } } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }],
	  Pointer,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "Pointer" } }]
	);
}

export class Int32 {
	public declare v: number

	constructor(init?: Partial<{v?: number}>) {
		this.v = init?.v ?? 0
	}

	public clone(): Int32 {
		const cloned = new Int32()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): number {
		const x = this
		return LoadInt32($.fieldRef(x, "v"))
	}

	// Store atomically stores val into x.
	public Store(val: number): void {
		const x = this
		StoreInt32($.fieldRef(x, "v"), val)
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: number): number {
		const x = this
		return SwapInt32($.fieldRef(x, "v"), _new)
	}

	// CompareAndSwap executes the compare-and-swap operation for x.
	public CompareAndSwap(old: number, _new: number): boolean {
		const x = this
		return CompareAndSwapInt32($.fieldRef(x, "v"), old, _new)
	}

	// Add atomically adds delta to x and returns the new value.
	public Add(delta: number): number {
		const x = this
		return AddInt32($.fieldRef(x, "v"), delta)
	}

	// And atomically performs a bitwise AND operation on x using the bitmask
	// provided as mask and returns the old value.
	public And(mask: number): number {
		const x = this
		return AndInt32($.fieldRef(x, "v"), mask)
	}

	// Or atomically performs a bitwise OR operation on x using the bitmask
	// provided as mask and returns the old value.
	public Or(mask: number): number {
		const x = this
		return OrInt32($.fieldRef(x, "v"), mask)
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'Int32',
	  new Int32(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Basic, name: "number" } }, { name: "new", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Add", args: [{ name: "delta", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "And", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Or", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }],
	  Int32,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "number" } }]
	);
}

export class Int64 {
	public declare v: bigint

	constructor(init?: Partial<{v?: bigint}>) {
		this.v = init?.v ?? 0n
	}

	public clone(): Int64 {
		const cloned = new Int64()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): bigint {
		const x = this
		return LoadInt64($.fieldRef(x, "v"))
	}

	// Store atomically stores val into x.
	public Store(val: bigint): void {
		const x = this
		StoreInt64($.fieldRef(x, "v"), val)
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: bigint): bigint {
		const x = this
		return SwapInt64($.fieldRef(x, "v"), _new)
	}

	// CompareAndSwap executes the compare-and-swap operation for x.
	public CompareAndSwap(old: bigint, _new: bigint): boolean {
		const x = this
		return CompareAndSwapInt64($.fieldRef(x, "v"), old, _new)
	}

	// Add atomically adds delta to x and returns the new value.
	public Add(delta: bigint): bigint {
		const x = this
		return AddInt64($.fieldRef(x, "v"), delta)
	}

	// And atomically performs a bitwise AND operation on x using the bitmask
	// provided as mask and returns the old value.
	public And(mask: bigint): bigint {
		const x = this
		return AndInt64($.fieldRef(x, "v"), mask)
	}

	// Or atomically performs a bitwise OR operation on x using the bitmask
	// provided as mask and returns the old value.
	public Or(mask: bigint): bigint {
		const x = this
		return OrInt64($.fieldRef(x, "v"), mask)
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'Int64',
	  new Int64(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Basic, name: "int64" } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Basic, name: "int64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Basic, name: "int64" } }, { name: "new", type: { kind: $.TypeKind.Basic, name: "int64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Add", args: [{ name: "delta", type: { kind: $.TypeKind.Basic, name: "int64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }] }, { name: "And", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "int64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }] }, { name: "Or", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "int64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "int64" } }] }],
	  Int64,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "int64" } }]
	);
}

export class Uint32 {
	public declare v: number

	constructor(init?: Partial<{v?: number}>) {
		this.v = init?.v ?? 0
	}

	public clone(): Uint32 {
		const cloned = new Uint32()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): number {
		const x = this
		return LoadUint32($.fieldRef(x, "v"))
	}

	// Store atomically stores val into x.
	public Store(val: number): void {
		const x = this
		StoreUint32($.fieldRef(x, "v"), val)
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: number): number {
		const x = this
		return SwapUint32($.fieldRef(x, "v"), _new)
	}

	// CompareAndSwap executes the compare-and-swap operation for x.
	public CompareAndSwap(old: number, _new: number): boolean {
		const x = this
		return CompareAndSwapUint32($.fieldRef(x, "v"), old, _new)
	}

	// Add atomically adds delta to x and returns the new value.
	public Add(delta: number): number {
		const x = this
		return AddUint32($.fieldRef(x, "v"), delta)
	}

	// And atomically performs a bitwise AND operation on x using the bitmask
	// provided as mask and returns the old value.
	public And(mask: number): number {
		const x = this
		return AndUint32($.fieldRef(x, "v"), mask)
	}

	// Or atomically performs a bitwise OR operation on x using the bitmask
	// provided as mask and returns the old value.
	public Or(mask: number): number {
		const x = this
		return OrUint32($.fieldRef(x, "v"), mask)
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'Uint32',
	  new Uint32(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Basic, name: "number" } }, { name: "new", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Add", args: [{ name: "delta", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "And", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }, { name: "Or", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }] }],
	  Uint32,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "number" } }]
	);
}

export class Uint64 {
	public declare v: bigint

	constructor(init?: Partial<{v?: bigint}>) {
		this.v = init?.v ?? 0n
	}

	public clone(): Uint64 {
		const cloned = new Uint64()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): bigint {
		const x = this
		return LoadUint64($.fieldRef(x, "v"))
	}

	// Store atomically stores val into x.
	public Store(val: bigint): void {
		const x = this
		StoreUint64($.fieldRef(x, "v"), val)
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: bigint): bigint {
		const x = this
		return SwapUint64($.fieldRef(x, "v"), _new)
	}

	// CompareAndSwap executes the compare-and-swap operation for x.
	public CompareAndSwap(old: bigint, _new: bigint): boolean {
		const x = this
		return CompareAndSwapUint64($.fieldRef(x, "v"), old, _new)
	}

	// Add atomically adds delta to x and returns the new value.
	public Add(delta: bigint): bigint {
		const x = this
		return AddUint64($.fieldRef(x, "v"), delta)
	}

	// And atomically performs a bitwise AND operation on x using the bitmask
	// provided as mask and returns the old value.
	public And(mask: bigint): bigint {
		const x = this
		return AndUint64($.fieldRef(x, "v"), mask)
	}

	// Or atomically performs a bitwise OR operation on x using the bitmask
	// provided as mask and returns the old value.
	public Or(mask: bigint): bigint {
		const x = this
		return OrUint64($.fieldRef(x, "v"), mask)
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'Uint64',
	  new Uint64(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "uint64" } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Basic, name: "uint64" } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Basic, name: "uint64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uint64" } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Basic, name: "uint64" } }, { name: "new", type: { kind: $.TypeKind.Basic, name: "uint64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Add", args: [{ name: "delta", type: { kind: $.TypeKind.Basic, name: "uint64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uint64" } }] }, { name: "And", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "uint64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uint64" } }] }, { name: "Or", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "uint64" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uint64" } }] }],
	  Uint64,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "uint64" } }]
	);
}

export class Uintptr {
	public declare v: uintptr

	constructor(init?: Partial<{v?: uintptr}>) {
		this.v = init?.v ?? 0
	}

	public clone(): Uintptr {
		const cloned = new Uintptr()
		cloned.v = this.v
		return cloned
	}

	// Load atomically loads and returns the value stored in x.
	public Load(): uintptr {
		const x = this
		return LoadUintptr($.fieldRef(x, "v"))
	}

	// Store atomically stores val into x.
	public Store(val: uintptr): void {
		const x = this
		StoreUintptr($.fieldRef(x, "v"), val)
	}

	// Swap atomically stores new into x and returns the previous value.
	public Swap(_new: uintptr): uintptr {
		const x = this
		return SwapUintptr($.fieldRef(x, "v"), _new)
	}

	// CompareAndSwap executes the compare-and-swap operation for x.
	public CompareAndSwap(old: uintptr, _new: uintptr): boolean {
		const x = this
		return CompareAndSwapUintptr($.fieldRef(x, "v"), old, _new)
	}

	// Add atomically adds delta to x and returns the new value.
	public Add(delta: uintptr): uintptr {
		const x = this
		return AddUintptr($.fieldRef(x, "v"), delta)
	}

	// And atomically performs a bitwise AND operation on x using the bitmask
	// provided as mask and returns the old value.
	public And(mask: uintptr): uintptr {
		const x = this
		return AndUintptr($.fieldRef(x, "v"), mask)
	}

	// Or atomically performs a bitwise OR operation on x using the bitmask
	// provided as mask and returns the updated value after the OR operation.
	public Or(mask: uintptr): uintptr {
		const x = this
		return OrUintptr($.fieldRef(x, "v"), mask)
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'atomic.Uintptr',
	  new Uintptr(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Basic, name: "uintptr" } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Basic, name: "uintptr" } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Basic, name: "uintptr" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uintptr" } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Basic, name: "uintptr" } }, { name: "new", type: { kind: $.TypeKind.Basic, name: "uintptr" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }, { name: "Add", args: [{ name: "delta", type: { kind: $.TypeKind.Basic, name: "uintptr" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uintptr" } }] }, { name: "And", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "uintptr" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uintptr" } }] }, { name: "Or", args: [{ name: "mask", type: { kind: $.TypeKind.Basic, name: "uintptr" } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "uintptr" } }] }],
	  Uintptr,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Basic, name: "uintptr" } }]
	);
}

class noCopy {

	constructor(init?: Partial<{}>) {

	}

	public clone(): noCopy {
		const cloned = new noCopy()

		return cloned
	}

	// Lock is a no-op used by -copylocks checker from `go vet`.
	public Lock(): void {
	}

	public Unlock(): void {
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'atomic.noCopy',
	  new noCopy(),
	  [{ name: "Lock", args: [], returns: [] }, { name: "Unlock", args: [], returns: [] }],
	  noCopy,
	  []
	);
}

class align64 {

	constructor(init?: Partial<{}>) {

	}

	public clone(): align64 {
		const cloned = new align64()

		return cloned
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'align64',
	  new align64(),
	  [],
	  align64,
	  []
	);
}
