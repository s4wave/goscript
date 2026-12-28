import type { MapIter } from './map.js'
import type { StructType } from './type-composite.js'
import type { BasicType, FunctionType, PointerType } from './type-kinds.js'
import * as $ from '@goscript/builtin/index.js'
import type * as iter from '@goscript/iter/index.js'
import {
  Kind_String,
  Method,
  StructField,
  type ChanDir,
  type Kind,
  type ReflectValue,
} from './types.js'
export {
  Kind_String,
  Method,
  StructField,
  ValueError,
  type ChanDir,
  type Kind,
  type ReflectValue,
} from './types.js'
export const reflectHooks: {
  zero?: (t: Type) => Value
  mapRange?: (source: Value) => MapIter
  valueSeq?: (v: Value) => iter.Seq<Value>
  valueSeq2?: (v: Value) => iter.Seq2<Value, Value>
} = {}
export const reflectInternalHooks: Record<string, any> = {}
import type {
  Value,
} from './type-value.js'


// rtype is the common implementation of most values.
export class rtype {
  constructor(public kind: Kind) {}

  Kind(): Kind {
    return this.kind
  }

  String(): string {
    return Kind_String(this.kind)
  }

  Pointers(): boolean {
    const k = this.kind
    return k === Ptr || k === Map || k === Slice || k === Interface
  }
}

// funcType represents a function type.
export class funcType extends rtype {
  constructor(
    kind: Kind,
    public inCount: number = 0,
    public outCount: number = 0,
  ) {
    super(kind)
  }
}

// flag type for internal use.
export class flag {
  constructor(private _value: number | Kind) {
    if (typeof _value === 'number') {
      this._value = _value
    } else {
      this._value = _value
    }
  }

  valueOf(): number {
    return typeof this._value === 'number' ? this._value : this._value
  }

  static from(value: number | Kind): flag {
    return new flag(value)
  }
}

// bitVector class for tracking pointers.
export class bitVector {
  private bits: number[] = []

  Set(index: number): void {
    const wordIndex = Math.floor(index / 32)
    const bitIndex = index % 32
    while (this.bits.length <= wordIndex) {
      this.bits.push(0)
    }
    this.bits[wordIndex] |= 1 << bitIndex
  }

  Get(index: number): boolean {
    const wordIndex = Math.floor(index / 32)
    const bitIndex = index % 32
    if (wordIndex >= this.bits.length) {
      return false
    }
    return (this.bits[wordIndex] & (1 << bitIndex)) !== 0
  }
}

export const RecvDir: ChanDir = 1
export const SendDir: ChanDir = 2
export const BothDir: ChanDir = 3

export function ChanDir_String(d: ChanDir): string {
  switch (d) {
    case RecvDir:
      return '<-chan'
    case SendDir:
      return 'chan<-'
    case BothDir:
      return 'chan'
    default:
      return 'ChanDir' + d
  }
}

$.registerTextMethod('reflect.ChanDir', 'String', ChanDir_String)

// Invalid Kind constants.
export const Invalid: Kind = 0
export const Bool: Kind = 1
export const Int: Kind = 2
export const Int8: Kind = 3
export const Int16: Kind = 4
export const Int32: Kind = 5
export const Int64: Kind = 6
export const Uint: Kind = 7
export const Uint8: Kind = 8
export const Uint16: Kind = 9
export const Uint32: Kind = 10
export const Uint64: Kind = 11
export const Uintptr: Kind = 12
export const Float32: Kind = 13
export const Float64: Kind = 14
export const Complex64: Kind = 15
export const Complex128: Kind = 16
export const Array: Kind = 17
export const Chan: Kind = 18
export const Func: Kind = 19
export const Interface: Kind = 20
export const Map: Kind = 21
export const Ptr: Kind = 22
export const Pointer: Kind = Ptr
export const Slice: Kind = 23
export const String: Kind = 24
export const Struct: Kind = 25
export const UnsafePointer: Kind = 26

