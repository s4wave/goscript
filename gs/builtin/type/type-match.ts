import { GoPanic, runtimePanic, TypeAssertionError } from '../panic.js'
import { byteLayoutHooks, isVarRef } from '../varRef.js'
import {
  TypeKind,
  areTypeInfosIdentical,
  compareTypeStringWithTypeInfo,
  duplicateTypeRegistry,
  genericInstanceKey,
  genericInstanceMethods,
  goTypeMatchesTypeInfo,
  goTypeString,
  isArrayOrGoSlice,
  isArrayTypeInfo,
  isInterfaceTypeInfo,
  isMapTypeInfo,
  isPointerTypeInfo,
  isSliceTypeInfo,
  isStructTypeInfo,
  isTypedNilValue,
  isTypedSlice,
  namedValueBoxMarker,
  normalizeTypeInfo,
  resolveTypeInfo,
  resolveZeroValue,
  signaturesCertainlyDiffer,
  typeInfoGoString,
  typeRegistry,
  typeRegistryGeneration,
  typedSliceHintNames,
  validateMapKey,
  type ChannelTypeInfo,
  type FunctionTypeInfo,
  type MethodSignature,
  type StructFieldInfo,
  type StructTypeInfo,
  type TypeAssertResult,
  type TypeInfo,
  type TypedSlice,
} from './type-registry.js'

/**
 * Checks if a value matches a basic type info.
 *
 * @param value The value to check.
 * @param info The basic type info to match against.
 * @returns True if the value matches the basic type, false otherwise.
 */
export function matchesBasicType(value: any, info: TypeInfo): boolean {
  if (info.name === 'string') return typeof value === 'string'
  if (info.name === 'int64' || info.name === 'uint64')
    return typeof value === 'bigint'
  if (
    info.name === 'number' ||
    info.name === 'int' ||
    info.name === 'int8' ||
    info.name === 'int16' ||
    info.name === 'int32' ||
    info.name === 'uint' ||
    info.name === 'uintptr' ||
    info.name === 'uint8' ||
    info.name === 'byte' ||
    info.name === 'uint16' ||
    info.name === 'uint32' ||
    info.name === 'float32' ||
    info.name === 'float64'
  )
    return typeof value === 'number'
  if (info.name === 'boolean' || info.name === 'bool')
    return typeof value === 'boolean'
  return false
}

// isInstanceOfStruct reports whether value is an object of a struct type with
// the given description. The classes that a function creates for a type
// declared in it, one each time it runs, share the description of the first.
function isInstanceOfStruct(value: any, info: StructTypeInfo): boolean {
  return value instanceof info.ctor! || value?.constructor?.__typeInfo === info
}

/**
 * Checks if a value matches a struct type info.
 *
 * @param value The value to check.
 * @param info The struct type info to match against.
 * @returns True if the value matches the struct type, false otherwise.
 */
export function matchesStructType(value: any, info: TypeInfo): boolean {
  if (!isStructTypeInfo(info)) return false

  // For named struct types with constructors, use the class (nominal matching)
  if (info.ctor && isInstanceOfStruct(value, info)) {
    // With inversion: struct value assertions should ONLY match structs marked as values
    // In Go: j.(MyStruct) should only succeed if j contains a struct value (not pointer)
    return isMarkedAsStructValue(value)
  }

  // For named struct types with constructors, if the class differs, return false
  // This ensures named struct types use exact type matching
  if (info.ctor) {
    return false
  }

  // For anonymous struct types (no constructor), use structural matching
  if (typeof value === 'object' && value !== null && info.fields) {
    const fields = info.fields || []
    const fieldNames = fields.map((field) => structFieldRuntimeKey(field))
    const valueFields = ownKeys(value)

    const fieldsExist = fieldNames.every((field) => field in value)
    const sameFieldCount = valueFields.length === fieldNames.length
    const allFieldsInStruct = valueFields.every((field) =>
      fieldNames.includes(field),
    )

    if (fieldsExist && sameFieldCount && allFieldsInStruct) {
      return fields.every((field) => {
        const key = structFieldRuntimeKey(field)
        return matchesType(value[key], normalizeTypeInfo(field.type))
      })
    }

    return false
  }

  return false
}

export function structFieldRuntimeKey(field: StructFieldInfo): string {
  return field.key || field.name
}

/**
 * Checks if a value matches an interface type info by verifying it implements
 * all required methods with compatible signatures.
 *
 * @param value The value to check.
 * @param info The interface type info to match against.
 * @returns True if the value matches the interface type, false otherwise.
 */
export function matchesInterfaceType(value: any, info: TypeInfo): boolean {
  // The result for a value whose methods belong to its type depends only on
  // the type, so it is cached on the interface type info for the type, as
  // GopherJS does, instead of checking the method set each time.
  const key = sharedMethodSet(
    value?.__isVarRef === true && 'value' in value ? value.value : value,
  )
  if (key === undefined) {
    return matchesInterfaceTypeUncached(value, info)
  }

  // The cache of the interface type is keyed by the object that holds the
  // methods of the type, and then by the Go type of the value, which
  // distinguishes a struct from a pointer to it.
  // Different classes can carry the same Go type name, as values boxed in
  // generic code do, so a cache keyed by the name alone thrashes.
  const goType: string = value.__goType ?? ''
  let cache = (info as any)[interfaceMatchCacheKey] as
    | InterfaceMatchCache
    | undefined
  if (cache?.generation !== typeRegistryGeneration) {
    cache = { generation: typeRegistryGeneration, outcomes: new WeakMap() }
    ;(info as any)[interfaceMatchCacheKey] = cache
  }
  let byType = cache.outcomes.get(key)
  if (byType === undefined) {
    byType = new globalThis.Map()
    cache.outcomes.set(key, byType)
  }

  // A result is computed once for each method set and Go type.
  const cached = byType.get(goType)
  if (cached !== undefined) {
    return cached
  }
  const ok = matchesInterfaceTypeUncached(value, info)
  byType.set(goType, ok)
  return ok
}

// interfaceMatchCacheKey holds the cache of matchesInterfaceType results on
// an interface type info.
export const interfaceMatchCacheKey = Symbol('interfaceMatchCache')

// InterfaceMatchCache holds the results for an interface, keyed by the shared
// method set and the Go type of the value, while no registered type changes.
interface InterfaceMatchCache {
  generation: number
  outcomes: WeakMap<object, Map<string, boolean>>
}

// sharedMethodSet returns the object that holds the methods of value for all
// values of its type: the class of a registered struct type, the description
// of an instance of a generic one, whose instances share a class, or the
// prototype of a box. It returns undefined for another value.
function sharedMethodSet(value: any): object | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }
  const ctor = value.constructor
  if (ctor?.__typeInfo !== undefined) {
    return value[genericInstanceKey] ?? ctor
  }
  const proto = Object.getPrototypeOf(value)
  return proto?.[namedValueBoxMarker] === true ? proto : undefined
}

// pointerReceiverMethods returns the names of the methods that are only in
// the method set of a pointer to the dynamic type of value, when that type is
// a registered type that is not a pointer, or undefined otherwise.
export function pointerReceiverMethods(value: any): Set<string> | undefined {
  // Only a value boxed with its Go type name can be told apart from a pointer.
  const goType = value.__goType
  if (typeof goType !== 'string' || goType.startsWith('*')) {
    return undefined
  }
  // An anonymous struct type is not registered; its value carries its type.
  const type =
    (typeRegistry.get(goType) as any) ??
    (typeof value.__goTypeInfo === 'object' ? value.__goTypeInfo : undefined)
  const methods = type?.methods
  if (!globalThis.Array.isArray(methods)) {
    return undefined
  }

  // A type of an override package has no signatures unless Go code of the
  // program gave them, so its class names the methods that need a pointer.
  if (methods.length === 0) {
    const names = type.ctor?.__goscriptPointerMethods as
      | true
      | readonly string[]
      | undefined
    if (names !== undefined) {
      return new globalThis.Set(
        names === true ?
          Object.getOwnPropertyNames(type.ctor.prototype)
        : names,
      )
    }
  }

  // The registered method set marks the methods that need a pointer.
  let names: Set<string> | undefined
  for (const method of methods as MethodSignature[]) {
    if (method.pointerReceiver === true) {
      names ??= new globalThis.Set()
      names.add(method.name)
    }
  }
  return names
}

