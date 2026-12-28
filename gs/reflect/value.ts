import * as $ from '@goscript/builtin/index.js'
import * as unsafe from '@goscript/unsafe/index.js'
import {
  Array,
  Bool,
  Float32,
  Float64,
  Int,
  Int16,
  Int32,
  Int64,
  Int8,
  Map,
  PointerTo,
  Ptr,
  Slice,
  SliceOf,
  Struct,
  String,
  Type,
  Uint,
  Uint16,
  Uint32,
  Uint64,
  Uint8,
  Uintptr,
  Value,
  Chan,
  reflectHooks,
  structFieldStorageKey,
  sliceAppendHint,
  interfaceStoreValue,
  sliceTypeHint,
  TypeOf,
  typeIdentityKey,
  typeInfoFromReflectType,
  runtimeTypeString,
} from './type.js'
import {
  Pointer,
  ReflectValue,
  SelectCase,
  SelectDefault,
  SelectRecv,
  SelectSend,
} from './types.js'

// Zero returns a Value representing the zero value for the specified type.
export function Zero(typ: Type | null): Value {
  if (typ === null) {
    return new Value() // Return invalid value for null type
  }
  return new Value(zeroReflectValue(typ), typ)
}

function zeroReflectValue(typ: Type): ReflectValue {
  switch (typ.Kind()) {
    case Bool:
      return false
    case Int:
    case Int8:
    case Int16:
    case Int32:
    case Uint:
    case Uint8:
    case Uint16:
    case Uint32:
    case Float32:
    case Float64:
      return 0
    case Int64:
    case Uint64:
    case Uintptr:
      return 0n
    case String:
      return ''
    case Array:
      return zeroArrayValue(typ)
    case Struct:
      return $.markAsStructValue(newStructPointer(typ))
    default:
      return null
  }
}

// zeroArrayValue returns a new zero array of the array type typ, holding its
// length of zero elements, as a byte array or a marked array value, as the
// compiler makes them.
function zeroArrayValue(typ: Type): ReflectValue {
  const length = typ.Len()
  const elem = typ.Elem()
  if (elem.Kind() === Uint8) {
    return $.arrayValue(new Uint8Array(length)) as ReflectValue
  }
  const values = globalThis.Array.from({ length }, () => zeroReflectValue(elem))
  return $.arrayValue(values, typeInfoFromReflectType(typ)) as ReflectValue
}

// newStructPointer returns a new zero struct of type typ in its pointer
// form: an instance not marked as a struct value.
function newStructPointer(typ: Type): ReflectValue {
  const typeInfo = $.getTypeByName(runtimeTypeString(typ))
  if (typeInfo && $.isStructTypeInfo(typeInfo) && typeInfo.ctor) {
    return new typeInfo.ctor() as ReflectValue
  }
  return newStructValue(typ)
}

// newStructValue returns a new zero struct of the type typ, which has no
// registered constructor, such as an anonymous struct type.
function newStructValue(typ: Type): ReflectValue {
  const StructValue = structValueClass(typ)
  return new StructValue() as ReflectValue
}

type StructValueInstance = Record<string, ReflectValue>

// structValueClasses caches the class of the values of each struct type
// without a registered constructor, so its values share one shape.
const structValueClasses = new WeakMap<Type, new () => StructValueInstance>()

// structValueClass returns the class of the values of the struct type typ.
// Like a generated struct class, its constructor makes a zero value.
function structValueClass(typ: Type): new () => StructValueInstance {
  const cached = structValueClasses.get(typ)
  if (cached !== undefined) {
    return cached
  }

  // A clone copies each field.
  const StructValue = class {
    constructor() {
      initStructFields(typ, this as unknown as StructValueInstance)
    }

    public clone(): unknown {
      const cloned = new StructValue() as unknown as StructValueInstance
      for (const key of Object.keys(this)) {
        cloned[key] = (this as unknown as StructValueInstance)[key]
      }
      return cloned
    }
  }
  Object.defineProperty(StructValue, '__reflectType', { value: typ })
  Object.defineProperty(StructValue, '__typeInfo', {
    value: typeInfoFromReflectType(typ),
  })
  const ctor = StructValue as unknown as new () => StructValueInstance
  structValueClasses.set(typ, ctor)
  return ctor
}

