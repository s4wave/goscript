import * as $ from '@goscript/builtin/index.js'
import {
  getTypeByName as builtinGetTypeByName,
  isInterfaceTypeInfo,
  isStructTypeInfo,
} from '../builtin/type.js'
import {
  Kind_String,
  StructField,
  type ChanDir,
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
  constructingRegisteredTypes,
  internType,
  isInterfaceLiteral,
  reflectInternalHooks,
  type Type,
} from './type-core.js'
import {
  ChannelType,
  InterfaceType,
  StructType,
  alignOffset,
  channelTypeFromGoTypeName,
  embeddedMethodSignatures,
  genericInstanceOf,
  noteGenericInstance,
  runtimeTypeString,
  structFieldStorageKey,
  structFieldsFromTypeInfo,
  typeAlignment,
  typeConvertibleTo,
  typeMethod,
  typeMethods,
  methodSignatureIdentityKey,
  zeroMethod,
  type StructFieldDescriptor,
} from './type-composite.js'
import {
  ArrayType,
  BasicType,
  FunctionType,
  MapType,
  PointerType,
  SliceType,
} from './type-kinds.js'
import { Value } from './type-value.js'
export {
  Kind_String,
  Method,
  StructField,
  ValueError,
  type ChanDir,
  type Kind,
  type ReflectValue,
} from './types.js'
export { reflectHooks } from './type-core.js'
export {
  Array,
  Bool,
  BothDir,
  Chan,
  ChanDir_String,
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
  Pointer,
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
  bitVector,
  flag,
  funcType,
  rtype,
  sliceAppendHint,
  sliceTypeHint,
  typeIdentityKey,
} from './type-core.js'
export type { Type } from './type-core.js'
export {
  StructType,
  genericInstanceOf,
  runtimeTypeString,
  structFieldStorageKey,
  visibleStructFields,
} from './type-composite.js'
export { BasicType, MakeFunc, interfaceStoreValue } from './type-kinds.js'
export { Value } from './type-value.js'

