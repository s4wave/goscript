import * as $ from '@goscript/builtin/index.js'

export interface Marshaler {
  MarshalJSON(): [$.Slice<number>, $.GoError]
}

export interface Unmarshaler {
  UnmarshalJSON(data: $.Slice<number>): $.GoError
}

export type RawMessage = $.Bytes
export type Number = string
export type Token = unknown
export type Delim = number

// Delim_String returns the delimiter character, as Delim.String does in Go.
export function Delim_String(d: Delim): string {
  return String.fromCharCode(d)
}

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

// isNumberBox reports whether value is a boxed json.Number (see numberBox).
export function isNumberBox(
  value: unknown,
): value is { __goType: string; __goValue: string } {
  return $.isNamedValueBox(value) && value.__goType === 'json.Number'
}

// numberValue returns the value of a JSON number literal: a float64, or a
// bigint for an integer that a float64 can not hold exactly, so that a
// 64-bit integer target keeps all of its digits.
export function numberValue(literal: string): number | bigint {
  const n = Number(literal)
  if (!Number.isSafeInteger(n) && /^-?\d+$/.test(literal)) {
    return BigInt(literal)
  }
  return n
}

// numberMark marks the place of a number literal in the JSON text of a
// decoded value, as JSON.stringify writes it in a string.
const numberMark = '\u0000gs-number:'
const numberMarkPattern = /"\\u0000gs-number:([^"]*)"/g

// decodedJSONText returns the JSON text of a decoded value, writing the
// number literals decoded with UseNumber, and the big integers, as they
// were written, which JSON.stringify can not do itself.
export function decodedJSONText(decoded: unknown): string {
  // Each such number is written as a marked string first.
  const text = JSON.stringify(decoded, (_key, value: unknown) => {
    if (isNumberBox(value)) {
      return numberMark + value.__goValue
    }
    return typeof value === 'bigint' ? numberMark + value.toString() : value
  })

  // The marked strings are then replaced by their literals.
  return text.replace(numberMarkPattern, '$1')
}

// valueToken returns a scanned literal value as a Token. Numbers are boxed
// as float64 or json.Number values, as compiled code boxes them in an
// interface, so that they are not mistaken for other numeric types.
export function valueToken(value: unknown, useNumber: boolean): Token {
  if (isNumberBox(value)) {
    return value as Token
  }
  if (useNumber && typeof value === 'string' && isValidFloat(value)) {
    return numberBox(value) as Token
  }
  if (typeof value === 'number' || typeof value === 'bigint') {
    return $.basicInterfaceValue<Token>(Number(value), 'float64')
  }
  return value
}

export class jsonError extends Error {
  public Error(): string {
    return this.message
  }
}

export type decodeOptions = {
  disallowUnknownFields?: boolean
  useNumber?: boolean
  // typeError is the first JSON value of another type than its target
  // (see skipBasicValue), which decode returns after the other values.
  typeError?: UnmarshalTypeError
}

export type fieldMetadata = {
  key: string
  name: string
  tag?: string
  type?: unknown
  anonymous?: boolean
  exported?: boolean
}

export class SyntaxError extends jsonError {
  public Offset: number

  constructor(init?: Partial<{ Offset: number; Message: string }>) {
    super(init?.Message ?? 'invalid character in JSON')
    this.name = 'SyntaxError'
    this.Offset = init?.Offset ?? 0
  }
}

// Register *json.SyntaxError so a Go `err.(*json.SyntaxError)` assertion in
// compiled code resolves to this class and exposes the Offset field. The zero
// value is made on demand: constructing an Error while the bundle's top level
// runs makes V8 collect the source positions of the whole bundle (it reparses
// it, about 150 ms for a 26 MB app in Chrome).
$.registerStructType(
  'json.SyntaxError',
  () => new SyntaxError(),
  [
    {
      name: 'Error',
      args: [],
      returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
    },
  ],
  SyntaxError,
  [
    {
      name: 'Offset',
      key: 'Offset',
      type: { kind: $.TypeKind.Basic, name: 'int64' },
    },
  ],
)

export class InvalidUTF8Error extends jsonError {
  public S: string

  constructor(init?: Partial<{ S: string }>) {
    super(`json: invalid UTF-8 in string: ${init?.S ?? ''}`)
    this.name = 'InvalidUTF8Error'
    this.S = init?.S ?? ''
  }
}

export class InvalidUnmarshalError extends jsonError {
  public Type: unknown

  constructor(init?: Partial<{ Type: unknown }>) {
    super('json: Unmarshal(non-pointer)')
    this.name = 'InvalidUnmarshalError'
    this.Type = init?.Type ?? null
  }
}

export class MarshalerError extends jsonError {
  public Type: unknown
  public Err: $.GoError

  constructor(init?: Partial<{ Type: unknown; Err: $.GoError }>) {
    super(`json: error calling MarshalJSON: ${init?.Err?.Error?.() ?? ''}`)
    this.name = 'MarshalerError'
    this.Type = init?.Type ?? null
    this.Err = init?.Err ?? null
  }

  public Unwrap(): $.GoError {
    return this.Err
  }
}

export class UnmarshalFieldError extends jsonError {
  public Key: string
  public Type: unknown
  public Field: unknown

  constructor(init?: Partial<{ Key: string; Type: unknown; Field: unknown }>) {
    super(`json: cannot unmarshal object key ${init?.Key ?? ''}`)
    this.name = 'UnmarshalFieldError'
    this.Key = init?.Key ?? ''
    this.Type = init?.Type ?? null
    this.Field = init?.Field ?? null
  }
}

export class UnmarshalTypeError extends jsonError {
  public Value: string
  public Type: unknown
  public Offset: number
  public Struct: string
  public Field: string