export function matchesInterfaceTypeUncached(
  value: any,
  info: TypeInfo,
): boolean {
  // Check basic conditions first
  if (!isInterfaceTypeInfo(info) || value === null || value === undefined) {
    return false
  }
  if (info.methods.length === 0) {
    return true
  }
  if (typeof value !== 'object') {
    return false
  }

  const methodTarget =
    value.__isVarRef === true && 'value' in value ? value.value : value
  if (
    (typeof methodTarget !== 'object' && typeof methodTarget !== 'function') ||
    methodTarget === null
  ) {
    return false
  }

  // A value of a type that is not a pointer has only the methods with value
  // receivers, so a method that needs a pointer receiver does not count.
  const pointerOnly = pointerReceiverMethods(value)

  // For interfaces, check if the value has all the required methods with compatible signatures
  return info.methods.every((requiredMethodSig) => {
    if (pointerOnly?.has(requiredMethodSig.name)) {
      return false
    }
    const actualMethod = (methodTarget as any)[requiredMethodSig.name]

    // Method must exist and be a function
    if (typeof actualMethod !== 'function') {
      return false
    }

    // A method whose Go signature is known must match it. Another must take
    // at least the required parameters, as far as its function tells.
    const signature =
      methodWrapperSignature(actualMethod) ??
      structMethodSignature(methodTarget, requiredMethodSig.name)
    return signature ?
        methodSignaturesMatch(signature, requiredMethodSig)
      : actualMethod.length >= requiredMethodSig.args.length
  })
}

// structMethodSignature returns the signature of the method name of value, an
// instance of a generic struct type or a value of a registered struct type, or
// undefined for another value.
function structMethodSignature(
  value: any,
  name: string,
): MethodSignature | undefined {
  const info = value.constructor?.__typeInfo as TypeInfo | undefined
  const methods =
    genericInstanceMethods(value)?.pointer.signatures ??
    (info !== undefined && isStructTypeInfo(info) ? info.methods : undefined)
  return methods?.find((method) => method.name === name)
}

export function methodWrapperSignature(
  method: unknown,
): MethodSignature | null {
  if (typeof method !== 'function') {
    return null
  }
  const wrapper = method as {
    __goscriptMethodWrapper?: boolean
    __goscriptMethodSignature?: MethodSignature
  }
  return wrapper.__goscriptMethodSignature ?? null
}

// methodSignaturesMatch reports whether actual can be the Go signature
// required, whose types it differs from only where a descriptor is inexact.
export function methodSignaturesMatch(
  actual: MethodSignature,
  required: MethodSignature,
): boolean {
  return !signaturesCertainlyDiffer(actual, required)
}

// unwrapOneSignature and unwrapManySignature are the Go signatures of
// Unwrap() error and Unwrap() []error.
export const unwrapOneSignature: MethodSignature = {
  name: 'Unwrap',
  args: [],
  returns: [{ type: 'error' }],
}
export const unwrapManySignature: MethodSignature = {
  name: 'Unwrap',
  args: [],
  returns: [{ type: { kind: TypeKind.Slice, elemType: 'error' } }],
}

// withUnwrapSignature marks fn, the Unwrap of an error value the runtime builds
// as a plain object, with its Go signature: Unwrap() []error when many is set,
// and Unwrap() error otherwise. A plain object carries no Go type, so without
// the mark an interface assertion sees only the method's name, and a single
// wrapper satisfies interface{ Unwrap() []error }.
export function withUnwrapSignature<F extends (...args: never[]) => unknown>(
  fn: F,
  many: boolean,
): F {
  ;(
    fn as unknown as { __goscriptMethodSignature?: MethodSignature }
  ).__goscriptMethodSignature = many ? unwrapManySignature : unwrapOneSignature
  return fn
}

/**
 * Checks if a value matches a map type info.
 *
 * @param value The value to check.
 * @param info The map type info to match against.
 * @returns True if the value matches the map type, false otherwise.
 */
export function matchesMapType(value: any, info: TypeInfo): boolean {
  if (typeof value !== 'object' || value === null) return false
  // A Go slice/array is never a map, even though Object.entries() of a
  // plain JS array yields string-indexed pairs that would otherwise pass
  // the key/elem sampling below.
  if (isArrayOrGoSlice(value) || value instanceof Uint8Array) return false
  if (!isMapTypeInfo(info)) return false

  if (info.keyType || info.elemType) {
    const entries =
      value instanceof Map ? Array.from(value.entries()) : Object.entries(value)

    if (entries.length === 0) return true // Empty map matches any map type

    const sampleSize = Math.min(5, entries.length)
    for (let i = 0; i < sampleSize; i++) {
      const [k, v] = entries[i]

      if (info.keyType) {
        if (
          !validateMapKey(
            k,
            normalizeTypeInfo(info.keyType as string | TypeInfo),
          )
        ) {
          return false
        }
      }

      if (
        info.elemType &&
        !matchesType(v, normalizeTypeInfo(info.elemType as string | TypeInfo))
      ) {
        return false
      }
    }
  }

  return true
}

/**
 * Checks if a value matches an array or slice type info.
 *
 * @param value The value to check.
 * @param info The array or slice type info to match against.
 * @returns True if the value matches the array or slice type, false otherwise.
 */
export function matchesArrayOrSliceType(value: any, info: TypeInfo): boolean {
  // For slices and arrays, check if the value is an array and sample element types
  if (!isArrayTypeInfo(info) && !isSliceTypeInfo(info)) return false

  if (isTypedSlice(value)) {
    if (isArrayTypeInfo(info) && value.length !== info.length) return false
    return typedElementMatches(value, info.elemType)
  }

  if (!isArrayOrGoSlice(value)) return false

  if (info.elemType) {
    const arr = value as any[]
    if (arr.length === 0) return true // Empty array matches any array type

    const sampleSize = Math.min(5, arr.length)
    for (let i = 0; i < sampleSize; i++) {
      if (
        !matchesType(
          arr[i],
          normalizeTypeInfo(info.elemType as string | TypeInfo),
        )
      ) {
        return false
      }
    }
  }

  return true
}

// predeclaredBasicNames holds the names of Go's predeclared basic types,
// with byte and rune as uint8 and int32.
export const predeclaredBasicNames = new Set([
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
  'complex64',
  'complex128',
])

// typedElementMatches reports whether a typed slice holds elements of the
// given type: those of the kind of its typed array, or of a named type, whose
// underlying kind its type information does not give.
export function typedElementMatches(
  value: TypedSlice,
  typeInfo: string | TypeInfo | undefined,
): boolean {
  // Elements of an unknown type, or of any number type, match.
  if (typeInfo === undefined) return true
  const info = normalizeTypeInfo(typeInfo)
  if (info.kind !== TypeKind.Basic) return false
  if (info.name === undefined || info.name === 'number') return true

  // A predeclared type must be that of the typed array.
  const name =
    info.name === 'byte' ? 'uint8'
    : info.name === 'rune' ? 'int32'
    : info.name
  const hint = typedSliceHintNames.get(value.constructor)
  return (
    !predeclaredBasicNames.has(name) ||
    name === (hint === 'byte' ? 'uint8' : hint)
  )
}

