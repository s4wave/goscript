import * as $ from '@goscript/builtin/index.js'
import type * as iter from '@goscript/iter/index.js'
import type { MapIter } from './map.js'
import {
  Method,
  StructField,
  ValueError,
  type Kind,
  type ReflectValue,
} from './types.js'
import {
  Array,
  Bool,
  BothDir,
  Chan,
  Complex128,
  Complex64,
  Float32,
  Float64,
  Func,
  Int,
  Int16,
  Int32,
  Int64,
  Int8,
  Interface,
  Invalid,
  Map,
  Ptr,
  RecvDir,
  SendDir,
  Slice,
  String,
  Struct,
  Uint,
  Uint16,
  Uint32,
  Uint64,
  Uint8,
  Uintptr,
  UnsafePointer,
  convertValue,
  invalidTypeInstance,
  reflectHooks,
  reflectInternalHooks,
  rtype,
  arrayOf,
  sliceTypeHint,
  typeIdentityKey,
  type Type,
} from './type-core.js'
import {
  StructType,
  goName,
  isExportedName,
  methodSignatureByName,
  isFieldName,
  needsPointerReceiver,
  nilReceiverMethod,
  promotedMethodPath,
  typeMethods,
  visibleMethods,
  methodTypeFromSignature,
  runtimeTypeString,
  structFieldStorageKey,
} from './type-composite.js'
import {
  BasicType,
  FunctionType,
  boxingInfo,
  callReflectFunction,
  genericInstanceMethodSet,
  genericMethodCall,
  interfaceStoreValue,
} from './type-kinds.js'

// storedLayouts keeps the layouts that storedLayout found.
const storedLayouts = new WeakMap<
  Type,
  NonNullable<ReturnType<typeof $.typeStoredLayout>>
>()

// storedLayout returns the layout of data of type t, or undefined where the data
// tells its layout itself.
function storedLayout(t: Type): ReturnType<typeof $.typeStoredLayout> {
  let layout = storedLayouts.get(t)
  if (layout === undefined) {
    layout = $.typeStoredLayout(
      reflectInternalHooks.typeInfoFromReflectType!(t),
    )
    if (layout !== undefined) storedLayouts.set(t, layout)
  }
  return layout
}

// methodName returns the name of a method of Value as Go's panics give it.
function methodName(method?: string): string {
  return method === undefined ? 'unknown method' : `reflect.Value.${method}`
}

// copyStored returns a copy of value, of type t, to store in a new place: a
// struct or array does not share its storage with the source.
export function copyStored<T>(value: T, t: Type): T {
  if (typeof value !== 'object' || value === null) return value
  if (t.Kind() === Struct) {
    return $.markAsStructValue($.cloneStructValue(value))
  }
  if (t.Kind() === Array) {
    return $.cloneArrayValue(
      value,
      reflectInternalHooks.typeInfoFromReflectType!(t),
    )
  }
  return value
}

// Value is the reflection interface to a Go value.
//
// The compiler shares a Value between the copies of it instead of cloning
// it (see isSharedValueType), so a method must not change the value it
// refers to in place: setters write through to its storage, as the copies of
// a Go reflect.Value share the variable it refers to.
export class Value {
  // __typeInfo registers Value so a type assertion to reflect.Value matches a
  // Value and yields the zero Value when it fails.
  static __typeInfo = $.registerStructType(
    'reflect.Value',
    () => new Value(),
    [],
    Value,
  )

  private _value: ReflectValue
  private _type: Type
  // _parentVarRef tracks the VarRef this value was dereferenced from (for Set support)
  private _parentVarRef?: $.VarRef<ReflectValue>
  // _parentStruct and _fieldName track the parent struct and field name for struct field Set() support
  private _parentStruct?: Record<string, unknown>
  private _fieldName?: string
  private _interfaceValue?: ReflectValue
  // _container is the struct or array that v is a field or element of, the
  // pointer that it was reached through, or for a pointer the value that Addr
  // was called on, which lead to the storage around v.
  private _container?: Value
  // _addressable is whether the value is addressable, as in Go: an element
  // of a pointer or slice, or a field or array element of an addressable value.
  private _addressable = false
  // _readOnly is set for a value obtained through an unexported field, which
  // can be read but neither set nor returned by Interface. _embedded is set
  // if that field was embedded and in no other unexported field, for its value
  // or what it points to, whose exported fields are not read only.
  private _readOnly = false
  private _embedded = false

  constructor(
    value?: ReflectValue | Record<string, never>,
    type?: Type | null,
    parentVarRef?: $.VarRef<ReflectValue>,
    parentStruct?: Record<string, unknown>,
    fieldName?: string,
    interfaceValue?: ReflectValue,
  ) {
    // Handle zero-value initialization: new Value({}) or new Value()
    // This corresponds to reflect.Value{} in Go which is an invalid/zero value
    if (type === undefined || type === null) {
      this._value = null
      this._type = invalidTypeInstance
    } else {
      this._value = value as ReflectValue
      this._type = type
    }
    this._parentVarRef = parentVarRef
    this._parentStruct = parentStruct
    this._fieldName = fieldName
    this._interfaceValue = interfaceValue
  }

  public clone(): Value {
    // The fields of a constructed Value are already normalized, so the copy
    // takes them as they are rather than checking them again.
    const cloned = new Value()
    cloned._value = this._value
    cloned._type = this._type
    cloned._parentVarRef = this._parentVarRef
    cloned._parentStruct = this._parentStruct
    cloned._fieldName = this._fieldName
    cloned._interfaceValue = this._interfaceValue
    cloned._container = this._container
    cloned._addressable = this._addressable
    cloned._readOnly = this._readOnly
    cloned._embedded = this._embedded
    return cloned
  }

  // withAccess sets whether v is addressable and read only, and whether it is
  // so only for being embedded, and returns v.
  private withAccess(
    addressable: boolean,
    readOnly: boolean,
    embedded = false,
  ): Value {
    this._addressable = addressable
    this._readOnly = readOnly
    this._embedded = embedded
    return this
  }

  // within sets the container of v, and returns v.
  private within(container: Value): Value {
    this._container = container
    return this
  }

  // recordParts records which structs and arrays v is in, so that pointers to it
  // and to what is around it in memory have consistent places.
  private recordParts(): void {
    this._container?.recordParts()
    const kind = this.Kind()
    if (kind !== Struct && kind !== Array) return

    // The class of an unnamed or generic struct does not tell its layout.
    if (kind === Struct) {
      const info = reflectInternalHooks.typeInfoFromReflectType!(this._type)
      $.unsafePointer(this.currentValue(), $.typeStoredLayout(info))
    }
    if (this._parentStruct && this._fieldName !== undefined)
      $.fieldPart(this._parentStruct, this._fieldName)
    else if (this._parentVarRef) $.pointedPart(this._parentVarRef)
  }

  // derive returns v, a new Value read from this one, as read only if this one
  // is. An embedded field lends its access to its own fields only, not to v.
  public derive(v: Value): Value {
    return v.withAccess(v._addressable, this._readOnly)
  }

  // mustBe panics unless v is of one of the kinds, for the given method.
  private mustBe(method: string, ...kinds: Kind[]): void {
    if (!kinds.includes(this.Kind())) {
      throw new ValueError({
        Kind: this.Kind(),
        Method: `reflect.Value.${method}`,
      })
    }
  }

