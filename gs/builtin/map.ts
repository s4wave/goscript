import {
  boxedTypeString,
  comparableEqual,
  equalsItself,
  functionTypeString,
  isReferenceTypeInfo,
} from './builtin.js'
import { runtimePanic } from './panic.js'
import { isComplexValue } from './runtime/numeric.js'
import {
  arrayValueTypeInfo,
  canonicalPointerIdentity,
  isMarkedAsStructValue,
  isStructObject,
  isTypeInfoComparable,
  isStructTypeInfo,
  ownKeys,
  resolveTypeInfo,
  structFieldRuntimeKey,
  structValueMarker,
  structValueTypeInfo,
  TypeKind,
  type TypeInfo,
} from './type.js'
import { isVarRef } from './varRef.js'

// GoMap indexes struct, array and boxed interface keys by their canonical text
// (see mapKeyText); a string key, being canonical, is its own native Map key.
// A primitive held in an interface is found by its type and value alone.
// Pointer-key maps use backing identity without inspecting their targets.
// Iteration retains the original key; object and struct equality stays in the
// shared comparison path below. Keys without an indexed representation
// allocate no secondary index and fall back to the shared comparison scan.
// The index text of a stored key is computed again when the key is deleted,
// so a stored key must not change: compiled code stores a copy of an array or
// struct value, as Go does.
//
// A string, number, bigint or boolean key compares in a native Map as Go
// compares it, except NaN, which Go finds equal to no key. Each NaN key, and
// each key that holds a NaN, is stored as its own NaNKey outside the indexes,
// and iteration gives the key back.
class GoMap<K, V> extends Map<K, V> {
  readonly pointerKeys: boolean
  // hasNaNKeys is set once the map stores a NaN key, which only clear removes.
  private hasNaNKeys = false
  private pointerIndex?: Map<object, K>
  // interfacePointers indexes each dynamic type separately at a shared address.
  private interfacePointers?: Map<string, Map<object, K>>
  private indexedKeys?: Map<string, K[]>
  // typedNilKeys holds the stored typed nil key of each Go type. All typed
  // nils of a type are equal, so the map holds at most one of them.
  private typedNilKeys?: Map<string, K>
  // boxedKeys holds the stored key of each Go type and primitive value held
  // in an interface, which are equal only with the same type and value.
  private boxedKeys?: Map<string, Map<PrimitiveKey, K>>

  constructor(keyType?: TypeInfo | string) {
    super()
    const info = resolveTypeInfo(keyType)
    this.pointerKeys = info?.kind === TypeKind.Pointer
  }

  // The methods for one key handle a primitive themselves and leave any other
  // key to another method, so that engines inline them for the primitives.
  override set(key: K, value: V): this {
    if (!isPrimitiveKey(key)) return this.setObjectKey(key, value)
    return typeof key === 'number' && Number.isNaN(key) ?
        this.addNaNKey(key, value)
      : super.set(key, value)
  }

  override get(key: K): V | undefined {
    return super.get(isPrimitiveKey(key) ? key : this.storedKey(key))
  }

  override has(key: K): boolean {
    return super.has(isPrimitiveKey(key) ? key : this.storedKey(key))
  }

  override delete(key: K): boolean {
    return isPrimitiveKey(key) ? super.delete(key) : this.deleteObjectKey(key)
  }

  // setObjectKey is set for a key that is not a primitive.
  private setObjectKey(key: K, value: V): this {
    if (this.pointerKeys) {
      key = this.storedKey(key)
      if (typeof key === 'object' && key !== null) {
        this.pointerIndex ??= new Map<object, K>()
        this.pointerIndex.set(canonicalPointerIdentity(key), key)
      }
    } else if (isInterfacePointerKey(key)) {
      // Equal backing of different dynamic types occupies different index slots.
      const stored = this.storedKey(key)
      this.interfacePointers ??= new Map<string, Map<object, K>>()
      let index = this.interfacePointers.get(key.__goType)
      if (index === undefined) {
        index = new Map<object, K>()
        this.interfacePointers.set(key.__goType, index)
      }
      index.set(canonicalPointerIdentity(key), stored)
      key = stored
    } else if (isBoxedPrimitiveKey(key)) {
      return this.setBoxed(key, value)
    } else if (isTypedNilKey(key)) {
      const stored = this.storedKey(key)
      this.typedNilKeys ??= new Map<string, K>()
      this.typedNilKeys.set(key.__goType, stored)
      key = stored
    } else {
      const canonical = mapKeyText(key)
      if (canonical !== undefined) {
        this.setIndexed(key, canonical, value)
        return this
      }
      if (!super.has(key) && !keyEqualsItself(key)) {
        return this.addNaNKey(key, value)
      }
    }
    return super.set(key, value)
  }

