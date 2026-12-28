//nolint:tangle // recursive Go TypeInfo discriminated union

// goSliceMarker identifies GoSlice instances without importing slice.ts.
export const goSliceMarker = Symbol.for('goscript.goSlice')

export type TypedSlice =
  | Uint8Array
  | Int8Array
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array

export interface TypedSliceConstructor {
  new (length: number): TypedSlice
  new (buffer: ArrayBufferLike, byteOffset: number, length: number): TypedSlice
  from(values: ArrayLike<number>): TypedSlice
  readonly BYTES_PER_ELEMENT: number
}

export const typedSliceConstructors: Record<string, TypedSliceConstructor> = {
  byte: Uint8Array,
  int8: Int8Array,
  int16: Int16Array,
  uint16: Uint16Array,
  int32: Int32Array,
  uint32: Uint32Array,
  float32: Float32Array,
  float64: Float64Array,
}

export const typedSliceHintNames = new globalThis.Map<unknown, string>(
  Object.entries(typedSliceConstructors).map(([hint, ctor]) => [ctor, hint]),
)

export function isTypedSlice(value: unknown): value is TypedSlice {
  return ArrayBuffer.isView(value)
}

export function typedSliceHintOfBasic(
  name: string | undefined,
): string | undefined {
  switch (name) {
    case 'uint8':
    case 'byte':
      return 'byte'
    case 'rune':
      return 'int32'
    case undefined:
      return undefined
  }
  return name in typedSliceConstructors ? name : undefined
}

export function isArrayOrGoSlice(value: unknown): value is any[] {
  return (
    Array.isArray(value) ||
    (typeof value === 'object' &&
      value !== null &&
      (value as Record<symbol, unknown>)[goSliceMarker] === true)
  )
}

/**
 * TypeKind Represents the kinds of Go types that can be registered at runtime.
 */
export enum TypeKind {
  Basic = 'basic',
  Interface = 'interface',
  Struct = 'struct',
  Map = 'map',
  Slice = 'slice',
  Array = 'array',
  Pointer = 'pointer',
  Function = 'function',
  Channel = 'channel',
}

/**
 * BaseTypeInfo Base type information shared by all type kinds.
 */
export interface BaseTypeInfo {
  name?: string
  typeName?: string
  kind: TypeKind
  zeroValue?: any
  // partial is set for a type met again inside its own description, which
  // leaves out what the type is made of there.
  partial?: boolean
}

/**
 * MethodArg Represents an argument or a return value of a method.
 */
export interface MethodArg {
  name?: string // Name of the argument/return value, if available
  type: TypeInfo | string // TypeInfo object or string name of the type
}

/**
 * MethodSignature Represents the signature of a method, including its name, arguments, and return types.
 */
export interface MethodSignature {
  name: string
  args: MethodArg[]
  returns: MethodArg[]
  // pointerReceiver is set for a method of a type's method set that is only
  // in the method set of a pointer to the type, such as a method with a
  // pointer receiver, so it is not called on a value that is not addressable.
  pointerReceiver?: boolean
  // variadic is set for a method whose final parameter is variadic.
  variadic?: boolean
  // embedded is the runtime key of the embedded field of an anonymous struct
  // that the method is promoted from, through which its values forward it.
  embedded?: string
}

/**
 * promotedMethod marks signature as promoted from the embedded field with the
 * runtime key embedded of an anonymous struct type.
 */
export function promotedMethod(
  embedded: string,
  signature: MethodSignature,
): MethodSignature {
  signature.embedded = embedded
  return signature
}

/** MethodParameter encodes a type and an optional declared parameter name. */
export type MethodParameter =
  | TypeInfo
  | string
  | [name: string, type: TypeInfo | string]

/** methodSignature expands generated parameter tables for runtime reflection. */
export function methodSignature(
  name: string,
  args: readonly MethodParameter[] = [],
  returns: readonly MethodParameter[] = [],
  pointerReceiver = false,
  variadic = false,
): MethodSignature {
  const signature: MethodSignature = {
    name,
    args: methodParameters(args, '_p'),
    returns: methodParameters(returns, '_r'),
  }
  if (pointerReceiver) {
    signature.pointerReceiver = true
  }
  if (variadic) {
    signature.variadic = true
  }
  return signature
}

export function methodParameters(
  parameters: readonly MethodParameter[],
  prefix: string,
): MethodArg[] {
  return parameters.map((parameter, index) =>
    isArrayOrGoSlice(parameter) ?
      { name: parameter[0], type: parameter[1] }
    : { name: prefix + index, type: parameter },
  )
}

/**
 * StructFieldInfo Information about a struct field including type and optional tag.
 */
export interface StructFieldInfo {
  type: TypeInfo | string // The field's type
  name: string // The Go field name.
  key?: string // The runtime storage key on generated or dynamic values.
  tag?: string // The struct field tag (e.g., `json:"name,omitempty"`)
  pkgPath?: string // Non-empty for unexported fields.
  anonymous?: boolean
  index?: number[]
  offset?: number
  // The size and alignment in Go of a struct of a hand-written package that the
  // field, or the elements of an array in it, holds.
  goSize?: readonly [number, number]
  exported?: boolean
}

/** Construct complete field metadata without repeating its common properties. */
export function structField(
  name: string,
  type: TypeInfo | string,
  index: number[],
  offset: number,
  exported: boolean,
  options?: Pick<
    StructFieldInfo,
    'key' | 'tag' | 'pkgPath' | 'anonymous' | 'goSize'
  >,
): StructFieldInfo {
  return { name, key: name, type, index, offset, exported, ...options }
}

/**
 * StructTypeInfo Type information for struct types.
 */
export interface StructTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Struct
  methods: MethodSignature[] // Array of method signatures
  ctor?: new (...args: any[]) => any
  fields: StructFieldInfo[] // Ordered field descriptors.
}

/**
 * InterfaceTypeInfo Type information for interface types.
 */
export interface InterfaceTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Interface
  methods: MethodSignature[] // Array of method signatures
}

/**
 * BasicTypeInfo Type information for basic types (string, number, boolean).
 */
export interface BasicTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Basic
}

/**
 * MapTypeInfo Type information for map types.
 */
export interface MapTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Map
  keyType?: string | TypeInfo
  elemType?: string | TypeInfo
}

/**
 * SliceTypeInfo Type information for slice types.
 */
export interface SliceTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Slice
  elemType?: string | TypeInfo
}

/**
 * ArrayTypeInfo Type information for array types.
 */
export interface ArrayTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Array
  elemType?: string | TypeInfo
  length: number
}

/**
 * PointerTypeInfo Type information for pointer types.
 */
export interface PointerTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Pointer
  elemType?: string | TypeInfo
}

/**
 * FunctionTypeInfo Type information for function types.
 */