  constructor(
    init?: Partial<{
      Value: string
      Type: unknown
      Offset: number
      Struct: string
      Field: string
    }>,
  ) {
    super(`json: cannot unmarshal ${init?.Value ?? ''}`)
    this.name = 'UnmarshalTypeError'
    this.Value = init?.Value ?? ''
    this.Type = init?.Type ?? null
    this.Offset = init?.Offset ?? 0
    this.Struct = init?.Struct ?? ''
    this.Field = init?.Field ?? ''
  }
}

// Register *json.UnmarshalTypeError, as *json.SyntaxError is above, for a
// Go `err.(*json.UnmarshalTypeError)` assertion in compiled code.
$.registerStructType(
  'json.UnmarshalTypeError',
  () => new UnmarshalTypeError(),
  [
    {
      name: 'Error',
      args: [],
      returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
    },
  ],
  UnmarshalTypeError,
  [
    {
      name: 'Value',
      key: 'Value',
      type: { kind: $.TypeKind.Basic, name: 'string' },
    },
    {
      name: 'Offset',
      key: 'Offset',
      type: { kind: $.TypeKind.Basic, name: 'int64' },
    },
    {
      name: 'Struct',
      key: 'Struct',
      type: { kind: $.TypeKind.Basic, name: 'string' },
    },
    {
      name: 'Field',
      key: 'Field',
      type: { kind: $.TypeKind.Basic, name: 'string' },
    },
  ],
)

export class UnsupportedTypeError extends jsonError {
  public Type: unknown

  constructor(init?: Partial<{ Type: unknown }>) {
    super('json: unsupported type')
    this.name = 'UnsupportedTypeError'
    this.Type = init?.Type ?? null
  }
}

export class UnsupportedValueError extends jsonError {
  public Value: unknown
  public Str: string

  constructor(init?: Partial<{ Value: unknown; Str: string }>) {
    super(`json: unsupported value: ${init?.Str ?? ''}`)
    this.name = 'UnsupportedValueError'
    this.Value = init?.Value ?? null
    this.Str = init?.Str ?? ''
  }
}

// decoderReadSize is the size of each read from a Decoder's reader.
export const decoderReadSize = 32 * 1024

// needMore is returned by a Decoder step that needs more input.
export const needMore = Symbol('needMore')

// RawJSON wraps a pre-serialized JSON fragment (from a Marshaler or RawMessage)
// so the encoder can emit its exact token spelling instead of round-tripping it
// through JSON.parse/stringify, which would normalize numbers like 1e+00 to 1.
export class RawJSON {
  constructor(public raw: string) {}
}

// PendingMarshal stands in for the result of a MarshalJSON that suspended,
// until resolvePendingMarshals awaits it and sets json.
export class PendingMarshal {
  public json: RawJSON | null = null
  constructor(public result: Promise<[$.Slice<number>, $.GoError]>) {}
}

// pendingState holds the in-flight async MarshalJSON and UnmarshalJSON promises
// for the active marshal/unmarshal pass.
export const pendingState: {
  marshals: PendingMarshal[]
  unmarshals: Promise<$.GoError>[]
} = {
  marshals: [],
  unmarshals: [],
}

// resolvePendingMarshals awaits every suspended marshaler together, so that
// none is left with an unobserved rejection, then fills in their results in
// order. It returns the first marshaler error.
export async function resolvePendingMarshals(
  pending: PendingMarshal[],
): Promise<$.GoError> {
  const results = await Promise.all(pending.map((p) => p.result))
  try {
    for (const [i, p] of pending.entries()) {
      p.json = marshalerResult(...results[i])
    }
  } catch (marshalErr) {
    return goError(marshalErr)
  }
  return null
}

// pendingUnmarshals is held on pendingState.unmarshals.

// stripJSONWhitespace removes insignificant whitespace from a JSON document
// while leaving string contents and every number/literal token byte-for-byte
// intact, matching Go's json.Compact.
export function stripJSONWhitespace(text: string): string {
  let out = ''
  let inStr = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inStr) {
      out += c
      if (c === '\\') {
        out += text[++i] ?? ''
      } else if (c === '"') {
        inStr = false
      }
      continue
    }
    if (c === '"') {
      inStr = true
      out += c
      continue
    }
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') {
      continue
    }
    out += c
  }
  return out
}

// indentJSON pretty-prints a compact JSON document, preserving every token
// spelling, matching Go's json.Indent layout: a space after a colon, newlines
// with prefix + indent*depth after structural characters, and empty {} / []
// left inline.
export function indentJSON(
  compact: string,
  prefix: string,
  indent: string,
): string {
  let out = ''
  let depth = 0
  let inStr = false
  const newline = (d: number) => '\n' + prefix + indent.repeat(d)
  for (let i = 0; i < compact.length; i++) {
    const c = compact[i]
    if (inStr) {
      out += c
      if (c === '\\') {
        out += compact[++i] ?? ''
      } else if (c === '"') {
        inStr = false
      }
      continue
    }
    switch (c) {
      case '"':
        inStr = true
        out += c
        break
      case '{':
      case '[':
        if (compact[i + 1] === '}' || compact[i + 1] === ']') {
          out += c
        } else {
          depth++
          out += c + newline(depth)
        }
        break
      case '}':
      case ']':
        if (compact[i - 1] === '{' || compact[i - 1] === '[') {
          out += c
        } else {
          depth--
          out += newline(depth) + c
        }
        break
      case ',':
        out += c + newline(depth)
        break
      case ':':
        out += ': '
        break
      default:
        out += c
    }
  }
  return out
}

