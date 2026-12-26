import {
  isComplexValue,
  uint,
  uint64Shl,
  uint64Shr,
  int64Result,
  int64Value,
  uint64Result,
  uint64Value,
  type Bytes,
} from './runtime/numeric.js'
export * from './runtime/numeric.js'
import {
  GoSlice,
  isArrayOrGoSlice,
  isTypedSlice,
  sliceElems,
  sliceSlot,
  type TypedSlice,
} from './slice.js'
import type { Slice, SliceProxy } from './slice.js'
import {
  areTypeInfosIdentical,
  arrayValueTypeInfo,
  cloneArrayValue,
  copyElement,
  dynamicTypeString,
  holdsNil,
  ownKeys,
  isArrayValue,
  isMarkedAsStructValue,
  isTypeInfoComparable,
  pointerEqual,
  pointerIdentityEqual,
  resolveTypeInfo,
  structFieldRuntimeKey,
  structValueTypeInfo,
  isStructObject,
  TypeKind,
  type TypeInfo,
  namedValueBoxMarker,
} from './type.js'
import { writeHostStdoutText } from './hostio.js'
import { notImplemented, runtimePanic } from './panic.js'
import { formatPrintedArgs } from './runtime/print.js'
import {
  goSlice,
  isSliceProxy,
  runeToString,
  sliceRange,
  zeroLike,
} from './slice.js'
import { isVarRef, type VarRef } from './varRef.js'

/**
 * print writes formatted operands, awaiting asynchronous string methods.
 */
export async function print(...args: any[]): Promise<void> {
  writeHostStdoutText(
    args.length === 0 ? '' : await formatPrintedArgs(args, ''),
  )
}

/**
 * println writes formatted operands followed by a newline.
 */
export async function println(...args: any[]): Promise<void> {
  const message =
    (args.length === 0 ? '' : await formatPrintedArgs(args, ' ')) + '\n'
  writeHostStdoutText(message)
}

/**
 * clear zeroes slice elements or removes every map entry.
 */
export function clear<T>(
  v: Slice<T> | Map<unknown, unknown> | null,
  zeroFactory?: () => T,
): void {
  // A nil slice or map has nothing to clear.
  if (v === null || v === undefined) {
    return
  }

  // A map loses its entries, and a typed slice is zeroed in place.
  if (v instanceof Map) {
    v.clear()
    return
  }
  if (isTypedSlice(v)) {
    v.fill(0)
    return
  }

  // The factory knows the zero value of the element type. Elements that are
  // structs or arrays each get a zero value of their own.
  if (zeroFactory !== undefined) {
    const { backing, offset, length } = sliceRange(v as Slice<T>)
    const zero = zeroFactory()
    if (typeof zero !== 'object' || zero === null) {
      ;(backing as T[]).fill(zero, offset, offset + length)
      return
    }
    for (let i = 0; i < length; i++) {
      ;(backing as T[])[offset + i] = zeroFactory()
    }
    return
  }

  // Without a factory, each element gets the zero value of the type of a
  // sample element, so that a struct element is a new zero struct.
  if (isSliceProxy(v) || Array.isArray(v)) {
    const { backing, offset, length } = sliceRange(v as Slice<T>)
    const sample = clearSample(backing as T[], offset, length)
    for (let i = 0; i < length; i++) {
      ;(backing as T[])[offset + i] = zeroLike(sample) as T
    }
  }
}

// clearSample returns the first element of the window of backing that is
// not nil, which shows the element type, or null.
function clearSample<T>(backing: T[], offset: number, length: number): T | null {
  for (let i = 0; i < length; i++) {
    const item = backing[offset + i]
    if (item !== null && item !== undefined) {
      return item
    }
  }
  return null
}

/**
 * assignStruct copies a prepared struct value into existing storage. Nested
 * structs and arrays retain their addresses; pointer and slice fields receive
 * the source references. The compiler snapshots the right-hand side first.
 * It returns target, which the compiler assigns back to a local variable so
 * that TypeScript forgets what it narrowed about the old field values.
 */
export function assignStruct<T>(
  target: T,
  source: T,
  typeInfo?: TypeInfo | string,
): T {
  if (
    target === null ||
    target === undefined ||
    source === null ||
    source === undefined
  ) {
    return target
  }

  // A generated struct class copies the fields of a value of its own type
  // directly, which is much faster than copying them by their type info.
  if (
    (target as any).constructor === (source as any).constructor &&
    typeof (target as any).__goscriptAssign === 'function'
  ) {
    ;(target as any).__goscriptAssign(source)
    return target
  }

  // The value identifies its layout even when package names collide.
  const info = structValueTypeInfo(source) ?? typeInfo
  const resolved = resolveTypeInfo(info)

  // A struct with field descriptors is copied field by field; a registered
  // struct without them (such as time.Time) keeps its state in private
  // properties, copied by clone below.
  if (resolved?.kind === TypeKind.Struct && resolved.fields.length !== 0) {
    const destination = target as Record<string, unknown>
    const values = source as Record<string, unknown>
    for (const field of resolved.fields) {
      const key = structFieldRuntimeKey(field)
      destination[key] = assignFieldValue(
        destination[key],
        values[key],
        field.type,
      )
    }
    return target
  }

  // Other structs (e.g. bound protobuf messages) carry their data as plain
  // enumerable properties. Copy a clone when the value defines one,
  // otherwise copy the value's own properties directly.
  const cloneable = source as {
    __goscriptClone?: () => T
    clone?: () => T
  }
  const copied = cloneable.__goscriptClone?.() ?? cloneable.clone?.() ?? source
  Object.assign(target as object, copied as object)
  return target
}

// isPlainElementType reports whether the values of a type are copied by
// assigning them: any type but a struct, an array, an interface (which may
// hold either) or an unresolved one.
function isPlainElementType(info: TypeInfo | undefined): boolean {
  return (
    info !== undefined &&
    info.kind !== TypeKind.Struct &&
    info.kind !== TypeKind.Array &&
    info.kind !== TypeKind.Interface
  )
}

