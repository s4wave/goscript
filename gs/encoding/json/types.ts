import * as $ from '@goscript/builtin/index.js'

// Type describes the Go type of a value, or is null for a value that carries
// its own type or has none.
export type Type = $.TypeInfo | null

// typeOf returns the description of a type that may be given by its name.
export function typeOf(t: $.TypeInfo | string | undefined): Type {
  if (typeof t !== 'string') {
    return t ?? null
  }
  return $.resolveTypeInfo(t) ?? $.basicType(t)
}

// isInterface reports whether values of type carry their own type.
export function isInterface(type: Type): boolean {
  return type === null || $.isInterfaceTypeInfo(type)
}

// isRawMessage reports whether type is RawMessage, which Go 1.27 declares as
// an alias of jsontext.Value.
export function isRawMessage(type: Type): boolean {
  const name = type?.typeName || type?.name
  return name === 'json.RawMessage' || name === 'jsontext.Value'
}

// isTime reports whether type is time.Time, which Go encodes and decodes as a
// string itself.
export function isTime(type: Type): boolean {
  return type?.name === 'time.Time' || type?.typeName === 'time.Time'
}

export function isNumber(type: Type): boolean {
  return type?.typeName === 'json.Number'
}

// integerTypes holds the size of each integer type and whether it is signed.
const integerTypes = new Map<string, readonly [number, boolean]>([
  ['int', [64, true]],
  ['int8', [8, true]],
  ['int16', [16, true]],
  ['int32', [32, true]],
  ['int64', [64, true]],
  ['uint', [64, false]],
  ['uint8', [8, false]],
  ['uint16', [16, false]],
  ['uint32', [32, false]],
  ['uint64', [64, false]],
  ['uintptr', [64, false]],
  ['byte', [8, false]],
  ['rune', [32, true]],
])

// integerBits returns the size of an integer type and whether it is signed,
// or null for another basic type.
export function integerBits(kind: string): readonly [number, boolean] | null {
  return integerTypes.get(kind) ?? null
}

// isBytes reports whether elements of type elem are the bytes of a []byte.
export function isByte(elem: Type): boolean {
  return (
    elem !== null &&
    $.isBasicTypeInfo(elem) &&
    (elem.name === 'uint8' || elem.name === 'byte')
  )
}

// zeroValue returns the zero value of a type.
export function zeroValue(type: Type): unknown {
  switch (type?.kind) {
    case $.TypeKind.Basic:
      return $.basicZeroValue(type.name)
    case $.TypeKind.Array: {
      const elem = typeOf(type.elemType)
      return $.arrayValue<object>(
        isByte(elem) ?
          new Uint8Array(type.length)
        : Array.from({ length: type.length }, () => zeroValue(elem)),
        type,
      )
    }
    case $.TypeKind.Struct:
      return type.ctor !== undefined ?
          $.markAsStructValue(new type.ctor())
        : $.anonymousStructValue(
            Object.fromEntries(
              type.fields.map((field) => [
                $.structFieldRuntimeKey(field),
                zeroValue(typeOf(field.type)),
              ]),
            ),
            type,
          )
  }
  return null
}

// newPointer returns a pointer to a new zero value of a type.
export function newPointer(elem: Type): unknown {
  return elem?.kind === $.TypeKind.Struct && elem.ctor !== undefined ?
      new elem.ctor()
    : $.varRef(zeroValue(elem))
}

// Elements holds the elements of an array or slice, as Place takes them.
export type Elements = unknown[] & Record<PropertyKey, unknown>

// Place is where a Go value is held: a variable, field or element.
export class Place {
  constructor(
    private readonly owner: Record<PropertyKey, unknown>,
    private readonly key: PropertyKey,
  ) {}

  public static of(value: unknown): Place {
    return new Place({ value }, 'value')
  }

  public get value(): unknown {
    return this.owner[this.key]
  }

  public set value(value: unknown) {
    this.owner[this.key] = value
  }

  // ref returns a pointer to the value.
  public ref(): $.VarRef<unknown> {
    return this.key === 'value' && $.isVarRef(this.owner) ?
        this.owner
      : $.fieldRef(this.owner, this.key)
  }
}

// pointee returns the place that a pointer points to, or null if it is nil.
export function pointee(pointer: unknown): Place | null {
  if (pointer === null || pointer === undefined) {
    return null
  }
  if ($.isTypedNilValue(pointer)) {
    return null
  }
  if ($.isNamedValueBox(pointer)) {
    return pointee(pointer.__goValue)
  }
  // A pointer to a struct can be the struct object itself.
  return $.isVarRef(pointer) ?
      new Place(pointer as Record<PropertyKey, unknown>, 'value')
    : Place.of(pointer)
}

// Dynamic is a value with its type, which an interface holds. The type of a
// value that the runtime does not describe is found from its representation.
export interface Dynamic {
  value: unknown
  type: Type
}

export const anyType: $.InterfaceTypeInfo = {
  kind: $.TypeKind.Interface,
  methods: [],
}

