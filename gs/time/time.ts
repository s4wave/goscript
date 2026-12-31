import * as $ from '../builtin/index.js'
import {
  RFC3339,
  RFC3339Nano,
  Parse,
  formatTime,
  longDayNames,
  longMonthNames,
  quote,
} from './format.js'
import { FixedZone, Local, type Location, UTC } from './zoneinfo.js'

// zeroTimeMillis is the Unix time in milliseconds of the zero Time,
// January 1, year 1, 00:00:00 UTC, as in Go.
const zeroTimeMillis = -62135596800000

const millisecondsPerDay = 24 * 60 * 60 * 1000

// Time represents a time instant with nanosecond precision.
export class Time {
  // __typeInfo registers Time with the runtime type system. Its fields are the
  // unexported state that == compares and map keys hash, as Go compares the
  // wall clock, monotonic reading and location of a Time; the cached Date of
  // the calendar is not one.
  static __goscriptPointerMethods = [
    'GobDecode',
    'UnmarshalBinary',
    'UnmarshalJSON',
    'UnmarshalText',
  ]

  static __typeInfo = $.registerStructType(
    'time.Time',
    () => new Time(),
    [],
    Time,
    () => [
      timeField('_wallMs', $.basicType('float64'), 0),
      timeField('_nsec', $.basicType('int'), 1),
      timeField('_monotonic', $.basicType('float64'), 2),
      timeField('_locationField', $.pointerType('time.Location'), 3),
    ],
  )

  // The wall clock is the whole milliseconds since the zero time and the
  // nanoseconds within the millisecond, kept as numbers so that arithmetic
  // and copies make no Date, and the zero Time has only zero fields, as in
  // Go. The monotonic reading is in nanoseconds, or 0 for none; Go's readings
  // start at 1. The calendar is the Date whose UTC fields are the date and
  // clock of the time in its location, made when first needed.
  private _wallMs = 0
  private _nsec = 0
  private _monotonic = 0
  private _location = UTC
  private _calendar?: globalThis.Date

  // _locationField is the location as == compares it and reflect sees it:
  // nil for UTC, as Go stores the location of a Time.
  private get _locationField(): Location | null {
    return this._location === UTC ? null : this._location
  }

  private get calendar(): globalThis.Date {
    return (this._calendar ??= new globalThis.Date(
      this.unixMs() + this.zoneOffset() * 1000,
    ))
  }

  // fromUnix returns the time ms milliseconds and nsec nanoseconds after the
  // Unix epoch, carrying whole milliseconds of nsec into ms.
  public static fromUnix(
    ms: number,
    nsec: number,
    location: Location = Local,
    monotonic = 0,
  ): Time {
    const time = new Time()
    const milliseconds = Math.floor(nsec / 1000000)
    time._wallMs = ms - zeroTimeMillis + milliseconds
    time._nsec = nsec - milliseconds * 1000000
    time._monotonic = monotonic
    time._location = location
    return time
  }

  // unixMs returns the whole milliseconds since the Unix epoch.
  private unixMs(): number {
    return this._wallMs + zeroTimeMillis
  }

  // zoneOffset returns the seconds east of UTC in use at the time.
  public zoneOffset(): number {
    return this._location.offsetAt(this.unixMs())
  }

  // clone returns a copy of this Time instance, which shares the Date of
  // the wall clock, since neither ever changes.
  public clone(): Time {
    // The copy is a new Time with the fields of t.
    const time = new Time()
    time.__goscriptAssign(this)
    return time
  }

  // __goscriptAssign copies the time u into this Time, as assignStruct does
  // for a value of the same struct type.
  public __goscriptAssign(u: Time): void {
    // All fields are copied, the cached Date with them.
    this._wallMs = u._wallMs
    this._nsec = u._nsec
    this._monotonic = u._monotonic
    this._location = u._location
    this._calendar = u._calendar
  }

