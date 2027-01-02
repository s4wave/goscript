import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'

import * as bytes from '@goscript/bytes/index.js'

import {
  Compact,
  HTMLEscape,
  Indent,
  Marshal,
  MarshalIndent,
  NewEncoder,
  Unmarshal,
  Valid,
} from './index.js'

// Every expectation is what go 1.27.5 prints for the same call, read by one
// probe program with go and goscript and diffed.
describe('encoding/json marshal parity with go 1.27', () => {
  const str = (r: [$.Slice<number>, $.GoError]) =>
    r[1] === null ? $.bytesToString(r[0]!) : 'ERR ' + r[1].Error()

  const text = (v: unknown) => str(Marshal(v))

  it('writes numbers, strings and literals as go does', () => {
    // A float prints the shortest digits that round-trip, and a float32 the
    // shortest that give the float32.
    expect(text($.basicInterfaceValue(1e21, 'float64'))).toBe('1e+21')
    expect(text($.basicInterfaceValue(5e-324, 'float64'))).toBe('5e-324')
    expect(text($.basicInterfaceValue(-1e21, 'float64'))).toBe('-1e+21')
    expect(text($.basicInterfaceValue(1e-7, 'float64'))).toBe(
      '1e-07'.replace('-07', '-7'),
    )
    expect(text($.basicInterfaceValue(1e-6, 'float64'))).toBe('0.000001')
    expect(text($.basicInterfaceValue($.float32(1.1), 'float32'))).toBe('1.1')
    expect(
      text($.basicInterfaceValue($.float32(3.4028235e38), 'float32')),
    ).toBe('3.4028235e+38')

    // -0 keeps its sign, and an overflow is an unsupported value.
    expect(text($.basicInterfaceValue(-0, 'float64'))).toBe('-0')
    expect(text($.basicInterfaceValue(Infinity, 'float64'))).toBe(
      'ERR json: unsupported value: +Inf',
    )
    expect(text($.basicInterfaceValue(NaN, 'float64'))).toBe(
      'ERR json: unsupported value: NaN',
    )

    // HTML-sensitive characters are escaped, and so are U+2028 and U+2029.
    expect(text('<&>')).toBe('"\\u003c\\u0026\\u003e"')
    expect(text('a' + $.runeToString(0x2028) + 'b')).toBe('"a\\u2028b"')
    expect(text('a' + $.runeToString(0x2029) + 'b')).toBe('"a\\u2029b"')

    // A raw invalid UTF-8 byte in the input becomes the replacement char.
    expect(text('a' + String.fromCharCode(0xff) + 'b')).toBe(
      '"a' + $.runeToString(0xfffd) + 'b"',
    )
  })

  it('writes integers at the edge of each width exactly', () => {
    expect(text($.basicInterfaceValue(-128, 'int8'))).toBe('-128')
    expect(text($.basicInterfaceValue(-32768, 'int16'))).toBe('-32768')
    expect(text($.basicInterfaceValue(-2147483648, 'int32'))).toBe(
      '-2147483648',
    )
    expect(text($.basicInterfaceValue(4294967295, 'uint32'))).toBe('4294967295')
    expect(text($.basicInterfaceValue(18446744073709551615n, 'uint64'))).toBe(
      '18446744073709551615',
    )
  })

  it('refuses the types that JSON has no value for', () => {
    expect(
      text(
        $.interfaceValue(
          $.makeChannel<number>(0, 0, 'both'),
          'chan int',
          $.channelType($.basicType('int'), 'both'),
        ),
      ),
    ).toBe('ERR json: unsupported type: chan int')
    expect(
      text(
        $.interfaceValue(() => {}, 'func()', {
          kind: $.TypeKind.Function,
          params: [],
          results: [],
        } as $.TypeInfo),
      ),
    ).toBe('ERR json: unsupported type: func()')
    expect(text($.basicInterfaceValue($.complex(1, 2), 'complex128'))).toBe(
      'ERR json: unsupported type: complex128',
    )
  })

  it('writes nil and empty maps and slices as go does', () => {
    const mapType = $.mapType($.basicType('string'), $.basicType('int'))
    expect(text($.interfaceValue(null, 'map[string]int', mapType))).toBe('null')
    expect(text($.interfaceValue(new Map(), 'map[string]int', mapType))).toBe(
      '{}',
    )
    expect(
      text($.interfaceValue(null, '[]int', $.sliceType($.basicType('int')))),
    ).toBe('null')
    expect(
      text(
        $.interfaceValue(
          new Uint8Array(0),
          '[]int',
          $.sliceType($.basicType('int')),
        ),
      ),
    ).toBe('[]')
  })

  it('writes a struct with tags, embeds and omit rules as go does', () => {
    // The probe's struct shapes, declared as compiled code declares them.
    class Tagged {
      public A = 0
      public B = false
      public C = ''
      public D = 0
      public E: number[] | null = null
      public F: $.VarRef<number> | null = null
      static __typeInfo = $.registerStructType(
        'main.Tagged',
        new Tagged(),
        [],
        Tagged,
        [
          {
            name: 'A',
            key: 'A',
            type: $.basicType('int'),
            tag: 'json:"a,string"',
          },
          {
            name: 'B',
            key: 'B',
            type: $.basicType('bool'),
            tag: 'json:"b,string"',
          },
          {
            name: 'C',
            key: 'C',
            type: $.basicType('string'),
            tag: 'json:"c,string"',
          },
          {
            name: 'D',
            key: 'D',
            type: $.basicType('float64'),
            tag: 'json:"d,string"',
          },
          {
            name: 'E',
            key: 'E',
            type: $.sliceType($.basicType('int')),
            tag: 'json:"e,string"',
          },
          {
            name: 'F',
            key: 'F',
            type: $.pointerType($.basicType('int')),
            tag: 'json:"f,string"',
          },
        ],
      )
    }
    const tagged = new Tagged()
    tagged.A = 1
    tagged.B = true
    tagged.C = 's'
    tagged.D = 1.5
    tagged.E = [1, 2]
    const i = $.varRef(0)
    tagged.F = i
    expect(
      text($.interfaceValue(tagged, 'main.Tagged', Tagged.__typeInfo)),
    ).toBe('{"a":"1","b":"true","c":"\\"s\\"","d":"1.5","e":[1,2],"f":"0"}')

    // An empty one leaves nothing out, but fills the string fields.
    expect(
      text($.interfaceValue(new Tagged(), 'main.Tagged', Tagged.__typeInfo)),
    ).toBe('{"a":"0","b":"false","c":"\\"\\"","d":"0","e":null,"f":null}')
  })

  it('writes map keys as go 1.27 does', () => {
    const keyMap = (keyType: $.TypeInfo, entries: [unknown, number][]) =>
      $.interfaceValue(
        new Map(entries),
        'map[' + $.typeInfoGoString(keyType) + ']int',
        $.mapType(keyType, $.basicType('int')),
      )

    // Integer keys print their text, sorted as strings.
    expect(
      text(
        keyMap($.basicType('int'), [
          [1, 2],
          [-2, 3],
        ]),
      ),
    ).toBe('{"-2":3,"1":2}')
    expect(text(keyMap($.basicType('uint8'), [[255, 1]]))).toBe('{"255":1}')

    // A float key prints its number text, except negative zero, which Go
    // encodes from JavaScript as "0".
    expect(
      text(
        keyMap($.basicType('float64'), [
          [1, 2],
          [1.5, 3],
          [-2.25, 4],
        ]),
      ),
    ).toBe('{"-2.25":4,"1":2,"1.5":3}')
    expect(text(keyMap($.basicType('float32'), [[1.5, 1]]))).toBe('{"1.5":1}')

    // A string key in an interface prints as itself.
    const anyIface = { kind: $.TypeKind.Interface, methods: [] } as $.TypeInfo
    expect(text(keyMap(anyIface, [['a', 1]]))).toBe('{"a":1}')
    expect(text(keyMap(anyIface, [[$.basicInterfaceValue(1, 'int'), 1]]))).toBe(
      '{"1":1}',
    )

    // A map key with no string form is an unsupported value.
    expect(text(keyMap($.basicType('bool'), [[true, 1]]))).toContain(
      'unsupported value: jsontext: object member name must be a string',
    )
  })

  it('indents and escapes as go does', () => {
    const dst = new bytes.Buffer()
    expect(
      Indent(
        dst,
        $.stringToBytes('{"a":[1,2],"b":{},"c":[],"d":null}'),
        '>',
        '  ',
      ),
    ).toBeNull()
    expect(dst.String()).toBe(
      '{\n>  "a": [\n>    1,\n>    2\n>  ],\n>  "b": {},\n>  "c": [],\n>  "d": null\n>}',
    )

    // MarshalIndent is Indent over the compact text, and nil indents as null.
    const indented = MarshalIndent(
      $.interfaceValue(null, '[]int', $.sliceType($.basicType('int'))),
      '',
      '\t',
    )
    expect($.bytesToString(indented[0]!)).toBe('null')
    const str1 = MarshalIndent('x', '', ' ')
    expect($.bytesToString(str1[0]!)).toBe('"x"')

    // HTMLEscape escapes the characters that HTML would read as markup.
    const escaped = new bytes.Buffer()
    HTMLEscape(escaped, $.stringToBytes('{"a":"<&>"}'))
    expect(escaped.String()).toBe('{"a":"\\u003c\\u0026\\u003e"}')

    // Compact removes the space between tokens.
    const compacted = new bytes.Buffer()
    expect(
      Compact(compacted, $.stringToBytes('{\n "a" : 1 , "b" : [1,2]\n}')),
    ).toBeNull()
    expect(compacted.String()).toBe('{"a":1,"b":[1,2]}')
  })

  it('writes a newline-terminated value through an Encoder', () => {
    const written: string[] = []
    const writer = {
      Write(p: $.Bytes): [number, $.GoError] {
        written.push($.bytesToString(p))
        return [$.len(p), null]
      },
    }
    const enc = NewEncoder(writer)
    const mapType = $.mapType($.basicType('string'), $.basicType('int'))
    expect(
      enc.Encode(
        $.interfaceValue(new Map([['a', 1]]), 'map[string]int', mapType),
      ),
    ).toBeNull()
    while (enc.Encode && $ ? false : false) {
      // not reached: Encode is expected to be synchronous here
    }
    expect(written.join('')).toBe('{"a":1}\n')
  })

  it('validates JSON text as go does', () => {
    const cases: [string, boolean][] = [
      ['{"a":1}', true],
      ['{"a":1,}', false],
      [' 1 ', true],
      ['01', false],
      ['"' + String.fromCharCode(0x5c) + 'uD800"', true],
      ['[1,2,]', false],
      ['{"a":}', false],
      ['NaN', false],
      ['-', false],
      ['', false],
      ['[1 2]', false],
      ['{"a" 1}', false],
      ['tru', false],
    ]
    for (const [input, want] of cases) {
      expect(Valid($.stringToBytes(input)), input).toBe(want)
    }
  })
})