export interface FunctionTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Function
  params?: (string | TypeInfo)[]
  results?: (string | TypeInfo)[]
  isVariadic?: boolean // True if the function is variadic (e.g., ...T)
}

/**
 * ChannelTypeInfo Type information for channel types.
 */
export interface ChannelTypeInfo extends BaseTypeInfo {
  kind: TypeKind.Channel
  elemType?: string | TypeInfo
  direction?: 'send' | 'receive' | 'both'
}

/**
 * TypeInfo is used for runtime type checking.
 * Can be a registered type (from typeRegistry) or an ad-hoc type description.
 * When used as input to typeAssert, it can be a string (type name) or a structured description.
 */
export type TypeInfo =
  | StructTypeInfo
  | InterfaceTypeInfo
  | BasicTypeInfo
  | MapTypeInfo
  | SliceTypeInfo
  | ArrayTypeInfo
  | PointerTypeInfo
  | FunctionTypeInfo
  | ChannelTypeInfo

/** Construct a fresh basic descriptor without repeating its shape in generated code. */
export function basicType(name: string, typeName?: string): BasicTypeInfo {
  const info: BasicTypeInfo = { kind: TypeKind.Basic, name }
  if (typeName !== undefined) info.typeName = typeName
  return info
}

/** Construct a fresh pointer descriptor, preserving an optional named type. */
export function pointerType(
  elemType: TypeInfo | string,
  typeName?: string,
): PointerTypeInfo {
  const info: PointerTypeInfo = { kind: TypeKind.Pointer, elemType }
  if (typeName !== undefined) info.typeName = typeName
  return info
}

/** Construct a fresh slice descriptor, preserving an optional named type. */
export function sliceType(
  elemType: TypeInfo | string,
  typeName?: string,
): SliceTypeInfo {
  const info: SliceTypeInfo = { kind: TypeKind.Slice, elemType }
  if (typeName !== undefined) info.typeName = typeName
  return info
}

/** Construct a fresh array descriptor with its fixed length. */
export function arrayType(
  elemType: TypeInfo | string,
  length: number,
  typeName?: string,
): ArrayTypeInfo {
  const info: ArrayTypeInfo = { kind: TypeKind.Array, elemType, length }
  if (typeName !== undefined) info.typeName = typeName
  return info
}

/** Construct a fresh map descriptor with its key and element types. */
export function mapType(
  keyType: TypeInfo | string,
  elemType: TypeInfo | string,
  typeName?: string,
): MapTypeInfo {
  const info: MapTypeInfo = { kind: TypeKind.Map, keyType, elemType }
  if (typeName !== undefined) info.typeName = typeName
  return info
}

/** Construct a fresh channel descriptor with its declared direction. */
export function channelType(
  elemType: TypeInfo | string,
  direction: ChannelTypeInfo['direction'],
  typeName?: string,
): ChannelTypeInfo {
  const info: ChannelTypeInfo = { kind: TypeKind.Channel, direction, elemType }
  if (typeName !== undefined) info.typeName = typeName
  return info
}

// isStructTypeInfo Type guard functions for TypeInfo variants.
export function isStructTypeInfo(info: TypeInfo): info is StructTypeInfo {
  return info.kind === TypeKind.Struct
}

export function isInterfaceTypeInfo(info: TypeInfo): info is InterfaceTypeInfo {
  return info.kind === TypeKind.Interface
}

export function isBasicTypeInfo(info: TypeInfo): info is BasicTypeInfo {
  return info.kind === TypeKind.Basic
}

export function isMapTypeInfo(info: TypeInfo): info is MapTypeInfo {
  return info.kind === TypeKind.Map
}

export function isSliceTypeInfo(info: TypeInfo): info is SliceTypeInfo {
  return info.kind === TypeKind.Slice
}

export function isArrayTypeInfo(info: TypeInfo): info is ArrayTypeInfo {
  return info.kind === TypeKind.Array
}

export function isPointerTypeInfo(info: TypeInfo): info is PointerTypeInfo {
  return info.kind === TypeKind.Pointer
}

export function isFunctionTypeInfo(info: TypeInfo): info is FunctionTypeInfo {
  return info.kind === TypeKind.Function
}

export function isChannelTypeInfo(info: TypeInfo): info is ChannelTypeInfo {
  return info.kind === TypeKind.Channel
}

/**
 * isStructFieldInfo Type guard to check if a field value is a StructFieldInfo (has 'type' property)
 * vs a direct TypeInfo or string.
 */
export function isStructFieldInfo(
  fieldValue: unknown,
): fieldValue is StructFieldInfo {
  return (
    typeof fieldValue === 'object' &&
    fieldValue !== null &&
    'type' in fieldValue &&
    'name' in fieldValue &&
    !('kind' in fieldValue)
  )
}

/**
 * Comparable interface for Go's comparable constraint.
 * Types that implement this can be compared with == and !=.
 */
export interface Comparable {
  // This is a marker interface - any type that can be compared implements this
}

// Registry to store runtime type information
export const typeRegistry = new Map<string, TypeInfo>()
export const duplicateTypeRegistry = new Map<string, TypeInfo[]>()

// typeRegistryGeneration counts the changes of registered types, so that cached
// results that depend on the registry can tell when it has changed.
export let typeRegistryGeneration = 0

// typeRegistryVersion returns the number of type registrations so far, for
// caches of other packages that depend on the registry.
export function typeRegistryVersion(): number {
  return typeRegistryGeneration
}

export function registerTypeInfo(name: string, typeInfo: TypeInfo): void {
  typeRegistryGeneration++
  const existing = typeRegistry.get(name)
  if (existing && existing !== typeInfo) {
    const candidates = duplicateTypeRegistry.get(name) ?? [existing]
    if (!candidates.includes(typeInfo)) {
      candidates.push(typeInfo)
    }
    duplicateTypeRegistry.set(name, candidates)
  }
  typeRegistry.set(name, typeInfo)
}

// typePackagePaths maps a named type's runtime name, such as
// "testdata.Node", to its full package path, for packages whose path
// differs from their name.
export const typePackagePaths = new Map<string, string>()

/**
 * registerTypePackagePath records the full package path of the named types
 * declared in a package whose path differs from its name.
 *
 * @param pkgPath The full package path, as reported by reflect PkgPath.
 * @param typeNames The runtime names of the types, such as "pkg.Type".
 */
export function registerTypePackagePath(
  pkgPath: string,
  typeNames: string[],
): void {
  for (const typeName of typeNames) {
    typePackagePaths.set(typeName, pkgPath)
  }
}

/**
 * typePackagePath returns the full package path of the named type with the
 * given runtime name, such as "pkg.Type" or "pkg.Generic[int]", or "" when
 * the name has no package qualifier.
 */