// structValueMarker is the property that marks a struct instance as a value,
// not a pointer. The constructors of generated struct classes set it
// themselves, by this name. It is a string key, which JavaScriptCore stores
// as fast as a field, where a symbol key on a new object made every struct
// value about ten times slower to make; ownKeys leaves it out of the keys of
// an object.
export const structValueMarker = '__goStructValue'

// ownKeys returns the own enumerable keys of value, as Object.keys does,
// without the struct value marker.
export function ownKeys(value: object): string[] {
  const keys = Object.keys(value)
  const i = keys.lastIndexOf(structValueMarker)
  if (i >= 0) {
    keys.splice(i, 1)
  }
  return keys
}

// markAsStructValue Mark a struct instance as representing a value (not pointer).
export function markAsStructValue<T>(value: T): T {
  if (typeof value === 'object' && value !== null) {
    ;(value as any)[structValueMarker] = true
  }
  return value
}

// Symbol that holds an anonymous struct value's type descriptor
export const ANONYMOUS_STRUCT_TYPE = Symbol('anonymousStructType')

/**
 * anonymousStructValue gives an anonymous struct object the value semantics of
 * a named struct: it is marked as a struct value and clones by its fields.
 * The methods its type promotes from embedded fields are installed on it as
 * forwarders, as a named struct class declares them, but not enumerable, so
 * that they are not taken for fields.
 */
export function anonymousStructValue<T extends object>(
  value: T,
  typeInfo: string | TypeInfo,
): T {
  ;(value as any)[ANONYMOUS_STRUCT_TYPE] = typeInfo
  if (typeof typeInfo === 'object' && typeInfo.kind === TypeKind.Struct) {
    for (const method of typeInfo.methods) {
      if (method.embedded !== undefined) {
        Object.defineProperty(value, method.name, {
          value: promotedMethodForwarder(method.embedded, method),
          writable: true,
          configurable: true,
        })
      }
    }
  }
  return markAsStructValue(value)
}

// promotedMethodForwarder returns the method of an anonymous struct value
// that calls the method of signature on the embedded field with the runtime
// key field. A nil embedded interface or pointer panics, as it does in Go.
function promotedMethodForwarder(
  field: string,
  signature: MethodSignature,
): (...args: unknown[]) => unknown {
  const name = signature.name
  const forwarder = function (this: any, ...args: unknown[]): unknown {
    return embeddedMethodReceiver(this[field], name)[name](...args)
  }
  ;(
    forwarder as { __goscriptMethodSignature?: MethodSignature }
  ).__goscriptMethodSignature = signature
  return forwarder
}

// embeddedMethodReceiver returns the object that has the method name of the
// value of an embedded field: the value, or what a reference or boxed
// pointer to it holds.
function embeddedMethodReceiver(value: any, name: string): any {
  let target = value
  for (;;) {
    if (target === null || target === undefined) {
      runtimePanic(
        'runtime error: invalid memory address or nil pointer dereference',
      )
    }
    if (typeof target[name] === 'function') {
      return target
    }
    if (target.__isVarRef === true) {
      target = target.value
      continue
    }
    if (target.__goValue !== undefined) {
      target = target.__goValue
      continue
    }
    return target
  }
}

/**
 * isStructObject reports whether value is an object of a Go struct class,
 * whose fields are its own properties. Plain objects of anonymous struct
 * types are not struct class objects.
 */
export function isStructObject(
  value: unknown,
): value is Record<string, unknown> {
  // Only an object of a class with a type info can be one.
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const info = (value as any).constructor?.__typeInfo
  if (info === undefined) {
    return false
  }

  // The class is a struct class when its type info is a struct's.
  if (typeof info === 'object') {
    return info.kind === TypeKind.Struct
  }
  return resolveTypeInfo(info)?.kind === TypeKind.Struct
}

/** structValueTypeInfo returns the descriptor a struct value carries, if any. */
export function structValueTypeInfo(
  value: unknown,
): TypeInfo | string | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }
  return (
    (value as any).constructor?.__typeInfo ??
    (value as any)[ANONYMOUS_STRUCT_TYPE]
  )
}

// cloneAnonymousStruct copies each field of an anonymous struct value, cloning
// the struct and array fields that Go copies by value. The copy shares the
// value of an interface field: it never changes, a copy of it would lose the
// type of its box, and it may have no clone method, such as
// context.DeadlineExceeded.
export function cloneAnonymousStruct(
  value: Record<string, unknown>,
  typeInfo: string | TypeInfo,
): Record<string, unknown> {
  const info = normalizeTypeInfo(typeInfo)
  const clone = { ...value }
  if (info.kind === TypeKind.Struct) {
    for (const field of info.fields) {
      if (normalizeTypeInfo(field.type).kind === TypeKind.Interface) {
        continue
      }
      const key = structFieldRuntimeKey(field)
      const fieldValue = clone[key]
      if (isMarkedAsStructValue(fieldValue)) {
        clone[key] = copyElement(fieldValue)
        continue
      }
      if (normalizeTypeInfo(field.type).kind === TypeKind.Array) {
        clone[key] = cloneArrayValue(fieldValue, field.type)
      }
    }
  }
  return anonymousStructValue(clone, typeInfo)
}

export function cloneStructValue<T>(value: T): T {
  if (typeof value === 'object' && value !== null) {
    const anonymousType = (value as any)[ANONYMOUS_STRUCT_TYPE]
    if (anonymousType !== undefined) {
      return cloneAnonymousStruct(value as any, anonymousType) as T
    }
  }
  const cloneable = value as T & {
    __goscriptClone?: () => T
    clone?: () => T
  }
  if (typeof cloneable.__goscriptClone === 'function') {
    return cloneable.__goscriptClone()
  }
  if (typeof cloneable.clone === 'function') {
    return cloneable.clone()
  }
  throw new Error('runtime error: value is not cloneable')
}

export function namedStructConversion<T>(value: unknown): T {
  return markAsStructValue(cloneStructValue(value)) as T
}

export interface PointerCastTarget {
  prototype: object
}

export interface PointerCastSource {
  identity: object
  object: object
  ref?: { value: unknown }
}

export const pointerIdentities = new WeakMap<object, object>()
export const pointerViews = new WeakMap<
  object,
  WeakMap<PointerCastTarget, object>
>()

export function pointerCastSource(value: unknown): PointerCastSource | null {
  if (isVarRef(value)) {
    const inner = value.value
    if (typeof inner !== 'object' || inner === null) {
      return null
    }
    return { identity: value, object: inner, ref: value }
  }
  if (typeof value !== 'object' || value === null) {
    return null
  }
  return { identity: value, object: value }
}

// ElementPointer is a reference to an element of a slice or array, made anew
// by each &s[i], which names the element by the storage that backs it and
// its index there: an array and an element index, or the ArrayBuffer of a
// typed array and a byte offset.
export interface ElementPointer {
  readonly __goElementBacking: object
  readonly __goElementIndex: number
}

// elementPointer returns value as a reference to an element, or undefined if
// it is another pointer.
export function elementPointer(value: object): ElementPointer | undefined {
  // Only references to elements name a backing storage.
  if ((value as Partial<ElementPointer>).__goElementBacking === undefined) {
    return undefined
  }
  return value as ElementPointer
}

// elementIdentities holds, for each backing storage, the first reference
// seen to each of its elements, which stands for that element.
export const elementIdentities = new WeakMap<object, Map<number, object>>()

export function elementIdentity(pointer: ElementPointer): object {
  // The references seen to the elements of the backing storage.
  const backing = pointer.__goElementBacking
  let identities = elementIdentities.get(backing)
  if (identities === undefined) {
    identities = new Map<number, object>()
    elementIdentities.set(backing, identities)
  }

  // The first reference seen to the element stands for it.
  const index = pointer.__goElementIndex
  const identity = identities.get(index)
  if (identity !== undefined) {
    return identity
  }
  identities.set(index, pointer)
  return pointer
}

