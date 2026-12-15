import { pointerAddress, varRef, type VarRef } from './varRef.js'
import { runtimePanic } from './panic.js'
import {
  TypeKind,
  isFunctionTypeInfo,
  isInterfaceTypeInfo,
  isStructTypeInfo,
  normalizeTypeInfo,
  pointerType,
  registerStructType,
  resolveTypeInfo,
  typeRegistry,
  typedNil,
  typedSliceHintOfBasic,
  type FunctionTypeInfo,
  type MethodSignature,
  type StructFieldInfo,
  type StructTypeInfo,
  type TypeInfo,
} from './type/type-registry.js'
import {
  isMarkedAsStructValue,
  isPrimitiveValue,
  markPointerAlias,
  structValueMarker,
} from './type/type-match.js'
export {
  TypeKind,
  areTypeInfosIdentical,
  arrayType,
  basicType,
  channelType,
  errorInterfaceType,
  getTypeByName,
  goSliceMarker,
  goTypeString,
  isArrayTypeInfo,
  isBasicTypeInfo,
  isChannelTypeInfo,
  isFunctionTypeInfo,
  isInterfaceTypeInfo,
  isMapTypeInfo,
  isPointerTypeInfo,
  isSliceTypeInfo,
  isStructFieldInfo,
  isStructTypeInfo,
  isTypeInfoComparable,
  isTypedNilValue,
  isTypedSlice,
  mapType,
  methodSignature,
  overrideTypeMethods,
  pointerType,
  promotedMethod,
  registerInterfaceType,
  registerNamedType,
  registerStructType,
  registerTypePackagePath,
  resolveTypeInfo,
  sliceType,
  structField,
  typePackagePath,
  typeRegistryVersion,
  typedNil,
  typedSliceConstructors,
  typedSliceHintNames,
  typedSliceHintOfBasic,
} from './type/type-registry.js'
export type {
  ArrayTypeInfo,
  BaseTypeInfo,
  BasicTypeInfo,
  ChannelTypeInfo,
  Comparable,
  FunctionTypeInfo,
  InterfaceTypeInfo,
  MapTypeInfo,
  MethodArg,
  MethodParameter,
  MethodSignature,
  PointerTypeInfo,
  SliceTypeInfo,
  StructFieldInfo,
  StructTypeInfo,
  TypeAssertResult,
  TypeInfo,
  TypedNilValue,
  TypedSlice,
  TypedSliceConstructor,
} from './type/type-registry.js'
export {
  anonymousStructValue,
  arrayValue,
  arrayValueTypeInfo,
  canonicalPointerIdentity,
  cloneArrayValue,
  cloneStructValue,
  copyElement,
  generatedStructClass,
  is,
  isArrayValue,
  isMarkedAsStructValue,
  isStructObject,
  markAsStructValue,
  markPointerAlias,
  mustTypeAssert,
  namedStructConversion,
  ownKeys,
  pointerAliasesMade,
  pointerEqual,
  pointerIdentityEqual,
  structFieldRuntimeKey,
  structValueMarker,
  structValueTypeInfo,
  typeAssert,
  typeAssertTuple,
  typeSwitch,
  typeSwitchCase,
  typeSwitchSite,
  unsafePointerCast,
  withUnwrapSignature,
} from './type/type-match.js'
export type {
  TypeSwitchCase,
  TypeSwitchSite,
} from './type/type-match.js'




