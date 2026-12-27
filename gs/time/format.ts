import * as $ from '../builtin/index.js'
import { Date, type Duration, Time } from './time.js'
import { FixedZone, Local, type Location, UTC, offsetText } from './zoneinfo.js'

// These are predefined layouts for use in Time.Format and Parse.
export const Layout = "01/02 03:04:05PM '06 -0700"
export const ANSIC = 'Mon Jan _2 15:04:05 2006'
export const UnixDate = 'Mon Jan _2 15:04:05 MST 2006'
export const RubyDate = 'Mon Jan 02 15:04:05 -0700 2006'
export const RFC822 = '02 Jan 06 15:04 MST'
export const RFC822Z = '02 Jan 06 15:04 -0700'
export const RFC850 = 'Monday, 02-Jan-06 15:04:05 MST'
export const RFC1123 = 'Mon, 02 Jan 2006 15:04:05 MST'
export const RFC1123Z = 'Mon, 02 Jan 2006 15:04:05 -0700'
export const RFC3339 = '2006-01-02T15:04:05Z07:00'
export const RFC3339Nano = '2006-01-02T15:04:05.999999999Z07:00'
export const Kitchen = '3:04PM'
export const Stamp = 'Jan _2 15:04:05'
export const StampMilli = 'Jan _2 15:04:05.000'
export const StampMicro = 'Jan _2 15:04:05.000000'
export const StampNano = 'Jan _2 15:04:05.000000000'
export const DateTime = '2006-01-02 15:04:05'
export const DateOnly = '2006-01-02'
export const TimeOnly = '15:04:05'

// layoutElement matches the next element of a layout that stands for part of
// a time, as nextStdChunk finds it in Go. Other text stands for itself.
const layoutElement =
  /January|Jan(?![a-z])|Monday|Mon(?![a-z])|MST|0[1-6]|002|15|2006|_2(?!006)|__2|[1-5]|PM|pm|[-Z]07(?:0000|:00:00|00|:00)?|[.,](?:0+|9+)(?!\d)/g

export const longMonthNames =
  'January February March April May June July August September October November December'.split(
    ' ',
  )
export const longDayNames =
  'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')
const shortMonthNames = longMonthNames.map((name) => name.slice(0, 3))
const shortDayNames = longDayNames.map((name) => name.slice(0, 3))

// paddedInt formats n with at least width digits, after the sign of a
// negative n.
function paddedInt(n: number, width: number): string {
  const digits = String(Math.abs(n)).padStart(width, '0')
  return n < 0 ? '-' + digits : digits
}

// trimFraction removes the trailing zeros of a fraction, and its separator if
// no digit is left.
function trimFraction(fraction: string): string {
  return fraction.replace(/[.,]?0*$/, '')
}

// formatTime formats t according to layout.
export function formatTime(t: Time, layout: string): string {
  return layout.replace(layoutElement, (elem) => formatElement(t, elem))
}

function formatElement(t: Time, elem: string): string {
  switch (elem) {
    case 'January':
      return longMonthNames[t.Month() - 1]
    case 'Jan':
      return shortMonthNames[t.Month() - 1]
    case '1':
      return String(t.Month())
    case '01':
      return paddedInt(t.Month(), 2)
    case 'Monday':
      return longDayNames[t.Weekday()]
    case 'Mon':
      return shortDayNames[t.Weekday()]
    case '2':
      return String(t.Day())
    case '_2':
      return String(t.Day()).padStart(2)
    case '02':
      return paddedInt(t.Day(), 2)
    case '__2':
      return String(t.YearDay()).padStart(3)
    case '002':
      return paddedInt(t.YearDay(), 3)
    case '15':
      return paddedInt(t.Hour(), 2)
    case '3':
      return String(t.Hour() % 12 || 12)
    case '03':
      return paddedInt(t.Hour() % 12 || 12, 2)
    case '4':
      return String(t.Minute())
    case '04':
      return paddedInt(t.Minute(), 2)
    case '5':
      return String(t.Second())
    case '05':
      return paddedInt(t.Second(), 2)
    case '2006':
      return paddedInt(t.Year(), 4)
    case '06':
      return paddedInt(Math.abs(t.Year()) % 100, 2)
    case 'PM':
      return t.Hour() >= 12 ? 'PM' : 'AM'
    case 'pm':
      return t.Hour() >= 12 ? 'pm' : 'am'
    case 'MST': {
      const [name, offset] = t.Zone()
      return name || offsetText(offset)
    }
  }

  // A fraction of a second has the digits of the layout.
  if (elem[0] === '.' || elem[0] === ',') {
    const digits = paddedInt(t.Nanosecond(), 9).slice(0, elem.length - 1)
    return elem[1] === '9' ? trimFraction(elem[0] + digits) : elem[0] + digits
  }

  // The rest are zone offsets, of which the Z variants show UTC as Z.
  const offset = t.zoneOffset()
  if (elem[0] === 'Z' && offset === 0) {
    return 'Z'
  }
  const separator = elem.includes(':') ? ':' : ''
  const text = offsetText(offset, separator)
  switch (elem.replaceAll(':', '').length) {
    case 3:
      return text.slice(0, 3)
    case 5:
      return text
  }
  return text + separator + paddedInt(Math.abs(offset) % 60, 2)
}

