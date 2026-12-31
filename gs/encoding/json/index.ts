import * as $ from '@goscript/builtin/index.js'
import type * as bytes from '@goscript/bytes/index.js'

import { unmarshal } from './decode.js'
import { marshal } from './encode.js'
import { goError } from './errors.js'
import {
  checkValid,
  compact,
  escapeHTML,
  indent as indentText,
} from './scan.js'

export {
  InvalidUTF8Error,
  InvalidUnmarshalError,
  MarshalerError,
  SyntaxError,
  UnmarshalFieldError,
  UnmarshalTypeError,
  UnsupportedTypeError,
  UnsupportedValueError,
} from './errors.js'
export {
  Delim_String,
  Number_Float64,
  Number_Int64,
  Number_MarshalJSONTo,
  Number_String,
  Number_UnmarshalJSONFrom,
  RawMessage_MarshalJSON,
  RawMessage_UnmarshalJSON,
} from './number.js'
export type { Delim, Number, RawMessage, Token } from './number.js'
export { Decoder, Encoder, NewDecoder, NewEncoder } from './stream.js'

export interface Marshaler {
  MarshalJSON(): [$.Slice<number>, $.GoError]
}

export interface Unmarshaler {
  UnmarshalJSON(data: $.Slice<number>): $.GoError
}

const bytesType = $.sliceType($.basicType('uint8'))

$.registerInterfaceType('json.Marshaler', null, [
  $.methodSignature('MarshalJSON', [], [bytesType, 'error']),
])

$.registerInterfaceType('json.Unmarshaler', null, [
  $.methodSignature('UnmarshalJSON', [['data', bytesType]], ['error']),
])

export function Marshal(v: unknown): [$.Slice<number>, $.GoError] {
  return MarshalIndent(v, '', '')
}

// MarshalIndent returns a promise if a MarshalJSON method suspends: the
// compiler awaits it in a program with an async MarshalJSON method (see
// asyncWhenMethods in meta.json).
export function MarshalIndent(
  v: unknown,
  prefix: string,
  indent: string,
): [$.Slice<number>, $.GoError] {
  const finish = ([text, err]: [string, $.GoError]): [
    $.Slice<number>,
    $.GoError,
  ] => {
    if (err !== null) {
      return [null, err]
    }
    if (prefix !== '' || indent !== '') {
      text = indentText(text, prefix, indent)
    }
    return [$.stringToBytes(text), null]
  }
  const result = marshal(v, true)
  return result instanceof Promise ?
      $.awaitedResult(result.then(finish))
    : finish(result)
}

export function Unmarshal(data: $.Slice<number>, v: unknown): $.GoError {
  return unmarshal($.bytesToString(data), v)
}

export function Valid(data: $.Slice<number>): boolean {
  return syntaxError($.bytesToString(data)) === null
}

// syntaxError returns what is wrong with JSON text, if anything.
function syntaxError(text: string): $.GoError {
  try {
    checkValid(text)
    return null
  } catch (err) {
    return goError(err)
  }
}

type Buffer = bytes.Buffer | $.VarRef<bytes.Buffer> | null

export function Compact(dst: Buffer, src: $.Slice<number>): $.GoError {
  return rewrite(dst, src, compact)
}

export function Indent(
  dst: Buffer,
  src: $.Slice<number>,
  prefix: string,
  indent: string,
): $.GoError {
  // Go keeps the space after the value.
  return rewrite(
    dst,
    src,
    (text) => indentText(text, prefix, indent) + /[ \t\r\n]*$/.exec(text)![0],
  )
}

// rewrite writes JSON text to dst as fn returns it.
function rewrite(
  dst: Buffer,
  src: $.Slice<number>,
  fn: (text: string) => string,
): $.GoError {
  const text = $.bytesToString(src)
  try {
    checkValid(text, 'after array value')
  } catch (err) {
    return goError(err)
  }
  $.pointerValue(dst).Write($.stringToBytes(fn(text)))
  return null
}

export function HTMLEscape(dst: Buffer, src: $.Slice<number>): void {
  const escaped = escapeHTML($.bytesToString(src))
  $.pointerValue(dst).Write($.stringToBytes(escaped))
}