/**
 * typeInfoGoString returns the Go type string of info, such as *main.T or
 * []main.T, or undefined for a type it cannot spell, such as an unnamed
 * struct, interface or function type.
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
    case TypeKind.Pointer:
      return prefixTypeString('*', info.elemType)
    case TypeKind.Slice:
      return prefixTypeString('[]', info.elemType)
    case TypeKind.Array:
      return prefixTypeString(`[${info.length}]`, info.elemType)
    case TypeKind.Channel:
      return prefixTypeString('chan ', info.elemType)
    case TypeKind.Map: {
      const key = typeInfoGoString(info.keyType)
      return key === undefined ? undefined : (
          prefixTypeString(`map[${key}]`, info.elemType)
        )
    }
    case TypeKind.Function:
      return functionTypeString(info)
    case TypeKind.Interface:
      return info.methods.length === 0 ? 'interface {}' : undefined
  }
  return undefined
}

// functionTypeString returns the Go type string of the function type info,
// such as func(int, ...string) (bool, error), or undefined if one of its
// types cannot be spelled.
function functionTypeString(info: FunctionTypeInfo): string | undefined {
  const params = (info.params ?? []).map(typeInfoGoString)
  const results = (info.results ?? []).map(typeInfoGoString)
  if ([...params, ...results].some((t) => t === undefined)) {
    return undefined
  }

  // The last parameter of a variadic function is spelled ...T, not []T.
  const last = params.length - 1
  if (info.isVariadic && last >= 0 && params[last]!.startsWith('[]')) {
    params[last] = '...' + params[last]!.substring(2)
  }
  const text = 'func(' + params.join(', ') + ')'
  if (results.length === 0) {
    return text
  }
  if (results.length === 1) {
    return text + ' ' + results[0]
  }
  return text + ' (' + results.join(', ') + ')'
}

// dynamicTypeName returns the Go type string of info as the dynamic type of
// a value, or undefined when info is an interface type, whose values have
// dynamic types of their own, or cannot be spelled.
function dynamicTypeName(
  info: string | TypeInfo | undefined,
): string | undefined {
  const resolved = info === undefined ? undefined : resolveTypeInfo(info)
  if (resolved === undefined || resolved.kind === TypeKind.Interface) {
    return undefined
  }
  return typeInfoGoString(info)
}

// prefixTypeString returns the Go type string of elem after prefix, or
// undefined if elem cannot be spelled.
function prefixTypeString(
  prefix: string,
  elem: string | TypeInfo | undefined,
): string | undefined {
  const text = typeInfoGoString(elem)
  return text === undefined ? undefined : prefix + text
}

/**
 * genericInterfaceValue converts a value whose static type contains type
 * parameters to an interface, naming its dynamic type by the instantiated
 * type info, which the compiler resolves from the type arguments at run
 * time, rather than by the static type name, which names the type
 * parameters.
 */
export function genericInterfaceValue<T = any>(
  value: unknown,
  staticName: string,
  typeInfo?: TypeInfo | string,
): T {
  return interfaceValue<T>(
    value,
    dynamicTypeName(typeInfo) ?? staticName,
    typeInfo,
  )
}

// structBoxClass keys, on the prototype of a struct class, the class of the
// boxes of its values (see structValueBox), or null if it has none.
const structBoxClass = Symbol('structBoxClass')

// StructBoxClass constructs the zero box of a struct class.
type StructBoxClass = new () => { __goscriptAssign(source: object): object }

// structValueBox returns a copy of a struct value, an instance of the class
// of value, made as the box of the value in an interface with the dynamic
// type typeName: an instance of a subclass whose prototype holds the type
// name and info that interfaceValue would define on the value, which it
// does much faster. Go copies a value into an interface, so the box need
// not be the value itself. It returns undefined for a value that is not of
// the struct class registered as typeName, or of a class that has nested
// struct or array fields, which the zero box would allocate, or no
// __goscriptAssign method to copy the fields.
function structValueBox(value: object, typeName: string): object | undefined {
  // The box class of the value's class is made once.
  const proto = Object.getPrototypeOf(value) as Record<PropertyKey, unknown>
  let boxClass =
    Object.prototype.hasOwnProperty.call(proto, structBoxClass) ?
      (proto[structBoxClass] as StructBoxClass | null)
    : undefined
  if (boxClass === undefined) {
    boxClass = makeStructBoxClass(proto)
    Object.defineProperty(proto, structBoxClass, {
      value: boxClass,
      configurable: true,
    })
  }

  // The box is a zero box of the class, marked as a value and assigned the
  // fields of value.
  if (boxClass === null || (boxClass as any).prototype.__goType !== typeName) {
    return undefined
  }
  const box = new boxClass()
  ;(box as any)[structValueMarker] = true
  box.__goscriptAssign(value)
  return box
}

// makeStructBoxClass returns the box class of the struct class with the
// given prototype (see structValueBox), or null if it can have none.
function makeStructBoxClass(
  proto: Record<PropertyKey, unknown>,
): StructBoxClass | null {
  // The class is a registered struct class, whose fields are neither
  // structs nor arrays, with a method to assign its fields.
  const ctor = proto.constructor as
    | (StructBoxClass & { __typeInfo?: TypeInfo | string })
    | undefined
  const info = resolveTypeInfo(ctor?.__typeInfo)
  if (
    ctor === undefined ||
    ctor.prototype !== proto ||
    info === undefined ||
    !isStructTypeInfo(info) ||
    info.name === undefined ||
    typeof proto.__goscriptAssign !== 'function' ||
    !info.fields.every((field) => isFlatStructFieldType(field.type))
  ) {
    return null
  }

  // The box class is a subclass that reports the class as its constructor
  // and holds the type of its boxes.
  const boxClass = class extends ctor {}
  for (const [key, value] of [
    ['constructor', ctor],
    ['__goType', info.name],
    ['__goTypeInfo', info.name],
  ] as const) {
    Object.defineProperty(boxClass.prototype, key, {
      value,
      writable: true,
      configurable: true,
    })
  }
  return boxClass
}

