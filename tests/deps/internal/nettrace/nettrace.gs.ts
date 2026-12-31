// Generated file based on nettrace.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"

$.registerTypePackagePath("internal/nettrace", ["nettrace.TraceKey", "nettrace.LookupIPAltResolverKey", "nettrace.Trace"])

export class TraceKey {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): TraceKey {
		return new TraceKey(true)
	}

	public __goscriptAssign(source: TraceKey): this {
		return this
	}

	static __typeInfo = $.registerStructType(
		"nettrace.TraceKey",
		() => new TraceKey(),
		[],
		TraceKey
	)
}

export class LookupIPAltResolverKey {
	constructor(__goscriptValue?: boolean) {
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): LookupIPAltResolverKey {
		return new LookupIPAltResolverKey(true)
	}

	public __goscriptAssign(source: LookupIPAltResolverKey): this {
		return this
	}

	static __typeInfo = $.registerStructType(
		"nettrace.LookupIPAltResolverKey",
		() => new LookupIPAltResolverKey(),
		[],
		LookupIPAltResolverKey
	)
}

export class Trace {
	// DNSStart is called with the hostname of a DNS lookup
	// before it begins.
	public declare DNSStart: ((name: string) => void) | null

	// DNSDone is called after a DNS lookup completes (or fails).
	// The coalesced parameter is whether singleflight de-duped
	// the call. The addrs are of type net.IPAddr but can't
	// actually be for circular dependency reasons.
	public declare DNSDone: ((netIPs: $.Slice<any>, coalesced: boolean, err: $.GoError) => void) | null

	// ConnectStart is called before a Dial, excluding Dials made
	// during DNS lookups. In the case of DualStack (Happy Eyeballs)
	// dialing, this may be called multiple times, from multiple
	// goroutines.
	public declare ConnectStart: ((network: string, addr: string) => void) | null

	// ConnectDone is called after a Dial with the results, excluding
	// Dials made during DNS lookups. It may also be called multiple
	// times, like ConnectStart.
	public declare ConnectDone: ((network: string, addr: string, err: $.GoError) => void) | null

	constructor(__goscriptValue?: boolean, DNSStart$?: ((name: string) => void) | null, DNSDone$?: ((netIPs: $.Slice<any>, coalesced: boolean, err: $.GoError) => void) | null, ConnectStart$?: ((network: string, addr: string) => void) | null, ConnectDone$?: ((network: string, addr: string, err: $.GoError) => void) | null) {
		this.DNSStart = DNSStart$ ?? (null! as ((name: string) => void) | null)
		this.DNSDone = DNSDone$ ?? (null! as ((netIPs: $.Slice<any>, coalesced: boolean, err: $.GoError) => void) | null)
		this.ConnectStart = ConnectStart$ ?? (null! as ((network: string, addr: string) => void) | null)
		this.ConnectDone = ConnectDone$ ?? (null! as ((network: string, addr: string, err: $.GoError) => void) | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Trace {
		return new Trace(true, this.DNSStart, this.DNSDone, this.ConnectStart, this.ConnectDone)
	}

	public __goscriptAssign(source: Trace): this {
		this.DNSStart = source.DNSStart
		this.DNSDone = source.DNSDone
		this.ConnectStart = source.ConnectStart
		this.ConnectDone = source.ConnectDone
		return this
	}

	static __typeInfo = $.registerStructType(
		"nettrace.Trace",
		() => new Trace(),
		[],
		Trace,
		() => [{ name: "DNSStart", key: "DNSStart", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [] } as $.FunctionTypeInfo) }, { name: "DNSDone", key: "DNSDone", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.sliceType({ kind: $.TypeKind.Interface, methods: [] }), /* @__PURE__ */ $.basicType("bool"), "error"], results: [] } as $.FunctionTypeInfo) }, { name: "ConnectStart", key: "ConnectStart", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string")], results: [] } as $.FunctionTypeInfo) }, { name: "ConnectDone", key: "ConnectDone", type: ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string"), "error"], results: [] } as $.FunctionTypeInfo) }]
	)
}