// dynamicValue returns what an interface that is not nil holds.
export function dynamicValue(value: unknown): Dynamic {
  switch (typeof value) {
    case 'string':
      return { value, type: $.basicType('string') }
    case 'boolean':
      return { value, type: $.basicType('bool') }
    case 'number':
      return { value, type: $.basicType('float64') }
    case 'bigint':
      return { value, type: $.basicType(value < 0n ? 'int64' : 'uint64') }
  }
  const object = value as {
    __goType?: string
    __goTypeInfo?: $.TypeInfo | string
    __goValue?: unknown
  }

  // The type a struct value carries says more than the interface's.
  if ($.isMarkedAsStructValue(value)) {
    return { value, type: typeOf($.structValueTypeInfo(value)) }
  }
  const tag =
    object.__goTypeInfo !== undefined ? typeOf(object.__goTypeInfo)
    : object.__goType !== undefined ?
      ($.resolveTypeInfo(object.__goType) ?? null)
    : null
  if ($.isTypedNilValue(value)) {
    return { value: null, type: tag }
  }
  if ($.isNamedValueBox(value)) {
    return tag === null ?
        dynamicValue(value.__goValue)
      : { value: value.__goValue, type: tag }
  }
  if (tag !== null) {
    return { value, type: tag }
  }

  if ($.isVarRef(value)) {
    return { value, type: $.pointerType(typeOfContent(value.value) ?? anyType) }
  }
  const struct = $.structValueTypeInfo(value)
  if (struct !== undefined) {
    return { value, type: $.pointerType(struct) }
  }
  if (typeof value === 'function') {
    return { value, type: typeOf(Reflect.get(value, '__typeInfo')) }
  }
  // An object that nothing describes is a struct without fields.
  const type = typeOfContent(value) ?? emptyStruct
  return { value, type }
}

const emptyStruct: $.StructTypeInfo = {
  kind: $.TypeKind.Struct,
  methods: [],
  fields: [],
}

// typeOfContent returns the type of a variable that is only known by what it
// holds, which is an interface if that says nothing.
export function typeOfContent(value: unknown): Type {
  if ($.structValueTypeInfo(value) !== undefined) {
    return typeOf($.structValueTypeInfo(value))
  }
  if ($.isTypedSlice(value) || $.isArrayOrGoSlice(value)) {
    const elem = $.typedSliceHintOf(value)
    return $.sliceType(elem === undefined ? anyType : $.basicType(elem))
  }
  if (value instanceof Map) {
    return $.mapType($.basicType('string'), anyType)
  }
  return null
}

export type Method = (...args: never[]) => unknown

// findMethod returns a method of the value at a place, bound to it. Those
// with pointer receivers are only found if the value is addressable.
export function findMethod(
  place: Place,
  type: Type,
  name: string,
  addressable: boolean,
): Method | null {
  if (type === null) {
    return null
  }

  // A struct object has the methods of its type and of pointers to it.
  if ($.isStructTypeInfo(type)) {
    const value = place.value
    if (typeof value !== 'object' || value === null) {
      return null
    }
    const method: unknown = Reflect.get(value, name)
    if (typeof method !== 'function') {
      return null
    }
    const pointerReceiver = type.methods.find(
      (m) => m.name === name,
    )?.pointerReceiver
    return pointerReceiver && !addressable ? null : method.bind(value)
  }

  // Another named type registers its methods.
  const typeName = type.typeName
  if (!typeName) {
    return null
  }
  const method = $.namedValueMethods(typeName)?.methods[name]
  if (method !== undefined) {
    return (...args) => method(place.value, ...args)
  }
  const pointerMethod =
    addressable ? $.namedValueMethods('*' + typeName)?.methods[name] : undefined
  return pointerMethod === undefined ? null : (
      (...args) => pointerMethod(place.ref(), ...args)
    )
}

// nilPointerMethod returns a method with a pointer receiver of type, bound to
// a nil pointer, or null if type has none.
export function nilPointerMethod(type: Type, name: string): Method | null {
  if (type === null) {
    return null
  }
  if (!$.isStructTypeInfo(type)) {
    const method = $.namedValueMethods('*' + type.typeName)?.methods[name]
    return method === undefined ? null : (...args) => method(null, ...args)
  }
  const isPointerMethod = type.methods.some(
    (m) => m.name === name && m.pointerReceiver,
  )
  const method: unknown = type.ctor?.prototype[name]
  return isPointerMethod && typeof method === 'function' ?
      method.bind(null)
    : null
}

// Field is a field of a struct as JSON has it: an exported field of the
// struct or of the structs embedded in it.
export interface Field {
  name: string
  type: Type
  // embedded lists the embedded fields that lead to the field.
  embedded: EmbeddedField[]
  key: string
  // quoted is set for a value that is encoded within a string.
  quoted: boolean
  omitEmpty: boolean
  omitZero: boolean
}

interface EmbeddedField {
  key: string
  // elem is the struct type that the field points to, if it is a pointer.
  elem: Type
  exported: boolean
}