// encodeJSON serializes a marshal-prepared value to compact JSON. RawJSON
// fragments are emitted verbatim; all other values use plain token forms. The
// caller applies HTML escaping and indentation afterward, matching Go's
// Marshal-then-indent pipeline.
export function encodeJSON(v: unknown): string {
  if (v instanceof RawJSON) {
    return v.raw
  }
  if (v instanceof PendingMarshal) {
    return v.json!.raw
  }
  if (v === null || v === undefined) {
    return 'null'
  }
  const t = typeof v
  if (t === 'boolean') {
    return v ? 'true' : 'false'
  }
  if (t === 'number') {
    return JSON.stringify(v)
  }
  if (t === 'bigint') {
    return (v as bigint).toString()
  }
  if (t === 'string') {
    return JSON.stringify(v)
  }
  if ($.isArrayOrGoSlice(v)) {
    return '[' + v.map(encodeJSON).join(',') + ']'
  }
  if ($.isTypedSlice(v)) {
    return '[' + Array.from(v, encodeJSON).join(',') + ']'
  }
  if (t === 'object') {
    const parts: string[] = []
    for (const key of $.ownKeys(v as object)) {
      const value = (v as Record<string, unknown>)[key]
      parts.push(JSON.stringify(key) + ':' + encodeJSON(value))
    }
    return '{' + parts.join(',') + '}'
  }
  return JSON.stringify(v)
}

const JSON_WHITESPACE = ' \t\n\r'

// valueEnd searches the input that a Decoder reads for the end of the
// composite value or string it is decoding, so that the value is parsed only
// once it ends, or once the input read for it has doubled since it was last
// parsed, which reports a syntax error in it before its end. The value is
// then parsed in time linear in its size.
export class valueEnd {
  private start = -1
  private searching = false
  private depth = 0
  private inString = false
  private escaped = false
  private parsedLength = 0
  private unparsed = 0

  // parse records a parse of the value at start in text, starting the
  // search for its end at its first parse. A number or literal is short, so
  // it is parsed again after each read.
  parse(text: string, start: number): void {
    // A parse of the same value only counts the input read since the last.
    if (start === this.start) {
      this.parsedLength += this.unparsed
      this.unparsed = 0
      return
    }

    // The first parse of a composite value or string starts the search.
    const c = text[start]
    this.start = start
    this.searching = c === '{' || c === '[' || c === '"'
    this.depth = 0
    this.inString = false
    this.escaped = false
    this.feed(text.slice(start))
    this.parsedLength = text.length - start
    this.unparsed = 0
  }

  // stop ends the search, once the value is consumed or malformed.
  stop(): void {
    this.start = -1
    this.searching = false
  }

  // waiting reports whether the value has not ended and the input read
  // since its last parse is shorter than the input it had then.
  waiting(): boolean {
    return this.searching && this.unparsed < this.parsedLength
  }

  // feed continues the search through text read for the value.
  feed(text: string): void {
    this.unparsed += text.length
    for (let i = 0; this.searching && i < text.length; i++) {
      this.next(text.charCodeAt(i))
    }
  }

  // next continues the search with the next character code c, which ends
  // the value when it closes its string or balances its brackets.
  private next(c: number): void {
    // In a string, an escape skips the next character, and an unescaped
    // quote ends the string.
    if (this.inString) {
      if (this.escaped) {
        this.escaped = false
      } else if (c === 0x5c) {
        this.escaped = true
      } else if (c === 0x22) {
        this.inString = false
        this.searching = this.depth > 0
      }
      return
    }

    // Outside strings, the brackets nest.
    if (c === 0x22) {
      this.inString = true
    } else if (c === 0x7b || c === 0x5b) {
      this.depth++
    } else if (c === 0x7d || c === 0x5d) {
      this.searching = --this.depth > 0
    }
  }
}

// jsonSyntaxError returns a SyntaxError at index i of the input, which is its
// Go byte offset, as a Go string has a character for each byte.
export function jsonSyntaxError(i: number, msg: string): SyntaxError {
  return new SyntaxError({ Offset: i, Message: msg })
}

export function skipJSONWhitespace(text: string, i: number): number {
  while (i < text.length && JSON_WHITESPACE.includes(text[i])) {
    i++
  }
  return i
}

// scanJSONValue parses one JSON value beginning at the first non-whitespace
// character at or after start, returning the decoded value and the index just
// past it. Numbers decode to JS numbers, or to their exact json.Number source
// literal when useNumber is set. Malformed input throws a SyntaxError whose
// Offset is the Go byte offset of the offending character.
export function scanJSONValue(
  text: string,
  start: number,
  useNumber: boolean,
): [unknown, number] {
  let i = start
  const skipWs = () => {
    i = skipJSONWhitespace(text, i)
  }
  const fail = (msg = 'invalid character'): never => {
    // Go's Offset counts bytes read up to and including the offending byte.
    const at = Math.min(i + 1, text.length)
    throw jsonSyntaxError(at, msg)
  }
  const parseString = (): string => {
    // The literal is sliced from the text once its closing quote is found.
    const start = i++
    while (i < text.length) {
      const c = text.charCodeAt(i++)
      if (c === 0x5c) {
        i++
      } else if (c === 0x22) {
        try {
          return parseJSONStringLiteral(text.slice(start, i))
        } catch {
          i = start
          return fail('invalid string literal')
        }
      }
    }
    i = Math.min(i, text.length)
    return fail('unexpected end of JSON input')
  }
  const parseValue = (): unknown => {
    skipWs()
    if (i >= text.length) {
      return fail('unexpected end of JSON input')
    }
    const c = text[i]
    if (c === '{') {
      i++
      const obj: Record<string, unknown> = {}
      skipWs()
      if (text[i] === '}') {
        i++
        return obj
      }
      for (;;) {
        skipWs()
        if (text[i] !== '"') {
          return fail()
        }
        const key = parseString()
        skipWs()
        if (text[i++] !== ':') {
          i--
          return fail("expected ':' after object key")
        }
        obj[key] = parseValue()
        skipWs()
        const sep = text[i++]
        if (sep === '}') {
          return obj
        }
        if (sep !== ',') {
          i--
          return fail("expected ',' or '}' after object value")
        }
      }
    }
    if (c === '[') {
      i++
      const arr: unknown[] = []
      skipWs()
      if (text[i] === ']') {
        i++
        return arr
      }
      for (;;) {
        arr.push(parseValue())
        skipWs()
        const sep = text[i++]
        if (sep === ']') {
          return arr
        }
        if (sep !== ',') {
          i--
          return fail("expected ',' or ']' after array element")
        }
      }
    }
    if (c === '"') {
      return parseString()
    }
    if (text.startsWith('true', i)) {
      i += 4
      return true
    }
    if (text.startsWith('false', i)) {
      i += 5
      return false
    }
    if (text.startsWith('null', i)) {
      i += 4
      return null
    }
    const numStart = i
    if (c === '-') {
      i++
    }
    while (i < text.length && '0123456789.eE+-'.includes(text[i])) {
      i++
    }
    if (i === numStart) {
      return fail()
    }
    const literal = text.slice(numStart, i)
    return useNumber ? numberBox(literal) : numberValue(literal)
  }
  const value = parseValue()
  return [value, i]
}