  // assignTo returns the value of v to store in a variable of type target, for
  // the function or operation context, which panics if v is not assignable to
  // it: boxed with its type when target is an interface.
  public assignTo(context: string, target: Type): ReflectValue {
    if (!this.IsValid()) {
      throw new Error(
        `${context}: value of type nil is not assignable to type ${target.String()}`,
      )
    }
    if (!this.isAssignableTo(target)) {
      throw new Error(
        `${context}: value of type ${this._type.String()} is not assignable to type ${target.String()}`,
      )
    }
    return interfaceStoreValue(this, target)
  }

  // isAssignableTo reports whether v is assignable to the type target. A value
  // of a type whose methods are not described, such as that of an error of a
  // hand-written package, is assignable to an interface whose methods it has.
  public isAssignableTo(target: Type): boolean {
    if (this._type === target || this._type.AssignableTo(target)) return true
    if (target.Kind() !== Interface || typeMethods(this._type).length !== 0) {
      return false
    }
    const current = this.currentValue()
    if (typeof current !== 'object' || current === null) return false
    return typeMethods(target).every(
      ({ name }) => typeof Reflect.get(current, name) === 'function',
    )
  }

  // mustBeExported panics if v is the zero Value or was obtained through an
  // unexported field, for the given method, or for a function of the package,
  // which Go does not name.
  public mustBeExported(method?: string): void {
    if (!this.IsValid()) {
      throw new ValueError({ Kind: Invalid, Method: methodName(method) })
    }
    if (this._readOnly) {
      throw new Error(
        `reflect: ${methodName(method)} using value obtained using unexported field`,
      )
    }
  }

  // mustBeAssignable panics unless v can be set, for the given method.
  public mustBeAssignable(method?: string): void {
    this.mustBeExported(method)
    if (!this._addressable) {
      throw new Error(
        `reflect: ${methodName(method)} using unaddressable value`,
      )
    }
  }

  // currentValue returns the value v refers to. Calling a method copies a
  // Value, as in Go, so a setter on a copy updates the shared parent VarRef or
  // struct field but not this Value's own _value; getters and Select read
  // through here.
  public currentValue(): ReflectValue {
    if (this._parentVarRef) {
      return this._parentVarRef.value
    }
    if (this._parentStruct && this._fieldName !== undefined) {
      const value = this._parentStruct[this._fieldName]
      return value === undefined ? null : (value as ReflectValue)
    }
    return this._value
  }

  private storeValue(value: ReflectValue): void {
    // A float32 holds a value rounded to float32 precision, as in Go.
    if (this.Kind() === Float32 && typeof value === 'number') {
      value = Math.fround(value)
    }

    // An array is copied into its existing storage, which slices of it share.
    if (this.Kind() === Array) {
      const target = this.currentValue()
      value = $.assignFieldValue(
        target,
        value,
        reflectInternalHooks.typeInfoFromReflectType!(this._type),
      )
    }

    // A struct is copied into its existing storage.
    if (this.Kind() === Struct) {
      const target = this.currentValue()
      $.assignStruct(
        target,
        value,
        reflectInternalHooks.typeInfoFromReflectType!(this._type),
      )
      this._value = target
      return
    }

    // Write the value and the storage it came from.
    this._value = value
    if (this._parentVarRef) {
      this._parentVarRef.value = value
    }
    if (this._parentStruct && this._fieldName !== undefined) {
      this._parentStruct[this._fieldName] = value
    }
  }

  // integerValue returns the integer that v holds as a bigint, however it is
  // stored: as a number (up to 32 bits and int) or a bigint (int64, uint64).
  private integerValue(): bigint {
    const current = this.currentValue()
    if (typeof current === 'bigint') return current
    if (typeof current === 'number') return BigInt(current)
    return BigInt((current ?? 0).valueOf() as number)
  }

  // Int returns v's underlying value as an int64, matching reflect.Value.Int.
  public Int(): bigint {
    if (!this.CanInt()) {
      throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Int' })
    }
    return this.integerValue()
  }

  // Uint returns v's underlying value as a uint64, matching reflect.Value.Uint.
  public Uint(): bigint {
    if (!this.CanUint()) {
      throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Uint' })
    }
    return this.integerValue()
  }

  // Float returns v's underlying value as a float64.
  public Float(): number {
    if (!this.CanFloat()) {
      throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Float' })
    }
    return Number(this.currentValue() ?? 0)
  }

  public Bool(): boolean {
    const current = this.currentValue()
    if (typeof current === 'boolean') {
      return current
    }
    throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Bool' })
  }

  // String returns the string that v holds, or for any other kind the type of
  // v, as in <int Value>. It does not panic, as fmt calls it.
  public String(): string {
    if (this.Kind() === Invalid) return '<invalid Value>'
    const current = this.currentValue()
    if (typeof current === 'string') return current
    if (this.Kind() === String) return ''
    return `<${this._type.String()} Value>`
  }

  // Len returns v's length, also of the array that v points to.
  public Len(): number {
    const value = this.currentValue()
    switch (this.Kind()) {
      case Slice:
      case Array:
      case String:
      case Map:
      case Chan:
        return $.len(value as $.Slice<unknown>)
      case Ptr:
        return this.arrayPointerType('Len').Len()
    }
    throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Len' })
  }

  // arrayPointerType returns the array type that the pointer v points to, for
  // the given method, which panics for a pointer to anything else.
  private arrayPointerType(method: string): Type {
    const elem = this._type.Elem()
    if (elem.Kind() !== Array) {
      throw new Error(
        `reflect: call of reflect.Value.${method} on ptr to non-array Value`,
      )
    }
    return elem
  }

  public Kind(): Kind {
    return this._type.Kind()
  }

  public Type(): Type {
    if (!this.IsValid()) {
      throw new ValueError({ Kind: Invalid, Method: 'reflect.Value.Type' })
    }
    return this._type
  }

  public IsValid(): boolean {
    // In Go, a Value is valid if it was properly constructed (not the zero Value{}).
    // A valid Value can have a nil underlying value (e.g., nil map, nil pointer).
    // We check if the type is valid (not the invalid type sentinel).
    return this._type !== invalidTypeInstance
  }

  // IsNil reports whether v, of a kind that can be nil, is nil.
  public IsNil(): boolean {
    switch (this.Kind()) {
      case Chan:
      case Func:
      case Interface:
      case Map:
      case Ptr:
      case Slice:
      case UnsafePointer:
        return this.holdsNil()
    }
    throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.IsNil' })
  }

  // holdsNil is IsNil for a value that may be of any kind.
  private holdsNil(): boolean {
    const value = this.currentValue()
    if (value === null || value === undefined) {
      return true
    }
    // An interface holding a typed nil has a dynamic type, so it is not nil.
    return this.Kind() !== Interface && $.isTypedNilValue(value)
  }

  public Index(i: number): Value {
    if (this.Kind() === Slice || this.Kind() === Array) {
      if (i < 0 || i >= $.len(this.currentValue() as $.Slice<unknown>)) {
        throw new Error(
          `reflect: ${this.Kind() === Slice ? 'slice' : 'array'} index out of range`,
        )
      }
      const ref = $.indexRef(
        this.currentValue() as any,
        i,
      ) as $.VarRef<ReflectValue>
      return new Value(ref.value, this._type.Elem(), ref)
        .withAccess(this.Kind() === Slice || this._addressable, this._readOnly)
        .within(this)
    }
    // A byte of a string has no storage.
    if (this.Kind() === String) {
      const value = this.currentValue() as string
      if (i < 0 || i >= $.len(value)) {
        throw new Error('reflect: string index out of range')
      }
      return this.derive(
        new Value(
          $.indexStringOrBytes(value, i),
          new BasicType(Uint8, 'uint8', 1),
        ),
      )
    }
    throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Index' })
  }