function getTypeOf(value: ReflectValue): Type {
  if ($.isTypedNilValue(value)) {
    const typedNil = value
    if (typedNil.__goTypeInfo !== undefined) {
      return typeFromTypeInfo(typedNil.__goTypeInfo)
    }
    if (typedNil.__goType.startsWith('*')) {
      const elemTypeName = typedNil.__goType.slice(1)
      return new PointerType(new InterfaceType(elemTypeName))
    }
  }

  if (value === null || value === undefined) {
    return new BasicType(Interface, 'interface{}', 16)
  }

  switch (typeof value) {
    case 'boolean':
      return new BasicType(Bool, 'bool', 1)
    case 'number':
      if (Number.isInteger(value)) {
        return new BasicType(Int, 'int', 8)
      }
      return new BasicType(Float64, 'float64', 8)
    case 'bigint':
      return new BasicType(Int64, 'int64', 8)
    case 'string':
      return new BasicType(String, 'string', 16)
    case 'function': {
      // Check if this function has GoScript type information attached
      const funcWithMeta = value as any

      // First check for __typeInfo which contains the function signature
      if (funcWithMeta.__typeInfo) {
        const typeInfo = funcWithMeta.__typeInfo
        if (
          (typeInfo.kind === 'function' || typeInfo.kind === 'Function') &&
          typeInfo.params &&
          typeInfo.results
        ) {
          const named = funcWithMeta.__goTypeName && !typeInfo.name
          const infoKey = typeInfoCacheKey(typeInfo)
          const cacheKey =
            infoKey === '' ? '' : (
              infoKey + (named ? '#' + funcWithMeta.__goTypeName : '')
            )
          if (cacheKey !== '') {
            const cached = functionValueTypes.get(cacheKey)
            if (cached !== undefined) {
              return cached
            }
          }
          const typ =
            named ?
              functionTypeFromInfo({
                ...typeInfo,
                name: funcWithMeta.__goTypeName,
              })
            : functionTypeFromInfo(typeInfo)
          if (cacheKey !== '') {
            functionValueTypes.set(cacheKey, typ)
          }
          return typ
        }
      }

      // Then check for __goTypeName which indicates a typed function
      if (funcWithMeta.__goTypeName) {
        const typeName = funcWithMeta.__goTypeName
        return new FunctionType({ name: typeName })
      }

      // For untyped functions, try to parse the signature
      const funcStr = value.toString()
      let signature = 'func'

      // Simple pattern matching for basic function signatures
      const match = funcStr.match(/function\s*\([^)]*\)/)
      if (match) {
        const params = match[0].replace('function', '').trim()
        // This is a simplified version - real implementation would need more sophisticated parsing
        if (params === '()') {
          signature = 'func()'
        } else if (params.includes(',')) {
          const paramCount = params.split(',').length
          signature = `func(${globalThis.Array(paramCount).fill('any').join(', ')})`
        } else if (params !== '()') {
          signature = 'func(any)'
        }
      }

      // Check if it looks like it returns something
      if (funcStr.includes('return ')) {
        signature += ' any'
      }

      return new FunctionType(signature)
    }
    case 'object': {
      if (value === null) {
        return new BasicType(Interface, 'interface{}', 16)
      }

      // Check for VarRef (pointer type in GoScript). Its static pointer type,
      // when the compiler tagged it, keeps an interface element type such as
      // *any, which the current element value does not show.
      if ($.isVarRef(value)) {
        const tagged = (value as { __goTypeInfo?: $.TypeInfo | string })
          .__goTypeInfo
        if (tagged !== undefined) {
          const taggedType = typeFromTypeInfo(tagged)
          if (taggedType.Kind() === Ptr) {
            return taggedType
          }
        }
        const elemType = getTypeOf(value.value as ReflectValue)
        return new PointerType(elemType)
      }

      if (
        '__goTypeInfo' in value &&
        (value as { __goTypeInfo?: $.TypeInfo | string }).__goTypeInfo
      ) {
        // A boxed named value carries the signatures of its methods.
        return typeWithMethodSignatures(
          typeFromTypeInfo(
            (value as { __goTypeInfo: $.TypeInfo | string }).__goTypeInfo,
          ),
          boxedMethodSignatures(value),
        )
      }

      if ('__goType' in value) {
        const goType = (value as { __goType?: unknown }).__goType
        if (typeof goType === 'string') {
          const channelType = channelTypeFromGoTypeName(goType)
          if (channelType) {
            return channelType
          }
        }
      }

      if (
        'real' in value &&
        'imag' in value &&
        typeof (value as $.Complex).real === 'number' &&
        typeof (value as $.Complex).imag === 'number'
      ) {
        return new BasicType(Complex128, 'complex128', 16)
      }

      // Check for arrays
      if (globalThis.Array.isArray(value)) {
        if (value.length === 0) {
          // Empty array, assume []interface{}
          return new SliceType(new BasicType(Interface, 'interface{}', 16))
        }
        // Determine element type from first element
        const elemType = getTypeOf(value[0])
        return new SliceType(elemType)
      }

      // Check for typed arrays
      if (value instanceof Uint8Array)
        return new SliceType(new BasicType(Uint8, 'uint8', 1))
      if (value instanceof Int8Array)
        return new SliceType(new BasicType(Int8, 'int8', 1))
      if (value instanceof Uint16Array)
        return new SliceType(new BasicType(Uint16, 'uint16', 2))
      if (value instanceof Int16Array)
        return new SliceType(new BasicType(Int16, 'int16', 2))
      if (value instanceof Uint32Array)
        return new SliceType(new BasicType(Uint32, 'uint32', 4))
      if (value instanceof Int32Array)
        return new SliceType(new BasicType(Int32, 'int32', 4))
      if (value instanceof Float32Array)
        return new SliceType(new BasicType(Float32, 'float32', 4))
      if (value instanceof Float64Array)
        return new SliceType(new BasicType(Float64, 'float64', 8))

      // Check for Maps
      if (value instanceof globalThis.Map) {
        if (value.size === 0) {
          // Empty map, assume map[interface{}]interface{}
          const anyType = new BasicType(Interface, 'interface{}', 16)
          return new MapType(anyType, anyType)
        }
        // Get types from first entry
        const firstEntry = value.entries().next().value
        if (firstEntry) {
          const keyType = getTypeOf(firstEntry[0] as ReflectValue)
          const valueType = getTypeOf(firstEntry[1] as ReflectValue)
          return new MapType(keyType, valueType)
        }
      }

      // Check for GoScript slice objects with proper __meta__ structure
      if (value && typeof value === 'object' && '__meta__' in value) {
        const meta = (
          value as {
            __meta__?: {
              backing?: unknown[]
              length?: number
              capacity?: number
              offset?: number
            }
          }
        ).__meta__
        if (
          meta &&
          typeof meta === 'object' &&
          'backing' in meta &&
          'length' in meta &&
          globalThis.Array.isArray(meta.backing)
        ) {
          // This is a GoScript slice - determine element type from backing array
          if (meta.backing.length === 0) {
            // Empty slice, assume []interface{}
            return new SliceType(new BasicType(Interface, 'interface{}', 16))
          }
          // Get element type from first element in backing array
          const elemType = getTypeOf(meta.backing[0] as ReflectValue)
          return new SliceType(elemType)
        }
      }

      // Check if it has a constructor with __typeInfo for proper struct names
      if (
        value &&
        typeof value === 'object' &&
        value.constructor &&
        '__reflectType' in value.constructor
      ) {
        const reflectType = (value.constructor as { __reflectType?: Type })
          .__reflectType
        if (reflectType) {
          return reflectType
        }
      }

      if (
        value &&
        typeof value === 'object' &&
        value.constructor &&
        '__typeInfo' in value.constructor
      ) {
        const typeInfo = (
          value.constructor as { __typeInfo?: $.StructTypeInfo }
        ).__typeInfo
        if (typeInfo && isStructTypeInfo(typeInfo)) {
          const ctor = value.constructor as object
          const cached = structConstructorTypes.get(ctor)
          if (cached !== undefined) {
            return cached
          }
          const typ = structTypeOfConstructor(typeInfo)
          structConstructorTypes.set(ctor, typ)
          return typ
        }
      }

      // The value of a struct type without a name can carry the type.
      const valueInfo = $.structValueTypeInfo(value)
      if (valueInfo !== undefined && value.constructor === Object) {
        return typeFromTypeInfo(valueInfo)
      }

      // Check if it has a constructor name we can use (fallback)
      const constructorName = (value as object).constructor?.name
      if (constructorName && constructorName !== 'Object') {
        return new StructType(constructorName, [])
      }

      // The compiler leaves the value of an empty struct type untagged.
      return new StructType('', [], '', structTypeString([]))
    }
    default:
      return new BasicType(Interface, 'interface{}', 16)
  }
}

// structConstructorTypes caches the reflect type of the struct values of
// each generated struct class.
const structConstructorTypes = new WeakMap<object, Type>()

// structTypeOfConstructor returns the reflect type of the values of a
// struct class with the given type info.
function structTypeOfConstructor(typeInfo: $.StructTypeInfo): Type {
  // An anonymous struct has no registered type to consult.
  const name = typeInfo.name ?? ''
  if (name === '') {
    return new StructType(
      '',
      structFieldsFromTypeInfo(typeInfo),
      '',
      '',
      typeInfo.methods,
    )
  }

  // A named struct takes its fields from the registered type, when there is one.
  const typeName = name.includes('.') ? name : `main.${name}`
  const regTypeInfo = builtinGetTypeByName(typeName)
  const fields =
    regTypeInfo && isStructTypeInfo(regTypeInfo) ?
      structFieldsFromTypeInfo(regTypeInfo)
    : structFieldsFromTypeInfo(typeInfo)
  return new StructType(typeName, fields)
}

// boxedMethodSignatures returns the method signatures of the methods of a
// boxed named value (see $.namedValueInterfaceValue).
function boxedMethodSignatures(value: object): $.MethodSignature[] {
  const signatures: $.MethodSignature[] = []
  for (const method of Object.values(value)) {
    const signature =
      typeof method === 'function' ?
        (method as { __goscriptMethodSignature?: $.MethodSignature })
          .__goscriptMethodSignature
      : undefined
    if (signature) {
      signatures.push(signature)
    }
  }
  return signatures
}

