// Generated file based on hosts.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as bytealg from "@goscript/internal/bytealg/index.js"
import * as fs from "@goscript/io/fs/index.js"
import * as netip from "@goscript/net/netip/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import * as os from "@goscript/os/index.js"
import * as __goscript_dnsclient from "./dnsclient.gs.ts"
import * as __goscript_hook_unix from "./hook_unix.gs.ts"
import * as __goscript_parse from "./parse.gs.ts"
import "@goscript/io/fs/index.js"
import "@goscript/os/index.js"
import "./hook_unix.gs.ts"

export class byName {
	public declare addrs: $.Slice<string>

	public declare canonicalName: string

	constructor(__goscriptValue?: boolean, addrs$?: $.Slice<string>, canonicalName$?: string) {
		this.addrs = addrs$ ?? (null! as $.Slice<string>)
		this.canonicalName = canonicalName$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): byName {
		return new byName(true, this.addrs, this.canonicalName)
	}

	public __goscriptAssign(source: byName): this {
		this.addrs = source.addrs
		this.canonicalName = source.canonicalName
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.byName",
		() => new byName(),
		[],
		byName,
		() => [{ name: "addrs", key: "addrs", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }, { name: "canonicalName", key: "canonicalName", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export const cacheMaxAge: time.Duration = 5000000000n

export function parseLiteralIP(addr: string): string {
	let [ip, err] = netip.ParseAddr(addr)
	if (err != null) {
		return ""
	}
	return ip.String()
}

export let hosts: $.VarRef<{"Mutex": sync.Mutex, "byName": globalThis.Map<string, byName> | null, "byAddr": globalThis.Map<string, $.Slice<string>> | null, "expire": time.Time, "path": string, "mtime": time.Time, "size": bigint}> = $.varRef($.anonymousStructValue({"Mutex": $.markAsStructValue(new sync.Mutex()), "byName": null, "byAddr": null, "expire": $.markAsStructValue(new time.Time()), "path": "", "mtime": $.markAsStructValue(new time.Time()), "size": 0n}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Mutex", $.methodSignature("Lock", [], [], true)), $.promotedMethod("Mutex", $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true)), $.promotedMethod("Mutex", $.methodSignature("Unlock", [], [], true))], fields: [/* @__PURE__ */ $.structField("Mutex", "sync.Mutex", [0], 0, true, { anonymous: true, goSize: [8, 4] }), /* @__PURE__ */ $.structField("byName", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "net.byName"), [1], 8, false, { pkgPath: "net" }), /* @__PURE__ */ $.structField("byAddr", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), [2], 16, false, { pkgPath: "net" }), /* @__PURE__ */ $.structField("expire", "time.Time", [3], 24, false, { pkgPath: "net", goSize: [24, 8] }), /* @__PURE__ */ $.structField("path", /* @__PURE__ */ $.basicType("string"), [4], 48, false, { pkgPath: "net" }), /* @__PURE__ */ $.structField("mtime", "time.Time", [5], 64, false, { pkgPath: "net", goSize: [24, 8] }), /* @__PURE__ */ $.structField("size", /* @__PURE__ */ $.basicType("int64"), [6], 88, false, { pkgPath: "net" })] }))

export function __goscript_set_hosts(__goscriptValue: {"Mutex": sync.Mutex, "byName": globalThis.Map<string, byName> | null, "byAddr": globalThis.Map<string, $.Slice<string>> | null, "expire": time.Time, "path": string, "mtime": time.Time, "size": bigint}): void {
	$.assignStruct(hosts.value, __goscriptValue)
}

export async function readHosts(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let now = $.markAsStructValue($.cloneStructValue(time.Now()))
	let hp = __goscript_hook_unix.hostsFilePath

	if (($.markAsStructValue($.cloneStructValue(now)).Before($.markAsStructValue($.cloneStructValue(hosts.value.expire))) && ($.stringEqual(hosts.value.path, hp))) && ($.len(hosts.value.byName) > 0)) {
		return
	}
	let [mtime, size, err] = await __goscript_parse.stat(hp)
	if ((((err == null) && ($.stringEqual(hosts.value.path, hp))) && $.markAsStructValue($.cloneStructValue(hosts.value.mtime)).Equal($.markAsStructValue($.cloneStructValue(mtime)))) && (hosts.value.size == size)) {
		$.assignStruct(hosts.value.expire, $.markAsStructValue($.cloneStructValue(now)).Add(5000000000n))
		return
	}

	let hs = $.makeMap<string, byName>()
	let _is = $.makeMap<string, $.Slice<string>>()

	let __goscriptTuple0: any = await __goscript_parse.open(hp)
	let __goscriptShadow0: __goscript_parse.file | $.VarRef<__goscript_parse.file> | null = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	if (err != null) {
		if (!errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(fs.ErrNotExist)!) && !errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(fs.ErrPermission)!)) {
			return
		}
	}

	if (__goscriptShadow0 != null) {
		__defer.defer(async () => { await (__goscriptShadow0 !== null && (__goscriptShadow0 as any).__isVarRef !== true && (__goscriptShadow0 as any).__goValue === undefined ? ((__goscriptShadow0 as any) as __goscript_parse.file).close() : __goscript_parse.file.prototype.close.call(__goscriptShadow0)) })
		for (let [line, ok] = await (__goscriptShadow0 !== null && (__goscriptShadow0 as any).__isVarRef !== true && (__goscriptShadow0 as any).__goValue === undefined ? ((__goscriptShadow0 as any) as __goscript_parse.file).readLine() : __goscript_parse.file.prototype.readLine.call(__goscriptShadow0)); ok; [line, ok] = await (__goscriptShadow0 !== null && (__goscriptShadow0 as any).__isVarRef !== true && (__goscriptShadow0 as any).__goValue === undefined ? ((__goscriptShadow0 as any) as __goscript_parse.file).readLine() : __goscript_parse.file.prototype.readLine.call(__goscriptShadow0))) {
			{
				let i: number = bytealg.IndexByteString(line, 35)
				if (i >= 0) {
					// Discard comments.
					line = $.sliceStringOrBytes(line, 0, i)
				}
			}
			let f = __goscript_parse.getFields(line)
			if ($.sliceLen(f) < 2) {
				continue
			}
			let addr = parseLiteralIP($.plainSliceIndex(f!, 0))
			if ($.stringEqual(addr, "")) {
				continue
			}

			let canonical = ""
			for (let __goscriptSliceWindow0 = $.sliceRange(f), i = 1; i < __goscriptSliceWindow0.length; i++) {
				let name = __goscript_dnsclient.absDomainName(((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as string))
				let h = $.stringToBytes(((__goscriptSliceWindow0.backing as any[])[$.windowSlot(__goscriptSliceWindow0, i)] as string))
				__goscript_parse.lowerASCIIBytes(h)
				let key = __goscript_dnsclient.absDomainName($.bytesToString(h))

				if (i == 1) {
					canonical = key
				}

				$.mapSet(_is, addr, $.appendOne($.mapGet<string, $.Slice<string>, $.Slice<string>>(_is, addr, null)[0], name))

				{
					let [v, __goscriptShadow1] = $.mapGet<string, byName, byName>(hs, key, new byName(true))
					if (__goscriptShadow1) {
						$.mapSet(hs, key, new byName(true, $.appendOne(v.addrs, addr), v.canonicalName))
						continue
					}
				}

				$.mapSet(hs, key, new byName(true, $.arrayToSlice<string>([addr]), canonical))
			}
		}
	}
	// Update the data cache.
	$.assignStruct(hosts.value.expire, $.markAsStructValue($.cloneStructValue(now)).Add(5000000000n))
	hosts.value.path = hp
	hosts.value.byName = hs
	hosts.value.byAddr = _is
	$.assignStruct(hosts.value.mtime, mtime)
	hosts.value.size = size
}

export async function lookupStaticHost(host: string): globalThis.Promise<[$.Slice<string>, string]> {
	using __defer = new $.DisposableStack()
	await hosts.value.Mutex.Lock()
	const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef($.unsafePointer(hosts.value, __goscriptStatic0()), "Mutex")), __goscriptStatic1(), "sync.(*Mutex).Unlock-fm")
	__defer.defer(() => { __goscriptDeferCallee0() })
	await readHosts()
	if ($.len(hosts.value.byName) != 0) {
		if (__goscript_parse.hasUpperCase(host)) {
			let lowerHost: $.Slice<number> = $.stringToBytes(host)
			__goscript_parse.lowerASCIIBytes(lowerHost)
			host = $.bytesToString(lowerHost)
		}
		{
			let __goscriptTuple1: any = $.mapGet<string, byName, byName>(hosts.value.byName, __goscript_dnsclient.absDomainName(host), new byName(true))
			let __goscriptShadow2: byName = __goscriptTuple1[0]
			let ok: boolean = __goscriptTuple1[1]
			if (ok) {
				let ipsCp = $.makeSlice<string>($.sliceLen(__goscriptShadow2.addrs), undefined, "string")
				$.copy(ipsCp, __goscriptShadow2.addrs)
				return [ipsCp, __goscriptShadow2.canonicalName]
			}
		}
	}
	return [null, ""]
}

export async function lookupStaticAddr(addr: string): globalThis.Promise<$.Slice<string>> {
	using __defer = new $.DisposableStack()
	await hosts.value.Mutex.Lock()
	const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as sync.Mutex).Unlock() : sync.Mutex.prototype.Unlock.call($.pointerValue<sync.Mutex>(__receiver))))($.fieldRef($.unsafePointer(hosts.value, __goscriptStatic0()), "Mutex")), __goscriptStatic1(), "sync.(*Mutex).Unlock-fm")
	__defer.defer(() => { __goscriptDeferCallee1() })
	await readHosts()
	addr = parseLiteralIP(addr)
	if ($.stringEqual(addr, "")) {
		return null
	}
	if ($.len(hosts.value.byAddr) != 0) {
		let __goscriptShadow3 = hosts.value
		{
			let __goscriptTuple2: any = $.mapGet<string, $.Slice<string>, $.Slice<string>>(__goscriptShadow3.byAddr, addr, null)
			let __goscriptShadow4: $.Slice<string> = __goscriptTuple2[0]
			let ok: boolean = __goscriptTuple2[1]
			if (ok) {
				let hostsCp = $.makeSlice<string>($.sliceLen(__goscriptShadow4), undefined, "string")
				$.copy(hostsCp, __goscriptShadow4)
				return hostsCp
			}
		}
	}
	return null
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ size: 96, align: 8, kind: "struct", create: () => $.anonymousStructValue({}, { kind: $.TypeKind.Struct, methods: [$.promotedMethod("Mutex", $.methodSignature("Lock", [], [], true)), $.promotedMethod("Mutex", $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true)), $.promotedMethod("Mutex", $.methodSignature("Unlock", [], [], true))], fields: [/* @__PURE__ */ $.structField("Mutex", "sync.Mutex", [0], 0, true, { anonymous: true, goSize: [8, 4] }), /* @__PURE__ */ $.structField("byName", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), "net.byName"), [1], 8, false, { pkgPath: "net" }), /* @__PURE__ */ $.structField("byAddr", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), [2], 16, false, { pkgPath: "net" }), /* @__PURE__ */ $.structField("expire", "time.Time", [3], 24, false, { pkgPath: "net", goSize: [24, 8] }), /* @__PURE__ */ $.structField("path", /* @__PURE__ */ $.basicType("string"), [4], 48, false, { pkgPath: "net" }), /* @__PURE__ */ $.structField("mtime", "time.Time", [5], 64, false, { pkgPath: "net", goSize: [24, 8] }), /* @__PURE__ */ $.structField("size", /* @__PURE__ */ $.basicType("int64"), [6], 88, false, { pkgPath: "net" })] }), fields: [{ key: "Mutex", offset: 0, layout: { size: 8, align: 4, kind: "reference", reference: "sync.Mutex" } }, { key: "byName", offset: 8, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }, { key: "byAddr", offset: 16, layout: { size: 8, align: 8, kind: "reference", reference: "map" } }, { key: "expire", offset: 24, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "path", offset: 48, layout: { size: 16, align: 8, kind: "reference", reference: "string" } }, { key: "mtime", offset: 64, layout: { size: 24, align: 8, kind: "reference", reference: "time.Time" } }, { key: "size", offset: 88, layout: { size: 8, align: 8, kind: "scalar", scalar: "int64" } }] })
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}
