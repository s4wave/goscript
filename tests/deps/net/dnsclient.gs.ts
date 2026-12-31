// Generated file based on dnsclient.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as cmp from "@goscript/cmp/index.js"
import * as bytealg from "@goscript/internal/bytealg/index.js"
import * as strconv from "@goscript/internal/strconv/index.js"
import * as slices from "@goscript/slices/index.js"
import "@goscript/unsafe/index.js"
import * as dnsmessage from "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import * as __goscript_ip from "./ip.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"

export type byPriorityWeight = $.Slice<SRV | $.VarRef<SRV> | null>

$.registerNamedType("net.byPriorityWeight", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("net.SRV")));

$.registerNamedValueType(
	"net.byPriorityWeight",
	{shuffleByWeight: (receiver: any) => (byPriorityWeight_shuffleByWeight as any)(($.isVarRef(receiver) ? receiver.value : receiver)), sort: (receiver: any) => (byPriorityWeight_sort as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("shuffleByWeight"), $.methodSignature("sort")]
);

$.registerNamedValueType(
	"*net.byPriorityWeight",
	{shuffleByWeight: (receiver: any) => (byPriorityWeight_shuffleByWeight as any)($.pointerValue(receiver)), sort: (receiver: any) => (byPriorityWeight_sort as any)($.pointerValue(receiver))},
	[$.methodSignature("shuffleByWeight"), $.methodSignature("sort")]
);

export type byPref = $.Slice<MX | $.VarRef<MX> | null>

$.registerNamedType("net.byPref", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("net.MX")));