// TypeOf returns the dynamic type of i, or nil for a nil interface value.
export function TypeOf(i: ReflectValue): Type | null {
  if (i === null || i === undefined) {
    return null
  }
  return internedTypeOf(i)
}

// boxedTypes holds the canonical type of the values boxed with each type
// name and type info name, which depends only on them. Registering a type
// can change the type they give, so the cache is emptied when the registry
// changes.
const boxedTypes = new globalThis.Map<string, Type>()
let boxedTypesVersion = -1

// internedTypeOf returns the canonical type of i. The type of a value boxed
// with a type name is cached by the name, since working it out and finding
// its canonical type, by a key of its whole structure, is slow. A named
// value box is not cached: the method signatures it carries can grow.
function internedTypeOf(i: ReflectValue): Type {
  const key = boxedTypeKey(i)
  if (key === undefined) {
    const t = internType(getTypeOf(i))
    if ($.isNamedValueBox(i)) noteGenericInstance(t, i.__goValue)
    return t
  }
  const version = $.typeRegistryVersion()
  if (version !== boxedTypesVersion) {
    boxedTypes.clear()
    boxedTypesVersion = version
  }
  let typ = boxedTypes.get(key)
  if (typ === undefined) {
    typ = internType(getTypeOf(i))
    boxedTypes.set(key, typ)
    noteGenericInstance(typ, i)
  }
  return typ
}

// boxedTypeKey returns the key of the type that the object i is boxed
// with: its type name and the name of its type info, or of the element of a
// pointer type info, or undefined for another value. The type name alone
// does not tell apart the instances of a generic type boxed in generic code.
function boxedTypeKey(i: ReflectValue): string | undefined {
  if (
    typeof i !== 'object' ||
    i === null ||
    $.isVarRef(i) ||
    $.isNamedValueBox(i) ||
    $.isTypedNilValue(i)
  ) {
    return undefined
  }
  const boxed = i as {
    __goType?: unknown
    __goTypeInfo?: $.TypeInfo | string
  }
  const info = boxed.__goTypeInfo
  if (typeof boxed.__goType !== 'string' || info === undefined) {
    return undefined
  }
  let infoName: string | undefined
  if (typeof info === 'string') {
    infoName = info
  } else if (info.name) {
    infoName = info.name
  } else if ($.isPointerTypeInfo(info) && typeof info.elemType === 'string') {
    infoName = '*' + info.elemType
  }
  return infoName === undefined ? undefined : boxed.__goType + ' ' + infoName
}

// ValueOf returns a Value holding i, or the zero Value for a nil interface
// value.
export function ValueOf(i: ReflectValue): Value {
  if (i === null || i === undefined) {
    return new Value()
  }
  const typ = internedTypeOf(i)
  if ($.isNamedValueBox(i)) {
    // Named interface boxes contain Go values, which are all reflectable.
    return new Value(
      i.__goValue as ReflectValue,
      typ,
      undefined,
      undefined,
      undefined,
      i,
    )
  }
  if ($.isTypedNilValue(i)) {
    // The typed nil stands for the nil that an interface holds.
    return new Value(null, typ, undefined, undefined, undefined, i)
  }
  return new Value(i, typ)
}

export function TypeAssert(
  typeArgs: $.GenericTypeArgs | undefined,
  v: Value,
): [any, boolean] {
  const descriptor = typeArgs?.T
  if (!descriptor?.type) {
    return [v.Interface(), true]
  }
  return $.typeAssertTuple<any>(v.Interface(), descriptor.type)
}

export function ArrayOf(length: number, elem: Type): Type {
  if (length < 0) {
    throw new Error('reflect: negative length passed to ArrayOf')
  }
  return internType(new ArrayType(elem, length))
}

// sliceTypes and pointerTypes cache the slice and pointer type of each
// type, which SliceOf and PointerTo would otherwise intern again on every
// call, as reflect.New does.
const sliceTypes = new WeakMap<Type, Type>()
const pointerTypes = new WeakMap<Type, Type>()

export function SliceOf(t: Type): Type {
  let st = sliceTypes.get(t)
  if (st === undefined) {
    st = internType(new SliceType(t))
    sliceTypes.set(t, st)
  }
  return st
}

export function PointerTo(t: Type | null): Type | null {
  if (t === null) return null
  let pt = pointerTypes.get(t)
  if (pt === undefined) {
    pt = internType(new PointerType(t))
    pointerTypes.set(t, pt)
  }
  return pt
}

export function PtrTo(t: Type | null): Type | null {
  return PointerTo(t) // PtrTo is an alias for PointerTo
}

export function MapOf(key: Type, elem: Type): Type {
  if (!key.Comparable()) {
    throw new Error('reflect.MapOf: invalid key type ' + key.String())
  }
  return internType(new MapType(key, elem))
}

export function ChanOf(dir: ChanDir, t: Type): Type {
  return internType(new ChannelType(t, dir))
}

export function StructOf(fields: $.Slice<StructField>): Type {
  const inputFields = $.asArray(fields)
  const descriptors: StructFieldDescriptor[] = []
  const names = new Set<string>()
  let pkgPath = ''
  let offset = 0
  for (const [idx, field] of inputFields.entries()) {
    validateStructOfField(field, idx, inputFields.length)
    if (field.PkgPath !== '') {
      if (pkgPath === '') {
        pkgPath = field.PkgPath
      } else if (pkgPath !== field.PkgPath) {
        throw new Error(
          `reflect.Struct: fields with different PkgPath ${pkgPath} and ${field.PkgPath}`,
        )
      }
    }
    if (names.has(field.Name) && field.Name !== '_') {
      throw new Error(`reflect.StructOf: duplicate field ${field.Name}`)
    }
    names.add(field.Name)

    const fieldOffset = alignOffset(offset, typeAlignment(field.Type!))
    const tag = field.Tag || undefined
    const descriptor: StructFieldDescriptor = {
      name: field.Name,
      key: field.Name === '_' ? `_${idx}` : field.Name,
      type: field.Type!,
      ...(tag ? { tag } : {}),
      pkgPath: field.PkgPath,
      anonymous: field.Anonymous,
      index: [idx],
      offset: fieldOffset,
      exported: field.IsExported(),
    }
    descriptors.push(descriptor)
    offset = fieldOffset + field.Type!.Size()
  }
  return internType(
    new StructType('', descriptors, '', structTypeString(descriptors)),
  )
}

