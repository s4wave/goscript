// Generated file based on nss.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as bytealg from "@goscript/internal/bytealg/index.js"
import * as os from "@goscript/os/index.js"
import * as sync from "@goscript/sync/index.js"
import * as time from "@goscript/time/index.js"
import * as fs from "@goscript/io/fs/index.js"
import * as __goscript_parse from "./parse.gs.ts"
import "@goscript/io/fs/index.js"

export class nsswitchConfig {
	public declare initOnce: sync.Once

	// ch is used as a semaphore that only allows one lookup at a
	// time to recheck nsswitch.conf
	public declare ch: $.Channel<{}> | null

	public declare lastChecked: time.Time

	public declare mu: sync.Mutex

	public declare nssConf: nssConf | $.VarRef<nssConf> | null

	constructor(__goscriptValue?: boolean, initOnce$?: sync.Once, ch$?: $.Channel<{}> | null, lastChecked$?: time.Time, mu$?: sync.Mutex, nssConf$?: nssConf | $.VarRef<nssConf> | null) {
		this.initOnce = initOnce$ ?? $.markAsStructValue(new sync.Once())
		this.ch = ch$ ?? (null! as $.Channel<{}> | null)
		this.lastChecked = lastChecked$ ?? $.markAsStructValue(new time.Time())
		this.mu = mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.nssConf = nssConf$ ?? (null! as nssConf | $.VarRef<nssConf> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nsswitchConfig {
		return new nsswitchConfig(true, $.markAsStructValue($.cloneStructValue(this.initOnce)), this.ch, $.markAsStructValue($.cloneStructValue(this.lastChecked)), $.markAsStructValue($.cloneStructValue(this.mu)), this.nssConf)
	}

	public __goscriptAssign(source: nsswitchConfig): this {
		$.assignStruct(this.initOnce, source.initOnce)
		this.ch = source.ch
		$.assignStruct(this.lastChecked, source.lastChecked)
		$.assignStruct(this.mu, source.mu)
		this.nssConf = source.nssConf
		return this
	}

	public async acquireSema(): globalThis.Promise<void> {
		const conf: nsswitchConfig | $.VarRef<nsswitchConfig> | null = this;
		await $.chanSend($.pointerValue<nsswitchConfig>(conf).ch, {})
	}

	public async init(): globalThis.Promise<void> {
		const conf: nsswitchConfig | $.VarRef<nsswitchConfig> | null = this;
		const conf$: nsswitchConfig = conf == null ? $.pointerTarget<nsswitchConfig>(conf) : (conf as any).__isVarRef === true ? (conf as any).value : (conf as any).__goValue === undefined ? (conf as any) : $.pointerTarget<nsswitchConfig>(conf);
		;(conf$ as nsswitchConfig).nssConf = await parseNSSConfFile("/etc/nsswitch.conf")
		$.assignStruct((conf$ as nsswitchConfig).lastChecked, time.Now());
		;(conf$ as nsswitchConfig).ch = $.makeChannel<{}>(1, {}, "both")
	}

	public async releaseSema(): globalThis.Promise<void> {
		const conf: nsswitchConfig | $.VarRef<nsswitchConfig> | null = this;
		await $.chanRecv($.pointerValue<nsswitchConfig>(conf).ch)
	}

	public async tryAcquireSema(): globalThis.Promise<boolean> {
		const conf: nsswitchConfig | $.VarRef<nsswitchConfig> | null = this;
		const __goscriptSelect0 = await $.selectStatement([[$.pointerValue<nsswitchConfig>(conf).ch, {}]], true)
		switch (__goscriptSelect0.id) {
			case 0:
			{
				return true
				break
			}
			default:
			{
				return false
				break
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async tryUpdate(): globalThis.Promise<void> {
		const conf: nsswitchConfig | $.VarRef<nsswitchConfig> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const conf$: nsswitchConfig = conf == null ? $.pointerTarget<nsswitchConfig>(conf) : (conf as any).__isVarRef === true ? (conf as any).value : (conf as any).__goValue === undefined ? (conf as any) : $.pointerTarget<nsswitchConfig>(conf)
		await (conf$ as nsswitchConfig).initOnce.Do($.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as nsswitchConfig).init() : nsswitchConfig.prototype.init.call(__receiver)))(conf), __goscriptStatic0(), "net.(*nsswitchConfig).init-fm"))

		// Ensure only one update at a time checks nsswitch.conf
		if (!await (conf !== null && (conf as any).__isVarRef !== true && (conf as any).__goValue === undefined ? ((conf as any) as nsswitchConfig).tryAcquireSema() : nsswitchConfig.prototype.tryAcquireSema.call(conf))) {
			return
		}
		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as nsswitchConfig).releaseSema() : nsswitchConfig.prototype.releaseSema.call(__receiver)))(conf), __goscriptStatic0(), "net.(*nsswitchConfig).releaseSema-fm")
		__defer.defer(async () => { await __goscriptDeferCallee0() })

		let now = $.markAsStructValue($.cloneStructValue(time.Now()))
		if ($.markAsStructValue($.cloneStructValue((conf$ as nsswitchConfig).lastChecked)).After($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(now)).Add(-5000000000n))))) {
			return
		}
		$.assignStruct((conf$ as nsswitchConfig).lastChecked, now)

		let mtime = $.markAsStructValue(new time.Time())
		{
			let [fi, err] = await os.Stat("/etc/nsswitch.conf")
			if (err == null) {
				mtime = $.assignStruct(mtime, ((__goscriptAwait = (fi !== null && (fi as any).__isVarRef !== true && ((fi as any).__goValue === undefined || (fi as any).__goType?.charCodeAt(0) !== 42) ? (fi as Exclude<fs.FileInfo, null>) : $.pointerValue<Exclude<fs.FileInfo, null>>(fi)).ModTime(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as time.Time))
			}
		}
		if ($.markAsStructValue($.cloneStructValue(mtime)).Equal($.markAsStructValue($.cloneStructValue($.pointerValue<nssConf>((conf$ as nsswitchConfig).nssConf).mtime)))) {
			return
		}

		let __goscriptShadow0 = await parseNSSConfFile("/etc/nsswitch.conf")
		void (conf$ as nsswitchConfig).mu.Lock();
		;(conf$ as nsswitchConfig).nssConf = __goscriptShadow0
		void (conf$ as nsswitchConfig).mu.Unlock()
	}

	static __typeInfo = $.registerStructType(
		"net.nsswitchConfig",
		() => new nsswitchConfig(),
		() => [{ name: "acquireSema", args: [], returns: [], pointerReceiver: true }, { name: "init", args: [], returns: [], pointerReceiver: true }, { name: "releaseSema", args: [], returns: [], pointerReceiver: true }, { name: "tryAcquireSema", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "tryUpdate", args: [], returns: [], pointerReceiver: true }],
		nsswitchConfig,
		() => [{ name: "initOnce", key: "initOnce", type: "sync.Once", goSize: [12, 4] }, { name: "ch", key: "ch", type: /* @__PURE__ */ $.channelType({ kind: $.TypeKind.Struct, methods: [], fields: [] }, "both") }, { name: "lastChecked", key: "lastChecked", type: "time.Time", goSize: [24, 8] }, { name: "mu", key: "mu", type: "sync.Mutex", goSize: [8, 4] }, { name: "nssConf", key: "nssConf", type: /* @__PURE__ */ $.pointerType("net.nssConf") }]
	)
}