  // Slice returns v[i:j].
  public Slice(i: number, j: number): Value {
    if (this.Kind() !== String) {
      return this.sliceElements('Slice', i, j)
    }
    const value = this.currentValue() as string
    if (i < 0 || j < i || j > $.len(value)) {
      throw new Error('reflect.Value.Slice: string slice index out of bounds')
    }
    // As in Go, a substring has the same access as the string.
    return new Value($.sliceStringOrBytes(value, i, j), this._type).withAccess(
      this._addressable,
      this._readOnly,
      this._embedded,
    )
  }

  // Slice3 is the 3-index form of the slice operation: it returns v[i:j:k].
  public Slice3(i: number, j: number, k: number): Value {
    return this.sliceElements('Slice3', i, j, k)
  }

  // sliceElements returns v[i:j:k], or v[i:j] without k, for the given method.
  private sliceElements(
    method: string,
    i: number,
    j: number,
    k?: number,
  ): Value {
    // Only a slice, or an array that has storage to share, slices.
    this.mustBe(method, Slice, Array)
    const isArray = this.Kind() === Array
    if (isArray && !this._addressable) {
      throw new Error(`reflect.Value.${method}: slice of unaddressable array`)
    }

    // The indexes are bounded by the capacity, not by the length.
    const value = this.currentValue() as $.Slice<unknown>
    const capacity = $.cap(value)
    const max = k ?? capacity
    if (i < 0 || j < i || max < j || max > capacity) {
      throw new Error(`reflect.Value.${method}: slice index out of bounds`)
    }

    // The result shares the elements, so that writes through it (as by
    // reflect.Copy) are seen in the original. An array yields a slice of its
    // element type.
    const typ =
      isArray ? reflectInternalHooks.SliceOf!(this._type.Elem()) : this._type
    return this.derive(new Value($.goSlice(value, i, j, k), typ)).within(this)
  }

  // Recv receives and returns a value from the channel v. It blocks until a
  // value is ready. The boolean is false if the value is the zero value
  // received because the channel is closed.
  public async Recv(): Promise<[Value, boolean]> {
    // A closed channel yields the zero value and false.
    const result = await $.chanRecvWithOk(this.recvChan())
    if (!result.ok) {
      return [reflectHooks.zero!(this._type.Elem()), false]
    }
    return [new Value(result.value, this._type.Elem()), true]
  }

  // Seq returns an iter.Seq[Value] that loops over the elements of v, as a
  // range loop would.
  public Seq(): iter.Seq<Value> {
    return reflectHooks.valueSeq!(this)
  }

  // Seq2 returns an iter.Seq2[Value, Value] that loops over the elements of
  // v, as a range loop with two variables would.
  public Seq2(): iter.Seq2<Value, Value> {
    return reflectHooks.valueSeq2!(this)
  }

  // Bytes returns v's underlying value, a slice of bytes or an addressable
  // array of bytes, which the result shares.
  public Bytes(): $.Slice<number> {
    this.mustBe('Bytes', Slice, Array)
    const isArray = this.Kind() === Array
    if (this._type.Elem().Kind() !== Uint8) {
      throw new Error(
        `reflect.Value.Bytes of non-byte ${isArray ? 'array' : 'slice'}`,
      )
    }
    const value = this.currentValue() as $.Slice<number>
    if (!isArray) return value
    if (!this._addressable) {
      throw new Error('reflect.Value.Bytes of unaddressable byte array')
    }
    return $.goSlice(value, 0, $.len(value))
  }

  public Elem(): Value {
    // Read through to the parent, so the element sees values Set elsewhere.
    const value = this.currentValue()

    // For pointers, unwrap the VarRef and return the element, tracking the parent
    if (this._type.Kind() === Ptr && $.isVarRef(value)) {
      const varRef = value as $.VarRef<ReflectValue>
      const elemType = this._type.Elem()
      return new Value(varRef.value, elemType, varRef)
        .withAccess(true, this._readOnly, this._embedded)
        .within(this)
    }
    if (
      this._type.Kind() === Ptr &&
      value &&
      typeof value === 'object' &&
      '__goValue' in value &&
      $.isVarRef((value as { __goValue: unknown }).__goValue)
    ) {
      const varRef = (value as { __goValue: $.VarRef<ReflectValue> }).__goValue
      return new Value(varRef.value, this._type.Elem(), varRef)
        .withAccess(true, this._readOnly, this._embedded)
        .within(this)
    }
    if (this._type.Kind() === Interface) {
      // The element of a nil interface is the zero Value, as in Go.
      const value = this.currentValue()
      if (value === null || value === undefined) {
        return new Value()
      }
      const elem = reflectInternalHooks.ValueOf!(value)
      return this.derive(elem)
    }
    if (this._type.Kind() === Ptr) {
      // A pointer to a struct is the struct object itself.
      if (this.IsNil()) {
        return new Value()
      }
      return new Value(value, this._type.Elem())
        .withAccess(true, this._readOnly, this._embedded)
        .within(this)
    }
    throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Elem' })
  }

  public NumField(): number {
    this.mustBe('NumField', Struct)
    return this._type.NumField()
  }

  public Field(i: number): Value {
    // Validate the kind and the field index.
    if (this.Kind() !== Struct) {
      throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Field' })
    }
    // A StructType gives the field's type and storage key directly, without
    // making a StructField.
    const typ = this.Type()
    if (i < 0 || i >= typ.NumField()) {
      throw new Error('reflect: Field index out of range')
    }
    let fieldType: Type
    let fieldKey: string
    let exported: boolean
    let embedded: boolean
    if (typ instanceof StructType) {
      ;({
        type: fieldType,
        key: fieldKey,
        exported,
        anonymous: embedded,
      } = typ.field(i))
    } else {
      const field = typ.Field(i)
      fieldType = field.Type!
      fieldKey = structFieldStorageKey(typ, i)
      exported = field.IsExported()
      embedded = field.Anonymous
    }

    // Read the field from the struct's storage, where an unset field is nil.
    const structValue = this.currentValue() as Record<string, any>
    const parentObj = structValue
    const fieldVal = parentObj[fieldKey] ?? null

    // The exported fields of an embedded field can be set, but not those of
    // any other unexported field, nor of a field embedded in one.
    const sticky = this._readOnly && !this._embedded

    // Pass parent struct and field name so Set() can update the struct
    return new Value(fieldVal, fieldType, undefined, parentObj, fieldKey)
      .withAccess(
        this._addressable,
        sticky || !exported,
        !sticky && !exported && embedded,
      )
      .within(this)
  }

  public FieldByIndex(index: $.Slice<number>): Value {
    // Step through embedded struct pointers as Go does, panicking on a nil
    // one.
    const path = $.asArray(index)
    if (path.length === 1) return this.Field(path[0])
    this.mustBe('FieldByIndex', Struct)
    const [field, err] = this.FieldByIndexErr(index)
    if (err !== null) {
      throw new Error(
        'reflect: indirection through nil pointer to embedded struct',
      )
    }
    return field
  }