// sameElement reports whether two references name the same element.
export function sameElement(a: ElementPointer, b: ElementPointer): boolean {
  return (
    a.__goElementBacking === b.__goElementBacking &&
    a.__goElementIndex === b.__goElementIndex
  )
}

// canonicalPointerIdentity resolves the backing storage shared by pointer
// aliases and by the references to one element.
export function canonicalPointerIdentity(value: object): object {
  // A pointer seen before keeps its identity.
  const identity = pointerIdentities.get(value)
  if (identity !== undefined) {
    return identity
  }

  // A reference to an element is identified by the element, other pointers
  // by themselves.
  const element = elementPointer(value)
  const canonical = element === undefined ? value : elementIdentity(element)
  pointerIdentities.set(value, canonical)
  return canonical
}

// pointerAliasesMade records that a pointer view aliases another pointer's
// storage, before which pointers are equal only as the same object or as
// references to the same element. Compiled code compares pointers with ===
// and calls pointerEqual only if this is set or the left one is a reference
// to an element, which has a __goElementBacking.
export let pointerAliasesMade = false

// enablePointerAliases makes comparisons of pointers look for pointers that
// share storage, once one is made.
export function enablePointerAliases(): void {
  pointerAliasesMade = true
}

// markPointerAlias gives a byte or method-set view its source's pointer identity.
export function markPointerAlias(source: object, view: object): void {
  // The view shares the identity of the storage of its source.
  pointerAliasesMade = true
  pointerIdentities.set(view, canonicalPointerIdentity(source))
}

// aliasIdentity returns the storage that a pointer view or a reference to an
// element shares with other pointers, or undefined for another pointer.
export function aliasIdentity(value: object): object | undefined {
  // A view has the identity of its source.
  const identity = pointerIdentities.get(value)
  if (identity !== undefined) {
    return identity
  }

  // A reference to an element has the identity of the element.
  const element = elementPointer(value)
  return element === undefined ? undefined : elementIdentity(element)
}

export function pointerBackingIdentityEqual(a: object, b: object): boolean {
  // References to the same element are equal.
  const aElement = elementPointer(a)
  const bElement = elementPointer(b)
  if (
    aElement !== undefined &&
    bElement !== undefined &&
    sameElement(aElement, bElement)
  ) {
    return true
  }

  // Pointer views are equal to the pointers whose storage they share.
  if (!pointerAliasesMade) {
    return false
  }
  const aIdentity = aliasIdentity(a)
  if (aIdentity !== undefined && aIdentity === aliasIdentity(b)) {
    return true
  }

  // Pointers that unsafe arithmetic made are equal to those to the same byte.
  return (
    ('__goPlace' in a || '__goPlace' in b) &&
    byteLayoutHooks.samePlace?.(a, b) === true
  )
}

/** pointerIdentityEqual reports alias equality for interface pointer values. */
export function pointerIdentityEqual(a: object, b: object): boolean {
  if (!pointerBackingIdentityEqual(a, b)) {
    return false
  }
  if (
    '__goType' in a &&
    '__goType' in b &&
    typeof a.__goType === 'string' &&
    typeof b.__goType === 'string' &&
    a.__goType !== b.__goType
  ) {
    return false
  }
  return true
}

/** pointerEqual reports whether two Go pointers identify the same storage. */
export function pointerEqual(a: unknown, b: unknown): boolean {
  // The same pointer, or two nil pointers, are equal.
  if (a === b) {
    return true
  }
  if (a === null || a === undefined) {
    return b === null || b === undefined
  }

  // An unsafe.Pointer made from an address may be the address.
  if (typeof a === 'number' || typeof b === 'number') {
    return byteLayoutHooks.samePlace?.(a, b) === true
  }

  // Other pointers are equal if they share storage.
  return (
    typeof a === 'object' &&
    a !== null &&
    typeof b === 'object' &&
    b !== null &&
    pointerBackingIdentityEqual(a, b)
  )
}

// forwardStructFields defines each field of the struct that read returns as
// a property of view that reads and writes that struct's field, so that a
// view of another type shares the struct's storage.
export function forwardStructFields(view: object, read: () => unknown): void {
  const current = read()
  if (typeof current !== 'object' || current === null) {
    return
  }
  for (const key of ownKeys(current)) {
    Object.defineProperty(view, key, {
      configurable: true,
      enumerable: true,
      get: () => (read() as Record<string, unknown> | null)?.[key],
      set: (value: unknown) => {
        const target = read() as Record<string, unknown> | null
        if (target !== null && typeof target === 'object') {
          target[key] = value
        }
      },
    })
  }
}

export function destinationPointerView(
  source: PointerCastSource,
  target: PointerCastTarget,
  backingKey?: string,
): object {
  let views = pointerViews.get(source.identity)
  if (views === undefined) {
    views = new WeakMap<PointerCastTarget, object>()
    pointerViews.set(source.identity, views)
  }
  const existing = views.get(target)
  if (existing !== undefined) {
    return existing
  }
  // The view shares the fields of the struct the pointer points to, or
  // copies the properties of other storage.
  const view = Object.create(target.prototype)
  const ref = source.ref
  if (backingKey !== undefined) {
    // A defined type wraps an override in one field. A pointer cast in
    // either direction must still address the original storage.
    const read = () => (ref === undefined ? source.object : ref.value)
    if (Object.hasOwn(source.object, backingKey)) {
      forwardStructFields(view, () => Reflect.get(read() as object, backingKey))
    } else {
      Object.defineProperty(view, backingKey, { enumerable: true, get: read })
    }
  } else if (ref !== undefined) {
    forwardStructFields(view, () => ref.value)
  } else if (isStructObject(source.object)) {
    const object = source.object
    forwardStructFields(view, () => object)
  } else {
    Object.assign(view, source.object)
  }
  views.set(target, view)
  markPointerAlias(source.identity, view)
  return view
}

/**
 * unsafePointerCast returns a destination method-set view over shared pointer
 * storage when target is present, or preserves the identity-only unsafe cast.
 */
export function unsafePointerCast<T>(
  value: unknown,
  target?: PointerCastTarget,
  backingKey?: string,
): T {
  const source = pointerCastSource(value)
  if (source === null || target === undefined) {
    return value as T
  }
  return destinationPointerView(source, target, backingKey) as T
}

// Symbol that marks a JavaScript array as a Go array value. It holds the
// array's type descriptor when its elements are values that need cloning.
export const ARRAY_VALUE_TYPE = Symbol('arrayValueType')

/**
 * arrayValue marks storage as a Go array value, so bulk slice copies clone it.
 * Arrays of composite elements pass their descriptor; scalar arrays omit it.
 */
export function arrayValue<T extends object>(
  value: T,
  typeInfo?: string | TypeInfo,
): T {
  ;(value as any)[ARRAY_VALUE_TYPE] = typeInfo ?? true
  return value
}

/** isArrayValue reports whether value is marked as a Go array value. */
export function isArrayValue(value: unknown): boolean {
  return (
    typeof value === 'object' && value !== null && ARRAY_VALUE_TYPE in value
  )
}

// arrayValueTypeInfo returns the descriptor a marked array value carries.
export function arrayValueTypeInfo(
  value: object,
): string | TypeInfo | undefined {
  const info = (value as any)[ARRAY_VALUE_TYPE]
  return info === true ? undefined : info
}

// arrayElementTypeInfo returns the element type of the array type typeInfo, or
// undefined for another type.
function arrayElementTypeInfo(
  typeInfo: string | TypeInfo | undefined,
): TypeInfo | undefined {
  const info = typeInfo === undefined ? undefined : normalizeTypeInfo(typeInfo)
  return info?.kind === TypeKind.Array && info.elemType !== undefined ?
      normalizeTypeInfo(info.elemType)
    : undefined
}

