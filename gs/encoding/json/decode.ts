import * as $ from '@goscript/builtin/index.js'

import {
  InvalidUnmarshalError,
  SyntaxError,
  UnmarshalTypeError,
  goError,
  goType,
} from './errors.js'
import { ParseFloat } from '@goscript/strconv/index.js'

import { numberBox, numberPattern } from './number.js'
import {
  checkString,
  checkValid,
  scanValue,
  skipSpace,
  unquote,
} from './scan.js'
import {
  type Elements,
  type Field,
  type Method,
  Place,
  type Type,
  anyType,
  dynamicValue,
  findMethod,
  foldName,
  integerBits,
  isByte,
  isInterface,
  isNumber,
  isRawMessage,
  isTime,
  newPointer,
  pointee,
  structFields,
  typeOf,
  typeOfContent,
  zeroValue,
} from './types.js'

export interface DecodeOptions {
  disallowUnknownFields?: boolean
  useNumber?: boolean
}

// unmarshal decodes text, which may have been checked to be one valid value,
// into the value that v points to. If a method that it calls suspends, it returns a promise of the
// error instead, which the compiler awaits in a program with such methods
// (see asyncWhenMethods in meta.json).
export function unmarshal(
  text: string,
  v: unknown,
  opts: DecodeOptions = {},
  checked = false,
): $.GoError {
  if (v === null || v === undefined) {
    return new InvalidUnmarshalError()
  }
  const { value, type } = dynamicValue(v)
  const place =
    type !== null && $.isPointerTypeInfo(type) ? pointee(value) : null
  if (type === null || place === null) {
    return new InvalidUnmarshalError({ Type: type && goType(type) })
  }
  const elem = typeOf((type as $.PointerTypeInfo).elemType)
  const decoder = new ValueDecoder(text, opts, elem)
  try {
    if (!checked) {
      checkValid(text)
    }
    decoder.decode(place, elem)
  } catch (err) {
    return goError(err)
  }
  return decoder.result()
}

// Target is where a value is decoded to once pointers to it are followed.
interface Target {
  place: Place
  type: Type
  // unmarshalJSON or unmarshalText decodes the value, if its type has it.
  unmarshalJSON?: Method
  unmarshalText?: Method
}

// ValueDecoder decodes valid JSON text by the type of its target, as Go does,
// which goes on after a value that does not fit and reports the first one.
class ValueDecoder {
  private pos = 0
  // path holds the keys and indexes that lead to the current value.
  private readonly path: (string | number)[] = []
  private err: $.GoError = null
  // pending holds the methods that suspended and what follows them, each of
  // which starts after the last ends, as they may use each other's results.
  private pending: Promise<void> | null = null

  constructor(
    private readonly text: string,
    private readonly opts: DecodeOptions,
    private readonly root: Type,
  ) {}

  // result returns the first error once all methods have returned.
  public result(): $.GoError {
    return this.pending === null ?
        this.err
      : $.awaitedResult(this.pending.then(() => this.err))
  }

  // decode decodes the next value into place.
  public decode(place: Place, type: Type, quoted = false): void {
    this.pos = skipSpace(this.text, this.pos)
    switch (this.text[this.pos]) {
      case '{':
        this.object(place, type)
        return
      case '[':
        this.array(place, type)
        return
    }
    const start = this.pos
    this.pos = scanValue(this.text, start)
    this.literal(this.text.slice(start, this.pos), place, type, quoted)
  }

  private saveError(err: $.GoError): void {
    this.err ??= err
  }