function validateStructOfField(
  field: StructField,
  idx: number,
  count: number,
): void {
  if (field.Name === '') {
    throw new Error(`reflect.StructOf: field ${idx} has no name`)
  }
  if (!isValidStructFieldName(field.Name)) {
    throw new Error(`reflect.StructOf: field ${idx} has invalid name`)
  }
  if (!field.Type) {
    throw new Error(`reflect.StructOf: field ${idx} has no type`)
  }
  if (field.Anonymous && field.PkgPath !== '') {
    throw new Error(
      `reflect.StructOf: field "${field.Name}" is anonymous but has PkgPath set`,
    )
  }
  if (field.IsExported() && isUnexportedStructFieldName(field.Name)) {
    throw new Error(
      `reflect.StructOf: field "${field.Name}" is unexported but missing PkgPath`,
    )
  }
  validateAnonymousStructOfField(field, idx, count)
}

function isValidStructFieldName(name: string): boolean {
  // The name is a Go string, which holds UTF-8 bytes.
  const text = new TextDecoder().decode($.stringToBytes(name))
  return /^[\p{L}_][\p{L}\p{Nd}_]*$/u.test(text)
}

function isUnexportedStructFieldName(name: string): boolean {
  const first = name.charCodeAt(0)
  return name[0] === '_' || (first >= 97 && first <= 122)
}

// validateAnonymousStructOfField applies Go's StructOf limits on embedded
// fields with methods: such a field must be the first, and a pointer, or a
// type stored directly in an interface, must be the only field. As in Go,
// the methods of an embedded field are not promoted to the new type.
function validateAnonymousStructOfField(
  field: StructField,
  idx: number,
  count: number,
): void {
  if (!field.Anonymous) {
    return
  }
  const typ = field.Type!
  if (typ.Kind() === Interface) {
    return
  }
  if (typ.Kind() === Ptr) {
    const elem = typ.Elem()
    if (elem.Kind() === Ptr || elem.Kind() === Interface) {
      throw new Error(
        `reflect.StructOf: illegal embedded field type ${typ.String()}`,
      )
    }
  }
  if (embeddedMethodCount(typ) === 0) {
    return
  }
  if (idx > 0) {
    throw new Error(
      'reflect: embedded type with methods not implemented if type is not first field',
    )
  }
  if (count > 1 && typ.Kind() === Ptr) {
    throw new Error(
      'reflect: embedded type with methods not implemented if there is more than one field',
    )
  }
  if (count > 1 && isDirectInterfaceKind(typ.Kind())) {
    throw new Error(
      'reflect: embedded type with methods not implemented for non-pointer type',
    )
  }
}

// isDirectInterfaceKind reports whether values of kind k are stored directly
// in an interface in Go, being pointer-shaped.
function isDirectInterfaceKind(k: Kind): boolean {
  return k === Map || k === Chan || k === Func || k === UnsafePointer
}

function embeddedMethodCount(typ: Type): number {
  if (typ.Kind() === Ptr) {
    return Math.max(typ.NumMethod(), typ.Elem().NumMethod())
  }
  return typ.NumMethod()
}

function structTypeString(fields: StructFieldDescriptor[]): string {
  if (fields.length === 0) {
    return 'struct {}'
  }
  return `struct { ${fields.map(structFieldString).join('; ')} }`
}

function structFieldString(field: StructFieldDescriptor): string {
  const tag = field.tag ? ` ${JSON.stringify(field.tag)}` : ''
  const prefix = field.anonymous ? '' : `${field.name} `
  return `${prefix}${field.type.String()}${tag}`
}

export function FuncOf(
  inTypes: $.Slice<Type | null>,
  outTypes: $.Slice<Type | null>,
  variadic: boolean,
): Type {
  const params = $.asArray(inTypes).map(funcOfType)
  const results = $.asArray(outTypes).map(funcOfType)
  if (
    variadic &&
    (params.length === 0 || params[params.length - 1].Kind() !== Slice)
  ) {
    throw new Error('reflect.FuncOf: last arg of variadic func must be slice')
  }
  if (params.length + results.length > 128) {
    throw new Error('reflect.FuncOf: too many arguments')
  }
  return internType(new FunctionType({ params, results, variadic }))
}

function funcOfType(typ: Type | null | undefined): Type {
  if (!typ) {
    throw new Error('reflect.FuncOf: nil Type')
  }
  return typ
}

export function TypeFor(typeArgs?: $.GenericTypeArgs): Type {
  const descriptor = typeArgs?.T
  const methodSignatures = genericMethodSignatures(descriptor)
  if (descriptor?.type) {
    const typ = internType(
      typeWithMethodSignatures(
        typeFromTypeInfo(descriptor.type),
        methodSignatures,
      ),
    )
    // The zero value of an instance of a generic struct type tells its methods.
    if (
      typ.Kind() === Struct &&
      runtimeTypeString(typ).endsWith(']') &&
      genericInstanceOf(typ) === undefined
    ) {
      noteGenericInstance(typ, descriptor.zero?.())
    }
    return typ
  }
  if (methodSignatures.length !== 0) {
    return internType(
      new InterfaceType(
        interfaceTypeString(methodSignatures),
        undefined,
        methodSignatures,
      ),
    )
  }
  if (descriptor?.zero) {
    return internType(getTypeOf(descriptor.zero()))
  }
  return internType(new InterfaceType('interface{}'))
}

function genericMethodSignatures(
  descriptor: $.GenericTypeDescriptor | undefined,
): $.MethodSignature[] {
  if (!descriptor) {
    return []
  }
  if (descriptor.methodSignatures && descriptor.methodSignatures.length !== 0) {
    return descriptor.methodSignatures
  }
  if (!descriptor.methods) {
    return []
  }
  return Object.keys(descriptor.methods).map((method) => ({
    name: method,
    args: [],
    returns: [],
  }))
}