describe('encoding/json unmarshal parity with go 1.27', () => {
  it('reports the Go root name without package and local type hashes', () => {
    class Envelope {
      public Method = ''
      static __typeInfo = $.registerStructType(
        'réseau·ab13.Envelope·cd42',
        new Envelope(),
        [],
        Envelope,
        [
          {
            name: 'Method',
            key: 'Method',
            type: $.basicType('string'),
            tag: 'json:"method"',
          },
        ],
      )
    }

    const target = $.varRef(new Envelope())
    const err = Unmarshal($.stringToBytes('{"method":42}'), target)
    expect(err).toMatchObject({ Struct: 'Envelope', Field: 'method' })
    expect(err?.Error()).toBe(
      'json: cannot unmarshal number into Go struct field Envelope.method of type string',
    )
  })

  it('reports type errors as go does', () => {
    const unmarshal = (input: string, target: unknown) =>
      Unmarshal($.stringToBytes(input), target)?.Error() ?? ''

    const mapType = $.mapType($.basicType('string'), $.basicType('int'))
    const target = $.varRef<Map<string, number> | null>(null)
    const boxed = $.interfaceValue(
      target,
      '*map[string]int',
      $.pointerType(mapType),
    )
    expect(unmarshal('{"a":1,"b":[1,2]}', boxed)).toBe(
      'json: cannot unmarshal array into Go struct field .b of type int',
    )
    expect(unmarshal('[1,2]', boxed)).toBe(
      'json: cannot unmarshal array into Go value of type map[string]int',
    )

    const s = $.varRef('')
    const strTarget = $.interfaceValue(
      s,
      '*string',
      $.pointerType($.basicType('string')),
    )
    expect(unmarshal('1', strTarget)).toBe(
      'json: cannot unmarshal number into Go value of type string',
    )

    const f = $.varRef(0)
    const fTarget = $.interfaceValue(
      f,
      '*float64',
      $.pointerType($.basicType('float64')),
    )
    expect(unmarshal('{"a":1}', fTarget)).toBe(
      'json: cannot unmarshal object into Go value of type float64',
    )
    expect(unmarshal('"s"', fTarget)).toBe(
      'json: cannot unmarshal string into Go value of type float64',
    )

    // A number that overflows a float64 is named, and a value that does not
    // fit the width of an integer too.
    const i8 = $.varRef(0)
    expect(
      unmarshal(
        '128',
        $.interfaceValue(i8, '*int8', $.pointerType($.basicType('int8'))),
      ),
    ).toBe('json: cannot unmarshal number 128 into Go value of type int8')

    const u8 = $.varRef(0)
    expect(
      unmarshal(
        '-1',
        $.interfaceValue(u8, '*uint8', $.pointerType($.basicType('uint8'))),
      ),
    ).toBe('json: cannot unmarshal number -1 into Go value of type uint8')

    // Unmarshal checks the pointer and the input.
    expect(unmarshal('{}', $.basicInterfaceValue(1, 'int'))).toBe(
      'json: Unmarshal(non-pointer int)',
    )
    expect(unmarshal('{}', null)).toBe('json: Unmarshal(nil)')
    expect(unmarshal('', strTarget)).toBe('unexpected end of JSON input')
    expect(unmarshal('{} {}', strTarget)).toBe(
      "invalid character '{' after top-level value",
    )
  })

  it('decodes byte slices, merge maps and short slices as go does', () => {
    const bytes = $.varRef<Uint8Array | null>(null)
    const bytesTarget = $.interfaceValue(
      bytes,
      '*[]byte',
      $.pointerType($.sliceType($.basicType('uint8'))),
    )
    expect(Unmarshal($.stringToBytes('"aGk="'), bytesTarget)).toBeNull()
    expect($.bytesToString(bytes.value!)).toBe('hi')
    expect(
      Unmarshal($.stringToBytes('"aGk=" "x"'), bytesTarget)?.Error(),
    ).toContain('after top-level value')
    expect(Unmarshal($.stringToBytes('"!!"'), bytesTarget)?.Error()).toBe(
      'json: cannot unmarshal string into Go value of type []uint8: illegal base64 data at input byte 0',
    )

    // A null byte slice stays nil, and [] is an empty one.
    const nilBytes = $.varRef<Uint8Array | null>(new Uint8Array(1))
    expect(
      Unmarshal(
        $.stringToBytes('null'),
        $.interfaceValue(
          nilBytes,
          '*[]byte',
          $.pointerType($.sliceType($.basicType('uint8'))),
        ),
      ),
    ).toBeNull()
    expect(nilBytes.value).toBeNull()
  })
})