// quote quotes s as the errors of Go's time package do, escaping the bytes of
// control and non-ASCII characters as \xNN.
export function quote(s: string): string {
  const escaped = s.replace(/["\\]|[^ -\x7f]/g, (c) =>
    c === '"' || c === '\\' ?
      '\\' + c
    : '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0'),
  )
  return '"' + escaped + '"'
}

// ParseError describes a problem parsing a time string. It has the exported
// fields of Go's ParseError, so Go code can make one with a composite literal
// and match one with errors.As.
export class ParseError {
  public Layout: string
  public Value: string
  public LayoutElem: string
  public ValueElem: string
  public Message: string

  constructor(
    init?: Partial<{
      Layout: string
      Value: string
      LayoutElem: string
      ValueElem: string
      Message: string
    }>,
  ) {
    this.Layout = init?.Layout ?? ''
    this.Value = init?.Value ?? ''
    this.LayoutElem = init?.LayoutElem ?? ''
    this.ValueElem = init?.ValueElem ?? ''
    this.Message = init?.Message ?? ''
  }

  public clone(): ParseError {
    return new ParseError(this)
  }

  // Error returns the string representation of a ParseError.
  public Error(): string {
    const text = 'parsing time ' + quote(this.Value)
    if (this.Message !== '') {
      return text + this.Message
    }
    return (
      text +
      ' as ' +
      quote(this.Layout) +
      ': cannot parse ' +
      quote(this.ValueElem) +
      ' as ' +
      quote(this.LayoutElem)
    )
  }

  // ParseError registers with the runtime type system, so that *ParseError
  // implements error for type assertions and errors.As.
  static __typeInfo = $.registerStructType(
    'time.ParseError',
    () => new ParseError(),
    [{ name: 'Error', args: [], returns: [{ type: $.basicType('string') }] }],
    ParseError,
    () =>
      ['Layout', 'Value', 'LayoutElem', 'ValueElem', 'Message'].map((name, i) =>
        $.structField(name, $.basicType('string'), [i], i * 16, true),
      ),
  )
}

// Parse parses a formatted string and returns the time value it represents.
// In the absence of a time zone indicator, Parse returns a time in UTC.
export function Parse(layout: string, value: string): [Time, $.GoError] {
  return parseTime(layout, value, UTC, Local)
}

// ParseInLocation is like Parse but differs in two important ways.
// First, in the absence of time zone information, Parse interprets a time as UTC;
// ParseInLocation interprets the time as in the given location.
// Second, when given a zone offset or abbreviation, Parse tries to match it
// against the Local location; ParseInLocation uses the given location.
export function ParseInLocation(
  layout: string,
  value: string,
  loc: Location | $.VarRef<Location> | null,
): [Time, $.GoError] {
  if (loc === null) {
    return $.panic('time: missing Location in call to Date')
  }
  const location = $.pointerValue(loc)
  return parseTime(layout, value, location, location)
}

