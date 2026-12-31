// Generated file based on dnsconfig.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as bytealg from "@goscript/internal/bytealg/index.js"
import * as godebug from "@goscript/internal/godebug/index.js"
import * as strconv from "@goscript/internal/strconv/index.js"
import * as stringslite from "@goscript/internal/stringslite/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as runtime from "@goscript/runtime/index.js"
import * as sync from "@goscript/sync/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import * as dnsmessage from "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import "@goscript/unsafe/index.js"
import type * as singleflight from "@goscript/internal/singleflight/index.js"
import type * as fs from "@goscript/io/fs/index.js"
import * as __goscript_dnsclient_unix from "./dnsclient_unix.gs.ts"
import "@goscript/net/netip/index.js"
import "@goscript/slices/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/internal/nettrace/index.js"
import "@goscript/syscall/index.js"
import "@goscript/cmp/index.js"
import "@goscript/context/index.js"
import "@goscript/errors/index.js"
import "@goscript/internal/godebug/index.js"
import "@goscript/internal/strconv/index.js"
import "@goscript/internal/stringslite/index.js"
import "@goscript/io/index.js"
import "@goscript/os/index.js"
import "@goscript/runtime/index.js"
import "@goscript/sync/index.js"
import "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"

export class dnsConfig {
	public declare servers: $.Slice<string>

	public declare search: $.Slice<string>

	public declare ndots: number

	public declare timeout: time.Duration

	public declare attempts: number

	public declare rotate: boolean

	public declare unknownOpt: boolean

	public declare lookup: $.Slice<string>

	public declare err: $.GoError

	public declare mtime: time.Time

	public declare soffset: number

	public declare singleRequest: boolean

	public declare useTCP: boolean

	public declare trustAD: boolean

	public declare noReload: boolean

	constructor(__goscriptValue?: boolean, servers$?: $.Slice<string>, search$?: $.Slice<string>, ndots$?: number, timeout$?: time.Duration, attempts$?: number, rotate$?: boolean, unknownOpt$?: boolean, lookup$?: $.Slice<string>, err$?: $.GoError, mtime$?: time.Time, soffset$?: number, singleRequest$?: boolean, useTCP$?: boolean, trustAD$?: boolean, noReload$?: boolean) {
		this.servers = servers$ ?? (null! as $.Slice<string>)
		this.search = search$ ?? (null! as $.Slice<string>)
		this.ndots = ndots$ ?? 0
		this.timeout = timeout$ ?? 0n
		this.attempts = attempts$ ?? 0
		this.rotate = rotate$ ?? false
		this.unknownOpt = unknownOpt$ ?? false
		this.lookup = lookup$ ?? (null! as $.Slice<string>)
		this.err = err$ ?? (null! as $.GoError)
		this.mtime = mtime$ ?? $.markAsStructValue(new time.Time())
		this.soffset = soffset$ ?? 0
		this.singleRequest = singleRequest$ ?? false
		this.useTCP = useTCP$ ?? false
		this.trustAD = trustAD$ ?? false
		this.noReload = noReload$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): dnsConfig {
		return new dnsConfig(true, this.servers, this.search, this.ndots, this.timeout, this.attempts, this.rotate, this.unknownOpt, this.lookup, this.err, $.markAsStructValue($.cloneStructValue(this.mtime)), this.soffset, this.singleRequest, this.useTCP, this.trustAD, this.noReload)
	}

	public __goscriptAssign(source: dnsConfig): this {
		this.servers = source.servers
		this.search = source.search
		this.ndots = source.ndots
		this.timeout = source.timeout
		this.attempts = source.attempts
		this.rotate = source.rotate
		this.unknownOpt = source.unknownOpt
		this.lookup = source.lookup
		this.err = $.assignFieldValue(this.err, source.err)
		$.assignStruct(this.mtime, source.mtime)
		this.soffset = source.soffset
		this.singleRequest = source.singleRequest
		this.useTCP = source.useTCP
		this.trustAD = source.trustAD
		this.noReload = source.noReload
		return this
	}

	public isDefaultNS(): boolean {
		const c: dnsConfig | $.VarRef<dnsConfig> | null = this;
		const c$: dnsConfig = c == null ? $.pointerTarget<dnsConfig>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<dnsConfig>(c)
		return ($.sliceLen((c$ as dnsConfig).servers) == $.sliceLen(__goscript_get_defaultNS())) && ($.indexAddress((c$ as dnsConfig).servers!, 0) == $.indexAddress(__goscript_get_defaultNS()!, 0))
	}