  // setBoxed sets the value of a key that is a primitive held in an interface.
  private setBoxed(key: K & BoxedPrimitive, value: V): this {
    const held = key.__goValue
    if (Number.isNaN(held)) return this.addNaNKey(key, value)
    this.boxedKeys ??= new Map<string, Map<PrimitiveKey, K>>()
    let index = this.boxedKeys.get(key.__goType)
    if (index === undefined) {
      index = new Map<PrimitiveKey, K>()
      this.boxedKeys.set(key.__goType, index)
    }
    const stored = index.get(held)
    if (stored !== undefined) return super.set(stored, value)
    index.set(held, key)
    return super.set(key, value)
  }

  // addNaNKey adds an entry for a key that is not equal to itself.
  private addNaNKey(key: K, value: V): this {
    this.hasNaNKeys = true
    return super.set(new NaNKey(key) as K, value)
  }

  // deleteObjectKey is delete for a key that is not a primitive.
  private deleteObjectKey(key: K): boolean {
    const stored = this.storedKey(key)
    if (this.pointerKeys) {
      if (typeof key === 'object' && key !== null)
        this.pointerIndex?.delete(canonicalPointerIdentity(key))
    } else if (isBoxedPrimitiveKey(key)) {
      this.boxedKeys?.get(key.__goType)?.delete(key.__goValue)
    } else if (isInterfacePointerKey(key)) {
      const index = this.interfacePointers?.get(key.__goType)
      index?.delete(canonicalPointerIdentity(key))
      if (index?.size === 0) this.interfacePointers?.delete(key.__goType)
    } else if (isTypedNilKey(key)) {
      if (stored === this.typedNilKeys?.get(key.__goType))
        this.typedNilKeys?.delete(key.__goType)
    } else this.removeIndexedKey(stored)
    return super.delete(stored)
  }

  override clear(): void {
    this.pointerIndex?.clear()
    this.interfacePointers?.clear()
    this.indexedKeys?.clear()
    this.typedNilKeys?.clear()
    this.boxedKeys?.clear()
    this.hasNaNKeys = false
    super.clear()
  }

  override entries(): MapIterator<[K, V]> {
    return this.hasNaNKeys ? this.goEntries() : super.entries()
  }

  override [Symbol.iterator](): MapIterator<[K, V]> {
    return this.hasNaNKeys ? this.goEntries() : super[Symbol.iterator]()
  }

  override keys(): MapIterator<K> {
    return this.hasNaNKeys ? this.goKeys() : super.keys()
  }

  override forEach(
    callback: (value: V, key: K, map: Map<K, V>) => void,
    thisArg?: unknown,
  ): void {
    super.forEach((value, key) =>
      callback.call(thisArg, value, goKey(key), this),
    )
  }

  // goEntries iterates the entries of a map that stores NaN keys.
  private *goEntries(): Generator<[K, V], undefined> {
    for (const [key, value] of super.entries()) yield [goKey(key), value]
  }

  // goKeys iterates the keys of a map that stores NaN keys.
  private *goKeys(): Generator<K, undefined> {
    for (const key of super.keys()) yield goKey(key)
  }

  // indexedEntry returns the stored key equal to key under Go equality, or
  // undefined when the index holds no matching candidate. The bucket only
  // narrows candidates; comparableEqual stays the equality authority, so
  // same-field structs of different types stay distinct.
  private indexedEntry(key: K): K | undefined {
    const canonical = mapKeyText(key)
    if (canonical === undefined) return undefined
    return this.indexLookup(key, canonical)
  }

  // indexLookup returns the stored key equal to key, whose canonical index
  // key is given, or undefined if there is none.
  indexLookup(key: K, canonical: string): K | undefined {
    const bucket = this.indexedKeys?.get(canonical)
    if (bucket === undefined) return undefined
    for (let i = 0; i < bucket.length; i++) {
      if (indexedKeysEqual(bucket[i], key)) return bucket[i]
    }
    return undefined
  }

