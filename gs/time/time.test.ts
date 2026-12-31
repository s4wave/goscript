import { afterEach, describe, expect, it, vi } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import {
  After,
  AfterFunc,
  ANSIC,
  Date,
  Duration_Abs,
  Duration_Hours,
  Duration_Microseconds,
  Duration_Milliseconds,
  Duration_Minutes,
  Duration_Nanoseconds,
  Duration_Round,
  Duration_Seconds,
  Duration_String,
  Duration_Truncate,
  FixedZone,
  Friday,
  January,
  Kitchen,
  LoadLocation,
  LoadLocationFromTZData,
  Local,
  May,
  Microsecond,
  Millisecond,
  Minute,
  Month_String,
  NewTicker,
  NewTimer,
  Now,
  Parse,
  ParseDuration,
  ParseInLocation,
  RFC1123,
  RFC3339,
  RFC3339Nano,
  Saturday,
  Second,
  Since,
  Sleep,
  StampMicro,
  Sunday,
  Time,
  Unix,
  UnixMicro,
  UnixMilli,
  UTC,
} from './index.js'
import type { Month } from './index.js'

afterEach(() => {
  vi.useRealTimers()
})

describe('time.Duration_String', () => {
  it('formats common durations', () => {
    expect(Duration_String(0n)).toBe('0s')
    expect(Duration_String(1500n * Millisecond)).toBe('1.5s')
    expect(Duration_String(-1500n * Millisecond)).toBe('-1.5s')
    expect(Duration_String(2n * Second)).toBe('2s')
    expect(Duration_String(9n * Millisecond)).toBe('9ms')
    expect(Duration_String(1500n * Microsecond)).toBe('1.5ms')
    expect(Duration_String(1500n)).toBe($.goString('1.5\u00b5s'))
    expect(Duration_String(12n)).toBe('12ns')
  })
})

describe('time.Duration methods', () => {
  it('converts to integer and fractional units', () => {
    expect(Duration_Nanoseconds(1500n * Microsecond)).toBe(1500000n)
    expect(Duration_Microseconds(1500n * Microsecond)).toBe(1500n)
    expect(Duration_Milliseconds(1500n * Microsecond)).toBe(1n)
    expect(Duration_Seconds(1500n * Millisecond)).toBe(1.5)
    expect(Duration_Minutes(90n * Second)).toBe(1.5)
    expect(Duration_Hours(90n * Minute)).toBe(1.5)
  })

  it('rounds and truncates with Go duration semantics', () => {
    expect(Duration_Truncate(1500n * Millisecond, Second)).toBe(Second)
    expect(Duration_Truncate(-1500n * Millisecond, Second)).toBe(-Second)
    expect(Duration_Round(1500n * Millisecond, Second)).toBe(2n * Second)
    expect(Duration_Round(-1500n * Millisecond, Second)).toBe(-2n * Second)
    expect(Duration_Round(1500n * Millisecond, 0n)).toBe(1500n * Millisecond)
  })

  it('returns absolute values', () => {
    expect(Duration_Abs(2n * Second)).toBe(2n * Second)
    expect(Duration_Abs(-2n * Second)).toBe(2n * Second)
  })
})

describe('time.ParseDuration', () => {
  it('parses signed fractional durations across Go units', () => {
    expect(ParseDuration('1.5h')).toEqual([90n * Minute, null])
    expect(ParseDuration('-250ms')).toEqual([-250n * Millisecond, null])
    expect(ParseDuration($.goString('12µs'))).toEqual([12n * Microsecond, null])
    expect(ParseDuration('7us')).toEqual([7n * Microsecond, null])
    expect(ParseDuration('42ns')).toEqual([42n, null])
  })

  it('reports invalid duration text instead of guessing units', () => {
    const [value, err] = ParseDuration('10')

    expect(value).toBe(0n)
    expect(err?.Error()).toBe('time: missing unit in duration "10"')
  })
})

