//nolint:shallow-module // Go stdlib internal/byteorder API
import * as $ from '@goscript/builtin/index.js'

// wideValue holds a uint64 whose two 32-bit words, low word first on the
// little-endian hosts that run GoScript, are wideWords. A 64-bit value is
// read and written through its words, with one bigint conversion.
const wideValue = new BigUint64Array(1)
const wideWords = new Uint32Array(wideValue.buffer)

// encoded2, encoded4 and encoded8 are windows of one buffer that holds the
// bytes to append, or to store in a slice that is not a Uint8Array.
const encoded8 = new Uint8Array(8)
const encoded4 = encoded8.subarray(0, 4)
const encoded2 = encoded8.subarray(0, 2)

// The functions that read or store bytes also take the bounds of a slice of b,
// which they access in place, as the compiler passes them.

// holds reports whether b[low:high] has room for n bytes in a Uint8Array.
function holds(
  b: $.Bytes,
  n: number,
  low: number,
  high: number | undefined,
): b is Uint8Array {
  return $.holdsByteWindow(b, low, high) && low + n <= (high ?? b.length)
}

// sliced returns b[low:high], which panics if the bounds are out of range.
function sliced(b: $.Bytes, low: number, high: number | undefined): $.Bytes {
  return $.goSlice(b as $.Slice<number>, low, high) as $.Bytes
}

// source returns the bytes of b, which must hold at least n.
function source(b: $.Bytes, n: number): Uint8Array {
  const bytes = $.readBytes(b)
  if (bytes.length < n) {
    $.outOfRangeIndex(n - 1, bytes.length)
  }
  return bytes
}

// store writes the n bytes that put encodes to the start of b[low:high], which
// must have room for them.
function store<V>(
  b: $.Bytes,
  n: number,
  put: (bytes: Uint8Array, v: V, at: number) => void,
  v: V,
  low: number,
  high: number | undefined,
): void {
  if (holds(b, n, low, high)) {
    put(b, v, low)
    return
  }
  b = sliced(b, low, high)
  const length = $.len(b as $.Slice<number>)
  if (length < n) {
    $.outOfRangeIndex(n - 1, length)
  }
  put(encoded8, v, 0)
  $.copy(b, encoded8.subarray(0, n))
}

// extend appends encoded bytes to b.
function extend(b: $.Bytes | null, encoded: Uint8Array): $.Bytes {
  return $.appendSlice(
    b as $.Slice<number>,
    encoded,
    $.byteSliceHint,
  ) as $.Bytes
}

// setWide sets wideWords to the words of v.
function setWide(v: bigint | number): void {
  wideValue[0] = typeof v === 'bigint' ? v : BigInt(Math.trunc(v))
}

// A Uint8Array keeps the low 8 bits of each value stored in it.
function put16LE(p: Uint8Array, v: number, at: number = 0): void {
  p[at] = v
  p[at + 1] = v >>> 8
}

function put16BE(p: Uint8Array, v: number, at: number = 0): void {
  p[at] = v >>> 8
  p[at + 1] = v
}

function put32LE(p: Uint8Array, v: number, at: number = 0): void {
  p[at] = v
  p[at + 1] = v >>> 8
  p[at + 2] = v >>> 16
  p[at + 3] = v >>> 24
}

function put32BE(p: Uint8Array, v: number, at: number = 0): void {
  p[at] = v >>> 24
  p[at + 1] = v >>> 16
  p[at + 2] = v >>> 8
  p[at + 3] = v
}

function put64LE(p: Uint8Array, v: bigint | number, at: number = 0): void {
  setWide(v)
  put32LE(p, wideWords[0], at)
  put32LE(p, wideWords[1], at + 4)
}

function put64BE(p: Uint8Array, v: bigint | number, at: number = 0): void {
  setWide(v)
  put32BE(p, wideWords[1], at)
  put32BE(p, wideWords[0], at + 4)
}

function get16LE(p: Uint8Array, at: number): number {
  return p[at] | (p[at + 1] << 8)
}

function get16BE(p: Uint8Array, at: number): number {
  return (p[at] << 8) | p[at + 1]
}