  // storedKey returns the key of the entry that a key that is not a primitive
  // finds, or key itself if there is none.
  private storedKey(key: K): K {
    if (this.pointerKeys) {
      return typeof key === 'object' && key !== null ?
          (this.pointerIndex?.get(canonicalPointerIdentity(key)) ?? key)
        : key
    }

    // A pointer in an interface key is found by the storage it points to,
    // and is the stored key only if Go also compares them equal, which
    // takes the same dynamic type.
    if (isInterfacePointerKey(key)) {
      const stored = this.interfacePointers
        ?.get(key.__goType)
        ?.get(canonicalPointerIdentity(key))
      return (
          stored !== undefined &&
            (stored === key || comparableEqual(stored, key))
        ) ?
          stored
        : key
    }

    if (isBoxedPrimitiveKey(key)) {
      return this.boxedKeys?.get(key.__goType)?.get(key.__goValue) ?? key
    }

    // A typed nil key is the stored typed nil of its type, which Go also
    // compares equal to it.
    if (isTypedNilKey(key)) {
      const stored = this.typedNilKeys?.get(key.__goType)
      return stored !== undefined && comparableEqual(stored, key) ? stored : key
    }
    return this.indexedEntry(key) ?? key
  }

  // setIndexed sets the value of a key whose canonical index text is given,
  // computing it only once for the whole operation. The text of a key that
  // holds a NaN has NaN in it.
  setIndexed(key: K, canonical: string, value: V): void {
    const stored = this.indexLookup(key, canonical)
    if (stored !== undefined) {
      super.set(stored, value)
    } else if (canonical.includes('NaN') && !keyEqualsItself(key)) {
      this.addNaNKey(key, value)
    } else {
      this.addIndexedKeyText(key, canonical)
      super.set(key, value)
    }
  }

  private addIndexedKeyText(key: K, canonical: string): void {
    this.indexedKeys ??= new Map<string, K[]>()
    const bucket = this.indexedKeys.get(canonical)
    if (bucket === undefined) {
      this.indexedKeys.set(canonical, [key])
    } else {
      bucket.push(key)
    }
  }

  private removeIndexedKey(stored: K): void {
    const canonical = mapKeyText(stored)
    if (canonical === undefined) return
    const bucket = this.indexedKeys?.get(canonical)
    if (bucket === undefined) return
    const remaining = bucket.filter((member) => member !== stored)
    if (remaining.length === 0) {
      this.indexedKeys!.delete(canonical)
    } else {
      this.indexedKeys!.set(canonical, remaining)
    }
  }
}

// NaNKey stands for one key of a GoMap that is not equal to itself. Each is a
// different object, so each such key has its own entry and no lookup finds it.
class NaNKey {
  constructor(readonly key: unknown) {}
}

// keyEqualsItself reports whether a key that is not a primitive equals itself.
// A struct object marked as a value is a key of its struct type; one held in
// an interface carries its dynamic type.
function keyEqualsItself(key: unknown): boolean {
  if (typeof key !== 'object' || key === null) return true
  const type =
    !isInterfacePointerKey(key) && isMarkedAsStructValue(key) ?
      structValueTypeInfo(key)
    : undefined
  return equalsItself(key, type)
}

// goKey returns the Go key that a key stored in a GoMap stands for.
function goKey<K>(stored: K): K {
  return stored instanceof NaNKey ? (stored.key as K) : stored
}

type PrimitiveKey = string | number | bigint | boolean

// BoxedPrimitive is a primitive held in an interface with its Go type.
type BoxedPrimitive = { __goType: string; __goValue: PrimitiveKey }

// isPrimitiveKey reports whether key is a string, number, bigint or boolean,
// which needs none of the indexes of GoMap.
function isPrimitiveKey(key: unknown): key is PrimitiveKey {
  switch (typeof key) {
    case 'string':
    case 'number':
    case 'bigint':
    case 'boolean':
      return true
    default:
      return false
  }
}

// isBoxedPrimitiveKey reports whether key is a primitive held in an interface
// with its Go type, such as an int or a value of a named string type.
function isBoxedPrimitiveKey(key: unknown): key is BoxedPrimitive {
  if (typeof key !== 'object' || key === null) return false
  const boxed = key as { __goType?: unknown; __goValue?: unknown }
  return (
    typeof boxed.__goType === 'string' &&
    !boxed.__goType.startsWith('*') &&
    isPrimitiveKey(boxed.__goValue)
  )
}

// findsKey reports whether the methods of map find key as Go does. Such a key
// can be hashed and needs neither index text nor the comparison scan. It is
// small so that engines inline it for the most common keys, the primitives.
function findsKey<K, V>(map: Map<K, V>, key: K): boolean {
  return isPrimitiveKey(key) || findsObjectKey(map, key)
}

// findsObjectKey is findsKey for a key that is not a primitive.
function findsObjectKey<K, V>(map: Map<K, V>, key: K): boolean {
  return (
    map instanceof GoMap &&
    (map.pointerKeys || isInterfacePointerKey(key) || isBoxedPrimitiveKey(key))
  )
}