  // Unix returns t as a Unix time, the number of seconds elapsed since January 1, 1970 UTC
  public Unix(): bigint {
    return BigInt(Math.floor((this._wallMs + zeroTimeMillis) / 1000))
  }

  // UnixMilli returns t as a Unix time, the number of milliseconds elapsed since January 1, 1970 UTC
  public UnixMilli(): bigint {
    return BigInt(this._wallMs + zeroTimeMillis)
  }

  // UnixMicro returns t as a Unix time, the number of microseconds elapsed since January 1, 1970 UTC
  public UnixMicro(): bigint {
    return (
      BigInt(this._wallMs + zeroTimeMillis) * 1000n +
      BigInt(Math.floor(this._nsec / 1000))
    )
  }

  // UnixNano returns t as a Unix time, the number of nanoseconds elapsed since January 1, 1970 UTC
  // A time outside the range of an int64 wraps, as in Go.
  public UnixNano(): bigint {
    return BigInt.asIntN(
      64,
      BigInt(this._wallMs + zeroTimeMillis) * 1000000n + BigInt(this._nsec),
    )
  }

  // Weekday returns the day of the week specified by t.
  public Weekday(): Weekday {
    return this.calendar.getUTCDay()
  }

  // Day returns the day of the month specified by t.
  public Day(): number {
    return this.calendar.getUTCDate()
  }

  // Month returns the month of the year specified by t.
  public Month(): Month {
    return this.calendar.getUTCMonth() + 1
  }

  // Year returns the year in which t occurs.
  public Year(): number {
    return this.calendar.getUTCFullYear()
  }

  // Hour returns the hour within the day specified by t, in the range [0, 23].
  public Hour(): number {
    return this.calendar.getUTCHours()
  }

  // Minute returns the minute offset within the hour specified by t, in the
  // range [0, 59].
  public Minute(): number {
    return this.calendar.getUTCMinutes()
  }

  // Second returns the second offset within the minute specified by t, in the
  // range [0, 59].
  public Second(): number {
    return this.calendar.getUTCSeconds()
  }

  // Nanosecond returns the nanosecond offset within the second specified by t,
  // in the range [0, 999999999].
  public Nanosecond(): number {
    const ms = this._wallMs % 1000
    return (ms < 0 ? ms + 1000 : ms) * 1000000 + this._nsec
  }

  // Date returns the year, month, and day in which t occurs.
  public Date(): [number, Month, number] {
    return [this.Year(), this.Month(), this.Day()]
  }

  // Clock returns the hour, minute, and second within the day specified by t.
  public Clock(): [number, number, number] {
    return [this.Hour(), this.Minute(), this.Second()]
  }

  // YearDay returns the day of the year specified by t, starting at 1.
  public YearDay(): number {
    const start = dateMillis(this.Year(), 1, 1)
    return (
      Math.floor((this.calendar.getTime() - start) / millisecondsPerDay) + 1
    )
  }

  // ISOWeek returns the ISO 8601 year and week number in which t occurs, which
  // are those of the Thursday in the same week.
  public ISOWeek(): [number, number] {
    const days = 4 - (this.Weekday() || 7)
    const thursday = new Time()
    thursday._wallMs =
      this.calendar.getTime() - zeroTimeMillis + days * millisecondsPerDay
    return [thursday.Year(), Math.floor((thursday.YearDay() - 1) / 7) + 1]
  }

  // Zone returns the abbreviated name of the zone in effect at time t, such as
  // "CET", and its offset in seconds east of UTC.
  public Zone(): [string, number] {
    return [this._location.abbreviationAt(this.unixMs()), this.zoneOffset()]
  }

  // ZoneBounds returns the bounds of the time zone in effect at the time. The
  // zone begins at the first and the next one at the second; each is the zero
  // Time where the zone goes back to the beginning or on forever.
  public ZoneBounds(): [Time, Time] {
    const [start, end] = this._location.boundsAt(this.unixMs())
    const at = (ms: number | undefined) =>
      ms === undefined ? new Time() : Time.fromUnix(ms, 0, this._location)
    return [at(start), at(end)]
  }

