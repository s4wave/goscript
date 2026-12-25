// Generated file based on package_import_time.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as math from "@goscript/math/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/math/index.js"
import "@goscript/sync/atomic/index.js"

export async function main(): globalThis.Promise<void> {
	let now = $.markAsStructValue($.cloneStructValue(time.Now()))
	let setTime = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 15, 1, 10, 42, 0, time.UTC)))
	if ($.markAsStructValue($.cloneStructValue(now)).Sub($.markAsStructValue($.cloneStructValue(setTime))) < 86400000000000n) {
		await $.println("expected we are > 24 hrs past may 15, incorrect")
	}

	await $.println("preset time", $.markAsStructValue($.cloneStructValue(setTime)).String())
	await $.println("unix", $.markAsStructValue($.cloneStructValue(setTime)).Unix())
	await $.println("unix micro", $.markAsStructValue($.cloneStructValue(setTime)).UnixMicro())
	await $.println("unix nano", $.markAsStructValue($.cloneStructValue(setTime)).UnixNano())
	await $.println("unix milli", $.markAsStructValue($.cloneStructValue(setTime)).UnixMilli())

	// day, month, etc.
	await $.println("day", $.markAsStructValue($.cloneStructValue(setTime)).Day())
	await $.println("month", $.markAsStructValue($.cloneStructValue(setTime)).Month())
	await $.println("january", 1)
	await $.println("year", $.markAsStructValue($.cloneStructValue(setTime)).Year())
	await $.println("hour", $.markAsStructValue($.cloneStructValue(setTime)).Hour())
	await $.println("minute", $.markAsStructValue($.cloneStructValue(setTime)).Minute())
	await $.println("second", $.markAsStructValue($.cloneStructValue(setTime)).Second())
	await $.println("nanosecond", $.markAsStructValue($.cloneStructValue(setTime)).Nanosecond())
	let [year, month, day] = $.markAsStructValue($.cloneStructValue(setTime)).Date()
	await $.println("date tuple", year, month, day)
	let [hour, minute, second] = $.markAsStructValue($.cloneStructValue(setTime)).Clock()
	await $.println("clock tuple", hour, minute, second)
	let [zoneName, zoneOffset] = $.markAsStructValue($.cloneStructValue(setTime)).Zone()
	await $.println("zone tuple", zoneName, zoneOffset)
	await $.println("add date", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(setTime)).AddDate(1, 2, 3))).UTC())).Format(time.RFC3339))

	// other functions on setTime
	await $.println("weekday", time.Weekday_String($.markAsStructValue($.cloneStructValue(setTime)).Weekday()))
	await $.println("location", time.Location.prototype.String.call($.pointerValue<time.Location>($.markAsStructValue($.cloneStructValue(setTime)).Location())))
	await $.println("utc", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(setTime)).UTC())).Format("2006-01-02T15:04:05Z07:00"))
	await $.println("seconds", time.Duration_Seconds(($.int64Mul(1500n, 1000000n))))
	await $.println("duration string", time.Duration_String(($.int64Mul(1500n, 1000000n))))
	await $.println("negative duration before", $.markAsStructValue($.cloneStructValue(time.Now())).After($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(time.Now())).Add(-60000000000n)))))

	let [duration, durationErr] = time.ParseDuration("1.5s")
	await $.println("parsed duration", duration, durationErr == null)
	let [, badDurationErr] = time.ParseDuration("not-a-duration")
	await $.println("bad duration err", badDurationErr != null)

	let timer = time.AfterFunc(9223372036854775807n, $.functionValue(() => {
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
	await $.println("max duration timer stopped", (timer !== null && (timer as any).__isVarRef !== true && (timer as any).__goValue === undefined ? ((timer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(timer))))
	let maxDuration = 9223372036854775807n
	await $.println("max duration converted", maxDuration > 0n)

	let [parsed, parseErr] = time.Parse(time.RFC3339, "2025-05-15T01:10:42Z")
	await $.println("parsed time", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(parsed)).UTC())).Format(time.RFC3339), parseErr == null)
	await $.println("parsed nano", $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(parsed)).UTC())).Format(time.RFC3339Nano))
	let [, badParseErr] = time.Parse(time.RFC3339, "not-a-time")
	await $.println("bad time err", badParseErr != null)

	await marshal()
	await local()
	await timers()
}