// typedSliceHints names, by element kind, the typed arrays that hold slices
// of fixed-size numeric elements, with the type hints of the compiler.
export const typedSliceHints: Partial<Record<Kind, string>> = {
  [Uint8]: 'byte',
  [Int8]: 'int8',
  [Int16]: 'int16',
  [Uint16]: 'uint16',
  [Int32]: 'int32',
  [Uint32]: 'uint32',
  [Float32]: 'float32',
  [Float64]: 'float64',
}

/**
 * sliceTypeHint returns the type hint of the typed array that holds slices of
 * elements of type elem, for $.makeSlice, or undefined for elements held in
 * plain arrays.
 */
export function sliceTypeHint(elem: Type): string | undefined {
  return typedSliceHints[elem.Kind()]
}

/**
 * sliceAppendHint returns the trailing hint of $.append and $.appendSlice
 * that keeps a slice of elements of type elem in its typed array, or
 * undefined for elements held in plain arrays.
 */
export function sliceAppendHint(
  elem: Type,
): typeof $.byteSliceHint | $.TypedSliceHint | undefined {
  const hint = sliceTypeHint(elem)
  if (hint === undefined) {
    return undefined
  }
  if (hint === 'byte') {
    return $.byteSliceHint
  }
  return $.typedSliceHints[hint as keyof typeof $.typedSliceHints]
}

export const canonicalTypes = new globalThis.Map<string, Type>()
export const constructingRegisteredTypes = new globalThis.Map<string, Type>()

// isIntegerKind reports whether k is a signed or unsigned integer kind.
export function isIntegerKind(k: Kind): boolean {
  return k >= Int && k <= Uintptr
}

// isFloatKind reports whether k is a floating-point kind.
export function isFloatKind(k: Kind): boolean {
  return k === Float32 || k === Float64
}

// convertInteger converts the numeric value x to integer kind k as a Go
// conversion does, truncating a float toward zero and wrapping to k's width.
export function convertInteger(x: number | bigint, k: Kind): number | bigint {
  switch (k) {
    case Int8:
      return $.int(x, 8)
    case Int16:
      return $.int(x, 16)
    case Int32:
      return $.int(x, 32)
    case Int:
      return $.int(x, 64)
    case Int64:
      return $.int64(x)
    case Uint8:
      return $.uint(x, 8)
    case Uint16:
      return $.uint(x, 16)
    case Uint32:
      return $.uint(x, 32)
    case Uint64:
      return $.uint64(x)
    default:
      // Uint and Uintptr.
      return $.uint(x, 64)
  }
}

// arrayOf returns the array type that a slice converted to t has the elements
// of: t itself, or what it points to, or undefined for any other type.
export function arrayOf(t: Type): Type | undefined {
  if (t.Kind() === Array) return t
  return t.Kind() === Ptr && t.Elem().Kind() === Array ? t.Elem() : undefined
}

// convertSliceToArray returns a pointer to the elements of slice where t is a
// pointer type, or else a copy of them, as an array of type array.
function convertSliceToArray(
  slice: $.Slice<unknown>,
  t: Type,
  array: Type,
): ReflectValue {
  // The slice holds the whole array.
  const length = array.Len()
  const pointer = t !== array
  if ($.len(slice) < length) {
    throw new Error(
      `reflect: cannot convert slice with length ${$.len(slice)} to ${pointer ? 'pointer to ' : ''}array with length ${length}`,
    )
  }
  if (pointer) {
    if (slice === null || $.isTypedNilValue(slice)) return null
    return $.sliceToArrayPointer(slice, length) as ReflectValue
  }
  return $.cloneArrayValue(
    $.sliceToArray(slice, length, sliceTypeHint(array.Elem())),
    reflectInternalHooks.typeInfoFromReflectType!(array),
  ) as ReflectValue
}