  // IsDST reports whether the zone in effect at time t is Daylight Saving Time,
  // which has the larger offset of the year.
  public IsDST(): boolean {
    const [january, july] = [1, 7].map((month) =>
      this._location.offsetAt(dateMillis(this.Year(), month, 1)),
    )
    return this.zoneOffset() > Math.min(january, july)
  }

  // Location returns the time zone information associated with t.
  public Location(): Location {
    return this._location
  }

  // Local returns t with the location set to local time.
  public Local(): Time {
    return this.at(Local)
  }

  // UTC returns t with the location set to UTC.
  public UTC(): Time {
    return this.at(UTC)
  }

  // In returns a copy of t representing the same instant in loc. A nil loc
  // panics.
  public In(loc: Location | $.VarRef<Location> | null): Time {
    if (loc === null) {
      return $.panic('time: missing Location in call to Time.In')
    }
    return this.at($.pointerValue(loc))
  }

  // at returns t in location, without the monotonic reading.
  private at(location: Location): Time {
    return Time.fromUnix(this.unixMs(), this._nsec, location)
  }

  // Format returns a textual representation of the time value formatted
  // according to the layout, which shows the reference time
  // "Mon Jan 2 15:04:05 MST 2006".
  public Format(layout: string): string {
    return formatTime(this, layout)
  }

  // AppendFormat is like Format but appends the textual representation to b.
  public AppendFormat(b: $.Bytes, layout: string): $.Bytes {
    return $.appendSlice(b, $.stringToBytes(this.Format(layout)))
  }

  // String returns the time formatted with the layout
  // "2006-01-02 15:04:05.999999999 -0700 MST", and the monotonic reading, if
  // any, in seconds. The form is for debugging, as in Go.
  public String(): string {
    const text = this.Format('2006-01-02 15:04:05.999999999 -0700 MST')
    if (this._monotonic === 0) {
      return text
    }
    const nanos = BigInt(Math.trunc(Math.abs(this._monotonic)))
    const sign = this._monotonic < 0 ? '-' : '+'
    const fraction = String(nanos % 1000000000n).padStart(9, '0')
    return text + ' m=' + sign + String(nanos / 1000000000n) + '.' + fraction
  }

  // GoString returns t as Go source text, as the %#v verb shows it.
  public GoString(): string {
    const [year, month, day] = this.Date()
    const location =
      this._location === UTC ? 'time.UTC'
      : this._location === Local ? 'time.Local'
      : 'time.Location(' + quote(this._location.String()) + ')'
    const fields = [year, 'time.' + Month_String(month), day, ...this.Clock()]
    return (
      'time.Date(' + [...fields, this.Nanosecond(), location].join(', ') + ')'
    )
  }

  // AppendBinary appends the version, the seconds since the zero time, the
  // nanoseconds and the zone offset in minutes to b. A second version adds the
  // seconds of the zone offset.
  public AppendBinary(b: $.Bytes): [$.Bytes, $.GoError] {
    const utc = this._location === UTC
    const offset = utc ? -60 : this.zoneOffset()
    const minutes = Math.trunc(offset / 60)
    if ((minutes === -1 && !utc) || minutes < -32768 || minutes > 32767) {
      return [b, $.newError('Time.MarshalBinary: unexpected zone offset')]
    }
    const seconds = offset % 60
    const bytes = new Uint8Array(seconds === 0 ? 15 : 16)
    const view = new DataView(bytes.buffer)
    view.setUint8(0, seconds === 0 ? 1 : 2)
    view.setBigInt64(1, BigInt(Math.floor(this._wallMs / 1000)))
    view.setInt32(9, this.Nanosecond())
    view.setInt16(13, minutes)
    if (seconds !== 0) {
      view.setInt8(15, seconds)
    }
    return [b === null ? bytes : $.appendSlice(b, bytes), null]
  }