// isFlatStructFieldType reports whether a field of the given type is set by
// assignment alone: it is of a known kind other than a struct or an array.
function isFlatStructFieldType(type: TypeInfo | string): boolean {
  const kind = resolveTypeInfo(type)?.kind
  return (
    kind !== undefined && kind !== TypeKind.Struct && kind !== TypeKind.Array
  )
}

/**
 * structInterfaceValue converts a struct value that the compiler has copied
 * to an interface, as interfaceValue does, except that a value of a class
 * with a box class (see structValueBox), boxed as the type the class is
 * registered as, is copied into a box instead of having its type defined on
 * it.
 */
export function structInterfaceValue<T = any>(
  value: unknown,
  typeName: string,
  typeInfo?: TypeInfo | string,
): T {
  // Only a struct value boxed as its own registered type takes a box.
  if (
    typeInfo === typeName &&
    typeof value === 'object' &&
    value !== null &&
    (value as any)[structValueMarker] === true &&
    (value as any).__goType !== typeName
  ) {
    const box = structValueBox(value, typeName)
    if (box !== undefined) {
      return box as T
    }
  }
  return interfaceValue<T>(value, typeName, typeInfo)
}

export function interfaceValue<T = any>(
  value: unknown,
  typeName: string,
  typeInfo?: TypeInfo | string,
): T {
  if (value !== null && value !== undefined) {
    if (typeof value === 'function' && typeof typeInfo === 'object') {
      if (typeInfo.kind === TypeKind.Function) {
        return typedFunction(value as GoFunction, typeName, typeInfo) as T
      }
    }
    // A value already boxed as this type keeps its type info, which describes
    // the same type, so that boxing it again does not redefine its properties.
    if (
      typeof value === 'object' &&
      ((value as any).__goType !== typeName ||
        (typeInfo !== undefined && (value as any).__goTypeInfo === undefined))
    ) {
      Object.defineProperty(value, '__goType', {
        value: typeName,
        writable: true,
        configurable: true,
      })
      if (typeInfo !== undefined) {
        Object.defineProperty(value, '__goTypeInfo', {
          value: typeInfo,
          writable: true,
          configurable: true,
        })
      }
    }
    return value as T
  }

  const nilValue = typedNil(typeName, typeInfo)
  if (!typeName.startsWith('*')) {
    return nilValue as T
  }

  const dynamicType = typeRegistry.get(typeName.slice(1))
  if (!dynamicType || !isStructTypeInfo(dynamicType) || !dynamicType.ctor) {
    return nilValue as T
  }

  const prototype = dynamicType.ctor.prototype as Record<string, unknown>
  for (const method of dynamicType.methods) {
    const implementation = prototype[method.name]
    if (typeof implementation !== 'function') {
      continue
    }
    const wrapper: InterfaceMethod = (...args: unknown[]) =>
      implementation.call(null, ...args)
    wrapper.__goscriptMethodSignature = method
    Object.defineProperty(nilValue, method.name, {
      value: wrapper,
      enumerable: true,
    })
  }
  return nilValue as T
}

type InterfaceMethod = ((...args: unknown[]) => unknown) & {
  __goscriptMethodWrapper?: boolean
  __goscriptMethodSignature?: MethodSignature
}

function isInterfaceMethod(value: unknown): value is InterfaceMethod {
  return typeof value === 'function'
}

export function callInterfaceMethod(
  receiver: unknown,
  methodName: string,
  genericArgs: GenericTypeArgs | undefined,
  ...args: unknown[]
): any {
  if (
    receiver === null ||
    receiver === undefined ||
    (typeof receiver !== 'object' && typeof receiver !== 'function')
  ) {
    runtimePanic(
      'runtime error: invalid memory address or nil pointer dereference',
    )
  }
  const methodValue = (receiver as Record<string, unknown>)[methodName]
  if (!isInterfaceMethod(methodValue)) {
    runtimePanic(`interface method ${methodName} is not callable`)
  }
  if (methodValue.__goscriptMethodWrapper === true) {
    return methodValue.call(receiver, genericArgs, ...args)
  }
  return methodValue.call(receiver, ...args)
}

export function basicInterfaceValue<T = any>(
  value: unknown,
  typeName: string,
  valueTypeName = typeName,
): T {
  // The type information of a basic type is made once.
  let typeInfo = basicBoxTypeInfos.get(valueTypeName)
  if (typeInfo === undefined) {
    typeInfo = { kind: TypeKind.Basic, name: valueTypeName }
    basicBoxTypeInfos.set(valueTypeName, typeInfo)
  }

  // The box has no methods, so its prototype is shared by all basic boxes.
  const box = Object.create(basicBoxPrototype)
  box.__goType = typeName
  box.__goValue = value
  box.__goTypeInfo = typeInfo
  return box as T
}

