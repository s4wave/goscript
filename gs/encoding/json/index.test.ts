import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as io from '@goscript/io/index.js'

import {
  Compact,
  HTMLEscape,
  Indent,
  Marshal,
  NewDecoder,
  type Decoder,
  NewEncoder,
  Number_Float64,
  Number_Int64,
  Number_MarshalJSONTo,
  Number_String,
  Number_UnmarshalJSONFrom,
  RawMessage_MarshalJSON,
  RawMessage_UnmarshalJSON,
  SyntaxError as JSONSyntaxError,
  Unmarshal,
  Valid,
  type Marshaler,
  type Unmarshaler,
} from './index.js'

class Person {
  public Name = ''
  public Age = 0
  public Active = false

  static __typeInfo = $.registerStructType(
    'test.Person',
    new Person(),
    [],
    Person,
    [
      {
        name: 'Name',
        key: 'Name',
        type: { kind: $.TypeKind.Basic, name: 'string' },
        tag: 'json:"name"',
      },
      {
        name: 'Age',
        key: 'Age',
        type: { kind: $.TypeKind.Basic, name: 'int' },
        tag: 'json:"age"',
      },
      {
        name: 'Active',
        key: 'Active',
        type: { kind: $.TypeKind.Basic, name: 'bool' },
        tag: 'json:"active"',
      },
    ],
  )
}

class Numbers {
  public I = 0n
  public U = 0n
  public N = 0
  public B = 0
  public F = 0

  static __typeInfo = $.registerStructType(
    'test.Numbers',
    new Numbers(),
    [],
    Numbers,
    [
      ['I', 'int64'],
      ['U', 'uint64'],
      ['N', 'int'],
      ['B', 'uint8'],
      ['F', 'float64'],
    ].map(([name, type]) => ({ name, key: name, type: $.basicType(type) })),
  )
}

