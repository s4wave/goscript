import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as io from '@goscript/io/index.js'

import {
  InvalidUnmarshalError,
  type Marshaler,
  MarshalerError,
  type Number,
  PendingMarshal,
  RawJSON,
  SyntaxError,
  type Token,
  UnmarshalTypeError,
  type Unmarshaler,
  UnsupportedValueError,
  anonymousStructFields,
  anonymousStructValueFields,
  hasEmbeddedField,
  base64Decode,
  base64Encode,
  type decodeOptions,
  decodedJSONText,
  delimToken,
  encodeJSON,
  escapeHTMLString,
  type fieldMetadata,
  goError,
  goTypeDescriptor,
  indentJSON,
  isAnonymousStructType,
  isByteSliceTypeInfo,
  isNumberBox,
  isPlainObject,
  isRawMessageType,
  isStructValue,
  jsonFieldName,
  jsonOmitEmpty,
  jsonSyntaxError,
  jsonTagValue,
  numberValue,
  scanJSONValue,
  skipJSONWhitespace,
  stripJSONWhitespace,
  structFields,
  unmarshalTargetGoType,
  valueEnd,
  valueToken,
  marshalerResult,
  encodeMapKey,
  decodeMapKey,
  unmarshalText,
  type Assign,
  decoderReadSize,
  hasTextMethod,
  needMore,
  pendingState,
  resolvePendingMarshals,
  resolveTypeInfo,
} from './codec.js'
export {
  RawMessage_MarshalJSON,
  RawMessage_UnmarshalJSON,
  Number_Float64,
  Number_Int64,
  Number_String,
  Number_MarshalJSONTo,
  Number_UnmarshalJSONFrom,
  Delim_String,
  InvalidUTF8Error,
  InvalidUnmarshalError,
  MarshalerError,
  SyntaxError,
  UnmarshalFieldError,
  UnmarshalTypeError,
  UnsupportedTypeError,
  UnsupportedValueError,
} from './codec.js'
export type {
  Delim,
  Marshaler,
  Number,
  RawMessage,
  Token,
  Unmarshaler,
} from './codec.js'

export class Decoder {
  private disallowUnknownFields = false
  private inputOffset = 0
  private useNumber = false

  // buf holds the input read so far; pos is the index of the next unread
  // character, so successive Decode/Token calls consume one value at a time and
  // leave the remainder buffered, like Go's streaming Decoder. Input is read in
  // bounded chunks only as needed to complete the next value.
  private buf = ''
  private pos = 0
  private eof = false
  private readErr: $.GoError = null
  private chunk = $.makeSlice<number>(decoderReadSize, undefined, 'byte')

  // end searches each read for the end of the composite value or string at
  // pos, so that the value is not parsed again after each read.
  private end = new valueEnd()

  public constructor(private readonly reader: io.Reader) {}

  // readChunk reads the next chunk of input into buf. It returns a Promise
  // when the reader is asynchronous.
  private readChunk(): io.Awaitable<void> {
    return io.mapResult(this.reader.Read(this.chunk), ([n, err]) => {
      // The buffer holds the bytes read as a Go string.
      if (n > 0) {
        const text = $.bytesToString($.goSlice(this.chunk, 0, n))
        this.buf += text
        this.end.feed(text)
      }

      // Any error ends the input; only io.EOF is not reported.
      if (err !== null) {
        this.eof = true
        if (err !== io.EOF) {
          this.readErr = err
        }
      }
    })
  }

  // run calls step, reading more input while it returns needMore, so the
  // result is synchronous for a synchronous reader. While the value at pos
  // has not ended, run reads more without calling step, which would make the
  // buffer one string again.
  private run<T>(step: () => T | typeof needMore): io.Awaitable<T> {
    while (true) {
      if (this.eof || !this.end.waiting()) {
        const result = step()
        if (result !== needMore) {
          return result
        }
      }
      const read = this.readChunk()
      if (io.isAsync(read)) {
        return Promise.resolve(read).then(() => this.run(step))
      }
    }
  }

  // scanValue scans the value at pos, returning needMore if the input so
  // far may end before the value does.
  private scanValue(): [unknown, number] | typeof needMore {
    // The search for the end of the value starts with its first parse.
    this.end.parse(this.buf, this.pos)
    try {
      // Only a number that reaches the end of the input may continue.
      const [value, end] = scanJSONValue(this.buf, this.pos, this.useNumber)
      if (
        !this.eof &&
        end >= this.buf.length &&
        /[-\d]/.test(this.buf[this.pos])
      ) {
        return needMore
      }
      return [value, end]
    } catch (err) {
      // An error at the end of the input may be a value that continues.
      if (
        !this.eof &&
        err instanceof SyntaxError &&
        Number(err.Offset) >= this.buf.length
      ) {
        return needMore
      }
      this.end.stop()
      throw err
    }
  }

  // consume advances past the scanned input up to end.
  private consume(end: number): void {
    this.end.stop()
    this.pos = end
    this.inputOffset = end
  }

  public Decode(v: unknown): io.Awaitable<$.GoError> {
    return this.run(() => {
      // Find the next value, reading until it is complete.
      this.pos = skipJSONWhitespace(this.buf, this.pos)
      if (this.pos >= this.buf.length) {
        return this.eof ? (this.readErr ?? io.EOF) : needMore
      }
      let scanned: ReturnType<Decoder['scanValue']>
      try {
        scanned = this.scanValue()
      } catch (err) {
        return goError(err)
      }
      if (scanned === needMore) {
        return needMore
      }

      // Consume the value and decode it into v, which assigns the value
      // parsed by the scan, unless an UnmarshalJSON method takes the bytes.
      const raw = $.stringToBytes(this.buf.slice(this.pos, scanned[1]))
      this.consume(scanned[1])
      const opts = {
        disallowUnknownFields: this.disallowUnknownFields,
        useNumber: this.useNumber,
      }
      return decode(raw, v, opts, scanned)
    })
  }

  // Buffered returns the data remaining in the Decoder's buffer, without
  // reading more input, as in Go.
  public Buffered(): io.Reader {
    return bytes.NewBufferString(this.buf.slice(this.pos))!
  }

  public DisallowUnknownFields(): void {
    this.disallowUnknownFields = true
  }

  public InputOffset(): bigint {
    return BigInt(this.inputOffset)
  }

  public More(): io.Awaitable<boolean> {
    return this.run(() => {
      const next = skipJSONWhitespace(this.buf, this.pos)
      if (next >= this.buf.length) {
        return this.eof ? false : needMore
      }
      const c = this.buf[next]
      return c !== ']' && c !== '}'
    })
  }

  public Token(): io.Awaitable<[Token, $.GoError]> {
    return this.run((): [Token, $.GoError] | typeof needMore => {
      // Object and array separators are implicit in Go's token stream, so
      // skip them.
      let cursor = skipJSONWhitespace(this.buf, this.pos)
      while (this.buf[cursor] === ',' || this.buf[cursor] === ':') {
        cursor = skipJSONWhitespace(this.buf, cursor + 1)
      }
      if (cursor >= this.buf.length) {
        if (!this.eof) {
          return needMore
        }
        this.pos = cursor
        return [null, this.readErr ?? io.EOF]
      }

      // A delimiter is a token by itself.
      this.pos = cursor
      const c = this.buf[cursor]
      if (c === '{' || c === '[' || c === '}' || c === ']') {
        this.consume(cursor + 1)
        return [delimToken(c.charCodeAt(0)), null]
      }

      // Otherwise the token is the next literal value, boxed as Go boxes it.
      let scanned: ReturnType<Decoder['scanValue']>
      try {
        scanned = this.scanValue()
      } catch (err) {
        return [null, goError(err)]
      }
      if (scanned === needMore) {
        return needMore
      }
      const [value, end] = scanned
      this.consume(end)
      return [c === '"' ? value : valueToken(value, this.useNumber), null]
    })
  }

  public UseNumber(): void {
    this.useNumber = true
  }
}