  // MarshalBinary implements encoding.BinaryMarshaler.
  public MarshalBinary(): [$.Bytes, $.GoError] {
    return this.AppendBinary(null)
  }

  // UnmarshalBinary implements encoding.BinaryUnmarshaler.
  public UnmarshalBinary(data: $.Bytes): $.GoError {
    const bytes = $.bytesToUint8Array(data)
    const fail = (message: string) =>
      $.newError('Time.UnmarshalBinary: ' + message)
    if (bytes.length === 0) {
      return fail('no data')
    }
    const version = bytes[0]
    if (version !== 1 && version !== 2) {
      return fail('unsupported version')
    }
    if (bytes.length !== 14 + version) {
      return fail('invalid length')
    }

    // The zone is UTC, Local if it has the offset at the time, or fixed.
    const view = new DataView(bytes.buffer, bytes.byteOffset)
    const ms = Number(view.getBigInt64(1)) * 1000 + zeroTimeMillis
    const offset =
      view.getInt16(13) * 60 + (version === 2 ? view.getInt8(15) : 0)
    const zone =
      offset === -60 ? UTC
      : offset === Local.offsetAt(ms) ? Local
      : FixedZone('', offset)
    this.__goscriptAssign(Time.fromUnix(ms, view.getInt32(9), zone))
    return null
  }

  // GobEncode implements the gob.GobEncoder interface.
  public GobEncode(): [$.Bytes, $.GoError] {
    return this.MarshalBinary()
  }

  // GobDecode implements the gob.GobDecoder interface.
  public GobDecode(data: $.Bytes): $.GoError {
    return this.UnmarshalBinary(data)
  }

  // MarshalJSON implements json.Marshaler. The time is a quoted string in
  // RFC 3339 format with sub-second precision.
  public MarshalJSON(): [$.Bytes, $.GoError] {
    const [text, err] = this.formatRFC3339('MarshalJSON')
    return [err === null ? $.stringToBytes('"' + text + '"') : null, err]
  }

  // UnmarshalJSON implements json.Unmarshaler. The time must be a quoted
  // string in RFC 3339 format; null is a no-op.
  public UnmarshalJSON(data: $.Bytes): $.GoError {
    const text = $.bytesToString(data)
    if (text === 'null') {
      return null
    }
    if (text.length < 2 || text[0] !== '"' || text[text.length - 1] !== '"') {
      return $.newError('Time.UnmarshalJSON: input is not a JSON string')
    }
    return this.setFromRFC3339(text.slice(1, -1))
  }

  // AppendText implements encoding.TextAppender, in the format of MarshalText.
  public AppendText(b: $.Bytes): [$.Bytes, $.GoError] {
    const [text, err] = this.formatRFC3339('AppendText')
    return [err === null ? $.appendSlice(b, $.stringToBytes(text)) : null, err]
  }

  // MarshalText implements encoding.TextMarshaler. The time is formatted
  // in RFC 3339 format with sub-second precision.
  public MarshalText(): [$.Bytes, $.GoError] {
    const [text, err] = this.formatRFC3339('MarshalText')
    return [err === null ? $.stringToBytes(text) : null, err]
  }

  // UnmarshalText implements encoding.TextUnmarshaler. The time must be in
  // RFC 3339 format.
  public UnmarshalText(data: $.Bytes): $.GoError {
    return this.setFromRFC3339($.bytesToString(data))
  }

  // formatRFC3339 formats t in RFC 3339 format with sub-second precision,
  // which has a year of four digits and a zone offset below 24 hours. method
  // prefixes the error for others.
  private formatRFC3339(method: string): [string, $.GoError] {
    const range =
      this.Year() < 0 || this.Year() > 9999 ? 'year outside of range [0,9999]'
      : Math.abs(this.zoneOffset()) >= 86400 ?
        'timezone hour outside of range [0,23]'
      : ''
    return range === '' ?
        [this.Format(RFC3339Nano), null]
      : ['', $.newError('Time.' + method + ': ' + range)]
  }

