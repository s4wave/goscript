import * as $ from '@goscript/builtin/index.js'
import {
  getTypeByName as builtinGetTypeByName,
  isInterfaceTypeInfo,
  isStructTypeInfo,
  structFieldRuntimeKey,
} from '../builtin/type.js'
import type * as iter from '@goscript/iter/index.js'
import {
  Method,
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
  internType,
  isInterfaceLiteral,
  nonChanTypePanic,
  nonFunctionTypePanic,
  nonStructTypePanic,
  reflectInternalHooks,
  rtype,
  typeCanSeq,
  typeCanSeq2,
  typeFieldByIndex,
  typeFieldsSeq,
  typeIdentityKey,
  typeInsSeq,
  typeIsNamed,
  typeMethodsSeq,
  typeOutsSeq,
  typeOverflowComplex,
  typeUnderlyingIdentityKey,
  type Type,
} from './type-core.js'
import type { BasicType, FunctionType, PointerType } from './type-kinds.js'
import type { Value } from './type-value.js'

// typeImplementsInterface implements Type.Implements.
export function typeImplementsInterface(
  t: Type,
  interfaceType: Type | null,
): boolean {
  if (interfaceType === null) {
    throw new Error('reflect: nil type passed to Type.Implements')
  }
  if (interfaceType.Kind() !== Interface) {
    throw new Error('reflect: non-interface type passed to Type.Implements')
  }
  const requiredMethods = typeMethods(interfaceType)
  if (requiredMethods.length === 0) {
    return true
  }
  const methods = typeMethods(t)
  return requiredMethods.every((requiredMethod) => {
    const method = methods.find(
      (candidate) => candidate.name === requiredMethod.name,
    )
    return (
      method !== undefined && methodSignatureIdentical(method, requiredMethod)
    )
  })
}

export function methodSignatureIdentical(
  actual: $.MethodSignature,
  required: $.MethodSignature,
): boolean {
  return (
    methodArgListIdentical(actual.args, required.args) &&
    methodArgListIdentical(actual.returns, required.returns)
  )
}

export function methodArgListIdentical(
  actual: $.MethodArg[],
  required: $.MethodArg[],
): boolean {
  if (actual.length !== required.length) {
    return false
  }
  return actual.every(
    (arg, index) =>
      methodArgIdentityKey(arg) === methodArgIdentityKey(required[index]),
  )
}

export function methodArgIdentityKey(arg: $.MethodArg): string {
  return typeInfoIdentityKey(arg.type, new Set())
}

export function methodSignatureIdentityKey(method: $.MethodSignature): string {
  const args = method.args.map(methodArgIdentityKey).join(',')
  const returns = method.returns.map(methodArgIdentityKey).join(',')
  return `${method.name}(${args})(${returns})`
}

export function mergeMethodSignatureList(
  existing: $.MethodSignature[],
  incoming: $.MethodSignature[],
): $.MethodSignature[] {
  if (incoming.length === 0) {
    return existing
  }
  const merged = [...existing]
  for (const method of incoming) {
    const existingIndex = merged.findIndex(
      (candidate) => candidate.name === method.name,
    )
    if (existingIndex === -1) {
      merged.push(method)
      continue
    }
    if (
      methodSignatureIdentityKey(merged[existingIndex]) !==
      methodSignatureIdentityKey(method)
    ) {
      merged[existingIndex] = method
    }
  }
  return merged.sort((left, right) => $.stringCompare(left.name, right.name))
}