export class Encoder {
  private escapeHTML = true
  private indent = ''
  private prefix = ''

  public constructor(private readonly writer: io.Writer) {}

  // Encode supports a MarshalJSON that suspends, unlike Marshal, because
  // Encode is itself async (see meta.json): such marshalers are awaited
  // before the value is encoded.
  public Encode(v: unknown): io.Awaitable<$.GoError> {
    // Prepare the value, collecting each MarshalJSON that suspends.
    const pending: PendingMarshal[] = []
    let prepared: unknown
    try {
      prepared = prepareMarshal(v, pending)
    } catch (err) {
      return goError(err)
    }
    if (pending.length === 0) {
      return this.write(prepared)
    }

    return (async () => {
      const err = await resolvePendingMarshals(pending)
      if (err !== null) {
        return err
      }
      return await this.write(prepared)
    })()
  }

  private write(prepared: unknown): io.Awaitable<$.GoError> {
    const [data, err] = encodeBytes(
      prepared,
      this.prefix,
      this.indent,
      this.escapeHTML,
    )
    if (err !== null) {
      return err
    }

    const out = $.stringToBytes($.bytesToString(data) + '\n')
    return io.mapResult(this.writer.Write(out), ([n, writeErr]) => {
      if (writeErr !== null) return writeErr
      return n !== $.len(out) ? io.ErrShortWrite : null
    })
  }

  public SetEscapeHTML(on: boolean): void {
    this.escapeHTML = on
  }

  public SetIndent(prefix: string, indent: string): void {
    this.prefix = prefix
    this.indent = indent
  }
}

export function NewDecoder(r: io.Reader): Decoder {
  return new Decoder(r)
}

export function NewEncoder(w: io.Writer): Encoder {
  return new Encoder(w)
}