export async function local(): globalThis.Promise<void> {
	let t = $.markAsStructValue($.cloneStructValue(time.Date(2026, 10, 13, 22, 30, 0, 0, time.UTC)))
	let l = $.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(t)).Local()))
	await $.println("local location", $.pointerEqual($.markAsStructValue($.cloneStructValue(l)).Location(), time.Local), $.markAsStructValue($.cloneStructValue(l)).Equal(t))
	let [, off] = $.markAsStructValue($.cloneStructValue(l)).Zone()
	let wall = (((($.markAsStructValue($.cloneStructValue(l)).Hour() * 3600) + ($.markAsStructValue($.cloneStructValue(l)).Minute() * 60)) - off) + (2 * 86400)) % 86400
	await $.println("local wall clock matches offset", wall == 81000)
	let [name, ] = $.markAsStructValue($.cloneStructValue(l)).Zone()
	await $.println("local zone name is an abbreviation", (!$.stringEqual(name, "")) && (!$.stringEqual(name, "Local")))
	await $.println("local zone name formats as MST", $.stringEqual($.markAsStructValue($.cloneStructValue(l)).Format("MST"), name))
	await $.println("now location", $.pointerEqual($.markAsStructValue($.cloneStructValue(time.Now())).Location(), time.Local))
	await $.println("unix location", $.pointerEqual($.markAsStructValue($.cloneStructValue(time.Unix(0n, 0n))).Location(), time.Local), $.pointerEqual($.markAsStructValue($.cloneStructValue(time.UnixMilli(0n))).Location(), time.Local))
	await $.println("local utc location", time.Location.prototype.String.call($.pointerValue<time.Location>($.markAsStructValue($.cloneStructValue($.markAsStructValue($.cloneStructValue(l)).UTC())).Location())))
	await $.println("unix equal", $.markAsStructValue($.cloneStructValue(time.Unix(1760394600n, 0n))).Equal($.markAsStructValue($.cloneStructValue(time.Date(2025, 10, 13, 22, 30, 0, 0, time.UTC)))))
}