export function typePackagePath(typeName: string): string {
  // A registered package path wins, whatever the type arguments are.
  const bracket = typeName.indexOf('[')
  const baseName = bracket >= 0 ? typeName.substring(0, bracket) : typeName
  const registered = typePackagePaths.get(baseName)
  if (registered !== undefined) {
    return registered
  }

  // Otherwise the qualifier of the name is the path.
  const dotIndex = baseName.lastIndexOf('.')
  return dotIndex > 0 ? baseName.substring(0, dotIndex) : ''
}

/**
 * goTypeString returns the Go spelling of a runtime type string. The runtime
 * names the types of packages that share a name with another package of the
 * program by a name with a hash of the package path after a middle dot,
 * which the Go spelling leaves out.
 */
export function goTypeString(name: string): string {
  return name.indexOf('·') >= 0 ? name.replace(/·[0-9a-z]+/g, '') : name
}

/**
 * typeInfoGoString returns the Go type string of info, such as *main.T or
 * func(int) error, or undefined for a type it cannot spell.
 */
export function typeInfoGoString(
  info: string | TypeInfo | undefined,
): string | undefined {
  // A registered type is spelled by its name, as is a named type.
  if (info === undefined || typeof info === 'string') {
    return info
  }
  const name = info.typeName || info.name
  if (name) {
    return name
  }

  // Composite types spell their element types.
  switch (info.kind) {
    case TypeKind.Pointer: {
      const elem = typeInfoGoString(info.elemType)
      return elem === undefined ? undefined : '*' + elem
    }
    case TypeKind.Slice: {
      const elem = typeInfoGoString(info.elemType)
      return elem === undefined ? undefined : '[]' + elem
    }
    case TypeKind.Array: {
      const elem = typeInfoGoString(info.elemType)
      return elem === undefined ? undefined : '[' + info.length + ']' + elem
    }
    case TypeKind.Channel: {
      const elem = typeInfoGoString(info.elemType)
      if (elem === undefined) return undefined
      return (
        info.direction === 'send' ? 'chan<- ' + elem
        : info.direction === 'receive' ? '<-chan ' + elem
        : 'chan ' + elem
      )
    }
    case TypeKind.Map: {
      const key = typeInfoGoString(info.keyType)
      if (key === undefined) return undefined
      const elem = typeInfoGoString(info.elemType)
      return elem === undefined ? undefined : 'map[' + key + ']' + elem
    }
    case TypeKind.Function: {
      const signature = signatureString(
        info.params,
        info.results,
        info.isVariadic,
      )
      return signature && 'func' + signature
    }
    case TypeKind.Interface: {
      const methods = info.methods
      const spelled = new Array<string | undefined>(methods.length)
      for (let i = 0; i < methods.length; i++) {
        const method = methods[i]
        const signature = methodSignatureString(
          method.args,
          method.returns,
          method.variadic,
        )
        if (signature === undefined) return undefined
        spelled[i] = method.name + signature
      }
      return blockString('interface', spelled.sort())
    }
    case TypeKind.Struct:
      return blockString('struct', info.fields.map(structFieldString))
  }
  return undefined
}

// signatureString spells the parameters and results of a function type.
function signatureString(
  params?: (string | TypeInfo)[],
  results?: (string | TypeInfo)[],
  variadic = false,
): string | undefined {
  let text = '('
  if (params !== undefined) {
    const lastIdx = params.length - 1
    for (let i = 0; i < params.length; i++) {
      let spelled = typeInfoGoString(params[i])
      if (spelled === undefined) return undefined
      if (variadic && i === lastIdx && spelled.startsWith('[]')) {
        spelled = '...' + spelled.slice(2)
      }
      if (i > 0) text += ', '
      text += spelled
    }
  }
  text += ')'
  if (results === undefined || results.length === 0) {
    return text
  }
  if (results.length === 1) {
    const out = typeInfoGoString(results[0])
    return out === undefined ? undefined : text + ' ' + out
  }
  text += ' ('
  for (let i = 0; i < results.length; i++) {
    const out = typeInfoGoString(results[i])
    if (out === undefined) return undefined
    if (i > 0) text += ', '
    text += out
  }
  return text + ')'
}

// methodSignatureString spells the arguments and returns of a method without
// allocating intermediate type arrays.
function methodSignatureString(
  args: MethodArg[],
  returns: MethodArg[],
  variadic = false,
): string | undefined {
  let text = '('
  const lastIdx = args.length - 1
  for (let i = 0; i < args.length; i++) {
    let spelled = typeInfoGoString(args[i].type)
    if (spelled === undefined) return undefined
    if (variadic && i === lastIdx && spelled.startsWith('[]')) {
      spelled = '...' + spelled.slice(2)
    }
    if (i > 0) text += ', '
    text += spelled
  }
  text += ')'
  if (returns.length === 0) {
    return text
  }
  if (returns.length === 1) {
    const out = typeInfoGoString(returns[0].type)
    return out === undefined ? undefined : text + ' ' + out
  }
  text += ' ('
  for (let i = 0; i < returns.length; i++) {
    const out = typeInfoGoString(returns[i].type)
    if (out === undefined) return undefined
    if (i > 0) text += ', '
    text += out
  }
  return text + ')'
}

// blockString spells an interface or struct type with the given members.
function blockString(
  keyword: string,
  members: (string | undefined)[],
): string | undefined {
  if (members.includes(undefined)) return undefined
  return members.length === 0 ?
      keyword + ' {}'
    : keyword + ' { ' + members.join('; ') + ' }'
}

// structFieldString spells a field of a struct type.
function structFieldString(field: StructFieldInfo): string | undefined {
  const type = typeInfoGoString(field.type)
  const tag = field.tag ? ' ' + JSON.stringify(field.tag) : ''
  return type && (field.anonymous ? '' : field.name + ' ') + type + tag
}

/**
 * registerNamedType registers the runtime type information of a named map,
 * slice or array type under its Go type string, so that code given only the
 * name, such as encoding/json, can resolve its key and element types.
 *
 * @param name The Go type string of the named type, e.g. "pkg.Style".
 * @param underlying The type information of its underlying type.
 * @returns The registered type information, which carries the name.
 */
export function registerNamedType(
  name: string,
  underlying: TypeInfo,
): TypeInfo {
  const typeInfo = { ...underlying, typeName: name } as TypeInfo
  registerTypeInfo(name, typeInfo)
  return typeInfo
}

/**
 * defineLazyArrayProp attaches a lazily-evaluated array property to target.
 * A factory is evaluated once on first read and then replaced by its result;
 * assigning a new array or factory overwrites the backing value.
 */