// isInterfacePointerKey reports whether key is a pointer held in an
// interface, which comparableEqual finds equal only to the same pointer, or
// to a view of the same storage of the same type. GoMap indexes such keys by
// their storage, as it does the keys of pointer-key maps, instead of
// comparing them with every key of the map, and never by the fields they
// point to, which may change. A typed nil pointer equals any other of its
// type, so it is not one.
function isInterfacePointerKey(
  key: unknown,
): key is object & { __goType: string } {
  if (typeof key !== 'object' || key === null) return false
  const boxed = key as { __goType?: unknown; __isTypedNil?: unknown }
  return (
    typeof boxed.__goType === 'string' &&
    boxed.__goType.startsWith('*') &&
    boxed.__isTypedNil !== true
  )
}

// isTypedNilKey reports whether key is a typed nil, such as a nil pointer
// held in an interface, which comparableEqual finds equal only to the typed
// nils of its own type. GoMap indexes such keys by their type, instead of
// comparing them with every key of the map.
function isTypedNilKey(key: unknown): key is { __goType: string } {
  if (typeof key !== 'object' || key === null) return false
  const boxed = key as { __goType?: unknown; __isTypedNil?: unknown }
  return typeof boxed.__goType === 'string' && boxed.__isTypedNil === true
}

// unhashableKeyType returns the dynamic type of key when key is an
// interface value of a type that cannot be hashed, such as a slice, map or
// function, or undefined when key can be hashed.
function unhashableKeyType(key: unknown): string | undefined {
  if (typeof key === 'function') return functionTypeString(key)
  if (typeof key !== 'object' || key === null) return undefined
  const boxed = key as { __goType?: unknown; __goTypeInfo?: TypeInfo | string }
  if (
    typeof boxed.__goType !== 'string' ||
    boxed.__goTypeInfo === undefined ||
    isTypeInfoComparable(boxed.__goTypeInfo)
  ) {
    return undefined
  }
  return boxedTypeString(key as { __goType: string })
}

// unhashableElementType returns the dynamic type of the first interface
// value that cannot be hashed among the elements of an array key and the
// fields of a struct key, at any depth, or undefined when there is none. Go
// hashes a key through its elements and fields, so such a key panics as an
// unhashable key itself does. Only keys without index text are walked: the
// text of a key holds no such value.
function unhashableElementType(value: unknown): string | undefined {
  // Pointers are hashed by their address, not by what they point to.
  const unhashable = unhashableKeyType(value)
  if (unhashable !== undefined) return unhashable
  if (typeof value !== 'object' || value === null) return undefined
  if (isInterfacePointerKey(value) || isVarRef(value)) return undefined

  // A value of a named type held in an interface is hashed as the value it
  // holds.
  if ('__goValue' in value) {
    const boxed = value as { __goValue: unknown; __goTypeInfo?: TypeInfo }
    return isReferenceTypeInfo(boxed.__goTypeInfo) ? undefined : (
        unhashableElementType(boxed.__goValue)
      )
  }

  // An array is hashed through its elements.
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const found = unhashableElementType(value[i])
      if (found !== undefined) return found
    }
    return undefined
  }

  // A struct value is hashed through its array, struct and interface
  // fields. A struct object that is not a value is a pointer.
  if (!isStructValue(value) || !isMarkedAsStructValue(value)) return undefined
  const plan = structKeyPlan(value)
  for (let i = 0; i < plan.length; i++) {
    const kind = plan[i].type?.kind
    if (
      kind !== TypeKind.Array &&
      kind !== TypeKind.Struct &&
      kind !== TypeKind.Interface
    ) {
      continue
    }
    const found = unhashableElementType(value[plan[i].name])
    if (found !== undefined) return found
  }
  return undefined
}

// makeMap receives pointer or generic key metadata from the compiler; other
// key types use Go value equality and the available value indexes.
export function makeMap<K, V>(
  entries?: Iterable<readonly [K, V]>,
  keyType?: TypeInfo | string,
): Map<K, V> {
  const map = new GoMap<K, V>(keyType)
  if (entries) for (const [key, value] of entries) mapSet(map, key, value)
  return map
}

// mapGet returns the value and presence without confusing stored undefined with a miss.
export function mapGet<K, V, D>(
  map: Map<K, V> | null,
  key: K,
  defaultValue: D,
): [V, true] | [D, false] {
  // A primitive is its own key in the native map.
  if (map && isPrimitiveKey(key)) {
    const value = Map.prototype.get.call(map, key) as V | undefined
    return value !== undefined || Map.prototype.has.call(map, key) ?
        [value as V, true]
      : [defaultValue, false]
  }
  if (map && findsObjectKey(map, key)) {
    const value = map.get(key)
    return value !== undefined || map.has(key) ?
        [value as V, true]
      : [defaultValue, false]
  }
  const entry = findMapEntry(map, key)
  if (entry.found) {
    return [entry.value, true]
  } else {
    return [defaultValue, false]
  }
}

