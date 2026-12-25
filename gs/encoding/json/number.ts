import * as $ from '@goscript/builtin/index.js'
import { ParseFloat, ParseInt } from '@goscript/strconv/index.js'

import { quote } from './scan.js'

export type RawMessage = $.Bytes
export type Number = string
export type Token = unknown
export type Delim = number

// Delim_String returns the delimiter character, as Delim.String does in Go.
export function Delim_String(d: Delim): string {
  return String.fromCharCode(d)
}

$.registerTextMethod('json.Delim', 'String', Delim_String)

// delimToken returns d as a Token holding a Delim, boxed with its Go type
// as compiled code boxes a named type in an interface, so that type switches
// and assertions on the token distinguish it from a number.
export function delimToken(d: Delim): Token {
  return $.namedValueInterfaceValue<Token>(
    d,
    'json.Delim',
    { String: Delim_String },
    $.basicType('int32', 'json.Delim'),
    [$.methodSignature('String', [], [$.basicType('string')])],
  )
}

// numberBox returns the json.Number for a number literal decoded with
// UseNumber, boxed as compiled code boxes a json.Number in an interface, so
// that it is not mistaken for a string.
export function numberBox(literal: string): unknown {
  return $.namedValueInterfaceValue(
    literal,
    'json.Number',
    {
      Float64: Number_Float64,
      Int64: Number_Int64,
      String: Number_String,
    },
    $.basicType('string', 'json.Number'),
  )
}

export function RawMessage_MarshalJSON(
  m: RawMessage,
): [$.Slice<number>, $.GoError] {
  if (m === null) {
    return [$.stringToBytes('null'), null]
  }
  const out = $.makeSlice<number>($.len(m), undefined, 'byte')
  $.copy(out, m)
  return [out, null]
}

export function RawMessage_UnmarshalJSON(
  m: $.VarRef<RawMessage> | RawMessage | null,
  data: $.Slice<number>,
): $.GoError {
  const out = $.makeSlice<number>($.len(data), undefined, 'byte')
  $.copy(out, data)
  if ($.isVarRef(m)) {
    m.value = out
  }
  return null
}

export function Number_Float64(n: Number): [number, $.GoError] {
  return ParseFloat(n, 64)
}

export function Number_Int64(n: Number): [bigint, $.GoError] {
  return ParseInt(n, 10, 64)
}

export function Number_String(n: Number): string {
  return n
}

$.registerTextMethod('json.Number', 'String', Number_String)

// jsonv2Encoder and jsonv2Decoder are the parts of jsontext.Encoder and
// jsontext.Decoder used by the jsonv2 methods of Number, which the
// jsontext override does not otherwise provide.
interface jsonv2Encoder {
  WriteValue(value: $.Bytes): $.GoError
}

interface jsonv2Decoder {
  ReadValue(): [$.Bytes, $.GoError]
}

// numberPattern matches a JSON number literal.
export const numberPattern = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/

// Number_MarshalJSONTo implements jsonv2.MarshalerTo, writing the number,
// or 0 if it is empty. Numbers are not stringified, since the encoder
// options are not available.
export function Number_MarshalJSONTo(
  n: Number,
  enc: jsonv2Encoder | $.VarRef<jsonv2Encoder> | null,
): $.GoError {
  const text = n === '' ? '0' : n
  if (!numberPattern.test(text)) {
    return $.newError(
      `cannot parse ${quote(text, false)} as JSON number: invalid syntax`,
    )
  }
  return $.pointerValue(enc).WriteValue($.stringToBytes(text))
}

// Number_UnmarshalJSONFrom implements jsonv2.UnmarshalerFrom, reading a
// JSON number, a string containing one, or null, which empties n.
export function Number_UnmarshalJSONFrom(
  n: $.VarRef<Number> | Number | null,
  dec: jsonv2Decoder | $.VarRef<jsonv2Decoder> | null,
): $.GoError {
  // Read the next whole value.
  const [value, err] = $.pointerValue(dec).ReadValue()
  if (err !== null) {
    return err
  }

  // Take the number from a literal or a quoted string.
  const text = $.bytesToString(value)
  let result: string
  if (text === 'null') {
    result = ''
  } else if (text.startsWith('"')) {
    result = JSON.parse(text) as string
    if (!numberPattern.test(result)) {
      return $.newError(
        'json: cannot unmarshal JSON string into Go json.Number: invalid syntax',
      )
    }
  } else if (numberPattern.test(text)) {
    result = text
  } else {
    return $.newError('json: cannot unmarshal into Go json.Number')
  }

  // Store it through the pointer receiver.
  if ($.isVarRef(n)) {
    n.value = result
  }
  return null
}