export function defineLazyArrayProp<T>(
  target: object,
  prop: string,
  initial: T[] | (() => T[]),
): void {
  let backing: T[] | (() => T[]) = initial
  Object.defineProperty(target, prop, {
    configurable: true,
    enumerable: true,
    get(): T[] {
      if (typeof backing === 'function') {
        backing = backing()
      }
      return backing
    },
    set(value: T[] | (() => T[])) {
      backing = value
    },
  })
}

/**
 * registerStructType Registers a struct type with the runtime type system.
 *
 * @param name The name of the type.
 * @param zeroValue The zero value for the type.
 * @param methods Method signatures, or a factory evaluated once on first inspection.
 * @param ctor Constructor for the struct.
 * @param fields Field descriptors, or a factory evaluated once on first inspection.
 * @returns The struct type information object.
 */
export const registerStructType = (
  name: string,
  zeroValue: any,
  methods: MethodSignature[] | (() => MethodSignature[]),
  ctor: new (...args: any[]) => any,
  fields: StructFieldInfo[] | (() => StructFieldInfo[]) = [],
): StructTypeInfo => {
  const typeInfo = {
    name,
    kind: TypeKind.Struct,
    zeroValue,
    ctor,
  } as StructTypeInfo
  defineLazyArrayProp(typeInfo, 'methods', methods)
  defineLazyArrayProp(typeInfo, 'fields', fields)
  registerTypeInfo(name, typeInfo)
  return typeInfo
}

/**
 * overrideTypeMethods gives the method signatures of the struct or interface
 * type name, which an override package registers by hand, possibly without
 * them or with inexact ones, so that reflection finds its methods. The Go
 * signatures replace the registered ones lazily on first inspection.
 *
 * @param typeInfo The type information of a value of the type or a pointer to it.
 * @param name The name of the type.
 * @param methods A factory of the method signatures of the type.
 * @returns typeInfo.
 */
export function overrideTypeMethods<T>(
  typeInfo: T,
  name: string,
  methods: () => MethodSignature[],
): T {
  // A registered struct or interface takes the signatures once, lazily.
  const registered = typeRegistry.get(name)
  if (
    registered === undefined ||
    overriddenMethodTypes.has(registered) ||
    !(isStructTypeInfo(registered) || isInterfaceTypeInfo(registered))
  ) {
    return typeInfo
  }
  overriddenMethodTypes.add(registered)
  defineLazyArrayProp(registered, 'methods', methods)
  typeRegistryGeneration++
  return typeInfo
}

// overriddenMethodTypes holds the registered types that overrideTypeMethods
// has given their Go method signatures.
export const overriddenMethodTypes = new WeakSet<TypeInfo>()

export function resolveZeroValue<T>(zeroValue: any): T {
  if (typeof zeroValue === 'function') {
    return zeroValue() as T
  }
  return zeroValue as T
}

/**
 * registerInterfaceType Registers an interface type with the runtime type system.
 *
 * @param name The name of the type.
 * @param zeroValue The zero value for the type (usually null).
 * @param methods Method signatures, or a factory evaluated once on first inspection.
 * @returns The interface type information object.
 */
export const registerInterfaceType = (
  name: string,
  zeroValue: any,
  methods: MethodSignature[] | (() => MethodSignature[]) = [],
): InterfaceTypeInfo => {
  const typeInfo = {
    name,
    kind: TypeKind.Interface,
    zeroValue,
  } as InterfaceTypeInfo
  defineLazyArrayProp(typeInfo, 'methods', methods)
  registerTypeInfo(name, typeInfo)
  return typeInfo
}

// errorInterfaceType is the builtin error interface, which is predeclared in
// Go. It is registered so a bare "error" type assertion (x.(error)), which the
// compiler emits by the universe type name, resolves to its method set instead
// of an unmatched basic type. Any value with an Error() string method,
// including recovered runtime panics, then satisfies it.
export const errorInterfaceType = registerInterfaceType('error', null, [
  {
    name: 'Error',
    args: [],
    returns: [{ type: { kind: TypeKind.Basic, name: 'string' } }],
  },
])

/**
 * getTypeByName Gets a registered type by name from the type registry.
 * Returns undefined if the type is not registered.
 */
export const getTypeByName = (name: string): TypeInfo | undefined => {
  return typeRegistry.get(name)
}

/**
 * resolveTypeInfo returns the type information that info describes, looking up
 * a type name in the type registry.
 */
export function resolveTypeInfo(
  info?: TypeInfo | string,
): TypeInfo | undefined {
  return typeof info === 'string' ? getTypeByName(info) : info
}

/**
 * TypeAssertResult Represents the result of a type assertion.
 */
export interface TypeAssertResult<T> {
  value: T
  ok: boolean
}

/**
 * Normalizes a type info to a structured TypeInfo object.
 *
 * @param info The type info or name.
 * @returns A normalized TypeInfo object.
 */
export function normalizeTypeInfo(info: string | TypeInfo): TypeInfo {
  if (typeof info === 'string') {
    const typeInfo = typeRegistry.get(info)
    if (typeInfo) {
      return typeInfo
    }
    return {
      kind: TypeKind.Basic,
      name: info,
    }
  }

  return info
}

/**
 * isTypeInfoComparable reports whether a dynamic Go type supports equality.
 *
 * @param info The dynamic type descriptor.
 * @returns True when values of the type may be compared.
 */
export function isTypeInfoComparable(info: string | TypeInfo): boolean {
  // The answer walks element and field types, so it is cached per type.
  const normalized = normalizeTypeInfo(info)
  let comparable = typeInfoComparable.get(normalized)
  if (comparable === undefined) {
    comparable = typeInfoKindComparable(normalized)
    typeInfoComparable.set(normalized, comparable)
  }
  return comparable
}

export const typeInfoComparable = new WeakMap<TypeInfo, boolean>()

// typeInfoKindComparable reports whether values of the normalized type info
// support equality, from its kind and its element and field types.
export function typeInfoKindComparable(normalized: TypeInfo): boolean {
  switch (normalized.kind) {
    case TypeKind.Map:
    case TypeKind.Slice:
    case TypeKind.Function:
      return false
    case TypeKind.Array:
      return (
        normalized.elemType === undefined ||
        isTypeInfoComparable(normalized.elemType)
      )
    case TypeKind.Struct:
      return normalized.fields.every((field) =>
        isTypeInfoComparable(field.type),
      )
    default:
      return true
  }
}

export function typeInfoRuntimeName(info: TypeInfo): string | undefined {
  return info.typeName || info.name
}