/**
 * cloneArrayValue copies array storage and its value-typed elements. Scalar
 * arrays can omit typeInfo; composite arrays require their descriptor unless
 * the value carries it. The descriptor that the value carries also tells the
 * elements of a type parameter, which typeInfo describes as an interface. The
 * copy is marked as an array value.
 */
export function cloneArrayValue<T>(value: T, typeInfo?: string | TypeInfo): T {
  if (isTypedSlice(value)) {
    return arrayValue(value.slice()) as T
  }
  if (!isArrayOrGoSlice(value)) {
    return value
  }

  typeInfo ??= arrayValueTypeInfo(value)
  let element = arrayElementTypeInfo(typeInfo)
  if (element?.kind === TypeKind.Interface) {
    typeInfo = arrayValueTypeInfo(value) ?? typeInfo
    element = arrayElementTypeInfo(typeInfo)
  }
  if (element?.kind === TypeKind.Array) {
    return arrayValue(
      value.map((item) => cloneArrayValue(item, element)),
      typeInfo,
    ) as T
  }
  if (element?.kind === TypeKind.Struct) {
    return arrayValue(
      value.map((item) => markAsStructValue(cloneStructValue(item))),
      typeInfo,
    ) as T
  }
  return arrayValue(value.slice()) as T
}

// isMarkedAsStructValue reports whether value uses Go struct-value semantics.
export function isMarkedAsStructValue(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    structValueMarker in value &&
    value[structValueMarker] === true
  )
}

/**
 * generatedStructClass returns the class of value when it is a struct value
 * of a generated struct class, which copies itself with its clone method,
 * and undefined otherwise.
 */
export function generatedStructClass(value: unknown): object | undefined {
  // Only a struct value with a clone method of its own class qualifies.
  if (!isMarkedAsStructValue(value)) {
    return undefined
  }
  const cloneable = value as {
    __goscriptClone?: unknown
    clone?: unknown
    constructor: object
  }
  if (
    ANONYMOUS_STRUCT_TYPE in (value as object) ||
    typeof cloneable.__goscriptClone === 'function' ||
    typeof cloneable.clone !== 'function'
  ) {
    return undefined
  }
  return cloneable.constructor
}

// StructCopy copies a struct value.
export type StructCopy = (value: any) => any

// structCopy keys the function that copies the struct values of a class on
// the class prototype (see structCopyOf).
export const structCopy = Symbol('structCopy')

// structCopyOf returns the function that copies the struct values of the
// class of value, by its __goscriptClone or clone method, and records it on
// the class prototype, or null for a value that is not an instance of a
// class with such a method, such as an unnamed struct value.
export function structCopyOf(value: object): StructCopy | null {
  // Only a class instance that is not an unnamed struct value has one.
  const proto: Record<PropertyKey, unknown> | null =
    Object.getPrototypeOf(value)
  if (
    proto === null ||
    proto === Object.prototype ||
    Array.isArray(value) ||
    ANONYMOUS_STRUCT_TYPE in value
  ) {
    return null
  }

  // The class copies by its clone method, whose result is a struct value.
  let copy: StructCopy
  if (typeof proto.__goscriptClone === 'function') {
    copy = (source) => markClonedStructValue(source.__goscriptClone())
  } else if (typeof proto.clone === 'function') {
    copy = (source) => markClonedStructValue(source.clone())
  } else {
    return null
  }
  Object.defineProperty(proto, structCopy, { value: copy, configurable: true })
  return copy
}

// markClonedStructValue marks a copy of a struct value as a struct value,
// unless its clone method did.
export function markClonedStructValue<T>(copy: T): T {
  // The clone method of a generated class marks its copy already.
  if ((copy as any)[structValueMarker] !== true) {
    markAsStructValue(copy)
  }
  return copy
}

// copyElement clones a marked struct or array value and returns every other
// value unchanged. A marked struct with no clone method is returned unchanged
// rather than panicking.
export function copyElement<T>(value: T): T {
  // A value that is not an object is copied by value, here in a function
  // small enough for engines to inline; copyObjectElement copies the others.
  if (typeof value !== 'object' || value === null) {
    return value
  }
  return copyObjectElement(value)
}

// copyObjectElement is copyElement for a value that is an object.
export function copyObjectElement<T>(value: T & object): T {
  // A struct value of a class is copied as its class copies it.
  if ((value as any)[structValueMarker] === true) {
    let copy = (value as any)[structCopy] as StructCopy | null | undefined
    if (copy === undefined) {
      copy = structCopyOf(value)
    }
    if (copy !== null) {
      return copy(value) as T
    }
  }

  // An array value, or a struct value of another kind.
  if (ARRAY_VALUE_TYPE in value) {
    return cloneArrayValue(value, arrayValueTypeInfo(value))
  }
  if (!isMarkedAsStructValue(value)) {
    return value
  }
  const cloneable = value as T & {
    __goscriptClone?: () => T
    clone?: () => T
  }
  if (
    !(ANONYMOUS_STRUCT_TYPE in value) &&
    typeof cloneable.__goscriptClone !== 'function' &&
    typeof cloneable.clone !== 'function'
  ) {
    return value
  }
  return markAsStructValue(cloneStructValue(value))
}

/**
 * Checks if a value matches a pointer type info.
 *
 * @param value The value to check.
 * @param info The pointer type info to match against.
 * @returns True if the value matches the pointer type, false otherwise.
 */
export function matchesPointerType(value: any, info: TypeInfo): boolean {
  // Allow null/undefined values to match pointer types to support nil pointer assertions
  if (value === null || value === undefined) {
    return true
  }

  if (typeof value !== 'object' || value === null) {
    return false
  }

  if (!isPointerTypeInfo(info)) return false

  if (typeof value.__goType === 'string') {
    return compareTypeStringWithTypeInfo(value.__goType, info)
  }

  if (!info.elemType) return false

  let elem = info.elemType
  let elemName: string
  if (typeof elem === 'string') {
    elemName = elem
  } else if (elem.name) {
    elemName = elem.name
  } else {
    return false
  }

  // Check if this is a registered struct type
  const registered = typeRegistry.get(elemName)
  if (registered && registered.kind === TypeKind.Struct && registered.ctor) {
    // For struct types, check if the value is marked as a pointer or is a VarRef
    if ('value' in value) {
      // VarRef case - check the inner value
      let elemTypeInfo = normalizeTypeInfo(elem)
      return matchesType(value.value, elemTypeInfo)
    }

    // Direct struct instance - with inversion, only match if NOT marked as value (i.e., is a pointer)
    return (
      isInstanceOfStruct(value, registered) && !isMarkedAsStructValue(value)
    )
  } else {
    // For non-struct types, only VarRef objects should match
    if (!('value' in value)) {
      return false
    }
    let elemTypeInfo = normalizeTypeInfo(elem)
    return matchesType(value.value, elemTypeInfo)
  }
}

/**
 * Checks if a value matches a function type info.
 *
 * @param value The value to check.
 * @param info The function type info to match against.
 * @returns True if the value matches the function type, false otherwise.
 */
export function matchesFunctionType(
  value: any,
  info: FunctionTypeInfo,
): boolean {
  if (typeof value !== 'function') {
    return false
  }
  const valueInfo = functionValueTypeInfo(value)
  if (!valueInfo) {
    return false
  }
  return areTypeInfosIdentical(valueInfo, info)
}

export function functionValueTypeInfo(value: any): FunctionTypeInfo | null {
  const typeInfo = value.__typeInfo
  if (!typeInfo || typeInfo.kind !== TypeKind.Function) {
    return null
  }
  const goTypeName =
    typeof value.__goTypeName === 'string' ? value.__goTypeName : undefined
  if (goTypeName && typeInfo.name && goTypeName !== typeInfo.name) {
    return null
  }
  if (goTypeName && !typeInfo.name) {
    return { ...typeInfo, name: goTypeName }
  }
  return typeInfo
}