// convertValue converts the raw value x of type ft to the representation
// of type t, for Value.Convert.
export function convertValue(x: ReflectValue, ft: Type, t: Type): ReflectValue {
  if (!ft.ConvertibleTo(t)) {
    throw new Error(
      `reflect.Value.Convert: value of type ${ft.String()} cannot be converted to type ${t.String()}`,
    )
  }

  // Numbers change representation and width; an integer becomes a rune.
  const from = ft.Kind()
  const to = t.Kind()
  const numeric = typeof x === 'number' || typeof x === 'bigint'
  if (numeric && (isIntegerKind(from) || isFloatKind(from))) {
    if (isIntegerKind(to)) {
      return convertInteger(x, to)
    }
    if (to === Float32) {
      return $.float32(x)
    }
    if (to === Float64) {
      return Number(x)
    }
    if (to === String && isIntegerKind(from)) {
      return $.runeToString(x)
    }
  }

  // Strings convert to and from byte and rune slices.
  if (from === String && typeof x === 'string' && to === Slice) {
    if (t.Elem().Kind() === Uint8) {
      return $.stringToBytes(x)
    }
    if (t.Elem().Kind() === Int32) {
      return $.arrayToSlice($.stringToRunes(x))
    }
  }
  if (from === Slice) {
    const array = arrayOf(t)
    if (array !== undefined) {
      return convertSliceToArray(x as $.Slice<unknown>, t, array)
    }
  }
  if (from === Slice && to === String) {
    if (x === null) {
      return ''
    }
    if (ft.Elem().Kind() === Int32) {
      return $.runesToString(x as $.Slice<number>)
    }
    return $.bytesToString(x as $.Slice<number>)
  }

  // Every other conversion keeps the representation.
  return x
}

export function internType(t: Type): Type {
  // A canonical type interns to itself, so it needs no identity key.
  if (internedTypes.has(t)) {
    return t
  }
  const key = typeIdentityKey(t)
  $.markReflectTypeIdentity(t, key)
  const existing = canonicalTypes.get(key)
  if (existing) {
    $.markReflectTypeIdentity(existing, key)
    mergeTypeMetadata(existing, t)
    return existing
  }
  canonicalTypes.set(key, t)
  internedTypes.add(t)
  return t
}

// internedTypes holds the canonical types, which internType returned.
export const internedTypes = new WeakSet<Type>()

export function mergeTypeMetadata(target: Type, source: Type): void {
  if (
    target instanceof reflectInternalHooks.BasicType! &&
    source instanceof reflectInternalHooks.BasicType!
  ) {
    ;(target as BasicType).mergeMethodSignatures(
      (source as BasicType).methodSignatures(),
    )
    return
  }
  if (
    target instanceof reflectInternalHooks.PointerType! &&
    source instanceof reflectInternalHooks.PointerType!
  ) {
    ;(target as PointerType).mergeMethodSignatures(
      (source as PointerType).methodSignatures(),
    )
    return
  }
  if (
    target instanceof reflectInternalHooks.FunctionType! &&
    source instanceof reflectInternalHooks.FunctionType!
  ) {
    ;(target as FunctionType).mergeSignature(source as FunctionType)
    ;(target as FunctionType).mergeMethodSignatures(
      (source as FunctionType).methodSignatures(),
    )
  }
}