export function goTypeMatchesTypeInfo(goType: string, info: TypeInfo): boolean {
  const runtimeName = typeInfoRuntimeName(info)
  if (runtimeName !== undefined && goType === runtimeName) {
    return true
  }

  // The comparison parses the type string, so its result is cached on the
  // type info, until more types are registered.
  let cache = (info as any)[goTypeMatchCacheKey] as
    | Map<string, number>
    | undefined
  if (cache === undefined) {
    cache = new globalThis.Map()
    ;(info as any)[goTypeMatchCacheKey] = cache
  }
  const cached = cache.get(goType)
  if (cached !== undefined && cached >> 1 === typeRegistryGeneration) {
    return (cached & 1) === 1
  }
  const ok = compareTypeStringWithTypeInfo(goType, info)
  cache.set(goType, (typeRegistryGeneration << 1) | (ok ? 1 : 0))
  return ok
}

// goTypeMatchCacheKey holds the cache of goTypeMatchesTypeInfo results on a
// type info, keyed by the Go type string, with the type registry generation
// in which each was computed.
export const goTypeMatchCacheKey = Symbol('goTypeMatchCache')

export interface TypeInfoComparisonState {
  seenPairs: Set<string>
  objectIDs: WeakMap<object, number>
  nextObjectID: number
}

export function newTypeInfoComparisonState(): TypeInfoComparisonState {
  return {
    seenPairs: new Set(),
    objectIDs: new WeakMap(),
    nextObjectID: 0,
  }
}

export function typeInfoComparisonID(
  raw: string | TypeInfo,
  normalized: TypeInfo,
  state: TypeInfoComparisonState,
): string {
  const runtimeName = typeInfoRuntimeName(normalized)
  if (runtimeName !== undefined) {
    return `${normalized.kind}:${runtimeName}`
  }
  if (typeof raw === 'string') {
    return `string:${raw}`
  }
  const existing = state.objectIDs.get(raw)
  if (existing !== undefined) {
    return `object:${existing}`
  }
  const id = state.nextObjectID
  state.nextObjectID += 1
  state.objectIDs.set(raw, id)
  return `object:${id}`
}

export function compareOptionalTypeInfo(
  type1: string | TypeInfo | undefined,
  type2: string | TypeInfo | undefined,
  state: TypeInfoComparisonState,
): boolean {
  if (type1 === undefined && type2 === undefined) return true
  if (type1 === undefined || type2 === undefined) return false
  return areTypeInfosIdenticalWithSeen(type1, type2, state)
}

export function areFuncParamOrResultArraysIdentical(
  arr1?: (string | TypeInfo)[],
  arr2?: (string | TypeInfo)[],
  state = newTypeInfoComparisonState(),
): boolean {
  if (arr1 === undefined && arr2 === undefined) return true
  if (arr1 === undefined || arr2 === undefined) return false
  if (arr1.length !== arr2.length) return false
  for (let i = 0; i < arr1.length; i++) {
    if (!areTypeInfosIdenticalWithSeen(arr1[i], arr2[i], state)) {
      return false
    }
  }
  return true
}

export function areFuncSignaturesIdentical(
  func1: FunctionTypeInfo,
  func2: FunctionTypeInfo,
  state = newTypeInfoComparisonState(),
): boolean {
  if ((func1.isVariadic || false) !== (func2.isVariadic || false)) {
    return false
  }
  return (
    areFuncParamOrResultArraysIdentical(func1.params, func2.params, state) &&
    areFuncParamOrResultArraysIdentical(func1.results, func2.results, state)
  )
}

export function areTypeInfosIdentical(
  type1InfoOrName: string | TypeInfo,
  type2InfoOrName: string | TypeInfo,
): boolean {
  const simple = simpleTypeInfosIdentical(type1InfoOrName, type2InfoOrName)
  if (simple !== undefined) {
    return simple
  }
  return areTypeInfosIdenticalWithSeen(
    type1InfoOrName,
    type2InfoOrName,
    newTypeInfoComparisonState(),
  )
}

// simpleTypeInfosIdentical reports whether two type infos are trivially
// identical or not, or undefined if that takes the full comparison. They are
// identical when they have the same name, are the same basic type, or are
// pointers or slices to the same named element type, and not identical when
// two descriptors differ in their kind or name, as the full comparison finds.
// Generated code makes a new type info at each use, so these common cases are
// worth checking first.
export function simpleTypeInfosIdentical(
  t1: string | TypeInfo,
  t2: string | TypeInfo,
): boolean | undefined {
  // The same object or name is the same type. A name is resolved as the
  // full comparison resolves it, to its registered type, or else to a basic
  // type of that name, which it then compares in the same way.
  if (t1 === t2) {
    return true
  }
  if (typeof t1 === 'string') {
    t1 = normalizeTypeInfo(t1)
  }
  if (typeof t2 === 'string') {
    t2 = normalizeTypeInfo(t2)
  }
  if (t1 === t2) {
    return true
  }

  // A different kind or name is a different type.
  if (
    t1.kind !== t2.kind ||
    t1.name !== t2.name ||
    (t1.typeName ?? '') !== (t2.typeName ?? '')
  ) {
    return false
  }

  // Only a basic type or an element named by a string is decided here. Two
  // element names are decided by the types registered under them, so that
  // asserting a pointer to one named type against another, as go/types does
  // in Unalias for every type, takes no full comparison.
  switch (t1.kind) {
    case TypeKind.Basic:
      return t1.name !== undefined ? true : undefined
    case TypeKind.Pointer:
    case TypeKind.Slice: {
      const e1 = (t1 as PointerTypeInfo | SliceTypeInfo).elemType
      const e2 = (t2 as PointerTypeInfo | SliceTypeInfo).elemType
      if (typeof e1 !== 'string' || typeof e2 !== 'string') {
        return undefined
      }
      if (e1 === e2) {
        return true
      }
      return simpleTypeInfosIdentical(
        normalizeTypeInfo(e1),
        normalizeTypeInfo(e2),
      )
    }
  }
  return undefined
}