$.registerInterfaceType('json.Marshaler', null, [
  {
    name: 'MarshalJSON',
    args: [],
    returns: [
      {
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
      { type: 'GoError' },
    ],
  },
])

$.registerInterfaceType('json.Unmarshaler', null, [
  {
    name: 'UnmarshalJSON',
    args: [
      {
        name: 'data',
        type: {
          kind: $.TypeKind.Slice,
          elemType: { kind: $.TypeKind.Basic, name: 'uint8' },
        },
      },
    ],
    returns: [{ type: 'GoError' }],
  },
])

// callUnmarshalJSON calls a decode target's UnmarshalJSON, throwing its
// error, and records the result when the call suspends. Once one call has
// suspended, the later ones run after it, in order, as they do in Go, since
// an UnmarshalJSON may change the values that a later one decodes into.
function callUnmarshalJSON(
  unmarshaler: Unmarshaler,
  data: $.Slice<number>,
): void {
  // A call behind a pending one waits for it, so the unmarshalers run in order.
  const previous = pendingState.unmarshals.at(-1)
  if (previous !== undefined) {
    pendingState.unmarshals.push(
      previous.then((err) =>
        err !== null ? err : unmarshaler.UnmarshalJSON(data),
      ),
    )
    return
  }

  // A call that suspends is awaited by Unmarshal.
  const err: $.MaybePromise<$.GoError> = unmarshaler.UnmarshalJSON(data)
  if (err instanceof Promise) {
    pendingState.unmarshals.push(err)
    return
  }
  if (err !== null) {
    throw err
  }
}

// prepareMarshal prepares v for encoding like marshalValue, adding a
// PendingMarshal to pending for each MarshalJSON that suspends.
function prepareMarshal(v: unknown, pending: PendingMarshal[]): unknown {
  const outer = pendingState.marshals
  pendingState.marshals = pending
  try {
    return marshalValue(v)
  } finally {
    pendingState.marshals = outer
  }
}

export function Marshal(v: unknown): [$.Slice<number>, $.GoError] {
  return marshalBytes(v, '', '', true)
}

// marshalBytes encodes v. When a MarshalJSON suspends, it returns a Promise
// of the result instead: the compiler awaits Marshal and MarshalIndent in a
// program with an async MarshalJSON method (see asyncWhenMethods in
// meta.json).
function marshalBytes(
  v: unknown,
  prefix: string,
  indent: string,
  escapeHTML: boolean,
): [$.Slice<number>, $.GoError] {
  // Prepare the value, collecting the MarshalJSON calls that suspend.
  const pending: PendingMarshal[] = []
  let prepared: unknown
  try {
    prepared = prepareMarshal(v, pending)
  } catch (err) {
    return [null, goError(err)]
  }

  // Encode now unless a marshaler suspended.
  if (pending.length === 0) {
    return encodeBytes(prepared, prefix, indent, escapeHTML)
  }
  return $.awaitedResult(
    (async (): Promise<[$.Slice<number>, $.GoError]> => {
      const err = await resolvePendingMarshals(pending)
      if (err !== null) {
        return [null, err]
      }
      return encodeBytes(prepared, prefix, indent, escapeHTML)
    })(),
  )
}

// encodeBytes encodes a value prepared by marshalValue.
function encodeBytes(
  prepared: unknown,
  prefix: string,
  indent: string,
  escapeHTML: boolean,
): [$.Slice<number>, $.GoError] {
  try {
    let text = encodeJSON(prepared)
    if (escapeHTML) {
      text = escapeHTMLString(text)
    }
    if (indent !== '' || prefix !== '') {
      text = indentJSON(text, prefix, indent)
    }
    return [$.stringToBytes(text), null]
  } catch (err) {
    return [null, goError(err)]
  }
}

export function Compact(
  dst: bytes.Buffer | $.VarRef<bytes.Buffer>,
  src: $.Slice<number>,
): $.GoError {
  try {
    const source = $.bytesToString(src)
    JSON.parse(source) // validate; Go's Compact rejects malformed input
    const text = stripJSONWhitespace(source)
    const [, err] = $.pointerValue<bytes.Buffer>(dst).Write(
      $.stringToBytes(text),
    )
    return err
  } catch (err) {
    return goError(err)
  }
}

export function HTMLEscape(
  dst: bytes.Buffer | $.VarRef<bytes.Buffer>,
  src: $.Slice<number>,
): void {
  const escaped = $.bytesToString(src).replace(/[<>&\u2028\u2029]/g, (char) => {
    switch (char) {
      case '<':
        return '\\u003c'
      case '>':
        return '\\u003e'
      case '&':
        return '\\u0026'
      case '\u2028':
        return '\\u2028'
      case '\u2029':
        return '\\u2029'
      default:
        return char
    }
  })
  $.pointerValue<bytes.Buffer>(dst).Write($.stringToBytes(escaped))
}

export function Indent(
  dst: bytes.Buffer | $.VarRef<bytes.Buffer>,
  src: $.Slice<number>,
  prefix: string,
  indent: string,
): $.GoError {
  try {
    const source = $.bytesToString(src)
    JSON.parse(source) // validate; Go's Indent rejects malformed input
    const compact = stripJSONWhitespace(source)
    // Go's Indent copies trailing whitespace after the value verbatim.
    const trailing = source.slice(source.trimEnd().length)
    const text = indentJSON(compact, prefix, indent) + trailing
    const [, err] = $.pointerValue<bytes.Buffer>(dst).Write(
      $.stringToBytes(text),
    )
    return err
  } catch (err) {
    return goError(err)
  }
}

export function MarshalIndent(
  v: unknown,
  prefix: string,
  indent: string,
): [$.Slice<number>, $.GoError] {
  return marshalBytes(v, prefix, indent, true)
}

export function Unmarshal(data: $.Slice<number>, v: unknown): $.GoError {
  return decode(data, v, {})
}

// decode decodes data into v. When an UnmarshalJSON suspends, it returns a
// Promise of the error instead: the compiler awaits Unmarshal in a program
// with an async UnmarshalJSON method (see asyncWhenMethods in meta.json), and
// Decoder.Decode is async. The value parsed from data may be given as the
// first element of parsed, so that data is not parsed again.
function decode(
  data: $.Slice<number>,
  v: unknown,
  opts: decodeOptions,
  parsed: [unknown, ...unknown[]] | null = null,
): $.GoError {
  // Assign the decoded value, collecting the UnmarshalJSON calls that suspend.
  const pending: Promise<$.GoError>[] = []
  const outer = pendingState.unmarshals
  pendingState.unmarshals = pending
  try {
    v = unwrapPointerBox(v)
    if (!validUnmarshalTarget(v)) {
      return $.toGoError(new InvalidUnmarshalError())
    }
    const unmarshaler = unmarshalJSONTarget(v)
    opts.typeError = undefined
    if (unmarshaler !== null) {
      callUnmarshalJSON(unmarshaler, data)
    } else {
      const value = parsed !== null ? parsed[0] : parseJSON(data, opts)
      assignDecodedValue(v, value, opts)
    }
    if (opts.typeError !== undefined && pending.length === 0) {
      throw opts.typeError
    }
  } catch (err) {
    return goError(err)
  } finally {
    pendingState.unmarshals = outer
  }

  // Await every suspended unmarshaler together, so that none is left with an
  // unobserved rejection, and report the first error.
  if (pending.length === 0) {
    return null
  }
  return $.awaitedResult(
    (async (): Promise<$.GoError> => {
      const errs = await Promise.all(pending)
      return errs.find((err) => err !== null) ?? null
    })(),
  )
}

export function Valid(data: $.Slice<number>): boolean {
  try {
    JSON.parse($.bytesToString(data))
    return true
  } catch {
    return false
  }
}

// textUnmarshalerElemInfo returns the type information of the named basic
// type that a pointer target points to, when it implements
// encoding.TextUnmarshaler, or null.
function textUnmarshalerElemInfo(target: unknown): $.TypeInfo | null {
  // The target must be a pointer.
  const pointer = $.resolveTypeInfo(
    Reflect.get(target as object, '__goTypeInfo') as $.TypeInfo | string,
  )
  if (
    pointer === undefined ||
    pointer === null ||
    !$.isPointerTypeInfo(pointer)
  ) {
    return null
  }

  // Its element must have UnmarshalText.
  const elem = $.resolveTypeInfo(pointer.elemType)
  if (elem === undefined || elem === null) {
    return null
  }
  return hasTextMethod(elem, 'UnmarshalText') ? elem : null
}

// textUnmarshalerSliceInfo returns the type information of the slice that
// a pointer target points to, when its elements are of a named basic type
// that implements encoding.TextUnmarshaler, or null.
function textUnmarshalerSliceInfo(target: unknown): $.TypeInfo | null {
  // The target must be a pointer to a slice.
  const pointer = $.resolveTypeInfo(
    Reflect.get(target as object, '__goTypeInfo') as $.TypeInfo | string,
  )
  if (!pointer || !$.isPointerTypeInfo(pointer)) {
    return null
  }
  const slice = $.resolveTypeInfo(pointer.elemType)
  if (!slice || !$.isSliceTypeInfo(slice)) {
    return null
  }

  // The elements must have UnmarshalText.
  const elem = $.resolveTypeInfo(slice.elemType)
  return elem && hasTextMethod(elem, 'UnmarshalText') ? slice : null
}

// goTypeInfoOf returns the type information that a boxed or typed value
// carries in its __goType property, or null.
function goTypeInfoOf(v: unknown): unknown {
  if (v === null || typeof v !== 'object') {
    return null
  }
  const t = Reflect.get(v, '__goType')
  return typeof t === 'string' && t !== '' ? t : null
}

// marshalValue encodes v of type typeInfo. addressable reports whether v is
// addressable in Go, as a slice element or a value reached through a pointer
// is, so that methods with pointer receivers apply to it.
function marshalValue(
  v: unknown,
  typeInfo?: unknown,
  addressable = false,
): unknown {
  // A value with MarshalJSON encodes itself, awaiting it if it suspends.
  // The type of a map or slice passed as an interface can be the spelling
  // of an unnamed type, such as map[string]json.RawMessage, which is parsed
  // for the types of its elements.
  typeInfo ??= goTypeInfoOf(v) ?? undefined
  if (
    typeof typeInfo === 'string' &&
    (typeInfo.startsWith('map[') || typeInfo.startsWith('[]')) &&
    $.getTypeByName(typeInfo) === undefined
  ) {
    typeInfo = goTypeDescriptor(typeInfo) ?? undefined
  }
  const marshaler = marshalJSONTarget(v, typeInfo, addressable)
  if (marshaler !== null) {
    const result = marshaler.MarshalJSON()
    if (result instanceof Promise) {
      const pending = new PendingMarshal(result)
      pendingState.marshals.push(pending)
      return pending
    }
    const [data, err] = result
    return marshalerResult(data, err)
  }

  // A json.RawMessage, such as an element of a map or slice, is its JSON.
  if (isRawMessageType(typeInfo)) {
    return marshalRawMessage(v)
  }

  // A pointer encodes the value it points to, which is addressable.
  if ($.isVarRef(v)) {
    return marshalValue(v.value, typeInfo, true)
  }

  // Unwrap a boxed interface{} value (a named/defined type's value, boxed by
  // the runtime as { __goType, __goValue, ... } so it can carry methods)
  // before serializing; otherwise the wrapper object itself leaks into the
  // output instead of the underlying primitive/map/slice it holds.
  if ($.isNamedValueBox(v) && !isStructValue(v)) {
    return marshalValue(
      (v as { __goValue: unknown }).__goValue,
      (v as { __goType: unknown }).__goType,
    )
  }

  // A nil value is null.
  if (v === null || v === undefined) {
    return null
  }

  // A primitive is encoded by MarshalText, if its type has one, or by its value.
  if (typeof v !== 'object' && typeof v !== 'function') {
    const textInfo = resolveTypeInfo(typeInfo)
    if (textInfo !== null && hasTextMethod(textInfo, 'MarshalText')) {
      return encodeMapKey(v, textInfo)
    }
  }
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) {
      throw new UnsupportedValueError({ Value: v, Str: String(v) })
    }
    return v
  }
  if (typeof v !== 'object') {
    return v
  }

  // A byte slice is base64 text.
  if (v instanceof Uint8Array) {
    return base64Encode(v)
  }

  // A slice, array or map encodes its elements by their types, which for a
  // slice held in a typed array are at least those of its typed array.
  const info = resolveTypeInfo(typeInfo)
  if ($.isArrayOrGoSlice(v) || $.isTypedSlice(v)) {
    const elemType =
      info !== null && ($.isSliceTypeInfo(info) || $.isArrayTypeInfo(info)) ?
        info.elemType
      : $.typedSliceHintOf(v)
    // Slice elements are addressable; array elements are when the array is.
    const elemAddressable =
      info === null || !$.isArrayTypeInfo(info) || addressable
    const items = $.isTypedSlice(v) ? Array.from(v) : v
    return items.map((el) => marshalValue(el, elemType, elemAddressable))
  }
  if (v instanceof Map) {
    const mapInfo = info !== null && $.isMapTypeInfo(info) ? info : null
    // Go sorts the keys of an encoded map by their text.
    const entries = [...v.entries()].map(
      ([key, value]) =>
        [encodeMapKey(key, mapInfo?.keyType), value] as [string, unknown],
    )
    entries.sort(([a], [b]) =>
      a < b ? -1
      : a > b ? 1
      : 0,
    )
    const out: Record<string, unknown> = {}
    for (const [key, value] of entries) {
      out[key] = marshalValue(value, mapInfo?.elemType)
    }
    return out
  }

  // An anonymous struct value stores its fields on the object itself.
  const anonymousFields =
    isStructValue(v) ? null : anonymousStructValueFields(v)
  if (!isStructValue(v) && anonymousFields === null) {
    return v
  }
  const fieldValues: Record<string, unknown> = v as Record<string, unknown>

  // Fields are addressable when the struct is or is reached via a pointer.
  const fieldsAddressable = !isStructValueType(typeInfo) || addressable

  // The fields are listed with their JSON names, and the object is built in that order.
  const out: Record<string, unknown> = {}
  // An anonymous struct with an embedded field encodes the promoted fields
  // in its place, as a named struct does.
  const fields =
    anonymousFields !== null && !anonymousFields.some((f) => f.anonymous) ?
      anonymousFields.map((field) => ({
        jsonName: jsonFieldName(field.name, field.tag),
        owner: fieldValues,
        field,
      }))
    : jsonStructFields(v as Record<string, unknown>)
  for (const { jsonName, owner, field } of fields) {
    const value = owner[field.key]
    if (jsonName === '' || value === undefined) {
      continue
    }
    if (jsonOmitEmpty(field.tag) && isEmptyValue(value, field.type)) {
      continue
    }
    out[jsonName] = marshalFieldValue(value, field.type, fieldsAddressable)
  }
  return out
}

