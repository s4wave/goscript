import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import { EOF } from '@goscript/internal/ioerr/index.js'

import * as fmt from './fmt.js'

// Every expectation is what Go 1.27.5 prints for the same call, checked by
// compiling one probe program with go and with goscript and diffing their
// output. The value is boxed with the Go type it stands for, as compiled
// code boxes an interface{} operand.
describe('fmt parity with go 1.27', () => {
  it('formats float64 by the flags of the verb', async () => {
    const cases: [string, number, string][] = [
      ['%#f', 2, '2.000000'],
      ['%g', 1e21, '1e+21'],
      ['%.3g', 1e21, '1e+21'],
      ['%g', 100000000000000000000, '1e+20'],
      ['%v', 1e21, '1e+21'],
      ['%g', 0.00001, '1e-05'],
      ['%g', 0.0001, '0.0001'],
      ['%g', 1000000, '1e+06'],
      ['%g', 1e100, '1e+100'],
      ['%e', 1e100, '1.000000e+100'],
      ['%g', 5e-324, '5e-324'],
      ['%g', 3.4028235e38, '3.4028235e+38'],
      ['%v', 1.1, '1.1'],
      ['%.3f', 0.3333333333333333, '0.333'],
      ['%.1f', 1.25, '1.2'],
      ['%.0f', 1.5, '2'],
      ['%.0f', 2.5, '2'],
      ['%.0f', -2.5, '-2'],
      ['%.0f', -1.5, '-2'],
      ['%#.0f', 1.5, '2.'],
      ['%#g', 1e21, '1.00000e+21'],
      ['%#x', 1.5, '0x1.8000p+00'],
      ['%.3x', 1.5, '0x1.800p+00'],
      ['%08.2X', 1.5, '0X1.80P+00'],
      ['%08g', -1.5, '-00001.5'],
      ['%+e', 1.5, '+1.500000e+00'],
      ['%+v', 1.5, '1.5'],
      ['% v', 1.5, ' 1.5'],
      ['%06v', 1.5, '0001.5'],
      ['% f', 1.5, ' 1.500000'],
      ['%+ f', 1.5, '+1.500000'],
      ['%010.2f', -1.5, '-000001.50'],
      ['%8v', 1.5, '     1.5'],
      ['%8v', -1.5, '    -1.5'],
      ['%05.0f', 1.5, '00002'],
      ['%#g', 1, '1.00000'],
      ['%#g', 100000, '100000.'],
      ['%#g', 100000000000000000000, '1.00000e+20'],
      ['%#e', 1, '1.000000e+00'],
      ['%#.3g', 1.5, '1.50'],
      ['%#.3g', 1234.5678, '1.23e+03'],
      ['%#g', 0, '0.00000'],
      ['%#g', -0.0, '-0.00000'],
      ['%g', 0, '0'],
      ['%g', -0.0, '-0'],
      ['%v', -0.0, '-0'],
      ['%f', -0.0, '-0.000000'],
      ['%.0g', 123, '1e+02'],
      ['%#.0f', 0, '0.'],
      ['%#.0g', 0, '0.'],
      ['%#g', 0.00001, '1.00000e-05'],
      ['%#g', 10, '10.0000'],
      ['%#g', 0.5, '0.500000'],
      ['%#e', 0, '0.000000e+00'],
      ['%#f', 0, '0.000000'],
      ['%#.0g', 100, '1.e+02'],
      ['%#g', -1.5, '-1.50000'],
      ['%#x', -1.5, '-0x1.8000p+00'],
      ['%#x', 0, '0x0.0000p+00'],
      ['%x', -1.5, '-0x1.8p+00'],
      ['%x', Infinity, '+Inf'],
      ['%#g', Infinity, '+Inf'],
      ['%e', -Infinity, '-Inf'],
      ['%f', NaN, 'NaN'],
      ['%+f', NaN, '+NaN'],
      ['% f', Infinity, ' Inf'],
      ['%010f', Infinity, '      +Inf'],
      ['%010f', NaN, '       NaN'],
      ['%-8f|', Infinity, '+Inf    |'],
      ['%8v|', Infinity, '    +Inf|'],
    ]
    for (const [format, value, want] of cases) {
      const boxed = $.basicInterfaceValue(value, 'float64')
      expect(await fmt.Sprintf(format, boxed), `${format} ${value}`).toBe(want)
    }
  })

  it('formats float32 by the flags of the verb', async () => {
    const cases: [string, number, string][] = [
      ['%g', 3.4028235e38, '3.4028235e+38'],
      ['%v', 1.1, '1.1'],
      ['%g', 1.1, '1.1'],
      ['%.3f', 0.3333333333333333, '0.333'],
      ['%.1f', 1.25, '1.2'],
    ]
    for (const [format, value, want] of cases) {
      const boxed = $.basicInterfaceValue($.float32(value), 'float32')
      expect(await fmt.Sprintf(format, boxed), `${format} ${value}`).toBe(want)
    }
  })

  it('formats int by the flags of the verb', async () => {
    const cases: [string, number, string][] = [
      ['%08d', 42, '00000042'],
      ['%08.3d', 42, '     042'],
      ['%-08d|', 42, '42      |'],
      ['%#o', -8, '-010'],
      ['%#b', -5, '-0b101'],
      ['%O', -8, '-0o10'],
      ['%#O', -8, '-0o010'],
      ['%#x', -255, '-0xff'],
      ['%+o', 8, '+10'],
      ['%+x', 255, '+ff'],
      ['% x', 255, ' ff'],
      ['%+b', 5, '+101'],
      ['%d', -128, '-128'],
      ['%q', 39, "'\\''"],
      ['%q', 92, "'\\\\'"],
      ['%q', 9, "'\\t'"],
      ['%q', 127, "'\\x7f'"],
    ]
    for (const [format, value, want] of cases) {
      const boxed = $.basicInterfaceValue(value, 'int')
      expect(await fmt.Sprintf(format, boxed), `${format} ${value}`).toBe(want)
    }
  })

  it('formats uint64 by the flags of the verb', async () => {
    const cases: [string, bigint, string][] = [
      ['%x', 18446744073709551615n, 'ffffffffffffffff'],
      ['%#x', 18446744073709551615n, '0xffffffffffffffff'],
      ['%d', 18446744073709551615n, '18446744073709551615'],
      ['%#v', 255n, '0xff'],
    ]
    for (const [format, value, want] of cases) {
      const boxed = $.basicInterfaceValue(value, 'uint64')
      expect(await fmt.Sprintf(format, boxed), `${format} ${value}`).toBe(want)
    }
  })

  it('formats runes and code points by the flags of the verb', async () => {
    const cases: [string, number, string][] = [
      ['%c', 0x1f600, $.goString('😀')],
      ['%c', 0x110000, $.goString('�')],
      ['%4c', 97, '   a'],
      ['%-4c|', 97, 'a   |'],
      ['%.3U', 65, 'U+0041'],
      ['%#U', 65, "U+0041 'A'"],
      ['%#U', 10, 'U+000A'],
      ['%q', 0x110000, "'" + $.goString('�') + "'"],
      ['%q', 0x1f600, "'" + $.goString('😀') + "'"],
      ['%q', 0xe9, "'" + $.goString('é') + "'"],
    ]
    for (const [format, value, want] of cases) {
      const boxed = $.basicInterfaceValue(value, 'int32')
      expect(await fmt.Sprintf(format, boxed), `${format} ${value}`).toBe(want)
    }
  })

  it('formats strings by the flags of the verb', () => {
    const cases: [string, string, string][] = [
      ['% x', 'AB', '41 42'],
      ['% X', 'ab', '61 62'],
      ['%.1 x', 'AB', '%! (string=A)x'],
      ['%#.1x', 'ABCD', '0x41'],
      ['%5x', 'AB', ' 4142'],
      ['%-5x|', 'AB', '4142 |'],
      ['%05x', 'AB', '04142'],
      ['%05 x', 'AB', '%! (string=000AB)x'],
      ['%#05x', 'AB', '0x4142'],
      ['%#x', 'AB', '0x4142'],
      ['%#.0x', 'AB', ''],
      ['%.0x', 'AB', ''],
      ['%-6x|', 'AB', '4142  |'],
      ['%.10x', 'AB', '4142'],
      ['%-5s|', 'ab', 'ab   |'],
      ['%05s', 'ab', '000ab'],
      ['%.1v', 'abc', 'a'],
      ['%.0q', 'abc', '""'],
    ]
    for (const [format, value, want] of cases) {
      expect(
        fmt.Sprintf(format, value),
        `${format} ${JSON.stringify(value)}`,
      ).toBe(want)
    }
  })

  it('quotes strings by the flags of the verb', () => {
    const cases: [string, string, string][] = [
      ['%q', 'a"b', '"a\\"b"'],
      ['%#q', 'a`b', '"a`b"'],
      ['%#q', 'a\u0000b', '"a\\x00b"'],
      ['%q', '\u0001', '"\\x01\\x7f"'],
      ['%+q', '\u0001', '"\\x01"'],
      ['%q', 'a\nb', '"a\\nb"'],
      ['%q', '\u0000', '"\\x00"'],
      ['%#q', 'a\nb', '"a\\nb"'],
      ['%#q', 'a"b', '`a"b`'],
    ]
    for (const [format, value, want] of cases) {
      expect(
        fmt.Sprintf(format, value),
        `${format} ${JSON.stringify(value)}`,
      ).toBe(want)
    }
  })

  it('parses verbs, indexes and stars as go does', async () => {
    const int = (n: number) => $.basicInterfaceValue(n, 'int')
    const str = (s: string) => s
    const cases: [string, unknown[], string][] = [
      ['a', [int(1), int(2)], 'a%!(EXTRA int=1, int=2)'],
      ['%d', [int(1), str('x'), null], '1%!(EXTRA string=x, <nil>)'],
      ['%*d', [int(1), int(2), int(3)], '2%!(EXTRA int=3)'],
      ['%[1]d', [int(1), int(2)], '1'],
      ['%[1]*[2]d', [int(3), int(42)], ' 42'],
      ['%[1]d %[1]d', [int(7)], '7 7'],
      ['%[0]d', [int(1)], '%!d(BADINDEX)'],
      ['%[-1]d', [int(1)], '%!d(BADINDEX)'],
      ['%[1', [int(1)], '%!(NOVERB)'],
      ['%[2]d %d', [int(1), int(2)], '2 %!d(MISSING)'],
      [
        '%.*f',
        [int(-1), $.basicInterfaceValue(1.5, 'float64')],
        '%!(BADPREC)1.500000',
      ],
      ['%*d', [int(1)], '%!d(MISSING)'],
      ['%*d', [$.basicInterfaceValue(1.5, 'float64'), int(1)], '%!(BADWIDTH)1'],
      ['%*d', [int(1000001), int(1)], '%!(BADWIDTH)1'],
      ['abc%', [], 'abc%!(NOVERB)'],
      ['%%d', [int(1)], '%d%!(EXTRA int=1)'],
      ['%5%', [null], '%%!(EXTRA <nil>)'],
      ['%*%', [int(3)], '%'],
      ['%[1]%', [int(1)], '%'],
      ['%d', [null], '%!d(<nil>)'],
      ['%q', [null], '%!q(<nil>)'],
      ['%s', [null], '%!s(<nil>)'],
      ['%p', [null], '%!p(<nil>)'],
      ['%T', [null], '<nil>'],
      ['%v', [null], '<nil>'],
      ['%#v', [null], '<nil>'],
      ['%i', [int(3)], '%!i(int=3)'],
      ['%z', [str('s')], '%!z(string=s)'],
      ['%p', [str('str')], '%!p(string=str)'],
    ]
    for (const [format, args, want] of cases) {
      expect(String(await fmt.Sprintf(format, ...args)), format).toBe(want)
    }
  })

  it('scans integers, floats and bools as go does', () => {
    // Go 1.27.5: fmt.Sscanf(input, format, &target), read by one probe
    // program with go and goscript and diffed.
    const intCases: [string, string, string, number][] = [
      // input, format, want error text or '', want value
      ['42', '%d', '', 42],
      ['0x1f', '%v', '', 31],
      ['0b101', '%v', '', 5],
      ['0o17', '%v', '', 15],
      ['017', '%v', '', 15],
      ['08', '%v', '', 0],
      ['ff', '%x', '', 255],
      ['17', '%o', '', 15],
      ['101', '%b', '', 5],
      ['+42', '%d', '', 42],
      ['-42', '%d', '', -42],
      ['1_000', '%d', '', 1],
      ['12345', '%3d', '', 123],
      ['x', '%d', 'expected integer', 0],
      ['', '%d', 'EOF', 0],
    ]
    for (const [input, format, wantErr, want] of intCases) {
      const ref = $.varRef(0)
      const [n, err] = fmt.Sscanf(
        input,
        format,
        $.interfaceValue(ref, '*int', $.pointerType($.basicType('int'))),
      )
      const label = format + ' of ' + JSON.stringify(input)
      expect(err?.Error() ?? '', label).toBe(wantErr)
      expect(n, label).toBe(wantErr === '' ? 1 : 0)
      if (wantErr === '') {
        expect(ref.value, label).toBe(want)
      }
    }

    // The 64-bit extremes are exact, and an overflow is strconv's error.
    const i64 = $.varRef(0n)
    const i64dest = $.interfaceValue(
      i64,
      '*int64',
      $.pointerType($.basicType('int64')),
    )
    expect(fmt.Sscanf('9223372036854775807', '%d', i64dest)[0]).toBe(1)
    expect(i64.value).toBe(9223372036854775807n)
    expect(fmt.Sscanf('9223372036854775808', '%d', i64dest)[1]?.Error()).toBe(
      'strconv.ParseInt: parsing "9223372036854775808": value out of range',
    )

    // A narrow unsigned integer reports its own overflow text.
    const u8 = $.varRef(0)
    const u8dest = $.interfaceValue(
      u8,
      '*uint8',
      $.pointerType($.basicType('uint8')),
    )
    expect(fmt.Sscanf('256', '%d', u8dest)[1]?.Error()).toBe(
      'unsigned integer overflow on token 256',
    )
    expect(fmt.Sscanf('-1', '%d', u8dest)[1]?.Error()).toBe('expected integer')

    // Floats take hex, infinity, NaN, underscores and a power-of-two exponent.
    const floatCases: [string, string, number][] = [
      ['1.5e3', '%g', 1500],
      ['0x1p4', '%g', 16],
      ['0x1.8p+1', '%g', 3],
      ['Inf', '%f', Infinity],
      ['-Inf', '%g', -Infinity],
      ['NaN', '%f', NaN],
      ['nan', '%g', NaN],
      ['1_000.5', '%g', 1000.5],
      ['1.2p4', '%f', 19.2],
      ['101', '%b', 101],
    ]
    for (const [input, format, want] of floatCases) {
      const f = $.varRef(0)
      const [n, err] = fmt.Sscanf(
        input,
        format,
        $.interfaceValue(f, '*float64', $.pointerType($.basicType('float64'))),
      )
      const label = format + ' of ' + JSON.stringify(input)
      expect(err?.Error() ?? '', label).toBe('')
      expect(n, label).toBe(1)
      if (Number.isNaN(want)) {
        expect(Number.isNaN(f.value), label).toBe(true)
      } else {
        expect(f.value, label).toBe(want)
      }
    }

    // A verb that a float has not, and a malformed exponent.
    const f = $.varRef(0)
    const fdest = $.interfaceValue(
      f,
      '*float64',
      $.pointerType($.basicType('float64')),
    )
    expect(fmt.Sscanf('1.8p+1', '%x', fdest)[1]?.Error()).toBe(
      "bad verb '%x' for float64",
    )
    expect(fmt.Sscanf('1.5e', '%f', fdest)[1]?.Error()).toBe(
      'strconv.ParseFloat: parsing "1.5e": invalid syntax',
    )

    // Booleans take the words and their first letters, and read a bad token
    // as false, as Go does.
    for (const [input, want] of [
      ['true', true],
      ['t', true],
      ['T', true],
      ['1', true],
      ['truex', true],
      ['x', false],
      ['0', false],
      ['f', false],
      ['false', false],
    ] as [string, boolean][]) {
      const b = $.varRef(!want)
      const [n, err] = fmt.Sscanf(
        input,
        '%t',
        $.interfaceValue(b, '*bool', $.pointerType($.basicType('bool'))),
      )
      expect(err?.Error() ?? '', input).toBe('')
      expect(n, input).toBe(1)
      expect(b.value, input).toBe(want)
    }
    for (const input of ['fals', 'tr']) {
      const b = $.varRef(false)
      expect(
        fmt
          .Sscanf(
            input,
            '%t',
            $.interfaceValue(b, '*bool', $.pointerType($.basicType('bool'))),
          )[1]
          ?.Error(),
        input,
      ).toBe('syntax error scanning boolean')
    }
  })

  it('scans strings, quoted strings, hex and bytes as go does', () => {
    // %q reads a Go string literal, %x reads hex pairs, and %s reads a word.
    for (const [input, format, want] of [
      ['"hi"', '%q', 'hi'],
      ['`raw`', '%q', 'raw'],
      ['"a\\tb"', '%q', 'a\tb'],
      ['6869', '%x', 'hi'],
      ['6869', '%X', 'hi'],
      ['hello', '%v', 'hello'],
    ] as [string, string, string][]) {
      const s = $.varRef('')
      const dest = $.interfaceValue(
        s,
        '*string',
        $.pointerType($.basicType('string')),
      )
      const [n, err] = fmt.Sscanf(input, format, dest)
      expect(err?.Error() ?? '', input).toBe('')
      expect(n, input).toBe(1)
      expect(s.value, input).toBe(want)
    }

    // Two %s verbs read two words.
    const two = $.varRef('')
    const twoDest = $.interfaceValue(
      two,
      '*string',
      $.pointerType($.basicType('string')),
    )
    expect(fmt.Sscanf('ab cd', '%s%s', twoDest, twoDest)[0]).toBe(2)
    expect(two.value).toBe('cd')

    const s = $.varRef('')
    const dest = $.interfaceValue(
      s,
      '*string',
      $.pointerType($.basicType('string')),
    )
    expect(fmt.Sscanf('hi', '%q', dest)[1]?.Error()).toBe(
      'expected quoted string',
    )
    expect(fmt.Sscanf('686', '%x', dest)[1]?.Error()).toBe('unexpected EOF')
    expect(fmt.Sscanf('zz', '%x', dest)[1]?.Error()).toBe(
      'no hex data for %x string',
    )

    // []byte takes the same strings, as their bytes, in a slice of its own.
    const bs = $.varRef<Uint8Array | null>(null)
    const bdest = $.interfaceValue(
      bs,
      '*[]byte',
      $.pointerType($.sliceType($.basicType('uint8'))),
    )
    expect(fmt.Sscanf('6869', '%x', bdest)[1]).toBeNull()
    expect($.bytesToString(bs.value!)).toBe('hi')
    expect(fmt.Sscanf('"hi"', '%q', bdest)[1]).toBeNull()
    expect($.bytesToString(bs.value!)).toBe('hi')
  })

  it('scans complex numbers and unicode code points as go does', () => {
    const complexDest = () =>
      $.interfaceValue(
        $.varRef($.complex(0, 0)),
        '*complex128',
        $.pointerType($.basicType('complex128')),
      )
    for (const [input, wantReal, wantImag] of [
      ['(1.5+2.5i)', 1.5, 2.5],
      ['1.5+2.5i', 1.5, 2.5],
      ['1.5-2.5i', 1.5, -2.5],
      ['(1+2i)', 1, 2],
    ] as [string, number, number][]) {
      const c = $.varRef($.complex(0, 0))
      const [n, err] = fmt.Sscanf(
        input,
        '%v',
        $.interfaceValue(
          c,
          '*complex128',
          $.pointerType($.basicType('complex128')),
        ),
      )
      expect(err?.Error() ?? '', input).toBe('')
      expect(n, input).toBe(1)
      expect(c.value, input).toEqual($.complex(wantReal, wantImag))
    }
    expect(fmt.Sscanf('1', '%v', complexDest())[1]?.Error()).toBe(
      'syntax error scanning complex number',
    )

    // %U reads "U+0041" as a code point, and stops at a short one.
    const r = $.varRef(0)
    const rdest = $.interfaceValue(r, '*int', $.pointerType($.basicType('int')))
    expect(fmt.Sscanf('U+0041', '%U', rdest)[1]).toBeNull()
    expect(r.value).toBe(65)
    expect(fmt.Sscanf('U+', '%U', rdest)[1]?.Error()).toBe('EOF')
  })

  it('scans verbs, widths and errors as go does', () => {
    const s = $.varRef('')
    const i = $.varRef(0)
    const sdest = $.interfaceValue(
      s,
      '*string',
      $.pointerType($.basicType('string')),
    )
    const idest = $.interfaceValue(i, '*int', $.pointerType($.basicType('int')))

    // An end of the input while scanning is io.EOF, which the scan reports.
    expect(fmt.Sscanf('1', '%d %d', idest, idest)[1]?.Error()).toBe('EOF')
    expect(fmt.Sscanf('', '%q', sdest)[1]?.Error()).toBe('EOF')
    expect(fmt.Sscanf('', '%d', idest)[1]?.Error()).toBe('EOF')

    // Errors that Go names in the scan.
    expect(fmt.Sscanf('1', '%d%', idest)[1]?.Error()).toBe(
      'missing verb: % at end of format string',
    )
    expect(fmt.Sscanf('1', '%', idest)[1]?.Error()).toBe(
      'missing verb: % at end of format string',
    )
    expect(fmt.Sscanf('1', ' %d', idest)[1]?.Error()).toBe(
      'expected space in input to match format',
    )
    expect(fmt.Sscanf('a', 'b', idest)[1]?.Error()).toBe(
      'input does not match format',
    )
    expect(fmt.Sscanf('h', 'h', idest)[1]?.Error()).toBe('too many operands')
    expect(fmt.Sscanf('1', '', idest)[1]?.Error()).toBe('too many operands')
    // One verb with a spare operand is too many, and a verb without one is
    // too few, as Go counts them.
    expect(fmt.Sscanf('1', '%d', idest, idest)[1]?.Error()).toBe(
      'too many operands',
    )
    expect(fmt.Sscanf('1 2', '%d %d %d', idest, idest)[1]?.Error()).toBe(
      "too few operands for format '%d'",
    )
    expect(fmt.Sscanf('x', '%z', idest)[1]?.Error()).toBe(
      "bad verb '%z' for integer",
    )
    expect(fmt.Sscanf('1', '%*d', idest)[1]?.Error()).toBe(
      "bad verb '%*' for integer",
    )
    expect(fmt.Sscanf('ab', '%c%c', sdest, sdest)[1]?.Error()).toBe(
      "bad verb '%c' for string",
    )
    expect(fmt.Sscanf('50', '%d%%', idest)[1]?.Error()).toBe('unexpected EOF')

    // A target the scanner cannot write through.
    expect(
      fmt.Sscanf('1', '%d', $.basicInterfaceValue(1, 'int'))[1]?.Error(),
    ).toBe('type not a pointer: int')
    expect(
      fmt
        .Sscanf(
          '1',
          '%d',
          $.interfaceValue(
            $.varRef<number | null>(null),
            '**int',
            $.pointerType($.pointerType($.basicType('int'))),
          ),
        )[1]
        ?.Error(),
    ).toBe("can't scan type: **int")

    // A width limits the runes of the argument.
    expect(fmt.Sscanf('123456', '%5d', idest)[0]).toBe(1)
    expect(i.value).toBe(12345)

    // Literals match the input, and trailing input is left unread.
    expect(fmt.Sscanf('a1b', 'a%db', idest)[1]).toBeNull()
    expect(i.value).toBe(1)
    expect(fmt.Sscanf('1x', '%d', idest)[1]).toBeNull()
    expect(fmt.Sscan('3  4\n hello', idest, idest, sdest)[0]).toBe(3)
    expect(s.value).toBe('hello')

    // A newline in the format must match one in the input.
    expect(fmt.Sscanf('a b', '%s\n%s', sdest, sdest)[1]?.Error()).toBe(
      'newline in format does not match input',
    )
    expect(fmt.Sscanf('a\nb', '%s\n%s', sdest, sdest)[0]).toBe(2)

    // Sscanln refuses input past the newline.
    expect(fmt.Sscanln('1 2 extra', idest, idest)[1]?.Error()).toBe(
      'expected newline',
    )
    expect(fmt.Sscanln('1\n2', idest, idest)[1]?.Error()).toBe(
      'unexpected newline',
    )

    // A float verb on a token that is not a number reports the conversion.
    expect(
      fmt
        .Sscanf(
          'abc',
          '%f',
          $.interfaceValue(
            $.varRef(0),
            '*float64',
            $.pointerType($.basicType('float64')),
          ),
        )[1]
        ?.Error(),
    ).toBe('strconv.ParseFloat: parsing "": invalid syntax')
  })

  it('scans named types as go does', () => {
    // A named int, string, float, bool and byte slice scan through the kind
    // of their underlying type.
    const mi = $.varRef(0)
    const ms = $.varRef('')
    const mf = $.varRef(0)
    const mb = $.varRef(false)
    const mbytes = $.varRef<Uint8Array | null>(null)
    expect(
      fmt.Sscanf(
        '42 hello 6869 1.5 true',
        '%d %s %x %g %t',
        $.interfaceValue(
          mi,
          '*main.MyInt',
          $.pointerType($.basicType('int', 'main.MyInt')),
        ),
        $.interfaceValue(
          ms,
          '*main.MyStr',
          $.pointerType($.basicType('string', 'main.MyStr')),
        ),
        $.interfaceValue(
          mbytes,
          '*main.MyBytes',
          $.pointerType($.sliceType($.basicType('uint8'), 'main.MyBytes')),
        ),
        $.interfaceValue(
          mf,
          '*main.MyFloat',
          $.pointerType($.basicType('float64', 'main.MyFloat')),
        ),
        $.interfaceValue(
          mb,
          '*main.MyBool',
          $.pointerType($.basicType('bool', 'main.MyBool')),
        ),
      ),
    ).toEqual([5, null])
    expect(mi.value).toBe(42)
    expect(ms.value).toBe('hello')
    expect($.bytesToString(mbytes.value!)).toBe('hi')
    expect(mf.value).toBe(1.5)
    expect(mb.value).toBe(true)
  })

  it('scans through a Scanner implementation and reports a suspended one', () => {
    // A value with its own Scan method reads the input itself, as Go does.
    const scanned: string[] = []
    class Scanner {
      public Scan(state: unknown, _verb: number): $.GoError {
        // The state is the scanner itself, as Go's ScanState is.
        const [tok] = (
          state as { Token(skip: boolean, f: null): [Uint8Array, $.GoError] }
        ).Token(true, null)
        scanned.push($.bytesToString(tok!))
        return null
      }
      static __typeInfo = $.registerStructType(
        'main.Scanner',
        new Scanner(),
        [
          $.methodSignature(
            'Scan',
            [
              ['state', 'fmt.ScanState'],
              ['verb', $.basicType('int32')],
            ],
            ['error'],
            true,
          ),
        ],
        Scanner,
        [{ name: 'v', key: 'v', type: $.basicType('string') }],
      )
    }
    const sc = $.varRef(new Scanner())
    const dest = $.interfaceValue(
      sc,
      '*main.Scanner',
      $.pointerType('main.Scanner'),
    )
    expect(fmt.Sscanf('token', '%s', dest)).toEqual([1, null])
    expect(scanned).toEqual(['token'])

    // A Scan method that suspends cannot be awaited by a scan, which
    // reports it rather than storing a promise.
    class SlowScanner {
      public Scan(_state: unknown, _verb: number): any {
        return Promise.resolve(null)
      }
      static __typeInfo = $.registerStructType(
        'main.SlowScanner',
        new SlowScanner(),
        [
          $.methodSignature(
            'Scan',
            [
              ['state', 'fmt.ScanState'],
              ['verb', $.basicType('int32')],
            ],
            ['error'],
            true,
          ),
        ],
        SlowScanner,
        [],
      )
    }
    const slow = $.varRef(new SlowScanner())
    const [n, err] = fmt.Sscanf(
      'token',
      '%s',
      $.interfaceValue(
        slow,
        '*main.SlowScanner',
        $.pointerType('main.SlowScanner'),
      ),
    )
    expect(n).toBe(0)
    expect(err?.Error()).toContain('Scan method of *main.SlowScanner suspended')
  })

  it('reads a non-ASCII rune of the format as one rune, as go does', () => {
    // Go 1.27.5: each literal of the format is a rune, so a literal outside
    // ASCII matches the same rune of the input, and a verb outside ASCII is
    // named by the rune. Read from one probe program compiled by both.
    const idest = (ref: $.VarRef<number>) =>
      $.interfaceValue(ref, '*int', $.pointerType($.basicType('int')))
    // A Go string is a string of one character per byte, so the text is
    // given in its Go form, as compiled code passes it.
    const zhong = $.goString('中')
    const n = $.varRef(0)
    expect(fmt.Sscanf(zhong + '42', zhong + '%d', idest(n))).toEqual([1, null])
    expect(n.value).toBe(42)

    const eacute = $.goString('é')
    expect(fmt.Sscanf(eacute + '5', eacute + '%d', idest(n))).toEqual([1, null])
    expect(n.value).toBe(5)

    // A literal that differs reports the mismatch, and a missing one EOF.
    n.value = 5
    expect(
      fmt.Sscanf(zhong + '42', $.goString('日') + '%d', idest(n))[1]?.Error(),
    ).toBe('input does not match format')
    expect(fmt.Sscanf(zhong, zhong + '%d', idest(n))[1]?.Error()).toBe('EOF')

    // A literal after a verb matches its rune, and a space still collapses.
    expect(fmt.Sscanf('5' + zhong, '%d' + zhong, idest(n))).toEqual([1, null])
    expect(n.value).toBe(5)
    expect(
      fmt.Sscanf(' ' + zhong + '42', ' ' + zhong + '%d', idest(n)),
    ).toEqual([1, null])
    expect(n.value).toBe(42)

    // A verb rune outside ASCII is reported by the rune itself.
    expect(
      fmt
        .Sscanf(zhong + '42', zhong + '%' + $.goString('日'), idest(n))[1]
        ?.Error(),
    ).toBe("bad verb '%" + $.goString('日') + "' for integer")

    // %c reads the multibyte rune as its code point.
    const r = $.varRef(0)
    expect(
      fmt.Sscanf(
        $.goString('é'),
        '%c',
        $.interfaceValue(r, '*int', $.pointerType($.basicType('int'))),
      ),
    ).toEqual([1, null])
    expect(r.value).toBe(0xe9)
  })

  it('reads a non-boolean token as false without an error, as go does', () => {
    // Go 1.27.5: scanBool is not fastidious about a token that is no boolean.
    // A word that starts with another letter is false and no error, while a
    // misspelled true or false stops with the syntax error.
    for (const input of ['hello', 'xyz', 'h', 'yes']) {
      const b = $.varRef(true)
      const [n, err] = fmt.Sscanf(
        input,
        '%t',
        $.interfaceValue(b, '*bool', $.pointerType($.basicType('bool'))),
      )
      expect(err, input).toBeNull()
      expect(n, input).toBe(1)
      expect(b.value, input).toBe(false)
    }
  })
})