// mapSet preserves the existing equal key when replacing its value.
export const mapSet = <K, V>(map: Map<K, V> | null, key: K, value: V): void => {
  if (!map) {
    runtimePanic('assignment to entry in nil map')
  }
  // A primitive is its own key in the native map, unless it is NaN.
  if (isPrimitiveKey(key) && !(typeof key === 'number' && Number.isNaN(key))) {
    Map.prototype.set.call(map, key, value)
    return
  }
  if (findsKey(map, key)) {
    map.set(key, value)
    return
  }
  const unhashable = unhashableKeyType(key)
  if (unhashable !== undefined) {
    runtimePanic(`runtime error: hash of unhashable type ${unhashable}`)
  }
  const canonical = goMapKeyText(map, key)
  if (canonical !== undefined) {
    ;(map as GoMap<K, V>).setIndexed(key, canonical, value)
    return
  }
  const element = unhashableElementType(key)
  if (element !== undefined) {
    runtimePanic(`runtime error: hash of unhashable type ${element}`)
  }
  const entry = findMapEntry(map, key)
  map.set(entry.found ? entry.key : key, value)
}

// requireHashable panics, as Go's hash of an interface value does, if the
// dynamic type of key cannot be hashed.
export function requireHashable(key: unknown): void {
  if (isPrimitiveKey(key) || isBoxedPrimitiveKey(key)) return
  const type = unhashableKeyType(key) ?? unhashableElementType(key)
  if (type !== undefined) {
    runtimePanic(`runtime error: hash of unhashable type ${type}`)
  }
}

// goMapKeyText returns the canonical index key of a key of a GoMap, or
// undefined if the map or key is of a kind that mapKeyText does not index.
function goMapKeyText<K, V>(map: Map<K, V>, key: K): string | undefined {
  return map instanceof GoMap ? mapKeyText(key) : undefined
}

// deleteMapEntry removes a key using Go value equality.
export const deleteMapEntry = <K, V>(map: Map<K, V> | null, key: K): void => {
  if (map && findsKey(map, key)) {
    map.delete(key)
    return
  }
  const entry = findMapEntry(map, key)
  if (entry.found) {
    map!.delete(entry.key)
  }
}

// mapHas reports membership using Go value equality.
export const mapHas = <K, V>(map: Map<K, V> | null, key: K): boolean => {
  if (map && findsKey(map, key)) return map.has(key)
  return findMapEntry(map, key).found
}

// findMapEntry finds the entry of a key that findsKey does not cover, or of
// any key in a nil map.
function findMapEntry<K, V>(
  map: Map<K, V> | null,
  key: K,
): { found: false } | { found: true; key: K; value: V } {
  // Go words a lookup's panic differently from an assignment's.
  const unhashable = unhashableKeyType(key)
  if (unhashable !== undefined) {
    runtimePanic(`hash of unhashable type: ${unhashable}`)
  }
  const canonical = map ? goMapKeyText(map, key) : undefined
  if (canonical !== undefined) {
    const stored = (map as GoMap<K, V>).indexLookup(key, canonical)
    if (stored === undefined) return { found: false }
    return {
      found: true,
      key: stored,
      value: Map.prototype.get.call(map, stored) as V,
    }
  }
  const element = unhashableElementType(key)
  if (element !== undefined) {
    runtimePanic(`hash of unhashable type: ${element}`)
  }
  if (!map) {
    return { found: false }
  }
  if (map.has(key)) {
    return { found: true, key, value: map.get(key)! }
  }
  if (map instanceof GoMap && isTypedNilKey(key)) {
    return { found: false }
  }
  if (key === null || (typeof key !== 'object' && typeof key !== 'function')) {
    return { found: false }
  }
  for (const [candidate, value] of map.entries()) {
    if (candidate !== key && comparableEqual(candidate, key)) {
      return { found: true, key: candidate, value }
    }
  }
  return { found: false }
}