// isEmptyValue mirrors Go encoding/json: zero numbers/strings/bools, empty
// slices/maps/arrays, and nil pointers/interfaces are "empty". Pointer and
// interface fields are only empty when the pointer/interface itself is nil;
// a non-nil pointer or interface is never empty, even when it points to or
// holds a zero value, so those field types must not be unwrapped further.
function isEmptyValue(v: unknown, fieldType?: unknown): boolean {
  if (isPointerOrInterfaceFieldType(fieldType)) {
    return v === null || v === undefined
  }
  const t = $.isVarRef(v) ? (v as $.VarRef<unknown>).value : v
  if (t === null || t === undefined) {
    return true
  }
  if (typeof t === 'number') {
    return t === 0
  }
  if (typeof t === 'bigint') {
    return t === 0n
  }
  if (typeof t === 'string') {
    return t === ''
  }
  if (typeof t === 'boolean') {
    return t === false
  }
  if ($.isArrayOrGoSlice(t) || $.isTypedSlice(t)) {
    return t.length === 0
  }
  if (t instanceof Map) {
    return t.size === 0
  }
  return false
}

function isPointerOrInterfaceFieldType(fieldType: unknown): boolean {
  if (fieldType === null || typeof fieldType !== 'object') {
    return false
  }
  const kind = Reflect.get(fieldType, 'kind')
  return kind === $.TypeKind.Pointer || kind === $.TypeKind.Interface
}

// marshalRawMessage returns the JSON of a json.RawMessage value, which is
// that JSON itself, compacted, or null for an empty or nil message.
function marshalRawMessage(value: unknown): unknown {
  const target = $.isVarRef(value) ? value.value : value
  if (target === null || target === undefined) {
    return null
  }
  const raw = $.bytesToString(target as $.Slice<number>)
  if (raw === '') {
    return null
  }
  try {
    JSON.parse(raw) // validate; preserve exact token spelling below
  } catch (err) {
    throw new MarshalerError({ Err: goError(err) })
  }
  return new RawJSON(stripJSONWhitespace(raw))
}

function marshalFieldValue(
  value: unknown,
  fieldType: unknown,
  addressable: boolean,
): unknown {
  if (isRawMessageType(fieldType)) {
    return marshalRawMessage(value)
  }
  // Go encodes a float32 with the shortest digits that round trip at 32 bits;
  // the float64 nearest those digits serializes with the same digits.
  if (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    isFloat32Type(resolveTypeInfo(fieldType))
  ) {
    return Number($.formatFloat(value, 'g', -1, 32))
  }
  return marshalValue(value, fieldType, addressable)
}

// isStructValueType reports whether typeInfo is a struct type, rather than a
// pointer to one, so that a value of it has only the value method set.
function isStructValueType(typeInfo: unknown): boolean {
  if (typeof typeInfo === 'string') {
    if (typeInfo.startsWith('*')) {
      return false
    }
    if (typeInfo.startsWith('struct{') || typeInfo.startsWith('struct {')) {
      return true
    }
  }
  const info = resolveTypeInfo(typeInfo)
  return info !== null && info.kind === $.TypeKind.Struct
}

// pointerReceiverMethod reports whether the method name of the struct type
// typeInfo is only in the method set of a pointer to the type.
function pointerReceiverMethod(typeInfo: unknown, name: string): boolean {
  const info = resolveTypeInfo(typeInfo)
  if (info === null || !$.isStructTypeInfo(info)) {
    return false
  }
  return info.methods.some(
    (method) => method.name === name && method.pointerReceiver === true,
  )
}

// marshalJSONTarget returns value as a Marshaler when its method set has
// MarshalJSON. As in Go, a struct value that is not addressable does not
// have the methods with pointer receivers, which lets such a MarshalJSON
// marshal the value it points to with the default encoding.
function marshalJSONTarget(
  value: unknown,
  typeInfo?: unknown,
  addressable = true,
): Marshaler | null {
  const target = $.isVarRef(value) ? value.value : value
  if (target === null || target === undefined) {
    return null
  }
  if (typeof target !== 'object' && typeof target !== 'function') {
    return null
  }
  const method = Reflect.get(target, 'MarshalJSON')
  if (typeof method !== 'function') {
    return null
  }
  if (
    !addressable &&
    isStructValueType(typeInfo) &&
    pointerReceiverMethod(typeInfo, 'MarshalJSON')
  ) {
    return null
  }
  return target as Marshaler
}

function unmarshalJSONTarget(value: unknown): Unmarshaler | null {
  const target = $.isVarRef(value) ? value.value : value
  if (target === null || target === undefined) {
    return null
  }
  if (typeof target !== 'object' && typeof target !== 'function') {
    return null
  }
  const method = Reflect.get(target, 'UnmarshalJSON')
  return typeof method === 'function' ? (target as Unmarshaler) : null
}

// unwrapPointerBox returns the pointer held by an interface box of a
// pointer type with methods, such as *T for a named slice or map type T,
// tagged with the box's Go type as interfaceValue tags a plain pointer.
// A box whose methods include UnmarshalJSON is kept, so that it is called.
function unwrapPointerBox(value: unknown): unknown {
  if (
    !$.isNamedValueBox(value) ||
    !$.isVarRef(value.__goValue) ||
    unmarshalJSONTarget(value) !== null
  ) {
    return value
  }
  const info = Reflect.get(value, '__goTypeInfo') as
    | $.TypeInfo
    | string
    | undefined
  return $.interfaceValue(value.__goValue, value.__goType, info)
}

function validUnmarshalTarget(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false
  }
  if ($.isVarRef(value)) {
    return true
  }
  return unmarshalJSONTarget(value) !== null || isStructValue(value)
}

function parseJSON(data: $.Slice<number>, opts: decodeOptions): unknown {
  const text = $.bytesToString(data)
  const [value, end] = scanJSONValue(text, 0, !!opts.useNumber)
  const rest = skipJSONWhitespace(text, end)
  if (rest !== text.length) {
    throw jsonSyntaxError(rest + 1, 'invalid character after top-level value')
  }
  return value
}

// storeDecodedValue stores a decoded value into target. As in Go, decoding
// an object into a non-nil map adds its entries to the existing map rather
// than replacing it.
function storeDecodedValue(target: $.VarRef<unknown>, value: unknown): void {
  if (target.value instanceof Map && value instanceof Map) {
    for (const [key, elem] of value) {
      target.value.set(key, elem)
    }
    return
  }
  target.value = value
}