// jsonOmitEmpty reports whether the struct tag carries the `,omitempty` option.
export function jsonOmitEmpty(tag: string | undefined): boolean {
  const value = jsonTagValue(tag)
  if (value === undefined) {
    return false
  }
  return value.split(',').slice(1).includes('omitempty')
}

// jsonTagValue returns the value of the json key in a struct tag, or
// undefined when there is none. It follows reflect.StructTag.Lookup, so the
// json key need not come first, as in `copier:"-" json:"-"`.
export function jsonTagValue(tag: string | undefined): string | undefined {
  let rest = tag ?? ''
  while (rest !== '') {
    rest = rest.replace(/^ +/, '')
    if (rest === '') {
      break
    }
    // Scan to the colon; a space, quote or control character ends the tag.
    let i = 0
    while (
      i < rest.length &&
      rest.charCodeAt(i) > 0x20 &&
      rest[i] !== ':' &&
      rest[i] !== '"' &&
      rest.charCodeAt(i) !== 0x7f
    ) {
      i++
    }
    if (
      i === 0 ||
      i + 1 >= rest.length ||
      rest[i] !== ':' ||
      rest[i + 1] !== '"'
    ) {
      break
    }
    const name = rest.slice(0, i)
    rest = rest.slice(i + 1)
    // Scan the quoted value, skipping escaped characters.
    i = 1
    while (i < rest.length && rest[i] !== '"') {
      if (rest[i] === '\\') {
        i++
      }
      i++
    }
    if (i >= rest.length) {
      break
    }
    const quoted = rest.slice(0, i + 1)
    rest = rest.slice(i + 1)
    if (name === 'json') {
      try {
        return JSON.parse(quoted) as string
      } catch {
        return undefined
      }
    }
  }
  return undefined
}

// parseJSONStringLiteral returns the Go string of a JSON string literal in a
// Go string (a string of UTF-8 bytes), validating it with JSON.parse, which
// keeps the bytes of the literal as they are. A \u escape gives JavaScript
// text, so a literal with one is decoded here, with each escape encoded as
// UTF-8, as Go does, and an unpaired surrogate as U+FFFD.
export function parseJSONStringLiteral(raw: string): string {
  // JSON.parse validates the literal, whose result is right without \u.
  const parsed = JSON.parse(raw) as string
  if (!raw.includes('\\u')) {
    return parsed
  }

  // The literal between its quotes is copied up to each escape.
  let out = ''
  const end = raw.length - 1
  let start = 1
  let i = 1
  while (i < end) {
    // Bytes other than a backslash are copied as they are.
    if (raw.charCodeAt(i) !== 0x5c) {
      i++
      continue
    }
    out += raw.substring(start, i)

    // A \u escape gives the UTF-8 bytes of its rune, and another escape
    // its ASCII character.
    if (raw[i + 1] === 'u') {
      const [r, next] = jsonUnicodeEscape(raw, i)
      out += $.runeToString(r)
      i = next
    } else {
      out += JSON.parse('"' + raw.substring(i, i + 2) + '"') as string
      i += 2
    }
    start = i
  }
  return out + raw.substring(start, end)
}

// jsonUnicodeEscape decodes the \u escape at offset i of a JSON string
// literal, with the low surrogate escape that follows a high one, returning
// the rune, or U+FFFD for an unpaired surrogate, and the offset after it.
export function jsonUnicodeEscape(raw: string, i: number): [number, number] {
  // A rune outside the surrogates is the escape's value.
  const r = parseInt(raw.substring(i + 2, i + 6), 16)
  i += 6
  if (r < 0xd800 || r >= 0xe000) {
    return [r, i]
  }

  // A high surrogate pairs with a following low surrogate escape.
  if (r < 0xdc00 && raw[i] === '\\' && raw[i + 1] === 'u') {
    const r2 = parseInt(raw.substring(i + 2, i + 6), 16)
    if (r2 >= 0xdc00 && r2 < 0xe000) {
      return [0x10000 + ((r - 0xd800) << 10) + (r2 - 0xdc00), i + 6]
    }
  }
  return [0xfffd, i]
}

// unmarshalTargetGoType returns the Go type spelling the runtime's
// $.interfaceValue boxes onto an Unmarshal target as __goType (e.g.
// `*map[string]json.RawMessage`), without the leading pointer star. Null
// when the target carries none (e.g. it was never passed through an `any`
// parameter, so there is no spelling to decode against).
export function unmarshalTargetGoType(target: unknown): string | null {
  if (target === null || typeof target !== 'object') {
    return null
  }
  const t = Reflect.get(target, '__goType')
  if (typeof t !== 'string' || t === '') {
    return null
  }
  return t.startsWith('*') ? t.slice(1) : t
}

