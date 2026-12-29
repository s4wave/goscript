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
  // Unix time ms in milliseconds, such as "CEST" or "JST". A zone without one
  // is named by its offset, such as "+04" or "+0530", as in Go.
  public abbreviationAt(ms: number): string {
    if (this._offset !== null) {
      return this._name
    }

    // Intl names only some zones, and names others that Go does not.
    const zone = this.timeZone ?? hostZoneName()
    const known = zoneAbbreviations().get(zone)
    if (known !== undefined) {
      const name = known.get(this.offsetAt(ms) / 3600)
      if (name !== undefined) {
        return name
      }
    } else if (!numberedZones.test(zone)) {
      for (const locale of shortZoneLocales) {
        if (locale.zones !== undefined && !zone.startsWith(locale.zones)) {
          continue
        }
        const name = zoneName(locale.name, 'short', this.timeZone, ms)
        if (!isOffsetZoneAbbreviation(name)) {
          return name
        }
      }
    }
    return offsetText(this.offsetAt(ms)).replace(/00$/, '')
  }

  // boundsAt returns the Unix times in milliseconds at which the zone in use
  // at ms begins and ends, which are undefined where it has no beginning or
  // no end. Zones only change at whole seconds.
  public boundsAt(ms: number): [number | undefined, number | undefined] {
    if (this._offset !== null) {
      return [undefined, undefined]
    }
    return [this.changeFrom(ms, -1), this.changeFrom(ms, 1)]
  }

  // changeFrom returns the time of the first change of the zone in use at ms
  // in the given direction, if there is one between 1800 and 2100. No zone is
  // in use for less than the length of a step.
  private changeFrom(ms: number, direction: 1 | -1): number | undefined {
    // Intl knows the names of zones from 1970 on only.
    const same = (a: number, b: number) =>
      this.offsetAt(a) === this.offsetAt(b) &&
      (a < 0 || b < 0 || this.abbreviationAt(a) === this.abbreviationAt(b))
    const step = direction * 14 * 86400000
    let near = ms
    let far = ms + step
    while (same(far, ms)) {
      if (far < -5364662400000 || far > 4102444800000) {
        return undefined
      }
      near = far
      far += step
    }

    // The change is after the earlier one of near and far, and not after the
    // later one, which are brought together.
    let [before, after] = direction > 0 ? [near, far] : [far, near]
    const later = after
    while (after - before > 1) {
      const middle = Math.floor((before + after) / 2)
      if (same(middle, later)) {
        after = middle
      } else {
        before = middle
      }
    }
    return after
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

// Local is the time zone of the host, unless a program sets another.
export let Local = new Location('Local', null)

// __goscript_set_Local sets Local. A nil Location is UTC, as in Go.
export function __goscript_set_Local(
  value: Location | $.VarRef<Location> | null,
): void {
  Local = value === null ? UTC : $.pointerValue<Location>(value)
}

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

// shortZoneLocales are the locales whose short zone names are used, for all
// zones or for those that start with zones.
const shortZoneLocales: { name: string; zones?: string }[] = [
  { name: 'en-US' },
  { name: 'en-GB' },
  { name: 'en-ZA', zones: 'Africa/' },
  { name: 'en-AU', zones: 'Australia/' },
]

// numberedZones matches the zones that Intl names, but whose name in the time
// zone database is their offset.
const numberedZones =
  /^(Asia\/(Bahrain|Dubai|Muscat|Qatar)|Africa\/(Casablanca|El_Aaiun)|Australia\/(Eucla|LHI|Lord_Howe))$/

// zoneAbbreviationTable holds the abbreviations, by their offset in hours, of
// zones that no locale names as the time zone database does.
const zoneAbbreviationTable: [string, string][] = [
  ['GMT 0', 'Etc/GMT GMT'],
  ['GMT 0 BST 1', 'Europe/Guernsey Europe/Isle_of_Man Europe/Jersey'],
  ['GMT 0 IST 1', 'Eire Europe/Dublin'],
  [
    'MSK 3',
    'Europe/Kirov Europe/Moscow Europe/Simferopol Europe/Volgograd W-SU',
  ],
  ['MET 1 MEST 2', 'MET'],
  ['EAT 3', 'Indian/Antananarivo Indian/Comoro Indian/Mayotte'],
  ['IST 2 IDT 3', 'Asia/Jerusalem Asia/Tel_Aviv Israel'],
  ['PKT 5', 'Asia/Karachi'],
  ['IST 5.5', 'Asia/Calcutta Asia/Kolkata'],
  ['WIB 7', 'Asia/Jakarta Asia/Pontianak'],
  ['WITA 8', 'Asia/Makassar Asia/Ujung_Pandang'],
  ['WIT 9', 'Asia/Jayapura'],
  [
    'CST 8',
    'Asia/Chongqing Asia/Chungking Asia/Harbin Asia/Macao Asia/Macau Asia/Shanghai Asia/Taipei PRC ROC',
  ],
  ['HKT 8', 'Asia/Hong_Kong Hongkong'],
  ['PST 8', 'Asia/Manila'],
  ['KST 9', 'Asia/Pyongyang Asia/Seoul ROK'],
  ['JST 9', 'Asia/Tokyo Japan'],
  ['AEST 10 AEDT 11', 'Antarctica/Macquarie'],
  [
    'NZST 12 NZDT 13',
    'Antarctica/McMurdo Antarctica/South_Pole NZ Pacific/Auckland',
  ],
  ['ChST 10', 'Pacific/Guam Pacific/Saipan'],
  ['SST -11', 'Pacific/Midway Pacific/Pago_Pago Pacific/Samoa US/Samoa'],
  ['HST -10 HDT -9', 'America/Adak America/Atka US/Aleutian'],
  [
    'MST -7 MDT -6',
    'America/Ciudad_Juarez America/Dawson America/Hermosillo America/Mazatlan America/Whitehorse Canada/Yukon Mexico/BajaSur',
  ],
  ['CST -6', 'America/Chihuahua'],
  ['CST -5 CDT -4', 'America/Havana Cuba'],
  ['NST -3.5 NDT -2.5', 'America/St_Johns Canada/Newfoundland'],
]

let zoneAbbreviationMap: Map<string, Map<number, string>> | undefined

// zoneAbbreviations returns the abbreviations of zoneAbbreviationTable by the
// name of the zone and the offset in hours.
function zoneAbbreviations(): Map<string, Map<number, string>> {
  if (zoneAbbreviationMap === undefined) {
    zoneAbbreviationMap = new Map()
    for (const [text, zones] of zoneAbbreviationTable) {
      const names = new Map<number, string>()
      const words = text.split(' ')
      for (let i = 0; i < words.length; i += 2) {
        names.set(Number(words[i + 1]), words[i])
      }
      for (const zone of zones.split(' ')) {
        zoneAbbreviationMap.set(zone, names)
      }
    }
  }
  return zoneAbbreviationMap
}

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
  return (offset <= -60 ? '-' : '+') + hourStr + separator + twoDigitTable[mins]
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

let hostZone: { name: string; probe: number } | undefined

// hostZoneName returns the IANA name of the zone of the host.
function hostZoneName(): string {
  const probe = hostZoneProbe()
  if (hostZone?.probe !== probe) {
    const { timeZone } = new Intl.DateTimeFormat().resolvedOptions()
    hostZone = { name: timeZone ?? 'UTC', probe }
  }
  return hostZone.name
}