describe('time constants and timers', () => {
  it('exports layout and location constants', () => {
    expect(ANSIC).toBe('Mon Jan _2 15:04:05 2006')
    expect(RFC1123).toBe('Mon, 02 Jan 2006 15:04:05 MST')
    expect(RFC3339Nano).toBe('2006-01-02T15:04:05.999999999Z07:00')
    expect(Kitchen).toBe('3:04PM')
    expect(StampMicro).toBe('Jan _2 15:04:05.000000')
    expect(Local.String()).toBe('Local')
  })

  it('exports month and weekday constants directly', () => {
    const zeroMonth: Month = 0

    expect(zeroMonth).toBe(0)
    expect(January).toBe(1)
    expect(Month_String(May)).toBe('May')
    expect(Sunday).toBe(0)
    expect(Friday).toBe(5)
    expect(Saturday).toBe(6)
  })

  it('delivers NewTimer values on C', async () => {
    const timer = NewTimer(0n)
    const value = await timer.C!.receive()

    expect(value.Unix()).toBeGreaterThan(0)
  })

  it('delivers ticks, dropping those a receiver is late for', async () => {
    vi.useFakeTimers()
    const ticker = NewTicker(Millisecond)
    await vi.advanceTimersByTimeAsync(5)

    expect(ticker.C!.len()).toBe(1)
    expect((await ticker.C!.receive()).Unix()).toBeGreaterThan(0)
    await vi.advanceTimersByTimeAsync(1)
    ticker.Stop()
    expect(ticker.C!.len()).toBe(0)
  })

  it('After delivers only after its duration has elapsed', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new globalThis.Date('2000-01-01T00:00:00Z'))
    const received = After(Millisecond)!.receive()
    let delivered = false
    const observed = received.then((value) => {
      delivered = true
      return value
    })

    await vi.advanceTimersByTimeAsync(0)
    expect(delivered).toBe(false)

    await vi.advanceTimersByTimeAsync(1)
    const value = await observed
    expect(delivered).toBe(true)
    expect(value.Unix()).toBe(946684800n)
  })

  it('AfterFunc invokes its callback after the requested duration', async () => {
    vi.useFakeTimers()
    let calls = 0
    const timer = AfterFunc(2n * Millisecond, () => {
      calls++
    })

    await vi.advanceTimersByTimeAsync(1)
    expect(calls).toBe(0)

    await vi.advanceTimersByTimeAsync(1)
    expect(calls).toBe(1)
    timer.Stop()
  })

  it('Sleep resolves after the requested duration', async () => {
    vi.useFakeTimers()
    let resolved = false
    const slept = Sleep(Millisecond).then(() => {
      resolved = true
    })

    await vi.advanceTimersByTimeAsync(0)
    expect(resolved).toBe(false)

    await vi.advanceTimersByTimeAsync(1)
    await slept
    expect(resolved).toBe(true)
  })

  it('Sleep(0) lets host timers run in a polling loop', async () => {
    let done = false
    setTimeout(() => {
      done = true
    }, 1)
    for (let i = 0; !done; i++) {
      expect(i).toBeLessThan(100_000)
      await Sleep(0n)
    }
  })

  it('Sleep waits out a host timer that fires early', async () => {
    // The host timer fires on time, but the monotonic clock reads 0.05 ms
    // short of the deadline, as when Node fires setTimeout early.
    let clock = 0
    const now = vi.spyOn(performance, 'now').mockImplementation(() => clock)
    try {
      let resolved = false
      const slept = Sleep(Millisecond).then(() => {
        resolved = true
      })

      clock = 0.95
      await new Promise((resolve) => setTimeout(resolve, 5))
      expect(resolved).toBe(false)

      clock = 1
      await slept
      expect(resolved).toBe(true)
    } finally {
      now.mockRestore()
    }
  })
})

describe('time.Time.In', () => {
  it('returns the same instant in another fixed location', () => {
    const utc = Date(2025, May, 15, 1, 10, 42, 0, UTC)
    const pdt = FixedZone('PDT', -7 * 60 * 60)

    expect(utc.In(pdt).Format(RFC3339)).toBe('2025-05-14T18:10:42-07:00')
    expect(utc.In($.varRef(pdt)).Format(RFC3339)).toBe(
      '2025-05-14T18:10:42-07:00',
    )
  })

  it('compares instants across locations', () => {
    const utc = Date(2025, May, 15, 1, 10, 42, 0, UTC)
    const pdt = utc.In(FixedZone('PDT', -7 * 60 * 60))
    const later = Unix(utc.Unix(), 1n)

    expect(utc.Compare(pdt)).toBe(0)
    expect(utc.Compare(later)).toBe(-1)
    expect(later.Compare(pdt)).toBe(1)
  })

  it('panics for nil locations', () => {
    expect(() => new Time().In(null)).toThrow(
      'time: missing Location in call to Time.In',
    )
  })
})

