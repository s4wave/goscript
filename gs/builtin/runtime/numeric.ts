import { runtimePanic } from '../panic.js'
import { resolveTypeInfo, TypeKind, type GenericTypeArgs } from '../type.js'
import type {
  Slice,
  SliceProxy,
  StringHeaderData,
  TypedSlice,
} from '../slice.js'

export interface Complex {
  real: number
  imag: number
}

export function isComplexValue(value: unknown): value is Complex {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { real?: unknown }).real === 'number' &&
    typeof (value as { imag?: unknown }).imag === 'number'
  )
}

export function complex(real: number, imag: number): Complex {
  return { real, imag }
}

export function float32(value: number | bigint): number {
  return Math.fround(Number(value))
}

export function complex64(value: Complex): Complex
export function complex64(real: number | bigint, imag: number | bigint): Complex
export function complex64(
  valueOrReal: Complex | number | bigint,
  imag: number | bigint = 0,
): Complex {
  if (typeof valueOrReal === 'object') {
    return { real: float32(valueOrReal.real), imag: float32(valueOrReal.imag) }
  }
  return { real: float32(valueOrReal), imag: float32(imag) }
}

// complexOperand returns the complex number of an operand of a complex
// operation, which is a number for a constant of an integer or float value.
function complexOperand(value: Complex | number | bigint): Complex {
  return typeof value === 'object' ? value : { real: Number(value), imag: 0 }
}

// complexAdd returns a + b.
export function complexAdd(
  a: Complex | number | bigint,
  b: Complex | number | bigint,
): Complex {
  const x = complexOperand(a)
  const y = complexOperand(b)
  return { real: x.real + y.real, imag: x.imag + y.imag }
}

// complexSub returns a - b.
export function complexSub(
  a: Complex | number | bigint,
  b: Complex | number | bigint,
): Complex {
  const x = complexOperand(a)
  const y = complexOperand(b)
  return { real: x.real - y.real, imag: x.imag - y.imag }
}

// complexMul returns a * b.
export function complexMul(
  a: Complex | number | bigint,
  b: Complex | number | bigint,
): Complex {
  const x = complexOperand(a)
  const y = complexOperand(b)
  return {
    real: x.real * y.real - x.imag * y.imag,
    imag: x.real * y.imag + x.imag * y.real,
  }
}

// complexDiv returns a / b as the Go runtime computes it (complex128div):
// by Smith's algorithm, with the infinities and zeros of C99 Annex G when
// both parts of the quotient are NaN. A division by zero does not panic.
export function complexDiv(
  a: Complex | number | bigint,
  b: Complex | number | bigint,
): Complex {
  const n = complexOperand(a)
  const m = complexOperand(b)
  let e: number
  let f: number
  if (Math.abs(m.real) >= Math.abs(m.imag)) {
    const ratio = m.imag / m.real
    const denom = m.real + ratio * m.imag
    e = (n.real + n.imag * ratio) / denom
    f = (n.imag - n.real * ratio) / denom
  } else {
    const ratio = m.real / m.imag
    const denom = m.imag + ratio * m.real
    e = (n.real * ratio + n.imag) / denom
    f = (n.imag * ratio - n.real) / denom
  }
  if (!Number.isNaN(e) || !Number.isNaN(f)) {
    return { real: e, imag: f }
  }

  // Correct the result to infinities and zeros where they apply.
  let [x, y, c, d] = [n.real, n.imag, m.real, m.imag]
  const isInf = (v: number): boolean => v === Infinity || v === -Infinity
  if (c === 0 && d === 0 && (!Number.isNaN(x) || !Number.isNaN(y))) {
    e = copySign(Infinity, c) * x
    f = copySign(Infinity, c) * y
  } else if (
    (isInf(x) || isInf(y)) &&
    Number.isFinite(c) &&
    Number.isFinite(d)
  ) {
    x = copySign(isInf(x) ? 1 : 0, x)
    y = copySign(isInf(y) ? 1 : 0, y)
    e = Infinity * (x * c + y * d)
    f = Infinity * (y * c - x * d)
  } else if (
    (isInf(c) || isInf(d)) &&
    Number.isFinite(x) &&
    Number.isFinite(y)
  ) {
    c = copySign(isInf(c) ? 1 : 0, c)
    d = copySign(isInf(d) ? 1 : 0, d)
    e = 0 * (x * c + y * d)
    f = 0 * (y * c - x * d)
  }
  return { real: e, imag: f }
}