  // setFromRFC3339 parses value in RFC 3339 format and sets t to the result,
  // which is the zero Time if value does not parse.
  private setFromRFC3339(value: string): $.GoError {
    const [parsed, err] = Parse(RFC3339, value)
    this.__goscriptAssign(parsed)
    return err
  }

  // Sub returns the duration t-u. If both times have monotonic readings, the
  // duration is that between them. A duration outside the range of Duration
  // is the maximum or minimum Duration, as in Go.
  public Sub(u: Time): Duration {
    // Monotonic readings are integer nanoseconds. Truncate defensively:
    // BigInt() throws a RangeError on any fractional input, and this
    // Sub/Since path is a hard crash boundary the browser asset reader hits
    // during startup.
    if (this._monotonic !== 0 && u._monotonic !== 0) {
      return BigInt(Math.trunc(this._monotonic - u._monotonic))
    }

    // The wall clocks of times less than about 104 days apart differ by
    // fewer nanoseconds than a number holds exactly.
    const diffMs = this._wallMs - u._wallMs
    const diffNs = this._nsec - u._nsec
    if (diffMs > -maxExactDiffMs && diffMs < maxExactDiffMs) {
      return BigInt(diffMs * 1000000 + diffNs)
    }

    // Other differences are computed exactly and saturate.
    const diff = BigInt(diffMs) * 1000000n + BigInt(diffNs)
    if (diff > maxDurationBig) {
      return maxDurationBig
    }
    return diff < minDurationBig ? minDurationBig : diff
  }

  // Add adds the duration d to t, returning the sum. A monotonic reading is
  // moved by d too.
  public Add(d: Duration): Time {
    // A duration that a number holds exactly is added as a number, carrying
    // its whole milliseconds into the milliseconds of the wall clock.
    const durationNs = Number(d)
    const monotonic = this._monotonic !== 0 ? this._monotonic + durationNs : 0
    if (Number.isSafeInteger(durationNs)) {
      const subMs = durationNs % 1000000
      return Time.fromUnix(
        this.unixMs() + (durationNs - subMs) / 1000000,
        this._nsec + subMs,
        this._location,
        monotonic,
      )
    }

    // A longer duration is split exactly.
    return Time.fromUnix(
      this.unixMs() + Number(d / 1000000n),
      this._nsec + Number(d % 1000000n),
      this._location,
      monotonic,
    )
  }

  // AddDate returns the time corresponding to adding the given number of years,
  // months, and days to t, normalized as Date does.
  public AddDate(years: number, months: number, days: number): Time {
    const [year, month, day] = this.Date()
    return Date(
      year + years,
      month + months,
      day + days,
      ...this.Clock(),
      this.Nanosecond(),
      this._location,
    )
  }

  // Equal reports whether t and u represent the same time instant
  // Uses monotonic clock if both times have it
  public Equal(u: Time): boolean {
    // Monotonic readings compare when both times have one.
    if (this._monotonic !== 0 && u._monotonic !== 0) {
      return this._monotonic === u._monotonic
    }

    // Otherwise the wall clocks compare.
    return this._wallMs === u._wallMs && this._nsec === u._nsec
  }

  // IsZero reports whether t is the zero time, January 1, year 1, 00:00:00 UTC.
  public IsZero(): boolean {
    return this._wallMs === 0 && this._nsec === 0
  }

  // Before reports whether the time instant t is before u
  // Uses monotonic clock if both times have it
  public Before(u: Time): boolean {
    // Monotonic readings compare when both times have one.
    if (this._monotonic !== 0 && u._monotonic !== 0) {
      return this._monotonic < u._monotonic
    }

    // Otherwise the wall clocks compare.
    const thisMs = this._wallMs
    const uMs = u._wallMs
    return thisMs < uMs || (thisMs === uMs && this._nsec < u._nsec)
  }