  // typeError reports a value that does not fit a type.
  private typeError(
    value: string,
    type: Type,
    err: $.GoError = null,
    offset = this.pos,
  ): void {
    // The errors of a Number, which decodes itself, do not say where it is.
    if (isNumber(type)) {
      this.saveError(
        new UnmarshalTypeError({ Value: value, Type: goType(type!), Err: err }),
      )
      return
    }
    const inField = this.path.length > 0
    const root =
      (inField && this.root !== null && $.typeInfoGoString(this.root)) || ''
    this.saveError(
      new UnmarshalTypeError({
        Value: value,
        Type: goType(type ?? 'interface {}'),
        Offset: BigInt(offset),
        Struct:
          /^[\p{L}_][\p{L}\p{Nd}_]*\.(.+)$/su.exec($.goTypeString(root))?.[1] ??
          '',
        Field: this.path.join('.'),
        Err: err,
      }),
    )
  }

  // call runs a method that decodes data and then what follows it.
  private call(method: Method, data: string, then?: () => void): void {
    const run = () => method($.stringToBytes(data) as never)
    if (this.pending !== null) {
      this.pending = this.pending.then(async () => {
        this.saveError((await run()) as $.GoError)
        then?.()
      })
      return
    }
    const err = run()
    if (err instanceof Promise) {
      this.pending = err.then((e: $.GoError) => {
        this.saveError(e)
        then?.()
      })
      return
    }
    this.saveError(err as $.GoError)
    then?.()
  }

  // afterCalls runs fn once the methods called since pending have returned.
  private afterCalls(pending: Promise<void> | null, fn: () => void): void {
    if (this.pending === pending || this.pending === null) {
      fn()
    } else {
      this.pending = this.pending.then(fn)
    }
  }

  // target follows the pointers at place to the value to decode into, making
  // values for nil pointers, up to a type that decodes itself. A null stops
  // at the first pointer, which it sets.
  private target(place: Place, type: Type, isNull: boolean): Target {
    for (;;) {
      type ??= typeOfContent(place.value)
      const unmarshalJSON = findMethod(place, type, 'UnmarshalJSON', true)
      if (unmarshalJSON !== null) {
        return { place, type, unmarshalJSON }
      }
      if (!isNull) {
        const unmarshalText = findMethod(place, type, 'UnmarshalText', true)
        if (unmarshalText !== null) {
          return { place, type, unmarshalText }
        }
      }

      // Go also decodes into what a pointer in an interface points to.
      let pointer = type
      let value = place.value
      if (isInterface(type)) {
        if (value === null || value === undefined) {
          return { place, type }
        }
        ;({ value, type: pointer } = dynamicValue(value))
      }
      if (pointer === null || !$.isPointerTypeInfo(pointer)) {
        return { place, type }
      }
      const elem = typeOf(pointer.elemType)
      const inner = pointee(value)
      if (isInterface(type)) {
        // An interface that points to itself is decoded into, as in Go.
        if (
          inner === null ||
          (isInterface(elem) && inner.value === place.value) ||
          (isNull && !(elem !== null && $.isPointerTypeInfo(elem)))
        ) {
          return { place, type }
        }
        place = inner
      } else if (isNull) {
        return { place, type }
      } else if (inner === null) {
        place.value = newPointer(elem)
        place = pointee(place.value)!
      } else {
        place = inner
      }
      type = elem
    }
  }

  // composite returns the target of an array or object whose type does not
  // decode itself, or null once the value has been passed over.
  private composite(kind: string, place: Place, type: Type): Target | null {
    const start = this.pos
    const target = this.target(place, type, false)
    if (isRawMessage(target.type)) {
      this.pos = scanValue(this.text, start)
      target.place.value = $.stringToBytes(this.text.slice(start, this.pos))
      return null
    }
    if (isTime(target.type)) {
      this.mismatch(kind, target.type)
      return null
    }
    if (target.unmarshalJSON !== undefined) {
      this.pos = scanValue(this.text, start)
      this.call(target.unmarshalJSON, this.text.slice(start, this.pos))
      return null
    }
    if (target.unmarshalText !== undefined) {
      this.mismatch(kind, target.type, notString)
      return null
    }
    return target
  }

  // mismatch passes over an array or object that does not fit a type.
  private mismatch(kind: string, type: Type, err: $.GoError = null): void {
    const offset = isInterface(type) ? this.pos : this.pos + 1
    this.typeError(kind, type, err, offset)
    this.pos = scanValue(this.text, this.pos)
  }