// copySign returns a value with the magnitude of v and the sign of sign,
// a negative zero counting as negative.
function copySign(v: number, sign: number): number {
  const negative = sign < 0 || Object.is(sign, -0)
  return negative ? -Math.abs(v) : Math.abs(v)
}

// complexEqual reports whether a == b.
export function complexEqual(
  a: Complex | number | bigint,
  b: Complex | number | bigint,
): boolean {
  const x = complexOperand(a)
  const y = complexOperand(b)
  return x.real === y.real && x.imag === y.imag
}

// complexNeg returns -a.
export function complexNeg(a: Complex | number | bigint): Complex {
  const x = complexOperand(a)
  return { real: -x.real, imag: -x.imag }
}

export function real(value: number | Complex | null | undefined): number {
  value = unwrapGoValue(value)
  if (typeof value === 'number') {
    return value
  }
  return value?.real ?? 0
}

export function imag(value: number | Complex | null | undefined): number {
  value = unwrapGoValue(value)
  if (typeof value === 'number') {
    return 0
  }
  return value?.imag ?? 0
}

function unwrapGoValue<T>(value: T): T {
  if (
    value !== null &&
    value !== undefined &&
    typeof value === 'object' &&
    '__goValue' in value
  ) {
    return (value as { __goValue: T }).__goValue
  }
  return value
}

// Bytes represents Go byte slices, including nil and array-backed slices.
// Its TypeScript type is that of any slice of numbers, but at run time a
// byte slice held in a typed array is a Uint8Array, never another TypedSlice.
export type Bytes = Uint8Array | Slice<number>
export type ByteData = TypedSlice | number[] | SliceProxy<number>

// maxSafeUintBigInt is the largest unsigned value JS number represents exactly.
// uint/uintptr are typed number but carry a runtime bigint above this bound so
// full 64-bit width (e.g. ^uint(0)) survives; see uint().
const maxSafeUintBigInt = BigInt(Number.MAX_SAFE_INTEGER)

// int truncates a numeric value, wrapping signed values at an explicit width.
export function int(value: number | bigint | string, bits = 0): number {
  // A finite number of a narrow width wraps with the bitwise operators.
  if (typeof value === 'number' && Number.isFinite(value)) {
    // The JavaScript bitwise operators truncate a finite number and wrap it to
    // 32 bits as Go's conversions do.
    if (bits === 32) {
      return value | 0
    }
    if (bits === 16) {
      return (value << 16) >> 16
    }
    if (bits === 8) {
      return (value << 24) >> 24
    }
  }
  if (typeof value === 'string') {
    value = BigInt(value)
  }
  if (typeof value === 'bigint') {
    if (bits > 0 && bits <= 64) {
      return Number(BigInt.asIntN(bits, value))
    }
    return Number(value)
  }
  // NaN and the infinities have no integer value: Go leaves their conversion
  // to the implementation, and arm64 and wasm give 0, which code relies on.
  if (!Number.isFinite(value)) {
    return 0
  }
  if (bits > 0 && bits < 64) {
    const modulo = 2 ** bits
    const sign = 2 ** (bits - 1)
    let truncated = Math.trunc(value)
    truncated %= modulo
    if (truncated < 0) {
      truncated += modulo
    }
    if (truncated >= sign) {
      truncated -= modulo
    }
    return truncated
  }
  return Math.trunc(value)
}

// intFromWide converts an int64 or uint64 to a signed integer of fewer bits,
// as int32(x) does.
export function intFromWide(value: number | bigint, bits: number): number {
  // A bigint keeps the bits of its low word, read through the words of
  // wideValue, and a number converts as int does.
  if (typeof value === 'bigint' && bits <= 32) {
    wideValue[0] = value
    return (wideWords[0] << (32 - bits)) >> (32 - bits)
  }
  return typeof value === 'bigint' ?
      Number(BigInt.asIntN(bits, value))
    : int(value, bits)
}

// uintFromWide converts an int64 or uint64 to an unsigned integer of fewer
// bits, as uint32(x) does.
export function uintFromWide(value: number | bigint, bits: number): number {
  // A bigint keeps the bits of its low word, read through the words of
  // wideValue, and a number converts as uint does.
  if (typeof value === 'bigint' && bits <= 32) {
    wideValue[0] = value
    return (wideWords[0] << (32 - bits)) >>> (32 - bits)
  }
  return typeof value === 'bigint' ?
      Number(BigInt.asUintN(bits, value))
    : uint(value, bits)
}