// ParseBad is thrown for a value that does not match a layout element, and
// caught by parseTime.
class ParseBad extends Error {}

// Fields holds the parts of a time read from a value. A part that the layout
// does not have is undefined or zero.
class Fields {
  public year = 0
  public month?: number
  public day?: number
  public yday?: number
  public hour = 0
  public min = 0
  public sec = 0
  public nsec = 0
  public pm?: boolean
  public utc = false
  public zoneOffset?: number
  public zoneName = ''
  // outOfRange names a part that is out of range.
  public outOfRange = ''

  constructor(public value: string) {}

  // skip passes over the literal text prefix of a layout, treating runs of
  // spaces as equivalent, and reports whether the value has it.
  public skip(prefix: string): boolean {
    if (!prefix.includes(' ') && this.value.startsWith(prefix)) {
      this.value = this.value.slice(prefix.length)
      return true
    }
    for (const token of prefix.match(/ +|[^ ]/g) ?? []) {
      if (token[0] === ' ' && (this.value === '' || this.value[0] === ' ')) {
        this.value = this.value.replace(/^ +/, '')
      } else if (this.value[0] === token) {
        this.value = this.value.slice(1)
      } else {
        return false
      }
    }
    return true
  }

  // take removes the text that matches pattern from the start of the value.
  private take(pattern: RegExp): string {
    const text = pattern.exec(this.value)?.[0]
    if (text === undefined) {
      throw new ParseBad()
    }
    this.value = this.value.slice(text.length)
    return text
  }

  // name removes one of names in any case and returns its index.
  private name(names: string[]): number {
    const value = this.value.toLowerCase()
    const index = names.findIndex((n) => value.startsWith(n.toLowerCase()))
    if (index < 0) {
      throw new ParseBad()
    }
    this.value = this.value.slice(names[index].length)
    return index
  }

  // number removes a number of two digits, or also one if not fixed, which
  // must be from min to max.
  private number(fixed: boolean, part: string, min: number, max: number) {
    const n = Number(this.take(fixed ? /^\d\d/ : /^\d\d?/))
    if (n < min || n > max) {
      this.outOfRange = part
    }
    return n
  }

  // fraction sets the nanoseconds from the text of a fraction of a second.
  private fraction(text: string): void {
    this.nsec = Number(text.slice(1, 10).padEnd(9, '0'))
  }