  // next moves past the comma after an element, or past the end, which it
  // reports.
  private next(): boolean {
    this.pos = skipSpace(this.text, this.pos) + 1
    return this.text[this.pos - 1] === ','
  }

  // open moves past the start of an array or object and reports whether it
  // has elements; if not, it moves past its end.
  private open(): boolean {
    this.pos = skipSpace(this.text, this.pos + 1)
    const c = this.text[this.pos]
    if (c !== ']' && c !== '}') {
      return true
    }
    this.pos++
    return false
  }

  // elements decodes each element of an array with decode.
  private elements(decode: (i: number) => void): number {
    let i = 0
    for (let more = this.open(); more; more = this.next()) {
      this.path.push(i)
      decode(i++)
      this.path.pop()
    }
    return i
  }

  private array(at: Place, declared: Type): void {
    const target = this.composite('array', at, declared)
    if (target === null) {
      return
    }
    const { place, type } = target
    if (isAny(type)) {
      place.value = this.any()
      return
    }

    // An array has elements to decode into, and any others are left out.
    if (type !== null && $.isArrayTypeInfo(type)) {
      const elem = typeOf(type.elemType)
      const array = place.value as Elements
      let n = this.elements((i) => {
        if (i < type.length) {
          this.decode(new Place(array, i), elem)
        } else {
          this.pos = scanValue(this.text, this.pos)
        }
      })
      for (; n < type.length; n++) {
        array[n] = zeroValue(elem)
      }
      return
    }
    if (type === null || !$.isSliceTypeInfo(type)) {
      this.mismatch('array', type)
      return
    }

    // The elements of a slice are decoded into until none are left, as in
    // Go, and the rest is appended to it.
    const elem = typeOf(type.elemType)
    const old = place.value as $.Slice<unknown>
    const length = $.len(old)
    const pending = this.pending
    const added: unknown[] = []
    const n = this.elements((i) => {
      if (i < length) {
        const element = $.indexRef(old!, i) as $.VarRef<unknown>
        this.decode(new Place(element, 'value'), elem)
        return
      }
      const element = zeroValue(elem)
      added.push(element)
      this.decode(new Place(added as Elements, i - length), elem)
    })
    this.afterCalls(pending, () => {
      if (added.length === 0 && n > 0) {
        place.value = $.goSlice(place.value as $.Slice<unknown>, 0, n)
        return
      }
      const typed = elem?.kind === $.TypeKind.Basic ? elem.name : undefined
      const ctor = $.typedSliceConstructor($.typedSliceHintOfBasic(typed))
      const slice = (ctor?.from(added as number[]) ?? added) as unknown[]
      place.value = length === 0 || n === 0 ? slice : $.append(old, ...slice)
    })
  }

  private object(at: Place, declared: Type): void {
    const target = this.composite('object', at, declared)
    if (target === null) {
      return
    }
    const { place, type } = target
    if (isAny(type)) {
      place.value = this.any()
    } else if (type !== null && $.isMapTypeInfo(type)) {
      this.map(place, type)
    } else if (type !== null && $.isStructTypeInfo(type)) {
      this.struct(place.value as Record<string, unknown>, type)
    } else {
      this.mismatch('object', type)
    }
  }

  // members decodes the value of each key of an object with decode.
  private members(decode: (key: string) => void): void {
    for (let more = this.open(); more; more = this.next()) {
      const key = this.key()
      this.path.push(key)
      decode(key)
      this.path.pop()
    }
  }

  // key returns the next key, moving past it and its colon.
  private key(): string {
    const start = skipSpace(this.text, this.pos)
    this.pos = scanValue(this.text, start)
    const key = unquote(this.text.slice(start, this.pos))
    this.pos = skipSpace(this.text, this.pos) + 1
    return key
  }