// basicBoxTypeInfos holds the type information of the boxes of basic values,
// such as numbers converted to an interface, by the name of their basic type.
const basicBoxTypeInfos = new Map<string, TypeInfo>()

// NamedValueMethods holds the method implementations and signatures of a
// named non-struct type, or a pointer to one, for boxing its values.
export interface NamedValueMethods {
  methods: Record<string, (receiver: any, ...args: any[]) => any>
  signatures: MethodSignature[]
}

const namedValueMethodRegistry = new Map<string, NamedValueMethods>()

/**
 * registerNamedValueType registers the method set of a named non-struct type
 * (or a pointer to one) under its Go type string, so that a value of the type
 * created at run time, as by reflect, can be boxed with its methods.
 */
export function registerNamedValueType(
  typeName: string,
  methods: NamedValueMethods['methods'],
  signatures: MethodSignature[],
): void {
  namedValueMethodRegistry.set(typeName, { methods, signatures })
}

/**
 * namedValueMethods returns the registered method set of the named
 * non-struct type (or pointer to one) with the given Go type string.
 */
export function namedValueMethods(
  typeName: string,
): NamedValueMethods | undefined {
  return namedValueMethodRegistry.get(typeName)
}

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

// genericInstance marks value, a new instance of a generic struct type, with
// the methods of its instantiated type, and returns it.
export function genericInstance<T>(
  value: T,
  methods: GenericInstanceMethods,
): T {
  ;(value as any)[genericInstanceKey] = methods
  return value
}

// copyGenericInstance gives target, a copy of source, the methods of the
// instantiated type of source, and returns it.
export function copyGenericInstance<T>(source: object, target: T): T {
  ;(target as any)[genericInstanceKey] = (source as any)[genericInstanceKey]
  return target
}

// genericStructType returns the type information of name, an instantiation
// of the generic struct type registered as baseName, with the given fields,
// whose types are those of its type arguments. The first use registers it
// under name with the constructor and methods of the generic type, so that
// reflect finds it by name as it finds other struct types.
export function genericStructType(
  baseName: string,
  name: string,
  fields: () => StructFieldInfo[],
): StructTypeInfo | string {
  // An instantiation that cannot be named is described by its generic type.
  if (name === baseName) {
    return baseName
  }

  // An instantiation is registered once.
  const registered = typeRegistry.get(name)
  if (registered !== undefined && isStructTypeInfo(registered)) {
    return registered
  }

  // It shares the constructor and methods of its generic type, if registered.
  const base = typeRegistry.get(baseName)
  if (base === undefined || !isStructTypeInfo(base) || !base.ctor) {
    return baseName
  }
  return registerStructType(
    name,
    base.zeroValue,
    () => base.methods,
    base.ctor,
    fields,
  )
}

// genericTypeName returns the name of the instantiation of the generic type
// baseName with type arguments of the given types, such as main.Pair[int,
// []main.Item], or baseName if one of them cannot be spelled.
export function genericTypeName(
  baseName: string,
  typeArgs: (TypeInfo | string)[],
): string {
  // The type arguments follow the name in brackets.
  const args: string[] = []
  for (const arg of typeArgs) {
    const text = typeArgGoString(arg)
    if (text === undefined) {
      return baseName
    }
    args.push(text)
  }
  return baseName + '[' + args.join(',') + ']'
}

// typeArgGoString returns the Go type string of info, a type argument, as
// the compiler spells the type arguments of an instantiation it names, or
// undefined for a type it leaves unnamed: an unnamed interface, struct or
// function type, or a channel type.
function typeArgGoString(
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
    case TypeKind.Pointer:
      return prefixTypeArgString('*', info.elemType)
    case TypeKind.Slice:
      return prefixTypeArgString('[]', info.elemType)
    case TypeKind.Array:
      return prefixTypeArgString(`[${info.length}]`, info.elemType)
    case TypeKind.Map: {
      const key = typeArgGoString(info.keyType)
      return key === undefined ? undefined : (
          prefixTypeArgString(`map[${key}]`, info.elemType)
        )
    }
  }
  return undefined
}

// prefixTypeArgString returns the Go type string of elem after prefix, or
// undefined if elem cannot be spelled (see typeArgGoString).
function prefixTypeArgString(
  prefix: string,
  elem: string | TypeInfo | undefined,
): string | undefined {
  const text = typeArgGoString(elem)
  return text === undefined ? undefined : prefix + text
}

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

/**
 * typeParamPointerInterfaceValue converts a pointer to a value of a type
 * parameter to an interface value. When the type argument is a named
 * non-struct type with a registered method set, the pointer is boxed with the
 * method set of a pointer to the type argument, as the compiler cannot know it
 * statically. Otherwise, the pointer is converted as any other pointer.
 */