export class nssConf {
	public declare mtime: time.Time

	public declare err: $.GoError

	public declare sources: globalThis.Map<string, $.Slice<nssSource>> | null

	constructor(__goscriptValue?: boolean, mtime$?: time.Time, err$?: $.GoError, sources$?: globalThis.Map<string, $.Slice<nssSource>> | null) {
		this.mtime = mtime$ ?? $.markAsStructValue(new time.Time())
		this.err = err$ ?? (null! as $.GoError)
		this.sources = sources$ ?? (null! as globalThis.Map<string, $.Slice<nssSource>> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nssConf {
		return new nssConf(true, $.markAsStructValue($.cloneStructValue(this.mtime)), this.err, this.sources)
	}

	public __goscriptAssign(source: nssConf): this {
		$.assignStruct(this.mtime, source.mtime)
		this.err = $.assignFieldValue(this.err, source.err)
		this.sources = source.sources
		return this
	}

	static __typeInfo = $.registerStructType(
		"net.nssConf",
		() => new nssConf(),
		[],
		nssConf,
		() => [{ name: "mtime", key: "mtime", type: "time.Time", goSize: [24, 8] }, { name: "err", key: "err", type: "error" }, { name: "sources", key: "sources", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType("net.nssSource")) }]
	)
}

export class nssSource {
	public declare source: string

	public declare criteria: $.Slice<nssCriterion>

