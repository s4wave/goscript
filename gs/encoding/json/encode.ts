import * as $ from '@goscript/builtin/index.js'

import {
  MarshalerError,
  UnsupportedTypeError,
  UnsupportedValueError,
  goError,
  goType,
} from './errors.js'
import { numberPattern } from './number.js'
import { checkValid, compact, escapeHTML, quote } from './scan.js'
import {
  type Elements,
  type Field,
  Place,
  type Type,
  dynamicValue,
  findMethod,
  integerBits,
  isByte,
  isInterface,
  isNumber,
  isRawMessage,
  isTime,
  nilPointerMethod,
  pointee,
  structFields,
  typeOf,
  zeroValue,
} from './types.js'

// marshal returns the JSON text of v, or a promise of it if a method that it
// calls suspends.
export function marshal(
  v: unknown,
  html: boolean,
): [string, $.GoError] | Promise<[string, $.GoError]> {
  const encoder = new ValueEncoder(html)
  try {
    encoder.encode(Place.of(v), null, false)
  } catch (err) {
    return ['', goError(err)]
  }
  return encoder.result()
}

// maxPointers is how many pointers, maps and slices may nest before they are
// recorded to find a cycle.
const maxPointers = 1000

type MarshalResult = [$.Slice<number>, $.GoError]

// ValueEncoder encodes values by their types, as Go does.
class ValueEncoder {
  private out = ''
  // parts holds the text before out, with the results of the methods that
  // suspended in their places.
  private readonly parts: (string | Promise<string>)[] = []
  private depth = 0
  private readonly seen = new Set<unknown>()

  constructor(private readonly html: boolean) {}

  public result(): [string, $.GoError] | Promise<[string, $.GoError]> {
    if (this.parts.length === 0) {
      return [this.out, null]
    }
    // All are awaited together, so that no rejection is left unobserved.
    return Promise.all([...this.parts, this.out]).then(
      (parts): [string, $.GoError] => [parts.join(''), null],
      (err: unknown): [string, $.GoError] => ['', goError(err)],
    )
  }

  // encode writes the value at place. An addressable value has the methods
  // with pointer receivers too.
  public encode(
    place: Place,
    type: Type,
    addressable: boolean,
    quoted = false,
  ): void {
    // The value in an interface has a type of its own.
    if (isInterface(type)) {
      if (place.value === null || place.value === undefined) {
        this.out += 'null'
        return
      }
      const held = dynamicValue(place.value)
      if (this.nilMethod(held.value, held.type, type)) {
        return
      }
      type = held.type
      place = Place.of(held.value)
      addressable = false
    }
    if (type !== null && $.isPointerTypeInfo(type)) {
      const inner = pointee(place.value)
      if (inner === null) {
        this.out += 'null'
        return
      }
      const elem = typeOf(type.elemType)
      this.nest(inner.value, type, () => this.encode(inner, elem, true, quoted))
      return
    }
    if (this.special(place, type, addressable, quoted)) {
      return
    }

    const value = place.value
    switch (type?.kind) {
      case $.TypeKind.Basic:
        this.out +=
          quoted ?
            quote(this.basic(value, type), this.html)
          : this.basic(value, type)
        return
      case $.TypeKind.Struct:
        this.struct(value as Record<string, unknown>, type, addressable)
        return
      case $.TypeKind.Map:
        if (value === null) {
          break
        }
        this.nest(value, type, () =>
          this.map(value as Map<unknown, unknown>, type),
        )
        return
      case $.TypeKind.Slice:
        if (value === null) {
          break
        }
        if (isPlainByte(typeOf(type.elemType))) {
          this.out += `"${btoa($.bytesToString(value as $.Bytes))}"`
          return
        }
        this.nest(value, type, () =>
          this.elements(value as $.Slice<unknown>, type.elemType, true),
        )
        return
      case $.TypeKind.Array:
        this.elements(value as $.Slice<unknown>, type.elemType, addressable)
        return
      default:
        throw new UnsupportedTypeError({ Type: type && goType(type) })
    }
    this.out += 'null'
  }