  private map(place: Place, type: $.MapTypeInfo): void {
    const keyType = typeOf(type.keyType)
    const elemType = typeOf(type.elemType)
    const map = (place.value ??= new Map()) as Map<unknown, unknown>
    this.members((name) => {
      // An entry is set once the methods of its key and element return.
      const pending = this.pending
      const key = this.mapKey(name, keyType)
      const elem = Place.of(zeroValue(elemType))
      this.decode(elem, elemType)
      if (key !== null) {
        this.afterCalls(pending, () => map.set(key.value, elem.value))
      }
    })
  }

  // mapKey returns the place of a map key, or null if it does not fit.
  private mapKey(name: string, type: Type): Place | null {
    const key = Place.of(zeroValue(type))
    const unmarshalText = findMethod(key, type, 'UnmarshalText', true)
    if (unmarshalText !== null) {
      // An entry whose key fails to decode is left out.
      this.call(unmarshalText, name)
      return this.err !== null && this.pending === null ? null : key
    }
    if (type?.kind === $.TypeKind.Basic && type.name === 'string') {
      key.value = name
      return key
    }
    const value =
      type?.kind === $.TypeKind.Basic ? parseInteger(name, type.name!) : null
    if (value !== null) {
      key.value = value
      return key
    }
    // Go 1.27 reads a float key from number text.
    const isFloat =
      type?.kind === $.TypeKind.Basic &&
      (type.name === 'float32' || type.name === 'float64')
    if (isFloat) {
      const parsed = parseFloatKey(name, type.name!)
      if (parsed !== null) {
        key.value = parsed
        return key
      }
    }

    // The error is at the end of the key, before the colon.
    const isInteger = integerBits(type?.name ?? '') !== null
    const offset = this.text.lastIndexOf('"', this.pos - 1) + 1
    this.typeError(
      isInteger || isFloat ? 'number ' + name : 'string',
      type,
      null,
      offset,
    )
    return null
  }

  private struct(
    struct: Record<string, unknown>,
    type: $.StructTypeInfo,
  ): void {
    const fields = structFields(type)
    this.members((name) => {
      const field = fields.byName.get(name) ?? fields.byFold.get(foldName(name))
      const owner = field && this.embedded(struct, field, type)
      if (owner) {
        this.decode(new Place(owner, field.key), field.type, field.quoted)
        return
      }
      if (field === undefined && this.opts.disallowUnknownFields) {
        this.saveError(
          $.newError(`json: unknown field ${JSON.stringify(name)}`),
        )
      }
      this.pos = scanValue(this.text, this.pos)
    })
  }

  // embedded returns the struct that holds a field, making those that nil
  // embedded pointers lead to.
  private embedded(
    struct: Record<string, unknown>,
    field: Field,
    type: Type,
  ): Record<string, unknown> | null {
    for (const { key, elem, exported } of field.embedded) {
      if (elem !== null && pointee(struct[key]) === null) {
        if (!exported) {
          this.typeError(
            literalKind(this.text[skipSpace(this.text, this.pos)]),
            type,
            $.newError('cannot set embedded pointer to unexported struct type'),
          )
          return null
        }
        struct[key] = newPointer(elem)
      }
      struct = (
        elem !== null ?
          pointee(struct[key])!.value
        : struct[key]) as Record<string, unknown>
    }
    return struct
  }

  // any decodes the next value as an interface without methods holds it.
  private any(): unknown {
    this.pos = skipSpace(this.text, this.pos)
    switch (this.text[this.pos]) {
      case '[': {
        const out: unknown[] = []
        this.elements(() => out.push(this.any()))
        return $.interfaceValue(out, '[]interface {}', anySliceType)
      }
      case '{': {
        const out = new Map<string, unknown>()
        this.members((key) => out.set(key, this.any()))
        return $.interfaceValue(out, 'map[string]interface {}', anyMapType)
      }
    }
    const start = this.pos
    this.pos = scanValue(this.text, start)
    return this.anyLiteral(this.text.slice(start, this.pos))
  }