/**
 * Checks if a value matches a channel type info.
 *
 * @param value The value to check.
 * @param info The channel type info to match against.
 * @returns True if the value matches the channel type, false otherwise.
 */
export function matchesChannelType(value: any, info: ChannelTypeInfo): boolean {
  // First check if it's a channel or channel reference
  if (typeof value !== 'object' || value === null) {
    return false
  }

  // If it's a ChannelRef, get the underlying channel
  let channel = value
  let valueDirection = 'both'

  if ('channel' in value && 'direction' in value) {
    channel = value.channel
    valueDirection = value.direction
  }

  // Check if it has channel methods
  if (
    !('send' in channel) ||
    !('receive' in channel) ||
    !('close' in channel) ||
    typeof channel.send !== 'function' ||
    typeof channel.receive !== 'function' ||
    typeof channel.close !== 'function'
  ) {
    return false
  }

  if (info.elemType) {
    if (
      info.elemType === 'string' &&
      'zeroValue' in channel &&
      channel.zeroValue !== ''
    ) {
      return false
    }

    if (
      info.elemType === 'number' &&
      'zeroValue' in channel &&
      typeof channel.zeroValue !== 'number'
    ) {
      return false
    }
  }

  if (info.direction) {
    return valueDirection === info.direction
  }

  return true
}

/**
 * Checks if a value matches a type info.
 *
 * @param value The value to check.
 * @param info The type info to match against.
 * @returns True if the value matches the type info, false otherwise.
 */
export function matchesType(value: any, info: TypeInfo): boolean {
  if (value === null || value === undefined) {
    return false
  }
  if (
    typeof value === 'object' &&
    typeof value.__goType === 'string' &&
    goTypeMatchesTypeInfo(value.__goType, info)
  ) {
    return true
  }

  switch (info.kind) {
    case TypeKind.Basic:
      return matchesBasicType(value, info)

    case TypeKind.Struct:
      return matchesStructType(value, info)

    case TypeKind.Interface:
      return matchesInterfaceType(value, info)

    case TypeKind.Map:
      return matchesMapType(value, info)

    case TypeKind.Slice:
    case TypeKind.Array:
      return matchesArrayOrSliceType(value, info)

    case TypeKind.Pointer:
      return matchesPointerType(value, info)

    case TypeKind.Function:
      return matchesFunctionType(value, info as FunctionTypeInfo)

    case TypeKind.Channel:
      return matchesChannelType(value, info)

    default:
      console.warn(
        `Type matching for kind '${(info as TypeInfo).kind}' not implemented.`,
      )
      return false
  }
}

/**
 * typeAssert Performs a type assertion on a value against a specified type.
 * Returns an object containing the value (cast to type T) and a boolean indicating success.
 * This is used to implement Go's type assertion with comma-ok idiom: value, ok := x.(Type).
 *
 * @param value The value to check against the type
 * @param typeInfo The type information to check against (can be a string name or TypeInfo object)
 * @returns An object with the asserted value and a boolean indicating if the assertion succeeded
 */
export function typeAssert<T>(
  value: any,
  typeInfo: string | TypeInfo,
): TypeAssertResult<T> {
  // A value boxed with its dynamic type, asserted to a type named by a
  // string, gets the result that its type got before. (Type info objects of
  // other assertions are made for each call.)
  if (
    typeof value === 'object' &&
    value !== null &&
    value.__goTypeInfo !== undefined &&
    typeof value.__goType === 'string' &&
    value.__isTypedNil !== true
  ) {
    if (typeof typeInfo === 'string') {
      return typeAssertBoxed<T>(value, typeInfo)
    }

    // A pointer to a named type, as in a type switch on pointer types, is
    // the dynamic type exactly when its name is the dynamic type's name.
    if (
      typeInfo.kind === TypeKind.Pointer &&
      typeInfo.typeName === undefined &&
      typeof typeInfo.elemType === 'string'
    ) {
      return typeAssertNamedPointer<T>(value, typeInfo.elemType)
    }
  }
  return typeAssertUncached<T>(value, typeInfo)
}

// typeAssertNamedPointer asserts a value that carries its dynamic type to
// the pointer type to the named type elemName.
export function typeAssertNamedPointer<T>(
  value: any,
  elemName: string,
): TypeAssertResult<T> {
  // The dynamic type name is "*" followed by the named type's name.
  const name: string = value.__goType
  if (
    name.length !== elemName.length + 1 ||
    name.charCodeAt(0) !== 42 ||
    !name.endsWith(elemName)
  ) {
    return { value: null as T, ok: false }
  }
  return {
    value: ('__goValue' in value ? value.__goValue : value) as T,
    ok: true,
  }
}

// TypeAssertOutcome is how an assertion of a boxed value turns out: it
// fails, or it succeeds with the box itself or with the value in the box.
export type TypeAssertOutcome = 0 | 1 | 2
export const typeAssertFail: TypeAssertOutcome = 0
export const typeAssertBox: TypeAssertOutcome = 1
export const typeAssertContent: TypeAssertOutcome = 2

// TypeAssertCacheEntry records the outcome of asserting a box of a dynamic
// type, identified by its type name, type info and prototype, which hold
// its methods.
export interface TypeAssertCacheEntry {
  typeInfo: TypeInfo | string
  proto: object | null
  generation: number
  outcome: TypeAssertOutcome
}

// typeAssertCache maps the name of an asserted type to the outcomes for
// dynamic types, keyed by their type names. An outcome holds while no
// registered type changes.
export const typeAssertCache = new Map<
  string,
  Map<string, TypeAssertCacheEntry>
>()

// typeAssertBoxed asserts a value that carries its dynamic type, which alone
// decides the outcome, except for map types, whose check samples entries.
export function typeAssertBoxed<T>(
  value: any,
  typeInfo: string,
): TypeAssertResult<T> {
  // A cached outcome for the same dynamic type gives the result.
  const key = value.__goType as string
  const proto = Object.getPrototypeOf(value)
  let table = typeAssertCache.get(typeInfo)
  const entry = table?.get(key)
  if (
    entry !== undefined &&
    sameBoxTypeInfo(entry.typeInfo, value.__goTypeInfo) &&
    entry.proto === proto &&
    entry.generation === typeRegistryGeneration
  ) {
    return typeAssertOutcomeResult<T>(entry.outcome, value, typeInfo)
  }

  // Otherwise the full assertion runs, which can itself register a type.
  const generation = typeRegistryGeneration
  const result = typeAssertUncached<T>(value, typeInfo)
  const assertedType = typeRegistry.get(typeInfo)
  if (assertedType === undefined || isMapTypeInfo(assertedType)) {
    return result
  }

  // Its outcome is recorded, unless the value came from elsewhere.
  let outcome = typeAssertFail
  if (result.ok) {
    outcome = result.value === value ? typeAssertBox : typeAssertContent
  }
  if (outcome !== typeAssertContent || result.value === value.__goValue) {
    if (table === undefined) {
      table = new Map()
      typeAssertCache.set(typeInfo, table)
    }
    table.set(key, {
      typeInfo: value.__goTypeInfo,
      proto,
      generation,
      outcome,
    })
  }
  return result
}

// TypeSwitchSite is the hoisted site of a type switch whose clauses each
// list one type: the case types in order, null for nil, and the case index
// that boxes of each dynamic type took, while no type is registered.
export interface TypeSwitchSite {
  cases: (string | TypeInfo | null)[]
  outcomes: Map<string, TypeSwitchOutcome>
  generation: number
}

// TypeSwitchOutcome is the case a box of a dynamic type, identified by its
// type name, type info and prototype, took at a type switch site.
export interface TypeSwitchOutcome {
  typeInfo: TypeInfo | string
  proto: object | null
  index: number
}