describe('time.Time calendar and binary helpers', () => {
  it('round-trips Unix millisecond and microsecond constructors', () => {
    const millis = UnixMilli(1234567890123n)
    const micros = UnixMicro(1234567890123456n)

    expect(millis.UnixMilli()).toBe(1234567890123n)
    expect(millis.Unix()).toBe(1234567890n)
    expect(micros.UnixMicro()).toBe(1234567890123456n)
    expect(micros.Unix()).toBe(1234567890n)
  })

  it('constructs Unix times with normalized nanoseconds', () => {
    const fractional = Unix(1234567890n, 987654321n)
    const normalized = Unix(1234567890n, 1500000000n)

    expect(fractional.Unix()).toBe(1234567890n)
    expect(fractional.UnixNano()).toBe(1234567890987654321n)
    expect(normalized.Unix()).toBe(1234567891n)
    expect(normalized.UnixNano()).toBe(1234567891500000000n)
  })

  it('preserves fractional instants through formatting and persistence', () => {
    const nanos = 1789067045987654321n
    const value = Unix(0n, nanos).UTC()
    const text = value.Format(RFC3339Nano)
    const [restored, err] = Parse(RFC3339Nano, text)

    expect(value.UnixNano()).toBe(nanos)
    expect(value.Nanosecond()).toBe(987654321)
    expect(text).toBe('2026-09-10T19:04:05.987654321Z')
    expect(err).toBeNull()
    expect(restored.Equal(value)).toBe(true)
    expect(restored.Add(Second).Sub(value)).toBe(Second)
    expect(value.Add(-1n).UnixNano()).toBe(nanos - 1n)
    expect(UnixMilli(1789067045987n).UTC().Format(RFC3339Nano)).toBe(
      '2026-09-10T19:04:05.987Z',
    )
  })

  it('appends formatted text to byte slices', () => {
    const t = Date(2025, May, 15, 1, 10, 42, 0, UTC)
    const out = t.AppendFormat($.stringToBytes('ts='), RFC3339)

    expect(new TextDecoder().decode(out as Uint8Array)).toBe(
      'ts=2025-05-15T01:10:42Z',
    )
  })

  it('computes yearday in the receiver location', () => {
    const utc = Date(2025, January, 1, 1, 0, 0, 0, UTC)
    const pst = FixedZone('PST', -8 * 60 * 60)

    expect(utc.YearDay()).toBe(1)
    expect(utc.In(pst).YearDay()).toBe(366)
  })

  it('computes ISO weeks across year boundaries', () => {
    expect(Date(2020, 12, 31, 12, 0, 0, 0, UTC).ISOWeek()).toEqual([2020, 53])
    expect(Date(2021, January, 1, 12, 0, 0, 0, UTC).ISOWeek()).toEqual([
      2020, 53,
    ])
    expect(Date(2021, January, 4, 12, 0, 0, 0, UTC).ISOWeek()).toEqual([
      2021, 1,
    ])
  })

  it('marshals Go binary time encodings', () => {
    const utc = Date(2025, May, 15, 1, 10, 42, 123456789, UTC)
    const pdt = Date(
      2025,
      May,
      14,
      18,
      10,
      42,
      123456789,
      FixedZone('PDT', -7 * 60 * 60),
    )

    expect(utc.MarshalBinary()).toEqual([
      new Uint8Array([
        1, 0, 0, 0, 14, 223, 183, 54, 18, 7, 91, 205, 21, 255, 255,
      ]),
      null,
    ])
    expect(pdt.MarshalBinary()).toEqual([
      new Uint8Array([
        1, 0, 0, 0, 14, 223, 183, 54, 18, 7, 91, 205, 21, 254, 92,
      ]),
      null,
    ])
  })
})

describe('time location loading', () => {
  it('returns Go-style location tuples', () => {
    expect(LoadLocation('UTC')).toEqual([UTC, null])
    expect(LoadLocation('')).toEqual([UTC, null])
    expect(LoadLocation('Local')).toEqual([Local, null])

    const [missing, err] = LoadLocation('America/NotReal')
    expect(missing).toBeNull()
    expect(err?.Error()).toBe('unknown time zone America/NotReal')
  })

  it('loads the zones the host knows with their rules', () => {
    const [zone] = LoadLocation('America/New_York')
    const [fromData, err] = LoadLocationFromTZData(
      'America/New_York',
      new Uint8Array(),
    )
    const summer = Date(2025, 7, 1, 12, 0, 0, 0, zone)

    expect(summer.Zone()).toEqual(['EDT', -14400])
    expect(summer.IsDST()).toBe(true)
    expect(summer.AddDate(0, 6, 0).String()).toBe(
      '2026-01-01 12:00:00 -0500 EST',
    )
    expect(err).toBeNull()
    expect(summer.In(fromData).Hour()).toBe(12)
    expect(LoadLocationFromTZData('Custom/Zone', null)[1]?.Error()).toBe(
      'malformed time zone information',
    )
  })
})