  // parse reads the layout element elem, which is before next.
  public parse(elem: string, next: LayoutPart): void {
    switch (elem) {
      case '2006':
        this.year = Number(this.take(/^\d{4}/))
        return
      case '06': {
        const year = Number(this.take(/^(?:\d|[-+](?=\d))\d/))
        this.year = year + (year >= 69 ? 1900 : 2000)
        return
      }
      case 'Jan':
        this.month = this.name(shortMonthNames) + 1
        return
      case 'January':
        this.month = this.name(longMonthNames) + 1
        return
      case '1':
      case '01':
        this.month = this.number(elem === '01', 'month', 1, 12)
        return
      case 'Mon':
        this.name(shortDayNames)
        return
      case 'Monday':
        this.name(longDayNames)
        return
      case '_2':
        this.value = this.value.replace(/^ /, '')
      // fallthrough
      case '2':
      case '02':
        // The day is checked once the month and year are known.
        this.day = this.number(elem === '02', 'day', 0, 99)
        return
      case '__2':
        this.value = this.value.replace(/^ {1,2}/, '')
        this.yday = Number(this.take(/^\d{1,3}/))
        return
      case '002':
        this.yday = Number(this.take(/^\d{3}/))
        return
      case '15':
        this.hour = this.number(false, 'hour', 0, 23)
        return
      case '3':
      case '03':
        this.hour = this.number(elem === '03', 'hour', 0, 12)
        return
      case '4':
      case '04':
        this.min = this.number(elem === '04', 'minute', 0, 59)
        return
      case '5':
      case '05':
        this.sec = this.number(elem === '05', 'second', 0, 59)
        // The value may have a fraction that the layout does not.
        if (
          this.outOfRange === '' &&
          /^[.,]\d/.test(this.value) &&
          !/^[.,]/.test(next.elem)
        ) {
          this.fraction(this.take(/^[.,]\d+/))
        }
        return
      case 'PM':
        this.pm = this.take(/^[AP]M/) === 'PM'
        return
      case 'pm':
        this.pm = this.take(/^[ap]m/) === 'pm'
        return
      case 'MST':
        if (this.value.startsWith('UTC')) {
          this.utc = true
          this.value = this.value.slice(3)
          return
        }
        this.zoneName = this.take(zoneAbbreviation)
        return
    }

    // A fraction of a second has as many digits as the layout, or any number,
    // also none, if the layout trims zeros.
    if (elem[0] === '.' || elem[0] === ',') {
      if (elem[1] === '9') {
        this.fraction(this.take(/^(?:[.,]\d+)?/))
        return
      }
      const text = this.value.slice(0, elem.length)
      if (text.length < elem.length || !/^[.,]\d+$/.test(text)) {
        throw new ParseBad()
      }
      this.fraction(text)
      this.value = this.value.slice(elem.length)
      return
    }

    // The rest are zone offsets.
    if (elem[0] === 'Z' && this.value[0] === 'Z') {
      this.utc = true
      this.value = this.value.slice(1)
      return
    }
    const text = this.take(zoneOffsets[elem.slice(1)]).replaceAll(':', '')
    const [hour, min, sec] = [1, 3, 5].map((i) => Number(text.slice(i, i + 2)))
    // The bounds are part of the range, as in Go.
    if (sec > 60) {
      this.outOfRange = 'time zone offset second'
    } else if (min > 60) {
      this.outOfRange = 'time zone offset minute'
    } else if (hour > 24) {
      this.outOfRange = 'time zone offset hour'
    }
    const offset = (hour * 60 + min) * 60 + sec
    this.zoneOffset = text[0] === '-' ? 0 - offset : offset
  }

  // rfc3339 reads the value as RFC 3339 text without a layout, and reports
  // whether it is such text with each part in its range, but for the day.
  public rfc3339(): boolean {
    // Each part of the date and time has its place.
    const text = this.value
    this.year = digits(text, 0, 4)
    this.month = digits(text, 5, 7)
    this.day = digits(text, 8, 10)
    this.hour = digits(text, 11, 13)
    this.min = digits(text, 14, 16)
    this.sec = digits(text, 17, 19)
    if (
      !(this.year >= 0 && this.month >= 1 && this.month <= 12) ||
      !(this.day >= 1 && this.hour <= 23 && this.min <= 59 && this.sec <= 59) ||
      text[4] !== '-' ||
      text[7] !== '-' ||
      text[10] !== 'T' ||
      text[13] !== ':' ||
      text[16] !== ':'
    ) {
      return false
    }

    // A fraction of any length may follow the seconds.
    let end = 19
    if (text[end] === '.') {
      do end++
      while (digits(text, end, end + 1) >= 0)
      if (end === 20) return false
      this.fraction(text.slice(19, end))
    }

    // The zone is Z or an offset in hours and minutes.
    const sign = text[end]
    if (sign === 'Z') {
      this.utc = true
      return text.length === end + 1
    }
    const hour = digits(text, end + 1, end + 3)
    const min = digits(text, end + 4, end + 6)
    const offset = (hour * 60 + min) * 60
    this.zoneOffset = sign === '-' ? 0 - offset : offset
    return (
      (sign === '-' || sign === '+') &&
      hour <= 23 &&
      min <= 59 &&
      text[end + 3] === ':' &&
      text.length === end + 6
    )
  }

  // setDate sets the month and day from the day of the year, if any, or to
  // their defaults. It returns the message for a date that does not exist.
  public setDate(): string {
    const leap =
      this.year % 4 === 0 && (this.year % 100 !== 0 || this.year % 400 === 0)
    const daysIn = (month: number) =>
      month === 2 ? 28 + Number(leap) : 30 + ((month + (month >> 3)) & 1)
    if (this.yday !== undefined) {
      if (this.yday < 1 || this.yday > 365 + Number(leap)) {
        return ': day-of-year out of range'
      }
      let month = 1
      let day = this.yday
      while (day > daysIn(month)) {
        day -= daysIn(month)
        month++
      }
      if (this.month !== undefined && this.month !== month) {
        return ': day-of-year does not match month'
      }
      if (this.day !== undefined && this.day !== day) {
        return ': day-of-year does not match day'
      }
      this.month = month
      this.day = day
    }
    this.month ??= 1
    this.day ??= 1
    return this.day < 1 || this.day > daysIn(this.month) ?
        ': day out of range'
      : ''
  }