  // After reports whether the time instant t is after u
  // Uses monotonic clock if both times have it
  public After(u: Time): boolean {
    // Monotonic readings compare when both times have one.
    if (this._monotonic !== 0 && u._monotonic !== 0) {
      return this._monotonic > u._monotonic
    }

    // Otherwise the wall clocks compare.
    const thisMs = this._wallMs
    const uMs = u._wallMs
    return thisMs > uMs || (thisMs === uMs && this._nsec > u._nsec)
  }

  // Compare returns -1 if t is before u, +1 if t is after u, and 0 if they are
  // the same instant. Uses monotonic clock if both times have it
  public Compare(u: Time): number {
    if (this.Before(u)) {
      return -1
    }
    if (this.After(u)) {
      return 1
    }
    return 0
  }

  // Round returns the result of rounding t to the nearest multiple of d since
  // the zero time, halfway values rounding up, without a monotonic reading.
  // A d of zero or less returns t without the reading.
  public Round(d: Duration): Time {
    // The result has no monotonic reading.
    const t = this.at(this._location)
    if (d <= 0n) {
      return t
    }

    // The remainder below half of d rounds down, others up.
    const r = t.sinceZeroModulo(d)
    return r + r < d ? t.Add(-r) : t.Add(d - r)
  }

  // Truncate returns the result of rounding t down to a multiple of d since
  // the zero time, without a monotonic reading. A d of zero or less returns t
  // without the reading.
  public Truncate(d: Duration): Time {
    // The result has no monotonic reading.
    const t = this.at(this._location)
    if (d <= 0n) {
      return t
    }

    // The remainder is removed.
    return t.Add(-t.sinceZeroModulo(d))
  }

  // sinceZeroModulo returns the time since the zero time modulo d, in [0, d),
  // also for times before the zero time.
  private sinceZeroModulo(d: Duration): Duration {
    // The remainder of a time before the zero time is moved into [0, d).
    const sinceZero = BigInt(this._wallMs) * 1000000n + BigInt(this._nsec)
    const r = sinceZero % d
    return r < 0n ? r + d : r
  }
}

// timeField describes the unexported field of Time at index.
function timeField(
  name: string,
  type: $.TypeInfo | string,
  index: number,
): $.StructFieldInfo {
  return $.structField(name, type, [index], index * 8, false, {
    pkgPath: 'time',
  })
}

// dateMillis returns the Unix time in milliseconds of the start of a day in
// UTC, normalizing a month or day outside its usual range. Date.UTC would take
// the years 0 to 99 as 1900 to 1999.
function dateMillis(year: number, month: number, day: number): number {
  return new globalThis.Date(0).setUTCFullYear(year, month - 1, day)
}

// Duration represents a span of time (nanoseconds).
export type Duration = bigint

// Common durations.
export const Nanosecond: Duration = 1n
export const Microsecond: Duration = 1000n
export const Millisecond: Duration = 1000000n
export const Second: Duration = 1000000000n
export const Minute: Duration = 60000000000n
export const Hour: Duration = 3600000000000n

const maxDurationBig = 9223372036854775807n
const minDurationBig = -9223372036854775808n
// maxExactDiffMs bounds the difference of two wall clocks in milliseconds
// whose difference in nanoseconds a number holds exactly.
const maxExactDiffMs = 9e9

// inUnits returns d in unit. The whole units and the rest are converted
// separately, as in Go, which gives the same last digit.
function inUnits(d: Duration, unit: Duration): number {
  return Number(d / unit) + Number(d % unit) / Number(unit)
}

export function Duration_Abs(receiver: Duration): Duration {
  if (receiver >= 0n) {
    return receiver
  }
  if (receiver === minDurationBig) {
    return maxDurationBig
  }
  return -receiver
}

export function Duration_Hours(receiver: Duration): number {
  return inUnits(receiver, Hour)
}

export function Duration_Microseconds(receiver: Duration): bigint {
  return receiver / 1000n
}

export function Duration_Milliseconds(receiver: Duration): bigint {
  return receiver / 1000000n
}