// int64ToNumber converts an int64 to the nearest number, as float64(x) and
// int(x) do. It adds the two words of the value, which V8 compiles to
// machine operations, where it does not compile Number of a bigint. The sum
// of the exact high part and the low word is rounded once, so it is the
// nearest number, as Number gives.
export function int64ToNumber(value: number | bigint): number {
  // A number is already one.
  if (typeof value === 'number') {
    return value
  }

  // A bigint is read as its signed high word and unsigned low word.
  wideValue[0] = value
  return wideWords[1] * 4294967296 + (wideWords[0] >>> 0)
}

// uint64ToNumber converts a uint64 to the nearest number, as float64(x)
// does, through its words as int64ToNumber does.
export function uint64ToNumber(value: number | bigint): number {
  // A number is already one.
  if (typeof value === 'number') {
    return value
  }

  // A bigint is read as two unsigned words.
  wideValue[0] = value
  return (wideWords[1] >>> 0) * 4294967296 + (wideWords[0] >>> 0)
}

// wideValue holds a 64-bit value whose two 32-bit words, low word first on
// the little-endian hosts that run GoScript, are wideWords. Conversions
// between bigints and numbers through them avoid the BigInt and Number calls,
// which V8 does not compile to machine operations.
const wideValue = new BigInt64Array(1)
const wideWords = new Int32Array(wideValue.buffer)

// wideFromSafeInteger returns a safe integer as a bigint, through its words.
function wideFromSafeInteger(value: number): bigint {
  // The high word is the floor of the value over 2^32, and the low word the
  // rest, which the Int32Array wraps to its 32 bits.
  const high = Math.floor(value / 4294967296)
  wideWords[1] = high
  wideWords[0] = value - high * 4294967296
  return wideValue[0]
}

// uint converts a value to an unsigned Go integer width.
export function uint(value: number | bigint | string, bits?: number): number
export function uint(
  value: number | StringHeaderData,
  bits?: number,
): number | StringHeaderData
export function uint(
  value: number | bigint | string | StringHeaderData,
  bits?: number,
): number | bigint | StringHeaderData
export function uint(
  value: number | bigint | string | StringHeaderData,
  bits = 64,
): number | bigint | StringHeaderData {
  if (typeof value === 'number' && Number.isFinite(value)) {
    if (bits === 8) {
      return value & 0xff
    }
    if (bits === 16) {
      return value & 0xffff
    }
    if (bits === 32) {
      return value >>> 0
    }
  }
  return uintGeneral(value, bits)
}

// uintGeneral normalizes values outside the common finite-number widths.
function uintGeneral(
  value: number | bigint | string | StringHeaderData,
  bits: number,
): number | bigint | StringHeaderData {
  if (typeof value === 'object') {
    return value
  }
  if (typeof value === 'string') {
    value = BigInt(value)
  }
  if (typeof value === 'bigint') {
    // A bigint that fits 32 bits is its number, as for uint32(x).
    if (bits === 32 && value >= 0n && value <= 0xffffffffn) {
      return Number(value)
    }
    const normalized = BigInt.asUintN(Math.min(bits, 64), value)
    // Above 2^53 the value cannot round-trip through number, so keep the bigint
    // to preserve full 64-bit width; uint arithmetic routes through the
    // int64*/uint64* helpers, which accept number | bigint.
    if (bits >= 64 && normalized > maxSafeUintBigInt) {
      return normalized
    }
    return Number(normalized)
  }
  // NaN and the infinities convert to 0, as for int.
  if (!Number.isFinite(value)) {
    return 0
  }
  if (bits >= 64) {
    const truncated = Math.trunc(value)
    if (truncated >= 0 && truncated <= Number.MAX_SAFE_INTEGER) {
      return truncated
    }
    // Out of safe range: normalize through bigint and keep full width.
    return uint(BigInt(truncated), 64)
  }
  const modulo = 2 ** bits
  let truncated = Math.trunc(value)
  truncated %= modulo
  if (truncated < 0) {
    truncated += modulo
  }
  return truncated
}