function assignDecodedValue(
  target: unknown,
  decoded: unknown,
  opts: decodeOptions,
): void {
  if ($.isVarRef(target)) {
    const unmarshaler = unmarshalJSONTarget(target.value)
    if (unmarshaler !== null) {
      callUnmarshalJSON(unmarshaler, $.stringToBytes(decodedJSONText(decoded)))
      return
    }
    // A pointer to a named basic type that implements
    // encoding.TextUnmarshaler, such as an enum, decodes from a string
    // through UnmarshalText.
    if (typeof decoded === 'string') {
      const info = textUnmarshalerElemInfo(target)
      if (info !== null) {
        unmarshalText(decoded, info, (value) => {
          target.value = value
        })
        return
      }
    }
    if (isStructValue(target.value) && isPlainObject(decoded)) {
      assignStructFields(target.value, decoded, opts)
      return
    }
    // An anonymous struct with an embedded field, such as oauth2's
    // struct{ ExpiresIn int64; *Alias } decode helper, decodes in place by
    // the descriptor it carries, so the fields promoted from the embedded
    // value follow Go's rules (jsonStructFields) and land in the value the
    // embedded pointer already refers to. The target is the struct itself
    // (Unmarshal(&v)) or a pointer to it (Unmarshal(&p) with p non-nil),
    // which Go also decodes into in place.
    const anonTarget =
      $.isVarRef(target.value) ? target.value.value : target.value
    if (hasEmbeddedField(anonTarget) && isPlainObject(decoded)) {
      assignStructFields(anonTarget as Record<string, unknown>, decoded, opts)
      return
    }
    if (target.value instanceof Uint8Array && typeof decoded === 'string') {
      target.value = base64Decode(decoded)
      return
    }
    // A top-level map/slice var carries its Go type spelling (including its
    // element type) via __goType, which the runtime boxes onto Unmarshal's
    // `any` target (see unmarshalTargetGoType/goTypeDescriptor below).
    // Decoding per that spelling, instead of the shape-driven decode below,
    // is what makes e.g. `var m map[string]json.RawMessage` or
    // `var m map[string]*Property` populate real typed elements instead of
    // plain JS objects/strings.
    // A slice of a named basic type with a text method, such as []Enum,
    // decodes by the structured type information of the target, which keeps
    // the element type's methods that its spelling below cannot.
    const elemSlice = textUnmarshalerSliceInfo(target)
    if (elemSlice !== null && $.isArrayOrGoSlice(decoded)) {
      target.value = decodeValueForType(decoded, elemSlice, opts)
      return
    }
    const spelling = unmarshalTargetGoType(target)
    if (spelling !== null) {
      let desc: unknown = goTypeDescriptor(spelling)
      // An anonymous (inline, unnamed) struct target, e.g. `var loose
      // struct{ Name string "json:\"name\"" }`, carries no class or registered
      // type metadata of its own to decode against, so it needs its json
      // tags read from the parsed __goType spelling instead. See
      // assignAnonymousStructFields below.
      const anonFields = anonymousStructFields(desc)
      if (
        anonFields !== null &&
        isPlainObject(decoded) &&
        isPlainObject(target.value)
      ) {
        assignAnonymousStructFields(target.value, decoded, anonFields, opts)
        return
      }
      let info = resolveTypeInfo(desc)
      if (info === null) {
        // A named type that is not registered by name, such as a named
        // slice or map type, is described by the pointer's type info.
        const elemInfo = unmarshalTargetElemTypeInfo(target)
        if (elemInfo !== null) {
          desc = elemInfo
          info = elemInfo
        }
      }
      if (info !== null) {
        if (
          ($.isSliceTypeInfo(info) && $.isArrayOrGoSlice(decoded)) ||
          ($.isMapTypeInfo(info) && isPlainObject(decoded)) ||
          // A top-level *Struct var (e.g. `var p *pkg.T`) needs the same
          // type-driven Pointer handling as a pointer-typed struct field or
          // map/slice element (see decodeValueForType's Pointer branch):
          // without it, decoding falls through to decodeInterfaceValue
          // below and produces a Map/plain object instead of a real
          // (unmarked) struct instance, breaking *T type assertions and
          // pointer-receiver method-set checks on the decoded result.
          ($.isPointerTypeInfo(info) && isPlainObject(decoded))
        ) {
          storeDecodedValue(target, decodeValueForType(decoded, desc, opts))
          return
        }
      }
    }
    const basic = basicTypeName(spelling)
    if (skipBasicValue(decoded, basic, opts)) {
      return
    }
    if (isPlainObject(decoded) || $.isArrayOrGoSlice(decoded)) {
      storeDecodedValue(target, decodeInterfaceValue(decoded))
      return
    }
    // A number is a value of the kind of the target, or a float64.
    const kind =
      numberKind(spelling) || numberKind(unmarshalTargetElemTypeInfo(target))
    target.value =
      kind !== '' && isDecodedNumber(decoded) ?
        numberOfKind(decoded, kind)
      : decodeInterfaceValue(decoded)
    return
  }
  if (isStructValue(target) && isPlainObject(decoded)) {
    assignStructFields(target, decoded, opts)
  }
}

// decodedFieldKey returns the key of the decoded object for the field with
// the given JSON name, of the fields with the given names, or undefined if
// it has none. As in Go, a key matches the name of a field without case,
// unless another field has that exact name, and the last key that matches
// is the one that is used, as the later keys overwrite the earlier ones.
function decodedFieldKey(
  decoded: Record<string, unknown>,
  jsonName: string,
  names: Set<string>,
): string | undefined {
  const folded = jsonName.toLowerCase()
  let found: string | undefined
  for (const key of Object.keys(decoded)) {
    if (key === jsonName || (!names.has(key) && key.toLowerCase() === folded)) {
      found = key
    }
  }
  return found
}

// checkUnknownFields returns an error, for DisallowUnknownFields, if the
// decoded object has a key that matches none of the given names of the
// fields, without case.
function checkUnknownFields(
  decoded: Record<string, unknown>,
  names: Set<string>,
): void {
  const folded = new Set([...names].map((name) => name.toLowerCase()))
  for (const key of Object.keys(decoded)) {
    if (!names.has(key) && !folded.has(key.toLowerCase())) {
      throw $.newError(`json: unknown field "${key}"`)
    }
  }
}

function assignStructFields(
  target: Record<string, unknown>,
  decoded: Record<string, unknown>,
  opts: decodeOptions,
): void {
  const fields = jsonStructFields(target)
  const names = new Set(fields.map((field) => field.jsonName))
  if (opts.disallowUnknownFields) {
    checkUnknownFields(decoded, names)
  }
  for (const { jsonName, owner, field } of fields) {
    if (!(field.key in owner)) {
      continue
    }
    const key = decodedFieldKey(decoded, jsonName, names)
    if (key !== undefined) {
      assignDecodedFieldValue(
        $.fieldRef(owner, field.key),
        decoded[key],
        opts,
        field.type,
        field.tag,
      )
    }
  }
}

// reuseInterfacePointerElements sets target to the decoded slice of
// interfaces value, except that each element that the slice held before
// decoding a pointer is decoded into that pointer instead, as Go decodes
// into an existing element, and into the pointer an interface holds. When
// every element is reused, the slice is left as the UnmarshalJSON calls
// left it, as in Go, where they may replace elements of the slice.
function reuseInterfacePointerElements(
  target: $.VarRef<unknown>,
  value: unknown,
  decoded: unknown[],
  info: $.SliceTypeInfo,
  opts: decodeOptions,
): void {
  // Only a slice of interfaces that held elements before decoding reuses any.
  const existing = target.value
  const elemInfo = resolveTypeInfo(info.elemType)
  if (
    elemInfo === null ||
    !$.isInterfaceTypeInfo(elemInfo) ||
    existing === null ||
    existing === undefined ||
    $.len(existing as $.Slice<unknown>) === 0
  ) {
    target.value = value
    return
  }

  // Each old struct element is decoded into in place, when it can be.
  const old = $.asArray(existing as $.Slice<unknown>)
  const out = $.asArray(value as $.Slice<unknown>).slice()
  let reused = 0
  for (let i = 0; i < out.length && i < old.length; i++) {
    const elem = old[i]
    if (!isStructValue(elem) || decoded[i] === null) {
      continue
    }
    const unmarshaler = unmarshalJSONTarget(elem)
    if (unmarshaler !== null) {
      callUnmarshalJSON(
        unmarshaler,
        $.stringToBytes(decodedJSONText(decoded[i])),
      )
    } else if (isPlainObject(decoded[i])) {
      assignStructFields(elem, decoded[i] as Record<string, unknown>, opts)
    } else {
      continue
    }
    out[i] = elem
    reused++
  }

  // A slice whose elements were all reused is left as UnmarshalJSON left it.
  if (reused === out.length && out.length === old.length) {
    return
  }
  target.value = reused === 0 ? value : $.arrayToSlice(out)
}

