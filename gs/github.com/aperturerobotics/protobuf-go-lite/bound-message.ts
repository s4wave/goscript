import * as $ from '../../../builtin/index.js'
import type { CloneMessage } from './index.js'

// BoundMessageType is the part of a protobuf-es-lite MessageType the bindings
// use: the generated TypeScript type a Go message delegates to.
type BoundMessageType = {
  readonly typeName: string
  readonly codec: BoundCodec
  clone(value: any): any
  equals(a: any, b: any): boolean
  fromBinary(bytes: Uint8Array | null | undefined): any
  toBinary(value: any): Uint8Array
  fromJson(value: unknown): any
  fromJsonString(value: string | null | undefined): any
  toJsonString(value: any): string
}

// BoundCodec is the part of a protobuf-es-lite MessageCodec the bindings use:
// the message's resolved fields, and for a well-known type held as a plain
// value, such as a Timestamp held as a Date, the conversions to that value.
type BoundCodec = {
  readonly typeName: string
  readonly unwrap: ((m: any) => unknown) | undefined
  readonly wrap: ((v: unknown) => any) | undefined
  fields(): { readonly list: readonly BoundField[] }
}

// BoundField is the part of a protobuf-es-lite FieldInfo the bindings use. For
// a map, kind, scalar, str and msg describe its values and key its keys.
type BoundField = {
  readonly local: string
  readonly shape: number
  readonly kind: number
  readonly scalar: number
  readonly str: boolean
  readonly key: number
  readonly oneof: string
  readonly msg: BoundCodec | undefined
}

// The FieldShape, FieldKind and scalar type values of protobuf-es-lite that
// the bindings branch on.
const shapeList = 2
const shapeMap = 3
const shapeOneof = 4
const kindMessage = 2
const kindValue = 3
const scalarBool = 8
const scalarString = 9
const scalarBytes = 12

// longScalars holds the 64-bit integer scalar types, which Go holds as bigint.
const longScalars = new Set([3, 4, 6, 16, 18])

type BoundMessageCtor<T = any> = {
  new (init?: any): T
  readonly prototype: T
  __protobufTypeScriptFields?: Record<string, BoundMessageCtor>
  __protobufTypeScriptOneofFields?: Record<
    string,
    Record<string, BoundMessageCtor>
  >
  __protobufTypeScriptMessage?: BoundMessageType
}

// boundMessageType returns the TypeScript type bound to ctor. It throws when
// the type predates protobuf-es-lite 1.2.3, whose codecs list their fields;
// without the list every field would convert as unset.
function boundMessageType(ctor: BoundMessageCtor): BoundMessageType {
  const messageType = ctor.__protobufTypeScriptMessage
  if (messageType == null) {
    throw new Error('protobuf TypeScript binding is missing message type')
  }
  if (typeof messageType.codec?.fields !== 'function') {
    throw new Error(
      `protobuf TypeScript binding for ${messageType.typeName} needs @aptre/protobuf-es-lite 1.2.3 or later`,
    )
  }
  return messageType
}

// goFieldName returns the Go struct field name for a protobuf-es-lite local
// name.
function goFieldName(local: string): string {
  return local.length === 0 ? local : local[0].toUpperCase() + local.slice(1)
}

// goOneofFieldName returns the Go struct field name protoc-gen-go gives the
// oneof named name, following its GoCamelCase: an underscore before a
// lowercase letter is dropped and the letter capitalized, so
// value_blob_presence becomes ValueBlobPresence. A codec names a oneof by its
// proto name, not a camel-cased local name, so goFieldName would give
// Value_blob_presence, miss the Go field, and drop the set member.
function goOneofFieldName(name: string): string {
  let out = ''
  for (let i = 0; i < name.length; i++) {
    const c = name[i]
    if (c === '.' && i + 1 < name.length && isAsciiLower(name[i + 1])) {
      continue
    }
    if (c === '.') {
      out += '_'
      continue
    }
    if (c === '_' && (i === 0 || name[i - 1] === '.')) {
      out += 'X'
      continue
    }
    if (c === '_' && i + 1 < name.length && isAsciiLower(name[i + 1])) {
      continue
    }
    if (c >= '0' && c <= '9') {
      out += c
      continue
    }
    out += isAsciiLower(c) ? c.toUpperCase() : c
    while (i + 1 < name.length && isAsciiLower(name[i + 1])) {
      out += name[++i]
    }
  }
  return out
}