export function areTypeInfosIdenticalWithSeen(
  type1InfoOrName: string | TypeInfo,
  type2InfoOrName: string | TypeInfo,
  state: TypeInfoComparisonState,
): boolean {
  const t1Norm = normalizeTypeInfo(type1InfoOrName)
  const t2Norm = normalizeTypeInfo(type2InfoOrName)

  if (t1Norm === t2Norm) return true
  if (t1Norm.kind !== t2Norm.kind) return false

  if ((t1Norm.typeName ?? '') !== (t2Norm.typeName ?? '')) return false
  if (t1Norm.name !== t2Norm.name) return false

  if (
    t1Norm.name !== undefined &&
    (t1Norm.kind === TypeKind.Basic ||
      t1Norm.kind === TypeKind.Struct ||
      t1Norm.kind === TypeKind.Interface)
  ) {
    return true
  }

  const pairKey = `${typeInfoComparisonID(
    type1InfoOrName,
    t1Norm,
    state,
  )}|${typeInfoComparisonID(type2InfoOrName, t2Norm, state)}`
  if (state.seenPairs.has(pairKey)) {
    return true
  }
  state.seenPairs.add(pairKey)

  switch (t1Norm.kind) {
    case TypeKind.Basic:
      return true
    case TypeKind.Pointer:
      return compareOptionalTypeInfo(
        (t1Norm as PointerTypeInfo).elemType,
        (t2Norm as PointerTypeInfo).elemType,
        state,
      )
    case TypeKind.Slice:
      return compareOptionalTypeInfo(
        (t1Norm as SliceTypeInfo).elemType,
        (t2Norm as SliceTypeInfo).elemType,
        state,
      )
    case TypeKind.Array:
      return (
        (t1Norm as ArrayTypeInfo).length === (t2Norm as ArrayTypeInfo).length &&
        compareOptionalTypeInfo(
          (t1Norm as ArrayTypeInfo).elemType,
          (t2Norm as ArrayTypeInfo).elemType,
          state,
        )
      )
    case TypeKind.Map:
      return (
        compareOptionalTypeInfo(
          (t1Norm as MapTypeInfo).keyType,
          (t2Norm as MapTypeInfo).keyType,
          state,
        ) &&
        compareOptionalTypeInfo(
          (t1Norm as MapTypeInfo).elemType,
          (t2Norm as MapTypeInfo).elemType,
          state,
        )
      )
    case TypeKind.Channel:
      return (
        ((t1Norm as ChannelTypeInfo).direction || 'both') ===
          ((t2Norm as ChannelTypeInfo).direction || 'both') &&
        compareOptionalTypeInfo(
          (t1Norm as ChannelTypeInfo).elemType,
          (t2Norm as ChannelTypeInfo).elemType,
          state,
        )
      )
    case TypeKind.Function:
      return areFuncSignaturesIdentical(
        t1Norm as FunctionTypeInfo,
        t2Norm as FunctionTypeInfo,
        state,
      )
    case TypeKind.Struct:
      if (t2Norm.kind !== TypeKind.Struct) {
        return false
      }
      return areStructTypeInfosIdentical(t1Norm, t2Norm, state)
    case TypeKind.Interface:
      if (t2Norm.kind !== TypeKind.Interface) {
        return false
      }
      return areInterfaceTypeInfosIdentical(t1Norm, t2Norm, state)
    default:
      return false
  }
}

// basicTypeAliases maps each name of a predeclared basic type to its type. A
// basic type info of another name is a named type that is not registered.
const basicTypeAliases = new Map<string, string>([
  ...[
    'bool int int8 int16 int32 int64 uint uint8 uint16 uint32 uint64 uintptr',
    'float32 float64 complex64 complex128 string',
  ].flatMap((names) =>
    names.split(' ').map((name): [string, string] => [name, name]),
  ),
  ['byte', 'uint8'],
  ['rune', 'int32'],
])

// typesCertainlyDiffer reports whether two types cannot be the same Go type.
// Unlike areTypeInfosIdentical, it allows for descriptors that are not exact:
// the class of a generic type describes a type parameter as an empty
// interface, a type that is not registered is known by its name alone, and
// override packages describe some types loosely, such as every number as
// "number". Such a type may be any type. seen holds the pairs of types whose
// comparison has begun, which end the comparison of recursive types.
export function typesCertainlyDiffer(
  a: string | TypeInfo | undefined,
  b: string | TypeInfo | undefined,
  seen?: WeakMap<TypeInfo, Set<TypeInfo>>,
): boolean {
  // The same or a missing descriptor tells no difference, nor does an
  // interface without methods.
  if (a === b || a === undefined || b === undefined) {
    return false
  }
  const t1 = normalizeTypeInfo(a)
  const t2 = normalizeTypeInfo(b)
  if (t1 === t2 || isInexactTypeInfo(t1) || isInexactTypeInfo(t2)) {
    return false
  }
  if (t1.kind !== t2.kind || declaredName(t1) !== declaredName(t2)) {
    return true
  }
  if (t1.kind === TypeKind.Basic) {
    return basicTypeAliases.get(t1.name!) !== basicTypeAliases.get(t2.name!)
  }

  // A pair met again differs only where its first comparison finds it to.
  seen ??= new WeakMap()
  let others = seen.get(t1)
  if (others === undefined) {
    others = new Set()
    seen.set(t1, others)
  }
  if (others.has(t2)) {
    return false
  }
  others.add(t2)

  // Types of one kind and name differ in what they are made of.
  switch (t1.kind) {
    case TypeKind.Array:
      return (
        t1.length !== (t2 as ArrayTypeInfo).length ||
        typesCertainlyDiffer(t1.elemType, (t2 as ArrayTypeInfo).elemType, seen)
      )
    case TypeKind.Pointer:
    case TypeKind.Slice:
      return typesCertainlyDiffer(
        t1.elemType,
        (t2 as SliceTypeInfo).elemType,
        seen,
      )
    case TypeKind.Map:
      return (
        typesCertainlyDiffer(t1.keyType, (t2 as MapTypeInfo).keyType, seen) ||
        typesCertainlyDiffer(t1.elemType, (t2 as MapTypeInfo).elemType, seen)
      )
    case TypeKind.Channel:
      return (
        (t1.direction ?? 'both') !==
          ((t2 as ChannelTypeInfo).direction ?? 'both') ||
        typesCertainlyDiffer(
          t1.elemType,
          (t2 as ChannelTypeInfo).elemType,
          seen,
        )
      )
    case TypeKind.Function: {
      const other = t2 as FunctionTypeInfo
      return (
        Boolean(t1.isVariadic) !== Boolean(other.isVariadic) ||
        typeListsCertainlyDiffer(t1.params, other.params, seen) ||
        typeListsCertainlyDiffer(t1.results, other.results, seen)
      )
    }
    case TypeKind.Struct:
      return false
    case TypeKind.Interface: {
      const methods = (t2 as InterfaceTypeInfo).methods
      return (
        t1.methods.length !== methods.length ||
        t1.methods.some((method) => {
          const other = methods.find(({ name }) => name === method.name)
          return (
            other === undefined ||
            signaturesCertainlyDiffer(method, other, seen)
          )
        })
      )
    }
  }
}

// signaturesCertainlyDiffer reports whether two method signatures cannot be
// the same (see typesCertainlyDiffer).
export function signaturesCertainlyDiffer(
  a: MethodSignature,
  b: MethodSignature,
  seen?: WeakMap<TypeInfo, Set<TypeInfo>>,
): boolean {
  const types = (args: MethodArg[]) => args.map((arg) => arg.type)
  return (
    Boolean(a.variadic) !== Boolean(b.variadic) ||
    typeListsCertainlyDiffer(types(a.args), types(b.args), seen) ||
    typeListsCertainlyDiffer(types(a.returns), types(b.returns), seen)
  )
}