// genericConvert converts a value to the named type argument, as in the Go
// conversion T(x) where T is a type parameter. A numeric value takes the
// representation and width of the type argument's underlying basic type,
// such as a bigint for int64 or an object for complex64; any other value is
// unchanged.
export function genericConvert<T>(
  typeArgs: GenericTypeArgs | undefined,
  name: string,
  value: unknown,
): T {
  const type = typeArgs?.[name]?.type
  const info = resolveTypeInfo(type)
  if (info?.kind !== TypeKind.Basic) {
    return value as T
  }
  if (typeof value !== 'number' && typeof value !== 'bigint') {
    // A complex number takes the precision of the type argument.
    return (
      info.name === 'complex64' && isComplexValue(value) ?
        complex64(value)
      : value) as T
  }
  switch (info.name) {
    case 'int64':
      return int64(value) as T
    case 'uint64':
      return uint64(value) as T
    case 'int8':
      return int(value, 8) as T
    case 'int16':
      return int(value, 16) as T
    case 'int32':
    case 'rune':
      return int(value, 32) as T
    case 'int':
      // int is 64 bits, so a uint64 beyond its range wraps as in Go.
      return int(value, 64) as T
    case 'uint8':
    case 'byte':
      return uint(value, 8) as T
    case 'uint16':
      return uint(value, 16) as T
    case 'uint32':
      return uint(value, 32) as T
    case 'uint':
    case 'uintptr':
      return uint(value, 64) as T
    case 'float32':
      return float32(value) as T
    case 'float64':
      return Number(value) as T
    case 'complex64':
      return complex64(value, 0) as T
    case 'complex128':
      return complex(Number(value), 0) as T
    default:
      return value as T
  }
}

// int64 converts a value to a Go int64, preserving the full 64-bit range as a
// bigint with two's-complement wraparound. int64 and uint64 are the Go types
// GoScript represents as TypeScript bigint; narrower ints stay number.
export function int64(value: number | bigint | string): bigint {
  return int64Value(typeof value === 'string' ? BigInt(value) : value)
}

// uint64 converts a value to a Go uint64, preserving the full 64-bit range as a
// bigint with modular wraparound.
export function uint64(value: number | bigint | string): bigint {
  return uint64Value(typeof value === 'string' ? BigInt(value) : value)
}

// isSafeNumber reports whether the integer part of a number converts to a
// bigint exactly, which is false for NaN.
function isSafeNumber(value: number): boolean {
  return value > -9007199254740992 && value < 9007199254740992
}

// wideShiftAmount converts a Go shift count into the JavaScript bigint domain.
// Only counts below 64 can affect a 64-bit result, so Number preserves every
// behaviorally relevant count exactly before the bigint shift.
function wideShiftAmount(shift: number | bigint): bigint {
  // Go panics on a negative shift count of every integer type.
  if (typeof shift === 'bigint' ? shift < 0n : shift < 0) {
    runtimePanic('runtime error: negative shift amount')
  }

  // The counts that matter for a 64-bit value are shared bigints, and
  // other counts are converted.
  if (
    typeof shift === 'number' &&
    shift >= 0 &&
    shift <= 64 &&
    shift % 1 === 0
  ) {
    return wideShiftAmounts[shift]
  }

  // A larger count shifts every bit out as 64 does, without making the
  // bigint of a huge shift left.
  if (shift > 64) {
    return wideShiftAmounts[64]
  }
  return BigInt(Math.trunc(Number(shift)))
}

// wideShiftAmounts holds the shift counts 0 to 64 as bigints, so that a shift
// of a 64-bit value allocates no bigint for its count.
const wideShiftAmounts = Array.from({ length: 65 }, (_, idx) => BigInt(idx))

// wideShiftCount returns a shift count below 64 as a bigint, or undefined
// for other counts.
function wideShiftCount(shift: number | bigint): bigint | undefined {
  // A bigint count is its own bigint, and a number count indexes the table,
  // which has no entry for negative or fractional counts.
  if (typeof shift === 'bigint') {
    return shift >= 0n && shift < 64n ? shift : undefined
  }
  return shift < 64 ? wideShiftAmounts[shift] : undefined
}

export function uint64Shl(
  value: number | bigint,
  shift: number | bigint,
): bigint {
  // A bigint shifted by a count below 64 keeps 64 bits of the bigint shift.
  if (typeof value === 'bigint') {
    const amount = wideShiftCount(shift)
    if (amount !== undefined) {
      return BigInt.asUintN(64, value << amount)
    }
  }

  // Other operands are converted to their 64 bits first.
  return uint64Result(uint64Value(value) << wideShiftAmount(shift))
}

export function uint64Shr(
  value: number | bigint,
  shift: number | bigint,
): bigint {
  // A bigint shifted by a count below 64 shifts its 64 bits.
  if (typeof value === 'bigint') {
    const amount = wideShiftCount(shift)
    if (amount !== undefined) {
      return BigInt.asUintN(64, value) >> amount
    }
  }

  // Other operands are converted to their 64 bits first.
  return uint64Value(value) >> wideShiftAmount(shift)
}