	public nameList(name: string): $.Slice<string> {
		const conf: dnsConfig | $.VarRef<dnsConfig> | null = this;
		const conf$: dnsConfig = conf == null ? $.pointerTarget<dnsConfig>(conf) : (conf as any).__isVarRef === true ? (conf as any).value : (conf as any).__goValue === undefined ? (conf as any) : $.pointerTarget<dnsConfig>(conf)
		// Check name length (see isDomainName).
		let rooted = ($.stringLen(name) > 0) && ($.indexString(name, $.stringLen(name) - 1) == 46)
		if (($.stringLen(name) > 254) || (($.stringLen(name) == 254) && !rooted)) {
			return null
		}

		// If name is rooted (trailing dot), try only that name.
		if (rooted) {
			if (__goscript_dnsclient_unix.avoidDNS(name)) {
				return null
			}
			return $.arrayToSlice<string>([name])
		}

		let hasNdots = bytealg.CountString(name, 46) >= (conf$ as dnsConfig).ndots
		name += "."

		// Build list of search choices.
		let names: $.Slice<string> = $.makeSlice<string>(0, 1 + $.sliceLen((conf$ as dnsConfig).search), "string")
		// If name has enough dots, try unsuffixed first.
		if (hasNdots && !__goscript_dnsclient_unix.avoidDNS(name)) {
			names = $.appendOne(names, name)
		}
		// Try suffixes that are not too long (see isDomainName).
		for (let __goscriptRangeTarget0 = (conf$ as dnsConfig).search, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let suffix = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
			let fqdn = name + suffix
			if (!__goscript_dnsclient_unix.avoidDNS(fqdn) && ($.stringLen(fqdn) <= 254)) {
				names = $.appendOne(names, fqdn)
			}
		}
		// Try unsuffixed, if not tried first above.
		if (!hasNdots && !__goscript_dnsclient_unix.avoidDNS(name)) {
			names = $.appendOne(names, name)
		}
		return names
	}

	public serverOffset(): number {
		const c: dnsConfig | $.VarRef<dnsConfig> | null = this;
		const c$: dnsConfig = c == null ? $.pointerTarget<dnsConfig>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<dnsConfig>(c)
		if ((c$ as dnsConfig).rotate) {
			return $.uint(((atomic.AddUint32($.fieldRef($.unsafePointer($.pointedPart<dnsConfig>(c), __goscriptStatic0()), "soffset"), 1) - 1) >>> 0), 32)
		}
		return 0
	}

	static __typeInfo = $.registerStructType(
		"net.dnsConfig",
		() => new dnsConfig(),
		() => [{ name: "isDefaultNS", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "nameList", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }], pointerReceiver: true }, { name: "serverOffset", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("uint32") }], pointerReceiver: true }],
		dnsConfig,
		() => [{ name: "servers", key: "servers", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { name: "search", key: "search", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { name: "ndots", key: "ndots", type: /* @__PURE__ */ $.basicType("int") }, { name: "timeout", key: "timeout", type: /* @__PURE__ */ $.basicType("int64", "time.Duration") }, { name: "attempts", key: "attempts", type: /* @__PURE__ */ $.basicType("int") }, { name: "rotate", key: "rotate", type: /* @__PURE__ */ $.basicType("bool") }, { name: "unknownOpt", key: "unknownOpt", type: /* @__PURE__ */ $.basicType("bool") }, { name: "lookup", key: "lookup", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { name: "err", key: "err", type: "error" }, { name: "mtime", key: "mtime", type: "time.Time", goSize: [24, 8] }, { name: "soffset", key: "soffset", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "singleRequest", key: "singleRequest", type: /* @__PURE__ */ $.basicType("bool") }, { name: "useTCP", key: "useTCP", type: /* @__PURE__ */ $.basicType("bool") }, { name: "trustAD", key: "trustAD", type: /* @__PURE__ */ $.basicType("bool") }, { name: "noReload", key: "noReload", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export var defaultNS: $.Slice<string>

export function __goscript_init_defaultNS(): void {
	if (((defaultNS) as any) === undefined) {
		defaultNS = $.arrayToSlice<string>(["127.0.0.1:53", "[::1]:53"])
	}
}

export function __goscript_get_defaultNS(): $.Slice<string> {
	if (((defaultNS) as any) === undefined) {
		__goscript_init_defaultNS()
	}
	return defaultNS
}

export function __goscript_set_defaultNS(__goscriptValue: $.Slice<string>): void {
	defaultNS = __goscriptValue
}

export var getHostname: (() => [string, $.GoError] | globalThis.Promise<[string, $.GoError]>) | null

export function __goscript_init_getHostname(): void {
	if (((getHostname) as any) === undefined) {
		getHostname = os.Hostname
	}
}

export function __goscript_get_getHostname(): (() => [string, $.GoError] | globalThis.Promise<[string, $.GoError]>) | null {
	if (((getHostname) as any) === undefined) {
		__goscript_init_getHostname()
	}
	return getHostname
}

export function __goscript_set_getHostname(__goscriptValue: (() => [string, $.GoError] | globalThis.Promise<[string, $.GoError]>) | null): void {
	getHostname = __goscriptValue
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 152, align: 8, kind: "struct", create: () => new dnsConfig(), fields: [{ key: "servers", offset: 0, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }, { key: "search", offset: 24, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }, { key: "ndots", offset: 48, layout: { size: 8, align: 8, kind: "scalar", scalar: "int" } }, { key: "timeout", offset: 56, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }, { key: "attempts", offset: 64, layout: { size: 8, align: 8, kind: "scalar", scalar: "int" } }, { key: "rotate", offset: 72, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "unknownOpt", offset: 73, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "lookup", offset: 80, layout: { size: 24, align: 8, kind: "reference", reference: "slice" } }, { key: "err", offset: 104, layout: { size: 16, align: 8, kind: "reference", reference: "interface" } }, { key: "mtime", offset: 120, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "soffset", offset: 144, layout: { size: 4, align: 4, kind: "scalar", scalar: "uint32" } }, { key: "singleRequest", offset: 148, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "useTCP", offset: 149, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "trustAD", offset: 150, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }, { key: "noReload", offset: 151, layout: { size: 1, align: 1, kind: "scalar", scalar: "bool" } }] })
}