// typeIdentityKey returns a key that two types share exactly when they are
// identical in Go.
export function typeIdentityKey(t: Type, seen = new Set<Type>()): string {
  if (seen.has(t)) {
    return `${t.Kind()}:${t.PkgPath()}:${t.Name()}:${reflectInternalHooks.runtimeTypeString!(t)}`
  }
  seen.add(t)
  if (t instanceof reflectInternalHooks.StructType!) {
    return (t as StructType).identityKey(seen)
  }
  switch (t.Kind()) {
    // A named array or map differs from its underlying type by its name.
    case Array:
      return `${t.Kind()}:${reflectInternalHooks.runtimeTypeString!(t)}:${t.Len()}:${typeIdentityKey(t.Elem(), seen)}`
    case Chan:
    case Ptr:
    case Slice:
      return `${t.Kind()}:${reflectInternalHooks.runtimeTypeString!(t)}:${typeIdentityKey(t.Elem(), seen)}`
    case Map:
      return `${t.Kind()}:${reflectInternalHooks.runtimeTypeString!(t)}:${typeIdentityKey(t.Key(), seen)}:${typeIdentityKey(t.Elem(), seen)}`
    case Func: {
      if (t.Name() !== '') {
        return `${t.Kind()}:named:${t.PkgPath()}:${t.Name()}`
      }
      const params = globalThis.Array.from(
        { length: t.NumIn() },
        (_unused, idx) => typeIdentityKey(t.In(idx), seen),
      )
      const results = globalThis.Array.from(
        { length: t.NumOut() },
        (_unused, idx) => typeIdentityKey(t.Out(idx), seen),
      )
      return `${t.Kind()}:${t.PkgPath()}:${t.Name()}:${reflectInternalHooks.runtimeTypeString!(t)}:${t.IsVariadic()}:${params.join(',')}:${results.join(',')}`
    }
    default:
      return `${t.Kind()}:${t.PkgPath()}:${t.Name()}:${reflectInternalHooks.runtimeTypeString!(t)}`
  }
}

export function typeUnderlyingIdentityKey(t: Type, seen = new Set<Type>()): string {
  if (seen.has(t)) {
    return `${t.Kind()}:${t.PkgPath()}:${t.Name()}:${reflectInternalHooks.runtimeTypeString!(t)}`
  }
  seen.add(t)
  if (t instanceof reflectInternalHooks.BasicType!) {
    return `basic:${(t as BasicType).underlyingName()}`
  }
  if (t instanceof reflectInternalHooks.StructType!) {
    return (t as StructType).underlyingIdentityKey(seen)
  }
  switch (t.Kind()) {
    case Array:
      return `array:${t.Len()}:${typeIdentityKey(t.Elem(), seen)}`
    case Chan:
      return `chan:${t.ChanDir()}:${typeIdentityKey(t.Elem(), seen)}`
    case Ptr:
      return `ptr:${typeIdentityKey(t.Elem(), seen)}`
    case Slice:
      return `slice:${typeIdentityKey(t.Elem(), seen)}`
    case Map:
      return `map:${typeIdentityKey(t.Key(), seen)}:${typeIdentityKey(
        t.Elem(),
        seen,
      )}`
    case Func: {
      const params = globalThis.Array.from(
        { length: t.NumIn() },
        (_unused, idx) => typeIdentityKey(t.In(idx), seen),
      )
      const results = globalThis.Array.from(
        { length: t.NumOut() },
        (_unused, idx) => typeIdentityKey(t.Out(idx), seen),
      )
      return `func:${t.IsVariadic()}:${params.join(',')}:${results.join(',')}`
    }
    case Interface:
      return `interface:${reflectInternalHooks.typeMethods!(t).map((m: $.MethodSignature) => reflectInternalHooks.methodSignatureIdentityKey!(m)).join('|')}`
    default:
      return `${t.Kind()}:${t.PkgPath()}:${t.Name()}:${reflectInternalHooks.runtimeTypeString!(t)}`
  }
}

// isInterfaceLiteral reports whether name spells an unnamed interface type.
export function isInterfaceLiteral(name: string): boolean {
  return name === 'interface{}' || name.startsWith('interface {')
}

export function typeIsNamed(t: Type): boolean {
  if (t.Kind() === Interface) {
    return !isInterfaceLiteral(reflectInternalHooks.runtimeTypeString!(t))
  }
  if (t.Kind() === Struct || t.Kind() === Func) {
    return t.Name() !== ''
  }
  if (t instanceof reflectInternalHooks.BasicType!) {
    return t.Kind() !== Invalid && t.Name() !== ''
  }
  return t.Name() !== ''
}

// Type is the representation of a Go type.
export interface Type {
  // String returns a string representation of the type.
  String(): string

  // Kind returns the specific kind of this type.
  Kind(): Kind

  // Size returns the number of bytes needed to store a value of the given type.
  Size(): number

  // Elem returns a type's element type.
  // Panics if the type's Kind is not Array, Chan, Map, Pointer, or Slice.
  Elem(): Type