// isAsciiLower reports whether c is an ASCII lowercase letter.
function isAsciiLower(c: string): boolean {
  return c >= 'a' && c <= 'z'
}

// NamedField is a field of a codec with the names of its Go struct fields.
interface NamedField {
  readonly field: BoundField
  readonly goName: string
  // goOneof is the name of the field's oneof, or empty when it is in none.
  readonly goOneof: string
}

const namedFieldsOf = new WeakMap<BoundCodec, NamedField[]>()

// namedFields returns the fields of codec, naming them once per codec.
function namedFields(codec: BoundCodec): NamedField[] {
  let named = namedFieldsOf.get(codec)
  if (named === undefined) {
    named = codec.fields().list.map((field) => ({
      field,
      goName: goFieldName(field.local),
      goOneof: field.shape === shapeOneof ? goOneofFieldName(field.oneof) : '',
    }))
    namedFieldsOf.set(codec, named)
  }
  return named
}

// toTypeScriptMessage converts the Go message value to the protobuf-es-lite
// message of codec, leaving unset fields out.
function toTypeScriptMessage(value: any, codec: BoundCodec): any {
  // A nil Go message converts as unset.
  value = $.pointerValueOrNil(value)
  if (value == null) {
    return undefined
  }
  const out: Record<string, unknown> = {}
  for (const { field, goName, goOneof } of namedFields(codec)) {
    // A oneof holds its set member as a struct with that member's field.
    if (field.shape === shapeOneof) {
      const group = $.pointerValueOrNil(value[goOneof])
      const raw = group?.[goName]
      if (raw == null || out[field.oneof] !== undefined) {
        continue
      }
      out[field.oneof] = {
        case: field.local,
        value: toTypeScriptValue(field, raw),
      }
      continue
    }
    const raw = value[goName]
    if (raw == null) {
      continue
    }
    out[field.local] = toTypeScriptFieldValue(field, raw)
  }
  return out
}

// toTypeScriptFieldValue converts the Go value of a set field: a slice, a map
// or a single value.
function toTypeScriptFieldValue(field: BoundField, value: any): any {
  if (field.shape === shapeList) {
    return $.asArray(value).map((item) => toTypeScriptValue(field, item))
  }
  if (field.shape === shapeMap) {
    const out: Record<string, unknown> = {}
    for (const [key, item] of $.pointerValueOrNil(value)?.entries() ?? []) {
      out[typeof key === 'string' ? $.jsString(key) : String(key)] =
        toTypeScriptValue(field, item)
    }
    return out
  }
  return toTypeScriptValue(field, value)
}

// toTypeScriptValue converts one Go value of field. Go strings, held as their
// UTF-8 bytes, become JavaScript text, and a message held as a plain value
// becomes that value.
function toTypeScriptValue(field: BoundField, value: any): any {
  // A nil pointer converts as unset.
  value = $.pointerValueOrNil(value)
  if (value == null) {
    return undefined
  }
  if (field.kind === kindMessage) {
    return toTypeScriptMessage(value, field.msg!)
  }
  if (field.kind === kindValue) {
    return field.msg!.unwrap!(toTypeScriptMessage(value, field.msg!))
  }
  if (typeof value === 'string') {
    return $.jsString(value)
  }
  if (field.str) {
    return String(value)
  }
  if (field.scalar === scalarBytes && !(value instanceof Uint8Array)) {
    return Uint8Array.from($.asArray(value))
  }
  return value
}

