// Generated file based on interface.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as strconv from "@goscript/internal/strconv/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/unsafe/index.js"
import * as __goscript_interface_stub from "./interface_stub.gs.ts"
import type * as __goscript_mac from "./mac.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import * as __goscript_parse from "./parse.gs.ts"
import "@goscript/net/netip/index.js"
import "@goscript/slices/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/context/index.js"
import "@goscript/internal/bytealg/index.js"
import "@goscript/internal/godebug/index.js"
import "@goscript/internal/stringslite/index.js"
import "@goscript/io/fs/index.js"
import "@goscript/os/index.js"
import "@goscript/runtime/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/internal/nettrace/index.js"
import "@goscript/syscall/index.js"
import "@goscript/io/index.js"
import "@goscript/cmp/index.js"
import "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"

export type Flags = number

$.registerNamedValueType(
	"net.Flags",
	{String: (receiver: any) => (Flags_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*net.Flags",
	{String: (receiver: any) => (Flags_String as any)($.pointerValue(receiver))},
	[$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

export class Interface {
	public declare Index: number

	public declare MTU: number

	public declare Name: string

	public declare HardwareAddr: __goscript_mac.HardwareAddr

	public declare Flags: Flags

	constructor(__goscriptValue?: boolean, Index$?: number, MTU$?: number, Name$?: string, HardwareAddr$?: __goscript_mac.HardwareAddr, Flags$?: Flags) {
		this.Index = Index$ ?? 0
		this.MTU = MTU$ ?? 0
		this.Name = Name$ ?? ""
		this.HardwareAddr = HardwareAddr$ ?? (null! as __goscript_mac.HardwareAddr)
		this.Flags = Flags$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Interface {
		return new Interface(true, this.Index, this.MTU, this.Name, this.HardwareAddr, this.Flags)
	}

	public __goscriptAssign(source: Interface): this {
		this.Index = source.Index
		this.MTU = source.MTU
		this.Name = source.Name
		this.HardwareAddr = source.HardwareAddr
		this.Flags = source.Flags
		return this
	}

	public Addrs(): [$.Slice<__goscript_net.Addr | null>, $.GoError] {
		const ifi: Interface | $.VarRef<Interface> | null = this;
		if (ifi == null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, errInvalidInterface), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let __goscriptTuple0: any = __goscript_interface_stub.interfaceAddrTable(ifi)
		let ifat: $.Slice<__goscript_net.Addr | null> = __goscriptTuple0[0]
		let err: $.GoError = __goscriptTuple0[1]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [ifat, err]
	}

	public MulticastAddrs(): [$.Slice<__goscript_net.Addr | null>, $.GoError] {
		const ifi: Interface | $.VarRef<Interface> | null = this;
		if (ifi == null) {
			return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, errInvalidInterface), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
		}
		let __goscriptTuple1: any = __goscript_interface_stub.interfaceMulticastAddrTable(ifi)
		let ifat: $.Slice<__goscript_net.Addr | null> = __goscriptTuple1[0]
		let err: $.GoError = __goscriptTuple1[1]
		if (err != null) {
			err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
		}
		return [ifat, err]
	}

	static __typeInfo = $.registerStructType(
		"net.Interface",
		() => new Interface(),
		() => [{ name: "Addrs", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType("net.Addr") }, { type: "error" }], pointerReceiver: true }, { name: "MulticastAddrs", args: [], returns: [{ type: /* @__PURE__ */ $.sliceType("net.Addr") }, { type: "error" }], pointerReceiver: true }],
		Interface,
		() => [{ name: "Index", key: "Index", type: /* @__PURE__ */ $.basicType("int") }, { name: "MTU", key: "MTU", type: /* @__PURE__ */ $.basicType("int") }, { name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string") }, { name: "HardwareAddr", key: "HardwareAddr", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "net.HardwareAddr") }, { name: "Flags", key: "Flags", type: /* @__PURE__ */ $.basicType("uint", "net.Flags") }]
	)
}

export class ipv6ZoneCache {
	public declare RWMutex: sync.RWMutex

	public declare lastFetched: time.Time

	public declare toIndex: globalThis.Map<string, number> | null

	public declare toName: globalThis.Map<number, string> | null

	constructor(__goscriptValue?: boolean, RWMutex$?: sync.RWMutex, lastFetched$?: time.Time, toIndex$?: globalThis.Map<string, number> | null, toName$?: globalThis.Map<number, string> | null) {
		this.RWMutex = RWMutex$ ?? $.markAsStructValue(new sync.RWMutex())
		this.lastFetched = lastFetched$ ?? $.markAsStructValue(new time.Time())
		this.toIndex = toIndex$ ?? (null! as globalThis.Map<string, number> | null)
		this.toName = toName$ ?? (null! as globalThis.Map<number, string> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): ipv6ZoneCache {
		return new ipv6ZoneCache(true, $.markAsStructValue($.cloneStructValue(this.RWMutex)), $.markAsStructValue($.cloneStructValue(this.lastFetched)), this.toIndex, this.toName)
	}

	public __goscriptAssign(source: ipv6ZoneCache): this {
		$.assignStruct(this.RWMutex, source.RWMutex)
		$.assignStruct(this.lastFetched, source.lastFetched)
		this.toIndex = source.toIndex
		this.toName = source.toName
		return this
	}

	public index(name: string): number {
		const zc: ipv6ZoneCache | $.VarRef<ipv6ZoneCache> | null = this;
		if ($.stringEqual(name, "")) {
			return 0
		}
		let updated = ipv6ZoneCache.prototype.update.call(zoneCache, null, false)
		zoneCache.value.RWMutex.RLock()
		let [index, ok] = $.mapGet<string, number, number>(zoneCache.value.toIndex, name, 0)
		zoneCache.value.RWMutex.RUnlock()
		if (!ok && !updated) {
			ipv6ZoneCache.prototype.update.call(zoneCache, null, true)
			zoneCache.value.RWMutex.RLock()
			let __goscriptTuple7: any = $.mapGet<string, number, number>(zoneCache.value.toIndex, name, 0)
			index = __goscriptTuple7[0]
			ok = __goscriptTuple7[1]
			zoneCache.value.RWMutex.RUnlock()
		}
		if (!ok) {
			let __goscriptTuple8: any = __goscript_parse.dtoi(name)
			index = __goscriptTuple8[0]
		}
		return index
	}

	public name(index: number): string {
		const zc: ipv6ZoneCache | $.VarRef<ipv6ZoneCache> | null = this;
		if (index == 0) {
			return ""
		}
		let updated = ipv6ZoneCache.prototype.update.call(zoneCache, null, false)
		zoneCache.value.RWMutex.RLock()
		let [name, ok] = $.mapGet<number, string, string>(zoneCache.value.toName, index, "")
		zoneCache.value.RWMutex.RUnlock()
		if (!ok && !updated) {
			ipv6ZoneCache.prototype.update.call(zoneCache, null, true)
			zoneCache.value.RWMutex.RLock()
			let __goscriptTuple9: any = $.mapGet<number, string, string>(zoneCache.value.toName, index, "")
			name = __goscriptTuple9[0]
			ok = __goscriptTuple9[1]
			zoneCache.value.RWMutex.RUnlock()
		}
		if (!ok) {
			name = strconv.Itoa(index)
		}
		return name
	}

	public update(ift: $.Slice<Interface>, force: boolean): boolean {
		const zc: ipv6ZoneCache | $.VarRef<ipv6ZoneCache> | null = this;
		let updated = false
		using __defer = new $.DisposableStack()
		const zc$: ipv6ZoneCache = zc == null ? $.pointerTarget<ipv6ZoneCache>(zc) : (zc as any).__isVarRef === true ? (zc as any).value : (zc as any).__goValue === undefined ? (zc as any) : $.pointerTarget<ipv6ZoneCache>(zc)
		void (zc$ as ipv6ZoneCache).RWMutex.Lock()
		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.RWMutex).Unlock() : sync.RWMutex.prototype.Unlock.call($.pointerValue<sync.RWMutex>(__receiver))))($.fieldRef($.unsafePointer($.pointedPart<ipv6ZoneCache>(zc), __goscriptStatic0()), "RWMutex")), __goscriptStatic1(), "sync.(*RWMutex).Unlock-fm")
		__defer.defer(() => { __goscriptDeferCallee0() })
		let now = $.markAsStructValue($.cloneStructValue(time.Now()))
		if (!force && $.markAsStructValue($.cloneStructValue((zc$ as ipv6ZoneCache).lastFetched)).After($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(now)).Add(-60000000000n))))) {
			const __goscriptReturn0: boolean = false
			updated = __goscriptReturn0
			__defer.dispose()
			return updated
		}
		$.assignStruct((zc$ as ipv6ZoneCache).lastFetched, now)
		if ($.sliceLen(ift) == 0) {
			let err: $.GoError = null! as $.GoError
			{
				let __goscriptTuple10: any = __goscript_interface_stub.interfaceTable(0)
				ift = __goscriptTuple10[0]
				err = __goscriptTuple10[1]
				if (err != null) {
					const __goscriptReturn1: boolean = false
					updated = __goscriptReturn1
					__defer.dispose()
					return updated
				}
			}
		}
		;(zc$ as ipv6ZoneCache).toIndex = $.makeMap<string, number>();
		;(zc$ as ipv6ZoneCache).toName = $.makeMap<number, string>()
		for (let __goscriptRangeTarget3 = ift, __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
			let ifi = ((__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as Interface)).clone()
			if (!$.stringEqual(ifi.Name, "")) {
				$.mapSet((zc$ as ipv6ZoneCache).toIndex, ifi.Name, ifi.Index)
				{
					let [, ok] = $.mapGet<number, string, string>((zc$ as ipv6ZoneCache).toName, ifi.Index, "")
					if (!ok) {
						$.mapSet((zc$ as ipv6ZoneCache).toName, ifi.Index, ifi.Name)
					}
				}
			}
		}
		const __goscriptReturn2: boolean = true
		updated = __goscriptReturn2
		__defer.dispose()
		return updated
		throw new globalThis.Error("goscript: unreachable return")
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
		"net.ipv6ZoneCache",
		() => new ipv6ZoneCache(),
		() => [{ name: "index", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }], pointerReceiver: true }, { name: "name", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "update", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Lock", args: [], returns: [], pointerReceiver: true }, { name: "RLock", args: [], returns: [], pointerReceiver: true }, { name: "RLocker", args: [], returns: [{ type: "sync.Locker" }], pointerReceiver: true }, { name: "RUnlock", args: [], returns: [], pointerReceiver: true }, { name: "TryLock", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "TryRLock", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "Unlock", args: [], returns: [], pointerReceiver: true }],
		ipv6ZoneCache,
		() => [{ name: "RWMutex", key: "RWMutex", type: "sync.RWMutex", anonymous: true, goSize: [24, 4] }, { name: "lastFetched", key: "lastFetched", type: "time.Time", goSize: [24, 8] }, { name: "toIndex", key: "toIndex", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")) }, { name: "toName", key: "toName", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("int"), /* @__PURE__ */ $.basicType("string")) }]
	)
}

export const FlagUp: Flags = 1

export const FlagBroadcast: Flags = 2

export const FlagLoopback: Flags = 4

export const FlagPointToPoint: Flags = 8

export const FlagMulticast: Flags = 16

export const FlagRunning: Flags = 32

export let errInvalidInterface: $.GoError = errors.New("invalid network interface")

export function __goscript_set_errInvalidInterface(__goscriptValue: $.GoError): void {
	errInvalidInterface = __goscriptValue
}

export let errInvalidInterfaceIndex: $.GoError = errors.New("invalid network interface index")

export function __goscript_set_errInvalidInterfaceIndex(__goscriptValue: $.GoError): void {
	errInvalidInterfaceIndex = __goscriptValue
}

export let errInvalidInterfaceName: $.GoError = errors.New("invalid network interface name")

export function __goscript_set_errInvalidInterfaceName(__goscriptValue: $.GoError): void {
	errInvalidInterfaceName = __goscriptValue
}

export let errNoSuchInterface: $.GoError = errors.New("no such network interface")

export function __goscript_set_errNoSuchInterface(__goscriptValue: $.GoError): void {
	errNoSuchInterface = __goscriptValue
}

export let errNoSuchMulticastInterface: $.GoError = errors.New("no such multicast network interface")

export function __goscript_set_errNoSuchMulticastInterface(__goscriptValue: $.GoError): void {
	errNoSuchMulticastInterface = __goscriptValue
}

export let flagNames: $.Slice<string> = $.arrayToSlice<string>(["up", "broadcast", "loopback", "pointtopoint", "multicast", "running"])

export function __goscript_set_flagNames(__goscriptValue: $.Slice<string>): void {
	flagNames = __goscriptValue
}

export function Flags_String(f: Flags): string {
	let s = ""
	for (let __goscriptRangeTarget0 = flagNames, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let name = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as string)
		if (($.wideUintAnd(f, ($.uint($.uint64Bit($.uint(i, 64)), 64)))) != 0) {
			if (!$.stringEqual(s, "")) {
				s += "|"
			}
			s += name
		}
	}
	if ($.stringEqual(s, "")) {
		s = "0"
	}
	return s
}