  // NumField returns a struct type's field count.
  NumField(): number

  // NumIn returns a function type's input count.
  // Panics if the type's Kind is not Func.
  NumIn(): number

  // In returns a function type's i'th input type.
  // Panics if the type's Kind is not Func or i is out of range.
  In(i: number): Type

  // NumOut returns a function type's output count.
  // Panics if the type's Kind is not Func.
  NumOut(): number

  // Out returns a function type's i'th output type.
  // Panics if the type's Kind is not Func or i is out of range.
  Out(i: number): Type

  // IsVariadic reports whether a function type's final input is variadic.
  // Panics if the type's Kind is not Func.
  IsVariadic(): boolean

  // PkgPath returns the package path for named types, empty for unnamed types.
  PkgPath(): string

  // Field returns a struct type's i'th field.
  // Panics if the type's Kind is not Struct or i is out of range.
  Field(i: number): StructField

  // FieldByIndex returns the nested field corresponding to index.
  // Panics if the type's Kind is not Struct.
  FieldByIndex(index: $.Slice<number>): StructField

  // FieldByName returns the struct field with the given name.
  FieldByName(name: string): [StructField, boolean]

  // FieldByNameFunc returns the first struct field whose name satisfies match.
  FieldByNameFunc(match: (name: string) => boolean): [StructField, boolean]

  // Key returns a map type's key type.
  // Panics if the type's Kind is not Map.
  Key(): Type

  // Name returns the type's name within its package.
  Name(): string

  // Implements reports whether the type implements the interface type u.
  Implements(u: Type | null): boolean

  // AssignableTo reports whether a value of this type is assignable to u.
  AssignableTo(u: Type | null): boolean

  // ConvertibleTo reports whether the Go conversion rules permit conversion to u.
  ConvertibleTo(u: Type | null): boolean

  // common returns the common type implementation.
  common?(): rtype

  // OverflowInt reports whether the int64 x cannot be represented by the type
  // Panics if the type's Kind is not Int, Int8, Int16, Int32, or Int64.
  OverflowInt(x: bigint): boolean

  // OverflowUint reports whether the uint64 x cannot be represented by the type
  // Panics if the type's Kind is not Uint, Uint8, Uint16, Uint32, Uint64, or Uintptr.
  OverflowUint(x: bigint): boolean

  // OverflowFloat reports whether the float64 x cannot be represented by the type
  // Panics if the type's Kind is not Float32 or Float64.
  OverflowFloat(x: number): boolean

  // OverflowComplex reports whether the complex128 x cannot be represented by
  // the type.
  // Panics if the type's Kind is not Complex64 or Complex128.
  OverflowComplex(x: $.Complex): boolean

  // Align returns the alignment in bytes of a value of the type in memory.
  Align(): number

  // FieldAlign returns the alignment in bytes of a value of the type as a field
  // of a struct.
  FieldAlign(): number

  // NumMethod returns the number of methods in the type's method set
  NumMethod(): number

  // Methods returns an iterator over the methods of the type's method set.
  Methods(): iter.Seq<Method>

  // Fields returns an iterator over the fields of a struct type.
  // Panics if the type's Kind is not Struct.
  Fields(): iter.Seq<StructField>

  // Ins returns an iterator over the input types of a function type.
  // Panics if the type's Kind is not Func.
  Ins(): iter.Seq<Type>

  // Outs returns an iterator over the output types of a function type.
  // Panics if the type's Kind is not Func.
  Outs(): iter.Seq<Type>

  // Method returns the i'th method in the type's method set.
  Method(i: number): Method

  // MethodByName returns the method with that name in the type's method set.
  MethodByName(name: string): [Method, boolean]

  // Len returns an array type's length.
  // Panics if the type's Kind is not Array.
  Len(): number

  // Bits returns the size of the type in bits
  // Panics if the type's Kind is not a sized type.
  Bits(): number

  // Comparable reports whether values of this type are comparable.
  Comparable(): boolean

  // runtimeString returns the runtime type string (see runtimeTypeString).
  runtimeString?(): string

