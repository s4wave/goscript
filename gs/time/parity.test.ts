import { describe, expect, it } from 'vitest'

import {
  Date,
  FixedZone,
  February,
  LoadLocation,
  Month_String,
  Parse,
  RFC3339,
  RFC3339Nano,
  UTC,
  Unix,
  Weekday_String,
} from './index.js'

// Every expectation is what go 1.27.5 prints for the same call, read by one
// probe program with go and goscript and diffed.
describe('time formatting parity with go 1.27', () => {
  const utc = Date(2024, February, 29, 13, 45, 56, 123456789, UTC)
  const loc = FixedZone('X', 5 * 3600 + 30 * 60)

  it('formats the standard layouts as go does', () => {
    const cases: [string, string, string][] = [
      // layout, in UTC, in the fixed zone
      [
        "01/02 03:04:05PM '06 -0700",
        "02/29 01:45:56PM '24 +0000",
        "02/29 07:15:56PM '24 +0530",
      ],
      [
        'Mon Jan _2 15:04:05 2006',
        'Thu Feb 29 13:45:56 2024',
        'Thu Feb 29 19:15:56 2024',
      ],
      [
        'Mon Jan _2 15:04:05 MST 2006',
        'Thu Feb 29 13:45:56 UTC 2024',
        'Thu Feb 29 19:15:56 X 2024',
      ],
      [
        'Mon Jan 02 15:04:05 -0700 2006',
        'Thu Feb 29 13:45:56 +0000 2024',
        'Thu Feb 29 19:15:56 +0530 2024',
      ],
      ['02 Jan 06 15:04 MST', '29 Feb 24 13:45 UTC', '29 Feb 24 19:15 X'],
      [
        '02 Jan 06 15:04 -0700',
        '29 Feb 24 13:45 +0000',
        '29 Feb 24 19:15 +0530',
      ],
      [
        'Monday, 02-Jan-06 15:04:05 MST',
        'Thursday, 29-Feb-24 13:45:56 UTC',
        'Thursday, 29-Feb-24 19:15:56 X',
      ],
      [
        'Mon, 02 Jan 2006 15:04:05 MST',
        'Thu, 29 Feb 2024 13:45:56 UTC',
        'Thu, 29 Feb 2024 19:15:56 X',
      ],
      [
        'Mon, 02 Jan 2006 15:04:05 -0700',
        'Thu, 29 Feb 2024 13:45:56 +0000',
        'Thu, 29 Feb 2024 19:15:56 +0530',
      ],
      [
        '2006-01-02T15:04:05Z07:00',
        '2024-02-29T13:45:56Z',
        '2024-02-29T19:15:56+05:30',
      ],
      [
        '2006-01-02T15:04:05.999999999Z07:00',
        '2024-02-29T13:45:56.123456789Z',
        '2024-02-29T19:15:56.123456789+05:30',
      ],
      ['3:04PM', '1:45PM', '7:15PM'],
      ['Jan _2 15:04:05', 'Feb 29 13:45:56', 'Feb 29 19:15:56'],
      ['Jan _2 15:04:05.000', 'Feb 29 13:45:56.123', 'Feb 29 19:15:56.123'],
      [
        'Jan _2 15:04:05.000000',
        'Feb 29 13:45:56.123456',
        'Feb 29 19:15:56.123456',
      ],
      [
        'Jan _2 15:04:05.000000000',
        'Feb 29 13:45:56.123456789',
        'Feb 29 19:15:56.123456789',
      ],
      ['2006-01-02 15:04:05', '2024-02-29 13:45:56', '2024-02-29 19:15:56'],
      ['2006-01-02', '2024-02-29', '2024-02-29'],
      ['15:04:05', '13:45:56', '19:15:56'],
      ['15:04:05,000', '13:45:56,123', '19:15:56,123'],
      ['15:04:05.999999999', '13:45:56.123456789', '19:15:56.123456789'],
    ]
    for (const [layout, wantUTC, wantLoc] of cases) {
      expect(utc.Format(layout), layout + ' utc').toBe(wantUTC)
      expect(utc.In(loc).Format(layout), layout + ' loc').toBe(wantLoc)
    }
  })

  it('formats each element of a layout in the zone in effect', () => {
    // Every element is rendered in the fixed zone, whose abbreviation is X.
    const z = utc.In(loc)
    const cases: [string, string][] = [
      ['__2', ' 60'],
      ['002', '060'],
      ['Monday', 'Thursday'],
      ['Mon', 'Thu'],
      ['January', 'February'],
      ['Jan', 'Feb'],
      ['1', '2'],
      ['01', '02'],
      ['2', '29'],
      ['02', '29'],
      ['_2', '29'],
      ['15', '19'],
      ['3', '7'],
      ['03', '07'],
      ['4', '15'],
      ['04', '15'],
      ['5', '56'],
      ['05', '56'],
      ['2006', '2024'],
      ['06', '24'],
      ['PM', 'PM'],
      ['pm', 'pm'],
      ['MST', 'X'],
      ['-0700', '+0530'],
      ['-07:00', '+05:30'],
      ['-07', '+05'],
      ['-070000', '+053000'],
      ['-07:00:00', '+05:30:00'],
      ['Z0700', '+0530'],
      ['Z07:00', '+05:30'],
      ['Z07', '+05'],
      ['Z070000', '+053000'],
      ['Z07:00:00', '+05:30:00'],
      ['2006-01-02 15:04:05.999 -0700 MST', '2024-02-29 19:15:56.123 +0530 X'],
      ['Jan __2', 'Feb  60'],
      ['Jan 002', 'Feb 060'],
      ['15:04:05.9', '19:15:56.1'],
      ['-0700 -07', '+0530 +05'],
    ]
    for (const [layout, want] of cases) {
      expect(z.Format(layout), layout).toBe(want)
    }
  })

  it('formats out-of-range years and unnamed zones as go does', () => {
    expect(Date(12024, 1, 2, 3, 4, 5, 0, UTC).Format('2006-01-02')).toBe(
      '12024-01-02',
    )
    expect(Date(-1, 1, 2, 3, 4, 5, 0, UTC).Format('2006-01-02')).toBe(
      '-0001-01-02',
    )
    expect(Date(1999, 1, 2, 3, 4, 5, 0, UTC).Format('06')).toBe('99')
    expect(Date(2000, 1, 2, 3, 4, 5, 0, UTC).Format('06')).toBe('00')

    // An unnamed zone prints its offset in place of a name.
    expect(utc.In(FixedZone('', 3600)).Format('MST')).toBe('+0100')
    expect(utc.In(FixedZone('', -3600)).Format('MST')).toBe('-0100')
    expect(utc.In(FixedZone('', 0)).Format('MST')).toBe('+0000')
    expect(utc.In(FixedZone('', 19800)).Format('-07:00')).toBe('+05:30')

    // A fractional second keeps every digit asked for, and trims the rest.
    expect(utc.Format('15:04:05.999999999')).toBe('13:45:56.123456789')
    const trimmed = Date(2024, 1, 1, 0, 0, 0, 120000000, UTC)
    expect(trimmed.Format('15:04:05.999')).toBe('00:00:00.12')
    expect(trimmed.Format('15:04:05,000')).toBe('00:00:00,120')
  })
})