// jsonStructField is a field of a struct as encoding/json sees it: an
// exported field of the struct or of a struct embedded in it, with the
// storage that holds it.
type jsonStructField = {
  jsonName: string
  owner: Record<string, unknown>
  field: fieldMetadata
  depth: number
  tagged: boolean
}

// jsonStructFields returns the fields of a struct as encoding/json encodes
// them, in order: the exported fields, with the fields of embedded structs
// without a JSON name in place of them. Of the fields with the same JSON
// name, the least nested one is used, or the one with a JSON name among
// those equally nested, as in Go; otherwise none is.
function jsonStructFields(value: Record<string, unknown>): jsonStructField[] {
  // The fields are collected from the struct and the structs embedded in it.
  const all: jsonStructField[] = []
  const visit = (
    target: Record<string, unknown>,
    depth: number,
    seen: Set<object>,
  ) => {
    for (const field of structFields(target)) {
      const tagName = jsonTagValue(field.tag)?.split(',')[0]
      if (tagName === '-' && !jsonTagValue(field.tag)?.startsWith('-,')) {
        continue
      }
      if (field.anonymous && !tagName) {
        let inner = target[field.key]
        if ($.isVarRef(inner)) {
          inner = inner.value
        }
        if (isStructValue(inner)) {
          if (!seen.has(inner)) {
            seen.add(inner)
            visit(inner, depth + 1, seen)
          }
          continue
        }
        if (inner === null) {
          continue
        }
      }
      if (!fieldExported(field)) {
        continue
      }
      all.push({
        jsonName: tagName || field.name,
        owner: target,
        field,
        depth,
        tagged: !!tagName,
      })
    }
  }
  visit(value, 0, new Set([value]))

  // Keep the dominant field of each name.
  const byName = new Map<string, jsonStructField[]>()
  for (const field of all) {
    const named = byName.get(field.jsonName)
    if (named === undefined) {
      byName.set(field.jsonName, [field])
    } else {
      named.push(field)
    }
  }
  return all.filter((field) => {
    // A name used once is kept.
    const named = byName.get(field.jsonName)!
    if (named.length === 1) {
      return true
    }

    // Among equal names, the shallowest wins, or the only tagged one at that depth.
    const depth = Math.min(...named.map((f) => f.depth))
    const shallow = named.filter((f) => f.depth === depth)
    const tagged = shallow.filter((f) => f.tagged)
    const dominant =
      shallow.length === 1 ? shallow[0]
      : tagged.length === 1 ? tagged[0]
      : null
    return dominant === field
  })
}

// fieldExported reports whether a struct field is exported.
function fieldExported(field: fieldMetadata): boolean {
  if (field.exported !== undefined) {
    return field.exported
  }
  const first = field.name[0] ?? ''
  return first.toUpperCase() === first && first.toLowerCase() !== first
}

function assignDecodedFieldValue(
  target: $.VarRef<unknown>,
  decoded: unknown,
  opts: decodeOptions,
  fieldType: unknown,
  fieldTag?: string,
): void {
  if (isRawMessageType(fieldType)) {
    target.value = $.stringToBytes(decodedJSONText(decoded))
    return
  }
  // A field with the string option, which is not supported, keeps its value.
  const stringOption = (fieldTag ?? '').includes(',string')
  if (
    !stringOption &&
    skipBasicValue(decoded, basicTypeName(fieldType), opts)
  ) {
    return
  }
  // Decode Map/Slice-typed fields (including nested combinations, e.g.
  // map[string][]Struct) through the type-driven decoder below. Gated on the
  // decoded JSON shape actually matching (array for Slice, object for Map) so
  // every other field shape (basic types, []byte-as-base64-string, etc.)
  // falls through to the untouched generic path exactly as before.
  const info = resolveTypeInfo(fieldType)
  if (info !== null) {
    // A []byte field decodes from a base64 string even when it is nil, and
    // so holds no Uint8Array for the generic path to recognize.
    if (isByteSliceTypeInfo(info) && typeof decoded === 'string') {
      target.value = base64Decode(decoded)
      return
    }
    if ($.isSliceTypeInfo(info) && Array.isArray(decoded)) {
      reuseInterfacePointerElements(
        target,
        decodeValueForType(decoded, info, opts),
        decoded,
        info,
        opts,
      )
      return
    }
    if ($.isMapTypeInfo(info) && isPlainObject(decoded)) {
      storeDecodedValue(target, decodeValueForType(decoded, info, opts))
      return
    }
    // A field of a named basic type that implements
    // encoding.TextUnmarshaler, such as an enum, decodes from a string
    // through UnmarshalText.
    if (typeof decoded === 'string' && hasTextMethod(info, 'UnmarshalText')) {
      unmarshalText(decoded, info, (value) => {
        target.value = value
      })
      return
    }
    // Pointer-to-struct fields (e.g. Items *ItemsSpec) start as nil, so the
    // generic path below has no zero-value instance to populate — construct
    // the pointee via the type-driven decoder. Decode with the Pointer
    // TypeInfo itself (not its elemType) so decodeValueForType's Pointer
    // branch handles the pointer-vs-value marking correctly; see its
    // comment. Pointer-to-basic fields keep the generic path (their
    // representation is not a struct instance).
    if ($.isPointerTypeInfo(info) && isPlainObject(decoded)) {
      const pointee = resolveTypeInfo(info.elemType)
      if (pointee !== null && $.isStructTypeInfo(pointee)) {
        // A field that already holds a non-nil pointer whose pointee
        // implements UnmarshalJSON must still go through that hook: Go's
        // encoding/json always prefers a custom decoder over field-by-field
        // population, even when the field is pre-populated rather than nil.
        // The type-driven constructor below only sees a fresh instance it
        // allocates itself, so it cannot see this pre-existing target.
        if (unmarshalJSONTarget(target.value) !== null) {
          assignDecodedValue(target, decoded, opts)
          return
        }
        target.value = decodeValueForType(decoded, info, opts)
        return
      }
    }
    if (typeof decoded === 'number' && isFloat32Type(info)) {
      target.value = Math.fround(decoded)
      return
    }
  }
  // A number field holds the number as a value of its kind, unless its type
  // decodes it with UnmarshalJSON, and any other field a float64.
  const kind = stringOption ? '' : numberKind(fieldType)
  if (
    kind !== '' &&
    isDecodedNumber(decoded) &&
    unmarshalJSONTarget(target.value) === null
  ) {
    target.value = numberOfKind(decoded, kind)
    return
  }
  if (typeof decoded === 'bigint') {
    decoded = Number(decoded)
  }
  assignDecodedValue(target, decoded, opts)
}

// unmarshalTargetElemTypeInfo returns the element type info of the pointer
// type info that interfaceValue attached to an Unmarshal target, or null.
function unmarshalTargetElemTypeInfo(target: unknown): $.TypeInfo | null {
  if (target === null || typeof target !== 'object') {
    return null
  }
  const info = resolveTypeInfo(Reflect.get(target, '__goTypeInfo'))
  if (info === null || !$.isPointerTypeInfo(info)) {
    return null
  }
  return resolveTypeInfo(info.elemType)
}

// isFloat32Type reports whether info is float32, whose values are float64
// numbers rounded to float32 precision.
function isFloat32Type(info: $.TypeInfo | null): boolean {
  return info?.kind === $.TypeKind.Basic && info.name === 'float32'
}

// typedSliceOf returns decoded slice elements of elemType in the typed array
// that holds slices of such elements, as the compiled program makes them, or
// the elements as they are for elements held in plain arrays.
function typedSliceOf(out: unknown[], elemType: unknown): unknown {
  // A basic element type is named by its spelling or by its type info.
  const elem = resolveTypeInfo(elemType)
  const name =
    typeof elemType === 'string' ? elemType
    : elem !== null && elem.kind === $.TypeKind.Basic ? elem.name
    : ''
  const ctor = $.typedSliceConstructor(name === 'uint8' ? 'byte' : name)
  if (ctor === undefined || !out.every((el) => typeof el === 'number')) {
    return out
  }
  return ctor.from(out as number[])
}