  private anyLiteral(literal: string): unknown {
    switch (literal[0]) {
      case 'n':
        return null
      case 't':
      case 'f':
        return literal === 'true'
      case '"':
        return unquote(literal)
    }
    if (this.opts.useNumber) {
      return numberBox(literal)
    }
    const value = Number(literal)
    if (!Number.isFinite(value)) {
      this.typeError('number ' + literal, $.basicType('float64'))
      return $.basicInterfaceValue(0, 'float64')
    }
    return $.basicInterfaceValue(value, 'float64')
  }

  // literal stores a null, bool, string or number, which is in a string if
  // quoted is set.
  private literal(
    literal: string,
    at: Place,
    declared: Type,
    quoted: boolean,
  ): void {
    // A null in a string is one too, except for a Number.
    const isNull =
      literal === 'null' ||
      (quoted && literal === '"null"' && !isNumber(pointedTo(declared)))
    const target = this.target(at, declared, isNull)
    const { place, type } = target
    if (isRawMessage(type)) {
      place.value = $.stringToBytes(literal)
      return
    }
    const kind = literalKind(literal)
    if (isTime(type) && kind !== 'string' && !isNull) {
      this.typeError(kind, type)
      return
    }
    if (target.unmarshalJSON !== undefined) {
      // Go passes the text of a time on without its escapes.
      const text =
        isTime(type) && kind === 'string' ? `"${unquote(literal)}"` : literal
      this.call(target.unmarshalJSON, text)
      return
    }
    if (target.unmarshalText !== undefined) {
      if (kind === 'string') {
        this.call(target.unmarshalText, unquote(literal))
      } else {
        this.typeError(kind, type, notString)
      }
      return
    }
    if (isNull) {
      if (type === null || nilKinds.has(type.kind)) {
        place.value = null
      }
      return
    }
    if (isAny(type)) {
      place.value = this.anyLiteral(literal)
      return
    }
    if (type === null || type.kind !== $.TypeKind.Basic) {
      if (
        kind === 'string' &&
        type !== null &&
        $.isSliceTypeInfo(type) &&
        isByte(typeOf(type.elemType))
      ) {
        this.bytes(unquote(literal), place, type)
        return
      }
      const inside = type !== null && $.isInterfaceTypeInfo(type)
      this.typeError(
        kind,
        type,
        null,
        inside ? this.pos - literal.length : this.pos,
      )
      return
    }
    if (quoted) {
      this.quotedLiteral(literal, kind, place, type)
      return
    }
    this.basic(literal, kind, place, type)
  }

  // bytes stores the bytes that a string encodes in base64.
  private bytes(encoded: string, place: Place, type: Type): void {
    encoded = encoded.replace(/[\r\n]+/g, '')
    const [valid] = /^(?:[a-z\d+/]{4})*(?:[a-z\d+/]{2}==|[a-z\d+/]{3}=)?/i.exec(
      encoded,
    )!
    if (valid !== encoded) {
      const at = valid.length
      const err = `illegal base64 data at input byte ${at}`
      this.typeError('string', type, $.newError(err))
      return
    }
    place.value = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
  }

  // quotedLiteral stores the literal in a string, for the string option.
  private quotedLiteral(
    literal: string,
    kind: string,
    place: Place,
    type: $.BasicTypeInfo,
  ): void {
    if (kind !== 'string') {
      this.typeError(kind, type)
      return
    }
    const inner = unquote(literal)
    if (isNumber(type)) {
      this.basic(literal, kind, place, type)
      return
    }
    if (type.name === 'string') {
      try {
        checkString(inner)
      } catch (err) {
        // Go leaves the offset out of this error.
        if (err instanceof SyntaxError) {
          err.Offset = 0n
        }
        this.typeError(kind, type, goError(err))
        return
      }
      place.value = unquote(inner)
    } else if (type.name === 'bool') {
      if (inner !== 'true' && inner !== 'false') {
        this.typeError(`string ${literal}`, type, invalidSyntax)
        return
      }
      place.value = inner === 'true'
    } else {
      this.number(inner, place, type)
    }
  }