export function Duration_Minutes(receiver: Duration): number {
  return inUnits(receiver, Minute)
}

export function Duration_Nanoseconds(receiver: Duration): bigint {
  return receiver
}

export function Duration_Round(
  receiver: Duration,
  multiple: Duration,
): Duration {
  // A multiple of zero or less leaves the duration unchanged.
  if (multiple <= 0n) {
    return receiver
  }

  // Halfway values round away from zero, and results outside the range of
  // Duration saturate, as in Go.
  const r = receiver < 0n ? -(receiver % multiple) : receiver % multiple
  if (r + r < multiple) {
    return receiver < 0n ? receiver + r : receiver - r
  }
  if (receiver < 0n) {
    const rounded = receiver - multiple + r
    return rounded < minDurationBig ? minDurationBig : rounded
  }
  const rounded = receiver + multiple - r
  return rounded > maxDurationBig ? maxDurationBig : rounded
}

// Duration_Seconds returns the duration as a floating point number of seconds.
export function Duration_Seconds(receiver: Duration): number {
  return inUnits(receiver, Second)
}

export function Duration_Truncate(
  receiver: Duration,
  multiple: Duration,
): Duration {
  if (multiple <= 0n) {
    return receiver
  }
  return receiver - (receiver % multiple)
}

export function Duration_String(receiver: Duration): string {
  // Durations under a second are shown in their largest unit.
  if (receiver === 0n) {
    return '0s'
  }
  const sign = receiver < 0n ? '-' : ''
  const magnitude = receiver < 0n ? -receiver : receiver
  if (magnitude < 1000000000n) {
    return sign + formatSubsecond(Number(magnitude))
  }

  // Longer ones are split exactly into whole seconds, which a number holds
  // exactly, and the nanoseconds left.
  const totalSeconds = Number(magnitude / 1000000000n)
  const remaining = Number(magnitude % 1000000000n)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  // As in Go, seconds are always shown, and minutes whenever there are hours.
  let out = sign
  if (hours !== 0) {
    out += `${hours}h${minutes}m`
  } else if (minutes !== 0) {
    out += `${minutes}m`
  }
  return out + formatSeconds(seconds, remaining)
}

$.registerTextMethod('time.Duration', 'String', Duration_String)

// Duration_format writes the text of a duration to the end of buf and returns
// the offset of its first byte. The method set of Duration has it.
export function Duration_format(
  receiver: Duration,
  buf: $.VarRef<number[]>,
): number {
  const bytes = $.stringToBytes(Duration_String(receiver))
  const start = buf.value.length - bytes.length
  bytes.forEach((byte, i) => (buf.value[start + i] = byte))
  return start
}

function formatSeconds(seconds: number, nanos: number): string {
  if (nanos === 0) {
    return `${seconds}s`
  }
  const fraction = String(nanos).padStart(9, '0').replace(/0+$/, '')
  return `${seconds}.${fraction}s`
}

function formatSubsecond(nanos: number): string {
  if (nanos >= 1e6) {
    return formatUnit(nanos, 1e6, 'ms')
  }
  if (nanos >= 1e3) {
    return formatUnit(nanos, 1e3, '\xc2\xb5s') // µs in UTF-8
  }
  return `${nanos}ns`
}

function formatUnit(nanos: number, unit: number, suffix: string): string {
  const whole = Math.floor(nanos / unit)
  const rem = nanos % unit
  if (rem === 0) {
    return `${whole}${suffix}`
  }
  const scale = Math.log10(unit)
  const fraction = String(rem).padStart(scale, '0').replace(/0+$/, '')
  return `${whole}.${fraction}${suffix}`
}

// Month represents a month of the year.
export type Month = number

export const January: Month = 1
export const February: Month = 2
export const March: Month = 3
export const April: Month = 4
export const May: Month = 5
export const June: Month = 6
export const July: Month = 7
export const August: Month = 8
export const September: Month = 9
export const October: Month = 10
export const November: Month = 11
export const December: Month = 12