// decodeValueForType recursively decodes a raw JSON-parsed JS value into a
// properly-typed Go value per `typeInfo`:
//   - Struct: construct the registered ctor and populate its fields.
//   - Slice: decode each element per the slice's elemType (struct elements
//     become real struct instances instead of leaking plain objects).
//   - Map: build a real Map (this override's Go-map representation) whose
//     values are decoded per the map's elemType — this is what fixes
//     map[string]T struct/slice-of-struct fields (e.g. a
//     `Contexts map[string][]Ref` field): a struct- or slice-valued MAP
//     field previously fell through to the shape-driven interface{} decode
//     below and silently produced a Map of plain JS objects/arrays instead
//     of real struct instances, so Go field access on the decoded values
//     (e.g. `contexts.Foo`) read back empty/undefined.
//   - json.RawMessage element: captures the raw JSON fragment as bytes,
//     mirroring the direct-struct-field RawMessage path in
//     assignDecodedFieldValue above.
//   - Pointer element: decodes as its pointee (the runtime represents a
//     *Struct value as the struct instance itself for field access) —
//     without this, map/slice elements typed e.g. map[string]*Property
//     leaked plain objects whose Go field reads came back undefined.
//   - Anonymous struct element: decodes to a plain object keyed by Go field
//     name, honoring the field's own json tags (see
//     assignAnonymousStructFields below) — the runtime's representation of
//     an inline struct{...} value.
//   - Missing type info / interface{} elements: shape-driven decode via
//     decodeInterfaceValue, mirroring Go's json.Unmarshal-into-any.
function decodeValueForType(
  decoded: unknown,
  typeInfo: unknown,
  opts: decodeOptions,
  assign?: Assign,
): unknown {
  if (isRawMessageType(typeInfo) && decoded !== undefined) {
    return $.stringToBytes(decodedJSONText(decoded))
  }
  // An element of a basic type is the zero value for a null, or for a value
  // of another type, as in Go, which also records the error (see
  // skipBasicValue).
  const basic = basicTypeName(typeInfo)
  if (skipBasicValue(decoded, basic, opts)) {
    return basicZero(basic)
  }
  if (decoded === null || decoded === undefined) {
    return decoded
  }
  const anonFields = anonymousStructFields(typeInfo)
  if (anonFields !== null) {
    if (!isPlainObject(decoded)) {
      return decoded
    }
    const out: Record<string, unknown> = {}
    assignAnonymousStructFields(out, decoded, anonFields, opts)
    return out
  }
  // A number element is a value of its kind.
  const kind = numberKind(typeInfo)
  if (kind !== '' && isDecodedNumber(decoded)) {
    return numberOfKind(decoded, kind)
  }
  const info = resolveTypeInfo(typeInfo)
  if (info === null || $.isInterfaceTypeInfo(info)) {
    return decodeInterfaceValue(decoded)
  }
  if (isNumberBox(decoded)) {
    // A typed target receives the number literal.
    decoded = decoded.__goValue
  }
  if ($.isPointerTypeInfo(info)) {
    // A *Struct pointee must be constructed directly here, NOT by recursing
    // into the Struct branch below: that branch always marks its result via
    // $.markAsStructValue, but the runtime's pointer matching
    // (matchesPointerType in gs/builtin/type.ts) requires struct pointees to
    // stay UNMARKED — only a genuine non-pointer struct value is marked.
    // Getting this wrong breaks *Struct type assertions/switches and
    // pointer-receiver method-set checks on decoded values.
    const pointee = resolveTypeInfo(info.elemType)
    if (pointee !== null && $.isStructTypeInfo(pointee)) {
      if (!isPlainObject(decoded) || typeof pointee.ctor !== 'function') {
        return decoded
      }
      const inst = new pointee.ctor()
      // A freshly-allocated pointee that implements UnmarshalJSON must be
      // decoded through that hook rather than field-by-field, mirroring Go:
      // encoding/json always prefers a custom decoder over the default
      // struct decode, including for a pointer field/element it allocates
      // itself.
      const unmarshaler = unmarshalJSONTarget(inst)
      if (unmarshaler !== null) {
        callUnmarshalJSON(
          unmarshaler,
          $.stringToBytes(decodedJSONText(decoded)),
        )
        return inst
      }
      if (isStructValue(inst)) {
        assignStructFields(inst, decoded, opts)
      }
      return inst
    }
    // Non-struct pointee (e.g. *string): decode as the pointee's own
    // representation, which carries no pointer-vs-value marking.
    return decodeValueForType(decoded, info.elemType, opts)
  }
  if ($.isStructTypeInfo(info)) {
    if (!isPlainObject(decoded) || typeof info.ctor !== 'function') {
      return decoded
    }
    const inst = new info.ctor()
    if (isStructValue(inst)) {
      assignStructFields(inst, decoded, opts)
    }
    return $.markAsStructValue(inst)
  }
  if ($.isSliceTypeInfo(info)) {
    if (isByteSliceTypeInfo(info) && typeof decoded === 'string') {
      return base64Decode(decoded)
    }
    if (!$.isArrayOrGoSlice(decoded)) {
      return decoded
    }
    const out: unknown[] = new Array(decoded.length)
    decoded.forEach((el, i) => {
      out[i] = decodeValueForType(el, info.elemType, opts, (value) => {
        out[i] = value
      })
    })
    return typedSliceOf(out, info.elemType)
  }
  if ($.isMapTypeInfo(info)) {
    if (!isPlainObject(decoded)) {
      return decoded
    }
    const out = new Map<unknown, unknown>()
    for (const [key, value] of Object.entries(decoded)) {
      // The key or the element may be assigned later, when its
      // UnmarshalText suspends; the entry is set once the key is known.
      let mapKey: unknown = undefined
      let hasKey = false
      let elem = decodeValueForType(value, info.elemType, opts, (v) => {
        elem = v
        if (hasKey) {
          out.set(mapKey, elem)
        }
      })
      decodeMapKey(key, info.keyType, (k) => {
        mapKey = k
        hasKey = true
        out.set(mapKey, elem)
      })
    }
    return out
  }
  // float32 values are float64 numbers rounded to float32 precision.
  if (typeof decoded === 'number' && isFloat32Type(info)) {
    return Math.fround(decoded)
  }
  if (typeof decoded === 'string' && hasTextMethod(info, 'UnmarshalText')) {
    let result: unknown = undefined
    let returned = false
    unmarshalText(decoded, info, (value) => {
      result = value
      if (returned) {
        assign?.(value)
      }
    })
    returned = true
    return result
  }
  // Basic / other kinds: passthrough (RawMessage and []byte-as-base64 are
  // handled by the caller before reaching the generic decoder).
  return decoded
}

// basicTypeNames are the names of the Go basic types that are decoded from
// the JSON values of one kind (see skipBasicValue).
const basicTypeNames = new Set([
  'bool',
  'string',
  'int',
  'int8',
  'int16',
  'int32',
  'int64',
  'uint',
  'uint8',
  'uint16',
  'uint32',
  'uint64',
  'uintptr',
  'float32',
  'float64',
])

// basicTypeName returns the name of the unnamed Go basic type that the
// given type descriptor is, as its spelling or type info, or '' for another
// type. A named type, which can decode with its methods, such as
// UnmarshalText, is not one.
function basicTypeName(t: unknown): string {
  const name =
    typeof t === 'string' ? t
    : (
      typeof t === 'object' &&
      t !== null &&
      Reflect.get(t, 'kind') === $.TypeKind.Basic &&
      !Reflect.get(t, 'typeName')
    ) ?
      Reflect.get(t, 'name')
    : ''
  return typeof name === 'string' && basicTypeNames.has(name) ? name : ''
}