function typeListsCertainlyDiffer(
  a: (string | TypeInfo)[] = [],
  b: (string | TypeInfo)[] = [],
  seen?: WeakMap<TypeInfo, Set<TypeInfo>>,
): boolean {
  return (
    a.length !== b.length ||
    a.some((type, i) => typesCertainlyDiffer(type, b[i], seen))
  )
}

// declaredName returns the name that info was declared with, or undefined for
// a type literal. The name of a basic type info is that of its basic type.
function declaredName(info: TypeInfo): string | undefined {
  return info.kind === TypeKind.Basic ?
      info.typeName
    : (info.typeName ?? info.name)
}

// isInexactTypeInfo reports whether info may stand for any type (see
// typesCertainlyDiffer).
function isInexactTypeInfo(info: TypeInfo): boolean {
  if (info.kind === TypeKind.Basic) {
    return !basicTypeAliases.has(info.name ?? '')
  }
  return (
    info.partial === true ||
    (info.kind === TypeKind.Interface && !info.methods?.length)
  )
}

export function areStructTypeInfosIdentical(
  struct1: StructTypeInfo,
  struct2: StructTypeInfo,
  state: TypeInfoComparisonState,
): boolean {
  const fields1 = struct1.fields
  const fields2 = struct2.fields
  if (fields1.length !== fields2.length) {
    return false
  }
  for (let i = 0; i < fields1.length; i++) {
    const field1 = fields1[i]
    const field2 = fields2[i]
    if (
      field2 === undefined ||
      field1.name !== field2.name ||
      (field1.pkgPath ?? '') !== (field2.pkgPath ?? '') ||
      (field1.tag ?? '') !== (field2.tag ?? '') ||
      (field1.anonymous ?? false) !== (field2.anonymous ?? false) ||
      !areTypeInfosIdenticalWithSeen(field1.type, field2.type, state)
    ) {
      return false
    }
  }
  return true
}

export function areInterfaceTypeInfosIdentical(
  interface1: InterfaceTypeInfo,
  interface2: InterfaceTypeInfo,
  state: TypeInfoComparisonState,
): boolean {
  const raw1 = interface1.methods
  const raw2 = interface2.methods
  if (raw1.length !== raw2.length) {
    return false
  }
  if (raw1.length === 0) {
    return true
  }
  const methods1 = sortedMethodSignatures(raw1)
  const methods2 = sortedMethodSignatures(raw2)
  for (let i = 0; i < methods1.length; i++) {
    const method1 = methods1[i]
    const method2 = methods2[i]
    if (
      method2 === undefined ||
      method1.name !== method2.name ||
      !areMethodArgArraysIdentical(method1.args, method2.args, state) ||
      !areMethodArgArraysIdentical(method1.returns, method2.returns, state)
    ) {
      return false
    }
  }
  return true
}

export function sortedMethodSignatures(
  methods: MethodSignature[] = [],
): MethodSignature[] {
  if (methods.length <= 1) {
    return methods
  }
  let sorted = true
  for (let i = 1; i < methods.length; i++) {
    if (methods[i - 1].name > methods[i].name) {
      sorted = false
      break
    }
  }
  if (sorted) {
    return methods
  }
  return [...methods].sort((left, right) =>
    left.name < right.name ? -1
    : left.name > right.name ? 1
    : 0,
  )
}

export function areMethodArgArraysIdentical(
  args1: MethodArg[],
  args2: MethodArg[],
  state: TypeInfoComparisonState,
): boolean {
  if (args1.length !== args2.length) {
    return false
  }
  for (let i = 0; i < args1.length; i++) {
    const arg1 = args1[i]
    const arg2 = args2[i]
    if (
      arg2 === undefined ||
      !areTypeInfosIdenticalWithSeen(arg1.type, arg2.type, state)
    ) {
      return false
    }
  }
  return true
}

/**
 * Validates that a map key matches the expected type info.
 *
 * @param key The key to validate
 * @param keyTypeInfo The normalized type info for the key
 * @returns True if the key matches the type info, false otherwise
 */
export function validateMapKey(key: any, keyTypeInfo: TypeInfo): boolean {
  if (keyTypeInfo.kind === TypeKind.Basic) {
    // For string keys
    if (keyTypeInfo.name === 'string') {
      return typeof key === 'string'
    } else if (
      keyTypeInfo.name === 'int' ||
      keyTypeInfo.name === 'float64' ||
      keyTypeInfo.name === 'number'
    ) {
      if (typeof key === 'string') {
        return /^-?\d+(\.\d+)?$/.test(key)
      } else {
        return typeof key === 'number'
      }
    }
  }
  return false
}

/**
 * Compares a Go type string (from typedNil) with a TypeInfo object.
 * Used to check if a typed nil pointer matches a type assertion target.
 *
 * @param typeStr The Go type string (e.g., "*struct{Name string}")
 * @param typeInfo The normalized TypeInfo to compare against
 * @returns True if the types match, false otherwise
 */
