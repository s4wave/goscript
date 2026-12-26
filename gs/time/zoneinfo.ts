import * as $ from '../builtin/index.js'

// Location maps instants to the zone in use at the time: a fixed zone, or a
// zone whose offset depends on the instant, which is the zone of the host or
// the IANA time zone timeZone.
export class Location {
  constructor(
    private readonly _name = '',
    private readonly _offset: number | null = 0,
    private readonly timeZone?: string,
  ) {}

  // String returns a descriptive name for the time zone information.
  public String(): string {
    return this._name
  }

  // offsetAt returns the seconds east of UTC in use at the Unix time ms in
  // milliseconds.
  public offsetAt(ms: number): number {
    if (this._offset !== null) {
      return this._offset
    }
    if (this.timeZone === undefined) {
      return 0 - new globalThis.Date(ms).getTimezoneOffset() * 60
    }
    return offsetSeconds(zoneName('en-US', 'longOffset', this.timeZone, ms))
  }

  // abbreviationAt returns the abbreviated name of the zone in use at the
  // Unix time ms in milliseconds, such as "CEST" or "EDT". Intl names many
  // zones only by offset, as "GMT+9", in which case the name is the offset in
  // Go's form for zones without an abbreviation, such as "+09" or "+0530".
  public abbreviationAt(ms: number): string {
    // The short name is used when a locale has a real one for the zone.
    if (this._offset !== null) {
      return this._name
    }
    for (let i = 0; i < shortZoneLocales.length; i++) {
      const name = zoneName(shortZoneLocales[i], 'short', this.timeZone, ms)
      if (!isOffsetZoneAbbreviation(name)) {
        return name
      }
    }
    return offsetText(this.offsetAt(ms)).replace(/00$/, '')
  }

  // offsetOfName returns the offset of the zone abbreviated as name at the
  // wall clock whose Unix time in UTC is ms, or undefined for an unknown name.
  public offsetOfName(name: string, ms: number): number | undefined {
    // A location uses the zones of the instant and those of January and July,
    // one of which has standard time and the other any summer time. Half a year
    // from the instant may not do, as summer time can last for eight months. A
    // zone in use at the time goes before another with the name.
    const year = new globalThis.Date(ms).getUTCFullYear()
    const january = new globalThis.Date(0).setUTCFullYear(year, 0, 1)
    const july = new globalThis.Date(0).setUTCFullYear(year, 6, 1)
    const offsets = [ms, january, july]
      .filter((at) => this.abbreviationAt(at) === name)
      .map((at) => this.offsetAt(at))
    return (
      offsets.find((offset) => this.offsetAt(ms - offset * 1000) === offset) ??
      offsets[0]
    )
  }
}

// UTC is Universal Coordinated Time.
export const UTC = new Location('UTC')

// Local is the time zone of the host.
export const Local = new Location('Local', null)

// unnamedZones holds the zones without a name at whole hours, which are the
// same pointers on every call as in Go, so times parsed with them compare
// equal.
const unnamedZones = new Map<number, Location>()

// FixedZone returns a Location that always uses the given zone name and
// offset in seconds east of UTC.
export function FixedZone(name: string, offset: number): Location {
  const hour = offset / 3600
  if (name !== '' || !Number.isInteger(hour) || hour < -12 || hour > 14) {
    return new Location(name, offset)
  }
  let zone = unnamedZones.get(hour)
  if (zone === undefined) {
    zone = new Location(name, offset)
    unnamedZones.set(hour, zone)
  }
  return zone
}

// LoadLocation returns the Location with the given IANA name, which the host
// looks up in its own time zone database.
export function LoadLocation(name: string): [Location | null, $.GoError] {
  if (name === '' || name === 'UTC') {
    return [UTC, null]
  }
  if (name === 'Local') {
    return [Local, null]
  }
  const first = name.charCodeAt(0)
  if (first === 47 || first === 92 || name.includes('..')) {
    return [null, $.newError('time: invalid location name')]
  }
  // Intl also takes offsets such as "+01:00", which are no names.
  try {
    if ((first >= 65 && first <= 90) || (first >= 97 && first <= 122)) {
      zoneName('en-US', 'longOffset', name, 0)
      return [new Location(name, null, name), null]
    }
  } catch {
    // The host does not know the name.
  }
  return [null, $.newError('unknown time zone ' + name)]
}