// basicZero returns the zero value of the Go basic type with the given name.
function basicZero(name: string): unknown {
  switch (name) {
    case 'bool':
      return false
    case 'string':
      return ''
  }
  return 0
}

// numberKind returns the name of the basic numeric kind of a type
// descriptor, as its spelling or type info, of a named type or not, or ''
// for another type.
function numberKind(t: unknown): string {
  // An unnamed basic type may be named by its spelling, with no type info.
  const info = resolveTypeInfo(t)
  const name =
    info?.kind === $.TypeKind.Basic ? (info.name ?? '') : basicTypeName(t)
  return name !== 'bool' && name !== 'string' && basicTypeNames.has(name) ?
      name
    : ''
}

// isDecodedNumber reports whether a decoded JSON value is a number.
function isDecodedNumber(decoded: unknown): boolean {
  return (
    typeof decoded === 'number' ||
    typeof decoded === 'bigint' ||
    isNumberBox(decoded)
  )
}

// numberOfKind returns a decoded JSON number as a value of the basic numeric
// kind with the given name: a bigint for int64 and uint64, which the runtime
// always holds as bigints, a bigint for a uint or uintptr only when a number
// can not hold it exactly, as the runtime does, and a number otherwise.
function numberOfKind(decoded: unknown, kind: string): unknown {
  // A number decoded with UseNumber is the value of its literal.
  if (isNumberBox(decoded)) {
    decoded = numberValue(decoded.__goValue)
  }

  // Only an integer can be a bigint.
  const integer =
    typeof decoded === 'bigint' ||
    (typeof decoded === 'number' && Number.isInteger(decoded))
  if (!integer) {
    return decoded
  }

  // An integer is held as the runtime holds a value of its kind.
  switch (kind) {
    case 'int64':
    case 'uint64':
      return BigInt(decoded as number | bigint)
    case 'uint':
    case 'uintptr':
      return decoded
    case 'float32':
      return Math.fround(Number(decoded))
  }
  return Number(decoded)
}

// jsonKind returns the kind of a decoded JSON value, as an
// UnmarshalTypeError names it.
function jsonKind(v: unknown): string {
  switch (typeof v) {
    case 'boolean':
      return 'bool'
    case 'string':
      return 'string'
    case 'number':
    case 'bigint':
      return 'number'
  }
  return $.isArrayOrGoSlice(v) ? 'array' : 'object'
}

// basicValueFits reports whether a decoded JSON value that is not null can
// be a value of the Go basic type with the given name. A number decoded with
// UseNumber is the text of its literal, which can be that of a string.
function basicValueFits(
  decoded: unknown,
  name: string,
  opts: decodeOptions,
): boolean {
  switch (name) {
    case 'bool':
      return typeof decoded === 'boolean'
    case 'string':
      return typeof decoded === 'string'
  }
  return (
    typeof decoded === 'number' ||
    typeof decoded === 'bigint' ||
    isNumberBox(decoded) ||
    (!!opts.useNumber && typeof decoded === 'string')
  )
}

// skipBasicValue reports whether a decoded JSON value is skipped for a
// target of the Go basic type with the given name, if any, which keeps its
// value, as in Go: a null, and a value of another kind, for which the first
// UnmarshalTypeError is recorded in opts, to be returned after decoding the
// other values.
function skipBasicValue(
  decoded: unknown,
  name: string,
  opts: decodeOptions,
): boolean {
  if (name === '') {
    return false
  }
  if (decoded === null || decoded === undefined) {
    return true
  }
  if (basicValueFits(decoded, name, opts)) {
    return false
  }
  opts.typeError ??= new UnmarshalTypeError({
    Value: jsonKind(decoded),
    Type: name,
  })
  return true
}

// decodeInterfaceValue recursively decodes a raw JSON-parsed JS value the way
// Go's json.Unmarshal decodes into interface{}: objects become Maps (this
// override's Go-map representation) and arrays are decoded element-wise, so
// nested objects INSIDE arrays also become Maps, not just direct object
// values — both recursively, all the way down. Primitives pass through
// unchanged.
//
// Supersedes objectToMap, which only recursed into direct object VALUES, not
// array elements: an interface{}-typed array of objects (e.g. a Go []any
// holding map[string]any elements) left its element objects as raw plain JS
// objects instead of Maps. Go-side code that then type-switches on
// `case map[string]any:` and calls Map-only methods like .entries() on those
// elements panics with "entries is not a function".
function decodeInterfaceValue(decoded: unknown): unknown {
  if ($.isArrayOrGoSlice(decoded)) {
    return decoded.map((el) => decodeInterfaceValue(el))
  }
  if (isPlainObject(decoded)) {
    const out = new Map<string, unknown>()
    for (const [key, value] of Object.entries(decoded)) {
      out.set(key, decodeInterfaceValue(value))
    }
    return out
  }
  // A number in an interface is a float64.
  return typeof decoded === 'bigint' ? Number(decoded) : decoded
}

// assignAnonymousStructFields populates an anonymous-struct value (a plain
// JS object keyed by Go field name, the runtime's representation of an
// inline struct) from decoded JSON, honoring json tags, disallowUnknownFields,
// and field types via the same per-field decode named-struct fields get
// (assignDecodedFieldValue).
function assignAnonymousStructFields(
  target: Record<string, unknown>,
  decoded: Record<string, unknown>,
  fields: fieldMetadata[],
  opts: decodeOptions,
): void {
  const names = new Set<string>()
  for (const field of fields) {
    const jsonName = jsonFieldName(field.name, field.tag)
    if (jsonName !== '') {
      names.add(jsonName)
    }
  }
  if (opts.disallowUnknownFields) {
    checkUnknownFields(decoded, names)
  }
  for (const field of fields) {
    const jsonName = jsonFieldName(field.name, field.tag)
    const key =
      jsonName === '' ? undefined : decodedFieldKey(decoded, jsonName, names)
    if (key === undefined) {
      continue
    }
    // An anonymous struct's own fields start unset (the target object
    // starts as {}), so a by-value named-struct field (e.g.
    // `Inner SomeStruct`) has no pre-existing instance for
    // assignDecodedFieldValue's generic path to populate into, unlike a
    // registered struct's fields (pre-initialized to a zero-value instance
    // at construction). Construct it directly via the type-driven decoder
    // whenever the field's type resolves to a real, ctor-bearing struct
    // type (a bare type-name spelling resolved through $.getTypeByName);
    // an inline TypeInfo with no ctor keeps the existing generic path
    // unchanged below.
    const fieldValue = decoded[key]
    const fieldTypeInfo = resolveTypeInfo(field.type)
    if (
      fieldTypeInfo !== null &&
      $.isStructTypeInfo(fieldTypeInfo) &&
      typeof fieldTypeInfo.ctor === 'function' &&
      isPlainObject(fieldValue)
    ) {
      target[field.name] = decodeValueForType(fieldValue, fieldTypeInfo, opts)
      continue
    }
    // A field whose own type is itself an inline struct{...} or
    // *struct{...} (e.g. `Inner struct{ Name string "json:\"name\"" }`) has
    // no registered TypeInfo of its own — resolveTypeInfo(field.type) is
    // null for it, same as it is for a missing type. Left on the generic
    // path below, it decodes as a plain interface{} value (a Map keyed by
    // JSON tag) instead of the anonymous struct representation (a plain
    // object keyed by Go field name). Route it through decodeValueForType
    // directly, which recurses into assignAnonymousStructFields (or, for
    // *struct{...}, its Pointer branch, which falls through to the same
    // anonymous decode for a non-struct-typeinfo pointee) and so honors the
    // field's own parsed json tags and disallowUnknownFields.
    if (isAnonymousStructType(field.type) && isPlainObject(fieldValue)) {
      target[field.name] = decodeValueForType(fieldValue, field.type, opts)
      continue
    }
    const ref = $.varRef(target[field.name])
    assignDecodedFieldValue(ref, fieldValue, opts, field.type, field.tag)
    target[field.name] = ref.value
  }
}