  // nilMethod calls the method of an interface that encodes values for the nil
  // pointer in it, and reports whether the interface has one. Go writes null
  // for a nil pointer in any other interface.
  private nilMethod(value: unknown, type: Type, declared: Type): boolean {
    if (
      declared === null ||
      !$.isInterfaceTypeInfo(declared) ||
      type === null ||
      !$.isPointerTypeInfo(type) ||
      pointee(value) !== null
    ) {
      return false
    }
    for (const name of ['MarshalJSON', 'MarshalText']) {
      if (declared.methods.some((m) => m.name === name)) {
        const elem = typeOf(type.elemType)
        const method = nilPointerMethod(elem, name)
        if (method !== null) {
          this.append(method() as MarshalResult, elem, name)
          return true
        }
      }
    }
    return false
  }

  // special writes a value that encodes itself and reports whether it did.
  private special(
    place: Place,
    type: Type,
    addressable: boolean,
    quoted: boolean,
  ): boolean {
    if (isRawMessage(type)) {
      const raw = $.bytesToString(place.value as $.Bytes)
      const isNil = place.value === null
      this.out += isNil ? 'null' : this.raw(raw, type, 'MarshalJSON')
      return true
    }
    if (isNumber(type)) {
      const text = (place.value as string) || '0'
      if (!numberPattern.test(text)) {
        throw new MarshalerError({
          Type: goType($.pointerType(type!)),
          Err: $.newError(
            `cannot parse ${quote(text, false)} as JSON number: invalid syntax`,
          ),
          sourceFunc: 'MarshalJSONTo',
        })
      }
      this.out += quoted ? quote(text, this.html) : text
      return true
    }
    for (const name of ['MarshalJSON', 'MarshalText']) {
      const method = findMethod(place, type, name, addressable)
      if (method === null) {
        continue
      }
      this.append(method() as MarshalResult, type, name)
      return true
    }
    return false
  }

  // append writes the result of a method, which may have suspended.
  private append(
    result: MarshalResult | Promise<MarshalResult>,
    type: Type,
    name: string,
  ): void {
    if (result instanceof Promise) {
      const text = result.then((r) => this.marshaled(r, type, name))
      // The rejection is reported when result awaits all of the parts.
      text.catch(() => {})
      this.parts.push(this.out, text)
      this.out = ''
    } else {
      this.out += this.marshaled(result, type, name)
    }
  }

  // marshaled returns the text for the result of a method.
  private marshaled(
    [data, err]: MarshalResult,
    type: Type,
    name: string,
  ): string {
    if (err !== null) {
      throw marshalerError(isTime(type) ? timeError(err) : err, type, name)
    }
    const text = $.bytesToString(data)
    return name === 'MarshalText' ?
        quote(text, this.html)
      : this.raw(text, type, name)
  }

  // raw returns JSON that a method made as it is written.
  private raw(text: string, type: Type, name: string): string {
    try {
      checkValid(text)
    } catch (err) {
      throw marshalerError(goError(err), type, name)
    }
    const compacted = compact(text)
    return this.html ? escapeHTML(compacted) : compacted
  }

  // nest runs encode for what value points to, unless it is in itself.
  private nest(value: unknown, type: Type, encode: () => void): void {
    const recorded = ++this.depth > maxPointers
    if (recorded) {
      if (this.seen.has(value)) {
        const name = $.typeInfoGoString(type!) ?? ''
        throw new UnsupportedValueError({
          Value: value,
          Str: 'encountered a cycle via ' + name,
        })
      }
      this.seen.add(value)
    }
    encode()
    if (recorded) {
      this.seen.delete(value)
    }
    this.depth--
  }

  private basic(value: unknown, type: $.BasicTypeInfo): string {
    switch (typeof value) {
      case 'string':
        return quote(value, this.html)
      case 'boolean':
      case 'bigint':
        return String(value)
      case 'number':
        return numberText(value, type)
    }
    throw new UnsupportedTypeError({ Type: goType(type) })
  }

