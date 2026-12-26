import * as $ from '@goscript/builtin/index.js'
import type * as hash from '@goscript/hash/index.js'

// The hash state is two independent 32-bit lanes updated one byte at a time,
// so a value hashes the same whether it arrives in one write or many. Go only
// promises stability for one seed within one process, so the values need not
// match native Go.
const lanePrime1 = 0x01000193
const lanePrime2 = 0x5bd1e995
const uint64Mask = 0xffffffffffffffffn
const bufSize = 128

// Seed selects the hash function computed by a Hash. The zero Seed is not
// valid; MakeSeed returns a random nonzero seed.
export class Seed {
  public s: bigint

  constructor(init?: Partial<{ s?: bigint }>) {
    this.s = init?.s ?? 0n
  }

  public clone(): Seed {
    return $.markAsStructValue(new Seed(this))
  }

  static __typeInfo = $.registerStructType(
    'maphash.Seed',
    new Seed(),
    [],
    Seed,
    [{ name: 's', key: 's', type: { kind: $.TypeKind.Basic, name: 'uint64' } }],
  )
}

// Hash computes a seeded hash of a byte sequence. The zero Hash picks a
// random seed on first use.
export class Hash {
  private seed = new Seed()
  private lo = 0
  private hi = 0
  private n = 0

  public clone(): Hash {
    return $.markAsStructValue(this.copy())
  }

  public Seed(): Seed {
    this.initSeed()
    return this.seed.clone()
  }

  public SetSeed(seed: Seed): void {
    if (seed.s === 0n) {
      $.panic('maphash: use of uninitialized Seed')
    }
    this.seed = new Seed(seed)
    this.Reset()
  }

  public Reset(): void {
    this.initSeed()
    this.lo = Number(this.seed.s & 0xffffffffn) | 0
    this.hi = Number(this.seed.s >> 32n) | 0
    this.n = 0
  }

  public WriteByte(b: number): $.GoError {
    this.writeBytes(Uint8Array.of(b))
    return null
  }

  public Write(b: $.Bytes): [number, $.GoError] {
    const bytes = $.bytesToUint8Array(b)
    this.writeBytes(bytes)
    return [bytes.length, null]
  }

  public WriteString(s: string): [number, $.GoError] {
    const bytes = $.stringToBytes(s)
    this.writeBytes(bytes)
    return [bytes.length, null]
  }

  public Sum64(): bigint {
    this.initSeed()
    const lo = finalize(this.lo ^ this.n, lanePrime1)
    const hi = finalize(this.hi ^ Math.floor(this.n / 0x100000000), lanePrime2)
    return ((BigInt(hi >>> 0) << 32n) | BigInt(lo >>> 0)) & uint64Mask
  }

  public async Sum(b: $.Bytes | null): Promise<$.Bytes> {
    const prefix = $.bytesToUint8Array(b)
    const out = new Uint8Array(prefix.length + 8)
    out.set(prefix)
    new DataView(out.buffer).setBigUint64(prefix.length, this.Sum64())
    return out
  }

  public Size(): number {
    return 8
  }

  public BlockSize(): number {
    return bufSize
  }

  public Clone(): [hash.Cloner, $.GoError] {
    return [this.copy() as unknown as hash.Cloner, null]
  }

  private copy(): Hash {
    const h = new Hash()
    h.seed = new Seed(this.seed)
    h.lo = this.lo
    h.hi = this.hi
    h.n = this.n
    return h
  }

  private initSeed(): void {
    if (this.seed.s === 0n) {
      this.SetSeed(MakeSeed())
    }
  }

  private writeBytes(bytes: Uint8Array): void {
    this.initSeed()
    let lo = this.lo
    let hi = this.hi
    for (const c of bytes) {
      lo = Math.imul(lo ^ c, lanePrime1)
      hi = Math.imul(hi ^ c, lanePrime2)
    }
    this.lo = lo
    this.hi = hi
    this.n += bytes.length
  }