function get32LE(p: Uint8Array, at: number): number {
  return (
    (p[at] | (p[at + 1] << 8) | (p[at + 2] << 16) | (p[at + 3] << 24)) >>> 0
  )
}

function get32BE(p: Uint8Array, at: number): number {
  return (
    ((p[at] << 24) | (p[at + 1] << 16) | (p[at + 2] << 8) | p[at + 3]) >>> 0
  )
}

function get64LE(p: Uint8Array, at: number): bigint {
  wideWords[0] = get32LE(p, at)
  wideWords[1] = get32LE(p, at + 4)
  return wideValue[0]
}

function get64BE(p: Uint8Array, at: number): bigint {
  wideWords[1] = get32BE(p, at)
  wideWords[0] = get32BE(p, at + 4)
  return wideValue[0]
}

export function LittleEndian(): boolean {
  return true
}

export function BEUint16(b: $.Bytes, low: number = 0, high?: number): number {
  if (holds(b, 2, low, high)) return get16BE(b, low)
  return get16BE(source(sliced(b, low, high), 2), 0)
}

export function BEUint32(b: $.Bytes, low: number = 0, high?: number): number {
  if (holds(b, 4, low, high)) return get32BE(b, low)
  return get32BE(source(sliced(b, low, high), 4), 0)
}

export function BEUint64(b: $.Bytes, low: number = 0, high?: number): bigint {
  if (holds(b, 8, low, high)) return get64BE(b, low)
  return get64BE(source(sliced(b, low, high), 8), 0)
}

export function LEUint16(b: $.Bytes, low: number = 0, high?: number): number {
  if (holds(b, 2, low, high)) return get16LE(b, low)
  return get16LE(source(sliced(b, low, high), 2), 0)
}

export function LEUint32(b: $.Bytes, low: number = 0, high?: number): number {
  if (holds(b, 4, low, high)) return get32LE(b, low)
  return get32LE(source(sliced(b, low, high), 4), 0)
}

export function LEUint64(b: $.Bytes, low: number = 0, high?: number): bigint {
  if (holds(b, 8, low, high)) return get64LE(b, low)
  return get64LE(source(sliced(b, low, high), 8), 0)
}

export function BEPutUint16(
  b: $.Bytes,
  v: number,
  low: number = 0,
  high?: number,
): void {
  store(b, 2, put16BE, v, low, high)
}

export function BEPutUint32(
  b: $.Bytes,
  v: number,
  low: number = 0,
  high?: number,
): void {
  store(b, 4, put32BE, v, low, high)
}

export function BEPutUint64(
  b: $.Bytes,
  v: bigint | number,
  low: number = 0,
  high?: number,
): void {
  store(b, 8, put64BE, v, low, high)
}

export function LEPutUint16(
  b: $.Bytes,
  v: number,
  low: number = 0,
  high?: number,
): void {
  store(b, 2, put16LE, v, low, high)
}

export function LEPutUint32(
  b: $.Bytes,
  v: number,
  low: number = 0,
  high?: number,
): void {
  store(b, 4, put32LE, v, low, high)
}

export function LEPutUint64(
  b: $.Bytes,
  v: bigint | number,
  low: number = 0,
  high?: number,
): void {
  store(b, 8, put64LE, v, low, high)
}

export function BEAppendUint16(b: $.Bytes | null, v: number): $.Bytes {
  put16BE(encoded2, v)
  return extend(b, encoded2)
}

export function BEAppendUint32(b: $.Bytes | null, v: number): $.Bytes {
  put32BE(encoded4, v)
  return extend(b, encoded4)
}

export function BEAppendUint64(b: $.Bytes | null, v: bigint | number): $.Bytes {
  put64BE(encoded8, v)
  return extend(b, encoded8)
}

export function LEAppendUint16(b: $.Bytes | null, v: number): $.Bytes {
  put16LE(encoded2, v)
  return extend(b, encoded2)
}

export function LEAppendUint32(b: $.Bytes | null, v: number): $.Bytes {
  put32LE(encoded4, v)
  return extend(b, encoded4)
}

export function LEAppendUint64(b: $.Bytes | null, v: bigint | number): $.Bytes {
  put64LE(encoded8, v)
  return extend(b, encoded8)
}