// goTypeDescriptor parses a Go type spelling (from __goType, see above) into
// a decode descriptor consumable by decodeValueForType / resolveTypeInfo:
//   - {kind: Pointer, elemType}   for *T (e.g. a map[string]*T element
//                                 spelling) — NOT stripped, so
//                                 decodeValueForType's Pointer branch can
//                                 apply the correct pointer-vs-value marking
//                                 (see its comment). Only the single
//                                 outermost star representing the Unmarshal
//                                 target's own address-of is stripped, by
//                                 unmarshalTargetGoType above, before this
//                                 function ever runs.
//   - 'json.RawMessage'          RawMessage marker (isRawMessageType)
//   - {kind: Slice|Map, elemType} for []T / map[K]V
//   - {anonymousStructFields}     for inline struct{...} types
//   - the spelling itself         for named types ($.getTypeByName resolves)
//   - null                        for interface{} and unparseable spellings
//                                 (shape-driven decode, same as before)
export function goTypeDescriptor(spelling: string): unknown {
  const s = spelling.trim()
  if (s.startsWith('*')) {
    return {
      kind: $.TypeKind.Pointer,
      elemType: goTypeDescriptor(s.slice(1).trim()),
    }
  }
  if (rawMessageTypeNames.has(s)) {
    return 'json.RawMessage'
  }
  if (s === 'any' || s === 'interface{}' || s === 'interface {}') {
    return null
  }
  if (s.startsWith('[]')) {
    return { kind: $.TypeKind.Slice, elemType: goTypeDescriptor(s.slice(2)) }
  }
  if (s.startsWith('map[')) {
    const keyEnd = matchingBracketIndex(s, 'map['.length - 1)
    if (keyEnd < 0) {
      return null
    }
    return {
      kind: $.TypeKind.Map,
      elemType: goTypeDescriptor(s.slice(keyEnd + 1)),
    }
  }
  if (s.startsWith('struct{') && s.endsWith('}')) {
    return {
      anonymousStructFields: parseAnonymousStructFields(
        s.slice('struct{'.length, -1),
      ),
    }
  }
  return s
}

// parseAnonymousStructFields parses the field list of an inline struct type
// spelling ("Name Type" or "Name Type \"tag\"" decls separated by ';') into
// fieldMetadata. Embedded and unexported fields are skipped because
// encoding/json cannot address promoted fields from this spelling alone and
// ignores unexported fields even when they carry json tags. A target value
// that carries its descriptor resolves embedded fields from it instead (see
// hasEmbeddedField and assignDecodedValue).
export function parseAnonymousStructFields(body: string): fieldMetadata[] {
  const fields: fieldMetadata[] = []
  for (const decl of splitGoFieldDecls(body)) {
    const [spec, tag] = splitGoFieldTag(decl.trim())
    const space = spec.indexOf(' ')
    if (space < 0) {
      continue
    }
    const name = spec.slice(0, space)
    const first = name[0] ?? ''
    if (first.toUpperCase() !== first || first.toLowerCase() === first) {
      continue
    }
    fields.push({
      key: name,
      name,
      type: goTypeDescriptor(spec.slice(space + 1).trim()),
      ...(tag !== undefined ? { tag } : {}),
    })
  }
  return fields
}

// splitGoFieldDecls splits a struct-type field list on ';' at nesting depth
// zero, skipping string literals (tags) so a ';' inside a tag cannot split.
export function splitGoFieldDecls(body: string): string[] {
  const decls: string[] = []
  let depth = 0
  let inStr = false
  let start = 0
  for (let i = 0; i < body.length; i++) {
    const c = body[i]
    if (inStr) {
      if (c === '\\') {
        i++
      } else if (c === '"') {
        inStr = false
      }
      continue
    }
    if (c === '"') {
      inStr = true
    } else if (c === '{' || c === '[') {
      depth++
    } else if (c === '}' || c === ']') {
      depth--
    } else if (c === ';' && depth === 0) {
      decls.push(body.slice(start, i))
      start = i + 1
    }
  }
  decls.push(body.slice(start))
  return decls
}

// splitGoFieldTag splits one field decl into [name+type, unquoted tag?]. The
// tag is the trailing Go-quoted literal at depth zero (a nested inline struct
// type keeps its own tags inside its braces, at depth > 0).
export function splitGoFieldTag(decl: string): [string, string | undefined] {
  let depth = 0
  for (let i = 0; i < decl.length; i++) {
    const c = decl[i]
    if (c === '{' || c === '[') {
      depth++
    } else if (c === '}' || c === ']') {
      depth--
    } else if (c === '"' && depth === 0) {
      return [decl.slice(0, i).trim(), unquoteGoString(decl.slice(i).trim())]
    }
  }
  return [decl, undefined]
}

// unquoteGoString unquotes a Go double-quoted string literal. strconv.Quote
// output is JSON-compatible for the escapes tags use (\" and \\); anything
// exotic falls back to a plain backslash strip.
export function unquoteGoString(lit: string): string {
  try {
    return JSON.parse(lit) as string
  } catch {
    return lit.slice(1, -1).replace(/\\(.)/g, '$1')
  }
}

// anonymousStructFields returns the parsed field list when the descriptor
// came from an inline struct{...} spelling, else null.
export function anonymousStructFields(desc: unknown): fieldMetadata[] | null {
  if (desc === null || typeof desc !== 'object') {
    return null
  }
  const fields = (desc as { anonymousStructFields?: unknown })
    .anonymousStructFields
  return Array.isArray(fields) ? (fields as fieldMetadata[]) : null
}