export function compareTypeStringWithTypeInfo(
  typeStr: string,
  typeInfo: string | TypeInfo,
): boolean {
  const normalized = normalizeTypeInfo(typeInfo)
  const runtimeName = typeInfoRuntimeName(normalized)
  if (runtimeName !== undefined && typeStr === runtimeName) {
    return true
  }

  // For pointer types, strip the leading * and compare element types
  if (isPointerTypeInfo(normalized)) {
    if (!typeStr.startsWith('*')) {
      return false
    }
    const elemStr = typeStr.slice(1)
    const elemType = normalized.elemType
    if (!elemType) {
      return false
    }

    // Handle struct types
    if (elemStr.startsWith('struct{')) {
      const elemTypeInfo = normalizeTypeInfo(elemType)
      if (!isStructTypeInfo(elemTypeInfo)) {
        return false
      }

      // For anonymous structs, compare the type string representation
      // Extract field definitions from the string
      const fieldsMatch = elemStr.match(/^struct{(.+)}$/)
      if (!fieldsMatch) {
        return false
      }

      const fieldStr = fieldsMatch[1]
      // Parse fields like "Name string" or "X int; Y string"
      const fieldParts = fieldStr.split(';').map((s) => s.trim())
      const parsedFields: Record<string, string> = {}

      for (const part of fieldParts) {
        // Handle "Name string" format
        const match = part.match(/^(\w+)\s+(.+)$/)
        if (match) {
          const [, fieldName, fieldType] = match
          parsedFields[fieldName] = fieldType.trim()
        }
      }

      // Compare fields
      const typeInfoFields = elemTypeInfo.fields || []
      const typeInfoFieldNames = typeInfoFields.map((field) => field.name)
      const parsedFieldNames = Object.keys(parsedFields)

      if (typeInfoFieldNames.length !== parsedFieldNames.length) {
        return false
      }

      // Check if all field names match and types are compatible
      for (const field of typeInfoFields) {
        const fieldName = field.name
        if (!(fieldName in parsedFields)) {
          return false
        }

        const typeInfoFieldType = normalizeTypeInfo(field.type)
        const parsedFieldType = parsedFields[fieldName]

        // Compare basic types
        if (isBasicTypeInfo(typeInfoFieldType)) {
          const expectedTypeName = typeInfoFieldType.name || ''
          // Map Go types to TypeScript/runtime types
          if (expectedTypeName === 'string' && parsedFieldType === 'string') {
            continue
          }
          if (
            (expectedTypeName === 'int' || expectedTypeName === 'number') &&
            (parsedFieldType === 'int' || parsedFieldType === 'number')
          ) {
            continue
          }
          return false
        }
      }

      return true
    }

    // Handle named types
    if (typeof elemType === 'string') {
      return elemStr === elemType
    }
    return compareTypeStringWithTypeInfo(elemStr, elemType)
  }

  if (isSliceTypeInfo(normalized)) {
    if (!typeStr.startsWith('[]') || !normalized.elemType) {
      return false
    }
    return compareTypeStringWithTypeInfo(typeStr.slice(2), normalized.elemType)
  }

  if (isArrayTypeInfo(normalized)) {
    const match = typeStr.match(/^\[(\d+)\](.+)$/)
    if (!match || !normalized.elemType) {
      return false
    }
    return (
      Number(match[1]) === normalized.length &&
      compareTypeStringWithTypeInfo(match[2], normalized.elemType)
    )
  }

  if (isBasicTypeInfo(normalized)) {
    const name = typeInfoRuntimeName(normalized)
    if (name === undefined) {
      return false
    }
    if (typeStr === name) {
      return true
    }
    if (name === 'uint8' && typeStr === 'byte') {
      return true
    }
    if (name === 'int32' && typeStr === 'rune') {
      return true
    }
    return (
      name === 'int' &&
      [
        'byte',
        'rune',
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
      ].includes(typeStr)
    )
  }

  return false
}

/** TypedNilValue carries a nilable Go value's dynamic type metadata. */
export type TypedNilValue = {
  __goType: string
  __isTypedNil: true
  __goTypeInfo?: TypeInfo | string
} & Record<string, unknown>

/** isTypedNilValue reports whether a value carries the typed-nil marker. */
export function isTypedNilValue(value: unknown): value is TypedNilValue {
  return (
    typeof value === 'object' &&
    value !== null &&
    '__isTypedNil' in value &&
    value.__isTypedNil === true &&
    '__goType' in value &&
    typeof value.__goType === 'string'
  )
}

// holdsNil reports whether value, which carries its Go type in an interface,
// holds a nil of that type. The nil is either a typed nil or a box of a named
// type or of its pointer that holds null, and Go tells no difference.
export function holdsNil(value: object): boolean {
  const carrier = value as { __isTypedNil?: unknown; __goValue?: unknown }
  return carrier.__isTypedNil === true || carrier.__goValue === null
}

/**
 * typedNil creates a typed nil value for interface and reflection operations.
 *
 * @param typeName The full Go type name.
 * @param typeInfo The structured dynamic type descriptor, when available.
 * @returns A typed nil marker that preserves dynamic type identity.
 */
export function typedNil(
  typeName: string,
  typeInfo?: TypeInfo | string,
): TypedNilValue {
  // A null prototype keeps Go method names separate from JavaScript built-ins.
  const value = Object.create(null) as TypedNilValue
  value.__goType = typeName
  value.__isTypedNil = true
  if (typeInfo !== undefined) {
    Object.defineProperty(value, '__goTypeInfo', {
      value: typeInfo,
      writable: true,
      configurable: true,
    })
  }
  return value
}

// NamedValueMethods holds the method implementations and signatures of a
// named non-struct type, or a pointer to one, for boxing its values.
export interface NamedValueMethods {
  methods: Record<string, (receiver: any, ...args: any[]) => any>
  signatures: MethodSignature[]
}

// namedValueBoxMarker marks a prototype of named value boxes, whose methods
// make up their Go method surface.
export const namedValueBoxMarker = Symbol('namedValueBox')

// genericInstanceKey is the property of an instance of a generic struct type
// that describes the methods of its instantiated type. The methods of a
// generic type take its type arguments, which compiled calls pass, but which
// reflect, calling the methods of a value it was given, cannot know.
export const genericInstanceKey = Symbol('genericInstance')

// GenericInstanceMethods returns the method table of a pointer to an
// instantiated generic struct type, as namedValueInterfaceValue takes it, and
// the signatures of its methods, marking those only in the pointer's method
// set. A table that does not depend on type parameters is created once.
export type GenericInstanceMethods = () => [
  Record<string, (receiver: any, ...args: any[]) => any>,
  MethodSignature[],
]

// GenericInstanceMethodSets are the method sets of an instantiated generic
// struct type, for boxing a pointer to it or a value of it.
export interface GenericInstanceMethodSets {
  pointer: NamedValueMethods
  value: NamedValueMethods
}

// genericInstanceMethodSets holds the method sets made from each method
// description, so that each box of an instance shares them.
const genericInstanceMethodSets = new WeakMap<
  GenericInstanceMethods,
  GenericInstanceMethodSets
>()

// genericInstanceMethods returns the method sets of the instantiated generic
// struct type of value, or undefined if value is not an instance of a generic
// struct type marked by genericInstance.
export function genericInstanceMethods(
  value: unknown,
): GenericInstanceMethodSets | undefined {
  // Only a marked instance has them.
  if (value === null || typeof value !== 'object') {
    return undefined
  }
  const describe = (value as any)[genericInstanceKey] as
    | GenericInstanceMethods
    | undefined
  if (describe === undefined) {
    return undefined
  }

  // The method sets of a description are made once.
  let sets = genericInstanceMethodSets.get(describe)
  if (sets === undefined) {
    const [methods, signatures] = describe()
    sets = {
      pointer: { methods, signatures },
      value: valueMethodSet(methods, signatures),
    }
    genericInstanceMethodSets.set(describe, sets)
  }
  return sets
}

// valueMethodSet returns the methods of methods and signatures, a pointer
// type's method set, that are in the method set of the type it points to.
function valueMethodSet(
  methods: Record<string, (receiver: any, ...args: any[]) => any>,
  signatures: MethodSignature[],
): NamedValueMethods {
  // Methods that only a pointer has are left out.
  const valueMethods: Record<string, (receiver: any, ...args: any[]) => any> =
    {}
  const valueSignatures = signatures.filter((sig) => !sig.pointerReceiver)
  for (const sig of valueSignatures) {
    if (methods[sig.name] !== undefined) {
      valueMethods[sig.name] = methods[sig.name]
    }
  }
  return { methods: valueMethods, signatures: valueSignatures }
}