	constructor(__goscriptValue?: boolean, source$?: string, criteria$?: $.Slice<nssCriterion>) {
		this.source = source$ ?? ""
		this.criteria = criteria$ ?? (null! as $.Slice<nssCriterion>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nssSource {
		return new nssSource(true, this.source, this.criteria)
	}

	public __goscriptAssign(source: nssSource): this {
		this.source = source.source
		this.criteria = source.criteria
		return this
	}

	public standardCriteria(): boolean {
		const s = this;
		for (let __goscriptRangeTarget0 = s.criteria, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			let crit = ((__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as nssCriterion)).clone()
			if (!crit.standardStatusAction(i == ($.sliceLen(s.criteria) - 1))) {
				return false
			}
		}
		return true
	}

	static __typeInfo = $.registerStructType(
		"net.nssSource",
		() => new nssSource(),
		() => [{ name: "standardCriteria", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }],
		nssSource,
		() => [{ name: "source", key: "source", type: /* @__PURE__ */ $.basicType("string") }, { name: "criteria", key: "criteria", type: /* @__PURE__ */ $.sliceType("net.nssCriterion") }]
	)
}

export class nssCriterion {
	public declare negate: boolean

	public declare status: string

	public declare action: string

	constructor(__goscriptValue?: boolean, negate$?: boolean, status$?: string, action$?: string) {
		this.negate = negate$ ?? false
		this.status = status$ ?? ""
		this.action = action$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): nssCriterion {
		return new nssCriterion(true, this.negate, this.status, this.action)
	}

	public __goscriptAssign(source: nssCriterion): this {
		this.negate = source.negate
		this.status = source.status
		this.action = source.action
		return this
	}

	public standardStatusAction(last: boolean): boolean {
		const c = this;
		if (c.negate) {
			return false
		}
		let def = ""
		switch (c.status) {
			case "success":
			{
				def = "return"
				break
			}
			case "notfound":
			case "unavail":
			case "tryagain":
			{
				def = "continue"
				break
			}
			default:
			{
				return false
				break
			}
		}
		if (last && ($.stringEqual(c.action, "return"))) {
			return true
		}
		return $.stringEqual(c.action, def)
	}

	static __typeInfo = $.registerStructType(
		"net.nssCriterion",
		() => new nssCriterion(),
		() => [{ name: "standardStatusAction", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }] }],
		nssCriterion,
		() => [{ name: "negate", key: "negate", type: /* @__PURE__ */ $.basicType("bool") }, { name: "status", key: "status", type: /* @__PURE__ */ $.basicType("string") }, { name: "action", key: "action", type: /* @__PURE__ */ $.basicType("string") }]
	)
}

export const nssConfigPath: string = "/etc/nsswitch.conf"

export let nssConfig: $.VarRef<nsswitchConfig> = $.varRef(new nsswitchConfig(true))

export function __goscript_set_nssConfig(__goscriptValue: nsswitchConfig): void {
	$.assignStruct(nssConfig.value, __goscriptValue)
}

export async function getSystemNSS(): globalThis.Promise<nssConf | $.VarRef<nssConf> | null> {
	await nsswitchConfig.prototype.tryUpdate.call(nssConfig)
	nssConfig.value.mu.Lock()
	let __goscriptShadow1 = nssConfig.value.nssConf
	nssConfig.value.mu.Unlock()
	return __goscriptShadow1
}

export async function parseNSSConfFile(file: string): globalThis.Promise<nssConf | $.VarRef<nssConf> | null> {
	await using __defer = new $.AsyncDisposableStack()
	let __goscriptTuple0: any = await __goscript_parse.open(file)
	let f: __goscript_parse.file | $.VarRef<__goscript_parse.file> | null = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		return new nssConf(false, undefined, err)
	}
	__defer.defer(async () => { await (f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as __goscript_parse.file).close() : __goscript_parse.file.prototype.close.call(f)) })
	let __goscriptTuple1: any = await (f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as __goscript_parse.file).stat() : __goscript_parse.file.prototype.stat.call(f))
	let mtime: time.Time = __goscriptTuple1[0]
	err = __goscriptTuple1[2]
	if (err != null) {
		return new nssConf(false, undefined, err)
	}

	let __goscriptShadow2 = await parseNSSConf(f)
	$.assignStruct($.pointerValue<nssConf>(__goscriptShadow2).mtime, mtime)
	return __goscriptShadow2
}