  // FieldByIndexErr returns the nested field corresponding to index, or an
  // error if evaluation requires stepping through a nil pointer to an
  // embedded struct.
  public FieldByIndexErr(index: $.Slice<number>): [Value, $.GoError] {
    if ($.len(index) !== 1) this.mustBe('FieldByIndexErr', Struct)
    let current: Value = this
    let i = 0
    for (const fieldIndex of $.asArray(index)) {
      if (
        i > 0 &&
        current.Kind() === Ptr &&
        current.Type().Elem().Kind() === Struct
      ) {
        if (current.IsNil()) {
          return [
            new Value(),
            $.newError(
              'reflect: indirection through nil pointer to embedded struct field ' +
                current.Type().Elem().Name(),
            ),
          ]
        }
        current = current.Elem()
      }
      current = current.Field(fieldIndex)
      i++
    }
    return [current, null]
  }

  public FieldByName(name: string): Value {
    this.mustBe('FieldByName', Struct)
    const [field, ok] = this.Type().FieldByName(name)
    if (!ok) {
      return new Value(null, invalidTypeInstance)
    }
    return this.FieldByIndex(field.Index)
  }

  // FieldByNameFunc returns the struct field with a name that satisfies
  // the match function, or the zero Value if no field was found.
  public FieldByNameFunc(match: ((name: string) => boolean) | null): Value {
    const [field, ok] = this.Type().FieldByNameFunc(match!)
    if (!ok) {
      return new Value(null, invalidTypeInstance)
    }
    return this.FieldByIndex(field.Index)
  }

  // UnsafePointer returns v's value as an unsafe.Pointer, which keeps the layout
  // of the data that it points to: that of a pointer's element, or the elements
  // of a slice or string.
  public UnsafePointer(): unknown {
    // Only these kinds hold a pointer.
    const kind = this.Kind()
    switch (kind) {
      case Chan:
      case Func:
      case Map:
      case Ptr:
      case Slice:
      case String:
      case UnsafePointer:
        break
      default:
        throw new ValueError({
          Kind: kind,
          Method: 'reflect.Value.UnsafePointer',
        })
    }
    const value = this.currentValue()
    if (this.holdsNil()) return null

    // The data of a string is its bytes, and that of a slice its elements, also
    // those beyond its length.
    if (kind === String) return $.stringDataRef(value as string)
    if (kind !== Ptr && kind !== Slice) return value
    let pointer: unknown = value
    if (kind === Slice) pointer = $.sliceDataRef(value as $.Slice<unknown>)
    else if (!$.isVarRef(value)) {
      // A pointer of a named type is boxed with it.
      const boxed = (value as { __goValue?: unknown }).__goValue
      if (boxed !== undefined) pointer = boxed
    }
    this.recordParts()
    return $.unsafePointer(pointer, storedLayout(this._type.Elem()))
  }

  // Pointer returns v's value as a uintptr, which is what the conversion of
  // UnsafePointer to one gives. Unlike it, a function has its code address.
  public Pointer(): number {
    const kind = this.Kind()
    switch (kind) {
      case Chan:
      case Func:
      case Map:
      case Ptr:
      case Slice:
      case String:
      case UnsafePointer:
        break
      default:
        throw new ValueError({ Kind: kind, Method: 'reflect.Value.Pointer' })
    }
    return Number($.unsafeAddress(this.UnsafePointer()))
  }

  // UnsafeAddr returns the address of the value's storage, which is that of the
  // pointer that Addr returns.
  public UnsafeAddr(): number {
    if (!this.IsValid()) {
      throw new ValueError({
        Kind: Invalid,
        Method: 'reflect.Value.UnsafeAddr',
      })
    }
    if (!this._addressable) {
      throw new Error('reflect.Value.UnsafeAddr of unaddressable value')
    }
    return this.Addr().Pointer()
  }

  public pointer(): unknown {
    return this._value
  }

  public get ptr(): unknown {
    return this._value
  }

  // Internal method to access the underlying value
  public get value(): ReflectValue {
    return this.currentValue()
  }

  // Convert method needed by iter.ts
  // Convert returns the value v converted to type t, as a Go conversion
  // would: numeric values change their representation and width, and
  // strings convert to and from byte and rune slices.
  public Convert(t: Type): Value {
    if (!this.IsValid()) {
      throw new ValueError({ Kind: Invalid, Method: 'reflect.Value.Convert' })
    }
    const typ = this.Type()
    const target = t.Kind()
    const converted = convertValue(this.currentValue(), typ, t)

    // An interface holds the value with its type, also if it cannot be read.
    if (target === Interface && this.Kind() !== Interface) {
      const boxed = this.clone().withAccess(false, false).Interface()
      return this.derive(new Value(boxed, t))
    }
    return this.derive(
      new Value(
        target === Struct || target === Array ?
          copyStored(converted, t)
        : converted,
        t,
      ),
    ).within(this)
  }

  // CanConvert reports whether the value is convertible to type t. The
  // interface dynamic-type case from Go does not arise here because values
  // are always built from their dynamic type.
  public CanConvert(t: Type): boolean {
    if (!this.Type().ConvertibleTo(t)) return false

    // A slice converts to an array, or a pointer to one, that it is as long as.
    const array = this.Kind() === Slice ? arrayOf(t) : undefined
    return array === undefined || this.Len() >= array.Len()
  }

  // CanAddr reports whether v is addressable, as in Go.
  public CanAddr(): boolean {
    return this._addressable
  }

  // Addr returns a pointer value for the address of v, which panics if v is not
  // addressable.
  public Addr(): Value {
    if (!this._addressable) {
      throw new Error('reflect.Value.Addr of unaddressable value')
    }

    // Point at the field or variable that holds the value, the struct object
    // itself, or else a new variable.
    const ptrType = reflectInternalHooks.PointerTo!(this.Type())
    let pointer: ReflectValue
    if (this._parentStruct && this._fieldName) {
      pointer = $.fieldRef(this._parentStruct, this._fieldName)
    } else if (this._parentVarRef) {
      pointer = this._parentVarRef
    } else if (this.Kind() === Struct) {
      pointer = this._value
    } else {
      pointer = $.varRef(this._value)
    }

    // The pointer keeps the access of an embedded field, so that Addr().Elem()
    // is as v is.
    return new Value(pointer, ptrType)
      .withAccess(false, this._readOnly, this._embedded)
      .within(this)
  }

  // CanSet reports whether v can be set: whether it is addressable and was not
  // obtained through an unexported field.
  public CanSet(): boolean {
    return this._addressable && !this._readOnly
  }

  public Set(x: Value): void {
    this.mustBeAssignable('Set')
    x.mustBeExported('Set')
    this.storeValue(x.assignTo('reflect.Set', this._type))
  }