export function typeParamPointerInterfaceValue<T>(
  value: unknown,
  typeArg: GenericTypeDescriptor | undefined,
  typeName: string,
  typeInfo?: TypeInfo | string,
): T {
  const argInfo = typeArg?.type
  const argName = typeof argInfo === 'string' ? argInfo : argInfo?.typeName
  if (argInfo !== undefined && argName !== undefined) {
    const registered = namedValueMethods('*' + argName)
    if (registered !== undefined) {
      return namedValueInterfaceValue<T>(
        value,
        '*' + argName,
        registered.methods,
        pointerType(argInfo),
        registered.signatures,
      )
    }
  }
  return interfaceValue<T>(
    value,
    dynamicTypeName(typeInfo) ?? typeName,
    typeInfo,
  )
}

/** namedValueInterfaceValue boxes methods while preserving pointer identity. */
export function namedValueInterfaceValue<T>(
  value: unknown,
  typeName: string,
  methods: Record<string, (receiver: any, ...args: any[]) => any>,
  typeInfo?: TypeInfo | string,
  methodSignatures?: MethodSignature[],
): T {
  // A method table that is cached, as the compiler creates one per type,
  // has a shared prototype holding its method wrappers, so that boxing a
  // value only creates the box.
  const proto =
    methodSignatures !== undefined ? namedValueBoxPrototype(methods) : undefined
  const boxed: any =
    proto !== undefined ?
      Object.create(proto)
    : {
        valueOf: () => value,
        toString: () => String(value),
        [Symbol.toPrimitive]: () => value as any,
      }
  boxed.__goType = typeName
  boxed.__goValue = value
  boxed.__goTypeInfo = typeInfo

  // Uncached method tables keep their wrappers on the individual box.
  if (proto === undefined) {
    for (const entry of namedValueMethodEntries(
      methods,
      typeInfo,
      methodSignatures,
    )) {
      const method = entry.method
      const wrapper: any = (...args: any[]) => method(value, ...args)
      wrapper.__goscriptMethodWrapper = true
      if (entry.signature) {
        wrapper.__goscriptMethodSignature = entry.signature
      }
      boxed[entry.name] = wrapper
    }
  }

  // A pointer's interface box shares its identity, not merely its method table.
  if (typeName.startsWith('*') && typeof value === 'object' && value !== null)
    markPointerAlias(value, boxed)
  return boxed as T
}

// namedValueBoxPrototypes holds the prototype of the boxes of each cached
// method table, made the first time a value is boxed with it.
const namedValueBoxPrototypes = new WeakMap<object, object>()

// namedValueBoxMarker marks a prototype of named value boxes, whose methods
// make up their Go method surface.
export const namedValueBoxMarker = Symbol('namedValueBox')

// basicBoxPrototype is the prototype of the boxes made by basicInterfaceValue,
// which have no methods.
const basicBoxPrototype: object = {
  valueOf(this: { __goValue: unknown }) {
    return this.__goValue
  },
  toString(this: { __goValue: unknown }) {
    return String(this.__goValue)
  },
  [Symbol.toPrimitive](this: { __goValue: unknown }) {
    return this.__goValue
  },
  [namedValueBoxMarker]: true,
}

// namedValueBoxMethod returns the method of a box prototype that calls the
// method of entry with the boxed value. A method without parameters passes
// no arguments, which avoids spreading them on every call.
function namedValueBoxMethod(
  entry: NamedValueMethodEntry,
): (this: any, ...args: any[]) => any {
  const method = entry.method
  if (entry.signature !== undefined && entry.signature.args.length === 0) {
    return function (this: any) {
      return method(this.__goValue)
    }
  }
  return function (this: any, ...args: any[]) {
    return method(this.__goValue, ...args)
  }
}

function namedValueBoxPrototype(
  methods: Record<string, (receiver: any, ...args: any[]) => any>,
): object | undefined {
  // A method table has one prototype.
  let proto = namedValueBoxPrototypes.get(methods)
  if (proto !== undefined) {
    return proto
  }

  // The methods are those cached by namedValueMethodEntries.
  const entries = namedValueMethodCache.get(methods)
  if (entries === undefined) {
    return undefined
  }
  const p: any = {
    valueOf(this: any) {
      return this.__goValue
    },
    toString(this: any) {
      return String(this.__goValue)
    },
    [Symbol.toPrimitive](this: any) {
      return this.__goValue
    },
    [namedValueBoxMarker]: true,
  }
  for (const entry of entries) {
    const wrapper: any = namedValueBoxMethod(entry)
    wrapper.__goscriptMethodWrapper = true
    if (entry.signature) {
      wrapper.__goscriptMethodSignature = entry.signature
    }
    p[entry.name] = wrapper
  }
  namedValueBoxPrototypes.set(methods, p)
  return p
}