function typeWithMethodSignatures(
  typ: Type,
  methods: $.MethodSignature[],
): Type {
  if (methods.length === 0) {
    return typ
  }
  if (typ instanceof BasicType) {
    typ.mergeMethodSignatures(methods)
    return typ
  }
  if (typ instanceof PointerType) {
    typ.mergeMethodSignatures(methods)
    return typ
  }
  if (typ instanceof FunctionType) {
    typ.mergeMethodSignatures(methods)
    return typ
  }
  return typ
}

// typeInfoTypes and namedTypeInfoTypes cache the Type of a type info, since
// building it walks the whole type, and TypeOf and ValueOf need it for every
// value. Generated code makes a new info object for a pointer type at each
// use, so those are cached by the registered name they point to.
const typeInfoTypes = new WeakMap<object, Type>()
const namedTypeInfoTypes = new globalThis.Map<string, Type>()

// typeInfoCacheKey returns the key of a type info that names a registered
// type, by its name or as the registered type info itself, or that is built
// from such types and basic types, as pointer, slice, array, map and function
// types are, or '' for any other type info. Generated code and the runtime
// make new type info objects for the same type at each use, so they are
// cached by this key.
function typeInfoCacheKey(info: $.TypeInfo | string | undefined): string {
  // A string is a key when it names a registered type.
  if (info === undefined) {
    return ''
  }
  if (typeof info === 'string') {
    return builtinGetTypeByName(info) ? info : ''
  }

  // The registered type info is keyed by its name.
  if (info.name !== undefined && builtinGetTypeByName(info.name) === info) {
    return info.name
  }

  // Any other type info is keyed by the keys of the types it is built from.
  switch (info.kind) {
    case $.TypeKind.Basic: {
      if (info.name === undefined) {
        return ''
      }
      return 'b:' + info.name + '|' + (info.typeName ?? '')
    }
    case $.TypeKind.Pointer: {
      const elem = typeInfoCacheKey((info as $.PointerTypeInfo).elemType)
      if (elem === '') return ''
      return '*' + elem + (info.typeName ? '|' + info.typeName : '')
    }
    case $.TypeKind.Slice: {
      const elem = typeInfoCacheKey((info as $.SliceTypeInfo).elemType)
      return elem === '' ? '' : '[]' + elem + '|' + (info.typeName ?? '')
    }
    case $.TypeKind.Array: {
      const array = info as $.ArrayTypeInfo
      const elem = typeInfoCacheKey(array.elemType)
      return elem === '' ? '' : (
          '[' + array.length + ']' + elem + '|' + (info.typeName ?? '')
        )
    }
    case $.TypeKind.Map: {
      const map = info as $.MapTypeInfo
      const key = typeInfoCacheKey(map.keyType)
      const elem = typeInfoCacheKey(map.elemType)
      return key === '' || elem === '' ?
          ''
        : 'map[' + key + ']' + elem + '|' + (info.typeName ?? '')
    }
    case $.TypeKind.Function: {
      const fn = info as $.FunctionTypeInfo
      const params = (fn.params ?? []).map(typeInfoCacheKey)
      const results = (fn.results ?? []).map(typeInfoCacheKey)
      if (params.includes('') || results.includes('')) {
        return ''
      }
      return (
        'func(' +
        params.join(',') +
        ')(' +
        results.join(',') +
        ')' +
        (fn.isVariadic ? '...' : '') +
        '|' +
        (fn.name ?? '') +
        '|' +
        (info.typeName ?? '')
      )
    }
    case $.TypeKind.Interface: {
      if (info.name !== undefined && info.name !== '') {
        return ''
      }
      const methods = (info as $.InterfaceTypeInfo).methods ?? []
      const keys = methods.map(methodSignatureCacheKey)
      if (keys.includes('')) {
        return ''
      }
      return 'interface{' + keys.join(';') + '}|' + (info.typeName ?? '')
    }
    case $.TypeKind.Struct: {
      if (info.name !== undefined && info.name !== '') {
        return ''
      }
      const fields = (info as $.StructTypeInfo).fields ?? []
      const keys = fields.map(structFieldCacheKey)
      if (keys.includes('')) {
        return ''
      }
      return 'struct{' + keys.join(';') + '}|' + (info.typeName ?? '')
    }
  }
  return ''
}

// methodSignatureCacheKey returns the cache key of a method signature, or ''
// if one of its types has none.
function methodSignatureCacheKey(method: $.MethodSignature): string {
  const args = method.args.map((arg) => typeInfoCacheKey(arg.type))
  const returns = method.returns.map((arg) => typeInfoCacheKey(arg.type))
  if (args.includes('') || returns.includes('')) {
    return ''
  }
  return method.name + '(' + args.join(',') + ')(' + returns.join(',') + ')'
}

// structFieldCacheKey returns the cache key of a struct field, or '' if its
// type has none.
function structFieldCacheKey(field: $.StructFieldInfo): string {
  const typ = typeInfoCacheKey(field.type)
  if (typ === '') {
    return ''
  }
  return (
    field.name +
    ' ' +
    (field.key ?? '') +
    ' ' +
    typ +
    ' ' +
    JSON.stringify(field.tag ?? '') +
    ' ' +
    (field.pkgPath ?? '') +
    (field.anonymous ? ' embedded' : '')
  )
}

// functionValueTypes caches the reflect types of function values by the key
// of their type info and Go type name.
const functionValueTypes = new globalThis.Map<string, Type>()

function typeFromTypeInfo(info: $.TypeInfo | string): Type {
  // Type info with a key shares one type, however many objects describe it.
  const key = typeInfoCacheKey(info)
  if (key !== '') {
    let typ = namedTypeInfoTypes.get(key)
    if (typ === undefined) {
      typ = typeFromTypeInfoWithSeen(info, new Set())
      namedTypeInfoTypes.set(key, typ)
    }
    return typ
  }
  if (typeof info === 'string') {
    return typeFromTypeInfoWithSeen(info, new Set())
  }

  // Any other type info object has its own type.
  let typ = typeInfoTypes.get(info)
  if (typ === undefined) {
    typ = typeFromTypeInfoWithSeen(info, new Set())
    typeInfoTypes.set(info, typ)
  }
  return typ
}