  private elements(
    list: $.Slice<unknown>,
    elemType: $.TypeInfo | string | undefined,
    addressable: boolean,
  ): void {
    const elem = typeOf(elemType)
    const array = $.asArray(list) as Elements
    this.out += '['
    for (let i = 0; i < array.length; i++) {
      if (i > 0) {
        this.out += ','
      }
      this.encode(new Place(array, i), elem, addressable)
    }
    this.out += ']'
  }

  private map(map: Map<unknown, unknown>, type: $.MapTypeInfo): void {
    const keyType = typeOf(type.keyType)
    const elem = typeOf(type.elemType)
    const start = this.out.length
    const entries = [...map].map(([key, value]): [string, unknown] => [
      this.mapKey(key, keyType, start),
      value,
    ])
    entries.sort(([a], [b]) => (a < b ? -1 : Number(a > b)))
    let separator = '{'
    for (const [key, value] of entries) {
      this.out += `${separator}${quote(key, this.html)}:`
      separator = ','
      this.encode(Place.of(value), elem, false)
    }
    this.out += separator === '{' ? '{}' : '}'
  }

  private mapKey(key: unknown, type: Type, start: number): string {
    // An interface key formats as the value it holds.
    const declared = type
    if (isInterface(type) && key !== null) {
      ;({ value: key, type } = dynamicValue(key))
    }
    const isBasic = type?.kind === $.TypeKind.Basic
    if (isBasic && type?.name === 'string') {
      return key as string
    }
    // A key that is a pointer has the methods of what it points to.
    let place = Place.of(key)
    let addressable = false
    if (type !== null && $.isPointerTypeInfo(type)) {
      const inner = pointee(key)
      const elem = typeOf(type.elemType)
      if (inner === null) {
        const zero = Place.of(zeroValue(elem))
        if (findMethod(zero, elem, 'MarshalText', true) !== null) {
          return ''
        }
      } else {
        place = inner
        type = elem
        addressable = true
      }
    }
    const method = findMethod(place, type, 'MarshalText', addressable)
    if (method !== null) {
      const result = method() as MarshalResult | Promise<MarshalResult>
      if (result instanceof Promise) {
        throw $.newError('json: MarshalText of a map key cannot suspend')
      }
      if (result[1] !== null) {
        throw marshalerError(result[1], type, 'MarshalText')
      }
      return $.bytesToString(result[0])
    }
    if (isBasic && integerBits(type?.name ?? '') !== null) {
      return String(key)
    }
    // Go 1.27 encodes a float key as its text. A key in an interface fails
    // there, as an object member name that is not a string.
    if (
      type?.kind === $.TypeKind.Basic &&
      (type.name === 'float32' || type.name === 'float64') &&
      !isInterface(declared)
    ) {
      return numberText(key as number, type)
    }
    throw new UnsupportedValueError({
      Value: key,
      Str: `jsontext: object member name must be a string after offset ${start + 2}`,
    })
  }

  private struct(
    struct: Record<string, unknown>,
    type: $.StructTypeInfo,
    addressable: boolean,
  ): void {
    let separator = '{'
    for (const field of structFields(type).list) {
      const owner = embeddedStruct(struct, field)
      if (owner === null) {
        continue
      }
      const place = new Place(owner, field.key)
      if (
        (field.omitEmpty && isEmpty(place.value, field.type)) ||
        (field.omitZero && isZeroField(place, field.type))
      ) {
        continue
      }
      this.out += `${separator}${quote(field.name, this.html)}:`
      separator = ','
      this.encode(place, field.type, addressable, field.quoted)
    }
    this.out += separator === '{' ? '{}' : '}'
  }
}

// timeError returns an error of time.Time without the name of its method,
// since Go encodes times without calling it.
function timeError(err: $.GoError): $.GoError {
  return $.newError(String(err!.Error()).replace('Time.MarshalJSON: ', ''))
}