describe('Fscan', () => {
  // reader returns the bytes of text one at a time, asynchronously if slow.
  const reader = (text: string, slow: boolean) => {
    const bytes = new TextEncoder().encode(text)
    let i = 0
    const read = (p: $.Bytes): [number, $.GoError] => {
      if (i >= bytes.length) return [0, EOF]
      ;(p as Uint8Array)[0] = bytes[i++]
      return [1, null]
    }
    return {
      Read: (p: $.Bytes) =>
        slow ? Promise.resolve().then(() => read(p)) : read(p),
      left: () => new TextDecoder().decode(bytes.slice(i)),
    }
  }
  const pointer = (ref: $.VarRef<any>, type: string) =>
    $.interfaceValue(ref, '*' + type, $.pointerType($.basicType(type)))

  it.each([false, true])('scans a reader, asynchronous: %s', async (slow) => {
    const n = $.varRef(0)
    const s = $.varRef('')
    const r = reader('12 é3 x', slow)
    const result = fmt.Fscan(r, pointer(n, 'int'), pointer(s, 'string'))
    expect(result instanceof Promise).toBe(slow)
    expect(await result).toEqual([2, null])
    expect(n.value).toBe(12)
    expect($.jsString(s.value)).toBe('é3')

    // Only the rune that ends the second word is read past it.
    expect(r.left()).toBe('x')
  })

  it('scans a line and a format', async () => {
    const a = $.varRef(0)
    const b = $.varRef(0)
    const [n, err] = await fmt.Fscanln(
      reader('1\n2\n', true),
      pointer(a, 'int'),
      pointer(b, 'int'),
    )
    expect(n).toBe(1)
    expect(err?.Error()).toBe('unexpected newline')
    expect(
      await fmt.Fscanf(
        reader('7-8', false),
        '%d-%d',
        pointer(a, 'int'),
        pointer(b, 'int'),
      ),
    ).toEqual([2, null])
    expect([a.value, b.value]).toEqual([7, 8])
  })

  it('returns io.EOF at the end and the error of the reader', async () => {
    const a = $.varRef(0)
    expect(await fmt.Fscan(reader('', true), pointer(a, 'int'))).toEqual([
      0,
      EOF,
    ])
    const failure = $.newError('failed')
    expect(
      await fmt.Fscan({ Read: () => [0, failure] }, pointer(a, 'int')),
    ).toEqual([0, failure])
  })
})