interface NamedValueMethodEntry {
  name: string
  method: (receiver: any, ...args: any[]) => any
  signature: MethodSignature | undefined
}

// namedValueMethodEntries caches the methods of a method table, with their
// signatures, for a method table that generated code creates once for a type.
const namedValueMethodCache = new WeakMap<object, NamedValueMethodEntry[]>()

function namedValueMethodEntries(
  methods: Record<string, (receiver: any, ...args: any[]) => any>,
  typeInfo?: TypeInfo | string,
  methodSignatures?: MethodSignature[],
): NamedValueMethodEntry[] {
  // A method table with signatures has one list of entries.
  const cached = namedValueMethodCache.get(methods)
  if (cached !== undefined) {
    return cached
  }

  // Each method takes its signature from the given list or from the type info.
  const entries = Object.entries(methods).map(([name, method]) => ({
    name,
    method,
    signature:
      methodSignatures?.find((candidate) => candidate.name === name) ??
      wrapperMethodSignatureFromTypeInfo(name, typeInfo) ??
      undefined,
  }))

  // Only a method table that comes with its signatures is cached, since
  // its signatures do not depend on the type info given with it.
  if (methodSignatures !== undefined) {
    namedValueMethodCache.set(methods, entries)
  }
  return entries
}

/**
 * typeParamInterfaceValue converts a value of a type parameter to an
 * interface value. A primitive of a named basic type, or with methods, is
 * boxed with the methods of the type argument, as namedValueInterfaceValue
 * boxes a value of a concrete named basic type, and a number of an unnamed
 * numeric type is boxed with its type, as basicInterfaceValue boxes a
 * number converted to an interface. Other values are returned unchanged.
 */
export function typeParamInterfaceValue<T = any>(
  value: unknown,
  descriptor: GenericTypeDescriptor | undefined,
): T {
  // A struct value of a named type argument is named by it.
  if (
    descriptor?.type !== undefined &&
    typeof value === 'object' &&
    value !== null &&
    isMarkedAsStructValue(value)
  ) {
    const name = dynamicTypeName(descriptor.type)
    return name === undefined ?
        (value as T)
      : interfaceValue<T>(value, name, descriptor.type)
  }
  if (descriptor?.type === undefined || !isPrimitiveValue(value)) {
    return value as T
  }
  const info = normalizeTypeInfo(descriptor.type)
  const methods = descriptor.methods ?? {}
  if (info.kind !== TypeKind.Basic) {
    return value as T
  }
  if (!info.typeName && Object.keys(methods).length === 0) {
    // A number does not tell its type (float64 or int), so it is boxed
    // with the type argument, as a value of a numeric type converted to an
    // interface is.
    if (
      info.name !== undefined &&
      (typeof value === 'number' || typeof value === 'bigint')
    ) {
      return basicInterfaceValue<T>(value, info.name)
    }
    return value as T
  }
  return namedValueInterfaceValue<T>(
    value,
    info.typeName ?? info.name ?? '',
    methods,
    descriptor.type,
    descriptor.methodSignatures,
  )
}

/**
 * isNamedValueBox reports whether a value is a boxed named-type interface
 * value produced by namedValueInterfaceValue. Both markers are required: an
 * ordinary JS object that merely happens to have a `__goValue` property (legal
 * input elsewhere, e.g. through json.Marshal) is not a box.
 */
export function isNamedValueBox(
  v: unknown,
): v is { __goType: string; __goValue: unknown } {
  return (
    typeof v === 'object' &&
    v !== null &&
    '__goValue' in v &&
    typeof (v as { __goType?: unknown }).__goType === 'string'
  )
}

function wrapperMethodSignatureFromTypeInfo(
  name: string,
  typeInfo?: TypeInfo | string,
): MethodSignature | null {
  if (typeof typeInfo === 'string') {
    typeInfo = typeRegistry.get(typeInfo)
  }
  if (!typeInfo) {
    return null
  }
  if (isFunctionTypeInfo(typeInfo)) {
    return {
      name,
      args: (typeInfo.params ?? []).map((type) => ({ type })),
      returns: (typeInfo.results ?? []).map((type) => ({ type })),
    }
  }
  if (isStructTypeInfo(typeInfo) || isInterfaceTypeInfo(typeInfo)) {
    return typeInfo.methods.find((method) => method.name === name) ?? null
  }
  return null
}

export function namedFunction<T>(
  fn: T,
  typeName: string,
  typeInfo?: FunctionTypeInfo,
): T {
  if (typeof fn !== 'function') {
    return fn
  }
  return typedFunction(fn as GoFunction, typeName, typeInfo) as T
}

// GoFunction is the JavaScript form of a Go function value.
export type GoFunction = (...args: any[]) => any