// initStructFields sets the fields of the struct value of type typ to zero,
// as own properties of the struct object.
function initStructFields(typ: Type, value: StructValueInstance): void {
  for (let i = 0; i < typ.NumField(); i++) {
    const field = typ.Field(i)
    const key = structFieldStorageKey(typ, i)
    value[key] = zeroReflectValue(field.Type!)
  }
}

// Copy copies the contents of src to dst until either dst has been filled
// or src has been exhausted. It returns the number of elements copied. Like
// the copy builtin, it copies within the slices' lengths, and src may be a
// string when dst is a byte slice.
export function Copy(dst: Value, src: Value): number {
  return $.copy(dst.value as $.Slice<unknown>, src.value as $.Slice<unknown>)
}

// Indirect returns the value that v points to.
export function Indirect(v: Value): Value {
  if (v.Kind() === Ptr) {
    if (v.IsNil()) {
      return new Value()
    }
    return v.Elem()
  }
  return v
}

// New returns a Value representing a pointer to a new zero value for the specified type.
export function New(typ: Type | null): Value {
  if (typ === null) {
    return new Value() // Return invalid value for null type
  }
  const ptrType = PointerTo(typ)
  // A pointer to a struct is the struct object itself, as &T{} is.
  if (typ.Kind() === Struct) {
    return new Value(newStructPointer(typ), ptrType)
  }
  return new Value($.varRef(zeroReflectValue(typ)), ptrType)
}

// NewAt returns a Value representing a pointer to the value at p.
export function NewAt(typ: Type | null, p: Pointer | unknown): Value {
  if (typ === null) {
    return new Value()
  }
  const ptrType = PointerTo(typ)
  if (p === null) {
    return new Value(null, ptrType)
  }

  // Arithmetic leads to a field of the type by its offset, also to one of a
  // hand-written package, which has no bytes to view. A pointer to a struct
  // leads to its first field.
  const arithmetic = typeof p !== 'object' || '__goPlace' in p!
  const structType = arithmetic ? undefined : structTypeOf(p)
  if (
    arithmetic ||
    (structType !== undefined &&
      typeIdentityKey(structType) !== typeIdentityKey(typ))
  ) {
    const field = pointerAtAddress(typ, Number($.unsafeAddress(p)))
    if (field !== undefined) {
      // The pointer does not lead through an unexported field any more.
      return new Value(field.value, ptrType)
    }
  }

  // A pointer to a struct of the type stays as it is, and so does one to a
  // variable that does not tell its layout, which is taken to be of the type.
  const target = $.typeTargetLayout(typeInfoFromReflectType(typ))
  if (target === null) {
    return new Value(p as ReflectValue, ptrType)
  }
  if (!arithmetic && $.isVarRef(p) && !(p instanceof $.StringDataRef)) {
    const known = $.layoutOfPointer(p) !== undefined
    if (!known || (typ.Kind() === Struct && isStructOf(p.value, typ))) {
      return new Value(p as ReflectValue, ptrType)
    }
  }

  // Any other data is viewed as the type.
  return new Value($.unsafeByteView(p, target), ptrType)
}