$.registerNamedValueType(
	"net.byPref",
	{sort: (receiver: any) => (byPref_sort as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("sort")]
);

$.registerNamedValueType(
	"*net.byPref",
	{sort: (receiver: any) => (byPref_sort as any)($.pointerValue(receiver))},
	[$.methodSignature("sort")]
);

export class SRV {
	public declare Target: string

	public declare Port: number

	public declare Priority: number

	public declare Weight: number

	constructor(__goscriptValue?: boolean, Target$?: string, Port$?: number, Priority$?: number, Weight$?: number) {
		this.Target = Target$ ?? ""
		this.Port = Port$ ?? 0
		this.Priority = Priority$ ?? 0
		this.Weight = Weight$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): SRV {
		return new SRV(true, this.Target, this.Port, this.Priority, this.Weight)
	}

	public __goscriptAssign(source: SRV): this {
		this.Target = source.Target
		this.Port = source.Port
		this.Priority = source.Priority
		this.Weight = source.Weight
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.SRV",
		() => new SRV(),
		[],
		SRV,
		() => [{ name: "Target", key: "Target", type: /* @__PURE__ */ $.basicType("string") }, { name: "Port", key: "Port", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "Priority", key: "Priority", type: /* @__PURE__ */ $.basicType("uint16") }, { name: "Weight", key: "Weight", type: /* @__PURE__ */ $.basicType("uint16") }]
	)
}

export class MX {
	public declare Host: string

	public declare Pref: number

	constructor(__goscriptValue?: boolean, Host$?: string, Pref$?: number) {
		this.Host = Host$ ?? ""
		this.Pref = Pref$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): MX {
		return new MX(true, this.Host, this.Pref)
	}

	public __goscriptAssign(source: MX): this {
		this.Host = source.Host
		this.Pref = source.Pref
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.MX",
		() => new MX(),
		[],
		MX,
		() => [{ name: "Host", key: "Host", type: /* @__PURE__ */ $.basicType("string") }, { name: "Pref", key: "Pref", type: /* @__PURE__ */ $.basicType("uint16") }]
	)
}

export class NS {
	public declare Host: string

	constructor(__goscriptValue?: boolean, Host$?: string) {
		this.Host = Host$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): NS {
		return new NS(true, this.Host)
	}

	public __goscriptAssign(source: NS): this {
		this.Host = source.Host
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.NS",
		() => new NS(),
		[],
		NS,
		() => [{ name: "Host", key: "Host", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export function runtime_rand(): bigint {
	return $.runtimeRand()
}

export function randInt(): number {
	return $.int($.wideUintShr($.uint(runtime_rand(), 64), 1))
}

export function randIntn(n: number): number {
	return $.intRem(randInt(), n)
}

export function reverseaddr(addr: string): [string, $.GoError] {
	let arpa = ""
	let err: $.GoError = null! as $.GoError
	let ip = (__goscript_ip.ParseIP(addr) as __goscript_ip.IP)
	if (ip == null) {
		return ["", $.interfaceValue<$.GoError>(new __goscript_net.DNSError(false, undefined, "unrecognized address", addr), "*net.DNSError", /* @__PURE__ */ $.pointerType("net.DNSError"))]
	}
	if (__goscript_ip.IP_To4(ip) != null) {
		return [strconv.Itoa($.typedSliceIndex(ip!, 15)) + "." + strconv.Itoa($.typedSliceIndex(ip!, 14)) + "." + strconv.Itoa($.typedSliceIndex(ip!, 13)) + "." + strconv.Itoa($.typedSliceIndex(ip!, 12)) + ".in-addr.arpa.", null]
	}
	// Must be IPv6
	let buf: $.Slice<number> = $.makeSlice<number>(0, ($.sliceLen((ip as __goscript_ip.IP)) * 4) + 9, "byte")
	// Add it, in reverse, to the buffer
	for (let __goscriptSliceWindow0 = $.sliceRange(ip), i = $.sliceLen((ip as __goscript_ip.IP)) - 1; i >= 0; i--) {
		let v = ((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as number)
		buf = $.append(buf, $.indexByteString("\x30\x31\x32\x33\x34\x35\x36\x37\x38\x39\x61\x62\x63\x64\x65\x66", v & 0xF), 46, $.indexByteString("\x30\x31\x32\x33\x34\x35\x36\x37\x38\x39\x61\x62\x63\x64\x65\x66", $.uintShr(v, 4, 8)), 46, $.byteSliceHint)
	}
	// Append "ip6.arpa." and return (buf already has the final .)
	buf = $.appendSlice(buf, $.stringToBytes("ip6.arpa."), $.byteSliceHint)
	return [$.bytesToString(buf), null]
}

export function equalASCIIName(x: dnsmessage.Name, y: dnsmessage.Name): boolean {
	if (x.Length != y.Length) {
		return false
	}
	for (let i = 0; i < x.Length; i++) {
		let a = x.Data[$.checkArrayIndex(i, 255)]
		let b = y.Data[$.checkArrayIndex(i, 255)]
		if ((65 <= a) && (a <= 90)) {
			a = ((a + (0x20)) & 0xff)
		}
		if ((65 <= b) && (b <= 90)) {
			b = ((b + (0x20)) & 0xff)
		}
		if (a != b) {
			return false
		}
	}
	return true
}

export function isDomainName(s: string): boolean {
	// The root domain name is valid. See golang.org/issue/45715.
	if ($.stringEqual(s, ".")) {
		return true
	}

	// See RFC 1035, RFC 3696.
	// Presentation format has dots before every label except the first, and the
	// terminal empty label is optional here because we assume fully-qualified
	// (absolute) input. We must therefore reserve space for the first and last
	// labels' length octets in wire format, where they are necessary and the
	// maximum total length is 255.
	// So our _effective_ maximum is 253, but 254 is not rejected if the last
	// character is a dot.
	let l = $.stringLen(s)
	if (((l == 0) || (l > 254)) || ((l == 254) && ($.indexString(s, l - 1) != 46))) {
		return false
	}

	let last = 46
	let nonNumeric = false
	let partlen = 0
	for (let i = 0; i < $.stringLen(s); i++) {
		let c = $.indexString(s, i)
		switch ((true as boolean)) {
			default:
			{
				return false
				break
			}
			case (((97 <= c) && (c <= 122)) || ((65 <= c) && (c <= 90))) || (c == 95):
			{
				nonNumeric = true
				partlen++
				break
			}
			case (48 <= c) && (c <= 57):
			{
				partlen++
				break
			}
			case c == 45:
			{
				if (last == 46) {
					return false
				}
				partlen++
				nonNumeric = true
				break
			}
			case c == 46:
			{
				if ((last == 46) || (last == 45)) {
					return false
				}
				if ((partlen > 63) || (partlen == 0)) {
					return false
				}
				partlen = 0
				break
			}
		}
		last = c
	}
	if ((last == 45) || (partlen > 63)) {
		return false
	}

	return nonNumeric
}

export function absDomainName(s: string): string {
	if ((bytealg.IndexByteString(s, 46) != -1) && ($.indexString(s, $.stringLen(s) - 1) != 46)) {
		s += "."
	}
	return s
}

export function byPriorityWeight_shuffleByWeight(addrs: byPriorityWeight): void {
	let sum = 0
	for (let __goscriptRangeTarget0 = addrs, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let addr = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as SRV | $.VarRef<SRV> | null)
		sum += $.pointerValue<SRV>(addr).Weight
	}
	while ((sum > 0) && ($.sliceLen((addrs as byPriorityWeight)) > 1)) {
		let s = 0
		let n = randIntn(sum)
		for (let __goscriptRangeTarget1 = addrs, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
			s += $.pointerValue<SRV>(((__goscriptRangeWindow1.backing as any[])[__goscriptRangeWindow1.offset + i] as SRV | $.VarRef<SRV> | null)).Weight
			if (s > n) {
				if (i > 0) {
					let __goscriptAssign0_0: SRV | $.VarRef<SRV> | null = ((__goscriptRangeWindow1.backing as any[])[__goscriptRangeWindow1.offset + i] as SRV | $.VarRef<SRV> | null)
					let __goscriptAssign0_1: SRV | $.VarRef<SRV> | null = ((__goscriptRangeWindow1.backing as any[])[$.windowSlot(__goscriptRangeWindow1, 0)] as SRV | $.VarRef<SRV> | null);
					;(__goscriptRangeWindow1.backing as any[])[$.windowSlot(__goscriptRangeWindow1, 0)] = __goscriptAssign0_0;
					;(__goscriptRangeWindow1.backing as any[])[__goscriptRangeWindow1.offset + i] = __goscriptAssign0_1
				}
				break
			}
		}
		sum -= $.pointerValue<SRV>($.plainSliceIndex(addrs!, 0)).Weight
		addrs = ($.goSlice(addrs, 1, undefined) as byPriorityWeight)
	}
}

export function byPriorityWeight_sort(addrs: byPriorityWeight): void {
	slices.SortFunc((addrs as byPriorityWeight), $.functionValue((a: SRV | $.VarRef<SRV> | null, b: SRV | $.VarRef<SRV> | null): number => {
		{
			let r = cmp.Compare($.pointerValue<SRV>(a).Priority, $.pointerValue<SRV>(b).Priority)
			if (r != 0) {
				return r
			}
		}
		return cmp.Compare($.pointerValue<SRV>(a).Weight, $.pointerValue<SRV>(b).Weight)
	}, __goscriptStatic0()))
	let i = 0
	for (let __goscriptSliceWindow1 = $.sliceRange(addrs), j = 1; j < __goscriptSliceWindow1.length; j++) {
		if ($.pointerValue<SRV>(((__goscriptSliceWindow1.backing as any[])[$.windowSlot(__goscriptSliceWindow1, i)] as SRV | $.VarRef<SRV> | null)).Priority != $.pointerValue<SRV>(((__goscriptSliceWindow1.backing as any[])[$.windowSlot(__goscriptSliceWindow1, j)] as SRV | $.VarRef<SRV> | null)).Priority) {
			byPriorityWeight_shuffleByWeight($.goSlice(addrs, i, j))
			i = j
		}
	}
	byPriorityWeight_shuffleByWeight($.goSlice(addrs, i, undefined))
}

export function byPref_sort(s: byPref): void {
	for (let __goscriptRangeTarget2 = s, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), i = 0; i < __goscriptRangeWindow2.length; i++) {
		let j = randIntn(i + 1)
		let __goscriptAssign1_0: MX | $.VarRef<MX> | null = ((__goscriptRangeWindow2.backing as any[])[$.windowSlot(__goscriptRangeWindow2, j)] as MX | $.VarRef<MX> | null)
		let __goscriptAssign1_1: MX | $.VarRef<MX> | null = ((__goscriptRangeWindow2.backing as any[])[__goscriptRangeWindow2.offset + i] as MX | $.VarRef<MX> | null);
		;(__goscriptRangeWindow2.backing as any[])[__goscriptRangeWindow2.offset + i] = __goscriptAssign1_0;
		;(__goscriptRangeWindow2.backing as any[])[$.windowSlot(__goscriptRangeWindow2, j)] = __goscriptAssign1_1
	}
	slices.SortFunc((s as byPref), $.functionValue((a: MX | $.VarRef<MX> | null, b: MX | $.VarRef<MX> | null): number => {
		return cmp.Compare($.pointerValue<MX>(a).Pref, $.pointerValue<MX>(b).Pref)
	}, __goscriptStatic1()))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("net.SRV"), /* @__PURE__ */ $.pointerType("net.SRV")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("net.MX"), /* @__PURE__ */ $.pointerType("net.MX")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}