// fromTypeScriptMessage converts the protobuf-es-lite message of codec to a
// new Go message built by ctor. fieldCtors and oneofCtors in ctor give the Go
// constructors of its message fields and oneof members.
function fromTypeScriptMessage(
  value: any,
  ctor: BoundMessageCtor,
  codec: BoundCodec,
): any {
  // An unset message converts to a nil Go message.
  if (value == null) {
    return null
  }
  const out = new ctor()
  const fieldCtors = ctor.__protobufTypeScriptFields ?? {}
  const oneofCtors = ctor.__protobufTypeScriptOneofFields ?? {}
  for (const { field, goName, goOneof } of namedFields(codec)) {
    // A oneof holds { case, value }; Go holds the set member as a struct.
    if (field.shape === shapeOneof) {
      const raw = value[field.oneof]
      if (raw?.case !== field.local) {
        continue
      }
      const member = {
        [goName]: fromTypeScriptValue(
          field,
          raw.value,
          fieldCtors[field.local],
        ),
      }
      const memberCtor = oneofCtors[field.oneof]?.[field.local]
      out[goOneof] = memberCtor == null ? member : new memberCtor(member)
      continue
    }
    const raw = value[field.local]
    if (raw == null) {
      continue
    }
    out[goName] = fromTypeScriptFieldValue(field, raw, fieldCtors[field.local])
  }
  return out
}

// fromTypeScriptFieldValue converts the protobuf-es-lite value of a set field:
// an array, a map record or a single value.
function fromTypeScriptFieldValue(
  field: BoundField,
  value: any,
  ctor: BoundMessageCtor | undefined,
): any {
  if (field.shape === shapeList) {
    return $.arrayToSlice(
      value.map((item: any) => fromTypeScriptValue(field, item, ctor)),
    )
  }
  if (field.shape === shapeMap) {
    const out = new Map<any, any>()
    for (const [key, item] of Object.entries(value)) {
      out.set(
        fromTypeScriptMapKey(field.key, key),
        fromTypeScriptValue(field, item, ctor),
      )
    }
    return out
  }
  return fromTypeScriptValue(field, value, ctor)
}

// fromTypeScriptMapKey converts a map record key to the Go key of its scalar
// type.
function fromTypeScriptMapKey(scalar: number, key: string): any {
  if (scalar === scalarString) {
    return $.goString(key)
  }
  if (scalar === scalarBool) {
    return key === 'true'
  }
  return longScalars.has(scalar) ? BigInt(key) : Number(key)
}

// fromTypeScriptValue converts one protobuf-es-lite value of field. Text
// becomes a Go string of its UTF-8 bytes, and a plain value held in place of
// a message becomes that message.
function fromTypeScriptValue(
  field: BoundField,
  value: any,
  ctor: BoundMessageCtor | undefined,
): any {
  // An unset value converts to Go nil.
  if (value == null) {
    return null
  }
  if (field.kind === kindMessage || field.kind === kindValue) {
    if (ctor == null) {
      throw new Error(
        `protobuf TypeScript binding has no Go type for field ${field.local} of ${field.msg!.typeName}`,
      )
    }
    const message = field.kind === kindValue ? field.msg!.wrap!(value) : value
    return fromTypeScriptMessage(message, ctor, field.msg!)
  }
  if (field.str) {
    return BigInt(value)
  }
  if (typeof value === 'string') {
    return $.goString(value)
  }
  if (value instanceof Uint8Array) {
    // Own a copy of the viewed range. protobuf-go-lite copies bytes fields
    // while decoding (DecodeBytesAppend), so callers may scrub or reuse the
    // wire buffer once UnmarshalVT returns; a view would read that scrub as
    // zeroed field contents.
    return value.slice()
  }
  return value
}

/**
 * Install the generated Go methods on a message prototype. Each closure captures
 * its constructor because Go also invokes these methods with a nil receiver.
 * Handwritten methods and proto-text methods are never selected by the compiler.
 */
export function BindMessageMethods(
  ctor: BoundMessageCtor,
  typeName: string,
  names: readonly (keyof ReturnType<typeof boundMessageMethods>)[],
): void {
  const methods = boundMessageMethods(ctor, typeName)
  for (const name of names) {
    Object.defineProperty(ctor.prototype, name, {
      value: methods[name],
      writable: true,
      configurable: true,
    })
  }
}