// pointerAtAddress returns a pointer of type *typ to the value at a synthetic
// address: an object's address (from Value.Pointer) plus, for a struct, the
// offset of one of its fields, possibly nested, as unsafe pointer arithmetic
// computes it.
function pointerAtAddress(typ: Type, address: number): Value | undefined {
  // Split the address into the object it was assigned to and an offset.
  const base = $.allocatedAddressNear(address)
  const offset = address - base
  let target: unknown = $.objectAtAddress(base)
  if (target === undefined) {
    return undefined
  }
  // A variable's address is that of its value; a struct variable's fields
  // are found by offset in the struct it holds.
  if ($.isVarRef(target)) {
    const held = target.value
    const heldType =
      held === null || held === undefined ? null : TypeOf(held as ReflectValue)
    if (heldType === null || heldType.Kind() !== Struct) {
      const same =
        heldType !== null && typeIdentityKey(heldType) === typeIdentityKey(typ)
      return offset === 0 && same ?
          new Value(target as $.VarRef<ReflectValue>, PointerTo(typ))
        : undefined
    }
    target = held
  }
  if (target === null || typeof target !== 'object') {
    return undefined
  }
  const structType = structTypeOf(target)
  if (structType === undefined) {
    return undefined
  }
  if (offset === 0 && typeIdentityKey(structType) === typeIdentityKey(typ)) {
    return new Value(target as ReflectValue, PointerTo(typ))
  }
  return fieldPointerAtOffset(
    new Value(target as ReflectValue, structType),
    typ,
    offset,
  )
}

// structTypeOf returns the type of a struct object, which is also its own
// pointer and may be tagged as one, or undefined for any other value.
function structTypeOf(value: unknown): Type | undefined {
  if (value === null || typeof value !== 'object') return undefined
  let typ = TypeOf(value as ReflectValue)
  if (typ?.Kind() === Ptr) typ = typ.Elem()
  return typ?.Kind() === Struct ? typ : undefined
}

// isStructOf reports whether value is a struct object of type typ.
function isStructOf(value: unknown, typ: Type): boolean {
  const structType = structTypeOf(value)
  return (
    structType !== undefined &&
    typeIdentityKey(structType) === typeIdentityKey(typ)
  )
}

// fieldPointerAtOffset returns a pointer to the field of struct value v, or
// of a struct nested in it, at offset with type typ.
function fieldPointerAtOffset(
  v: Value,
  typ: Type,
  offset: number,
): Value | undefined {
  // The field around the offset is the last one that starts before it, since the
  // size of a struct of a hand-written package is not the one that Go has.
  const structType = v.Type()
  let around: Value | undefined
  let start = 0
  for (let i = 0; i < structType.NumField(); i++) {
    const field = structType.Field(i)
    if (field.Offset > offset) break
    const fieldType = field.Type!
    if (
      field.Offset === offset &&
      typeIdentityKey(fieldType) === typeIdentityKey(typ)
    ) {
      const target = v.value as Record<string, ReflectValue>
      const ref = $.fieldRef(target, structFieldStorageKey(structType, i))
      return new Value(ref, PointerTo(fieldType))
    }
    around = v.Field(i)
    start = field.Offset
  }
  return around?.Kind() === Struct ?
      fieldPointerAtOffset(around, typ, offset - start)
    : undefined
}

// SliceAt returns a Value representing a slice of n elements of type typ at p,
// as unsafe.Slice does for a typed pointer.
export function SliceAt(
  typ: Type | null,
  p: Pointer | unknown,
  n: number,
): Value {
  if (typ === null) {
    return new Value()
  }
  const info = typeInfoFromReflectType(typ)
  const target = $.typeTargetLayout(info)
  const slice = unsafe.Slice(
    n > 0 && target !== null ? $.unsafeByteView(p, target) : p,
    n,
    sliceTypeHint(typ),
    $.typeStoredLayout(info),
  )
  return new Value(slice as ReflectValue, SliceOf(typ))
}

// MakeSlice returns a Value representing a new slice with the specified type, length, and capacity.
export function MakeSlice(typ: Type | null, len: number, cap: number): Value {
  if (typ === null || typ.Kind() !== Slice) {
    throw new Error('reflect.MakeSlice of non-slice type')
  }
  if (len < 0) {
    throw new Error('reflect.MakeSlice: negative len')
  }
  if (cap < len) {
    throw new Error('reflect.MakeSlice: len > cap')
  }

  // Create a slice with the specified length and capacity, with each
  // element a distinct zero value, so struct elements are not shared.
  const elemType = typ.Elem()
  if (!elemType) {
    throw new Error('slice type missing element type')
  }
  const slice = $.makeSlice(len, cap, sliceTypeHint(elemType), () =>
    zeroReflectValue(elemType),
  )
  return new Value(slice, typ)
}