  // time returns the time of the parts, in defaultLocation without a zone,
  // or in local if that has the parsed zone at the time.
  public time(defaultLocation: Location, local: Location): Time {
    if (this.utc) {
      return this.dateIn(UTC)
    }

    // A parsed offset gives the time, whatever the name.
    const name = this.zoneName
    if (this.zoneOffset !== undefined) {
      const t = this.dateIn(FixedZone(name, this.zoneOffset))
      const inLocal = t.In(local)
      return (
          inLocal.zoneOffset() === this.zoneOffset &&
            (name === '' || name === inLocal.Zone()[0])
        ) ?
          inLocal
        : t
    }
    if (name === '') {
      return this.dateIn(defaultLocation)
    }

    // Otherwise local may know the name. An unknown one has an offset of zero,
    // unless it is GMT with the hours. Go reads the wall clock as UTC and only
    // then sets the location of the time, which leaves the instant alone.
    const wall = Number(this.dateIn(UTC).UnixMilli())
    const offset = local.offsetOfName(name, wall)
    if (offset !== undefined) {
      return this.dateIn(FixedZone('', offset)).In(local)
    }
    const hours = Number(/^GMT(.+)/.exec(name)?.[1] ?? 0)
    return this.dateIn(UTC).In(FixedZone(name, hours * 3600))
  }

  private dateIn(location: Location): Time {
    const { year, month, day, hour, min, sec, nsec } = this
    return Date(year, month!, day!, hour, min, sec, nsec, location)
  }
}

// zoneAbbreviation matches a time zone abbreviation as Go recognizes one.
const zoneAbbreviation =
  /^(?:ChST|MeST|GMT(?:[-+]0*(?:1?\d|2[0-3])(?!\d))?|[-+]0*(?:1?\d|2[0-3])(?!\d)|(?:[A-Z]{3}|[A-Z]{3,4}T|WITA)(?![A-Z]))/

// zoneOffsets matches the zone offset for the digits of its layout element.
const zoneOffsets: Record<string, RegExp> = {
  '07': /^[-+]\d\d/,
  '0700': /^[-+]\d{4}/,
  '07:00': /^[-+]\d\d:\d\d/,
  '070000': /^[-+]\d{6}/,
  '07:00:00': /^[-+]\d\d:\d\d:\d\d/,
}

// LayoutPart is an element of a layout with the literal text before it. The
// last part has an empty element.
interface LayoutPart {
  prefix: string
  elem: string
}

// lastLayout is the layout split last, as programs mostly parse many values of
// one layout.
let lastLayout: { layout: string; parts: LayoutPart[] } | undefined

function layoutParts(layout: string): LayoutPart[] {
  if (lastLayout?.layout !== layout) {
    const parts: LayoutPart[] = []
    let start = 0
    for (const match of layout.matchAll(layoutElement)) {
      parts.push({ prefix: layout.slice(start, match.index), elem: match[0] })
      start = match.index + match[0].length
    }
    parts.push({ prefix: layout.slice(start), elem: '' })
    lastLayout = { layout, parts }
  }
  return lastLayout.parts
}

// digits returns the number that the decimal digits of text from start to end
// stand for, or NaN if there is another character among them.
function digits(text: string, start: number, end: number): number {
  let n = 0
  for (let i = start; i < end; i++) {
    const digit = text.charCodeAt(i) - 0x30
    if (!(digit >= 0 && digit <= 9)) {
      return NaN
    }
    n = n * 10 + digit
  }
  return n
}