/** typeSwitchSite makes the site of a type switch with the given case types. */
export function typeSwitchSite(
  cases: (string | TypeInfo | null)[],
): TypeSwitchSite {
  return { cases, outcomes: new Map(), generation: typeRegistryGeneration }
}

// typeSwitchCase returns the index of the first case of a type switch site
// that value matches, or -1 for none, asserting value to each case type as
// the clause would. The outcome for a box is remembered by its dynamic type,
// which alone decides each assertion of a box (see typeAssertBoxed), until
// another type is registered.
export function typeSwitchCase(value: any, site: TypeSwitchSite): number {
  // A box of a dynamic type seen before takes the case that type took.
  const boxed =
    typeof value === 'object' &&
    value !== null &&
    value.__goTypeInfo !== undefined &&
    typeof value.__goType === 'string' &&
    value.__isTypedNil !== true
  if (boxed) {
    if (site.generation !== typeRegistryGeneration) {
      site.outcomes.clear()
      site.generation = typeRegistryGeneration
    }
    const outcome = site.outcomes.get(value.__goType)
    if (
      outcome !== undefined &&
      outcome.proto === Object.getPrototypeOf(value) &&
      sameBoxTypeInfo(outcome.typeInfo, value.__goTypeInfo)
    ) {
      return outcome.index
    }
  }

  // Otherwise the cases are asserted in order, and the outcome of a box
  // recorded.
  const index = typeSwitchCaseUncached(value, site.cases)
  if (boxed) {
    site.outcomes.set(value.__goType, {
      typeInfo: value.__goTypeInfo,
      proto: Object.getPrototypeOf(value),
      index,
    })
  }
  return index
}

// typeSwitchCaseUncached returns the index of the first of cases that value
// matches, or -1 for none: nil matches only a nil interface.
export function typeSwitchCaseUncached(
  value: any,
  cases: (string | TypeInfo | null)[],
): number {
  for (let i = 0; i < cases.length; i++) {
    const typeInfo = cases[i]
    if (typeInfo === null ? value == null : typeAssert(value, typeInfo).ok) {
      return i
    }
  }
  return -1
}

// sameBoxTypeInfo reports whether the type infos of two boxes of the same
// type name are the same: the same string or object, or pointer descriptors
// to the same named type, which boxing makes for each pointer.
export function sameBoxTypeInfo(
  a: TypeInfo | string,
  b: TypeInfo | string,
): boolean {
  if (a === b) {
    return true
  }
  return (
    typeof a === 'object' &&
    typeof b === 'object' &&
    a.kind === TypeKind.Pointer &&
    b.kind === TypeKind.Pointer &&
    typeof a.elemType === 'string' &&
    a.elemType === b.elemType
  )
}

// typeAssertOutcomeResult returns the result of an assertion of value with
// a known outcome.
export function typeAssertOutcomeResult<T>(
  outcome: TypeAssertOutcome,
  value: any,
  typeInfo: string,
): TypeAssertResult<T> {
  switch (outcome) {
    case typeAssertBox:
      return { value: value as T, ok: true }
    case typeAssertContent:
      return { value: value.__goValue as T, ok: true }
  }
  return failedTypeAssert<T>(typeInfo, normalizeTypeInfo(typeInfo))
}

// typeAssertUncached performs a type assertion by the types of value and
// typeInfo.
export function typeAssertUncached<T>(
  value: any,
  typeInfo: string | TypeInfo,
): TypeAssertResult<T> {
  const normalizedType = normalizeTypeInfo(typeInfo)

  if (isTypedNilValue(value)) {
    if (
      isInterfaceTypeInfo(normalizedType) &&
      matchesInterfaceType(value, normalizedType)
    ) {
      return { value: value as T, ok: true }
    }

    const storedTypeInfo = value.__goTypeInfo as TypeInfo | string | undefined
    if (storedTypeInfo !== undefined) {
      return {
        value: null as T,
        ok:
          (typeof typeInfo === 'string' && value.__goType === typeInfo) ||
          areTypeInfosIdentical(storedTypeInfo, normalizedType),
      }
    }

    // Go permits asserting a typed-nil interface value to its identical
    // concrete type; the assertion succeeds and yields that type's nil.
    const storedTypeStr = value.__goType as string
    if (compareTypeStringWithTypeInfo(storedTypeStr, normalizedType)) {
      return { value: null as T, ok: true }
    }
    return { value: null as T, ok: false }
  }

  if (isPointerTypeInfo(normalizedType) && value === null) {
    return { value: null as T, ok: false }
  }
  // A boxed concrete value carries its exact dynamic Go type. Its contents
  // cannot establish identity, especially for pointers to nil named slices.
  const boxedMatch = boxedValueHasType(value, typeInfo, normalizedType)
  if (boxedMatch !== undefined) {
    if (!boxedMatch) {
      return failedTypeAssert<T>(typeInfo, normalizedType)
    }
    return {
      value: ('__goValue' in value ? value.__goValue : value) as T,
      ok: true,
    }
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    typeof value.__goType === 'string' &&
    goTypeMatchesTypeInfo(value.__goType, normalizedType)
  ) {
    if ('__goValue' in value) {
      return { value: value.__goValue as T, ok: true }
    }
    return { value: value as T, ok: true }
  }

  // Check a sample of map entries against the key and element types.
  if (
    isMapTypeInfo(normalizedType) &&
    typeof value === 'object' &&
    value !== null &&
    // A Go slice/array is never a map; see matchesMapType above.
    !isArrayOrGoSlice(value) &&
    !(value instanceof Uint8Array)
  ) {
    if (normalizedType.keyType || normalizedType.elemType) {
      const entries =
        value instanceof Map ?
          Array.from(value.entries())
        : Object.entries(value)

      if (entries.length === 0) {
        return { value: value as T, ok: true }
      }

      const sampleSize = Math.min(5, entries.length)
      for (let i = 0; i < sampleSize; i++) {
        const [k, v] = entries[i]

        if (normalizedType.keyType) {
          if (
            !validateMapKey(
              k,
              normalizeTypeInfo(normalizedType.keyType as string | TypeInfo),
            )
          ) {
            return { value: null as T, ok: false }
          }
        }

        if (normalizedType.elemType) {
          const elemTypeInfo = normalizeTypeInfo(
            normalizedType.elemType as string | TypeInfo,
          )
          if (!matchesType(v, elemTypeInfo)) {
            return { value: null as T, ok: false }
          }
        }
      }

      // If we get here, the map type assertion passes
      return { value: value as T, ok: true }
    }
  }

  // Match the value against the type, then against registered duplicates of
  // a named type.
  if (isRawValueOfNamedBasicType(value, normalizedType)) {
    return failedTypeAssert<T>(typeInfo, normalizedType)
  }
  if (matchesType(value, normalizedType)) {
    return { value: value as T, ok: true }
  }
  if (typeof typeInfo === 'string') {
    for (const candidate of duplicateTypeRegistry.get(typeInfo) ?? []) {
      if (candidate !== normalizedType && matchesType(value, candidate)) {
        return { value: value as T, ok: true }
      }
    }
  }

  return failedTypeAssert<T>(typeInfo, normalizedType)
}

// failedTypeAssert returns the result of a failed type assertion, which has
// the zero value of a registered type, as in Go.
export function failedTypeAssert<T>(
  typeInfo: string | TypeInfo,
  normalizedType: TypeInfo,
): TypeAssertResult<T> {
  if (typeof typeInfo === 'string') {
    const registeredType = typeRegistry.get(typeInfo)
    if (registeredType && registeredType.zeroValue !== undefined) {
      return { value: resolveZeroValue<T>(registeredType.zeroValue), ok: false }
    }
  } else if (normalizedType.zeroValue !== undefined) {
    return { value: resolveZeroValue<T>(normalizedType.zeroValue), ok: false }
  }
  if (normalizedType.kind === TypeKind.Basic) {
    // a basic type (as string, also named) has no registered zero value
    return { value: basicZeroValue(normalizedType.name) as T, ok: false }
  }
  return { value: null as T, ok: false }
}