/** assignFieldValue preserves aggregate storage while replacing reference values. */
export function assignFieldValue(
  target: any,
  source: any,
  typeInfo?: TypeInfo | string,
): any {
  const info = resolveTypeInfo(typeInfo)
  if (info?.kind === TypeKind.Struct) {
    if (target === null || target === undefined) {
      return copyElement(source)
    }
    assignStruct(target, source, info)
    return target
  }
  if (info?.kind === TypeKind.Array) {
    // An array is copied into the existing one in place, or copied anew
    // when there is none yet.
    if (target === null || target === undefined) {
      return cloneArrayValue(source, info)
    }
    // Either side may be an unsafe view of another array, a window into its
    // backing, so elements are read and written through their slots.
    // Plain elements are copied as they are; the others are assigned in
    // place, with their type resolved once. A type parameter is described as
    // an interface, and the array carries the type that it stands for.
    let elem = resolveTypeInfo(info.elemType)
    if (elem?.kind === TypeKind.Interface) {
      const own = resolveTypeInfo(arrayValueTypeInfo(source))
      if (own?.kind === TypeKind.Array) {
        elem = resolveTypeInfo(own.elemType)
      }
    }
    const targetElems = sliceElems(target)
    const sourceElems = sliceElems(source)
    if (isPlainElementType(elem)) {
      if (targetElems === target && sourceElems === source) {
        for (let i = 0; i < info.length; i++) targetElems[i] = sourceElems[i]
        return target
      }
      for (let i = 0; i < info.length; i++) {
        targetElems[sliceSlot(target, i)] = sourceElems[sliceSlot(source, i)]
      }
      return target
    }
    for (let i = 0; i < info.length; i++) {
      const slot = sliceSlot(target, i)
      targetElems[slot] = assignFieldValue(
        targetElems[slot],
        sourceElems[sliceSlot(source, i)],
        elem,
      )
    }
    return target
  }

  // An array whose type is not resolved is still copied.
  if (isArrayValue(source)) {
    return cloneArrayValue(source, arrayValueTypeInfo(source))
  }
  return source
}

/**
 * genericPointerRef returns the storage of a pointer to a type parameter, for
 * assignments through it such as *p = v. A pointer to a struct is the struct
 * instance itself, so storing a value copies its fields into the instance;
 * any other pointer is a VarRef.
 */
export function genericPointerRef<T>(
  pointer: T | VarRef<T> | null | undefined,
): VarRef<T> {
  if (pointer === null || pointer === undefined) {
    runtimePanic(
      'runtime error: invalid memory address or nil pointer dereference',
    )
  }
  if (isVarRef(pointer)) {
    return pointer as VarRef<T>
  }
  const target = pointer as T
  return {
    get value(): T {
      return target
    },
    set value(source: T) {
      assignStruct(target, source)
    },
  }
}

/**
 * pointerValue unwraps a Go pointer value for generated field, method, and
 * dereference access. Struct pointers may be represented directly as class
 * instances or indirectly as VarRef values when the pointer came from taking a
 * variable's address.
 */
export function pointerValue<T>(value: T | VarRef<T> | null | undefined): T {
  // A variable reference holds its value, and a struct that is not a boxed
  // pointer is its own target. These property reads are much faster than
  // the type and 'in' checks of pointerValueSlow, on the many kinds of
  // objects seen here, and keep this function small enough to be inlined.
  if (value !== null && value !== undefined) {
    if ((value as any).__isVarRef === true) {
      return (value as VarRef<T>).value
    }
    if ((value as any).__goValue === undefined) {
      return value as T
    }
  }
  return pointerValueSlow(value)
}

// pointerValueSlow is pointerValue for nil and boxed pointers.
function pointerValueSlow<T>(value: T | VarRef<T> | null | undefined): T {
  if (value === null || value === undefined) {
    runtimePanic(
      'runtime error: invalid memory address or nil pointer dereference',
    )
  }

  // A boxed pointer is unwrapped to its target.
  const boxed =
    typeof value === 'object' && value !== null && '__goValue' in value ?
      (value as { __goType?: unknown; __goValue: T | VarRef<T> })
    : null
  if (
    boxed !== null &&
    typeof boxed.__goType === 'string' &&
    boxed.__goType.startsWith('*') &&
    !hasGoMethodSurface(value)
  ) {
    return pointerValue(boxed.__goValue)
  }
  return value as T
}

// nilPointerTarget stands for the struct that a nil pointer points to: any
// property access panics as a nil pointer dereference does.
const nilPointerTarget: object = new Proxy(
  {},
  {
    get(): never {
      runtimePanic(
        'runtime error: invalid memory address or nil pointer dereference',
      )
    },
    set(): never {
      runtimePanic(
        'runtime error: invalid memory address or nil pointer dereference',
      )
    },
  },
)

// callOverrideMethod calls method on the value of an override class, for the
// method function Type_Method that the compiler declares when the override
// does not. A pointer receiver arrives as a reference to the value. A class
// without the method panics with name, its Go method.
export function callOverrideMethod(
  receiver: unknown,
  method: string,
  name: string,
  args: unknown[],
): unknown {
  // Find the method on the value the receiver holds.
  const target = pointerValue(receiver) as Record<string, unknown>
  const fn = target[method]
  if (typeof fn !== 'function') {
    notImplemented(name)
  }

  // Call it with the value as this.
  return fn.apply(target, args)
}

/**
 * pointerTarget returns the struct that a pointer points to, for a function
 * that reads it once and then accesses its fields: a nil pointer returns an
 * object whose field accesses panic, so that the panic happens at a field
 * access, as in Go, rather than here.
 */
export function pointerTarget<T>(value: T | VarRef<T> | null | undefined): T {
  if (value === null || value === undefined) {
    return nilPointerTarget as T
  }
  return pointerValue(value)
}

export function pointerValueOrNil<T>(
  value: T | VarRef<T> | null | undefined,
): T | null {
  if (value === null || value === undefined) {
    return null
  }
  if (isVarRef(value)) {
    return value.value as T
  }
  const boxed =
    typeof value === 'object' && value !== null && '__goValue' in value ?
      (value as { __goType?: unknown; __goValue: T | VarRef<T> })
    : null
  if (
    boxed !== null &&
    typeof boxed.__goType === 'string' &&
    boxed.__goType.startsWith('*') &&
    !hasGoMethodSurface(value)
  ) {
    return pointerValueOrNil(boxed.__goValue)
  }
  return value
}

const reflectTypeIdentities = new WeakMap<object, string>()

export function markReflectTypeIdentity(value: object, identity: string): void {
  reflectTypeIdentities.set(value, identity)
}