export function int64Shl(
  value: number | bigint,
  shift: number | bigint,
): bigint {
  // A bigint shifted by a count below 64 keeps 64 bits of the bigint shift.
  if (typeof value === 'bigint') {
    const amount = wideShiftCount(shift)
    if (amount !== undefined) {
      return BigInt.asIntN(64, value << amount)
    }
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(value) << wideShiftAmount(shift))
}

export function int64Shr(
  value: number | bigint,
  shift: number | bigint,
): bigint {
  // A bigint shifted by a count below 64 shifts its 64 bits.
  if (typeof value === 'bigint') {
    const amount = wideShiftCount(shift)
    if (amount !== undefined) {
      return BigInt.asIntN(64, value) >> amount
    }
  }

  // Other operands are converted to their 64 bits first.
  return int64Result(int64Value(value) >> wideShiftAmount(shift))
}

// int64Bits and uint64Bits hold 1<<k for the counts k that keep the bit in
// 64 bits, the 64 masks of bit flags.
const int64Bits = Array.from({ length: 64 }, (_, k) =>
  BigInt.asIntN(64, 1n << BigInt(k)),
)
const uint64Bits = Array.from({ length: 64 }, (_, k) => 1n << BigInt(k))

// int64Bit returns int64(1) << shift, as for a bit flag mask 1<<f.
export function int64Bit(shift: number | bigint): bigint {
  // A count below 64 selects its bit, and other counts shift as usual.
  const bit = int64Bits[wideBitIndex(shift)]
  return bit !== undefined ? bit : int64Shl(1n, shift)
}

// uint64Bit returns uint64(1) << shift.
export function uint64Bit(shift: number | bigint): bigint {
  // A count below 64 selects its bit, and other counts shift as usual.
  const bit = uint64Bits[wideBitIndex(shift)]
  return bit !== undefined ? bit : uint64Shl(1n, shift)
}

// wideBitIndex returns the index of the bit table for a shift count, which
// is outside the table for counts of 64 or more and negative counts.
function wideBitIndex(shift: number | bigint): number {
  return (
    typeof shift === 'number' ? shift
    : shift >= 0n && shift < 64n ? Number(shift)
    : -1
  )
}

export function uintShr(
  value: number | bigint,
  shift: number | bigint,
  bits = 32,
): number {
  const width = Math.min(bits, 32)
  const amount = Math.trunc(Number(shift))
  if (amount < 0) {
    runtimePanic('runtime error: negative shift amount')
  }
  if (amount >= width) {
    return 0
  }
  return Number(uint(value, width)) >>> amount
}

// intQuo returns left / right truncated toward zero, for the integers that
// are numbers. A zero divisor panics, as it does in Go.
export function intQuo(left: number, right: number): number {
  if (right === 0) {
    runtimePanic('runtime error: integer divide by zero')
  }
  return Math.trunc(left / right)
}

// intRem returns left % right, for the integers that are numbers. A zero
// divisor panics, as it does in Go.
export function intRem(left: number, right: number): number {
  if (right === 0) {
    runtimePanic('runtime error: integer divide by zero')
  }
  return left % right
}

// intAnd returns left & right for Go ints, which are numbers exact to 2^53.
// The JavaScript & keeps only 32 bits, so it applies only to two int32s.
export function intAnd(left: number, right: number): number {
  // Two int32s have the bits of the JavaScript operator.
  if ((left | 0) === left && (right | 0) === right) {
    return left & right
  }

  // Other ints combine their high and low words separately.
  const leftHigh = intHighWord(left)
  const rightHigh = intHighWord(right)
  const low = (left - leftHigh * 4294967296) & (right - rightHigh * 4294967296)
  return (leftHigh & rightHigh) * 4294967296 + (low >>> 0)
}

// intOr returns left | right for Go ints, as intAnd does for &.
export function intOr(left: number, right: number): number {
  // Two int32s have the bits of the JavaScript operator.
  if ((left | 0) === left && (right | 0) === right) {
    return left | right
  }

  // Other ints combine their high and low words separately.
  const leftHigh = intHighWord(left)
  const rightHigh = intHighWord(right)
  const low = (left - leftHigh * 4294967296) | (right - rightHigh * 4294967296)
  return (leftHigh | rightHigh) * 4294967296 + (low >>> 0)
}