  // ChanDir returns a channel type's direction.
  // Panics if the type's Kind is not Chan.
  ChanDir(): ChanDir

  // CanSeq reports whether a Value with this type can be iterated over
  // using Value.Seq.
  CanSeq(): boolean

  // CanSeq2 reports whether a Value with this type can be iterated over
  // using Value.Seq2.
  CanSeq2(): boolean
}

// typeMethodsSeq returns an iterator over the methods of the method set of
// t, as Type.Methods does.
export function typeMethodsSeq(t: Type): iter.Seq<Method> {
  return async (_yield: ((m: Method) => iter.YieldResult) | null) => {
    for (let i = 0; i < t.NumMethod(); i++) {
      if (!(await _yield!(t.Method(i)))) {
        return
      }
    }
  }
}

// typeFieldsSeq returns an iterator over the fields of the struct type t, as
// Type.Fields does.
export function typeFieldsSeq(t: Type): iter.Seq<StructField> {
  if (t.Kind() !== Struct) {
    throw new Error('reflect: Fields of non-struct type ' + t.String())
  }
  return async (_yield: ((f: StructField) => iter.YieldResult) | null) => {
    for (let i = 0; i < t.NumField(); i++) {
      if (!(await _yield!(t.Field(i)))) {
        return
      }
    }
  }
}

// typeInsSeq returns an iterator over the input types of the function type
// t, as Type.Ins does.
export function typeInsSeq(t: Type): iter.Seq<Type> {
  if (t.Kind() !== Func) {
    throw new Error('reflect: Ins of non-func type ' + t.String())
  }
  return async (_yield: ((in_: Type) => iter.YieldResult) | null) => {
    for (let i = 0; i < t.NumIn(); i++) {
      if (!(await _yield!(t.In(i)))) {
        return
      }
    }
  }
}

// typeOutsSeq returns an iterator over the output types of the function
// type t, as Type.Outs does.
export function typeOutsSeq(t: Type): iter.Seq<Type> {
  if (t.Kind() !== Func) {
    throw new Error('reflect: Outs of non-func type ' + t.String())
  }
  return async (_yield: ((out: Type) => iter.YieldResult) | null) => {
    for (let i = 0; i < t.NumOut(); i++) {
      if (!(await _yield!(t.Out(i)))) {
        return
      }
    }
  }
}

// nonChanTypePanic panics for ChanDir on a type that is not a channel.
export function nonChanTypePanic(t: Type): never {
  throw new Error(`reflect: ChanDir of non-chan type ${t.String()}`)
}

// canRangeFunc reports whether t is a func(yield func(...) bool) type
// whose yield function takes n arguments, as used by range over func.
export function canRangeFunc(t: Type, n: number): boolean {
  if (t.Kind() !== Func || t.NumIn() !== 1 || t.NumOut() !== 0) {
    return false
  }
  const y = t.In(0)
  return (
    y.Kind() === Func &&
    y.NumIn() === n &&
    y.NumOut() === 1 &&
    y.Out(0).Kind() === Bool
  )
}

// typeCanSeq implements Type.CanSeq.
export function typeCanSeq(t: Type): boolean {
  switch (t.Kind()) {
    case Int:
    case Int8:
    case Int16:
    case Int32:
    case Int64:
    case Uint:
    case Uint8:
    case Uint16:
    case Uint32:
    case Uint64:
    case Uintptr:
    case Array:
    case Slice:
    case Chan:
    case String:
    case Map:
      return true
    case Func:
      return canRangeFunc(t, 1)
    case Ptr:
      return t.Elem().Kind() === Array
  }
  return false
}

// typeCanSeq2 implements Type.CanSeq2.
export function typeCanSeq2(t: Type): boolean {
  switch (t.Kind()) {
    case Array:
    case Slice:
    case String:
    case Map:
      return true
    case Func:
      return canRangeFunc(t, 2)
    case Ptr:
      return t.Elem().Kind() === Array
  }
  return false
}