export async function parseNSSConf(f: __goscript_parse.file | $.VarRef<__goscript_parse.file> | null): globalThis.Promise<nssConf | $.VarRef<nssConf> | null> {
	let __goscriptShadow3 = new nssConf()
	for (let [line, ok] = await (f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as __goscript_parse.file).readLine() : __goscript_parse.file.prototype.readLine.call(f)); ok; [line, ok] = await (f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as __goscript_parse.file).readLine() : __goscript_parse.file.prototype.readLine.call(f))) {
		line = __goscript_parse.trimSpace(__goscript_parse.removeComment(line))
		if ($.stringLen(line) == 0) {
			continue
		}
		let colon = bytealg.IndexByteString(line, 58)
		if (colon == -1) {
			$.pointerValue<nssConf>(__goscriptShadow3).err = errors.New("no colon on line")
			return __goscriptShadow3
		}
		let db = __goscript_parse.trimSpace($.sliceStringOrBytes(line, undefined, colon))
		let srcs = $.sliceStringOrBytes(line, colon + 1, undefined)
		while (true) {
			srcs = __goscript_parse.trimSpace(srcs)
			if ($.stringLen(srcs) == 0) {
				break
			}
			let sp: number = bytealg.IndexByteString(srcs, 32)
			let src = ""
			if (sp == -1) {
				src = srcs
				srcs = ""
			} else {
				src = $.sliceStringOrBytes(srcs, undefined, sp)
				srcs = __goscript_parse.trimSpace($.sliceStringOrBytes(srcs, sp + 1, undefined))
			}
			let criteria: $.Slice<nssCriterion> = null! as $.Slice<nssCriterion>
			// See if there's a criteria block in brackets.
			if (($.stringLen(srcs) > 0) && ($.indexString(srcs, 0) == 91)) {
				let bclose: number = bytealg.IndexByteString(srcs, 93)
				if (bclose == -1) {
					$.pointerValue<nssConf>(__goscriptShadow3).err = errors.New("unclosed criterion bracket")
					return __goscriptShadow3
				}
				let err: $.GoError = null! as $.GoError
				let __goscriptTuple2: any = await parseCriteria($.sliceStringOrBytes(srcs, 1, bclose))
				criteria = __goscriptTuple2[0]
				err = __goscriptTuple2[1]
				if (err != null) {
					$.pointerValue<nssConf>(__goscriptShadow3).err = errors.New("invalid criteria: " + $.sliceStringOrBytes(srcs, 1, bclose))
					return __goscriptShadow3
				}
				srcs = $.sliceStringOrBytes(srcs, bclose + 1, undefined)
			}
			if ($.pointerValue<nssConf>(__goscriptShadow3).sources == null) {
				$.pointerValue<nssConf>(__goscriptShadow3).sources = $.makeMap<string, $.Slice<nssSource>>()
			}
			$.mapSet($.pointerValue<nssConf>(__goscriptShadow3).sources, db, $.appendOne($.mapGet<string, $.Slice<nssSource>, $.Slice<nssSource>>($.pointerValue<nssConf>(__goscriptShadow3).sources, db, null)[0], new nssSource(true, src, criteria)))
		}
	}
	return __goscriptShadow3
}

export async function parseCriteria(x: string): globalThis.Promise<[$.Slice<nssCriterion>, $.GoError]> {
	let c: $.Slice<nssCriterion> = null! as $.Slice<nssCriterion>
	let err: $.GoError = null! as $.GoError
	err = await __goscript_parse.foreachField(x, $.functionValue((f: string): $.GoError => {
		let not = false
		if (($.stringLen(f) > 0) && ($.indexString(f, 0) == 33)) {
			not = true
			f = $.sliceStringOrBytes(f, 1, undefined)
		}
		if ($.stringLen(f) < 3) {
			return errors.New("criterion too short")
		}
		let eq = bytealg.IndexByteString(f, 61)
		if (eq == -1) {
			return errors.New("criterion lacks equal sign")
		}
		if (__goscript_parse.hasUpperCase(f)) {
			let lower: $.Slice<number> = $.stringToBytes(f)
			__goscript_parse.lowerASCIIBytes(lower)
			f = $.bytesToString(lower)
		}
		c = $.appendOne(c, new nssCriterion(true, not, $.sliceStringOrBytes(f, undefined, eq), $.sliceStringOrBytes(f, eq + 1, undefined)))
		return null
	}, __goscriptStatic1()))
	return [c, err]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any