// LoadLocationFromTZData returns the Location with the given name. The host
// must know the name: the rules come from its database rather than data.
export function LoadLocationFromTZData(
  name: string,
  _data: $.Bytes,
): [Location | null, $.GoError] {
  const [location] = LoadLocation(name)
  return location === null ?
      [null, $.newError('malformed time zone information')]
    : [location, null]
}

const shortZoneLocales = ['en-US', 'en-GB']

const twoDigitTable: string[] = Array.from({ length: 100 }, (_, i) =>
  i < 10 ? '0' + i : String(i),
)

function isOffsetZoneAbbreviation(name: string): boolean {
  if (name.length < 4) return false
  const c3 = name.charCodeAt(3)
  if (c3 !== 43 && c3 !== 45) return false
  return name.startsWith('GMT') || name.startsWith('UTC')
}

// offsetText formats an offset in hours and minutes, such as "-0700".
export function offsetText(offset: number, separator = ''): string {
  const minutes = Math.trunc(Math.abs(offset) / 60)
  const hours = Math.trunc(minutes / 60)
  const mins = minutes - hours * 60
  const hourStr = hours < 100 ? twoDigitTable[hours] : String(hours)
  return (
    (offset <= -60 ? '-' : '+') + hourStr + separator + twoDigitTable[mins]
  )
}

// offsetSeconds returns the offset in a long name such as "GMT-04:56:02".
function offsetSeconds(name: string): number {
  let i = 0
  const len = name.length
  while (i < len) {
    const c = name.charCodeAt(i)
    if (c === 43 || c === 45 || c === 0x2212) break
    i++
  }
  if (i >= len) return 0
  const positive = name.charCodeAt(i) === 43
  i++
  let h = 0
  let digits = 0
  while (i < len) {
    const d = name.charCodeAt(i) - 48
    if (d < 0 || d > 9) break
    h = h * 10 + d
    digits++
    i++
  }
  if (digits === 0 || i >= len || name.charCodeAt(i) !== 58) return 0
  i++
  let m = 0
  digits = 0
  while (i < len) {
    const d = name.charCodeAt(i) - 48
    if (d < 0 || d > 9) break
    m = m * 10 + d
    digits++
    i++
  }
  if (digits === 0) return 0
  let s = 0
  if (i < len && name.charCodeAt(i) === 58) {
    i++
    while (i < len) {
      const d = name.charCodeAt(i) - 48
      if (d < 0 || d > 9) break
      s = s * 10 + d
      i++
    }
  }
  const offset = h * 3600 + m * 60 + s
  return positive ? offset : -offset
}

// zoneNameFormats holds the formats of zone names, as creating an
// Intl.DateTimeFormat takes much longer than formatting with it. The format of
// a host zone is kept with the probe of that zone.
const zoneNameFormats = new Map<
  string,
  { format: Intl.DateTimeFormat; probe: number }
>()

// zoneName returns the name in the given style of the zone in use at ms in
// timeZone, or in the host zone if undefined. A format is created again when
// the host zone changes, as with TZ in Node.
function zoneName(
  locale: string,
  style: 'short' | 'longOffset',
  timeZone: string | undefined,
  ms: number,
): string {
  const key = locale + ' ' + style + ' ' + (timeZone ?? '')
  const probe = timeZone === undefined ? hostZoneProbe() : 0
  let entry = zoneNameFormats.get(key)
  if (entry === undefined || entry.probe !== probe) {
    const format = new Intl.DateTimeFormat(locale, {
      timeZone,
      timeZoneName: style,
    })
    entry = { format, probe }
    zoneNameFormats.set(key, entry)
  }
  const parts = entry.format.formatToParts(ms)
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].type === 'timeZoneName') return parts[i].value
  }
  return ''
}

// hostZoneProbe identifies the host zone by its offsets in January and July
// of 2000, which change with the host zone.
function hostZoneProbe(): number {
  const january = new globalThis.Date(2000, 0, 1).getTimezoneOffset()
  const july = new globalThis.Date(2000, 6, 1).getTimezoneOffset()
  return january * 10000 + july
}