describe('time zones near a transition', () => {
  const ny = LoadLocation('America/New_York')[0]!
  const parse = (value: string) => {
    const [t, err] = ParseInLocation('2006-01-02 15:04 MST', value, ny)
    expect(err).toBeNull()
    return t.UTC().Format(RFC3339)
  }

  it('knows both names of a zone on every day of the year', () => {
    // In the first weeks of summer time, the days half a year before and
    // after have summer time too.
    expect(parse('2026-03-20 12:00 EST')).toBe('2026-03-20T17:00:00Z')
    expect(parse('2026-03-20 12:00 EDT')).toBe('2026-03-20T16:00:00Z')
    for (let day = 1; day <= 365; day++) {
      const date = Date(2026, 1, day, 12, 0, 0, 0, UTC).Format('2006-01-02')
      expect(parse(date + ' 12:00 EST')).toBe(date + 'T17:00:00Z')
      expect(parse(date + ' 12:00 EDT')).toBe(date + 'T16:00:00Z')
    }
  })

  it('carries nanoseconds into the wall clock before finding its zone', () => {
    const date = (month: number, day: number, sec: number, nsec: number) =>
      Date(2026, month, day, 1, 59, sec, nsec, ny).Format(RFC3339Nano)
    expect(date(3, 8, 59, 1e9)).toBe('2026-03-08T01:00:00-05:00')
    expect(date(11, 1, 60, -1)).toBe('2026-11-01T01:59:59.999999999-04:00')
    expect(date(6, 1, 59, 2500000001)).toBe(
      '2026-06-01T02:00:01.500000001-04:00',
    )
  })
})

describe('time monotonic fractional-nanosecond Sub', () => {
  // performance.now() returns fractional milliseconds, so the monotonic field
  // can carry a fractional nanosecond value (performance.now() * 1e6). Sub/Since
  // must not pass that into BigInt(), which throws RangeError on non-integers.
  // Regression for the staging crash: BigInt(50099999.90463257) at Time.Sub.
  it('Sub does not throw on fractional monotonic readings', () => {
    const start = Time.fromUnix(0, 0, UTC, 1000.5)
    const end = Time.fromUnix(0, 0, UTC, 50099999.90463257)
    let d: bigint
    expect(() => {
      d = end.Sub(start)
    }).not.toThrow()
    expect(typeof d!).toBe('bigint')
    expect(d!).toBe(BigInt(Math.trunc(50099999.90463257 - 1000.5)))
  })

  it('Now stores an integer monotonic reading and Since stays integral', () => {
    const realNow = performance.now
    // Force a fractional sub-millisecond reading like a real browser clock.
    performance.now = () => 50.09999990463257
    try {
      const t0 = Now()
      performance.now = () => 60.1234567
      expect(() => Since(t0)).not.toThrow()
      const d = Since(t0)
      expect(typeof d).toBe('bigint')
    } finally {
      performance.now = realNow
    }
  })
})

describe('time local zone abbreviation', () => {
  const savedTZ = process.env.TZ
  afterEach(() => {
    process.env.TZ = savedTZ
  })

  it('names the local zone as Go does', () => {
    // The instant is in the northern summer, so daylight time applies where it exists.
    const at = Date(2026, 7 as Month, 1, 12, 0, 0, 0, UTC).Local()

    // A zone with an abbreviation is named by it.
    process.env.TZ = 'Europe/Amsterdam'
    expect(at.Zone()).toEqual(['CEST', 7200])
    expect(at.Format('MST')).toBe('CEST')
    process.env.TZ = 'America/New_York'
    expect(at.Zone()).toEqual(['EDT', -14400])

    // A zone without one is named by its offset.
    process.env.TZ = 'Asia/Dubai'
    expect(at.Zone()).toEqual(['+04', 14400])

    // The name is known where Intl gives an offset for a named zone.
    process.env.TZ = 'Asia/Kolkata'
    expect(at.Zone()).toEqual(['IST', 19800])
  })
})