  // basic stores a literal in a value of a basic type.
  private basic(
    literal: string,
    kind: string,
    place: Place,
    type: $.BasicTypeInfo,
  ): void {
    if (isNumber(type) && (kind === 'number' || kind === 'string')) {
      const text = kind === 'string' ? unquote(literal) : literal
      if (!numberPattern.test(text)) {
        this.typeError('string ' + literal, type, invalidSyntax)
        return
      }
      place.value = text
    } else if (kind === 'string' && type.name === 'string') {
      place.value = unquote(literal)
    } else if (kind === 'bool' && type.name === 'bool') {
      place.value = literal === 'true'
    } else if (kind === 'number' && isNumeric(type.name!)) {
      this.number(literal, place, type)
    } else {
      this.typeError(kind, type)
    }
  }

  // number stores a number in a value of a numeric type.
  private number(literal: string, place: Place, type: $.BasicTypeInfo): void {
    let value: number | bigint | null = null
    if (integerBits(type.name!) !== null) {
      value = parseInteger(literal, type.name!)
    } else if (numberPattern.test(literal)) {
      const float = Number(literal)
      value = type.name === 'float32' ? Math.fround(float) : float
    }
    if (value === null || value === Infinity || value === -Infinity) {
      this.typeError('number ' + literal, type)
      return
    }
    place.value = value
  }
}

const anySliceType = $.sliceType(anyType)
const anyMapType = $.mapType($.basicType('string'), anyType)

const notString = $.newError('JSON value must be string type')
const invalidSyntax = $.newError('invalid syntax')

// nilKinds are the kinds of types that a null sets to nil.
const nilKinds = new Set([
  $.TypeKind.Interface,
  $.TypeKind.Pointer,
  $.TypeKind.Map,
  $.TypeKind.Slice,
])

// isAny reports whether any value fits an interface type.
function isAny(type: Type): boolean {
  return (
    type === null || ($.isInterfaceTypeInfo(type) && type.methods.length === 0)
  )
}

function isNumeric(name: string): boolean {
  return name.startsWith('float') || integerBits(name) !== null
}

// pointedTo returns the type that pointers of type lead to.
function pointedTo(type: Type): Type {
  while (type !== null && $.isPointerTypeInfo(type)) {
    type = typeOf(type.elemType)
  }
  return type
}

// literalKind names the kind of the value that starts as literal does.
function literalKind(literal: string): string {
  switch (literal[0]) {
    case '"':
      return 'string'
    case 't':
    case 'f':
      return 'bool'
    case 'n':
      return 'null'
    case '{':
      return 'object'
    case '[':
      return 'array'
  }
  return 'number'
}

// parseFloatKey returns the float of the type with the given name that text
// spells, as Go's ParseFloat reads a map key, or null if it spells none.
function parseFloatKey(text: string, name: string): number | null {
  const [value, err] = ParseFloat(text, name === 'float32' ? 32 : 64)
  return err === null ? value : null
}

// parseInteger returns the integer of the type with the given name that text
// is in decimal, or null if there is none.
function parseInteger(text: string, name: string): number | bigint | null {
  const bits = integerBits(name)
  if (bits === null || !/^-?[0-9]+$/.test(text)) {
    return null
  }
  const [size, signed] = bits
  if (!signed && text[0] === '-') {
    return null
  }
  const wide = size === 64 && typeof $.basicZeroValue(name) === 'bigint'
  if (size < 64 || text.length < 16) {
    const n = Number(text)
    const max = 2 ** (signed ? size - 1 : size)
    if (n >= max || n < (signed ? -max : 0)) {
      return null
    }
    return wide ? BigInt(n) : n
  }
  const n = BigInt(text)
  if ((signed ? BigInt.asIntN(size, n) : BigInt.asUintN(size, n)) !== n) {
    return null
  }
  return wide ? n : Number(n)
}