// basicZeroValue returns the zero value of the Go basic type with the given
// name, as it is represented at run time.
export function basicZeroValue(name: string | undefined): unknown {
  switch (name) {
    case 'string':
      return ''
    case 'bool':
      return false
    case 'int64':
    case 'uint64':
      return 0n
    case 'complex64':
    case 'complex128':
      return { real: 0, imag: 0 }
    case 'int':
    case 'int8':
    case 'int16':
    case 'int32':
    case 'uint':
    case 'uint8':
    case 'uint16':
    case 'uint32':
    case 'uintptr':
    case 'byte':
    case 'rune':
    case 'float32':
    case 'float64':
    case 'number':
      return 0
  }
  return null
}

export function typeAssertTuple<T>(
  value: any,
  typeInfo: string | TypeInfo,
): [T, boolean] {
  const { value: assertedValue, ok } = typeAssert<T>(value, typeInfo)
  return [assertedValue, ok]
}

/**
 * mustTypeAssert Performs a type assertion on a value against a specified type.
 * Returns the value (cast to type T) if the assertion is successful,
 * otherwise throws a runtime error.
 * This is used to implement Go's single-value type assertion: value := x.(Type).
 *
 * @param value The value to check against the type
 * @param typeInfo The type information to check against (can be a string name or TypeInfo object)
 * @returns The asserted value if the assertion succeeded
 * @throws Error if the type assertion fails
 */
export function mustTypeAssert<T>(value: any, typeInfo: string | TypeInfo): T {
  const { value: assertedValue, ok } = typeAssert<T>(value, typeInfo)
  if (!ok) {
    const message = goTypeString(assertionMessage(value, typeInfo))
    throw new GoPanic(new TypeAssertionError(message))
  }
  return assertedValue
}

// assertionMessage returns the message of Go's panic for a failed assertion
// that value has the type typeInfo. The static type of the operand is not
// known here, so the message calls it interface {}.
function assertionMessage(value: any, typeInfo: string | TypeInfo): string {
  const target = normalizeTypeInfo(typeInfo)
  const targetName = typeInfoGoString(target) ?? String(typeInfo)
  const valueName = dynamicTypeString(value)
  if (!isInterfaceTypeInfo(target)) {
    return `interface conversion: interface {} is ${valueName}, not ${targetName}`
  }
  if (value === null || value === undefined) {
    return `interface conversion: interface is nil, not ${targetName}`
  }
  const missing = [...target.methods]
    .sort((a, b) => (a.name < b.name ? -1 : 1))
    .find(
      (method) =>
        !matchesInterfaceType(value, { ...target, methods: [method] }),
    )
  return `interface conversion: ${valueName} is not ${targetName}: missing method ${missing?.name}`
}

// dynamicTypeString returns the Go type string of the dynamic type of an
// interface value.
export function dynamicTypeString(value: any): string {
  switch (typeof value) {
    case 'number':
      return 'int'
    case 'bigint':
      return 'int64'
    case 'boolean':
      return 'bool'
    case 'string':
      return 'string'
    case 'function':
      return typeInfoGoString(value.__typeInfo) ?? 'func()'
  }
  if (value === null || value === undefined) {
    return 'nil'
  }
  const name =
    typeInfoGoString(value.__goTypeInfo) ??
    (typeof value.__goType === 'string' ? value.__goType : undefined)
  if (name !== undefined) {
    return name
  }
  const structName = typeInfoGoString(value.constructor?.__typeInfo)
  return (
    structName === undefined ? 'unknown'
    : isMarkedAsStructValue(value) ? structName
    : '*' + structName
  )
}

/**
 * is Checks if a value is of a specific type.
 * Similar to typeAssert but only returns a boolean without extracting the value.
 *
 * @param value The value to check
 * @param typeInfo The type information to check against
 * @returns True if the value matches the type, false otherwise
 */
export function is(value: any, typeInfo: string | TypeInfo): boolean {
  const normalizedType = normalizeTypeInfo(typeInfo)
  if (isRawValueOfNamedBasicType(value, normalizedType)) {
    return false
  }
  // As in typeAssert: a boxed value has exactly its own type, so a boxed
  // number never matches a map type by the shape of its fields.
  const boxedMatch = boxedValueHasType(value, typeInfo, normalizedType)
  if (boxedMatch !== undefined) {
    return boxedMatch
  }
  return matchesType(value, normalizedType)
}

// boxedValueHasType reports whether a boxed concrete value, which carries its
// exact dynamic Go type, has the given non-interface type, or undefined if
// value is not such a box or info is an interface type, which is matched by
// the methods of the value instead.
export function boxedValueHasType(
  value: any,
  typeInfo: string | TypeInfo,
  info: TypeInfo,
): boolean | undefined {
  if (
    typeof value !== 'object' ||
    value === null ||
    value.__goTypeInfo === undefined ||
    isInterfaceTypeInfo(info)
  ) {
    return undefined
  }
  return (
    (typeof typeInfo === 'string' && value.__goType === typeInfo) ||
    areTypeInfosIdentical(value.__goTypeInfo, info)
  )
}

// isRawValueOfNamedBasicType reports whether value is a raw primitive and
// info a named basic type, which never match as the dynamic type of an
// interface: an interface holds a value of a named basic type in a box (see
// namedValueInterfaceValue), so a raw primitive has an unnamed basic type.
export function isRawValueOfNamedBasicType(
  value: unknown,
  info: TypeInfo,
): boolean {
  return (
    info.kind === TypeKind.Basic && !!info.typeName && isPrimitiveValue(value)
  )
}

// isPrimitiveValue reports whether value is a raw number, string, boolean, or
// bigint, the representations of basic Go types.
export function isPrimitiveValue(value: unknown): boolean {
  const kind = typeof value
  return (
    kind === 'number' ||
    kind === 'string' ||
    kind === 'boolean' ||
    kind === 'bigint'
  )
}

/**
 * TypeSwitchCase Represents a case in a type switch statement.
 * Each case matches against one or more types and contains a body function to execute when matched.
 */
export interface TypeSwitchCase {
  types: (string | TypeInfo)[] // Array of types for this case (e.g., case int, string:)
  body: (value?: any) => any // Function representing the case body. 'value' is the asserted value if applicable.
}

/**
 * typeSwitch Helper for Go's type switch statement.
 * Executes the body of the first case whose type matches the value.
 *
 * @param value The value being switched upon.
 * @param cases An array of TypeSwitchCase objects.
 * @param defaultCase Optional function for the default case.
 */
export function typeSwitch(
  value: any,
  cases: TypeSwitchCase[],
  defaultCase?: () => any,
): any {
  for (const caseObj of cases) {
    // For cases with multiple types (case T1, T2:), use $.is
    if (caseObj.types.length > 1) {
      const matchesAny = caseObj.types.some((typeInfo) => is(value, typeInfo))
      if (matchesAny) {
        // For multi-type cases, the case variable (if any) gets the original value
        return caseObj.body(value)
      }
    } else if (caseObj.types.length === 1) {
      // For single-type cases (case T:), use $.typeAssert to get the typed value and ok status
      const typeInfo = caseObj.types[0]
      const { value: assertedValue, ok } = typeAssert(value, typeInfo)
      if (ok) {
        // Pass the asserted value to the case body function
        return caseObj.body(assertedValue)
      }
    }
    // Note: Cases with 0 types are not valid in Go type switches
  }

  // If no case matched and a default case exists, execute it
  if (defaultCase) {
    return defaultCase()
  }
}