// reflectTypeIdentity returns the identity of value if it is a reflect.Type,
// which is the same for equal types.
export function reflectTypeIdentity(value: object): string | undefined {
  return reflectTypeIdentities.get(value)
}

export function arrayEqual(a: unknown, b: unknown): boolean {
  return comparableEqual(a, b)
}

export function comparableEqual(a: unknown, b: unknown): boolean {
  // Go panics when both operands hold the same uncomparable dynamic type,
  // even when they hold the same value.
  if (hasGoType(a) && hasGoType(b)) {
    const typeInfo = a.__goTypeInfo ?? b.__goTypeInfo
    if (
      typeInfo !== undefined &&
      !isTypeInfoComparable(typeInfo) &&
      sameGoType(a, b)
    ) {
      runtimePanic(
        `runtime error: comparing uncomparable type ${boxedTypeString(a)}`,
      )
    }
  }
  if (typeof a === 'function' || typeof b === 'function') {
    const type = functionOrNilTypeString(a)
    if (type !== undefined && type === functionOrNilTypeString(b)) {
      runtimePanic(`runtime error: comparing uncomparable type ${type}`)
    }
  }
  if (a === b) {
    return typeof a !== 'object' || a === null || equalsItself(a)
  }
  if (a === null || a === undefined || b === null || b === undefined) {
    return false
  }
  if (
    typeof a === 'object' &&
    typeof b === 'object' &&
    pointerIdentityEqual(a, b)
  ) {
    return true
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const aType = reflectTypeIdentities.get(a)
    const bType = reflectTypeIdentities.get(b)
    if (aType !== undefined || bType !== undefined) {
      return aType !== undefined && aType === bType
    }
  }
  // Arrays compare element by element, read through the window of a slice.
  // Two arrays held in interfaces as different types are not equal.
  if (isArrayLike(a) && isArrayLike(b)) {
    if (hasGoType(a) && hasGoType(b) && !sameGoType(a, b)) {
      return false
    }
    if (a.length !== b.length) {
      return false
    }
    const aElems = sliceElems(a)
    const bElems = sliceElems(b)
    for (let i = 0; i < a.length; i++) {
      if (!comparableEqual(aElems[sliceSlot(a, i)], bElems[sliceSlot(b, i)])) {
        return false
      }
    }
    return true
  }
  if (isComplexValue(a) || isComplexValue(b)) {
    return (
      isComplexValue(a) &&
      isComplexValue(b) &&
      a.real === b.real &&
      a.imag === b.imag
    )
  }
  if (hasGoType(a) || hasGoType(b)) {
    if (!hasGoType(a) || !hasGoType(b) || !sameGoType(a, b)) {
      return false
    }
    if (holdsNil(a) || holdsNil(b)) {
      return holdsNil(a) && holdsNil(b)
    }
    if (a.__goType.startsWith('*')) {
      return false
    }
    if (hasGoValue(a) || hasGoValue(b)) {
      return (
        hasGoValue(a) &&
        hasGoValue(b) &&
        (isReferenceTypeInfo(a.__goTypeInfo) ?
          pointerEqual(a.__goValue, b.__goValue)
        : comparableEqual(a.__goValue, b.__goValue))
      )
    }
  }
  // A struct object that is neither marked as a value nor boxed with a value
  // type is a pointer to a struct, which is equal only to itself (checked
  // above), so only values compare by their fields.
  if (isStructObject(a) && isStructObject(b)) {
    if (
      !hasGoType(a) &&
      !isMarkedAsStructValue(a) &&
      !isMarkedAsStructValue(b)
    ) {
      return false
    }
    return fieldsEqual(a, b)
  }

  // Two values of unnamed struct types, which are plain objects, compare by
  // their fields.
  if (isStructOperand(a) && isStructOperand(b)) {
    return !isStructObject(a) && !isStructObject(b) && fieldsEqual(a, b)
  }
  return false
}

/**
 * equalsItself reports whether value == value in Go, which is false for a
 * value that holds a NaN in itself, its elements, its fields or an interface
 * among them. It panics if it reaches an interface that holds an uncomparable
 * type first. The type is the static type of value, or undefined for the
 * value of an interface. A pointer to a struct is the struct object itself,
 * so a struct object is compared by its fields only if its type tells that it
 * is a value; pointers equal themselves and are never followed.
 */
export function equalsItself(
  value: unknown,
  type?: TypeInfo | string,
): boolean {
  // Only a NaN among the primitives differs from itself.
  if (typeof value === 'number') return !Number.isNaN(value)
  if (typeof value === 'function') return comparableEqual(value, value)
  if (typeof value !== 'object' || value === null) return true

  // An interface holds a value of its dynamic type.
  let info = resolveTypeInfo(type)
  if (info === undefined || info.kind === TypeKind.Interface) {
    if (hasGoType(value)) {
      // A nil of an uncomparable type panics as its other values do.
      const dynamic = value.__goTypeInfo
      if (dynamic !== undefined && !isTypeInfoComparable(dynamic)) {
        runtimePanic(
          `runtime error: comparing uncomparable type ${boxedTypeString(value)}`,
        )
      }
      if (holdsNil(value) || value.__goType.startsWith('*')) return true
      info = resolveTypeInfo(dynamic)
      if (hasGoValue(value)) return equalsItself(value.__goValue, info)
    } else {
      info = resolveTypeInfo(arrayValueTypeInfo(value))
    }
  }

  // Pointers equal themselves, and the bytes of an array are never NaN.
  if (isReferenceTypeInfo(info) || value instanceof Uint8Array) return true
  if (isArrayLike(value)) {
    const elemType =
      info?.kind === TypeKind.Array ? resolveTypeInfo(info.elemType) : undefined
    const elems = sliceElems(value)
    for (let i = 0; i < value.length; i++) {
      if (!equalsItself(elems[sliceSlot(value, i)], elemType)) return false
    }
    return true
  }
  if (info?.kind === TypeKind.Struct) {
    const struct = value as Record<string, unknown>
    return info.fields.every(
      (field) =>
        field.name === '_' ||
        equalsItself(struct[structFieldRuntimeKey(field)], field.type),
    )
  }
  return (
    !isComplexValue(value) ||
    !(Number.isNaN(value.real) || Number.isNaN(value.imag))
  )
}