// mapKeyText returns the canonical index text of a struct or array key, or of
// a value boxed in an interface, or undefined for a key that has none, which
// stays on the comparison scan.
// Equal keys give equal text, and indexedKeysEqual decides equality within
// the bucket of a text, so the text only has to tell unequal keys apart well
// enough to keep the buckets short. It never reads through a pointer, whose
// target may change.
//
// A struct key is indexed when its fields are all strings, numbers,
// booleans, pointers, arrays or such structs: structText joins the text of
// its fields in field name order.
//
// An array key is indexed when its elements are all values that valueText
// writes. Its text is self-delimiting: it starts with the element count, and
// each element is either of a fixed width, ends at a terminator its digits
// cannot contain, or starts with its own length. Two arrays that differ in
// length, in an element, or in where one element ends and the next begins
// therefore never share a text, whatever the elements hold.
function mapKeyText(key: unknown): string | undefined {
  // A struct key is indexed by its fields; a pointer in an interface is
  // found by its storage instead.
  if (typeof key !== 'object' || key === null) return undefined
  if (isStructObject(key)) {
    return isInterfacePointerKey(key) ? undefined : structText(key)
  }

  // An array key is indexed by its elements, unless it is the target of a
  // pointer or a slice, which is no key at all.
  if (key instanceof Uint8Array || Array.isArray(key)) {
    if (isInterfacePointerKey(key) || unhashableKeyType(key) !== undefined) {
      return undefined
    }
    return key instanceof Uint8Array ? bytesText(key) : arrayText(key)
  }
  if (isAnonymousStructValue(key)) return structText(key)

  // Any other value held in an interface is indexed by its type and value,
  // such as a named array. A pointer or typed nil has an index of its own.
  const boxed = key as { __goType?: unknown }
  return (
      typeof boxed.__goType === 'string' &&
        '__goValue' in key &&
        !isInterfacePointerKey(key) &&
        !isTypedNilKey(key)
    ) ?
      valueText(key)
    : undefined
}

// structText returns the index text of a struct value: the text of each of
// its fields, in field name order, or undefined if a field has none.
function structText(key: Record<string, unknown>): string | undefined {
  const plan = structKeyPlan(key)
  let text = ''
  for (let i = 0; i < plan.length; i++) {
    const field = plan[i]
    const value = structKeyFieldText(key[field.name], field.type)
    if (value === undefined) return undefined
    text += value + '|'
  }
  return text
}

// byteChunk is the most bytes bytesText passes to String.fromCharCode in one
// call, below the argument limits of the JavaScript engines.
const byteChunk = 8192

// bytesText returns the index text of a byte array: its length, then one
// UTF-16 code unit per byte. The length frames the bytes, so the text of a
// byte array ends exactly where its bytes do.
function bytesText(bytes: Uint8Array): string {
  const length = bytes.length
  let text = 'x' + length + ':'
  if (length <= byteChunk) {
    return text + Reflect.apply(String.fromCharCode, null, bytes)
  }
  for (let start = 0; start < length; start += byteChunk) {
    text += Reflect.apply(
      String.fromCharCode,
      null,
      bytes.subarray(start, start + byteChunk),
    )
  }
  return text
}

// arrayText returns the index text of an array that is not a byte array:
// its length, then the text of each element, or undefined if an element has
// none. The element type comes from the type given, the type the array
// value carries, or the dynamic type of an array held in an interface.
function arrayText(
  array: readonly unknown[],
  type?: TypeInfo,
): string | undefined {
  const info =
    type ??
    resolveTypeInfo(
      arrayValueTypeInfo(array) ??
        (array as { __goTypeInfo?: TypeInfo | string }).__goTypeInfo,
    )
  const element =
    info?.kind === TypeKind.Array ? resolveTypeInfo(info.elemType) : undefined
  let text = 'a' + array.length + ':'
  for (let i = 0; i < array.length; i++) {
    const value = valueText(array[i], element)
    if (value === undefined) return undefined
    text += value
  }
  return text
}