export function Interfaces(): [$.Slice<Interface>, $.GoError] {
	let __goscriptTuple2: any = __goscript_interface_stub.interfaceTable(0)
	let ift: $.Slice<Interface> = __goscriptTuple2[0]
	let err: $.GoError = __goscriptTuple2[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	if ($.sliceLen(ift) != 0) {
		ipv6ZoneCache.prototype.update.call(zoneCache, ift, false)
	}
	return [ift, null]
}

export function InterfaceAddrs(): [$.Slice<__goscript_net.Addr | null>, $.GoError] {
	let __goscriptTuple3: any = __goscript_interface_stub.interfaceAddrTable(null)
	let ifat: $.Slice<__goscript_net.Addr | null> = __goscriptTuple3[0]
	let err: $.GoError = __goscriptTuple3[1]
	if (err != null) {
		err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
	}
	return [ifat, err]
}

export function InterfaceByIndex(index: number): [Interface | $.VarRef<Interface> | null, $.GoError] {
	if (index <= 0) {
		return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, errInvalidInterfaceIndex), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let __goscriptTuple4: any = __goscript_interface_stub.interfaceTable(index)
	let ift: $.Slice<Interface> = __goscriptTuple4[0]
	let err: $.GoError = __goscriptTuple4[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let __goscriptTuple5: any = interfaceByIndex(ift, index)
	let ifi: Interface | $.VarRef<Interface> | null = __goscriptTuple5[0]
	err = __goscriptTuple5[1]
	if (err != null) {
		err = $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
	}
	return [ifi, err]
}

export function interfaceByIndex(ift: $.Slice<Interface>, index: number): [Interface | $.VarRef<Interface> | null, $.GoError] {
	for (let __goscriptRangeTarget1 = ift, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let ifi = $.varRef(((__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as Interface)).clone())
		if (index == ifi.value.Index) {
			return [ifi, null]
		}
	}
	return [null, errNoSuchInterface]
}

export function InterfaceByName(name: string): [Interface | $.VarRef<Interface> | null, $.GoError] {
	if ($.stringEqual(name, "")) {
		return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, errInvalidInterfaceName), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	let __goscriptTuple6: any = __goscript_interface_stub.interfaceTable(0)
	let ift: $.Slice<Interface> = __goscriptTuple6[0]
	let err: $.GoError = __goscriptTuple6[1]
	if (err != null) {
		return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, err), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
	}
	if ($.sliceLen(ift) != 0) {
		ipv6ZoneCache.prototype.update.call(zoneCache, ift, false)
	}
	for (let __goscriptRangeTarget2 = ift, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let ifi = $.varRef(((__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as Interface)).clone())
		if ($.stringEqual(name, ifi.value.Name)) {
			return [ifi, null]
		}
	}
	return [null, $.interfaceValue<$.GoError>(new __goscript_net.OpError(false, "route", "ip+net", null, null, errNoSuchInterface), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))]
}

export let zoneCache: $.VarRef<ipv6ZoneCache> = $.varRef(new ipv6ZoneCache(true, undefined, undefined, $.makeMap<string, number>(), $.makeMap<number, string>()))

export function __goscript_set_zoneCache(__goscriptValue: ipv6ZoneCache): void {
	$.assignStruct(zoneCache.value, __goscriptValue)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 64, align: 8, kind: "struct", create: () => new ipv6ZoneCache(), fields: [{ key: "RWMutex", offset: 0, layout: { size: 24, align: 4, kind: "reference", reference: "sync.RWMutex" } }, { key: "lastFetched", offset: 24, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "toIndex", offset: 48, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }, { key: "toName", offset: 56, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}