  // Interface returns v's current value as an interface value, boxed with its
  // named type.
  public Interface(): ReflectValue {
    if (!this.IsValid()) {
      throw new ValueError({ Kind: Invalid, Method: 'reflect.Value.Interface' })
    }
    if (this._readOnly) {
      throw new Error(
        'reflect.Value.Interface: cannot return value obtained from unexported field or method',
      )
    }

    // Return the interface value v was made from.
    if (this._interfaceValue !== undefined) {
      return this._interfaceValue
    }

    // An interface Value holds its dynamic value, which is already boxed with
    // its own type.
    const current = this.currentValue()
    if (this._type.Kind() === Interface) {
      return current
    }

    // Find whether the type or its pointer element is named.
    const { typeInfo, typeString, namedType, elemType, namedElemType } =
      boxingInfo(this._type)

    // A pointer or channel shares its object with values of other types, so
    // the object carries only the type *T or chan T, and a box carries a named
    // pointer type, which has no methods, a channel type of one direction, or
    // unsafe.Pointer, as the compiler boxes them. Other named types are boxed
    // below.
    const kind = this._type.Kind()
    if (
      namedType ? kind === Ptr
      : kind === Chan ? this._type.ChanDir!() !== BothDir
      : kind === UnsafePointer
    ) {
      return $.namedValueInterfaceValue<ReflectValue>(
        current,
        typeString,
        {},
        typeInfo,
      )
    }

    // An instance of a generic struct type is boxed with the methods of its
    // instantiated type, as the compiler boxes it, since its methods take
    // the type arguments that its class does not have.
    const generic = genericInstanceMethodSet(this._type, current)
    if (generic !== undefined) {
      return $.namedValueInterfaceValue<ReflectValue>(
        $.isVarRef(current) ? current.value : current,
        typeString,
        generic.methods,
        typeInfo,
        generic.signatures,
      )
    }

    // A pointer to a struct is the struct object itself, whose methods
    // satisfy interfaces, so it is tagged with its type but not boxed.
    if (elemType !== null && elemType.Kind() === Struct) {
      let target = $.isVarRef(current) ? current.value : current
      // A pointer to a named struct converted to a pointer to an unnamed
      // struct type, such as one made by StructOf, has none of the methods
      // of the named type, so it is a view of the struct without them.
      if (
        elemType.Name() === '' &&
        reflectInternalHooks.isNamedStructObject!(target)
      ) {
        target = reflectInternalHooks.unnamedStructView!(target)
      } else if ($.isVarRef(current)) {
        // A pointer to an element or a field stays the reference that & makes
        // of it, so that the two are equal.
        target = current
      }
      return $.interfaceValue<ReflectValue>(
        target ?? null,
        typeString,
        typeInfo,
      )
    }

    // Box a copy of a named struct with its type, as the compiler does: the
    // object itself may be what a pointer to it holds, and boxing tags it.
    if (this._type.Kind() === Struct && namedType) {
      const copy =
        current !== null && typeof current === 'object' ?
          $.cloneStructValue(current)
        : current
      return $.interfaceValue<ReflectValue>(copy, typeString, typeInfo)
    }
    if (
      (namedType && this._type.Kind() !== Struct) ||
      (this._type.Kind() === Ptr && namedElemType)
    ) {
      // Use the registered method set, so the box satisfies interfaces.
      const registered = $.namedValueMethods(typeString)
      return $.namedValueInterfaceValue<ReflectValue>(
        current,
        typeString,
        registered?.methods ?? {},
        typeInfo,
        registered?.signatures,
      )
    }

    // A number is boxed with its kind, as the compiler boxes it, so that it
    // keeps its type: a raw number in an interface is taken for an int by
    // reflect and %T, a float64 with an integer value too, and for a float32
    // by type assertions and switches.
    if (kind >= Int && kind <= Float64) {
      return $.basicInterfaceValue<ReflectValue>(current, typeString)
    }

    // Box an unnamed value with its type, as the compiler does when it
    // converts the value to an interface. A nil slice, map, func, chan or
    // pointer then keeps its type, so the interface is not nil, and a
    // pointer such as *[]T reports its type to reflect.ValueOf.
    return $.interfaceValue<ReflectValue>(current, typeString, typeInfo)
  }

  public MethodByName(name: string): Value {
    if (!this.IsValid()) {
      throw new ValueError({
        Kind: Invalid,
        Method: 'reflect.Value.MethodByName',
      })
    }

    // Only exported methods in the method set of the type can be found. One of
    // a hand-written type may be missing from its type information, unless that
    // tells that it needs a pointer.
    const typ = this.Type()
    const [signature] = methodSignatureByName(typ, name)
    if (
      signature === undefined &&
      (!isExportedName(name) ||
        needsPointerReceiver(typ, name) ||
        isFieldName(typ, name))
    ) {
      return new Value()
    }
    if (typ.Kind() === Interface && this.IsNil()) {
      if (signature === undefined) return new Value()
      throw new Error('reflect: Method on nil interface value')
    }
    const bound = this.boundMethod(signature?.name ?? name)
    if (bound === undefined) {
      return new Value()
    }

    // The method value has the method's signature without the receiver.
    const methodType =
      signature ?
        methodTypeFromSignature(signature, this.Type(), false)
      : new FunctionType('func')
    const value = this.derive(new Value(bound, methodType))
    return isExportedName(name) ? value : value.withAccess(false, true)
  }

  // Method returns a function value for the i'th method of the method set of
  // v's type, with v bound as its receiver.
  public Method(i: number): Value {
    if (!this.IsValid()) {
      throw new ValueError({ Kind: Invalid, Method: 'reflect.Value.Method' })
    }
    const methods = visibleMethods(this.Type())
    if (i < 0 || i >= methods.length) {
      throw new Error('reflect: Method index out of range')
    }
    return this.MethodByName(goName(methods[i].name))
  }

  // boundMethod returns the method called name bound to the value, or
  // undefined if the value has no such method.
  private boundMethod(name: string): ((...args: any[]) => any) | undefined {
    // A struct or other object receiver carries its methods.
    const current = this.currentValue()
    const receiver = $.isVarRef(current) ? current.value : current
    if (receiver === null || receiver === undefined) {
      return nilReceiverMethod(this.Type(), name)
    }

    // A struct type without a name has the methods of its embedded fields.
    const path = promotedMethodPath(this.Type(), name)
    if (path !== undefined) return this.promotedMethod(name, path)

    // An instance of a generic struct type has the methods of its
    // instantiated type, which pass its type arguments.
    const set = genericInstanceMethodSet(this.Type(), current)
    const generic = set?.methods[name]
    if (generic !== undefined) {
      const [declared] = methodSignatureByName(this.Type(), name)
      const instance = set!.signatures.find((sig) => sig.name === name)
      return genericMethodCall(generic, current, declared, instance)
    }
    const method =
      typeof receiver === 'object' || typeof receiver === 'function' ?
        (receiver as Record<string, unknown>)[name]
      : undefined
    if (typeof method === 'function') {
      return $.bindReflectMethod(
        receiver as object,
        name,
        method as $.GoFunction,
      )
    }

    // A named non-struct type, such as a named int or slice, has its methods
    // in the method table registered under its type string.
    const named = $.namedValueMethods(runtimeTypeString(this.Type()))?.methods[
      name
    ]
    if (named === undefined) {
      return undefined
    }
    return (...args: any[]) => named(current, ...args)
  }

  // promotedMethod returns the method called name of the embedded field at
  // path, taking the address of a field whose method needs a pointer.
  private promotedMethod(
    name: string,
    path: number[],
  ): ((...args: any[]) => any) | undefined {
    let field: Value = this
    for (const index of path) {
      if (field.Kind() === Ptr) field = field.Elem()
      field = field.Field(index)
    }
    if (needsPointerReceiver(field.Type(), name) && field._addressable) {
      field = field.Addr()
    }
    return field.boundMethod(name)
  }

  public async Call(inArgs: $.Slice<Value>): Promise<$.Slice<Value>> {
    // A settable func Value, such as an element of a slice, holds its
    // function in the variable or field it refers to.
    this.mustBe('Call', Func)
    this.mustBeExported('Call')
    const fn = this.currentValue()
    if (typeof fn !== 'function') {
      throw new Error('reflect.Value.Call: call of nil function')
    }
    return await callReflectFunction(
      fn as (...args: unknown[]) => unknown,
      this._type,
      inArgs,
      'Call',
    )
  }