/**
 * structEqual compares two values of the same struct type, as for == on
 * operands whose static type is that struct, by comparing their fields.
 * It ignores the dynamic type that interfaceValue records on a struct
 * object, since a pointer to a struct is the struct object itself, so a
 * struct that was passed as a pointer in an interface carries a pointer type.
 */
export function structEqual(
  a: unknown,
  b: unknown,
  typeInfo?: TypeInfo | string,
): boolean {
  // The same object is equal to itself unless it holds a NaN.
  if (a === b) {
    return equalsItself(a, structValueTypeInfo(a) ?? typeInfo)
  }

  // The operands may be a named and an unnamed struct of the same underlying
  // type, and both hold their fields as own properties.
  if (!isStructOperand(a) || !isStructOperand(b)) {
    return comparableEqual(a, b)
  }

  // The fields are compared in the order of the struct type of either side.
  const info = structValueTypeInfo(a) ?? structValueTypeInfo(b) ?? typeInfo
  const resolved = resolveTypeInfo(info)
  if (resolved?.kind !== TypeKind.Struct) {
    return fieldsEqual(a, b)
  }
  for (const field of resolved.fields) {
    const key = structFieldRuntimeKey(field)
    const fieldType = resolveTypeInfo(field.type)
    const equal =
      fieldType?.kind === TypeKind.Struct ?
        structEqual(a[key], b[key], fieldType)
      : comparableEqual(a[key], b[key])
    if (!equal) {
      return false
    }
  }
  return true
}

// isArrayLike reports whether value represents a Go array or slice. A GoSlice
// has no index slots, so its elements are read through sliceElems.
function isArrayLike(
  value: unknown,
): value is unknown[] | GoSlice<unknown> | TypedSlice {
  return isArrayOrGoSlice(value) || isTypedSlice(value)
}

// isReferenceTypeInfo reports whether info describes a pointer, channel or
// unsafe.Pointer type, whose values are compared and hashed by identity.
export function isReferenceTypeInfo(
  info: TypeInfo | string | undefined,
): boolean {
  const resolved = resolveTypeInfo(info)
  return (
    resolved?.kind === TypeKind.Pointer ||
    resolved?.kind === TypeKind.Channel ||
    (resolved?.kind === TypeKind.Basic && resolved.name === 'unsafe.Pointer')
  )
}

// functionTypeString returns the Go type of a function value that carries its
// type, or undefined for a function of the runtime.
export function functionTypeString(value: unknown): string | undefined {
  return typeof value === 'function' && '__typeInfo' in value ?
      dynamicTypeString(value)
    : undefined
}

// functionOrNilTypeString is functionTypeString that also returns the Go type
// of a typed nil or of a box, which hold a nil function in an interface.
function functionOrNilTypeString(value: unknown): string | undefined {
  return hasGoType(value) && (value.__isTypedNil || hasGoValue(value)) ?
      dynamicTypeString(value)
    : functionTypeString(value)
}

// unnamedType matches the name of a type that is made of other types, such as
// []any. The name may be spelled in two ways, such as with interface {}.
const unnamedType = /^(?:\*|\[|map\[|func\(|chan[ <]|<-chan |struct ?\{)/

// boxedTypeString returns the Go type that a value in an interface carries, as
// Go spells it in an error message.
export function boxedTypeString(value: { __goType: string }): string {
  return unnamedType.test(value.__goType) ?
      dynamicTypeString(value)
    : value.__goType
}

// sameGoType reports whether two values in interfaces carry the same Go type.
// Unnamed types whose names differ in their spelling are compared by their
// parts. A named type is the same only as the type of that name.
export function sameGoType(
  a: { __goType: string; __goTypeInfo?: TypeInfo | string },
  b: { __goType: string; __goTypeInfo?: TypeInfo | string },
): boolean {
  return (
    a.__goType === b.__goType ||
    (a.__goTypeInfo !== undefined &&
      b.__goTypeInfo !== undefined &&
      unnamedType.test(a.__goType) &&
      unnamedType.test(b.__goType) &&
      areTypeInfosIdentical(a.__goTypeInfo, b.__goTypeInfo))
  )
}

function hasGoType(value: unknown): value is {
  __goType: string
  __goTypeInfo?: TypeInfo | string
  __isTypedNil?: boolean
} {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { __goType?: unknown }).__goType === 'string'
  )
}

function hasGoValue(value: unknown): value is {
  __goValue: unknown
} {
  return typeof value === 'object' && value !== null && '__goValue' in value
}

function hasGoMethodSurface(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const proto = Object.getPrototypeOf(value)
  if (proto !== null && proto[namedValueBoxMarker] === true) {
    return Object.keys(proto).some(
      (key) =>
        key !== 'valueOf' &&
        key !== 'toString' &&
        typeof proto[key] === 'function',
    )
  }
  return Object.keys(value).some((key) => {
    return (
      key !== '__goType' &&
      key !== '__goValue' &&
      key !== 'valueOf' &&
      key !== 'toString' &&
      typeof (value as Record<string, unknown>)[key] === 'function'
    )
  })
}

// isStructOperand reports whether value is a struct value whose fields are
// its own properties: an object of a struct class, or an unnamed struct
// value, which is a plain object marked as a value or carrying its struct
// type.
function isStructOperand(value: unknown): value is Record<string, unknown> {
  return (
    isStructObject(value) ||
    (typeof value === 'object' &&
      value !== null &&
      !isArrayOrGoSlice(value) &&
      (isMarkedAsStructValue(value) ||
        structValueTypeInfo(value) !== undefined))
  )
}

function fieldsEqual(
  a: Record<string, unknown>,
  b: Record<string, unknown>,
): boolean {
  const aKeys = ownKeys(a)
  const bKeys = ownKeys(b)
  if (aKeys.length !== bKeys.length) {
    return false
  }
  for (const key of aKeys) {
    if (!(key in b) || !comparableEqual(a[key], b[key])) {
      return false
    }
  }
  return true
}



// narrowShr returns value >> shift for signed Go integers of 32 bits or
// fewer. A count of 32 or more fills the value with its sign bit, as a shift
// by 31 does, where the JavaScript operator takes the count modulo 32.
export function narrowShr(value: number, shift: number): number {
  return value >> (shift < 32 ? shift : 31)
}

export function uint64Mul(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints keep 64 bits of the bigint result, which V8 compiles to a
  // 64-bit machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left * right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) * uint64Value(right))
}

export function int64Mul(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints keep 64 bits of the bigint result, which V8 compiles to a
  // 64-bit machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left * right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) * int64Value(right))
}

export function uint64Div(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints divide as their 64 bits, which V8 compiles to a 64-bit
  // machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    const divisor = BigInt.asUintN(64, right)
    if (divisor !== 0n) {
      return BigInt.asUintN(64, BigInt.asUintN(64, left) / divisor)
    }
  }

  // Other operands are converted to their 64 bits first.
  const divisor = uint64Value(right)
  if (divisor === 0n) {
    runtimePanic('runtime error: integer divide by zero')
  }
  return uint64Result(uint64Value(left) / divisor)
}

export function int64Div(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints divide as their 64 bits, which V8 compiles to a 64-bit
  // machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    const divisor = BigInt.asIntN(64, right)
    if (divisor !== 0n) {
      return BigInt.asIntN(64, BigInt.asIntN(64, left) / divisor)
    }
  }

  // Other operands are converted to their 64 bits first.
  const divisor = int64Value(right)
  if (divisor === 0n) {
    runtimePanic('runtime error: integer divide by zero')
  }
  return int64Result(int64Value(left) / divisor)
}