export function typeInfoIdentityKey(
  info: $.TypeInfo | string,
  seen: Set<string>,
): string {
  if (typeof info === 'string') {
    const registered = builtinGetTypeByName(info)
    if (!registered) {
      return `named:${info}`
    }
    const registeredName = registered.name ?? info
    if (registeredName !== '') {
      return `named:${registeredName}`
    }
    if (seen.has(info)) {
      return `named:${info}`
    }
    seen.add(info)
    const key = typeInfoIdentityKey(registered, seen)
    seen.delete(info)
    return key
  }
  switch (info.kind) {
    case $.TypeKind.Basic:
      if (info.typeName) {
        return `named:${info.typeName}`
      }
      return `basic:${
        info.name === 'byte' ? 'uint8'
        : info.name === 'rune' ? 'int32'
        : (info.name ?? 'unknown')
      }`
    case $.TypeKind.Interface:
      if (info.name) {
        return `named:${info.name}`
      }
      return `interface:${(info.methods ?? [])
        .map(methodSignatureIdentityKey)
        .join('|')}`
    case $.TypeKind.Struct:
      if (info.name) {
        return `named:${info.name}`
      }
      return `struct:${(info.fields ?? [])
        .map((field) =>
          [
            field.name,
            field.pkgPath ?? '',
            field.tag ?? '',
            field.anonymous === true ? 'anonymous' : 'named',
            typeInfoIdentityKey(field.type, seen),
          ].join('\u0000'),
        )
        .join('\u0001')}`
    case $.TypeKind.Pointer:
      return `ptr:${typeInfoIdentityKey(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Slice:
      return `slice:${typeInfoIdentityKey(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Array:
      return `array:${info.length}:${typeInfoIdentityKey(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Map:
      return `map:${typeInfoIdentityKey(
        info.keyType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}:${typeInfoIdentityKey(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    case $.TypeKind.Function:
      if (info.name) {
        return `named:${info.name}`
      }
      return `func:${info.isVariadic === true}:${(info.params ?? [])
        .map((param) => typeInfoIdentityKey(param, seen))
        .join(',')}:${(info.results ?? [])
        .map((result) => typeInfoIdentityKey(result, seen))
        .join(',')}`
    case $.TypeKind.Channel:
      return `chan:${info.direction ?? 'both'}:${typeInfoIdentityKey(
        info.elemType ?? { kind: $.TypeKind.Basic, name: 'unknown' },
        seen,
      )}`
    default:
      return 'unknown'
  }
}

// typeFieldByName implements Type.FieldByName.
export function typeFieldByName(t: Type, name: string): [StructField, boolean] {
  if (t.Kind() !== Struct) {
    throw new Error('reflect: FieldByName of non-struct type ' + t.String())
  }

  // Look for the name among the top level fields, which is all there is to do
  // unless some are embedded.
  let embedded = false
  if (t instanceof StructType) {
    const fields = t.fields
    for (let i = 0; i < fields.length; i++) {
      if (fields[i].name === name) return [t.Field(i), true]
      if (fields[i].anonymous) embedded = true
    }
    if (!embedded) return [new StructField(), false]
  }
  return typeFieldByNameFunc(t, (fieldName) => fieldName === name)
}

// typeFieldByNameFunc implements Type.FieldByNameFunc. It searches the struct
// and then its embedded structs one level at a time, as Go does, and finds
// nothing if several fields match at the first level with any.
export function typeFieldByNameFunc(
  t: Type,
  match: (name: string) => boolean,
): [StructField, boolean] {
  if (t.Kind() !== Struct) {
    throw new Error('reflect: FieldByNameFunc of non-struct type ' + t.String())
  }
  let found: StructField | undefined
  let next: { typ: Type; index: number[] }[] = [{ typ: t, index: [] }]
  let nextCount = new globalThis.Map<Type, number>()
  const visited = new Set<Type>()
  while (next.length > 0 && found === undefined) {
    const current = next
    const count = nextCount
    next = []
    nextCount = new globalThis.Map()
    for (const { typ, index } of current) {
      if (visited.has(typ)) continue
      visited.add(typ)
      const repeated = (count.get(typ) ?? 0) > 1
      for (let i = 0; i < typ.NumField(); i++) {
        const field = typ.Field(i)
        if (match(field.Name)) {
          // Several fields at one level hide each other.
          if (repeated || found !== undefined) {
            return [new StructField(), false]
          }
          field.Index = $.arrayToSlice([...index, i])
          found = field
          continue
        }

        // Queue an embedded struct for the next level, counting a type that
        // is embedded more than once but searching it only once.
        const embedded = found === undefined ? embeddedStruct(field) : undefined
        if (embedded === undefined) continue
        if (nextCount.has(embedded)) {
          nextCount.set(embedded, 2)
          continue
        }
        nextCount.set(embedded, repeated ? 2 : 1)
        next.push({ typ: embedded, index: [...index, i] })
      }
    }
  }
  return found === undefined ? [new StructField(), false] : [found, true]
}

// embeddedStruct returns the struct type that field embeds, itself or by a
// pointer to it, if any.
function embeddedStruct(field: StructField): Type | undefined {
  if (!field.Anonymous) return undefined
  const type = field.Type!
  const elem = type.Kind() === Ptr ? type.Elem() : type
  return elem.Kind() === Struct ? elem : undefined
}

export function visibleStructFields(t: Type): StructField[] {
  const fields: StructField[] = []
  const byName = new globalThis.Map<string, number>()
  const visiting = new Set<Type>()
  const index: number[] = []

  const walk = (typ: Type): void => {
    if (visiting.has(typ)) {
      return
    }
    visiting.add(typ)
    for (let i = 0; i < typ.NumField(); i++) {
      const field = typ.Field(i).clone()
      index.push(i)

      let add = true
      const oldIndex = byName.get(field.Name)
      if (oldIndex !== undefined) {
        const old = fields[oldIndex]
        if (index.length === $.len(old.Index)) {
          old.Name = ''
          add = false
        } else if (index.length < $.len(old.Index)) {
          old.Name = ''
        } else {
          add = false
        }
      }
      if (add) {
        field.Index = $.arrayToSlice([...index])
        byName.set(field.Name, fields.length)
        fields.push(field)
      }

      if (field.Anonymous) {
        let fieldType = field.Type!
        if (fieldType.Kind() === Ptr) {
          fieldType = fieldType.Elem()
        }
        if (fieldType.Kind() === Struct) {
          walk(fieldType)
        }
      }

      index.pop()
    }
    visiting.delete(typ)
  }

  walk(t)
  return fields.filter((field) => field.Name !== '')
}

export function zeroMethod(): Method {
  return new Method({
    Func: new reflectInternalHooks.Value!(),
  })
}

export function methodFromSignature(
  signature: $.MethodSignature,
  index: number,
  receiver: Type,
): Method {
  const iface = receiver.Kind() === Interface
  const type = methodTypeFromSignature(signature, receiver, !iface)
  return new Method({
    Name: goName(signature.name),
    PkgPath:
      isExportedName(signature.name) ? '' : receiver.PkgPath() || 'unknown',
    Type: type,
    Func:
      iface ?
        new reflectInternalHooks.Value!()
      : methodFuncValue(signature.name, receiver, type),
    Index: index,
  })
}

// methodFuncValue returns the method name of the type receiver as a function
// of type type, which takes the receiver as its first argument, as
// Method.Func is.
export function methodFuncValue(
  name: string,
  receiver: Type,
  type: Type,
): Value {
  const fn = (recv: ReflectValue, ...args: unknown[]): unknown => {
    const bound = new reflectInternalHooks.Value!(recv, receiver)
      .MethodByName(name)
      .currentValue()
    return (bound as (...args: unknown[]) => unknown)(...args)
  }
  return new reflectInternalHooks.Value!(fn, type)
}

// MethodTypes holds the method types made from a signature, at a version
// of the type registry: the one without receiver, and those with each
// receiver.
export interface MethodTypes {
  version: number
  bare?: Type
  byReceiver: WeakMap<Type, Type>
}

// methodTypes caches the method types made from each signature, which
// resolve its types by name, so registering a type empties it.
export const methodTypes = new WeakMap<$.MethodSignature, MethodTypes>()

// methodTypeFromSignature returns the type of the method of signature, with
// receiver as its first parameter when includeReceiver is set.
export function methodTypeFromSignature(
  signature: $.MethodSignature,
  receiver: Type,
  includeReceiver: boolean,
): Type {
  const version = $.typeRegistryVersion()
  let cached = methodTypes.get(signature)
  if (cached === undefined || cached.version !== version) {
    cached = { version, byReceiver: new WeakMap() }
    methodTypes.set(signature, cached)
  }
  if (!includeReceiver) {
    cached.bare ??= makeMethodType(signature, receiver, false)
    return cached.bare
  }
  let typ = cached.byReceiver.get(receiver)
  if (typ === undefined) {
    typ = makeMethodType(signature, receiver, true)
    cached.byReceiver.set(receiver, typ)
  }
  return typ
}

// makeMethodType makes the type that methodTypeFromSignature returns.
export function makeMethodType(
  signature: $.MethodSignature,
  receiver: Type,
  includeReceiver: boolean,
): Type {
  const params = signature.args.map(methodArgType)
  if (includeReceiver) {
    params.unshift(receiver)
  }
  // The type is the one that TypeOf gives a function of it.
  return internType(
    new reflectInternalHooks.FunctionType!({
      params,
      results: signature.returns.map(methodArgType),
      variadic: signature.variadic === true,
    }),
  )
}

export function methodArgType(arg: $.MethodArg): Type {
  return reflectInternalHooks.typeFromTypeInfoWithSeen!(arg.type, new Set())
}

// runtimeTypeString returns the runtime type string of t, which names the
// types of packages that share a name with another package by the package's
// runtime name (see goTypeString), for looking up and identifying types.
export function runtimeTypeString(t: Type): string {
  return t.runtimeString !== undefined ? t.runtimeString() : t.String()
}

// typeNameName returns the Go name of a named type from its runtime name:
// the part after the package qualifier, without the hash that the runtime
// name of a local type has when another type of its package has its name.
export function typeNameName(typeName: string): string {
  // The type arguments of an instantiated type follow its qualified name.
  const bracket = typeName.indexOf('[')
  const baseName = bracket >= 0 ? typeName.substring(0, bracket) : typeName
  const typeArgs = bracket >= 0 ? typeName.substring(bracket) : ''
  const dotIndex = baseName.lastIndexOf('.')
  return $.goTypeString(
    (dotIndex >= 0 ? baseName.substring(dotIndex + 1) : baseName) + typeArgs,
  )
}

// MethodViews holds the lists made from one list of the methods of a type.
interface MethodViews {
  value?: $.MethodSignature[]
  visible?: $.MethodSignature[]
}

// methodViews caches the lists made from each registered list of methods.
const methodViews = new WeakMap<$.MethodSignature[], MethodViews>()

// viewsOf returns the lists made from methods so far.
function viewsOf(methods: $.MethodSignature[]): MethodViews {
  let views = methodViews.get(methods)
  if (views === undefined) {
    views = {}
    methodViews.set(methods, views)
  }
  return views
}

// typeMethods returns the method set of t. A type that is not a pointer has
// only the methods with value receivers, as in Go, so the methods that need a
// pointer receiver are left out of its registered methods.
export function typeMethods(t: Type): $.MethodSignature[] {
  const methods = registeredTypeMethods(t)
  if (t.Kind() === Ptr || methods.length === 0) return methods
  return (viewsOf(methods).value ??=
    methods.some((m) => m.pointerReceiver === true) ?
      methods.filter((method) => method.pointerReceiver !== true)
    : methods)
}

// visibleMethods returns the methods that reflect shows of the method set of t,
// in the order of their names: the exported ones, or all of an interface type.
export function visibleMethods(t: Type): $.MethodSignature[] {
  const methods = typeMethods(t)
  if (methods.length === 0) return methods
  if (t.Kind() === Interface) return sortedMethods(methods)
  return (viewsOf(methods).visible ??= sortedMethods(
    methods.filter((method) => isExportedName(method.name)),
  ))
}

// sortedMethods returns methods in the order of their names.
function sortedMethods(methods: $.MethodSignature[]): $.MethodSignature[] {
  if (methods.every((m, i) => i === 0 || methods[i - 1].name < m.name)) {
    return methods
  }
  return [...methods].sort((a, b) => $.stringCompare(a.name, b.name))
}

// needsPointerReceiver reports whether t is not a pointer and the method called
// name is only in the method set of a pointer to it.
export function needsPointerReceiver(t: Type, name: string): boolean {
  if (t.Kind() === Ptr) return false
  const info = builtinGetTypeByName(runtimeTypeString(t))
  const methods =
    $.namedValueMethods(runtimeTypeString(t))?.signatures ??
    (info && isStructTypeInfo(info) ? info.methods : undefined)
  return (
    methods?.some((m) => m.name === name && m.pointerReceiver === true) ?? false
  )
}

// isFieldName reports whether t is a struct, or a pointer to one, with a field
// called name, which can have no method of that name.
export function isFieldName(t: Type, name: string): boolean {
  const struct = t.Kind() === Ptr ? t.Elem() : t
  if (struct.Kind() !== Struct) return false
  for (let i = 0; i < struct.NumField(); i++) {
    if (goName(struct.Field(i).Name) === name) return true
  }
  return false
}

// nilReceiverMethod returns the method called name of the nil pointer type t,
// bound to nil, or undefined if it has none.
export function nilReceiverMethod(
  t: Type,
  name: string,
): ((...args: any[]) => any) | undefined {
  // Look the method up in the class of the struct, or the method table of
  // another type.
  if (t.Kind() !== Ptr) return undefined
  const [signature] = methodSignatureByName(t, name)
  if (signature === undefined) return undefined
  if (signature.pointerReceiver !== true) {
    return () => {
      throw new Error(
        `value method ${t.Elem().String()}.${name} called using nil *${t.Elem().Name()} pointer`,
      )
    }
  }
  const named = $.namedValueMethods(runtimeTypeString(t))?.methods[name]
  if (named !== undefined) return (...args: any[]) => named(null, ...args)
  const info = builtinGetTypeByName(runtimeTypeString(t.Elem()))
  if (!info || !isStructTypeInfo(info)) return undefined
  const method: unknown = info.ctor?.prototype[name]
  return typeof method === 'function' ? method.bind(null) : undefined
}

// PromotedMethod is a method that a struct type without a name has through the
// embedded field at path.
interface PromotedMethod {
  signature: $.MethodSignature
  path: number[]
}

// promotedMethods returns the methods that t, a struct type without a name or a
// pointer to one, has through its embedded fields, or undefined for any other
// type. A name shows the method at the shallowest level, unless several methods
// or fields have it there. Named types list these methods themselves.
function promotedMethods(t: Type): Map<string, PromotedMethod> | undefined {
  // Most types have a name or embed nothing.
  const struct = t.Kind() === Ptr ? t.Elem() : t
  if (
    !(struct instanceof StructType) ||
    struct.isNamed ||
    t.Name() !== '' ||
    !struct.fields.some((field) => field.anonymous)
  ) {
    return undefined
  }

  // Collect the methods of each embedded field, those that need a pointer
  // included, since a method hides others whether or not t can call it.
  const names = new Set(struct.fields.map((field) => field.name))
  const found = new globalThis.Map<string, PromotedMethod[]>()
  struct.fields.forEach((field, i) => {
    if (!field.anonymous) return
    for (const signature of addressedMethods(field.type)) {
      if (names.has(signature.name)) continue
      const others = found.get(signature.name)
      if (others === undefined) {
        found.set(signature.name, [{ signature, path: [i] }])
      } else {
        others.push({ signature, path: [i] })
      }
    }
  })

  // Keep the one of each name that shows and that t can call.
  const nested = struct.fields.filter((field) => field.anonymous).length > 1
  const methods = new globalThis.Map<string, PromotedMethod>()
  for (const [name, candidates] of found) {
    const method =
      nested ? shownMethod(struct, name, candidates) : candidates[0]
    if (method === undefined) continue
    if (t.Kind() !== Ptr && method.signature.pointerReceiver === true) continue
    methods.set(name, method)
  }
  return methods
}

// shownMethod returns the one of candidates, the methods called name of the
// embedded fields of struct, that struct has, or undefined if none shows.
function shownMethod(
  struct: StructType,
  name: string,
  candidates: PromotedMethod[],
): PromotedMethod | undefined {
  // The compiler tells for its own types, but lists only the methods of
  // fields whose values have them as members.
  if (struct.promoted !== undefined) {
    const known = struct.promoted.find((method) => method.name === name)
    const shown = candidates.find(
      ({ path }) => struct.field(path[0]).key === known?.embedded,
    )
    if (shown !== undefined) return shown
    if (
      candidates.every(({ path }) => listsMethods(struct.field(path[0]).type))
    ) {
      return undefined
    }
  }

  // The method at the shallowest level shows if it is the only one there.
  const levels = candidates.map(({ path }) =>
    methodLevel(struct.field(path[0]).type, name),
  )
  const level = Math.min(...levels)
  if (levels.filter((other) => other === level).length > 1) return undefined

  // A field at that level or a shallower one hides it.
  const [field, ok] = typeFieldByName(struct, name)
  if (ok && $.len(field.Index) <= level + 1) return undefined
  return candidates[levels.indexOf(level)]
}

// listsMethods reports whether the compiler lists the methods that a struct
// type without a name has through an embedded field of type t: those of an
// interface or of a struct type that is not generic.
function listsMethods(t: Type): boolean {
  const type = t.Kind() === Ptr ? t.Elem() : t
  if (type.Kind() === Interface) return true
  return type.Kind() === Struct && !runtimeTypeString(type).endsWith(']')
}

// methodLevel returns how deep the method called name of an embedded field of
// type t is, 1 for a method of t itself. A named type does not tell which of its
// methods are promoted, so one that an embedded field of it also has is taken
// to be.
function methodLevel(t: Type, name: string, seen = new Set<Type>()): number {
  const struct = t.Kind() === Ptr ? t.Elem() : t
  if (!(struct instanceof StructType) || seen.has(struct)) return 1
  seen.add(struct)
  let level = Infinity
  for (const field of struct.fields) {
    if (!field.anonymous) continue
    if (!addressedMethods(field.type).some((method) => method.name === name)) {
      continue
    }
    level = Math.min(level, 1 + methodLevel(field.type, name, seen))
  }
  // The struct is only skipped within itself: another field may embed it too.
  seen.delete(struct)
  return level === Infinity ? 1 : level
}

// embeddedMethodSignatures returns the signatures of the methods that struct, a
// struct type without a name, has through its embedded fields, as its type
// information gives them.
export function embeddedMethodSignatures(
  struct: StructType,
): $.MethodSignature[] {
  const methods = promotedMethods(reflectInternalHooks.PointerTo!(struct))
  if (methods === undefined) return []
  return [...methods.values()].map(({ signature, path }) =>
    $.promotedMethod(struct.field(path[0]).key, signature),
  )
}

// addressedMethods returns the methods of an embedded field of type t, which
// are those of a pointer to it, where a method that needs one is marked so.
function addressedMethods(t: Type): $.MethodSignature[] {
  if (t.Kind() === Ptr || t.Kind() === Interface) {
    return typeMethods(t).map((m) => ({ ...m, pointerReceiver: false }))
  }
  return typeMethods(reflectInternalHooks.PointerTo!(t))
}

// promotedMethodPath returns the path to the embedded field that gives t, a
// struct type without a name or a pointer to one, the method called name.
export function promotedMethodPath(
  t: Type,
  name: string,
): number[] | undefined {
  return promotedMethods(t)?.get(name)?.path
}

// isASCII reports whether text has only ASCII characters.
function isASCII(text: string): boolean {
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) >= 0x80) return false
  }
  return true
}

// goName returns a name from type information, which holds text, as a Go string,
// which holds the bytes of its UTF-8 encoding.
export function goName(name: string): string {
  return isASCII(name) ? name : $.bytesToString($.bytesFromText(name))
}

// isExportedName reports whether a Go identifier starts with an upper case
// letter.
export function isExportedName(name: string): boolean {
  return /^\p{Lu}/u.test(name)
}

// genericInstances holds an instance of each instantiated generic struct type
// that reflect has seen a value of, stripped to its class and, if it has
// methods, their description, by the runtime name of the type. The type information of such a
// type tells neither, since it is that of the generic type.
const genericInstances = new globalThis.Map<string, object>()

// noteGenericInstance remembers the class and methods of value, whose type is t
// or, if t is a pointer, the type it points to.
export function noteGenericInstance(t: Type, value: unknown): void {
  // The name of such a type ends in its type arguments.
  const struct = t.Kind() === Ptr ? t.Elem() : t
  if (struct.Kind() !== Struct) return
  const name = runtimeTypeString(struct)
  if (!name.endsWith(']') || genericInstances.has(name)) return
  const target = $.isVarRef(value) ? value.value : value
  if (!$.isStructObject(target)) return

  // Keep an empty instance, not the value.
  const instance: object = Object.create(Object.getPrototypeOf(target))
  const methods: unknown = Reflect.get(target, $.genericInstanceKey)
  if (methods !== undefined) {
    Reflect.set(instance, $.genericInstanceKey, methods)
  }
  genericInstances.set(name, instance)
}

// genericInstanceOf returns the empty instance noted of the generic struct type
// t, if any.
export function genericInstanceOf(t: Type): object | undefined {
  if (genericInstances.size === 0) return undefined
  return genericInstances.get(runtimeTypeString(t))
}

// registeredTypeMethods returns the methods registered for t, including those
// that are only in the method set of a pointer to it.
export function registeredTypeMethods(t: Type): $.MethodSignature[] {
  // A named pointer type has no methods, nor has a pointer to a pointer or to
  // an interface.
  if (t.Kind() === Ptr) {
    const elem = t.Elem().Kind()
    if (t.Name() !== '' || elem === Ptr || elem === Interface) return []
  }

  // An instance of a generic struct type tells its own methods.
  const generic = $.genericInstanceMethods(
    genericInstanceOf(t.Kind() === Ptr ? t.Elem() : t),
  )
  if (generic !== undefined) {
    return (t.Kind() === Ptr ? generic.pointer : generic.value).signatures
  }

  // A struct type without a name has the methods of its embedded fields.
  const promoted = promotedMethods(t)
  if (promoted !== undefined) {
    return [...promoted.values()].map((method) => method.signature)
  }

  // A named non-struct type, such as a named map, slice or basic type, or a
  // pointer to one, has its method set registered by its type string.
  const named = $.namedValueMethods(runtimeTypeString(t))
  if (named !== undefined) {
    // A hand-written type can have registered only some of its methods, which
    // the type arguments of TypeFor tell in full.
    const own =
      t instanceof reflectInternalHooks.BasicType! ?
        (t as BasicType).methodSignatures()
      : []
    return own.length > named.signatures.length ? own : named.signatures
  }

  // Any other type is looked up by name: its own, its element's if it is a
  // pointer, or the registered name of an interface.
  let typeInfo = builtinGetTypeByName(runtimeTypeString(t))
  if (!typeInfo && t.Kind() === Ptr) {
    typeInfo = builtinGetTypeByName(runtimeTypeString(t.Elem()))
  }
  if (!typeInfo && t instanceof InterfaceType) {
    const registeredName = t.registeredName()
    if (registeredName) {
      typeInfo = builtinGetTypeByName(registeredName)
    }
  }

  // A type that is not registered carries its own method signatures.
  if (!typeInfo && t instanceof InterfaceType) {
    return t.methodSignatures()
  }
  if (!typeInfo && t instanceof reflectInternalHooks.PointerType!) {
    return mergeMethodSignatureList(
      typeMethods(t.Elem()),
      (t as PointerType).methodSignatures(),
    )
  }
  if (!typeInfo && t instanceof reflectInternalHooks.BasicType!) {
    return (t as BasicType).methodSignatures()
  }
  if (!typeInfo && t instanceof reflectInternalHooks.FunctionType!) {
    return (t as FunctionType).methodSignatures()
  }
  if (!typeInfo) {
    return []
  }

  // A registered interface, or a pointer to a registered struct, has all the
  // methods listed in its type info.
  if (isInterfaceTypeInfo(typeInfo)) {
    return typeInfo.methods || []
  }
  if (!isStructTypeInfo(typeInfo)) {
    return []
  }
  return typeInfo.methods || []
}

export function methodSignatureByName(
  t: Type,
  name: string,
): [$.MethodSignature | undefined, number] {
  const methods = visibleMethods(t)
  let index = methods.findIndex((method) => method.name === name)
  if (index === -1 && !isASCII(name)) {
    index = methods.findIndex((method) => goName(method.name) === name)
  }
  if (index === -1) {
    return [undefined, -1]
  }
  return [methods[index], index]
}

// typeMethod returns the i'th method of the method set of t, and panics, as
// Go does, when i is out of range.
export function typeMethod(t: Type, i: number): Method {
  const methods = visibleMethods(t)
  if (i < 0 || i >= methods.length) {
    throw new Error('reflect: Method index out of range')
  }
  return methodFromSignature(methods[i], i, t)
}

export function typeMethodByName(t: Type, name: string): [Method, boolean] {
  const [signature, index] = methodSignatureByName(t, name)
  if (!signature) {
    return [zeroMethod(), false]
  }
  return [methodFromSignature(signature, index, t), true]
}

// sharesChanElem reports whether t is a bidirectional channel type and u any
// channel type of the same elements, to which it is assignable unless both are
// named.
function sharesChanElem(t: Type, u: Type): boolean {
  return (
    t.Kind() === Chan &&
    u.Kind() === Chan &&
    t.ChanDir() === BothDir &&
    typeIdentityKey(t.Elem()) === typeIdentityKey(u.Elem())
  )
}

// typeAssignableTo implements Type.AssignableTo.
export function typeAssignableTo(t: Type, u: Type | null): boolean {
  if (u === null) {
    throw new Error('reflect: nil type passed to Type.AssignableTo')
  }

  // A type is assignable to itself, which needs no identity keys.
  if (t === u) {
    return true
  }

  // Identical types have one kind, so a type is assignable to a type of
  // another kind only if that is an interface it implements.
  if (t.Kind() !== u.Kind()) {
    return u.Kind() === Interface && t.Implements(u)
  }
  if (typeIdentityKey(t) === typeIdentityKey(u)) {
    return true
  }
  if (
    (!typeIsNamed(t) || !typeIsNamed(u)) &&
    (typeUnderlyingIdentityKey(t) === typeUnderlyingIdentityKey(u) ||
      sharesChanElem(t, u))
  ) {
    return true
  }
  if (u.Kind() !== Interface) {
    return false
  }
  return t.Implements(u)
}

// typeConvertibleTo follows reflect's type-level rules; slice length checks
// remain part of the value conversion to an array or array pointer.
export function typeConvertibleTo(source: Type, target: Type | null): boolean {
  if (target === null) {
    throw new Error('reflect: nil type passed to Type.ConvertibleTo')
  }
  const from = source.Kind()
  const to = target.Kind()
  if (from >= Int && from <= Float64 && to >= Int && to <= Float64) return true
  if (from >= Int && from <= Uintptr && to === String) return true
  if (
    (from === Complex64 || from === Complex128) &&
    (to === Complex64 || to === Complex128)
  )
    return true
  if (
    from === String &&
    to === Slice &&
    (target.Elem().Kind() === Uint8 || target.Elem().Kind() === Int32)
  )
    return true
  if (from === Slice) {
    const element = source.Elem()
    if (to === String && (element.Kind() === Uint8 || element.Kind() === Int32))
      return true
    const array = to === Ptr ? target.Elem() : target
    if (
      array.Kind() === Array &&
      typeIdentityKey(element) === typeIdentityKey(array.Elem())
    )
      return true
  }
  if (
    (!typeIsNamed(source) || !typeIsNamed(target)) &&
    sharesChanElem(source, target)
  )
    return true
  if (conversionUnderlyingEqual(source, target, new globalThis.Map()))
    return true
  if (
    from === Ptr &&
    to === Ptr &&
    !typeIsNamed(source) &&
    !typeIsNamed(target) &&
    conversionUnderlyingEqual(
      source.Elem(),
      target.Elem(),
      new globalThis.Map(),
    )
  )
    return true
  return to === Interface && source.Implements(target)
}

// conversionTypeEqual preserves named member identities while ignoring tags.
export function conversionTypeEqual(
  source: Type,
  target: Type,
  seen: Map<Type, Set<Type>>,
): boolean {
  return (
    source.Name() === target.Name() &&
    source.PkgPath() === target.PkgPath() &&
    conversionUnderlyingEqual(source, target, seen)
  )
}

// conversionUnderlyingEqual compares the underlying type without struct tags.
export function conversionUnderlyingEqual(
  source: Type,
  target: Type,
  seen: Map<Type, Set<Type>>,
): boolean {
  if (source === target) return true
  const kind = source.Kind()
  if (kind !== target.Kind()) return false
  if (
    (kind >= Bool && kind <= Complex128) ||
    kind === String ||
    kind === UnsafePointer
  )
    return true
  if (seen.get(source)?.has(target)) return true
  const targets = seen.get(source) ?? new Set<Type>()
  targets.add(target)
  seen.set(source, targets)
  switch (kind) {
    case Array:
      return (
        source.Len() === target.Len() &&
        conversionTypeEqual(source.Elem(), target.Elem(), seen)
      )
    case Chan:
      return (
        source.ChanDir() === target.ChanDir() &&
        conversionTypeEqual(source.Elem(), target.Elem(), seen)
      )
    case Ptr:
    case Slice:
      return conversionTypeEqual(source.Elem(), target.Elem(), seen)
    case Map:
      return (
        conversionTypeEqual(source.Key(), target.Key(), seen) &&
        conversionTypeEqual(source.Elem(), target.Elem(), seen)
      )
    case Func:
      if (
        source.NumIn() !== target.NumIn() ||
        source.NumOut() !== target.NumOut() ||
        source.IsVariadic() !== target.IsVariadic()
      )
        return false
      for (let index = 0; index < source.NumIn(); index++) {
        if (!conversionTypeEqual(source.In(index), target.In(index), seen))
          return false
      }
      for (let index = 0; index < source.NumOut(); index++) {
        if (!conversionTypeEqual(source.Out(index), target.Out(index), seen))
          return false
      }
      return true
    case Interface:
      return source.NumMethod() === 0 && target.NumMethod() === 0
    case Struct:
      if (source.NumField() !== target.NumField()) return false
      for (let index = 0; index < source.NumField(); index++) {
        const left = source.Field(index)
        const right = target.Field(index)
        if (
          left.Name !== right.Name ||
          left.PkgPath !== right.PkgPath ||
          left.Anonymous !== right.Anonymous ||
          !conversionTypeEqual(left.Type!, right.Type!, seen)
        )
          return false
      }
      return true
    default:
      return false
  }
}

export function structFieldStorageKey(t: Type, i: number): string {
  if (t instanceof StructType) {
    return t.field(i).key
  }
  return t.Field(i).Name
}

export interface StructFieldDescriptor {
  name: string
  key: string
  type: Type
  tag?: string
  pkgPath: string
  anonymous: boolean
  index: number[]
  offset: number
  exported: boolean
}

export function typeAlignment(typ: Type): number {
  switch (typ.Kind()) {
    case Bool:
    case Int8:
    case Uint8:
      return 1
    case Int16:
    case Uint16:
      return 2
    case Int32:
    case Uint32:
    case Float32:
    case Complex64:
      return 4
    case Array:
      return typeAlignment(typ.Elem())
    case Struct: {
      let align = 1
      for (let i = 0; i < typ.NumField(); i++) {
        align = Math.max(align, typeAlignment(typ.Field(i).Type!))
      }
      return align
    }
    default:
      return 8
  }
}

export function alignOffset(offset: number, alignment: number): number {
  if (alignment <= 1) {
    return offset
  }
  return Math.ceil(offset / alignment) * alignment
}

export function structDescriptorSize(fields: StructFieldDescriptor[]): number {
  let size = 0
  let alignment = 1
  for (const field of fields) {
    alignment = Math.max(alignment, typeAlignment(field.type))
    size = Math.max(size, field.offset + field.type.Size())
  }
  return alignOffset(size, alignment)
}

export class StructType implements Type {
  constructor(
    private _name: string,
    private _fields: StructFieldDescriptor[] = [],
    private _pkgPath = '',
    private _string = _name,
    // promoted lists the methods that the compiler found the type to have
    // through its embedded fields, if it has no name and the compiler made it.
    public readonly promoted?: readonly $.MethodSignature[],
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return this._string
  }

  public Kind(): Kind {
    return Struct
  }

  public Comparable(): boolean {
    return this._fields.every((field) => field.type.Comparable())
  }

  public Size(): number {
    return structDescriptorSize(this._fields)
  }

  public Elem(): Type {
    throw new Error('reflect: Elem of invalid type')
  }

  public NumField(): number {
    return this._fields.length
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public PkgPath(): string {
    if (this._pkgPath !== '') {
      return this._pkgPath
    }
    if (this._name === '') {
      return ''
    }
    return $.typePackagePath(this._name)
  }

  public Name(): string {
    if (this._name === '') {
      return ''
    }
    // Extract type name from full type name (e.g., "main.Person" -> "Person")
    return typeNameName(this._name)
  }

  public Field(i: number): StructField {
    if (i < 0 || i >= this.NumField()) {
      throw new Error('reflect: Field index out of bounds')
    }
    const f = this._fields[i]
    return new StructField({
      Name: f.name,
      PkgPath: f.pkgPath,
      Type: f.type,
      Tag: f.tag ?? '',
      Offset: f.offset,
      Index: [...f.index],
      Anonymous: f.anonymous,
    })
  }

  // isNamed reports whether the type has a name.
  public get isNamed(): boolean {
    return this._name !== ''
  }

  // fields describes the fields of the struct in order.
  public get fields(): readonly StructFieldDescriptor[] {
    return this._fields
  }

  // field returns the descriptor of field i.
  public field(i: number): StructFieldDescriptor {
    const field = this._fields[i]
    if (field === undefined) {
      throw new Error('reflect: Field index out of range')
    }
    return field
  }

  public descriptors(): StructFieldDescriptor[] {
    return this._fields.map((field) => ({
      ...field,
      index: [...field.index],
    }))
  }

  public populateFromTypeInfo(info: $.StructTypeInfo, seen: Set<string>): void {
    this._fields = structFieldsFromTypeInfo(info, seen)
  }

  public identityKey(seen: Set<Type>): string {
    if (this._name !== '') {
      return `struct:${this._name}`
    }
    const fields = this._fields
      .map((field) =>
        [
          field.name,
          field.pkgPath,
          field.tag ?? '',
          field.anonymous ? 'anonymous' : 'named',
          typeIdentityKey(field.type, seen),
        ].join('\u0000'),
      )
      .join('\u0001')
    return `struct:${this._pkgPath}:${this._name}:${fields}`
  }

  public underlyingIdentityKey(seen: Set<Type>): string {
    const fields = this._fields
      .map((field) =>
        [
          field.name,
          field.pkgPath,
          field.tag ?? '',
          field.anonymous ? 'anonymous' : 'named',
          typeIdentityKey(field.type, seen),
        ].join('\u0000'),
      )
      .join('\u0001')
    return `struct:${fields}`
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: ((name: string) => boolean) | null,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match!)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on struct Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowUint on struct Type')
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error(
      'reflect: call of reflect.Type.OverflowFloat on struct Type',
    )
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }

  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on struct Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on struct Type')
  }

  static createTypeFromFieldInfo(ti: any, seen = new Set<string>()): Type {
    if (typeof ti === 'string') {
      return basicTypeFromName(ti === 'number' ? 'int' : ti)
    } else if (ti && ti.kind) {
      // Handle TypeInfo objects from the builtin type system
      const name = ti.name || 'unknown'
      const typeName = ti.typeName || ''
      switch (ti.kind) {
        case 'basic':
          return basicTypeFromName(name === 'number' ? 'int' : name, typeName)
        case 'slice':
          if (ti.elemType) {
            return new reflectInternalHooks.SliceType!(
              StructType.createTypeFromFieldInfo(ti.elemType, seen),
            )
          }
          return new reflectInternalHooks.SliceType!(
            new reflectInternalHooks.BasicType!(Invalid, 'unknown', 8),
          )
        case 'pointer':
          if (ti.elemType) {
            return new reflectInternalHooks.PointerType!(
              StructType.createTypeFromFieldInfo(ti.elemType, seen),
            )
          }
          return new reflectInternalHooks.PointerType!(
            new reflectInternalHooks.BasicType!(Invalid, 'unknown', 8),
          )
        case 'interface':
          return reflectInternalHooks.interfaceTypeFromInfo!(ti, seen)
        case 'struct': {
          const structName = ti.name ?? ''
          const fields = structFieldsFromTypeInfo(ti, seen)
          return new StructType(
            structName,
            fields,
            '',
            structName === '' ?
              reflectInternalHooks.structTypeString!(fields)
            : structName,
            structName === '' ? ti.methods : undefined,
          )
        }
        default:
          return new reflectInternalHooks.BasicType!(Invalid, name, 8)
      }
    }
    return new reflectInternalHooks.BasicType!(Invalid, 'unknown', 8)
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

export function basicTypeFromName(name: string, typeName = ''): BasicType {
  switch (name) {
    case 'string':
      return new reflectInternalHooks.BasicType!(String, 'string', 16, typeName)
    case 'bool':
    case 'boolean':
      return new reflectInternalHooks.BasicType!(Bool, 'bool', 1, typeName)
    case 'int':
      return new reflectInternalHooks.BasicType!(Int, 'int', 8, typeName)
    case 'int8':
      return new reflectInternalHooks.BasicType!(Int8, 'int8', 1, typeName)
    case 'int16':
      return new reflectInternalHooks.BasicType!(Int16, 'int16', 2, typeName)
    case 'int32':
      return new reflectInternalHooks.BasicType!(Int32, 'int32', 4, typeName)
    case 'int64':
      return new reflectInternalHooks.BasicType!(Int64, 'int64', 8, typeName)
    case 'uint':
      return new reflectInternalHooks.BasicType!(Uint, 'uint', 8, typeName)
    case 'uint8':
    case 'byte':
      return new reflectInternalHooks.BasicType!(Uint8, 'uint8', 1, typeName)
    case 'uint16':
      return new reflectInternalHooks.BasicType!(Uint16, 'uint16', 2, typeName)
    case 'uint32':
      return new reflectInternalHooks.BasicType!(Uint32, 'uint32', 4, typeName)
    case 'uint64':
      return new reflectInternalHooks.BasicType!(Uint64, 'uint64', 8, typeName)
    case 'uintptr':
      return new reflectInternalHooks.BasicType!(
        Uintptr,
        'uintptr',
        8,
        typeName,
      )
    case 'float32':
      return new reflectInternalHooks.BasicType!(
        Float32,
        'float32',
        4,
        typeName,
      )
    case 'float64':
      return new reflectInternalHooks.BasicType!(
        Float64,
        'float64',
        8,
        typeName,
      )
    case 'complex64':
      return new reflectInternalHooks.BasicType!(
        Complex64,
        'complex64',
        8,
        typeName,
      )
    case 'complex128':
      return new reflectInternalHooks.BasicType!(
        Complex128,
        'complex128',
        16,
        typeName,
      )
    case 'unsafe.Pointer':
      return new reflectInternalHooks.BasicType!(
        UnsafePointer,
        name,
        8,
        typeName,
      )
    default:
      return new reflectInternalHooks.BasicType!(Invalid, name, 8, typeName)
  }
}

export function typeFromGoTypeName(typeName: string): Type | null {
  const trimmed = typeName.trim()
  if (trimmed === '') return null

  if (trimmed.startsWith('<-chan ')) {
    return new ChannelType(
      typeFromGoTypeName(trimmed.slice(7)) ?? anyType(),
      RecvDir,
    )
  }
  if (trimmed.startsWith('chan<- ')) {
    return new ChannelType(
      typeFromGoTypeName(trimmed.slice(7)) ?? anyType(),
      SendDir,
    )
  }
  if (trimmed.startsWith('chan ')) {
    return new ChannelType(
      typeFromGoTypeName(trimmed.slice(5)) ?? anyType(),
      BothDir,
    )
  }
  if (trimmed.startsWith('[]')) {
    return new reflectInternalHooks.SliceType!(
      typeFromGoTypeName(trimmed.slice(2)) ?? anyType(),
    )
  }
  if (trimmed.startsWith('*')) {
    return new reflectInternalHooks.PointerType!(
      typeFromGoTypeName(trimmed.slice(1)) ?? anyType(),
    )
  }
  if (trimmed === 'struct{}' || trimmed === 'struct {}') {
    return new StructType('', [], '', 'struct {}')
  }
  if (trimmed === 'interface{}' || trimmed === 'any') {
    return anyType()
  }
  if (trimmed === 'error') {
    return new InterfaceType('error', 'error')
  }

  const registered = builtinGetTypeByName(trimmed)
  if (registered) {
    return reflectInternalHooks.typeFromTypeInfo!(registered)
  }

  const basic = basicTypeFromName(trimmed)
  if (basic.Kind() !== Invalid) {
    return basic
  }

  return null
}

export function channelTypeFromGoTypeName(typeName: string): Type | null {
  const typ = typeFromGoTypeName(typeName)
  if (typ?.Kind() === Chan) {
    return typ
  }
  return null
}

export function anyType(): Type {
  return new reflectInternalHooks.BasicType!(Interface, 'interface{}', 16)
}

export function structFieldsFromTypeInfo(
  ti: $.StructTypeInfo,
  seen = new Set<string>(),
): StructFieldDescriptor[] {
  return (ti.fields || []).map((fieldInfo, index) => {
    return {
      name: goName(fieldInfo.name),
      key: structFieldRuntimeKey(fieldInfo),
      type: reflectInternalHooks.typeFromTypeInfoWithSeen!(
        fieldInfo.type,
        seen,
      ),
      tag: fieldInfo.tag,
      pkgPath: fieldInfo.pkgPath ?? '',
      anonymous: fieldInfo.anonymous ?? false,
      index: fieldInfo.index ? [...fieldInfo.index] : [index],
      offset: fieldInfo.offset ?? index * 8,
      // Trimmed type information leaves this to the name.
      exported: fieldInfo.exported ?? /^\p{Lu}/u.test(fieldInfo.name),
    }
  })
}

export class ChannelType implements Type {
  constructor(
    private _elemType: Type,
    private _dir: ChanDir,
    private _typeName: string = '',
  ) {}

  public String(): string {
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    if (this._typeName) return this._typeName
    // Format: chan T, <-chan T, or chan<- T
    const elem = runtimeTypeString(this._elemType)
    switch (this._dir) {
      case RecvDir:
        return `<-chan ${elem}`
      case SendDir:
        return `chan<- ${elem}`
      case BothDir:
      default:
        // Parentheses tell chan (<-chan T) from chan<- chan T.
        return elem.startsWith('<-') ? `chan (${elem})` : `chan ${elem}`
    }
  }

  public Kind(): Kind {
    return Chan
  }

  public Comparable(): boolean {
    return true
  }

  public Size(): number {
    // Channels are represented as pointers, so pointer size
    return 8
  }

  public Elem(): Type {
    return this._elemType
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public PkgPath(): string {
    return this._typeName ? $.typePackagePath(this._typeName) : ''
  }

  public Name(): string {
    return this._typeName ? typeNameName(this._typeName) : ''
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: ((name: string) => boolean) | null,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match!)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public ChanDir(): ChanDir {
    return this._dir
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowInt on chan Type')
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowUint on chan Type')
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error('reflect: call of reflect.Type.OverflowFloat on chan Type')
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return 0
  }
  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(_name: string): [Method, boolean] {
    return [zeroMethod(), false]
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on chan Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on chan Type')
  }

  public CanSeq(): boolean {
    return typeCanSeq(this)
  }

  public CanSeq2(): boolean {
    return typeCanSeq2(this)
  }
}

// Interface type implementation
export class InterfaceType implements Type {
  constructor(
    private _name: string = 'interface{}',
    private _registeredName?: string,
    private _methods: $.MethodSignature[] = [],
  ) {}

  public String(): string {
    // Go spells the empty interface type with a space.
    return $.goTypeString(this.runtimeString())
  }

  public runtimeString(): string {
    return this._name === 'interface{}' ? 'interface {}' : this._name
  }

  public Kind(): Kind {
    return Interface
  }

  public Comparable(): boolean {
    return true
  }

  public Size(): number {
    return 16
  }

  public Elem(): Type {
    throw new Error('reflect: Elem of invalid type')
  }

  public NumField(): number {
    return nonStructTypePanic('NumField', this)
  }

  public NumIn(): number {
    return nonFunctionTypePanic('NumIn', this)
  }

  public In(_i: number): Type {
    return nonFunctionTypePanic('In', this)
  }

  public NumOut(): number {
    return nonFunctionTypePanic('NumOut', this)
  }

  public Out(_i: number): Type {
    return nonFunctionTypePanic('Out', this)
  }

  public IsVariadic(): boolean {
    return nonFunctionTypePanic('IsVariadic', this)
  }

  public PkgPath(): string {
    if (isInterfaceLiteral(this._name)) {
      return ''
    }
    return $.typePackagePath(this._name)
  }

  public Name(): string {
    // An interface type literal is unnamed.
    if (isInterfaceLiteral(this._name)) {
      return ''
    }
    return typeNameName(this._name)
  }

  public Field(_i: number): StructField {
    return nonStructTypePanic('Field', this)
  }

  public FieldByIndex(index: $.Slice<number>): StructField {
    return typeFieldByIndex(this, index)
  }

  public FieldByName(name: string): [StructField, boolean] {
    return typeFieldByName(this, name)
  }

  public FieldByNameFunc(
    match: ((name: string) => boolean) | null,
  ): [StructField, boolean] {
    return typeFieldByNameFunc(this, match!)
  }

  public Key(): Type {
    throw new Error('reflect: Key of non-map type')
  }

  public Implements(u: Type | null): boolean {
    return typeImplementsInterface(this, u)
  }

  public AssignableTo(u: Type | null): boolean {
    return typeAssignableTo(this, u)
  }

  public ConvertibleTo(u: Type | null): boolean {
    return typeConvertibleTo(this, u)
  }

  public common?(): rtype {
    return new rtype(this.Kind())
  }

  public OverflowInt(_x: bigint): boolean {
    throw new Error(
      'reflect: call of reflect.Type.OverflowInt on interface Type',
    )
  }

  public OverflowUint(_x: bigint): boolean {
    throw new Error(
      'reflect: call of reflect.Type.OverflowUint on interface Type',
    )
  }

  public OverflowFloat(_x: number): boolean {
    throw new Error(
      'reflect: call of reflect.Type.OverflowFloat on interface Type',
    )
  }

  public Align(): number {
    return typeAlignment(this)
  }

  public FieldAlign(): number {
    return typeAlignment(this)
  }

  public OverflowComplex(x: $.Complex): boolean {
    return typeOverflowComplex(this, x)
  }

  public Methods(): iter.Seq<Method> {
    return typeMethodsSeq(this)
  }

  public Fields(): iter.Seq<StructField> {
    return typeFieldsSeq(this)
  }

  public Ins(): iter.Seq<Type> {
    return typeInsSeq(this)
  }

  public Outs(): iter.Seq<Type> {
    return typeOutsSeq(this)
  }

  public NumMethod(): number {
    return visibleMethods(this).length
  }

  public Method(i: number): Method {
    return typeMethod(this, i)
  }
  public MethodByName(name: string): [Method, boolean] {
    return typeMethodByName(this, name)
  }

  public Len(): number {
    throw new Error('reflect: call of reflect.Type.Len on interface Type')
  }

  public Bits(): number {
    throw new Error('reflect: call of reflect.Type.Bits on interface Type')
  }

  public registeredName(): string | undefined {
    return this._registeredName
  }

  public methodSignatures(): $.MethodSignature[] {
    return this._methods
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