describe('time parsing parity with go 1.27', () => {
  const p = (layout: string, value: string) => Parse(layout, value)

  it('reads RFC3339 and RFC3339Nano, and rejects bad fields by name', () => {
    const ok: [string, string, string, string][] = [
      // layout, value, UTC RFC3339Nano, location name
      [RFC3339, '2024-02-29T13:45:56Z', '2024-02-29T13:45:56Z', 'UTC'],
      [RFC3339, '2024-02-29T13:45:56+05:30', '2024-02-29T08:15:56Z', ''],
      [
        RFC3339Nano,
        '2024-02-29T13:45:56.123456789Z',
        '2024-02-29T13:45:56.123456789Z',
        'UTC',
      ],
      [RFC3339Nano, '2024-02-29T13:45:56.1Z', '2024-02-29T13:45:56.1Z', 'UTC'],
      [RFC3339, '2024-02-29T13:45:56.5Z', '2024-02-29T13:45:56.5Z', 'UTC'],
    ]
    for (const [layout, value, wantUTC, wantLoc] of ok) {
      const [t, err] = p(layout, value)
      expect(err, value).toBeNull()
      expect(t.UTC().Format(RFC3339Nano), value).toBe(wantUTC)
      expect(t.Location().String(), value).toBe(wantLoc)
    }

    const bad: [string, string][] = [
      [
        '2024-02-29T13:45:56',
        'parsing time "2024-02-29T13:45:56" as "2006-01-02T15:04:05Z07:00": cannot parse "" as "Z07:00"',
      ],
      [
        '2024-02-30T13:45:56Z',
        'parsing time "2024-02-30T13:45:56Z": day out of range',
      ],
      [
        '2024-13-01T13:45:56Z',
        'parsing time "2024-13-01T13:45:56Z": month out of range',
      ],
      [
        '2024-02-29T25:45:56Z',
        'parsing time "2024-02-29T25:45:56Z": hour out of range',
      ],
    ]
    for (const [value, want] of bad) {
      expect(p(RFC3339, value)[1]?.Error(), value).toBe(want)
    }
  })

  it('reads zones, fractions and years as go does', () => {
    // A zone offset past the hour wraps the day, as Go keeps the instant.
    for (const [value, want] of [
      ['2024-02-29T13:45:56+23:59', '2024-02-28T13:46:56Z'],
      ['2024-02-29T13:45:56+24:00', '2024-02-28T13:45:56Z'],
      ['2024-02-29T13:45:56+23:60', '2024-02-28T13:45:56Z'],
    ] as [string, string][]) {
      const [t, err] = p(RFC3339, value)
      expect(err, value).toBeNull()
      expect(t.UTC().Format(RFC3339), value).toBe(want)
    }

    // The zone name is taken from the input, named or not.
    const zones: [string, string][] = [
      ['2024-02-29 13:45:56 UTC', 'UTC'],
      ['2024-02-29 13:45:56 GMT', 'GMT'],
      ['2024-02-29 13:45:56 GMT+2', 'GMT+2'],
      ['2024-02-29 13:45:56 GMT-8', 'GMT-8'],
      ['2024-02-29 13:45:56 EST', 'EST'],
      ['2024-02-29 13:45:56 ZZZ', 'ZZZ'],
    ]
    for (const [value, want] of zones) {
      const [t, err] = p('2006-01-02 15:04:05 MST', value)
      expect(err, value).toBeNull()
      expect(t.Location().String(), value).toBe(want)
      expect(t.UTC().Format(RFC3339), value).toBe('2024-02-29T13:45:56Z')
    }

    // A two-digit year is 69 and later in the 1900s, as go reads it.
    const years: [string, string][] = [
      ['99-01-02', '1999-01-02'],
      ['68-01-02', '2068-01-02'],
      ['69-01-02', '1969-01-02'],
      ['-1-01-02', '1999-01-02'],
    ]
    for (const [value, want] of years) {
      const [t, err] = p('06-01-02', value)
      expect(err, value).toBeNull()
      expect(t.Format('2006-01-02'), value).toBe(want)
    }

    // A day, month or hour out of range is named, and a full date reads.
    for (const [value, want] of [
      ['2024-00-01', 'parsing time "2024-00-01": month out of range'],
      ['2024-01-00', 'parsing time "2024-01-00": day out of range'],
      [
        '2024-01-02extra',
        'parsing time "2024-01-02extra": extra text: "extra"',
      ],
    ] as [string, string][]) {
      expect(p('2006-01-02', value)[1]?.Error(), value).toBe(want)
    }
    for (const value of ['0000-01-01', '0001-01-01', '9999-12-31']) {
      expect(p('2006-01-02', value)[1], value).toBeNull()
    }

    // Fractional seconds take the digits the layout asks for.
    expect(p('15:04:05', '23:59:59.5')[0].Format(RFC3339Nano)).toBe(
      '0000-01-01T23:59:59.5Z',
    )
    expect(p('15:04:05', '23:59:59,5')[0].Format(RFC3339Nano)).toBe(
      '0000-01-01T23:59:59.5Z',
    )
    expect(p('15:04:05.999', '23:59:59.5')[0].Format(RFC3339Nano)).toBe(
      '0000-01-01T23:59:59.5Z',
    )
    expect(p('15:04:05.999', '23:59:59')[0].Format(RFC3339Nano)).toBe(
      '0000-01-01T23:59:59Z',
    )
    expect(p('15:04:05.000', '23:59:59.5')[1]?.Error()).toBe(
      'parsing time "23:59:59.5" as "15:04:05.000": cannot parse ".5" as ".000"',
    )

    // The seconds and hours that no day has, and the AM/PM mark in lower case.
    expect(p('15:04:05', '23:59:60')[1]?.Error()).toBe(
      'parsing time "23:59:60": second out of range',
    )
    expect(p('15:04:05', '24:00:00')[1]?.Error()).toBe(
      'parsing time "24:00:00": hour out of range',
    )
    expect(p('3:04PM', '3:04pm')[1]?.Error()).toBe(
      'parsing time "3:04pm" as "3:04PM": cannot parse "pm" as "PM"',
    )
  })

  it('reads ASN.1 and numeric layouts as go does', () => {
    const cases: [string, string, string][] = [
      ['3:04PM', '3:04PM', '0000-01-01T15:04:00Z'],
      ['3:04PM', '12:04AM', '0000-01-01T00:04:00Z'],
      ['3:04PM', '12:04PM', '0000-01-01T12:04:00Z'],
      ['2006-01-02', '2024-02-29', '2024-02-29T00:00:00Z'],
      ['1/2/2006', '2/29/2024', '2024-02-29T00:00:00Z'],
      ['__2 2006', '060 2024', '2024-02-29T00:00:00Z'],
      ['__2 2006', ' 60 2024', '2024-02-29T00:00:00Z'],
      ['002 2006', '060 2024', '2024-02-29T00:00:00Z'],
    ]
    for (const [layout, value, want] of cases) {
      const [t, err] = p(layout, value)
      expect(err, layout + ' ' + value).toBeNull()
      expect(t.UTC().Format(RFC3339), layout + ' ' + value).toBe(want)
    }
    expect(p('2006-01-02', '2024-2-9')[1]?.Error()).toBe(
      'parsing time "2024-2-9" as "2006-01-02": cannot parse "2-9" as "01"',
    )
    expect(p(RFC3339, '2024-02-29T13:45:56z')[1]?.Error()).toBe(
      'parsing time "2024-02-29T13:45:56z" as "2006-01-02T15:04:05Z07:00": cannot parse "z" as "Z07:00"',
    )
  })

  it('reads a month and weekday by name, and rejects a wrong one', () => {
    const [t, err] = p('Mon Jan _2 15:04:05 2006', 'Thu Feb 29 13:45:56 2024')
    expect(err).toBeNull()
    expect(t.UTC().Format(RFC3339)).toBe('2024-02-29T13:45:56Z')
    expect(
      p('Mon Jan _2 15:04:05 2006', 'Thu Feb 30 13:45:56 2024')[1]?.Error(),
    ).toBe('parsing time "Thu Feb 30 13:45:56 2024": day out of range')
    // A weekday that does not match the date is not an error in go.
    expect(
      p('Mon Jan _2 15:04:05 2006', 'Fri Feb 29 13:45:56 2024')[1],
    ).toBeNull()
  })
})