// typedFunction returns fn carrying the Go function type typeName. One
// JavaScript function backs every Go value made from a declared function, so
// a function carrying another type is wrapped rather than retagged: retagging
// would change the dynamic type of every other value sharing it. Go function
// values have no identity, so the wrapper is indistinguishable from fn.
function typedFunction(
  fn: GoFunction,
  typeName: string,
  typeInfo?: FunctionTypeInfo,
): GoFunction {
  const name = typeInfo ? typeInfo.name : typeName
  const currentInfo: FunctionTypeInfo | undefined = Reflect.get(
    fn,
    '__typeInfo',
  )
  const currentName: string | undefined =
    Reflect.get(fn, '__goTypeName') ?? currentInfo?.name
  if (
    currentName === name &&
    (currentInfo !== undefined || typeInfo === undefined)
  ) {
    return fn
  }
  const wrapper = Object.assign(fn.bind(null), {
    __goTypeName: name,
    __typeInfo: typeInfo,
    __goTarget: Reflect.get(fn, '__goTarget') ?? fn,
  })

  // The wrapper keeps the Go name and the twin of fn.
  const goName: string | undefined = Reflect.get(fn, '__goFuncName')
  if (goName !== undefined) {
    Reflect.set(wrapper, '__goFuncName', goName)
  }
  const twin: unknown = Reflect.get(fn, '__goReflectTwin')
  if (typeof twin === 'function') {
    setReflectTwin(wrapper, twin as GoFunction)
  }
  return wrapper
}

// functionValue returns fn carrying its Go function type, and its Go
// function name when given, as runtime.FuncForPC reports it.
export function functionValue<T extends (...args: any[]) => any>(
  fn: T,
  typeInfo: FunctionTypeInfo,
  goName?: string,
): T {
  Object.assign(
    fn,
    typeInfo.name ?
      { __typeInfo: typeInfo, __goTypeName: typeInfo.name }
    : { __typeInfo: typeInfo },
  )
  if (goName !== undefined) {
    Reflect.set(fn, '__goFuncName', goName)
  }
  return fn
}

// goFunc records the Go name of a declared function used as a value, such
// as example.com/pkg.Func, so that runtime.FuncForPC reports it. A declared
// function always has the same name, so the name is recorded on the function
// itself, and fn is returned.
export function goFunc<T>(fn: T, goName: string): T {
  if (
    typeof fn === 'function' &&
    Reflect.get(fn, '__goFuncName') === undefined
  ) {
    Reflect.set(fn, '__goFuncName', goName)
  }
  return fn
}

// reflectTwinSuffix ends the member name of the twin of a method. A twin is
// an async copy of a function or method that reflect.Value.Call calls: it
// awaits the calls of the function values that reflection made and passed to
// it, which the function itself, called by compiled code with compiled
// functions, does not.
export const reflectTwinSuffix = '$reflect'

// setReflectTwin links fn, a package function or a bound method, to its twin.
export function setReflectTwin(fn: GoFunction, twin: GoFunction): void {
  Reflect.set(fn, '__goReflectTwin', twin)
}

// reflectTwin returns the twin of fn, or fn itself when it has none.
export function reflectTwin<F extends GoFunction>(fn: F): F {
  const twin: unknown = Reflect.get(fn, '__goReflectTwin')
  return typeof twin === 'function' ? (twin as F) : fn
}

// bindReflectMethod returns method, the method name of receiver, bound to
// receiver and linked to the twin of the method, bound too, if it has one.
export function bindReflectMethod(
  receiver: object,
  name: string,
  method: GoFunction,
): GoFunction {
  // The bound method is called as usual.
  const bound = method.bind(receiver)
  const twin: unknown = Reflect.get(receiver, name + reflectTwinSuffix)

  // Its twin, if any, is linked for reflect.Value.Call.
  if (typeof twin === 'function') {
    setReflectTwin(bound, twin.bind(receiver))
  }
  return bound
}

// callReflectTwin calls the method name of receiver with args through its
// twin, or the method itself when it has none. The twin of a method promoted
// from an embedded interface calls the twin of its dynamic value this way.
export function callReflectTwin(
  receiver: any,
  name: string,
  ...args: unknown[]
): unknown {
  const twin: unknown = receiver[name + reflectTwinSuffix]
  if (typeof twin === 'function') {
    return twin.apply(receiver, args)
  }
  return receiver[name](...args)
}

// functionAddress returns the address of the function value fn, which is that
// of the function it was made from, so that the wrappers that typedFunction
// makes when a function is converted have the address of the function, as a
// Go function has the address of its code however it is converted.
export function functionAddress(fn: object): number {
  const target: unknown = Reflect.get(fn, '__goTarget')
  return pointerAddress(typeof target === 'function' ? target : fn)
}