// intXor returns left ^ right for Go ints, as intAnd does for &.
export function intXor(left: number, right: number): number {
  // Two int32s have the bits of the JavaScript operator.
  if ((left | 0) === left && (right | 0) === right) {
    return left ^ right
  }

  // Other ints combine their high and low words separately.
  const leftHigh = intHighWord(left)
  const rightHigh = intHighWord(right)
  const low = (left - leftHigh * 4294967296) ^ (right - rightHigh * 4294967296)
  return (leftHigh ^ rightHigh) * 4294967296 + (low >>> 0)
}

// intAndNot returns left &^ right for Go ints. The complement of an int is
// -right - 1, which is exact.
export function intAndNot(left: number, right: number): number {
  return intAnd(left, -right - 1)
}

// intHighWord returns the high 32-bit word of an int, the floor of the int
// over 2^32, whose low word is the int minus the high word times 2^32.
function intHighWord(value: number): number {
  return Math.floor(value / 4294967296)
}

// intShl returns value << count for Go ints. JavaScript's << keeps 32 bits and
// takes the count modulo 32, so it applies only to an int32 shifted by less
// than 32 that keeps all its bits.
export function intShl(value: number, count: number | bigint): number {
  count = shiftCount(count)
  // An int32 whose shift loses no bits is the JavaScript shift.
  if (count < 32) {
    const shifted = value << count
    if (shifted >> count === value) {
      return shifted
    }
  }
  return intShlWide(value, count)
}

// intShlWide returns value << count for the ints and counts that intShl
// does not shift with the JavaScript operator. The caller has converted the
// count through shiftCount, so it is not negative.
function intShlWide(value: number, count: number): number {
  // A count of 64 or more shifts out all bits.
  if (count >= 64) {
    return 0
  }

  // The product is exact while it is a safe integer; past that the shift
  // wraps to 64 bits, as Go's does.
  const shifted = value * 2 ** count
  if (Number.isSafeInteger(shifted)) {
    return shifted
  }
  return Number(BigInt.asIntN(64, BigInt(value) << BigInt(count)))
}

// intShr returns value >> count for Go ints, as intShl does for <<.
export function intShr(value: number, count: number | bigint): number {
  count = shiftCount(count)
  // An int32 shifted by less than 32 is the JavaScript shift.
  if ((value | 0) === value && count < 32) {
    return value >> count
  }

  // Other shifts are the floor of the quotient by 2^count, which is exact,
  // and a count over 63 shifts as 63 does.
  return Math.floor(value / 2 ** Math.min(count, 63))
}

// shiftCount converts a Go shift count, which may be an int64 or uint64
// bigint, to the number the shift helpers count with. A count of 64 or more
// shifts every bit out of a 64-bit value, so rounding a count above 2^53 does
// not change the result. A negative count panics, as Go's shifts do for every
// integer type.
export function shiftCount(value: number | bigint): number {
  const count = typeof value === 'bigint' ? Number(value) : value
  if (count < 0) {
    runtimePanic('runtime error: negative shift amount')
  }
  return count
}

// narrowShl returns value << shift for Go integers of 32 bits or fewer, as
// an int32 that the caller wraps to the width of its type. Go shifts all bits
// out for a count of 32 or more, which the JavaScript operator takes modulo 32.
export function narrowShl(value: number, shift: number | bigint): number {
  const amount = shiftCount(shift)
  return amount < 32 ? value << amount : 0
}

// int64Value returns the integer part of a value, wrapped to an int64. The
// asIntN and asUintN of 64 bits compile to a machine operation, which a
// comparison of the value with the bounds of the type does not.
export function int64Value(value: number | bigint): bigint {
  if (typeof value === 'bigint') {
    return BigInt.asIntN(64, value)
  }
  if (isSafeNumber(value)) {
    return wideFromSafeInteger(Math.trunc(value))
  }
  return BigInt.asIntN(64, BigInt(Math.trunc(value)))
}

// int64Result wraps the bigint result of an operation to an int64.
export function int64Result(value: bigint): bigint {
  return BigInt.asIntN(64, value)
}

// uint64Value returns the integer part of a value, wrapped to a uint64.
export function uint64Value(value: number | bigint): bigint {
  if (typeof value === 'bigint') {
    return BigInt.asUintN(64, value)
  }
  if (isSafeNumber(value)) {
    return BigInt.asUintN(64, wideFromSafeInteger(Math.trunc(value)))
  }
  return BigInt.asUintN(64, BigInt(Math.trunc(value)))
}

// uint64Result wraps the bigint result of an operation to a uint64.
export function uint64Result(value: bigint): bigint {
  return BigInt.asUintN(64, value)
}