export function Month_String(m: Month): string {
  return longMonthNames[m - 1] ?? invalidName('Month', m)
}

$.registerTextMethod('time.Month', 'String', Month_String)

// Weekday represents a day of the week.
export type Weekday = number

export const Sunday: Weekday = 0
export const Monday: Weekday = 1
export const Tuesday: Weekday = 2
export const Wednesday: Weekday = 3
export const Thursday: Weekday = 4
export const Friday: Weekday = 5
export const Saturday: Weekday = 6

// invalidName formats a number that is no Month or Weekday, as its uint64.
function invalidName(type: string, value: number): string {
  return '%!' + type + '(' + String(BigInt.asUintN(64, BigInt(value))) + ')'
}

export function Weekday_String(w: Weekday): string {
  return longDayNames[w] ?? invalidName('Weekday', w)
}

$.registerTextMethod('time.Weekday', 'String', Weekday_String)

// Now returns the current local time with a monotonic clock reading, which is
// integer nanoseconds as in Go. Sub cannot take a fractional one. A reading is
// at least 1, since 0 means none.
export function Now(): Time {
  const bubble = $.currentBubble()
  if (bubble) {
    // Midnight UTC on January 1, 2000. Keep the nanosecond remainder.
    const ns = bubble.elapsed
    return Time.fromUnix(
      946684800000 + Number(ns / 1000000n),
      Number(ns % 1000000n),
    )
  }
  const monotonic = Math.max(1, Math.floor(performance.now() * 1000000))
  return Time.fromUnix(globalThis.Date.now(), 0, Local, monotonic)
}

// Date returns the Time corresponding to
// yyyy-mm-dd hh:mm:ss + nsec nanoseconds
// in the appropriate zone for that time in the given location. Values outside
// their usual ranges are normalized. A nil location panics.
export function Date(
  year: number,
  month: Month,
  day: number,
  hour: number,
  min: number,
  sec: number,
  nsec: number,
  loc: Location | $.VarRef<Location> | null,
): Time {
  if (loc === null) {
    return $.panic('time: missing Location in call to Date')
  }
  const location = $.pointerValue(loc)

  // Whole milliseconds of nsec are part of the wall clock, which may pass a
  // transition of the zone with them.
  const milliseconds = Math.floor(nsec / 1000000)
  const wall =
    dateMillis(year, month, day) +
    ((hour * 60 + min) * 60 + sec) * 1000 +
    milliseconds

  // The offset at the wall clock taken as UTC is right unless a transition of
  // the zone is near; the offset at the time it gives then decides.
  let offset = location.offsetAt(wall)
  if (offset !== 0) {
    offset = location.offsetAt(wall - offset * 1000)
  }
  return Time.fromUnix(
    wall - offset * 1000,
    nsec - milliseconds * 1000000,
    location,
  )
}

// Since returns the time elapsed since t, on the monotonic clock if t has a
// reading.
export function Since(t: Time): Duration {
  return Now().Sub(t)
}

// Until returns the duration until t, on the monotonic clock if t has a
// reading.
export function Until(t: Time): Duration {
  return t.Sub(Now())
}

// Unix returns the local Time corresponding to the given Unix time,
// sec seconds and nsec nanoseconds since January 1, 1970 UTC.
export function Unix(sec: bigint, nsec: bigint): Time {
  return Time.fromUnix(
    Number(sec * 1000n + nsec / 1000000n),
    Number(nsec % 1000000n),
  )
}

// UnixMilli returns the local Time corresponding to the given Unix time,
// msec milliseconds since January 1, 1970 UTC.
export function UnixMilli(msec: bigint): Time {
  return Time.fromUnix(Number(msec), 0)
}

// UnixMicro returns the local Time corresponding to the given Unix time,
// usec microseconds since January 1, 1970 UTC.
export function UnixMicro(usec: bigint): Time {
  return Unix(0n, usec * 1000n)
}