export function nonFunctionTypePanic(method: string, t: Type): never {
  throw new Error(`reflect: ${method} of non-func type ${t.String()}`)
}

// nonStructTypePanic panics for a method of a type that only structs have.
export function nonStructTypePanic(method: string, t: Type): never {
  throw new Error(`reflect: ${method} of non-struct type ${t.String()}`)
}

// typeOverflowComplex implements Type.OverflowComplex.
export function typeOverflowComplex(t: Type, x: $.Complex): boolean {
  if (t.Kind() === Complex128) return false
  if (t.Kind() !== Complex64) {
    throw new Error(
      `reflect: OverflowComplex of non-complex type ${t.String()}`,
    )
  }
  return [x.real, x.imag].some(
    (part) => Number.isFinite(part) && !Number.isFinite(Math.fround(part)),
  )
}

// typeFieldByIndex implements Type.FieldByIndex as in Go: each index after
// the first selects a field of the previous field's type, following a
// pointer to a struct.
export function typeFieldByIndex(t: Type, index: $.Slice<number>): StructField {
  if (t.Kind() !== Struct) {
    throw new Error('reflect: FieldByIndex of non-struct type ' + t.String())
  }
  let typ = t
  let field = new StructField({ Type: t })
  for (let i = 0; i < $.len(index); i++) {
    if (i > 0) {
      typ = field.Type!
      if (typ.Kind() === Ptr && typ.Elem().Kind() === Struct) {
        typ = typ.Elem()
      }
    }
    field = typ.Field($.index(index, i))
  }
  return field
}

// InvalidTypeClass is the type of an invalid, zero reflect.Value.
export class InvalidTypeClass implements Type {
  Kind(): Kind {
    return Invalid
  }
  Comparable(): boolean {
    return false
  }
  String(): string {
    return '<invalid reflect.Value>'
  }
  Name(): string {
    return ''
  }
  PkgPath(): string {
    return ''
  }
  Size(): number {
    return 0
  }
  Elem(): Type {
    throw new Error('reflect: Elem of invalid type')
  }
  Key(): Type {
    throw new Error('reflect: Key of invalid type')
  }
  NumField(): number {
    return 0
  }
  NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }
  In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }
  NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }
  Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }
  IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }
  Field(_i: number): StructField {
    throw new Error('reflect: Field of invalid type')
  }
  FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }
  FieldByName(_name: string): [StructField, boolean] {
    return [new StructField(), false]
  }
  FieldByNameFunc(_match: (name: string) => boolean): [StructField, boolean] {
    return [new StructField(), false]
  }
  Implements(_u: Type | null): boolean {
    return false
  }
  ConvertibleTo(u: Type | null): boolean {
    return reflectInternalHooks.typeConvertibleTo!(this, u)
  }

  AssignableTo(_u: Type | null): boolean {
    return false
  }
  OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: OverflowInt of invalid type')
  }
  OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: OverflowUint of invalid type')
  }
  OverflowFloat(_x: number): boolean {
    throw new Error('reflect: OverflowFloat of invalid type')
  }
  OverflowComplex(_x: $.Complex): boolean {
    throw new Error('reflect: OverflowComplex of invalid type')
  }
  Align(): number {
    throw new Error('reflect: Align of invalid type')
  }
  FieldAlign(): number {
    throw new Error('reflect: FieldAlign of invalid type')
  }
  Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }
  Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }
  Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }
  Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }
  NumMethod(): number {
    return 0
  }
  Method(i: number): Method {
    return reflectInternalHooks.typeMethod!(this, i)
  }
  MethodByName(_name: string): [Method, boolean] {
    return [reflectInternalHooks.zeroMethod!(), false]
  }
  Len(): number {
    throw new Error('reflect: Len of invalid type')
  }
  Bits(): number {
    throw new Error('reflect: Bits of invalid type')
  }

  public ChanDir(): ChanDir {
    return nonChanTypePanic(this)
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

// invalidTypeInstance is the singleton type of every invalid reflect.Value.
export const invalidTypeInstance = new InvalidTypeClass()