// MakeMap returns a Value representing a new map with the specified type.
export function MakeMap(typ: Type | null): Value {
  if (typ === null || typ.Kind() !== Map) {
    throw new Error('reflect.MakeMap of non-map type')
  }

  const map = new globalThis.Map()
  return new Value(map, typ)
}

export function MakeMapWithSize(typ: Type | null, _n: number): Value {
  return MakeMap(typ)
}

// Append appends the values x to a slice and returns the resulting slice.
export function Append(s: Value, x: Value): Value {
  if (s.Kind() !== Slice) {
    throw new Error('reflect.Append of non-slice')
  }
  // The hint keeps a slice of typed array elements in its typed array, and
  // an element of an interface type is boxed with its type.
  const hint = sliceAppendHint(s.Type().Elem())
  const elem = interfaceStoreValue(x, s.Type().Elem())
  const elements = hint === undefined ? [elem] : [elem, hint]
  return new Value(
    $.append(s.value as $.Slice<unknown>, ...elements) as ReflectValue,
    s.Type(),
  )
}

export function AppendSlice(s: Value, t: Value): Value {
  if (s.Kind() !== Slice || t.Kind() !== Slice) {
    throw new Error('reflect.AppendSlice of non-slice')
  }
  // The hint keeps a slice of typed array elements in its typed array.
  const right = $.asArray(t.value as $.Slice<unknown>)
  const hint = sliceAppendHint(s.Type().Elem())
  const elements = hint === undefined ? right : [...right, hint]
  return new Value(
    $.append(s.value as $.Slice<unknown>, ...elements) as ReflectValue,
    s.Type(),
  )
}

// MakeChan returns a Value representing a new channel with the specified type.
export function MakeChan(typ: Type, buffer: number): Value {
  // Only a channel type with an element type qualifies.
  if (typ.Kind() !== Chan) {
    throw new Error('reflect.MakeChan of non-chan type')
  }
  const elemType = typ.Elem()
  if (!elemType) {
    throw new Error('channel type missing element type')
  }

  // A receive from a closed channel yields the element's zero value.
  const channel = $.makeChannel(buffer, Zero(elemType).value)
  return new Value(channel, typ)
}

// Select executes a select operation described by the list of cases. Like
// the Go select statement, it blocks until at least one of the cases can
// proceed, makes a uniform pseudo-random choice, and then executes that case.
// It returns the index of the chosen case and, if that case was a receive,
// the value received and whether it was sent on the channel rather than being
// the zero value received because the channel is closed. A nil channel is
// never ready.
export async function Select(
  cases: $.Slice<SelectCase>,
): Promise<[number, Value, boolean]> {
  // The default case takes the place of a case that is never ready, so that a
  // case is known by its index.
  const list = $.asArray(cases)
  const defaultCase = list.findIndex((c) => c.Dir === SelectDefault)
  const selectCases = list.map((c, i): $.SelectCase => {
    switch (c.Dir) {
      case SelectDefault:
        if (i !== defaultCase) {
          throw new Error('reflect.Select: multiple default cases')
        }
        return [null]
      case SelectSend:
        return [c.Chan!.sendChan(), c.Send!.currentValue()]
      case SelectRecv:
        return [c.Chan!.recvChan()]
      default:
        throw new Error('reflect.Select: invalid Dir')
    }
  })

  const result = await $.selectStatement(selectCases, defaultCase >= 0)
  if (result.id < 0) {
    return [defaultCase, new Value(), false]
  }
  const selected = list[result.id]
  if (selected.Dir === SelectSend) {
    return [result.id, new Value(), false]
  }
  const elem = selected.Chan!.Type().Elem()
  const recv = result.ok ? new Value(result.value, elem) : Zero(elem)
  return [result.id, recv, result.ok]
}

reflectHooks.zero = Zero