describe('encoding/json override', () => {
  it('registers the Unmarshaler interface shape', () => {
    class CustomMarshaler implements Marshaler {
      MarshalJSON(): [$.Slice<number>, $.GoError] {
        return [$.stringToBytes('{"ok":true}'), null]
      }
    }

    class CustomUnmarshaler implements Unmarshaler {
      UnmarshalJSON(_data: $.Slice<number>): $.GoError {
        return null
      }
    }

    const [, marshalOK] = $.typeAssertTuple<Marshaler>(
      new CustomMarshaler(),
      'json.Marshaler',
    )
    const [value, ok] = $.typeAssertTuple<Unmarshaler>(
      new CustomUnmarshaler(),
      'json.Unmarshaler',
    )

    expect(marshalOK).toBe(true)
    expect(ok).toBe(true)
    expect(value.UnmarshalJSON($.stringToBytes('{}'))).toBeNull()
  })

  it('encodes JSON to an io.Writer with newline, indentation, and HTML escaping', () => {
    const chunks: string[] = []
    const writer = {
      Write(p: $.Bytes): [number, $.GoError] {
        chunks.push($.bytesToString(p))
        return [$.len(p), null]
      },
    }

    const encoder = NewEncoder(writer)
    expect(encoder.Encode(new Map([['text', '<tag>&']]))).toBeNull()
    encoder.SetEscapeHTML(false)
    encoder.SetIndent('', '  ')
    expect(encoder.Encode(new Map([['text', '<tag>&']]))).toBeNull()

    expect(chunks).toEqual([
      '{"text":"\\u003ctag\\u003e\\u0026"}\n',
      '{\n  "text": "<tag>&"\n}\n',
    ])
  })

  it('awaits a MarshalJSON that suspends in Encoder.Encode and Marshal', async () => {
    class AsyncJSON implements Marshaler {
      constructor(public text: string) {}

      async MarshalJSON(): Promise<[$.Slice<number>, $.GoError]> {
        await Promise.resolve()
        return [$.stringToBytes(JSON.stringify(this.text)), null]
      }
    }

    const chunks: string[] = []
    const writer = {
      Write(p: $.Bytes): [number, $.GoError] {
        chunks.push($.bytesToString(p))
        return [$.len(p), null]
      },
    }
    const value = new Map<string, unknown>([
      ['a', new AsyncJSON('x')],
      ['b', [new AsyncJSON('y'), 1]],
    ])
    expect(await NewEncoder(writer).Encode(value)).toBeNull()
    expect(chunks).toEqual(['{"a":"x","b":["y",1]}\n'])

    // A synchronous value is still encoded without suspending.
    expect(NewEncoder(writer).Encode(new Map([['c', 1]]))).toBeNull()

    // Marshal returns a Promise when a MarshalJSON suspends; the compiler
    // awaits it in a program with an async MarshalJSON method.
    const marshaled = Marshal(value)
    expect(marshaled).toBeInstanceOf(Promise)
    const [data, err] = await marshaled
    expect(err).toBeNull()
    expect($.bytesToString(data)).toBe('{"a":"x","b":["y",1]}')

    // A synchronous value is still marshaled without suspending.
    expect($.bytesToString(Marshal(new Map([['c', 1]]))[0])).toBe('{"c":1}')
  })

  it('awaits an UnmarshalJSON that suspends in Unmarshal', async () => {
    class AsyncTarget implements Unmarshaler {
      public text = ''

      async UnmarshalJSON(data: $.Slice<number>): Promise<$.GoError> {
        await Promise.resolve()
        this.text = JSON.parse($.bytesToString(data)) as string
        return this.text === 'bad' ? $.newError('bad text') : null
      }

      static __typeInfo = $.registerStructType(
        'test.AsyncTarget',
        () => new AsyncTarget(),
        [],
        AsyncTarget,
      )
    }

    const target = new AsyncTarget()
    const result = Unmarshal($.stringToBytes('"hello"'), target)
    expect(result).toBeInstanceOf(Promise)
    expect(await result).toBeNull()
    expect(target.text).toBe('hello')

    const err = await Unmarshal($.stringToBytes('"bad"'), new AsyncTarget())
    expect(err?.Error()).toBe('bad text')
  })

  it('validates, compacts, indents, and escapes JSON bytes', () => {
    expect(Valid($.stringToBytes('{"ok":true}'))).toBe(true)
    expect(Valid($.stringToBytes('{'))).toBe(false)

    const compact = new bytes.Buffer()
    expect(Compact(compact, $.stringToBytes('{ "ok" : true }'))).toBeNull()
    expect(compact.String()).toBe('{"ok":true}')

    const indented = new bytes.Buffer()
    expect(
      Indent(indented, $.stringToBytes('{"ok":true}'), '> ', '  '),
    ).toBeNull()
    expect(indented.String()).toBe('{\n>   "ok": true\n> }')

    const escaped = new bytes.Buffer()
    HTMLEscape(escaped, $.stringToBytes('"<tag>&"'))
    expect(escaped.String()).toBe('"\\u003ctag\\u003e\\u0026"')
  })

  it('preserves number and string literal spelling through Compact and Indent', () => {
    const compact = new bytes.Buffer()
    expect(
      Compact(
        compact,
        $.stringToBytes('{"n": 1e+00, "big": 9007199254740993, "s": "abc"}'),
      ),
    ).toBeNull()
    expect(compact.String()).toBe(
      '{"n":1e+00,"big":9007199254740993,"s":"abc"}',
    )

    const compact2 = new bytes.Buffer()
    expect(Compact(compact2, $.stringToBytes('{"n":1e+00}'))).toBeNull()
    expect(compact2.String()).toBe('{"n":1e+00}')

    const indented = new bytes.Buffer()
    expect(
      Indent(indented, $.stringToBytes('{"a":1,"b":[2,3],"e":{}}'), '', '  '),
    ).toBeNull()
    expect(indented.String()).toBe(
      '{\n  "a": 1,\n  "b": [\n    2,\n    3\n  ],\n  "e": {}\n}',
    )

    // Go's Indent copies trailing whitespace after the value verbatim.
    const trailing = new bytes.Buffer()
    expect(Indent(trailing, $.stringToBytes('{"a":1}\n'), '', '  ')).toBeNull()
    expect(trailing.String()).toBe('{\n  "a": 1\n}\n')
  })

  it('keeps exact source literals for UseNumber beyond float64 precision', () => {
    const reader = bytes.NewBufferString('{"big":9007199254740993,"f":1e+00}')!
    const decoder = NewDecoder(reader)
    decoder.UseNumber()
    const target = $.varRef<Map<string, unknown> | null>(null)

    expect(decoder.Decode(target)).toBeNull()
    expect(target.value?.get('big')).toMatchObject({
      __goType: 'json.Number',
      __goValue: '9007199254740993',
    })
    expect(target.value?.get('f')).toMatchObject({
      __goType: 'json.Number',
      __goValue: '1e+00',
    })
  })

  it('escapes control characters as Go does', () => {
    // Since Go 1.22, \\b and \\f have the short escapes.
    const [data, err] = Marshal('a\b\f\x01')
    expect(err).toBeNull()
    expect($.bytesToString(data)).toBe('"a\\b\\f\\u0001"')
  })

  it('decodes [] into a new empty slice, apart from the old one', () => {
    const old = $.arrayToSlice<string>(['x', 'y'], 1)
    const target = $.interfaceValue<any>(
      $.varRef<$.Slice<string>>(old),
      '*[]string',
      {
        kind: $.TypeKind.Pointer,
        elemType: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'string' },
        },
      },
    )
    expect(Unmarshal($.stringToBytes('[]'), target)).toBeNull()
    const decoded = $.pointerValue<$.VarRef<$.Slice<string>>>(target).value
    expect(decoded).not.toBeNull()
    expect([$.len(decoded), $.cap(decoded)]).toEqual([0, 0])
    $.append(decoded, 'z')
    expect($.asArray(old)).toEqual(['x', 'y'])
  })

  it('returns a SyntaxError with the Go byte offset for malformed input', () => {
    const cases: Array<[string, number]> = [
      ['[1,]', 4],
      ['{"a":}', 6],
      ['[1 2]', 4],
      ['truex', 5],
      ['123abc', 4],
    ]
    for (const [input, offset] of cases) {
      const target = $.varRef<unknown>(null)
      const err = Unmarshal($.stringToBytes(input), target)
      expect(err).toBeInstanceOf(JSONSyntaxError)
      expect((err as InstanceType<typeof JSONSyntaxError>).Offset).toBe(
        BigInt(offset),
      )
    }
  })

  it('keeps every digit of integers and their ranges', () => {
    // Expected results are those of Go.
    const roundTrips = [
      '{"I":-9223372036854775808,"U":18446744073709551615,"N":-9007199254740991,"B":255,"F":-0}',
      '{"I":999999999999999,"U":1000000000000000,"N":1152921504606846976,"B":0,"F":1.5}',
      '{"I":-1,"U":0,"N":9007199254740992,"B":7,"F":1e+21}',
    ]
    for (const text of roundTrips) {
      const target = new Numbers()
      expect(Unmarshal($.stringToBytes(text), target)).toBeNull()
      const [out, err] = Marshal(target)
      expect([$.bytesToString(out), err]).toEqual([text, null])
    }

    // A number that does not fit leaves the field as it was.
    for (const [field, literal] of [
      ['I', '9223372036854775808'],
      ['U', '18446744073709551616'],
      ['U', '-1'],
      ['B', '256'],
      ['B', '-1'],
      ['N', '1.0'],
      ['N', '1e2'],
    ]) {
      const target = new Numbers()
      const text = `{"${field}":${literal}}`
      const err = Unmarshal($.stringToBytes(text), target)
      expect(err?.Error()).toContain(`cannot unmarshal number ${literal} into`)
      expect(target).toEqual(new Numbers())
    }
  })

  it('checks the parts of a number literal', () => {
    // Expected results are those of Go.
    const end = 'unexpected end of JSON input'
    const digit = (c: string) => `invalid character '${c}' in numeric literal`
    const after = (c: string) =>
      `invalid character '${c}' after top-level value`
    const cases: [string, unknown][] = [
      ['-', end],
      ['1.', end],
      ['1e', end],
      ['1e+', end],
      ['-x', digit('x')],
      ['1.x', digit('x')],
      ['1E-x', digit('x')],
      ['01', after('1')],
      ['1.5e3x', after('x')],
      ['-0', null],
      ['-0.0e-0', null],
      ['1E+05', null],
    ]
    for (const [text, want] of cases) {
      const target = $.varRef<unknown>(null)
      const err = Unmarshal($.stringToBytes(text), target)
      expect([text, err && err.Error()]).toEqual([text, want])
      expect(Valid($.stringToBytes(text))).toBe(want === null)
    }
  })

  it('decodes one value per Decode and buffers the rest of the stream', () => {
    const decoder = NewDecoder(bytes.NewBufferString('1 2')!)
    const first = $.varRef<unknown>(null)
    const second = $.varRef<unknown>(null)

    expect(decoder.Decode(first)).toBeNull()
    expect(first.value).toMatchObject({ __goType: 'float64', __goValue: 1 })
    expect(decoder.Decode(second)).toBeNull()
    expect(second.value).toMatchObject({ __goType: 'float64', __goValue: 2 })
    expect(decoder.Decode($.varRef<unknown>(null))?.Error()).toBe('EOF')
  })

  it('streams delimiters and values through Token and reports More', () => {
    // Tokens from a synchronous reader are returned synchronously, with
    // delimiters and numbers boxed with their Go types.
    const token = (d: Decoder): [unknown, $.GoError] =>
      d.Token() as [unknown, $.GoError]
    const unbox = (t: unknown): unknown =>
      $.isNamedValueBox(t) ? t.__goValue : t
    const goType = (t: unknown): string | undefined =>
      $.isNamedValueBox(t) ? t.__goType : undefined

    const tokens = NewDecoder(bytes.NewBufferString('[1]')!)
    const open = token(tokens)
    expect([unbox(open[0]), open[1]]).toEqual(['['.charCodeAt(0), null])
    expect(goType(open[0])).toBe('json.Delim')
    const one = token(tokens)
    expect([unbox(one[0]), one[1]]).toEqual([1, null])
    expect(goType(one[0])).toBe('float64')
    const close = token(tokens)
    expect([unbox(close[0]), close[1]]).toEqual([']'.charCodeAt(0), null])
    expect(token(tokens)[1]?.Error()).toBe('EOF')

    const more = NewDecoder(bytes.NewBufferString('[1,2]')!)
    more.Token() // consume [
    expect(more.More()).toBe(true)
    more.Token() // 1
    expect(more.More()).toBe(true)
    more.Token() // 2
    expect(more.More()).toBe(false)
  })

  it('reads values from an asynchronous reader in chunks', async () => {
    const chunks = ['{"name":"Da', 'na","age":2', '8} ']
    let reads = 0
    const reader = {
      Read: async (p: $.Bytes): Promise<[number, $.GoError]> => {
        reads++
        const chunk = chunks.shift()
        if (chunk === undefined) {
          return [0, io.EOF]
        }
        const data = $.stringToBytes(chunk)
        const n = $.copy(p, data)
        return [n, null]
      },
    }
    const decoder = NewDecoder(reader)
    const target = $.varRef(new Person())
    expect(await decoder.Decode(target)).toBeNull()
    expect(target.value.Name).toBe('Dana')
    expect(target.value.Age).toBe(28)
    expect(await decoder.Decode(target)).toBe(io.EOF)
    expect(reads).toBe(4)
  })

  it('returns a complete value without waiting for more input', async () => {
    // The reader sends one object, then blocks forever, as an idle stream does.
    let sent = false
    const reader = {
      Read: (p: $.Bytes): Promise<[number, $.GoError]> => {
        if (sent) {
          return new Promise(() => {})
        }
        sent = true
        return Promise.resolve([$.copy(p, $.stringToBytes('{"age":3}')), null])
      },
    }
    const target = $.varRef(new Person())
    expect(await NewDecoder(reader).Decode(target)).toBeNull()
    expect(target.value.Age).toBe(3)
  })

  it('reads a large value in small chunks in linear time', async () => {
    // Each read gives 1 KiB of a 4 MiB string in an array; parsing the
    // value again after each read would take minutes.
    const text = '["' + 'ab\\"'.repeat(1 << 20) + '"]'
    const data = $.stringToBytes(text)
    let off = 0
    let reads = 0
    const reader = {
      Read: async (p: $.Bytes): Promise<[number, $.GoError]> => {
        reads++
        if (off >= $.len(data)) {
          return [0, io.EOF]
        }
        const n = $.copy(
          p,
          $.goSlice(data, off, Math.min(off + 1024, $.len(data))),
        )
        off += n
        return [n, null]
      },
    }
    const target = $.varRef<unknown>(null)
    const start = performance.now()
    expect(await NewDecoder(reader).Decode(target)).toBeNull()
    expect(performance.now() - start).toBeLessThan(2000)
    expect((target.value as unknown[])[0]).toBe('ab"'.repeat(1 << 20))
    expect(reads).toBe(Math.ceil($.len(data) / 1024))
  })

  it('finds the end of a value across escapes split between reads', async () => {
    // The escaped quote is split between two reads, and then the reader
    // blocks forever, so the value must end where it does.
    const chunks = ['["a\\', '"b"]']
    const reader = {
      Read: (p: $.Bytes): Promise<[number, $.GoError]> => {
        const chunk = chunks.shift()
        if (chunk === undefined) {
          return new Promise(() => {})
        }
        return Promise.resolve([$.copy(p, $.stringToBytes(chunk)), null])
      },
    }
    const target = $.varRef<unknown>(null)
    expect(await NewDecoder(reader).Decode(target)).toBeNull()
    expect(target.value).toEqual(['a"b'])
  })

  it('reports a syntax error in a value that has not ended', async () => {
    // The reader blocks forever after the malformed start of an array.
    let sent = false
    const reader = {
      Read: (p: $.Bytes): Promise<[number, $.GoError]> => {
        if (sent) {
          return new Promise(() => {})
        }
        sent = true
        return Promise.resolve([$.copy(p, $.stringToBytes('[1,x,')), null])
      },
    }
    const err = await NewDecoder(reader).Decode($.varRef<unknown>(null))
    expect(err).toBeInstanceOf(JSONSyntaxError)
  })

  it('marshals a RawMessage field without normalizing its token spelling', () => {
    class RawHolder {
      public R = $.stringToBytes('1e+00')

      static __typeInfo = $.registerStructType(
        'test.RawHolder',
        new RawHolder(),
        [],
        RawHolder,
        [{ name: 'R', key: 'R', type: 'json.RawMessage', tag: 'json:"r"' }],
      )
    }

    const [data, err] = Marshal(new RawHolder())
    expect(err).toBeNull()
    expect($.bytesToString(data)).toBe('{"r":1e+00}')
  })

  it('decodes from readers and exposes raw message and number helpers', () => {
    const reader = bytes.NewBufferString('{"name":"Dana","age":28}')!
    const decoder = NewDecoder(reader)
    const target = $.varRef(new Person())

    expect(decoder.Decode(target)).toBeNull()
    expect(target.value.Name).toBe('Dana')
    expect(target.value.Age).toBe(28)
    expect(decoder.InputOffset()).toBeGreaterThan(0n)

    const raw = $.stringToBytes('{"raw":true}')
    const [marshaled, marshalErr] = RawMessage_MarshalJSON(raw)
    expect(marshalErr).toBeNull()
    expect($.bytesToString(marshaled)).toBe('{"raw":true}')

    const rawRef = $.varRef<$.Bytes>(null)
    expect(
      RawMessage_UnmarshalJSON(rawRef, $.stringToBytes('[1,2]')),
    ).toBeNull()
    expect($.bytesToString(rawRef.value)).toBe('[1,2]')

    expect(Number_String('42')).toBe('42')
    expect(Number_Int64('42')).toEqual([42n, null])
    expect(Number_Int64('9007199254740993')).toEqual([9007199254740993n, null])
    expect(Number_Float64('3.5')).toEqual([3.5, null])
    expect(Number.isNaN(Number_Float64('NaN')[0])).toBe(true)
    expect(Number_Float64('-Inf')).toEqual([-Infinity, null])
    expect(Number_Float64('1x')[1]?.Error()).toContain('invalid syntax')
    expect(Number_Float64('1e999')[1]?.Error()).toContain('value out of range')
    expect(Number_Int64('9223372036854775808')).toEqual([
      9223372036854775807n,
      expect.objectContaining({
        Error: expect.any(Function),
      }),
    ])
    expect(Number_Int64('9223372036854775808')[1]?.Error()).toContain(
      'value out of range',
    )
  })

  it('marshals and unmarshals Number through jsontext', () => {
    // MarshalJSONTo writes the literal, and 0 for an empty Number.
    const written: string[] = []
    const enc = {
      WriteValue(value: $.Bytes): $.GoError {
        written.push($.bytesToString(value))
        return null
      },
    }
    expect(Number_MarshalJSONTo('12.5', enc)).toBeNull()
    expect(Number_MarshalJSONTo('', enc)).toBeNull()
    expect(written).toEqual(['12.5', '0'])
    expect(Number_MarshalJSONTo('1x', enc)?.Error()).toContain('invalid syntax')

    // UnmarshalJSONFrom reads a literal, a quoted number, or null.
    const decode = (text: string) => {
      const n = $.varRef('7')
      const err = Number_UnmarshalJSONFrom(n, {
        ReadValue: (): [$.Bytes, $.GoError] => [$.stringToBytes(text), null],
      })
      return [n.value, err?.Error() ?? null]
    }
    expect(decode('-3e2')).toEqual(['-3e2', null])
    expect(decode('"42"')).toEqual(['42', null])
    expect(decode('null')).toEqual(['', null])
    expect(decode('"x"')[1]).toContain('invalid syntax')
    expect(decode('true')[1]).toContain('json.Number')
  })

  it('applies decoder UseNumber and DisallowUnknownFields options', () => {
    const numberReader = bytes.NewBufferString('{"n":12}')!
    const numberDecoder = NewDecoder(numberReader)
    numberDecoder.UseNumber()
    const numberTarget = $.varRef<Map<string, unknown> | null>(null)

    expect(numberDecoder.Decode(numberTarget)).toBeNull()
    expect(numberTarget.value?.get('n')).toMatchObject({
      __goType: 'json.Number',
      __goValue: '12',
    })

    const strictReader = bytes.NewBufferString('{"name":"Ada","extra":true}')!
    const strictDecoder = NewDecoder(strictReader)
    strictDecoder.DisallowUnknownFields()
    const strictTarget = $.varRef(new Person())

    expect(strictDecoder.Decode(strictTarget)?.Error()).toBe(
      'json: unknown field "extra"',
    )
  })

  it('encodes and decodes float map keys as Go 1.27 does', () => {
    // Go 1.27 builds encoding/json on encoding/json/v2, which takes a float
    // key and writes its number text.
    const f64 = new Map<number, number>([
      [1, 2],
      [1.5, 3],
      [-2.25, 4],
    ])
    const [encoded, err] = Marshal(
      $.interfaceValue(
        f64,
        'map[float64]int',
        $.mapType($.basicType('float64'), $.basicType('int')),
      ),
    )
    expect(err).toBeNull()
    expect($.bytesToString(encoded)).toBe('{"-2.25":4,"1":2,"1.5":3}')

    const f32 = $.interfaceValue(
      new Map<number, number>([
        [1.5, 1],
        [1 / 3, 2],
      ]),
      'map[float32]int',
      $.mapType($.basicType('float32'), $.basicType('int')),
    )
    expect($.bytesToString(Marshal(f32)[0])).toBe('{"0.33333334":2,"1.5":1}')

    // A float key in an interface is not a name.
    const boxed = $.interfaceValue(
      new Map<unknown, number>([[1.5, 1]]),
      'map[any]int',
      $.mapType(
        { kind: $.TypeKind.Interface, methods: [] } as $.TypeInfo,
        $.basicType('int'),
      ),
    )
    const [, boxedErr] = Marshal(boxed)
    expect(boxedErr?.Error()).toContain(
      'unsupported value: jsontext: object member name must be a string',
    )

    // Decoding reads number text, and NaN and Inf by name.
    const targetType = $.mapType($.basicType('float64'), $.basicType('int'))
    const target = $.varRef<Map<number, number> | null>(null)
    const boxedTarget = $.interfaceValue(
      target,
      '*map[float64]int',
      $.pointerType(targetType),
    )
    expect(
      Unmarshal(
        $.stringToBytes('{"1.5":2,"-2":3,"1e2":4,"NaN":5}'),
        boxedTarget,
      ),
    ).toBeNull()
    const decoded = target.value!
    expect(decoded.get(1.5)).toBe(2)
    expect(decoded.get(-2)).toBe(3)
    expect(decoded.get(100)).toBe(4)
    expect(Number.isNaN([...decoded.keys()].find((k) => Number.isNaN(k)))).toBe(
      true,
    )

    const badTarget = $.varRef<Map<number, number> | null>(null)
    expect(
      Unmarshal(
        $.stringToBytes('{"x":2}'),
        $.interfaceValue(
          badTarget,
          '*map[float64]int',
          $.pointerType(targetType),
        ),
      )?.Error(),
    ).toContain('cannot unmarshal number x')
  })
})