// isAnonymousStructType reports whether `t` (a field's parsed type
// descriptor, from parseAnonymousStructFields) denotes struct{...} or
// *struct{...} — the shapes decodeValueForType constructs via
// assignAnonymousStructFields rather than a registered struct's ctor, and
// so must not be left on the generic assignDecodedFieldValue path.
export function isAnonymousStructType(t: unknown): boolean {
  if (anonymousStructFields(t) !== null) {
    return true
  }
  if (typeof t === 'object' && t !== null && 'kind' in t) {
    const info = t as $.TypeInfo
    if ($.isPointerTypeInfo(info)) {
      return isAnonymousStructType(info.elemType)
    }
  }
  return false
}
// matchingBracketIndex returns the index of the ']' matching the '[' at
// `open`, or -1. Tracks nesting only — Go map key spellings carry no strings
// or further brackets in the shapes goTypeDescriptor parses (map keys are
// always basic types).
export function matchingBracketIndex(s: string, open: number): number {
  let depth = 0
  for (let i = open; i < s.length; i++) {
    if (s[i] === '[') depth++
    else if (s[i] === ']') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

export function isStructValue(
  value: unknown,
): value is Record<string, unknown> {
  return $.isStructObject(value)
}

export function isPlainObject(
  value: unknown,
): value is Record<string, unknown> {
  return (
    value !== null &&
    typeof value === 'object' &&
    !$.isNamedValueBox(value) &&
    !$.isArrayOrGoSlice(value) &&
    !$.isTypedSlice(value) &&
    !(value instanceof Map)
  )
}

// structFields returns the fields of a struct value: a named struct's from
// its class, an anonymous struct's from the descriptor it carries, else its
// own keys.
export function structFields(value: Record<string, unknown>): fieldMetadata[] {
  const fields = structFieldMetadata(value)
  if (fields.length !== 0) {
    return fields
  }
  const anonymous = anonymousStructValueFields(value)
  if (anonymous !== null) {
    return anonymous
  }
  return $.ownKeys(value).map((key) => ({ key, name: key }))
}

// anonymousStructValueFields returns the fields of an anonymous struct
// value, which carries its descriptor instead of a class, or null for any
// other value.
export function anonymousStructValueFields(
  value: unknown,
): fieldMetadata[] | null {
  if (
    value === null ||
    typeof value !== 'object' ||
    $.isArrayOrGoSlice(value)
  ) {
    return null
  }
  const info = resolveTypeInfo($.structValueTypeInfo(value))
  if (info === null || !$.isStructTypeInfo(info)) {
    return null
  }
  return info.fields.map((field) => ({
    key: $.structFieldRuntimeKey(field),
    name: field.name,
    type: field.type,
    ...(typeof field.tag === 'string' ? { tag: field.tag } : {}),
    ...(field.anonymous ? { anonymous: true } : {}),
    ...(typeof field.exported === 'boolean' ?
      { exported: field.exported }
    : {}),
  }))
}

// hasEmbeddedField reports whether an anonymous struct value's descriptor
// declares an embedded field, whose promoted fields encoding/json resolves
// through jsonStructFields as it does a named struct's.
export function hasEmbeddedField(value: unknown): boolean {
  return anonymousStructValueFields(value)?.some((f) => f.anonymous) ?? false
}

export function structFieldMetadata(value: unknown): fieldMetadata[] {
  if (value === null || typeof value !== 'object') {
    return []
  }
  const ctor = Reflect.get(value, 'constructor')
  if (
    ctor === null ||
    ctor === undefined ||
    (typeof ctor !== 'object' && typeof ctor !== 'function')
  ) {
    return []
  }
  const typeInfo = Reflect.get(ctor, '__typeInfo')
  if (
    typeInfo === null ||
    typeInfo === undefined ||
    typeof typeInfo !== 'object'
  ) {
    return []
  }
  const fields = Reflect.get(typeInfo, 'fields')
  if ($.isArrayOrGoSlice(fields)) {
    const out: fieldMetadata[] = []
    for (const field of fields) {
      if (!$.isStructFieldInfo(field)) {
        continue
      }
      const tag = field.tag
      out.push({
        key: $.structFieldRuntimeKey(field),
        name: field.name,
        type: field.type,
        ...(typeof tag === 'string' ? { tag } : {}),
        ...(field.anonymous ? { anonymous: true } : {}),
        ...(typeof field.exported === 'boolean' ? { exported: field.exported }
        : typeof field.pkgPath === 'string' && field.pkgPath !== '' ?
          { exported: false }
        : {}),
      })
    }
    return out
  }
  return []
}

// rawMessageTypeNames are the type spellings of json.RawMessage. With the
// encoding/json v2 implementation (the default since Go 1.27), RawMessage is
// an alias for jsontext.Value, so the compiler spells it that way.
const rawMessageTypeNames = new Set([
  'json.RawMessage',
  'encoding/json.RawMessage',
  'jsontext.Value',
  'encoding/json/jsontext.Value',
])

export function isRawMessageType(value: unknown): boolean {
  if (typeof value === 'string') {
    return rawMessageTypeNames.has(value)
  }
  if (!isPlainObject(value)) {
    return false
  }
  return (
    (typeof value.typeName === 'string' &&
      rawMessageTypeNames.has(value.typeName)) ||
    (typeof value.name === 'string' && rawMessageTypeNames.has(value.name))
  )
}

export function goError(err: unknown): $.GoError {
  if (
    err !== null &&
    typeof err === 'object' &&
    typeof (err as { Error?: unknown }).Error === 'function'
  ) {
    return err as $.GoError
  }
  if (err instanceof Error) {
    return $.toGoError(err)
  }
  return $.newError(String(err))
}

export function base64Encode(data: Uint8Array): string {
  let binary = ''
  for (const byte of data) {
    binary += String.fromCharCode(byte)
  }
  return btoa(binary)
}

// isByteSliceTypeInfo reports whether info describes a []byte, which JSON
// encodes as a base64 string.
export function isByteSliceTypeInfo(info: $.TypeInfo): boolean {
  if (!$.isSliceTypeInfo(info)) {
    return false
  }
  const elem = resolveTypeInfo(info.elemType)
  const name =
    elem === null ? info.elemType
    : $.isBasicTypeInfo(elem) ? elem.name
    : undefined
  return name === 'uint8' || name === 'byte'
}

export function base64Decode(text: string): Uint8Array {
  const binary = atob(text)
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i)
  }
  return out
}