$.setReflectTypes(typeFromTypeInfo)

function typeFromTypeInfoWithSeen(
  info: $.TypeInfo | string,
  seen: Set<string>,
): Type {
  // A type that typeFromTypeInfo already built is complete, so a nested use
  // of it, such as a field of another struct, takes it rather than building
  // it again.
  const key = typeInfoCacheKey(info)
  if (key !== '') {
    const cached = namedTypeInfoTypes.get(key)
    if (cached !== undefined) {
      return cached
    }
  }
  if (typeof info === 'string') {
    const registered = builtinGetTypeByName(info)
    if (registered) {
      const typ = typeFromTypeInfoWithSeen(registered, seen)
      return internType(typ)
    }
    return internType(StructType.createTypeFromFieldInfo(info, seen))
  }
  const recursiveName = recursiveTypeInfoName(info)
  if (recursiveName !== '') {
    const constructing = constructingRegisteredTypes.get(recursiveName)
    if (constructing) {
      return constructing
    }
    if (seen.has(recursiveName)) {
      return internType(shallowTypeFromRegisteredInfo(recursiveName, info))
    }
    if (info.kind === $.TypeKind.Struct) {
      const typ = new StructType(recursiveName, [])
      constructingRegisteredTypes.set(recursiveName, typ)
      seen.add(recursiveName)
      try {
        typ.populateFromTypeInfo(info, seen)
        const interned = internType(typ)
        if (key !== '') {
          namedTypeInfoTypes.set(key, interned)
        }
        return interned
      } finally {
        seen.delete(recursiveName)
        constructingRegisteredTypes.delete(recursiveName)
      }
    }
    seen.add(recursiveName)
    const typ = typeFromStructuredTypeInfoWithSeen(info, seen)
    seen.delete(recursiveName)
    return internType(typ)
  }
  return internType(typeFromStructuredTypeInfoWithSeen(info, seen))
}

function recursiveTypeInfoName(info: $.TypeInfo): string {
  if (info.kind === $.TypeKind.Basic) {
    return info.typeName ?? ''
  }
  return info.name ?? ''
}

function typeFromStructuredTypeInfoWithSeen(
  info: $.TypeInfo,
  seen: Set<string>,
): Type {
  switch (info.kind) {
    case $.TypeKind.Array:
      return new ArrayType(
        typeFromTypeInfoWithSeen(
          info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
          seen,
        ),
        info.length,
        info.typeName,
      )
    case $.TypeKind.Basic:
      return StructType.createTypeFromFieldInfo(info, seen)
    case $.TypeKind.Channel:
      return new ChannelType(
        typeFromTypeInfoWithSeen(
          info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
          seen,
        ),
        chanDirFromTypeInfo(info.direction),
        info.typeName,
      )
    case $.TypeKind.Function:
      return functionTypeFromInfo(info, seen)
    case $.TypeKind.Interface:
      return interfaceTypeFromInfo(info, seen)
    case $.TypeKind.Map:
      return new MapType(
        typeFromTypeInfoWithSeen(
          info.keyType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
          seen,
        ),
        typeFromTypeInfoWithSeen(
          info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
          seen,
        ),
        info.typeName,
      )
    case $.TypeKind.Slice:
      return new SliceType(
        typeFromTypeInfoWithSeen(
          info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
          seen,
        ),
        info.typeName,
      )
    case $.TypeKind.Struct:
      return StructType.createTypeFromFieldInfo(info, seen)
    case $.TypeKind.Pointer:
      return new PointerType(
        typeFromTypeInfoWithSeen(
          info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
          seen,
        ),
        [],
        info.typeName,
      )
    default:
      return StructType.createTypeFromFieldInfo(info, seen)
  }
}

function shallowTypeFromRegisteredInfo(name: string, info: $.TypeInfo): Type {
  switch (info.kind) {
    case $.TypeKind.Interface:
      return new InterfaceType(name, name, info.methods ?? [])
    case $.TypeKind.Struct:
      return new StructType(name, [])
    case $.TypeKind.Function:
      return new FunctionType({ name })
    case $.TypeKind.Basic:
      return StructType.createTypeFromFieldInfo({
        kind: $.TypeKind.Basic,
        name: info.name ?? 'unknown',
        typeName: info.typeName ?? name,
      })
    default:
      return StructType.createTypeFromFieldInfo(name)
  }
}

function functionTypeFromInfo(
  info: $.FunctionTypeInfo,
  seen = new Set<string>(),
): Type {
  const params = (info.params ?? []).map((param) =>
    typeFromTypeInfoWithSeen(param, seen),
  )
  const results = (info.results ?? []).map((result) =>
    typeFromTypeInfoWithSeen(result, seen),
  )
  return new FunctionType({
    name: info.name,
    params,
    results,
    variadic: info.isVariadic ?? false,
  })
}

function functionTypeInfoFromType(typ: Type): $.FunctionTypeInfo {
  const params: (string | $.TypeInfo)[] = []
  for (let i = 0; i < typ.NumIn(); i++) {
    params.push(typeInfoFromReflectType(typ.In(i)))
  }
  const results: (string | $.TypeInfo)[] = []
  for (let i = 0; i < typ.NumOut(); i++) {
    results.push(typeInfoFromReflectType(typ.Out(i)))
  }
  const info: $.FunctionTypeInfo = {
    kind: $.TypeKind.Function,
    params,
    results,
  }
  if (typ.Name() !== '') {
    info.name = runtimeTypeString(typ)
  }
  if (typ.IsVariadic()) {
    info.isVariadic = true
  }
  return info
}