function boundMessageMethods(ctor: BoundMessageCtor, typeName: string) {
  return {
    CloneMessageVT(this: any) {
      return $.interfaceValue<CloneMessage | null>(
        CloneBoundMessage(ctor, this),
        typeName,
      )
    },
    CloneVT(this: any) {
      return CloneBoundMessage(ctor, this)
    },
    EqualMessageVT(this: any, other: any) {
      const [value, ok] = $.typeAssertTuple(other, {
        kind: $.TypeKind.Pointer,
        elemType: typeName.slice(1),
      })
      return ok && ctor.prototype.EqualVT.call(this, value)
    },
    EqualVT(this: any, other: any) {
      return EqualBoundMessage(ctor, this, other)
    },
    MarshalVT(this: any) {
      return MarshalBoundMessageVT(ctor, this)
    },
    MarshalToSizedBufferVT(this: any, data: $.Slice<number>) {
      return MarshalBoundMessageToSizedBufferVT(ctor, this, data)
    },
    MarshalToVT(this: any, data: $.Slice<number>) {
      const size = ctor.prototype.SizeVT.call(this)
      return ctor.prototype.MarshalToSizedBufferVT.call(
        this,
        $.goSlice(data, undefined, size),
      )
    },
    SizeVT(this: any) {
      return SizeBoundMessageVT(ctor, this)
    },
    UnmarshalVT(this: any, data: $.Slice<number>) {
      return UnmarshalBoundMessageVT(ctor, this, data)
    },
    MarshalJSON(this: any) {
      return MarshalBoundMessageJSON(ctor, this)
    },
    UnmarshalJSON(this: any, data: $.Slice<number>) {
      return UnmarshalBoundMessageJSON(ctor, this, data)
    },
    MarshalProtoJSON(
      this: any,
      state: Parameters<typeof MarshalBoundMessageProtoJSON>[2],
    ) {
      MarshalBoundMessageProtoJSON(ctor, this, state)
    },
    UnmarshalProtoJSON(
      this: any,
      state: Parameters<typeof UnmarshalBoundMessageProtoJSON>[2],
    ) {
      UnmarshalBoundMessageProtoJSON(ctor, this, state)
    },
    ProtoMessage() {},
    Reset(this: any) {
      $.assignStruct($.pointerValue(this), $.markAsStructValue(new ctor()))
    },
    String(this: any) {
      return ctor.prototype.MarshalProtoText.call(this)
    },
  }
}

export function CloneBoundMessage<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
): T | null {
  // Match the generated Go CloneVT: a nil message clones to nil, where
  // protobuf-es-lite would clone it to an empty message.
  const messageType = boundMessageType(ctor)
  const encoded = toTypeScriptMessage(value, messageType.codec)
  if (encoded === undefined) {
    return null
  }
  const cloned = messageType.clone(encoded)
  return fromTypeScriptMessage(cloned, ctor, messageType.codec)
}

export function EqualBoundMessage<T>(
  ctor: BoundMessageCtor<T>,
  a: T | $.VarRef<T> | null,
  b: T | $.VarRef<T> | null,
): boolean {
  // Match the generated Go EqualVT: nil equals only nil, never an empty message.
  const leftValue = $.pointerValueOrNil(a)
  const rightValue = $.pointerValueOrNil(b)
  if (leftValue === rightValue) {
    return true
  }
  if (leftValue === null || rightValue === null) {
    return false
  }

  // Compare both messages as protobuf-es-lite values.
  const messageType = boundMessageType(ctor)
  const left = toTypeScriptMessage(leftValue, messageType.codec)
  const right = toTypeScriptMessage(rightValue, messageType.codec)
  return messageType.equals(left, right)
}

export function MarshalBoundMessageVT<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
): [$.Slice<number>, $.GoError] {
  let typeName = ctor.name
  try {
    const messageType = boundMessageType(ctor)
    typeName = messageType.typeName
    return [
      messageType.toBinary(toTypeScriptMessage(value, messageType.codec)),
      null,
    ]
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return [null, $.toGoError(new Error(`marshal ${typeName}: ${msg}`))]
  }
}