// valueText returns the self-delimiting index text of an array element of
// the given type, if known, or undefined for a value without one. The first
// character names the form that follows, so no two forms share a text:
//
//	s<length>:<text>      a string
//	n<number>;            a number; -0 is written as 0, which it equals
//	i<integer>;           a bigint
//	t, f                  a boolean
//	z                     nil
//	Z<length>:<type>      a typed nil held in an interface
//	p<id>;                a pointer or channel, by identity
//	x<length>:<bytes>     a byte array
//	a<length>:<elements>  another array
//	c<real>,<imag>;       a complex number
//	r<length>:<fields>    a struct value
//	b<length>:<type><v>   a value of a named type held in an interface
//
// NaN is written as NaN, so arrays holding one share a bucket, where
// comparableEqual finds each equal to nothing, itself included, as Go does.
function valueText(value: unknown, type?: TypeInfo): string | undefined {
  // Strings and primitives are indexed by their value.
  switch (typeof value) {
    case 'string':
      return 's' + value.length + ':' + value
    case 'number':
      return 'n' + value + ';'
    case 'bigint':
      return 'i' + value + ';'
    case 'boolean':
      return value ? 't' : 'f'
    case 'undefined':
      return 'z'
    case 'object':
      break
    default:
      return undefined
  }
  if (value === null) return 'z'

  // A value held in an interface carries its dynamic type: a typed nil is
  // indexed by that type and a pointer by its identity, and a value that
  // cannot be hashed has no text.
  const boxed = value as {
    __goType?: unknown
    __goTypeInfo?: TypeInfo | string
    __goValue?: unknown
    __isTypedNil?: unknown
  }
  const goType = boxed.__goType
  if (typeof goType === 'string') {
    if (boxed.__isTypedNil === true) {
      return 'Z' + goType.length + ':' + goType
    }
    if (goType.startsWith('*')) return identityText(value)
    if (
      boxed.__goTypeInfo !== undefined &&
      !isTypeInfoComparable(boxed.__goTypeInfo)
    ) {
      return undefined
    }
  }

  // A pointer or channel is indexed by its identity.
  const kind = type?.kind
  if (
    kind === TypeKind.Pointer ||
    kind === TypeKind.Channel ||
    isVarRef(value)
  ) {
    return identityText(value)
  }

  // Arrays and complex numbers are indexed by their parts.
  if (value instanceof Uint8Array) return bytesText(value)
  if (Array.isArray(value)) {
    return arrayText(value, kind === TypeKind.Array ? type : undefined)
  }
  if (isComplexValue(value)) {
    return 'c' + value.real + ',' + value.imag + ';'
  }

  // A struct value is indexed by its fields. A struct object that is neither
  // a value nor held in an interface is a pointer to a struct.
  if (isStructObject(value)) {
    if (
      kind !== TypeKind.Struct &&
      typeof goType !== 'string' &&
      value[structValueMarker] !== true
    ) {
      return identityText(value)
    }
    return framedStructText(value)
  }
  if (isAnonymousStructValue(value)) return framedStructText(value)

  // A value of a named type held in an interface is indexed by that type
  // and the value it holds.
  if (typeof goType === 'string' && '__goValue' in value) {
    const held = valueText(boxed.__goValue, resolveTypeInfo(boxed.__goTypeInfo))
    if (held === undefined) return undefined
    return 'b' + goType.length + ':' + goType + held
  }
  return undefined
}

// framedStructText returns the text of a struct value that is an array
// element, with its length, since the text of a struct does not delimit
// itself.
function framedStructText(value: Record<string, unknown>): string | undefined {
  const text = structText(value)
  return text === undefined ? undefined : 'r' + text.length + ':' + text
}

// isAnonymousStructValue reports whether value is a value of an unnamed
// struct type, which is a plain object that carries its struct type.
function isAnonymousStructValue(
  value: object,
): value is Record<string, unknown> {
  return (
    !Array.isArray(value) &&
    !isStructObject(value) &&
    isMarkedAsStructValue(value) &&
    structValueTypeInfo(value) !== undefined
  )
}

// isStructValue reports whether value is a struct value of a class or of an
// unnamed struct type.
function isStructValue(value: object): value is Record<string, unknown> {
  return isStructObject(value) || isAnonymousStructValue(value)
}

// indexedKeysEqual reports whether two keys of the same index bucket are
// equal, as comparableEqual decides. Two byte arrays are equal when their
// bytes are, unless both are held in interfaces as different types. Two
// struct values of the same class and dynamic type are equal when each field
// is identical or holds equal byte arrays, and not equal when a field holds
// two different numbers, strings, booleans or bigints, which Go compares as
// JavaScript does; any other difference, such as two objects that may be
// equal views, and any other pair of keys, is decided by comparableEqual.
function indexedKeysEqual(a: any, b: any): boolean {
  // Byte arrays compare by their bytes.
  const aType = a.__goType
  const bType = b.__goType
  if (a instanceof Uint8Array && b instanceof Uint8Array) {
    if (aType !== bType && aType !== undefined && bType !== undefined) {
      return false
    }
    return bytesEqual(a, b)
  }

  // Only values of one class and dynamic type compare field by field. A
  // struct object neither marked as a value nor boxed is a pointer, which
  // comparableEqual finds equal only to itself.
  const plan = cachedStructKeyPlan(a)
  if (
    plan === undefined ||
    a.constructor !== b.constructor ||
    aType !== bType ||
    (typeof aType !== 'string' &&
      a[structValueMarker] !== true &&
      b[structValueMarker] !== true)
  ) {
    return comparableEqual(a, b)
  }

  // Identical fields are equal and different primitives are not.
  for (let i = 0; i < plan.length; i++) {
    const x = a[plan[i].name]
    const y = b[plan[i].name]
    if (x === y) continue
    if (typeof x === 'object' || typeof y === 'object') {
      // A byte array field is equal when its bytes are.
      if (
        plan[i].type?.kind === TypeKind.Array &&
        x instanceof Uint8Array &&
        y instanceof Uint8Array
      ) {
        if (!bytesEqual(x, y)) return false
        continue
      }
      return comparableEqual(a, b)
    }
    return false
  }
  return true
}