export function typeInfoFromReflectType(typ: Type): string | $.TypeInfo {
  // The name of unsafe.Pointer is that of its basic type.
  const typeName =
    typ.PkgPath() !== '' && typ.Name() !== '' && typ.PkgPath() !== 'unsafe' ?
      runtimeTypeString(typ)
    : ''
  // A named struct, or another registered named type, is described by its
  // name, as the compiler describes it, so that the types made of it keep
  // its name.
  if (
    typeName !== '' &&
    (typ.Kind() === Struct || $.getTypeByName(typeName) !== undefined)
  ) {
    return typeName
  }
  switch (typ.Kind()) {
    case Bool:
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
    case Float32:
    case Float64:
    case Complex64:
    case Complex128:
    case String:
    case UnsafePointer:
      return {
        kind: $.TypeKind.Basic,
        name: Kind_String(typ.Kind()),
        ...(typeName !== '' ? { typeName } : {}),
      }
    case Interface:
      // The predeclared type error has a name but no package.
      if (typ.PkgPath() === '' && $.getTypeByName(typ.Name()) !== undefined) {
        return typ.Name()
      }
      return {
        kind: $.TypeKind.Interface,
        ...(typeName !== '' ? { name: typeName } : {}),
        methods: typeMethods(typ).map((method) => ({
          name: method.name,
          args: method.args,
          returns: method.returns,
        })),
      }
    case Slice:
      return {
        kind: $.TypeKind.Slice,
        ...(typeName !== '' ? { typeName } : {}),
        elemType: typeInfoFromReflectType(typ.Elem()),
      }
    case Array:
      return {
        kind: $.TypeKind.Array,
        ...(typeName !== '' ? { typeName } : {}),
        elemType: typeInfoFromReflectType(typ.Elem()),
        length: typ.Len(),
      }
    case Ptr:
      return {
        kind: $.TypeKind.Pointer,
        ...(typeName !== '' ? { typeName } : {}),
        elemType: typeInfoFromReflectType(typ.Elem()),
      }
    case Map:
      return {
        kind: $.TypeKind.Map,
        ...(typeName !== '' ? { typeName } : {}),
        keyType: typeInfoFromReflectType(typ.Key()),
        elemType: typeInfoFromReflectType(typ.Elem()),
      }
    case Chan:
      return {
        kind: $.TypeKind.Channel,
        ...(typeName !== '' ? { typeName } : {}),
        elemType: typeInfoFromReflectType(typ.Elem()),
        direction: channelDirection(typ.ChanDir()),
      }
    case Func:
      return functionTypeInfoFromType(typ)
    case Struct: {
      const fields =
        typ instanceof StructType ?
          typ.descriptors()
        : globalThis.Array.from({ length: typ.NumField() }, (_unused, idx) => {
            const field = typ.Field(idx)
            return {
              name: field.Name,
              key: structFieldStorageKey(typ, idx),
              type: field.Type!,
              tag: field.Tag || undefined,
              pkgPath: field.PkgPath,
              anonymous: field.Anonymous,
              index: [...$.asArray(field.Index)],
              offset: field.Offset,
              exported: field.IsExported(),
            }
          })
      return {
        kind: $.TypeKind.Struct,
        ...(typ.Name() !== '' ? { name: runtimeTypeString(typ) } : {}),
        methods: typ instanceof StructType ? embeddedMethodSignatures(typ) : [],
        fields: fields.map((field) => ({
          name: field.name,
          key: field.key,
          type: typeInfoFromReflectType(field.type),
          ...(field.tag ? { tag: field.tag } : {}),
          ...(field.pkgPath ? { pkgPath: field.pkgPath } : {}),
          ...(field.anonymous ? { anonymous: true } : {}),
          index: [...field.index],
          offset: field.offset,
          exported: field.exported,
        })),
      }
    }
    default:
      return runtimeTypeString(typ)
  }
}

function channelDirection(dir: ChanDir): 'send' | 'receive' | 'both' {
  switch (dir) {
    case SendDir:
      return 'send'
    case RecvDir:
      return 'receive'
    default:
      return 'both'
  }
}

function interfaceTypeFromInfo(
  info: $.InterfaceTypeInfo,
  seen = new Set<string>(),
): Type {
  const methods = info.methods ?? []
  // A named interface, such as error or io.Reader, is known by its name.
  if (info.name && !isInterfaceLiteral(info.name)) {
    return new InterfaceType(info.name, info.name, methods)
  }
  if (methods.length === 0) {
    return new InterfaceType('interface{}', info.name, methods)
  }
  return new InterfaceType(
    interfaceTypeString(methods, seen),
    info.name,
    methods,
  )
}

function interfaceTypeString(
  methods: $.MethodSignature[],
  seen = new Set<string>(),
): string {
  return `interface { ${methods
    .map((method) => interfaceMethodString(method, seen))
    .join('; ')} }`
}

function interfaceMethodString(
  method: $.MethodSignature,
  seen: Set<string>,
): string {
  const args = method.args.map((arg) => methodArgString(arg, seen)).join(', ')
  const returns = method.returns.map((arg) => methodArgString(arg, seen))
  if (returns.length === 0) {
    return `${method.name}(${args})`
  }
  if (returns.length === 1) {
    return `${method.name}(${args}) ${returns[0]}`
  }
  return `${method.name}(${args}) (${returns.join(', ')})`
}

function structTypeInfoString(
  info: $.StructTypeInfo,
  seen: Set<string>,
): string {
  if (info.name) {
    return info.name
  }
  const fields = info.fields ?? []
  if (fields.length === 0) {
    return 'struct {}'
  }
  return `struct { ${fields
    .map((field) => structFieldInfoString(field, seen))
    .join('; ')} }`
}

function structFieldInfoString(
  field: $.StructFieldInfo,
  seen: Set<string>,
): string {
  const tag = field.tag ? ` ${JSON.stringify(field.tag)}` : ''
  const prefix = field.anonymous ? '' : `${field.name} `
  return `${prefix}${typeInfoString(field.type, seen)}${tag}`
}

function methodArgString(arg: $.MethodArg, seen: Set<string>): string {
  return typeInfoString(arg.type, seen)
}