export function uint64Mod(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints divide as their 64 bits, which V8 compiles to a 64-bit
  // machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    const divisor = BigInt.asUintN(64, right)
    if (divisor !== 0n) {
      return BigInt.asUintN(64, BigInt.asUintN(64, left) % divisor)
    }
  }

  // Other operands are converted to their 64 bits first.
  const divisor = uint64Value(right)
  if (divisor === 0n) {
    runtimePanic('runtime error: integer divide by zero')
  }
  return uint64Result(uint64Value(left) % divisor)
}

export function int64Mod(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints divide as their 64 bits, which V8 compiles to a 64-bit
  // machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    const divisor = BigInt.asIntN(64, right)
    if (divisor !== 0n) {
      return BigInt.asIntN(64, BigInt.asIntN(64, left) % divisor)
    }
  }

  // Other operands are converted to their 64 bits first.
  const divisor = int64Value(right)
  if (divisor === 0n) {
    runtimePanic('runtime error: integer divide by zero')
  }
  return int64Result(int64Value(left) % divisor)
}

export function uint64Add(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints keep 64 bits of the bigint result, which V8 compiles to a
  // 64-bit machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left + right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) + uint64Value(right))
}

export function int64Add(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints keep 64 bits of the bigint result, which V8 compiles to a
  // 64-bit machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left + right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) + int64Value(right))
}

export function uint64Sub(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints keep 64 bits of the bigint result, which V8 compiles to a
  // 64-bit machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left - right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) - uint64Value(right))
}

export function int64Sub(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // Two bigints keep 64 bits of the bigint result, which V8 compiles to a
  // 64-bit machine operation.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left - right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) - int64Value(right))
}

export function uint64And(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits. BigInt.asIntN and
  // asUintN of 64 bits compile to 64-bit machine operations, unlike the
  // range checks of the results of other operations.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left & right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) & uint64Value(right))
}

export function int64And(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left & right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) & int64Value(right))
}

export function uint64AndNot(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left & ~right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) & ~uint64Value(right))
}

export function int64AndNot(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left & ~right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) & ~int64Value(right))
}

export function uint64Or(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left | right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) | uint64Value(right))
}

export function int64Or(left: number | bigint, right: number | bigint): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left | right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) | int64Value(right))
}

export function uint64Xor(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asUintN(64, left ^ right)
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(left) ^ uint64Value(right))
}

export function int64Xor(
  left: number | bigint,
  right: number | bigint,
): bigint {
  // A bitwise operation of two bigints keeps 64 bits of the bigint result,
  // which are those of the operation of their 64 bits.
  if (typeof left === 'bigint' && typeof right === 'bigint') {
    return BigInt.asIntN(64, left ^ right)
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(left) ^ int64Value(right))
}

// The wideUint helpers compute the operations of uint and uintptr, which are
// numbers up to 2^53 - 1 and bigints above (see uint). Operands that are both
// numbers, with a result that is too, are computed as numbers, without
// converting them to bigints and back, which the uint64 helpers need.
const twoTo32 = 4294967296

export function wideUintAdd(left: number | bigint, right: number | bigint): number {
  // A sum of two numbers is exact up to 2^53 - 1, and a sum above rounds to at
  // least 2^53.
  if (typeof left === 'number' && typeof right === 'number') {
    const sum = left + right
    if (sum <= Number.MAX_SAFE_INTEGER) {
      return sum
    }
  }
  return uint(uint64Add(left, right), 64)
}

export function wideUintSub(left: number | bigint, right: number | bigint): number {
  // A difference of two numbers that is not negative is exact; a negative one
  // wraps around 2^64.
  if (typeof left === 'number' && typeof right === 'number' && left >= right) {
    return left - right
  }
  return uint(uint64Sub(left, right), 64)
}

export function wideUintMul(left: number | bigint, right: number | bigint): number {
  // A product of two numbers is exact up to 2^53 - 1, and a product above
  // rounds to at least 2^53.
  if (typeof left === 'number' && typeof right === 'number') {
    const product = left * right
    if (product <= Number.MAX_SAFE_INTEGER) {
      return product
    }
  }
  return uint(uint64Mul(left, right), 64)
}

export function wideUintDiv(left: number | bigint, right: number | bigint): number {
  // The remainder is exact, so left less it is a multiple of right whose
  // quotient is exact. Division by zero panics in uint64Div.
  if (typeof left === 'number' && typeof right === 'number' && right !== 0) {
    return (left - (left % right)) / right
  }
  return uint(uint64Div(left, right), 64)
}

export function wideUintMod(left: number | bigint, right: number | bigint): number {
  // The remainder of two numbers is exact.
  if (typeof left === 'number' && typeof right === 'number' && right !== 0) {
    return left % right
  }
  return uint(uint64Mod(left, right), 64)
}