  public async CallSlice(inArgs: $.Slice<Value>): Promise<$.Slice<Value>> {
    // A settable func Value, such as an element of a slice, holds its
    // function in the variable or field it refers to.
    this.mustBe('CallSlice', Func)
    this.mustBeExported('CallSlice')
    const fn = this.currentValue()
    if (typeof fn !== 'function') {
      throw new Error('reflect.Value.Call: call of nil function')
    }
    return await callReflectFunction(
      fn as (...args: unknown[]) => unknown,
      this._type,
      inArgs,
      'CallSlice',
    )
  }

  // IsZero reports whether v is the zero value for its type, as in Go:
  // reference kinds are zero only when nil, floats only when +0, and arrays
  // and structs when all their elements and fields are zero.
  public IsZero(): boolean {
    const value = this.currentValue()
    switch (this.Kind()) {
      case Invalid:
        throw new ValueError({ Kind: Invalid, Method: 'reflect.Value.IsZero' })
      case Bool:
        return value === false || value === null
      case String:
        return value === '' || value === null
      case Float32:
      case Float64:
        return value === null || Object.is(value, 0)
      case Complex64:
      case Complex128: {
        const c = value as $.Complex | null
        return c === null || (Object.is(c.real, 0) && Object.is(c.imag, 0))
      }
      case Chan:
      case Func:
      case Interface:
      case Map:
      case Ptr:
      case Slice:
      case UnsafePointer:
        return this.IsNil()
      case Array: {
        const n = this.Len()
        for (let i = 0; i < n; i++) {
          if (!this.Index(i).IsZero()) {
            return false
          }
        }
        return true
      }
      case Struct: {
        const n = this.NumField()
        for (let i = 0; i < n; i++) {
          if (!this.Field(i).IsZero()) {
            return false
          }
        }
        return true
      }
    }
    // Integer kinds, as number or bigint.
    return value === null || value === 0 || value === 0n
  }

  public typ(): rtype | null {
    return new rtype(this._type.Kind())
  }

  public get flag(): number {
    return 0
  }

  public MapRange(): MapIter | null {
    if (this.Kind() !== Map) {
      throw new ValueError({
        Kind: this.Kind(),
        Method: 'reflect.Value.MapRange',
      })
    }
    return reflectHooks.mapRange!(this)
  }

  // MapIndex returns the value associated with key in the map v, or the zero
  // Value if there is none.
  public MapIndex(key: Value): Value {
    this.mustBe('MapIndex', Map)
    const typ = this.Type()
    const mapKey = key.mapKey('reflect.Value.MapIndex', typ)
    $.requireHashable(mapKey)
    const map = this.mapValue()
    if (map === null || !map.has(mapKey)) return new Value()

    // The element is read only if the map or the key is.
    const elem = new Value(map.get(mapKey) as ReflectValue, typ.Elem())
    return elem.withAccess(false, this._readOnly || key._readOnly)
  }

  // MapKeys returns a slice with all the keys of the map v, in no order.
  public MapKeys(): $.Slice<Value> {
    this.mustBe('MapKeys', Map)
    const keyType = this.Type().Key()
    const keys: Value[] = []
    for (const key of this.mapValue()?.keys() ?? []) {
      keys.push(this.derive(new Value(key as ReflectValue, keyType)))
    }
    return $.arrayToSlice(keys)
  }

  // mapKey returns v as a key of a map of type typ, for the given method: a
  // copy, which is marked as a value if it is a struct.
  private mapKey(context: string, typ: Type): unknown {
    return copyStored<unknown>(this.assignTo(context, typ.Key()), typ.Key())
  }

  // mapValue returns the map that v holds, or null for a nil map.
  public mapValue(): globalThis.Map<unknown, unknown> | null {
    const map = this.currentValue()
    return map instanceof globalThis.Map ? map : null
  }

  public Complex(): $.Complex {
    const k = this.Kind()
    if (k !== Complex64 && k !== Complex128) {
      throw new ValueError({
        Kind: this.Kind(),
        Method: 'reflect.Value.Complex',
      })
    }
    const value = this.currentValue()
    if (value === null || value === undefined) {
      return $.complex(0, 0)
    }
    if (typeof value === 'number') {
      return $.complex(value, 0)
    }
    return value as $.Complex
  }

  // Close closes the channel v. It panics if v is not a channel that can
  // send.
  public Close(): void {
    const ch = this.sendChan('Close')
    if (ch === null) {
      throw new Error('close of nil channel')
    }
    ch.close()
  }

  // Send sends x on the channel v. It blocks until the value is sent.
  public async Send(x: Value): Promise<void> {
    const ch = this.sendChan()
    x.mustBeExported('Send')
    await $.chanSend(ch, x.assignTo('reflect.Value.Send', this._type.Elem()))
  }

  // recvChan returns the channel v holds for a receive, or null for a nil
  // channel. It panics if v is not a channel that can receive.
  public recvChan(method = 'Recv'): $.Channel<ReflectValue> | null {
    this.mustBe(method, Chan)
    this.mustBeExported(method)
    if (this._type.ChanDir() === SendDir) {
      throw new Error('reflect: recv on send-only channel')
    }
    return this.chanValue()
  }

  // sendChan returns the channel v holds for a send, or null for a nil
  // channel. It panics if v is not a channel that can send.
  public sendChan(method = 'Send'): $.Channel<ReflectValue> | null {
    this.mustBe(method, Chan)
    this.mustBeExported(method)
    if (this._type.ChanDir() === RecvDir) {
      throw new Error('reflect: send on recv-only channel')
    }
    return this.chanValue()
  }

  // chanValue returns the channel v holds, or null for a nil channel,
  // including a typed nil boxed in an interface.
  private chanValue(): $.Channel<ReflectValue> | null {
    if (this.IsNil()) {
      return null
    }
    return this.currentValue() as $.Channel<ReflectValue>
  }

  // SetString sets v's underlying value to x
  public SetString(x: string): void {
    this.mustBeAssignable('SetString')
    this.mustBe('SetString', String)
    this.storeValue(x)
  }

  // SetInt sets v's underlying value to x, which wraps to the size of its
  // type. An int64 is stored as a bigint and any other integer as a number.
  public SetInt(x: bigint): void {
    this.mustBeAssignable('SetInt')
    this.mustBe('SetInt', Int, Int8, Int16, Int32, Int64)
    const wrapped = BigInt.asIntN(this._type.Bits(), x)
    this.storeValue(this.Kind() === Int64 ? wrapped : Number(wrapped))
  }

  // SetUint sets v's underlying value to x, which wraps to the size of its
  // type. A uint64 is stored as a bigint and any other integer as a number.
  public SetUint(x: bigint): void {
    this.mustBeAssignable('SetUint')
    this.mustBe('SetUint', Uint, Uint8, Uint16, Uint32, Uint64, Uintptr)
    const wrapped = BigInt.asUintN(this._type.Bits(), x)
    this.storeValue(this.Kind() === Uint64 ? wrapped : Number(wrapped))
  }

  // SetBool sets v's underlying value to x
  public SetBool(x: boolean): void {
    this.mustBeAssignable('SetBool')
    this.mustBe('SetBool', Bool)
    this.storeValue(x)
  }

  // SetFloat sets v's underlying value to x
  public SetFloat(x: number): void {
    this.mustBeAssignable('SetFloat')
    this.mustBe('SetFloat', Float32, Float64)
    this.storeValue(x)
  }