function typeInfoString(info: $.TypeInfo | string, seen: Set<string>): string {
  if (typeof info === 'string') {
    return info
  }
  switch (info.kind) {
    case $.TypeKind.Basic:
      return info.typeName ?? info.name ?? 'unknown'
    case $.TypeKind.Interface: {
      const name = info.name ?? ''
      if (name !== '' && seen.has(name)) {
        return name
      }
      if (info.methods.length === 0) {
        return 'interface{}'
      }
      if (name !== '') {
        seen.add(name)
      }
      const text = interfaceTypeString(info.methods, seen)
      if (name !== '') {
        seen.delete(name)
      }
      return text
    }
    case $.TypeKind.Struct:
      return structTypeInfoString(info, seen)
    case $.TypeKind.Pointer:
      return `*${typeInfoString(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Slice:
      return `[]${typeInfoString(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Array:
      return `[${info.length}]${typeInfoString(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Map:
      return `map[${typeInfoString(
        info.keyType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}]${typeInfoString(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Function: {
      const params = (info.params ?? [])
        .map((param) => typeInfoString(param, seen))
        .join(', ')
      const results = (info.results ?? []).map((result) =>
        typeInfoString(result, seen),
      )
      if (results.length === 0) {
        return `func(${params})`
      }
      if (results.length === 1) {
        return `func(${params}) ${results[0]}`
      }
      return `func(${params}) (${results.join(', ')})`
    }
    case $.TypeKind.Channel:
      return `chan ${typeInfoString(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    default:
      return 'unknown'
  }
}

function chanDirFromTypeInfo(direction?: 'send' | 'receive' | 'both'): ChanDir {
  switch (direction) {
    case 'send':
      return SendDir
    case 'receive':
      return RecvDir
    default:
      return BothDir
  }
}

/**
 * getInterfaceTypeByName looks up a registered interface type by name
 * and returns a Type for it. Returns an interface{} type if not found.
 */
export function getInterfaceTypeByName(name: string): Type {
  const typeInfo = builtinGetTypeByName(name)
  if (typeInfo && isInterfaceTypeInfo(typeInfo)) {
    return new InterfaceType(name, name, typeInfo.methods ?? [])
  }
  return new InterfaceType('interface{}')
}

export function getInterfaceLiteralTypeByName(name: string): Type {
  const typeInfo = builtinGetTypeByName(name)
  if (typeInfo && isInterfaceTypeInfo(typeInfo)) {
    return interfaceTypeFromInfo(typeInfo)
  }
  return new InterfaceType('interface{}')
}

export function funcLayout(
  _t: Type,
  _rcvr: Type | null,
): { Type: Type | null; InCount: number; OutCount: number } {
  return {
    Type: null,
    InCount: 0,
    OutCount: 0,
  }
}

// isNamedStructObject reports whether value is an instance of a generated
// struct class, which has the methods of its named type.
function isNamedStructObject(value: unknown): value is object {
  if (value === null || typeof value !== 'object') {
    return false
  }
  const ctor = (value as { constructor?: { __typeInfo?: unknown } }).constructor
  return ctor !== undefined && ctor !== Object && ctor.__typeInfo !== undefined
}

// unnamedStructViews keeps one view per struct object, so that pointers to
// the same struct through the view are equal.
const unnamedStructViews = new WeakMap<object, object>()

// unnamedStructView returns a view of a struct object that shares its fields
// but hides the methods of its named type, and has its own Go type tags.
function unnamedStructView(target: object): object {
  // A struct has one view.
  const existing = unnamedStructViews.get(target)
  if (existing !== undefined) {
    return existing
  }

  // The view has its own Go type tags and hides the methods of the named type.
  const tags: Record<PropertyKey, unknown> = {}
  const isTag = (prop: PropertyKey) =>
    prop === '__goType' || prop === '__goTypeInfo'
  const view = new Proxy(target, {
    get(obj, prop) {
      if (isTag(prop)) {
        return tags[prop]
      }
      const value = Reflect.get(obj, prop, obj)
      if (
        typeof value === 'function' &&
        typeof prop === 'string' &&
        prop !== 'constructor' &&
        prop !== 'clone' &&
        !prop.startsWith('_') &&
        !Object.prototype.hasOwnProperty.call(obj, prop)
      ) {
        return undefined
      }
      return value
    },
    set(obj, prop, value) {
      return Reflect.set(obj, prop, value, obj)
    },
    has(obj, prop) {
      if (isTag(prop)) {
        return prop in tags
      }
      return Reflect.has(obj, prop)
    },
    defineProperty(obj, prop, descriptor) {
      if (isTag(prop)) {
        tags[prop] = descriptor.value
        return true
      }
      return Reflect.defineProperty(obj, prop, descriptor)
    },
  })
  unnamedStructViews.set(target, view)
  return view
}

// Register internal hooks for lower layers of gs/reflect.
reflectInternalHooks.BasicType = BasicType
reflectInternalHooks.FunctionType = FunctionType
reflectInternalHooks.PointerTo = PointerTo
reflectInternalHooks.PointerType = PointerType
reflectInternalHooks.SliceOf = SliceOf
reflectInternalHooks.SliceType = SliceType
reflectInternalHooks.StructType = StructType
reflectInternalHooks.Value = Value
reflectInternalHooks.ValueOf = ValueOf
reflectInternalHooks.functionTypeInfoFromType = functionTypeInfoFromType
reflectInternalHooks.interfaceTypeFromInfo = interfaceTypeFromInfo
reflectInternalHooks.isNamedStructObject = isNamedStructObject
reflectInternalHooks.methodSignatureIdentityKey = methodSignatureIdentityKey
reflectInternalHooks.runtimeTypeString = runtimeTypeString
reflectInternalHooks.structTypeString = structTypeString
reflectInternalHooks.typeConvertibleTo = typeConvertibleTo
reflectInternalHooks.typeFromTypeInfo = typeFromTypeInfo
reflectInternalHooks.typeFromTypeInfoWithSeen = typeFromTypeInfoWithSeen
reflectInternalHooks.typeInfoFromReflectType = typeInfoFromReflectType
reflectInternalHooks.typeMethod = typeMethod
reflectInternalHooks.typeMethods = typeMethods
reflectInternalHooks.unnamedStructView = unnamedStructView
reflectInternalHooks.zeroMethod = zeroMethod