describe('time loading parity with go 1.27', () => {
  it('loads and rejects location names as go does', () => {
    for (const [name, want] of [
      ['America/New_York', 'America/New_York'],
      ['Europe/Amsterdam', 'Europe/Amsterdam'],
    ] as [string, string][]) {
      const [loc, err] = LoadLocation(name)
      expect(err, name).toBeNull()
      expect(loc!.String(), name).toBe(want)
    }
    for (const [name, want] of [
      ['America/NotReal', 'unknown time zone America/NotReal'],
      ['UTC+1', 'unknown time zone UTC+1'],
      ['/etc/passwd', 'time: invalid location name'],
      ['../foo', 'time: invalid location name'],
    ] as [string, string][]) {
      const [loc, err] = LoadLocation(name)
      expect(loc, name).toBeNull()
      expect(err?.Error(), name).toBe(want)
    }
  })
})

describe('zones', () => {
  it('abbreviates zones that Intl names by offset', () => {
    // The names are those of the time zone database that Go uses.
    const names = (zone: string) => {
      const [location] = LoadLocation(zone)
      return [1705276800n, 1720915200n].map(
        (sec) => Unix(sec, 0n).In(location!).Zone()[0],
      )
    }
    expect(names('Asia/Tokyo')).toEqual(['JST', 'JST'])
    expect(names('Asia/Kolkata')).toEqual(['IST', 'IST'])
    expect(names('Asia/Shanghai')).toEqual(['CST', 'CST'])
    expect(names('Australia/Sydney')).toEqual(['AEDT', 'AEST'])
    expect(names('Australia/Lord_Howe')).toEqual(['+11', '+1030'])
    expect(names('Pacific/Auckland')).toEqual(['NZDT', 'NZST'])
    expect(names('Africa/Johannesburg')).toEqual(['SAST', 'SAST'])
    expect(names('Asia/Dubai')).toEqual(['+04', '+04'])
    expect(names('America/New_York')).toEqual(['EST', 'EDT'])
    expect(names('Europe/Berlin')).toEqual(['CET', 'CEST'])
  })

  it('finds the bounds of the zone in use', () => {
    const [location] = LoadLocation('America/New_York')
    const [start, end] = Unix(1700000000n, 0n).In(location!).ZoneBounds()
    expect(start.String()).toBe('2023-11-05 01:00:00 -0500 EST')
    expect(end.String()).toBe('2024-03-10 03:00:00 -0400 EDT')
    const [first, last] = Unix(0n, 0n).In(UTC).ZoneBounds()
    expect([first.IsZero(), last.IsZero()]).toEqual([true, true])
  })

  it('names a month or weekday that there is not', () => {
    expect(Month_String(13)).toBe('%!Month(13)')
    expect(Month_String(-1)).toBe('%!Month(18446744073709551615)')
    expect(Weekday_String(7)).toBe('%!Weekday(7)')
  })
})