export function wideUintAnd(left: number | bigint, right: number | bigint): number {
  // Numbers combine their low 32 bits with the bitwise operator, and their
  // high bits, below 2^21, by dividing.
  if (typeof left === 'number' && typeof right === 'number') {
    if (left <= 0xffffffff && right <= 0xffffffff) {
      return (left & right) >>> 0
    }
    const high = Math.floor(left / twoTo32) & Math.floor(right / twoTo32)
    return high * twoTo32 + ((left & right) >>> 0)
  }
  return uint(uint64And(left, right), 64)
}

export function wideUintAndNot(left: number | bigint, right: number | bigint): number {
  // Numbers combine their low and high bits as for wideUintAnd.
  if (typeof left === 'number' && typeof right === 'number') {
    if (left <= 0xffffffff && right <= 0xffffffff) {
      return (left & ~right) >>> 0
    }
    const high = Math.floor(left / twoTo32) & ~Math.floor(right / twoTo32)
    return high * twoTo32 + ((left & ~right) >>> 0)
  }
  return uint(uint64AndNot(left, right), 64)
}

export function wideUintOr(left: number | bigint, right: number | bigint): number {
  // Numbers combine their low and high bits as for wideUintAnd.
  if (typeof left === 'number' && typeof right === 'number') {
    if (left <= 0xffffffff && right <= 0xffffffff) {
      return (left | right) >>> 0
    }
    const high = Math.floor(left / twoTo32) | Math.floor(right / twoTo32)
    return high * twoTo32 + ((left | right) >>> 0)
  }
  return uint(uint64Or(left, right), 64)
}

export function wideUintXor(left: number | bigint, right: number | bigint): number {
  // Numbers combine their low and high bits as for wideUintAnd.
  if (typeof left === 'number' && typeof right === 'number') {
    if (left <= 0xffffffff && right <= 0xffffffff) {
      return (left ^ right) >>> 0
    }
    const high = Math.floor(left / twoTo32) ^ Math.floor(right / twoTo32)
    return high * twoTo32 + ((left ^ right) >>> 0)
  }
  return uint(uint64Xor(left, right), 64)
}

export function wideUintShl(value: number | bigint, shift: number | bigint): number {
  // A number shifted by a count below 53 multiplies by a power of two, which
  // is exact up to 2^53 - 1, and rounds to at least 2^53 above.
  if (typeof value === 'number' && typeof shift === 'number' && shift >= 0 && shift < 53) {
    const shifted = value * 2 ** shift
    if (shifted <= Number.MAX_SAFE_INTEGER) {
      return shifted
    }
  }
  return uint(uint64Shl(value, shift), 64)
}

export function wideUintShr(value: number | bigint, shift: number | bigint): number {
  // A number below 2^53 shifted right by 53 or more is zero, a 32-bit number
  // shifts with the operator, and a larger one divides by a power of two.
  if (typeof value === 'number' && typeof shift === 'number' && shift >= 0) {
    if (shift >= 53) {
      return 0
    }
    if (value <= 0xffffffff && shift < 32) {
      return value >>> shift
    }
    return Math.floor(value / 2 ** shift)
  }
  return uint(uint64Shr(value, shift), 64)
}


/**
 * normalizeBytes preserves byte arrays and converts number arrays or data fields.
 * Null inputs produce an empty byte array; unsupported inputs throw.
 */
export function normalizeBytes(
  bytes:
    | TypedSlice
    | number[]
    | SliceProxy<number>
    | null
    | undefined
    | { data: number[] },
): Uint8Array {
  // Nil is empty, and a byte array is kept as it is.
  if (bytes === null || bytes === undefined) {
    return new Uint8Array(0)
  }
  if (bytes instanceof Uint8Array) {
    return bytes
  }
  if (isTypedSlice(bytes)) {
    return new Uint8Array(bytes)
  }

  // An object with a data array copies the data.
  if (
    bytes &&
    typeof bytes === 'object' &&
    'data' in bytes &&
    isArrayOrGoSlice(bytes.data)
  ) {
    return new Uint8Array(bytes.data)
  }

  // An array or a window copies its elements.
  if (Array.isArray(bytes)) {
    return new Uint8Array(bytes)
  }
  if (bytes instanceof GoSlice) {
    return new Uint8Array(bytes.window())
  }

  // Nothing else holds bytes.
  throw new Error(`Cannot normalize bytes of type ${typeof bytes}: ${bytes}`)
}

/**
 * sortSlice sorts a slice of ordered values in ascending order in place, as
 * slices.Sort does: a NaN is less than any other number, and strings, whose
 * characters are their bytes, compare by byte.
 */
export function sortSlice<T extends string | number | bigint>(
  s: Slice<T>,
): void {
  // A typed array sorts its own numbers, with each NaN last.
  if (isTypedSlice(s)) {
    ;(s as TypedSlice).sort()
    moveNaNsFirst(s as TypedSlice)
    return
  }
  if (!isArrayOrGoSlice(s) || s.length < 2) return

  // The elements are sorted apart from the backing array, of which the slice
  // may be a part.
  const elems = sliceElems(s) as T[]
  const start = sliceSlot(s, 0)
  const sorted = sortedValues(elems.slice(start, start + s.length))
  for (let i = 0; i < sorted.length; i++) {
    elems[start + i] = sorted[i]
  }
}

// sortedValues returns values in ascending order. The engine sorts strings,
// and numbers in a typed array, much faster without a comparison function.
function sortedValues<T extends string | number | bigint>(
  values: T[],
): ArrayLike<T> {
  if (values.every((value) => typeof value === 'number')) {
    const numbers = Float64Array.from(values as number[]).sort()
    moveNaNsFirst(numbers)
    return numbers as ArrayLike<number> as ArrayLike<T>
  }
  if (values.every((value) => typeof value === 'string')) {
    return values.sort()
  }

  // Bigints, which may be mixed with numbers, order by value.
  return values.sort((a, b) =>
    a < b ? -1
    : a > b ? 1
    : 0,
  )
}

// moveNaNsFirst moves the NaNs at the end of sorted to its start.
function moveNaNsFirst(sorted: TypedSlice): void {
  let end = sorted.length
  while (end > 0 && Number.isNaN(sorted[end - 1])) end--
  if (end < sorted.length) {
    sorted.copyWithin(sorted.length - end, 0, end)
    sorted.fill(NaN, 0, sorted.length - end)
  }
}

/**
 * bytesEqual compares byte values across slice representations.
 */