  static __typeInfo = $.registerStructType(
    'maphash.Hash',
    new Hash(),
    () => {
      const bytes = $.sliceType($.basicType('uint8'))
      const int = $.basicType('int')
      return [
        $.methodSignature('BlockSize', [], [int]),
        $.methodSignature('Clone', [], ['hash.Cloner', 'error']),
        $.methodSignature('Reset'),
        $.methodSignature('Seed', [], ['maphash.Seed']),
        $.methodSignature('SetSeed', ['maphash.Seed']),
        $.methodSignature('Size', [], [int]),
        $.methodSignature('Sum', [bytes], [bytes]),
        $.methodSignature('Sum64', [], [$.basicType('uint64')]),
        $.methodSignature('Write', [bytes], [int, 'error']),
        $.methodSignature('WriteByte', [$.basicType('uint8')], ['error']),
        $.methodSignature(
          'WriteString',
          [$.basicType('string')],
          [int, 'error'],
        ),
      ]
    },
    Hash,
  )
}

// Hasher hashes and compares values of type T.
export interface Hasher<T = any> {
  Hash(h: Hash | $.VarRef<Hash> | null, v: T): void
  Equal(x: T, y: T): boolean
}

// anyType describes a type parameter in the methods of its generic type.
const anyType: $.TypeInfo = { kind: $.TypeKind.Interface, methods: [] }

// ComparableHasher is the Hasher for comparable values.
export class ComparableHasher<T = any> {
  public clone(): ComparableHasher<T> {
    return this
  }

  public Hash(h: Hash | $.VarRef<Hash> | null, v: T): void {
    writeValue($.pointerValue<Hash>(h), v, undefined)
  }

  public Equal(x: T, y: T): boolean {
    return $.comparableEqual(x, y)
  }

  static __typeInfo = $.registerStructType(
    'maphash.ComparableHasher',
    new ComparableHasher(),
    [
      $.methodSignature('Equal', [anyType, anyType], [$.basicType('bool')]),
      $.methodSignature('Hash', [$.pointerType('maphash.Hash'), anyType]),
    ],
    ComparableHasher,
  )
}

// MakeSeed returns a new random nonzero seed.
export function MakeSeed(): Seed {
  const words = new BigUint64Array(1)
  do {
    globalThis.crypto.getRandomValues(words)
  } while (words[0] === 0n)
  return $.markAsStructValue(new Seed({ s: words[0] }))
}

// Bytes returns the hash of b with the given seed.
export function Bytes(seed: Seed, b: $.Bytes): bigint {
  const h = new Hash()
  h.SetSeed(seed)
  h.Write(b)
  return h.Sum64()
}

// String returns the hash of s with the given seed.
export function String(seed: Seed, s: string): bigint {
  const h = new Hash()
  h.SetSeed(seed)
  h.WriteString(s)
  return h.Sum64()
}

// Comparable returns the hash of v with the given seed. The type argument
// tells a struct value from a pointer to one.
export function Comparable<T = any>(
  typeArgs: $.GenericTypeArgs | undefined,
  seed: Seed,
  v: T,
): bigint {
  const h = new Hash()
  h.SetSeed(seed)
  writeValue(h, v, typeArgs?.T?.type)
  return h.Sum64()
}

// WriteComparable adds x to the data hashed by h.
// A *Hash of a variable whose address is taken is a VarRef.
export function WriteComparable<T = any>(
  typeArgs: $.GenericTypeArgs | undefined,
  h: Hash | $.VarRef<Hash> | null,
  x: T,
): void {
  writeValue($.pointerValue<Hash>(h), x, typeArgs?.T?.type)
}

// writeValue writes x, a value of the given static type or an interface value
// if the type is undefined, to h, so that equal values write the same bytes.
// Go panics for a value that cannot be hashed.
function writeValue(
  h: Hash,
  x: unknown,
  type: $.TypeInfo | string | undefined,
): void {
  $.requireHashable(x)
  writeHashable(h, x, type)
}

// writeHashable is writeValue for a value known to be hashable.
function writeHashable(
  h: Hash,
  v: unknown,
  type: $.TypeInfo | string | undefined,
): void {
  switch (typeof v) {
    case 'string':
      h.WriteByte(1)
      h.WriteString(v)
      h.WriteByte(0)
      return
    case 'number':
      h.WriteByte(2)
      writeFloat(h, v)
      return
    case 'bigint':
      h.WriteByte(3)
      writeUint64(h, v & uint64Mask)
      return
    case 'boolean':
      h.WriteByte(v ? 5 : 4)
      return
  }
  if (v === null || v === undefined) {
    h.WriteByte(0)
    return
  }
  if (typeof v === 'object') {
    writeObject(h, v, type)
  }
}