export interface Fields {
  list: Field[]
  byName: Map<string, Field>
  // byFold finds the fields by their names in lower case.
  byFold: Map<string, Field>
}

const fieldsOfTypes = new WeakMap<$.StructTypeInfo, Fields>()

// foldName returns the form that the names that match without case share.
export function foldName(name: string): string {
  return name.replace(/[A-Z]+/g, (s) => s.toLowerCase())
}

function isExported(field: $.StructFieldInfo): boolean {
  return field.exported ?? (!field.pkgPath && /^\p{Lu}/u.test(field.name))
}

// structFields returns the fields of a struct type.
export function structFields(type: $.StructTypeInfo): Fields {
  const known = fieldsOfTypes.get(type)
  if (known !== undefined) {
    return known
  }

  // The fields are collected in the order of the source, each with its rank
  // among those of the same name, which is lower if it is less nested or,
  // of two that are equally nested, has its name from a tag.
  const list: Field[] = []
  const ranks = new Map<string, { rank: number; count: number }>()
  const fieldRanks: number[] = []
  const visit = (
    struct: $.StructTypeInfo,
    embedded: EmbeddedField[],
    outer: $.StructTypeInfo[],
  ) => {
    for (const info of struct.fields) {
      const field = structField(info, embedded)
      if (field === null) {
        continue
      }
      if ('struct' in field) {
        if (!outer.includes(field.struct)) {
          visit(
            field.struct,
            [...embedded, field.through],
            [...outer, field.struct],
          )
        }
        continue
      }
      const rank = 2 * embedded.length + (field.tagged ? 0 : 1)
      const best = ranks.get(field.name)
      if (best === undefined || rank < best.rank) {
        ranks.set(field.name, { rank, count: 1 })
      } else if (rank === best.rank) {
        best.count++
      }
      list.push(field)
      fieldRanks.push(rank)
    }
  }
  visit(type, [], [type])

  // A name is that of its only field of the best rank, if there is one.
  const fields: Fields = { list: [], byName: new Map(), byFold: new Map() }
  for (const [i, field] of list.entries()) {
    const best = ranks.get(field.name)!
    if (fieldRanks[i] !== best.rank || best.count > 1) {
      continue
    }
    fields.list.push(field)
    fields.byName.set(field.name, field)
    const fold = foldName(field.name)
    if (!fields.byFold.has(fold)) {
      fields.byFold.set(fold, field)
    }
  }
  fieldsOfTypes.set(type, fields)
  return fields
}

// structField returns a field of a struct as JSON has it, or the embedded
// struct whose fields take its place, or null if JSON leaves it out.
function structField(
  info: $.StructFieldInfo,
  embedded: EmbeddedField[],
):
  | (Field & { tagged: boolean })
  | { struct: $.StructTypeInfo; through: EmbeddedField }
  | null {
  const tag = jsonTag(info.tag ?? '')
  if (tag === '-') {
    return null
  }
  const [tagName, ...options] = (tag ?? '').split(',')
  const name = memberName(tagName)

  // An embedded struct can be unexported and yet have exported fields.
  const key = $.structFieldRuntimeKey(info)
  const type = typeOf(info.type)
  const exported = isExported(info)
  let isStruct = false
  if (info.anonymous) {
    const elem =
      type !== null && $.isPointerTypeInfo(type) ? typeOf(type.elemType) : null
    const struct = elem ?? type
    if (struct !== null && $.isStructTypeInfo(struct)) {
      if (name === '') {
        return { struct, through: { key, elem, exported } }
      }
      isStruct = true
    }
  }
  if (!exported && !isStruct) {
    return null
  }
  const elem =
    type !== null && $.isPointerTypeInfo(type) && !type.typeName ?
      typeOf(type.elemType)
    : type
  return {
    name: name || $.bytesToString(new TextEncoder().encode(info.name)),
    tagged: name !== '',
    type,
    embedded,
    key,
    quoted:
      options.includes('string') &&
      elem?.kind === $.TypeKind.Basic &&
      !elem.name?.startsWith('complex'),
    omitEmpty: options.includes('omitempty'),
    omitZero: options.includes('omitzero'),
  }
}

// memberName returns the object member name that a tag gives a field, or an
// empty one. A quote or backslash cannot be in it: Go then takes the letters
// and digits that it starts with, if it starts with a letter.
function memberName(name: string): string {
  if (!/["'`\\]/.test(name)) {
    return name
  }
  const text = $.jsString(name)
  const [prefix] = /^(?:[\p{L}_][\p{L}\p{Nd}]*)?/u.exec(text)!
  return $.goString(prefix)
}

// jsonTag returns the value of the json key of a struct tag, as
// reflect.StructTag.Lookup does, or undefined if it has none.
function jsonTag(tag: string): string | undefined {
  for (const [, key, value] of tag.matchAll(
    / *([^\s":]+):("(?:[^"\\]|\\.)*")/gy,
  )) {
    if (key === 'json') {
      return JSON.parse(value) as string
    }
  }
  return undefined
}