export function bytesEqual(a: Bytes | null, b: Bytes | null): boolean {
  if (a === b) return true

  // Two byte arrays are compared without a view of each.
  if (a instanceof Uint8Array && b instanceof Uint8Array) {
    const n = a.length
    return n === b.length && matchingBytes(a, 0, b, 0, n) === n
  }

  // The bytes are read in place. A nil slice is an empty one.
  const av = byteView(a)
  const bv = byteView(b)
  return av.len === bv.len && byteViewMatches(av, 0, bv)
}

/**
 * bytesCompare compares two byte slices lexicographically.
 * Returns -1 if a < b, 0 if a == b, +1 if a > b. A nil slice is an empty one.
 */
export function bytesCompare(a: Bytes | null, b: Bytes | null): number {
  // The bytes are read in place, up to the first that differs.
  const av = byteView(a)
  const bv = byteView(b)
  const n = Math.min(av.len, bv.len)
  const i = matchingBytes(av.data, av.off, bv.data, bv.off, n)
  if (i < n) {
    return av.data[av.off + i] < bv.data[bv.off + i] ? -1 : 1
  }
  return Math.sign(av.len - bv.len)
}

// matchingBytes returns how many of the n bytes of a from ao on equal those of
// b from bo on, before the first that differs.
function matchingBytes(
  a: ArrayLike<number>,
  ao: number,
  b: ArrayLike<number>,
  bo: number,
  n: number,
): number {
  // Words are compared for as many bytes as repay making their arrays.
  let i = 0
  if (n >= 256 && a instanceof Uint8Array && b instanceof Uint8Array) {
    i = matchingWords(a, ao, b, bo, n)
  }

  // The bytes from the first word that differs on are compared one by one.
  while (i < n && a[ao + i] === b[bo + i]) i++
  return i
}

// matchingWords returns how many of the n bytes of a from ao on equal those of
// b from bo on, in whole 32-bit words before the first that differs. It
// returns 0 if the words of both are not aligned after the same few bytes, or
// if those bytes differ.
function matchingWords(
  a: Uint8Array,
  ao: number,
  b: Uint8Array,
  bo: number,
  n: number,
): number {
  // The bytes before the first word are compared one by one.
  const at = a.byteOffset + ao
  const bt = b.byteOffset + bo
  if ((at & 3) !== (bt & 3)) return 0
  const head = -at & 3
  for (let i = 0; i < head; i++) {
    if (a[ao + i] !== b[bo + i]) return 0
  }

  // The words are read from the buffers of both arrays.
  const count = (n - head) >>> 2
  const aw = new Int32Array(a.buffer, at + head, count)
  const bw = new Int32Array(b.buffer, bt + head, count)
  let i = 0
  while (i < count && aw[i] === bw[i]) i++
  return head + i * 4
}

/**
 * bytesToArray converts any Bytes representation to a number array.
 */
export function bytesToArray(bytes: Bytes | null): number[] {
  bytes = bytesValue(bytes) as Bytes | null
  if (bytes === null) return []

  if (isTypedSlice(bytes)) {
    return Array.from(bytes)
  }

  if (isSliceProxy(bytes)) {
    const proxy = bytes as SliceProxy<number>
    const meta = proxy.__meta__
    return meta.backing.slice(meta.offset, meta.offset + meta.length)
  }

  if (isArrayOrGoSlice(bytes)) {
    return bytes
  }

  throw new Error(`Cannot convert bytes of type ${typeof bytes} to array`)
}

/**
 * bytesToUint8Array converts any Bytes representation to a Uint8Array.
 */
export function bytesToUint8Array(bytes: Bytes | null): Uint8Array {
  bytes = bytesValue(bytes) as Bytes | null
  if (bytes === null) return new Uint8Array(0)

  if (bytes instanceof Uint8Array) {
    if ((bytes as Uint8Array & { __meta__?: unknown }).__meta__ !== undefined) {
      return bytes.subarray(0)
    }
    return bytes
  }

  return new Uint8Array(bytesToArray(bytes))
}

/**
 * readBytes returns the bytes of a byte slice for a caller that only reads
 * them, in place if a Uint8Array holds them. The result may have spare capacity.
 */
export function readBytes(bytes: Bytes | null): Uint8Array {
  return bytes instanceof Uint8Array ? bytes : bytesToUint8Array(bytes)
}

/**
 * holdsByteWindow reports whether bytes[low:high] can be read or written in
 * place, by index from low to high, instead of making a slice of it. A
 * function that takes the bounds of its argument slices any other, which
 * panics if they are out of range.
 */
export function holdsByteWindow(
  bytes: unknown,
  low: number,
  high: number | undefined,
): bytes is Uint8Array {
  if (!(bytes instanceof Uint8Array)) return false
  const end = high ?? bytes.length
  return low >= 0 && low <= end && end <= bytes.length
}

function bytesValue(value: unknown): unknown {
  if (isVarRef(value)) {
    return bytesValue(value.value)
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { __goType?: unknown }).__goType === 'string' &&
    '__goValue' in value
  ) {
    return bytesValue((value as { __goValue: unknown }).__goValue)
  }
  return value
}

// ByteView is a window of bytes in a backing array, which the byte search
// functions read in place instead of copying the bytes to an array.
interface ByteView {
  data: ArrayLike<number>
  off: number
  len: number
}

const emptyByteView: ByteView = { data: [], off: 0, len: 0 }

// byteView returns the view of the given bytes, without copying them.
function byteView(bytes: Bytes | null): ByteView {
  // A slice of a named byte type is read as its bytes.
  bytes = bytesValue(bytes) as Bytes | null
  if (bytes === null) return emptyByteView
  if (bytes instanceof Uint8Array) {
    return { data: bytes, off: 0, len: bytes.length }
  }
  if (isSliceProxy(bytes)) {
    const meta = (bytes as SliceProxy<number>).__meta__
    return { data: meta.backing, off: meta.offset, len: meta.length }
  }
  if (Array.isArray(bytes)) {
    return { data: bytes, off: 0, len: bytes.length }
  }
  throw new Error(`Cannot convert bytes of type ${typeof bytes} to array`)
}

// byteViewMatches reports whether the needle occurs in the haystack at the
// given position, which must leave room for the whole needle.
function byteViewMatches(h: ByteView, pos: number, n: ByteView): boolean {
  return matchingBytes(h.data, h.off + pos, n.data, n.off, n.len) === n.len
}

