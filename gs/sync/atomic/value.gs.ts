import * as $ from "@goscript/builtin/index.js";

// checkType panics with message unless a and b have the same concrete type.
function checkType(a: any, b: any, message: string): void {
	if ($.dynamicTypeString(a) !== $.dynamicTypeString(b)) {
		$.panic("sync/atomic: " + message)
	}
}

export class Value {
	public declare v: null | any

	constructor(init?: Partial<{v?: null | any}>) {
		this.v = init?.v ?? null
	}

	public clone(): Value {
		const cloned = new Value()
		cloned.v = this.v
		return cloned
	}

	// Load returns the value set by the most recent Store.
	// It returns nil if there has been no call to Store for this Value.
	public Load(): null | any {
		return this.v
	}

	// Store sets the value of the [Value] v to val.
	// All calls to Store for a given Value must use values of the same concrete type.
	// Store of an inconsistent type panics, as does Store(nil).
	public Store(val: null | any): void {
		this.check(val, "store")
		this.v = val
	}

	// Swap stores new into Value and returns the previous value. It returns nil if
	// the Value is empty.
	//
	// All calls to Swap for a given Value must use values of the same concrete
	// type. Swap of an inconsistent type panics, as does Swap(nil).
	public Swap(_new: null | any): null | any {
		this.check(_new, "swap")
		const old = this.v
		this.v = _new
		return old
	}

	// CompareAndSwap executes the compare-and-swap operation for the [Value].
	//
	// All calls to CompareAndSwap for a given Value must use values of the same
	// concrete type. CompareAndSwap of an inconsistent type panics, as does
	// CompareAndSwap(old, nil).
	public CompareAndSwap(old: null | any, _new: null | any): boolean {
		if (old !== null && _new !== null) {
			checkType(old, _new, "compare and swap of inconsistently typed values")
		}
		if (this.v === null && _new !== null && old !== null) {
			return false
		}
		this.check(_new, "compare and swap")
		if (!$.comparableEqual(this.v, old)) {
			return false
		}
		this.v = _new
		return true
	}

	// check panics unless val can replace the value in the operation op: a nil
	// val cannot, nor one of another type than the value.
	private check(val: null | any, op: string): void {
		if (val === null) {
			$.panic("sync/atomic: " + op + " of nil value into Value")
		}
		if (this.v !== null) {
			checkType(this.v, val, op + " of inconsistently typed value into Value")
		}
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
	  'atomic.Value',
	  new Value(),
	  [{ name: "Load", args: [], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }, { name: "Store", args: [{ name: "val", type: { kind: $.TypeKind.Interface, methods: [] } }], returns: [] }, { name: "Swap", args: [{ name: "new", type: { kind: $.TypeKind.Interface, methods: [] } }], returns: [{ type: { kind: $.TypeKind.Interface, methods: [] } }] }, { name: "CompareAndSwap", args: [{ name: "old", type: { kind: $.TypeKind.Interface, methods: [] } }, { name: "new", type: { kind: $.TypeKind.Interface, methods: [] } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "boolean" } }] }],
	  Value,
	  [{ name: "v", key: "v", type: { kind: $.TypeKind.Interface, methods: [] } }]
	);
}