  // SetComplex sets v's underlying value to x
  public SetComplex(x: number | $.Complex): void {
    this.mustBeAssignable('SetComplex')
    this.mustBe('SetComplex', Complex64, Complex128)
    this.storeValue(x)
  }

  // SetBytes sets v's underlying value to x, a byte slice it then shares
  // storage with, as in Go.
  public SetBytes(x: $.Slice<number>): void {
    this.mustBeAssignable('SetBytes')
    this.mustBe('SetBytes', Slice)
    if (this._type.Elem().Kind() !== Uint8) {
      throw new Error('reflect.Value.SetBytes of non-byte slice')
    }

    // Write the slice to the value and the storage it came from.
    this.storeValue(x)
  }

  // SetIterKey assigns to v the key of iter's current map entry, as
  // v.Set(iter.Key()) does.
  public SetIterKey(iter: MapIter | $.VarRef<MapIter> | null): void {
    this.setIterEntry('Key', $.pointerValue<MapIter>(iter))
  }

  // SetIterValue assigns to v the value of iter's current map entry, as
  // v.Set(iter.Value()) does.
  public SetIterValue(iter: MapIter | $.VarRef<MapIter> | null): void {
    this.setIterEntry('Value', $.pointerValue<MapIter>(iter))
  }

  // setIterEntry assigns to v the key or value of iter's current map entry.
  private setIterEntry(part: 'Key' | 'Value', iter: MapIter): void {
    if (!iter.started()) {
      throw new Error(`reflect: Value.SetIter${part} called before Next`)
    }
    if (iter.exhausted()) {
      throw new Error(
        `reflect: Value.SetIter${part} called on exhausted iterator`,
      )
    }
    const x = iter[part]()
    this.mustBeAssignable(`SetIter${part}`)
    x.mustBeExported(`SetIter${part}`)
    this.storeValue(x.assignTo(`reflect.MapIter.Set${part}`, this._type))
  }

  // SetCap sets v's capacity to n. It panics if v's Kind is not Slice, or if
  // n is smaller than the length or greater than the capacity of the slice.
  public SetCap(n: number): void {
    this.mustBeAssignable('SetCap')
    if (this.Kind() !== Slice) {
      throw new ValueError({
        Kind: this.Kind(),
        Method: 'reflect.Value.SetCap',
      })
    }
    const value = this.currentValue() as $.Slice<unknown>
    if (n < $.len(value) || n > $.cap(value)) {
      throw new Error('reflect: slice capacity out of range in SetCap')
    }
    this.storeValue($.goSlice(value, 0, $.len(value), n) as ReflectValue)
  }

  // Clear clears the contents of a map or zeros the contents of a slice, as
  // the clear builtin does.
  public Clear(): void {
    const k = this.Kind()
    if (k === Map) {
      this.mapValue()?.clear()
      return
    }
    if (k !== Slice) {
      throw new ValueError({ Kind: k, Method: 'reflect.Value.Clear' })
    }
    for (let i = 0; i < this.Len(); i++) {
      const elem = this.Index(i)
      elem.storeValue(reflectHooks.zero!(elem._type).value)
    }
  }

  // CanInt reports whether Int can be used without panicking.
  public CanInt(): boolean {
    const k = this.Kind()
    return k === Int || k === Int8 || k === Int16 || k === Int32 || k === Int64
  }

  // CanUint reports whether Uint can be used without panicking.
  public CanUint(): boolean {
    const k = this.Kind()
    return (
      k === Uint ||
      k === Uint8 ||
      k === Uint16 ||
      k === Uint32 ||
      k === Uint64 ||
      k === Uintptr
    )
  }

  // CanFloat reports whether Float can be used without panicking.
  public CanFloat(): boolean {
    const k = this.Kind()
    return k === Float32 || k === Float64
  }

  // CanComplex reports whether Complex can be used without panicking.
  public CanComplex(): boolean {
    const k = this.Kind()
    return k === Complex64 || k === Complex128
  }

  // OverflowComplex reports whether the complex128 x cannot be represented by
  // v's type. It panics if v's Kind is not Complex64 or Complex128.
  public OverflowComplex(x: $.Complex): boolean {
    const k = this.Kind()
    if (k === Complex64) {
      const f32max = 3.4028234663852886e38
      const overflows = (f: number) => isFinite(f) && Math.abs(f) > f32max
      return overflows($.real(x)) || overflows($.imag(x))
    }
    if (k === Complex128) {
      return false
    }
    throw new ValueError({ Kind: k, Method: 'reflect.Value.OverflowComplex' })
  }

  // Comparable reports whether v is comparable. For an interface, array or
  // struct, it depends on the values it holds, as in Go.
  public Comparable(): boolean {
    switch (this.Kind()) {
      case Invalid:
        return false
      case Interface:
        return this.IsNil() || this.Elem().Comparable()
      case Array: {
        // Only elements of these kinds can differ in whether they compare.
        const kind = this.Type().Elem().Kind()
        if (kind !== Interface && kind !== Array && kind !== Struct) {
          return this.Type().Comparable()
        }
        const n = this.Len()
        for (let i = 0; i < n; i++) {
          if (!this.Index(i).Comparable()) return false
        }
        return true
      }
      case Struct: {
        const n = this.NumField()
        for (let i = 0; i < n; i++) {
          if (!this.Field(i).Comparable()) return false
        }
        return true
      }
      default:
        return this.Type().Comparable()
    }
  }

  // Fields returns an iterator over the fields of the struct v, yielding
  // each field's StructField and Value.
  public Fields(): iter.Seq2<StructField, Value> {
    return async (
      _yield: ((f: StructField, v: Value) => iter.YieldResult) | null,
    ) => {
      const t = this.Type()
      for (let i = 0; i < this.NumField(); i++) {
        if (!(await _yield!(t.Field(i), this.Field(i)))) {
          return
        }
      }
    }
  }

  // Methods returns an iterator over the exported methods of v, yielding
  // each method's Method and its value bound to v.
  public Methods(): iter.Seq2<Method, Value> {
    return async (
      _yield: ((m: Method, v: Value) => iter.YieldResult) | null,
    ) => {
      const t = this.Type()
      for (let i = 0; i < this.NumMethod(); i++) {
        if (!(await _yield!(t.Method(i), this.Method(i)))) {
          return
        }
      }
    }
  }

  // TryRecv receives a value from the channel v if it can without blocking,
  // reporting whether it did; ok is false for a closed channel.
  public async TryRecv(): Promise<[Value, boolean]> {
    const ch = this.recvChan('TryRecv')
    if (ch === null || !ch.canReceiveNonBlocking()) {
      return [new Value(null, invalidTypeInstance), false]
    }
    return this.Recv()
  }

  // TrySend sends x on the channel v if it can without blocking, reporting
  // whether it did.
  public async TrySend(x: Value): Promise<boolean> {
    const ch = this.sendChan('TrySend')
    x.mustBeExported('TrySend')
    const value = x.assignTo('reflect.Value.Send', this._type.Elem())
    if (ch === null || !ch.canSendNonBlocking()) {
      return false
    }
    await $.chanSend(ch, value)
    return true
  }

  // InterfaceData is deprecated and needs the memory layout of an interface,
  // which values do not have here.
  public InterfaceData(): number[] {
    throw new Error('reflect: InterfaceData is not supported')
  }

  // SetPointer sets v, an unsafe.Pointer, to x.
  public SetPointer(x: unknown): void {
    this.mustBeAssignable('SetPointer')
    this.mustBe('SetPointer', UnsafePointer)
    this.storeValue(x as ReflectValue)
  }