// parseTime parses value according to layout, using defaultLocation when
// value has no zone and matching zone offsets and names against local.
function parseTime(
  layout: string,
  value: string,
  defaultLocation: Location,
  local: Location,
): [Time, $.GoError] {
  // Most timestamps are RFC 3339 text, which is read without the layout. Any
  // other text, and all errors, are left to it.
  if (layout === RFC3339 || layout === RFC3339Nano) {
    const direct = new Fields(value)
    if (direct.rfc3339() && direct.setDate() === '') {
      return [direct.time(defaultLocation, local), null]
    }
  }

  const fields = new Fields(value)
  const fail = (
    LayoutElem: string,
    ValueElem: string,
    Message = '',
  ): [Time, $.GoError] => [
    new Time(),
    new ParseError({
      Layout: layout,
      Value: value,
      LayoutElem,
      ValueElem,
      Message,
    }),
  ]

  // Match each element of the layout, after the literal text before it.
  const parts = layoutParts(layout)
  for (let i = 0; i < parts.length; i++) {
    const { prefix, elem } = parts[i]
    if (!fields.skip(prefix)) {
      return fail(prefix, fields.value)
    }
    if (elem === '') {
      break
    }
    const hold = fields.value
    try {
      fields.parse(elem, parts[i + 1])
    } catch (e) {
      if (!(e instanceof ParseBad)) {
        throw e
      }
      return fail(elem, hold)
    }
    if (fields.outOfRange !== '') {
      return fail(
        elem,
        fields.value,
        ': ' + fields.outOfRange + ' out of range',
      )
    }
  }
  if (fields.value !== '') {
    return fail('', fields.value, ': extra text: ' + quote(fields.value))
  }
  if (fields.pm === true && fields.hour < 12) {
    fields.hour += 12
  } else if (fields.pm === false && fields.hour === 12) {
    fields.hour = 0
  }
  const message = fields.setDate()
  return message === '' ?
      [fields.time(defaultLocation, local), null]
    : fail('', '', message)
}

const durationUnits = new Map<string, bigint>([
  ['ns', 1n],
  ['us', 1000n],
  ['\xc2\xb5s', 1000n], // U+00B5 = micro symbol, in UTF-8
  ['\xce\xbcs', 1000n], // U+03BC = Greek letter mu, in UTF-8
  ['ms', 1000000n],
  ['s', 1000000000n],
  ['m', 60000000000n],
  ['h', 3600000000000n],
])

// ParseDuration parses a duration string, which is a possibly signed sequence
// of decimal numbers, each with optional fraction and a unit suffix.
export function ParseDuration(s: string): [Duration, $.GoError] {
  const fail = (message: string): [Duration, $.GoError] => [
    0n,
    $.newError('time: ' + message + ' ' + quote(s)),
  ]
  const limit = 1n << 63n
  const negative = s[0] === '-'
  let rest = s.replace(/^[-+]/, '')
  if (rest === '0') {
    return [0n, null]
  }
  if (rest === '') {
    return fail('invalid duration')
  }
  let d = 0n
  while (rest !== '') {
    // Each part is a number, which has a digit, and a unit.
    const [part, whole, fraction = '', unitName] =
      /^(\d*)(?:\.(\d*))?([^\d.]*)/.exec(rest)!
    if (whole === '' && fraction === '') {
      return fail('invalid duration')
    }
    rest = rest.slice(part.length)
    const unit = durationUnits.get(unitName)
    if (unit === undefined && BigInt(whole) <= limit) {
      return fail(
        unitName === '' ?
          'missing unit in duration'
        : 'unknown unit ' + quote(unitName) + ' in duration',
      )
    }

    // Digits of the fraction that do not fit are ignored. Float64 is accurate
    // to the nanosecond for fractions of hours.
    let digits = fraction.slice(0, 19)
    if (BigInt(digits) > limit) {
      digits = digits.slice(0, 18)
    }
    d += BigInt(whole) * (unit ?? 1n)
    d += BigInt(
      Math.trunc(Number(digits) * (Number(unit ?? 1n) / 10 ** digits.length)),
    )
    if (d > limit) {
      return fail('invalid duration')
    }
  }
  if (negative) {
    return [-d, null]
  }
  return d === limit ? fail('invalid duration') : [d, null]
}