export function MarshalBoundMessageToSizedBufferVT<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
  dAtA: $.Slice<number>,
): [number, $.GoError] {
  const [bytes, err] = MarshalBoundMessageVT(ctor, value)
  if (err != null) {
    return [0, err]
  }
  const byteCount = $.len(bytes)
  const offset = $.len(dAtA) - byteCount
  const src = $.asArray(bytes)
  for (let i = 0; i < src.length; i++) {
    $.sliceElems(dAtA)[$.sliceSlot(dAtA, offset + i)] = src[i]
  }
  return [byteCount, null]
}

export function SizeBoundMessageVT<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
): number {
  const [bytes, err] = MarshalBoundMessageVT(ctor, value)
  return err == null ? $.len(bytes) : 0
}

export function UnmarshalBoundMessageVT<T>(
  ctor: BoundMessageCtor<T>,
  target: T | $.VarRef<T> | null,
  data: $.Slice<number>,
): $.GoError {
  try {
    const messageType = boundMessageType(ctor)
    const decoded = messageType.fromBinary($.bytesToUint8Array(data))
    const next = fromTypeScriptMessage(decoded, ctor, messageType.codec)
    $.assignStruct($.pointerValue(target), $.markAsStructValue(next))
    return null
  } catch (err) {
    return $.toGoError(err as Error)
  }
}

export function MarshalBoundMessageJSON<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
): [$.Slice<number>, $.GoError] {
  try {
    const messageType = boundMessageType(ctor)
    const encoded = toTypeScriptMessage(value, messageType.codec)
    const json = messageType.toJsonString(encoded)
    return [$.stringToBytes($.goString(json)), null]
  } catch (err) {
    return [null, $.toGoError(err as Error)]
  }
}

export function UnmarshalBoundMessageJSON<T>(
  ctor: BoundMessageCtor<T>,
  target: T | $.VarRef<T> | null,
  data: $.Slice<number>,
): $.GoError {
  try {
    const messageType = boundMessageType(ctor)
    const text = $.jsString($.bytesToString(data))
    const decoded = messageType.fromJsonString(text)
    const next = fromTypeScriptMessage(decoded, ctor, messageType.codec)
    $.assignStruct($.pointerValue(target), $.markAsStructValue(next))
    return null
  } catch (err) {
    return $.toGoError(err as Error)
  }
}

export function MarshalBoundMessageProtoJSON<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
  state: {
    Write(v: $.Slice<number>): [number, $.GoError]
    SetError(err: $.GoError): void
  } | null,
): void {
  if (state == null) {
    return
  }
  const [data, err] = MarshalBoundMessageJSON(ctor, value)
  if (err != null) {
    state.SetError(err)
    return
  }
  state.Write(data)
}

export function UnmarshalBoundMessageProtoJSON<T>(
  ctor: BoundMessageCtor<T>,
  target: T | $.VarRef<T> | null,
  state: { SetError(err: $.GoError): void } | null,
): void {
  if (state == null) {
    return
  }
  try {
    const messageType = boundMessageType(ctor)
    const decoded = messageType.fromJson(jsStringsDeep((state as any).value))
    const next = fromTypeScriptMessage(decoded, ctor, messageType.codec)
    $.assignStruct($.pointerValue(target), $.markAsStructValue(next))
  } catch (err) {
    state.SetError($.toGoError(err as Error))
  }
}

// jsStringsDeep converts the Go strings of a parsed JSON value, including the
// keys of objects, to JavaScript text.
function jsStringsDeep(value: unknown): unknown {
  if (typeof value === 'string') {
    return $.jsString(value)
  }
  if (Array.isArray(value)) {
    return value.map(jsStringsDeep)
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value)) {
      out[$.jsString(key)] = jsStringsDeep(item)
    }
    return out
  }
  return value
}

export function MarshalBoundMessageProtoText<T>(
  ctor: BoundMessageCtor<T>,
  value: T | $.VarRef<T> | null,
): string {
  const [data, err] = MarshalBoundMessageJSON(ctor, value)
  if (err != null) {
    // The Go generated MarshalProtoText never fails; a failure here is a
    // binding defect. The error message may be async if the error's Error()
    // method was transpiled as async; unwrap it best-effort for the panic text.
    const message = err.Error()
    if (typeof message !== 'string') {
      throw new Error('proto text marshal failed')
    }
    throw new Error(message)
  }
  return $.bytesToString(data)
}