  // SetZero sets v to be the zero value of v's type.
  public SetZero(): void {
    this.mustBeAssignable('SetZero')
    const zeroVal = reflectHooks.zero!(this.Type())
    this.storeValue((zeroVal as { value: ReflectValue }).value)
  }

  // SetLen sets v's length to n
  public SetLen(n: number): void {
    this.mustBeAssignable('SetLen')
    if (this.Kind() !== Slice) {
      throw new ValueError({
        Kind: this.Kind(),
        Method: 'reflect.Value.SetLen',
      })
    }
    const value = this.currentValue() as $.Slice<unknown>
    if (n < 0 || n > $.cap(value)) {
      throw new Error('reflect: slice length out of range in SetLen')
    }
    this.storeValue($.goSlice(value, 0, n) as ReflectValue)
  }

  // SetMapIndex sets the element associated with key in the map v to elem
  public SetMapIndex(key: Value, elem: Value): void {
    // A map is changed in place, so, as in Go, it need not be settable.
    if (!this.IsValid()) {
      throw new ValueError({
        Kind: Invalid,
        Method: 'reflect.Value.SetMapIndex',
      })
    }
    if (this.Kind() !== Map) {
      throw new ValueError({
        Kind: this.Kind(),
        Method: 'reflect.Value.SetMapIndex',
      })
    }
    this.mustBeExported('SetMapIndex')
    key.mustBeExported('SetMapIndex')
    const typ = this.Type()
    const mapKey = key.mapKey('reflect.Value.SetMapIndex', typ)
    const map = this.mapValue()

    // A zero element deletes the key. Another one is stored as a copy, boxed
    // with its type for a map of interface elements.
    if (!elem.IsValid()) {
      $.deleteMapEntry(map, mapKey)
      return
    }
    elem.mustBeExported('SetMapIndex')
    const stored = elem.assignTo('reflect.Value.SetMapIndex', typ.Elem())
    $.mapSet(map, mapKey, copyStored(stored, typ.Elem()))
  }

  // Grow increases the slice's capacity, if necessary, to guarantee space
  // for another n elements, so that SetLen can extend the length after it.
  public Grow(n: number): void {
    this.mustBeAssignable('Grow')
    this.mustBe('Grow', Slice)
    if (n < 0) {
      throw new Error('reflect.Value.Grow: negative len')
    }
    const value = this.currentValue() as $.Slice<ReflectValue>
    const len = $.len(value)
    const cap = $.cap(value)
    if (cap - len >= n) {
      return
    }
    // Grow to at least twice the capacity, as append does, with each new
    // element a distinct zero value of the element type.
    const elemType = this._type.Elem()
    const grown = $.makeSlice(
      len,
      Math.max(len + n, 2 * cap),
      sliceTypeHint(elemType),
      () => reflectHooks.zero!(elemType).value,
    )
    $.copy(grown, value)
    this.storeValue(grown)
  }

  // Cap returns v's capacity
  public Cap(): number {
    const k = this.Kind()
    if (k === Slice || k === Array || k === Chan) {
      return $.cap(this.currentValue() as $.Slice<unknown>)
    }
    if (k === Ptr) return this.arrayPointerType('Cap').Len()
    throw new ValueError({ Kind: this.Kind(), Method: 'reflect.Value.Cap' })
  }

  // NumMethod returns the number of methods in the value's method set
  public NumMethod(): number {
    if (!this.IsValid()) {
      throw new ValueError({
        Kind: Invalid,
        Method: 'reflect.Value.NumMethod',
      })
    }
    return this.Type().NumMethod()
  }

  // Equal reports whether v is equal to u, as the == operator would report
  // for the values they hold: interfaces compare their dynamic values,
  // pointers and channels compare identity, and arrays and structs compare
  // their elements and fields.
  public Equal(u: Value): boolean {
    // Compare the dynamic values of interfaces.
    let v: Value = this
    if (v.Kind() === Interface) {
      v = v.Elem()
    }
    if (u.Kind() === Interface) {
      u = u.Elem()
    }

    // Values of different types are unequal, and two invalid values equal.
    if (!v.IsValid() || !u.IsValid()) {
      return v.IsValid() === u.IsValid()
    }
    if (
      v.Kind() !== u.Kind() ||
      typeIdentityKey(v.Type()) !== typeIdentityKey(u.Type())
    ) {
      return false
    }

    // Compare by kind, as == does.
    switch (v.Kind()) {
      case Chan:
      case Ptr:
      case UnsafePointer:
        if (v.IsNil() || u.IsNil()) {
          return v.IsNil() && u.IsNil()
        }
        return v.Pointer() === u.Pointer()
      case Array: {
        const n = v.Len()
        if (n === 0 && !v._type.Elem().Comparable()) break
        for (let i = 0; i < n; i++) {
          if (!v.Index(i).Equal(u.Index(i))) {
            return false
          }
        }
        return true
      }
      case Struct: {
        const n = v.NumField()
        for (let i = 0; i < n; i++) {
          if (!v.Field(i).Equal(u.Field(i))) {
            return false
          }
        }
        return true
      }
      case Complex64:
      case Complex128: {
        const a = v.currentValue() as $.Complex
        const b = u.currentValue() as $.Complex
        return a.real === b.real && a.imag === b.imag
      }
      case Func:
      case Map:
      case Slice:
        break
      default:
        return v.currentValue() === u.currentValue()
    }
    throw new Error(
      `reflect.Value.Equal: values of type ${v._type.String()} are not comparable`,
    )
  }

  // CanInterface reports whether Interface can be used without panicking
  public CanInterface(): boolean {
    if (!this.IsValid()) {
      throw new ValueError({
        Kind: Invalid,
        Method: 'reflect.Value.CanInterface',
      })
    }
    return !this._readOnly
  }

  // OverflowInt reports whether the int64 x cannot be represented by v's type
  public OverflowInt(x: bigint): boolean {
    const k = this.Kind()
    switch (k) {
      case Int8:
        return x < -128n || x > 127n
      case Int16:
        return x < -32768n || x > 32767n
      case Int32:
        return x < -2147483648n || x > 2147483647n
      case Int:
      case Int64:
        return false
      default:
        throw new ValueError({
          Kind: this.Kind(),
          Method: 'reflect.Value.OverflowInt',
        })
    }
  }

  // OverflowUint reports whether the uint64 x cannot be represented by v's type
  public OverflowUint(x: bigint): boolean {
    const k = this.Kind()
    switch (k) {
      case Uint8:
        return x < 0n || x > 255n
      case Uint16:
        return x < 0n || x > 65535n
      case Uint32:
        return x < 0n || x > 4294967295n
      case Uint:
      case Uint64:
      case Uintptr:
        return false
      default:
        throw new ValueError({
          Kind: this.Kind(),
          Method: 'reflect.Value.OverflowUint',
        })
    }
  }

  // OverflowFloat reports whether the float64 x cannot be represented by v's type
  public OverflowFloat(x: number): boolean {
    const k = this.Kind()
    if (k === Float32) {
      const f32max = 3.4028234663852886e38
      return Math.abs(x) > f32max && !isNaN(x) && !!isFinite(x)
    }
    if (k === Float64) {
      return false // float64 can represent any JavaScript number
    }
    throw new ValueError({
      Kind: this.Kind(),
      Method: 'reflect.Value.OverflowFloat',
    })
  }
}