// goFunctionName returns the Go name of the function value fn: the name
// recorded by goFunc or functionValue, or else its JavaScript name without
// the prefix that binding adds.
export function goFunctionName(fn: unknown): string {
  if (typeof fn !== 'function') {
    return ''
  }
  const goName: string | undefined = Reflect.get(fn, '__goFuncName')
  if (goName !== undefined) {
    return goName
  }
  return fn.name.replace(/^(bound )+/, '')
}

// syncResult returns the result of a function value called where the caller
// cannot suspend, such as a callback that a synchronous runtime override
// invokes. A function value that suspends returns a promise, which that caller
// cannot wait for.
export function syncResult<T>(result: T | globalThis.Promise<T>): T {
  if (result instanceof Promise) {
    throw new Error('function value suspended in a synchronous context')
  }
  return result
}

// syncFunction adapts a function value passed to a synchronous callback
// parameter, which calls it without awaiting, so that each call returns its
// result synchronously through syncResult.
export function syncFunction<A extends unknown[], R>(
  fn: ((...args: A) => R | globalThis.Promise<R>) | null,
): ((...args: A) => R) | null {
  if (fn === null) {
    return null
  }
  return (...args: A): R => syncResult(fn(...args))
}

export interface GenericTypeDescriptor<T = any> {
  type?: TypeInfo | string
  zero?: () => T
  methods?: Record<string, (receiver: T, ...args: any[]) => any>
  methodSignatures?: MethodSignature[]
}

// genericTypeArgsMarker brands compiler-hidden descriptors. This is a string
// constant, not a Symbol: the compiler emits it as a computed property key,
// and a minifier that inlines the descriptor's (often no-op) consumer turns
// the object literal into a property-evaluation sequence that stringifies
// the key. A Symbol key throws "Cannot convert a Symbol value to a string"
// there; a string key survives minification and keeps the `in` check working.
export const genericTypeArgsMarker = 'goscript.genericTypeArgs' as const

// genericTypeArgsBrand is the value stored under the marker key. It is a
// GenericTypeDescriptor-shaped placeholder so the marker property satisfies
// the Record<string, GenericTypeDescriptor> index signature in
// GenericTypeArgs while staying recognizable via the marker key.
export const genericTypeArgsBrand: GenericTypeDescriptor = {}

export type GenericTypeArgs = Record<string, GenericTypeDescriptor> & {
  [genericTypeArgsMarker]?: GenericTypeDescriptor
}

// CallSite is the Go position of a call that the compiler passes to a
// function that //goscript:callsite marks, or to runtime.Caller: the file, as
// go build -trimpath names it, and the line. caller is the call site of the
// function that made the call, when the directive marks that function too.
export interface CallSite {
  file: string
  line: number
  caller?: CallSite
}

// stripGenericTypeArgs removes a hidden descriptor before interface dispatch.
export function stripGenericTypeArgs(args: unknown[]): unknown[] {
  const first = args[0]
  if (
    typeof first === 'object' &&
    first !== null &&
    genericTypeArgsMarker in first
  ) {
    args.shift()
  }
  return args
}

export function genericZero<T>(
  typeArgs: GenericTypeArgs | undefined,
  name: string,
  fallback: T,
): T {
  const zero = typeArgs?.[name]?.zero
  if (zero) {
    return zero() as T
  }
  return fallback
}

// genericSliceTypeHint returns the makeSlice type hint of the typed array
// that holds slices of the type argument of the type parameter name, so that
// make([]T, n) in generic code makes the slice that make of its type argument
// makes, or undefined for elements held in plain arrays.
export function genericSliceTypeHint(
  typeArgs: GenericTypeArgs | undefined,
  name: string,
): string | undefined {
  // A basic type argument, named or not, is described by its basic name.
  const info = typeArgs?.[name]?.type
  const basic =
    typeof info === 'string' ? info
    : info?.kind === TypeKind.Basic ? info.name
    : undefined
  return typedSliceHintOfBasic(basic)
}

// genericNew returns new(T) for the type parameter name. A pointer to a
// struct is the struct instance itself, as for new of a struct type in
// non-generic code, so a struct type argument returns its zero value
// without value semantics. Any other type argument returns a VarRef.
export function genericNew<T>(
  typeArgs: GenericTypeArgs | undefined,
  name: string,
  fallback: T,
): T | VarRef<T> {
  const zero = genericZero(typeArgs, name, fallback)
  if (isMarkedAsStructValue(zero)) {
    ;(zero as any)[structValueMarker] = false
    return zero
  }
  return varRef(zero)
}

export function callGenericMethod<T>(
  typeArgs: GenericTypeArgs | undefined,
  name: string,
  method: string,
  receiver: T,
  ...args: any[]
): any {
  const fn = typeArgs?.[name]?.methods?.[method]
  if (fn) {
    return fn(receiver, ...args)
  }
  return (receiver as any)[method](...args)
}