/**
 * bytesHasPrefix reports whether bytes begins with prefix.
 */
export function bytesHasPrefix(
  bytes: Bytes | null,
  prefix: Bytes | null,
): boolean {
  // Only the prefix length of bytes is read, in place.
  const h = byteView(bytes)
  const n = byteView(prefix)
  return n.len <= h.len && byteViewMatches(h, 0, n)
}

/**
 * bytesHasSuffix reports whether bytes ends with suffix.
 */
export function bytesHasSuffix(
  bytes: Bytes | null,
  suffix: Bytes | null,
): boolean {
  // Only the suffix length of bytes is read, in place.
  const h = byteView(bytes)
  const n = byteView(suffix)
  return n.len <= h.len && byteViewMatches(h, h.len - n.len, n)
}

/**
 * bytesIndexOf finds the first occurrence of subslice in bytes from start on.
 * Returns -1 if not found.
 */
export function bytesIndexOf(
  bytes: Bytes | null,
  subslice: Bytes | null,
  start: number = 0,
): number {
  // The search reads both byte sequences in place.
  const haystack = byteView(bytes)
  const needle = byteView(subslice)

  // An empty needle matches at the start, and a single byte has a fast path.
  if (needle.len === 0) return start
  if (needle.len > haystack.len - start) return -1
  if (needle.len === 1) {
    return bytesIndexByteView(haystack, needle.data[needle.off], start)
  }

  // A position is tried only when its first byte matches.
  const first = needle.data[needle.off]
  const data = haystack.data
  const last = haystack.off + haystack.len - needle.len
  for (let at = haystack.off + start; at <= last; at++) {
    if (
      data[at] === first &&
      byteViewMatches(haystack, at - haystack.off, needle)
    ) {
      return at - haystack.off
    }
  }

  return -1
}

/**
 * bytesLastIndexOf finds the last occurrence of subslice in bytes.
 * Returns -1 if not found.
 */
export function bytesLastIndexOf(
  bytes: Bytes | null,
  subslice: Bytes | null,
): number {
  if (bytes === null || subslice === null) return -1

  // The search reads both byte sequences in place.
  const haystack = byteView(bytes)
  const needle = byteView(subslice)

  // An empty needle matches at the end.
  if (needle.len === 0) return haystack.len
  if (needle.len > haystack.len) return -1

  // The last match is the first one found scanning backwards.
  for (let i = haystack.len - needle.len; i >= 0; i--) {
    if (byteViewMatches(haystack, i, needle)) return i
  }

  return -1
}

// bytesIndexByteView returns the index of the first byte c in the view from
// start on.
function bytesIndexByteView(v: ByteView, c: number, start: number = 0): number {
  // The rest of a Uint8Array is searched natively, unless it is short.
  const d = v.data
  const end = v.off + v.len
  const from = v.off + start
  if (d instanceof Uint8Array && end - from > 16) {
    if (end === d.length) {
      const i = d.indexOf(c, from)
      return i < 0 ? -1 : i - v.off
    }
    const i = d.subarray(from, end).indexOf(c)
    return i < 0 ? -1 : i + start
  }

  // Any other backing array is scanned.
  for (let i = from; i < end; i++) {
    if (d[i] === c) return i - v.off
  }
  return -1
}

/**
 * bytesIndexByte finds the first occurrence of byte c in bytes[low:high].
 * Returns -1 if not found.
 */
export function bytesIndexByte(
  bytes: Bytes | null,
  c: number,
  low: number = 0,
  high?: number,
): number {
  if (holdsByteWindow(bytes, low, high)) {
    const len = (high ?? bytes.length) - low
    return bytesIndexByteView({ data: bytes, off: low, len }, c)
  }
  return bytesIndexByteView(byteView(goSlice(bytes, low, high)), c)
}

/**
 * bytesLastIndexByte finds the last occurrence of byte c in bytes.
 * Returns -1 if not found.
 */
export function bytesLastIndexByte(bytes: Bytes | null, c: number): number {
  if (bytes === null) return -1

  // The backing array is scanned from the end of the window.
  const v = byteView(bytes)
  const d = v.data
  for (let i = v.off + v.len - 1; i >= v.off; i--) {
    if (d[i] === c) return i - v.off
  }
  return -1
}

/**
 * bytesCount counts non-overlapping instances of sep in bytes.
 */
export function bytesCount(bytes: Bytes | null, sep: Bytes | null): number {
  if (bytes === null || sep === null) return 0

  // The search reads both byte sequences in place.
  const haystack = byteView(bytes)
  const needle = byteView(sep)

  // An empty separator counts the positions between bytes.
  if (needle.len === 0) {
    // Empty separators count byte positions, including both ends.
    return haystack.len + 1
  }

  // Matches do not overlap, so the scan skips past each one.
  let count = 0
  let pos = 0
  while (pos <= haystack.len - needle.len) {
    if (byteViewMatches(haystack, pos, needle)) {
      count++
      pos += needle.len
    } else {
      pos++
    }
  }

  return count
}

// min Math functions needed by various packages. Generic over number and bigint so
// the Go builtins min/max work for int64/uint64 operands as well; number keeps
// Math.min/Math.max NaN semantics.
export function min<T extends number | bigint>(a: T, b: T): T {
  // Check both operands: Math.min throws on any bigint argument, so a mixed
  // number/bigint pair (from inconsistent int64/uint64 lowering of the same Go
  // type) must take the relational path. JS relational operators compare bigint
  // and number across types, and integers have no NaN to preserve.
  if (typeof a === 'bigint' || typeof b === 'bigint') {
    return (a as bigint) < (b as bigint) ? a : b
  }
  return Math.min(a as number, b as number) as T
}

export function max<T extends number | bigint>(a: T, b: T): T {
  // See min: route any bigint operand through relational comparison; keep
  // Math.max only for the pure-number case so Go float NaN semantics survive.
  if (typeof a === 'bigint' || typeof b === 'bigint') {
    return (a as bigint) > (b as bigint) ? a : b
  }
  return Math.max(a as number, b as number) as T
}

/**
 * runeOrStringToString preserves strings and encodes numeric Unicode scalars.
 */
export function runeOrStringToString(runeOrString: number | string): string {
  if (typeof runeOrString === 'string') {
    return runeOrString
  }
  return runeToString(runeOrString)
}