// writeObject is writeHashable for a value that is an object.
function writeObject(
  h: Hash,
  v: object,
  type: $.TypeInfo | string | undefined,
): void {
  // A pointer or channel is hashed by its identity.
  const info = type === undefined ? undefined : $.resolveTypeInfo(type)
  if ($.isReferenceTypeInfo(info) || $.isVarRef(v)) {
    writeIdentity(h, v)
    return
  }

  // An interface holds a value with its dynamic type. A nil or a value of a
  // basic type is held in a box of its own and hashed with its type. Any other
  // object is itself marked with the type, also for those who hold it outside
  // the interface, so its hash leaves the type out.
  if (info === undefined || info.kind === $.TypeKind.Interface) {
    const boxed = v as {
      __goType?: string
      __goTypeInfo?: $.TypeInfo | string
      __goValue?: unknown
    }
    if (typeof boxed.__goType === 'string') {
      if ($.holdsNil(v)) {
        h.WriteString(boxed.__goType)
        h.WriteByte(0)
        return
      }
      if (boxed.__goType.startsWith('*')) {
        writeIdentity(h, v)
        return
      }
      if ('__goValue' in boxed) {
        if (typeof boxed.__goValue !== 'object') {
          h.WriteString(boxed.__goType)
        }
        writeHashable(h, boxed.__goValue, boxed.__goTypeInfo)
        return
      }
    }
    const reflectType = $.reflectTypeIdentity(v)
    if (reflectType !== undefined) {
      h.WriteString(reflectType)
      return
    }
  }

  // Arrays and complex numbers are hashed by their parts.
  if (v instanceof Uint8Array) {
    h.WriteByte(6)
    h.Write(v)
    return
  }
  if ($.isArrayOrGoSlice(v) || $.isTypedSlice(v)) {
    const array =
      info?.kind === $.TypeKind.Array ?
        info
      : $.resolveTypeInfo(
          (v as { __goTypeInfo?: $.TypeInfo | string }).__goTypeInfo ??
            $.arrayValueTypeInfo(v) ??
            '',
        )
    const elem = array?.kind === $.TypeKind.Array ? array.elemType : undefined
    h.WriteByte(6)
    for (const item of v) {
      writeHashable(h, item, elem)
    }
    return
  }
  if ($.isComplexValue(v)) {
    h.WriteByte(9)
    writeFloat(h, v.real)
    writeFloat(h, v.imag)
    return
  }

  // A struct value is hashed by its type and its fields, without blank ones.
  // A struct object that is not a value is a pointer.
  const struct = $.resolveTypeInfo($.structValueTypeInfo(v) ?? '') ?? info
  if (
    struct?.kind === $.TypeKind.Struct &&
    (info?.kind === $.TypeKind.Struct || $.isMarkedAsStructValue(v))
  ) {
    h.WriteByte(7)
    h.WriteString(struct.name ?? '')
    for (const field of struct.fields) {
      if (field.name !== '_') {
        writeHashable(
          h,
          (v as Record<string, unknown>)[$.structFieldRuntimeKey(field)],
          field.type,
        )
      }
    }
    return
  }
  writeIdentity(h, v)
}

// writeIdentity writes the identity of a pointer or channel, matching Go's
// hashing of its address.
function writeIdentity(h: Hash, v: object): void {
  h.WriteByte(8)
  writeFloat(h, $.pointerID(v))
}

// scratch holds the bytes of the number being written.
const scratch = new Uint8Array(8)
const scratchView = new DataView(scratch.buffer)

// writeFloat writes a number as equal numbers are: zeros of either sign alike,
// and a NaN, which equals nothing, at random.
function writeFloat(h: Hash, v: number): void {
  if (Number.isNaN(v)) {
    globalThis.crypto.getRandomValues(scratch)
  } else {
    scratchView.setFloat64(0, v + 0)
  }
  h.Write(scratch)
}

function writeUint64(h: Hash, v: bigint): void {
  scratchView.setBigUint64(0, v)
  h.Write(scratch)
}

// finalize is the murmur3 32-bit finalizer with a lane-specific multiplier.
function finalize(x: number, prime: number): number {
  x ^= x >>> 16
  x = Math.imul(x, 0x85ebca6b)
  x ^= x >>> 13
  x = Math.imul(x, prime)
  x ^= x >>> 16
  return x
}