function marshalerError(
  err: $.GoError,
  type: Type,
  sourceFunc: string,
): MarshalerError {
  return new MarshalerError({
    Type: goType($.pointerType(type!)),
    Err: err,
    sourceFunc,
  })
}

// isPlainByte reports whether a slice of elements of type elem is encoded in
// base64, which it is unless they encode themselves.
function isPlainByte(elem: Type): boolean {
  const place = Place.of(0)
  return (
    isByte(elem) &&
    findMethod(place, elem, 'MarshalJSON', true) === null &&
    findMethod(place, elem, 'MarshalText', true) === null
  )
}

// numberText returns the text of a number, which JavaScript writes as
// encoding/json does except for these cases.
function numberText(value: number, type: $.BasicTypeInfo): string {
  if (!Number.isFinite(value)) {
    const text = $.formatFloat(value, 'g', -1, 64)
    throw new UnsupportedValueError({ Value: value, Str: text })
  }
  if (type.name === 'float32') {
    // The shortest digits that give the same float32 are those of a float64.
    value = Number($.formatFloat(value, 'g', -1, 32))
  } else if (Number.isInteger(value) && integerBits(type.name!) !== null) {
    // JavaScript rounds the digits of a number past the safe integers.
    return Number.isSafeInteger(value) ?
        String(value)
      : BigInt(value).toString()
  }
  return Object.is(value, -0) ? '-0' : String(value)
}

// embeddedStruct returns the struct that holds a field, or null if a nil
// embedded pointer leads to it.
function embeddedStruct(
  struct: Record<string, unknown>,
  field: Field,
): Record<string, unknown> | null {
  for (const { key, elem } of field.embedded) {
    const inner = elem !== null ? pointee(struct[key])?.value : struct[key]
    if (inner === undefined) {
      return null
    }
    struct = inner as Record<string, unknown>
  }
  return struct
}

// isEmpty reports whether omitempty leaves out a value: false, 0, nil, or an
// empty string, array, slice or map.
function isEmpty(value: unknown, type: Type): boolean {
  switch (type?.kind) {
    case $.TypeKind.Basic:
      return !value
    case $.TypeKind.Struct:
      return false
    case $.TypeKind.Array:
      return type.length === 0
    case $.TypeKind.Map:
      return value === null || (value as Map<unknown, unknown>).size === 0
    case $.TypeKind.Slice:
      return $.len(value as $.Slice<unknown>) === 0
  }
  return value === null || value === undefined
}

// isZeroField reports whether omitzero leaves out a field, which its IsZero
// method decides if it has one, also with a pointer receiver.
function isZeroField(place: Place, type: Type): boolean {
  // An interface with the method calls that of its value, unless it is nil.
  if (
    type !== null &&
    $.isInterfaceTypeInfo(type) &&
    type.methods.some((m) => m.name === 'IsZero')
  ) {
    if (place.value === null || place.value === undefined) {
      return true
    }
    const held = dynamicValue(place.value)
    place = Place.of(held.value)
    type = held.type
  }
  const pointer = type !== null && $.isPointerTypeInfo(type) ? type : null
  const target = pointer !== null ? pointee(place.value) : place
  if (target === null) {
    return true
  }
  const elem = pointer !== null ? typeOf(pointer.elemType) : type
  const method = findMethod(target, elem, 'IsZero', true)
  return method !== null ? method() === true : isZero(place.value, type)
}

// isZero reports whether value is the zero value of its type.
function isZero(value: unknown, type: Type): boolean {
  switch (type?.kind) {
    case $.TypeKind.Basic:
      return !value
    case $.TypeKind.Struct:
      return type.fields.every((field) =>
        isZero(
          (value as Record<string, unknown>)[$.structFieldRuntimeKey(field)],
          typeOf(field.type),
        ),
      )
    case $.TypeKind.Array:
      return $.asArray(value as $.Slice<unknown>).every((elem) =>
        isZero(elem, typeOf(type.elemType)),
      )
  }
  return value === null || value === undefined
}