export async function marshal(): globalThis.Promise<void> {
	let t = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 15, 1, 10, 42, 123456789, time.UTC)))
	let __goscriptTuple0: any = $.markAsStructValue($.cloneStructValue(t)).MarshalJSON()
	let b: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	await $.println("marshal json", $.bytesToString(b), err == null)
	let u = $.varRef($.markAsStructValue(new time.Time()))
	err = u.value.UnmarshalJSON(b)
	await $.println("unmarshal json", err == null, $.markAsStructValue($.cloneStructValue(u.value)).Equal($.markAsStructValue($.cloneStructValue(t))))
	await $.println("unmarshal json null", u.value.UnmarshalJSON(new Uint8Array([110, 117, 108, 108])) == null, $.markAsStructValue($.cloneStructValue(u.value)).Equal($.markAsStructValue($.cloneStructValue(t))))
	await $.println("unmarshal json number err", u.value.UnmarshalJSON(new Uint8Array([49, 50])) != null)

	let __goscriptTuple1: any = $.markAsStructValue($.cloneStructValue(t)).MarshalText()
	let text: $.Slice<number> = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	await $.println("marshal text", $.bytesToString(text), err == null)
	let v = $.varRef($.markAsStructValue(new time.Time()))
	await $.println("unmarshal text", v.value.UnmarshalText(text) == null, $.markAsStructValue($.cloneStructValue(v.value)).Equal(t))
	await $.println("unmarshal bad text", v.value.UnmarshalText(new Uint8Array([98, 97, 100])) != null, $.markAsStructValue($.cloneStructValue(v.value)).IsZero())

	let __goscriptTuple2: any = $.markAsStructValue($.cloneStructValue(time.Date(10000, 1, 1, 0, 0, 0, 0, time.UTC))).MarshalJSON()
	err = __goscriptTuple2[1]
	await $.println("marshal json year 10000 err", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

export async function timers(): globalThis.Promise<void> {
	let p: $.VarRef<atomic.Pointer<time.Timer>> = $.varRef($.markAsStructValue(new atomic.Pointer<time.Timer>()))
	p.value.Store(time.NewTimer(3600000000000n))
	let t = (p.value.Load() as time.Timer | $.VarRef<time.Timer> | null)
	await $.println("timer stop", (t !== null && (t as any).__isVarRef !== true && (t as any).__goValue === undefined ? ((t as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(t))), (t !== null && (t as any).__isVarRef !== true && (t as any).__goValue === undefined ? ((t as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(t))))
	await $.println("timer reset", (t !== null && (t as any).__isVarRef !== true && (t as any).__goValue === undefined ? ((t as any) as time.Timer).Reset(3600000000000n) : time.Timer.prototype.Reset.call($.pointerValue<time.Timer>(t), 3600000000000n)), (t !== null && (t as any).__isVarRef !== true && (t as any).__goValue === undefined ? ((t as any) as time.Timer).Reset(3600000000000n) : time.Timer.prototype.Reset.call($.pointerValue<time.Timer>(t), 3600000000000n)))
	void (t !== null && (t as any).__isVarRef !== true && (t as any).__goValue === undefined ? ((t as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(t)))
	await tickers()
	await binary()
}

export async function tickers(): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		let _try = $.functionValue(async (f: (() => void) | null) => {
			const __defer = new $.AsyncDisposableStack()
			try {
				__defer.defer(async () => { await (async () => {
					await $.println($.mustTypeAssert<string>($.recover(), /* @__PURE__ */ $.basicType("string")))
				})() })
				f!()
				await __defer.dispose()
			} catch (e) {
				await __defer.disposePanic(e)
				if (!$.recovered(e)) {
					throw e
				}
			}
		}, ({ kind: $.TypeKind.Function, params: [({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo))
		await _try($.functionValue(() => {
			time.NewTicker(0n)
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		let hourly = time.NewTicker(3600000000000n)
		__defer.defer(() => { (hourly !== null && (hourly as any).__isVarRef !== true && (hourly as any).__goValue === undefined ? ((hourly as any) as time.Ticker).Stop() : time.Ticker.prototype.Stop.call($.pointerValue<time.Ticker>(hourly))) })
		await _try($.functionValue(() => {
			void (hourly !== null && (hourly as any).__isVarRef !== true && (hourly as any).__goValue === undefined ? ((hourly as any) as time.Ticker).Reset(-1n) : time.Ticker.prototype.Reset.call($.pointerValue<time.Ticker>(hourly), -1n))
		}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)))
		await $.println("tick zero", time.Tick(0n) == null)
		let ticker = time.NewTicker(1000000n)
		let ticker$: time.Ticker = ticker == null ? $.pointerTarget<time.Ticker>(ticker) : (ticker as any).__isVarRef === true ? (ticker as any).value : (ticker as any).__goValue === undefined ? (ticker as any) : $.pointerTarget<time.Ticker>(ticker)
		await time.Sleep(20000000n)
		await $.chanRecv((ticker$ as time.Ticker).C)
		void (ticker !== null && (ticker as any).__isVarRef !== true && (ticker as any).__goValue === undefined ? ((ticker as any) as time.Ticker).Stop() : time.Ticker.prototype.Stop.call($.pointerValue<time.Ticker>(ticker)))
		const [__goscriptSelect0HasReturn, __goscriptSelect0Value] = await $.selectStatement<any, void>([
			{
				id: 0,
				isSend: false,
				channel: (ticker$ as time.Ticker).C,
				onSelected: async (__goscriptSelect0Result) => {
					await $.println("stale tick")
				}
			},
			{
				id: -1,
				isSend: false,
				channel: null,
				onSelected: async (__goscriptSelect0Result) => {
					await $.println("no stale tick")
				}
			}
		], true)
		if (__goscriptSelect0HasReturn) {
			return __goscriptSelect0Value
		}
		let timer = time.NewTimer(0n)
		await time.Sleep(5000000n)
		await $.println("timer not received", (timer !== null && (timer as any).__isVarRef !== true && (timer as any).__goValue === undefined ? ((timer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(timer))), (timer !== null && (timer as any).__isVarRef !== true && (timer as any).__goValue === undefined ? ((timer as any) as time.Timer).Stop() : time.Timer.prototype.Stop.call($.pointerValue<time.Timer>(timer))))
		await __defer.dispose()
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	}
}

export async function binary(): globalThis.Promise<void> {
	let t = $.markAsStructValue($.cloneStructValue(time.Date(2025, 5, 15, 1, 10, 42, 123456789, time.FixedZone("X", 3601))))
	let __goscriptTuple3: any = $.markAsStructValue($.cloneStructValue(t)).MarshalBinary()
	let b: $.Slice<number> = __goscriptTuple3[0]
	let err: $.GoError = __goscriptTuple3[1]
	let u = $.varRef($.markAsStructValue(new time.Time()))
	await $.println("binary", $.sliceLen(b), err == null, u.value.UnmarshalBinary(b) == null, $.markAsStructValue($.cloneStructValue(u.value)).Equal(t), $.markAsStructValue($.cloneStructValue(u.value)).String())
	await $.println((__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>(u.value.UnmarshalBinary(null)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>(u.value.UnmarshalBinary($.goSlice(b, undefined, 3))).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "time.Timer", zero: () => $.markAsStructValue(new time.Timer()) }})
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}