export function escapeHTMLString(text: string): string {
  return text.replace(/[<>&\u2028\u2029]/g, (char) => {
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
}

// jsonFieldName returns the JSON name of a struct field: the name in its json
// tag, or the field name without one, or "" when the tag omits the field.
export function jsonFieldName(
  fieldName: string,
  tag: string | undefined,
): string {
  // Without a json tag the field keeps its name.
  const value = jsonTagValue(tag)
  if (value === undefined) {
    return fieldName
  }

  // The name is the part of the tag before the options.
  const name = value.split(',')[0]
  if (name === '-') {
    return ''
  }
  if (name === '') {
    return fieldName
  }
  return name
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
  if (!isValidFloat(n)) {
    return [0, $.newError(`strconv.ParseFloat: parsing "${n}": invalid syntax`)]
  }
  if (/^[+-]?nan$/i.test(n)) {
    return [Number.NaN, null]
  }
  if (/^\+?inf(?:inity)?$/i.test(n)) {
    return [Infinity, null]
  }
  if (/^-inf(?:inity)?$/i.test(n)) {
    return [-Infinity, null]
  }
  const value = Number.parseFloat(n)
  if (Number.isNaN(value)) {
    return [0, $.newError(`strconv.ParseFloat: parsing "${n}": invalid syntax`)]
  }
  if (!Number.isFinite(value) && !/^[+-]?(?:inf(?:inity)?|nan)$/i.test(n)) {
    return [
      value,
      $.newError(`strconv.ParseFloat: parsing "${n}": value out of range`),
    ]
  }
  return [value, null]
}

export function Number_Int64(n: Number): [bigint, $.GoError] {
  if (!/^[+-]?\d+$/.test(n)) {
    return [0n, $.newError(`strconv.ParseInt: parsing "${n}": invalid syntax`)]
  }
  const value = BigInt(n)
  const min = -(1n << 63n)
  const max = (1n << 63n) - 1n
  if (value < min || value > max) {
    const clamped = value < min ? min : max
    return [
      clamped,
      $.newError(`strconv.ParseInt: parsing "${n}": value out of range`),
    ]
  }
  return [value, null]
}

export function Number_String(n: Number): string {
  return n
}

// jsonv2Encoder and jsonv2Decoder are the parts of jsontext.Encoder and
// jsontext.Decoder used by the jsonv2 methods of Number, which the
// jsontext override does not otherwise provide.
interface jsonv2Encoder {
  WriteValue(value: $.Bytes): $.GoError
}

interface jsonv2Decoder {
  ReadValue(): [$.Bytes, $.GoError]
}

// jsonNumberPattern matches a JSON number literal.
const jsonNumberPattern = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/

// Number_MarshalJSONTo implements jsonv2.MarshalerTo, writing the number,
// or 0 if it is empty. Numbers are not stringified, since the encoder
// options are not available.
export function Number_MarshalJSONTo(
  n: Number,
  enc: jsonv2Encoder | $.VarRef<jsonv2Encoder> | null,
): $.GoError {
  const text = n === '' ? '0' : n
  if (!jsonNumberPattern.test(text)) {
    return $.newError(
      `cannot parse ${JSON.stringify(text)} as JSON number: invalid syntax`,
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
    if (!jsonNumberPattern.test(result)) {
      return $.newError(
        'json: cannot unmarshal JSON string into Go json.Number: invalid syntax',
      )
    }
  } else if (jsonNumberPattern.test(text)) {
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

export function isValidFloat(value: string): boolean {
  return /^[+-]?(?:(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|inf(?:inity)?|nan)$/i.test(
    value,
  )
}

// marshalerResult returns the RawJSON for the result of a MarshalJSON call.
export function marshalerResult(
  data: $.Slice<number>,
  err: $.GoError,
): RawJSON {
  if (err !== null) {
    throw new MarshalerError({ Err: err })
  }
  const raw = $.bytesToString(data)
  try {
    JSON.parse(raw) // validate; preserve exact token spelling below
  } catch (parseErr) {
    throw new MarshalerError({ Err: goError(parseErr) })
  }
  return new RawJSON(stripJSONWhitespace(raw))
}

// mapKeyTypeName returns the Go type string of a named map key type, such as
// "pkg.Tokens", or '' for an unnamed key type.
export function mapKeyTypeName(info: $.TypeInfo): string {
  if (typeof info.typeName === 'string' && info.typeName !== '') {
    return info.typeName
  }
  return info.kind === $.TypeKind.Basic ? '' : (info.name ?? '')
}

// integerKeyBits returns the bit size and signedness of an integer basic
// kind name, or null for a non-integer kind.
export function integerKeyBits(kind: string): [number, boolean] | null {
  switch (kind) {
    case 'int':
    case 'int64':
      return [64, true]
    case 'int8':
      return [8, true]
    case 'int16':
      return [16, true]
    case 'int32':
    case 'rune':
      return [32, true]
    case 'uint':
    case 'uint64':
    case 'uintptr':
      return [64, false]
    case 'uint8':
    case 'byte':
      return [8, false]
    case 'uint16':
      return [16, false]
    case 'uint32':
      return [32, false]
  }
  return null
}

// decodeMapKey converts a JSON object key to a Go map key of keyType, as
// encoding/json does, and passes it to assign: through UnmarshalText when a
// pointer to the key type implements encoding.TextUnmarshaler, as is for
// string kinds, and parsed as a decimal integer for integer kinds.
export function decodeMapKey(
  key: string,
  keyType: unknown,
  assign: Assign,
): void {
  // A key that is not of a basic type stays a string.
  const info = resolveTypeInfo(keyType)
  if (info === null || info.kind !== $.TypeKind.Basic) {
    assign(key)
    return
  }

  // A key type with UnmarshalText decodes itself.
  if (hasTextMethod(info, 'UnmarshalText')) {
    unmarshalText(key, info, assign)
    return
  }

  // A string key stays a string, and an integer key is parsed.
  const kind = info.name ?? ''
  const bits = integerKeyBits(kind)
  if (bits === null) {
    assign(key)
    return
  }

  // The text must be a decimal integer.
  const typeName = mapKeyTypeName(info)
  const [size, signed] = bits
  const typeError = () =>
    new UnmarshalTypeError({
      Value: 'number ' + key,
      Type: typeName !== '' ? typeName : kind,
    })
  if (!/^-?[0-9]+$/.test(key)) {
    throw typeError()
  }

  // The integer must fit the key type.
  const n = BigInt(key)
  const min = signed ? -(BigInt(1) << BigInt(size - 1)) : BigInt(0)
  const max =
    signed ?
      (BigInt(1) << BigInt(size - 1)) - BigInt(1)
    : (BigInt(1) << BigInt(size)) - BigInt(1)
  if (n < min || n > max) {
    throw typeError()
  }

  // A 64-bit integer is a bigint, as elsewhere in the runtime.
  assign(
    kind === 'int64' || kind === 'uint64' || kind === 'uintptr' ? n : Number(n),
  )
}

// Assign receives a decoded value. It is called after decoding returns when
// the value comes from an UnmarshalText method that suspends.
export type Assign = (value: unknown) => void

// unmarshalText decodes text into a value of the named basic type described
// by info, through the UnmarshalText method of a pointer to it, and passes
// the value to assign. When UnmarshalText suspends, inside a Unmarshal that
// awaits its unmarshalers (see pendingUnmarshals), assign is called once it
// completes.
export function unmarshalText(
  text: string,
  info: $.TypeInfo,
  assign: Assign,
): void {
  // UnmarshalText is called on a pointer to a zero value of the type.
  const typeName = mapKeyTypeName(info)
  const method = $.namedValueMethods('*' + typeName)!.methods.UnmarshalText
  const kind = info.name ?? ''
  const bits = integerKeyBits(kind)
  const zero: unknown =
    bits === null ? ''
    : kind === 'int64' || kind === 'uint64' || kind === 'uintptr' ? BigInt(0)
    : 0
  const ref = $.varRef(zero)
  const err = method(ref, $.stringToBytes(text)) as
    | $.GoError
    | PromiseLike<$.GoError>

  // A method that suspends is awaited by Unmarshal, which then assigns the value.
  if (err instanceof Promise) {
    if (pendingState.unmarshals === null) {
      throw $.newError('json: asynchronous UnmarshalText is unsupported')
    }
    pendingState.unmarshals.push(
      err.then((result: $.GoError) => {
        if (result === null || result === undefined) {
          assign(ref.value)
          return null
        }
        return result
      }),
    )
    return
  }

  // A method that returned is assigned at once.
  if (err !== null && err !== undefined) {
    throw err
  }
  assign(ref.value)
}

// encodeMapKey returns the JSON object key text for a Go map key of keyType,
// as encoding/json does: through MarshalText when the key type implements
// encoding.TextMarshaler, and as its decimal or string value otherwise.
export function encodeMapKey(key: unknown, keyType: unknown): string {
  // A key type with MarshalText encodes itself.
  const info = resolveTypeInfo(keyType)
  const typeName = info !== null ? mapKeyTypeName(info) : ''
  const marshalText =
    typeName !== '' ?
      $.namedValueMethods(typeName)?.methods.MarshalText
    : undefined
  if (marshalText !== undefined) {
    const result = marshalText(key)
    if (result instanceof Promise) {
      throw new MarshalerError({
        Err: $.newError('json: asynchronous MarshalText is unsupported'),
      })
    }
    const [data, err] = result as [$.Slice<number>, $.GoError]
    if (err !== null) {
      throw new MarshalerError({ Err: err })
    }
    return $.bytesToString(data)
  }

  // Any other key is its string value.
  return String(key)
}

// hasTextMethod reports whether the named basic type described by info (or
// a pointer to it, for UnmarshalText) has the given encoding.TextMarshaler
// or encoding.TextUnmarshaler method.
export function hasTextMethod(
  info: $.TypeInfo,
  method: 'MarshalText' | 'UnmarshalText',
): boolean {
  // Only a named basic type has these methods.
  if (info.kind !== $.TypeKind.Basic) {
    return false
  }
  const typeName = mapKeyTypeName(info)
  if (typeName === '') {
    return false
  }

  // UnmarshalText has a pointer receiver.
  const name = method === 'UnmarshalText' ? '*' + typeName : typeName
  return $.namedValueMethods(name)?.methods[method] !== undefined
}

// resolveTypeInfo normalizes a type descriptor (an inline TypeInfo object, or
// a qualified type-name string like "pkg.MyStruct") into a TypeInfo, looking
// up named types via $.getTypeByName. Returns null when the descriptor is
// missing or names a type the runtime has no registration for (e.g. a basic
// type name like "uint8" — those are handled as plain values).
export function resolveTypeInfo(t: unknown): $.TypeInfo | null {
  if (typeof t === 'string') {
    return ($.getTypeByName(t) as $.TypeInfo | undefined) ?? null
  }
  if (typeof t === 'object' && t !== null && 'kind' in t) {
    return t as $.TypeInfo
  }
  return null
}