// bytesEqual reports whether two byte arrays hold the same bytes.
function bytesEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false
  }
  return true
}

// StructKeyField is one field of the key plan of a struct type: its runtime
// name and its type, if known.
interface StructKeyField {
  name: string
  type: TypeInfo | undefined
}

// structKeyPlans caches the key plan of each struct class, so that
// structText does not sort the field names and resolve their types for
// every map operation.
const structKeyPlans = new WeakMap<object, StructKeyField[]>()

// structKeyPlan returns the fields of a struct key in name order, with their
// types, cached for a struct of a registered class.
function structKeyPlan(key: object): StructKeyField[] {
  // A struct of a registered class shares one plan.
  const ctor = (key as { constructor?: { __typeInfo?: TypeInfo } }).constructor
  const cacheable = ctor !== undefined && ctor.__typeInfo !== undefined
  if (cacheable) {
    const cached = structKeyPlans.get(ctor)
    if (cached !== undefined) return cached
  }

  // The fields are sorted by name so equal keys give equal text.
  const types = structFieldTypes(key)
  const plan = ownKeys(key)
    .sort()
    .map((name) => ({ name, type: types?.get(name) }))

  // A plan built without field types is not cached.
  if (cacheable && types !== undefined) {
    structKeyPlans.set(ctor, plan)
  }
  return plan
}

// cachedStructKeyPlan returns the key plan of a struct of a registered
// class that structKeyPlan cached, or undefined.
function cachedStructKeyPlan(key: object): StructKeyField[] | undefined {
  const ctor = (key as { constructor?: object }).constructor
  return ctor === undefined ? undefined : structKeyPlans.get(ctor)
}

// structFieldTypes returns the type of each field of a struct value by its
// runtime key, from the type info of its class or the one an unnamed struct
// value carries, or undefined without one.
function structFieldTypes(value: object): Map<string, TypeInfo> | undefined {
  const info = resolveTypeInfo(structValueTypeInfo(value))
  if (info === undefined || !isStructTypeInfo(info)) return undefined

  // The types of a struct type are resolved once.
  let types = structFieldTypeCache.get(info)
  if (types === undefined) {
    types = new Map()
    for (const field of info.fields) {
      const type = resolveTypeInfo(field.type)
      if (type !== undefined) types.set(structFieldRuntimeKey(field), type)
    }
    structFieldTypeCache.set(info, types)
  }
  return types
}

const structFieldTypeCache = new WeakMap<object, Map<string, TypeInfo>>()

// pointerKeyIDs numbers the pointers in map keys by identity.
const pointerKeyIDs = new WeakMap<object, number>()
let nextPointerKeyID = 1

// identityText returns the index text of a pointer or channel: a number
// given to its identity.
function identityText(value: object): string {
  const identity = canonicalPointerIdentity(value)
  let id = pointerKeyIDs.get(identity)
  if (id === undefined) {
    id = nextPointerKeyID++
    pointerKeyIDs.set(identity, id)
  }
  return 'p' + id + ';'
}

// structKeyFieldText returns the index text of a struct key field of the
// given type: a string, number, boolean, pointer, array or nested struct, or
// undefined for any other field, which leaves the key unindexed.
function structKeyFieldText(
  value: unknown,
  type: TypeInfo | undefined,
): string | undefined {
  // Strings and primitives are indexed by their value.
  if (typeof value === 'string') return 's' + value
  switch (typeof value) {
    case 'number':
      return 'n' + String(value)
    case 'bigint':
      return 'n' + value.toString()
    case 'boolean':
      return value ? 't' : 'f'
  }

  // A pointer is indexed by a number given to its identity.
  const kind = type?.kind
  if (kind === TypeKind.Pointer) {
    if (value === null || value === undefined) return 'p0'
    if (typeof value !== 'object') return undefined
    return identityText(value)
  }

  // An array is indexed by its elements, with its own framing.
  if (kind === TypeKind.Array) {
    if (value instanceof Uint8Array) return bytesText(value)
    return Array.isArray(value) ? arrayText(value, type) : undefined
  }

  // A nested struct is indexed by its own key.
  if (kind !== TypeKind.Struct || !isStructValueObject(value)) return undefined
  const nested = structText(value)
  return nested === undefined ? undefined : 'r' + nested
}

// isStructValueObject reports whether value is an object that holds the
// fields of a struct.
function isStructValueObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && isStructValue(value)
}
