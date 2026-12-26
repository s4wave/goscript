// Package utf8 implements functions and constants to support text encoded in UTF-8.
//
// The functions that neither keep nor return their slice also take the bounds
// of a window of it, for a caller that would otherwise make a slice per call,
// such as compiled code (see sliceBoundsFunctions in meta.json).

import * as $ from '@goscript/builtin/index.js'

// RuneError is the "error" Rune or "Unicode replacement character".
export const RuneError = 0xfffd

// RuneSelf is the maximum rune value that can be represented as a single byte.
export const RuneSelf = 0x80

// MaxRune is the maximum valid Unicode code point.
export const MaxRune = 0x10ffff

// UTFMax is the maximum number of bytes of a UTF-8 encoded Unicode character.
export const UTFMax = 4

// AppendRune appends the UTF-8 encoding of r to the end of p and returns the extended buffer.
export function AppendRune(p: $.Bytes, r: number): $.Bytes {
  if (r >= 0 && r < RuneSelf) {
    return $.append(p as $.Slice<number>, r, $.byteSliceHint)
  }
  const encoded = new Uint8Array(UTFMax)
  const n = encodeRune(encoded, 0, r)
  return $.appendSlice(
    p as $.Slice<number>,
    encoded.subarray(0, n),
    $.byteSliceHint,
  )
}

// DecodeLastRune unpacks the last UTF-8 encoding in p and returns the rune and its width in bytes.
export function DecodeLastRune(
  p: $.Bytes,
  low: number = 0,
  high?: number,
): [number, number] {
  if ($.holdsByteWindow(p, low, high)) {
    return decodeLastRune(p, low, high ?? p.length)
  }
  const bytes = $.readBytes($.goSlice(p, low, high))
  return decodeLastRune(bytes, 0, bytes.length)
}

// decodeLastRune implements DecodeLastRune for bytes[low:high] as in Go: it
// backs up to the start of the last rune and decodes it, or returns RuneError
// with width 1.
function decodeLastRune(
  bytes: Uint8Array,
  low: number,
  high: number,
): [number, number] {
  // An ASCII byte is its rune.
  if (high === low) {
    return [RuneError, 0]
  }
  let start = high - 1
  if (bytes[start] < RuneSelf) {
    return [bytes[start], 1]
  }

  // The first byte of the rune is at most UTFMax bytes back.
  const lim = Math.max(high - UTFMax, low)
  for (start--; start >= lim; start--) {
    if (RuneStart(bytes[start])) {
      break
    }
  }
  if (start < low) {
    start = low
  }
  const decoded = $.decodeRune(bytes, start, high)
  return start + decoded[1] === high ? decoded : [RuneError, 1]
}

// DecodeLastRuneInString is like DecodeLastRune but its input is a string.
export function DecodeLastRuneInString(
  s: string,
  low: number = 0,
  high?: number,
): [number, number] {
  // Bounds out of range panic.
  const end = high ?? s.length
  if (low < 0 || low > end || end > s.length) {
    $.sliceString(s, low, high)
  }
  if (end !== low && s.charCodeAt(end - 1) < RuneSelf) {
    return [s.charCodeAt(end - 1), 1]
  }

  // Only the last bytes of the string can hold its last rune.
  const start = Math.max(low, end - UTFMax)
  return DecodeLastRune($.stringToBytes(s.substring(start, end)))
}

// DecodeRune unpacks the first UTF-8 encoding in p and returns the rune and its width in bytes.
export function DecodeRune(
  p: $.Bytes,
  low: number = 0,
  high?: number,
): [number, number] {
  if ($.holdsByteWindow(p, low, high)) {
    return $.decodeRune(p, low, high)
  }
  return $.decodeRune($.readBytes($.goSlice(p, low, high)))
}

// DecodeRuneInString is like DecodeRune but its input is a string.
// Also accepts Bytes for Go's []byte to string conversion pattern.
export function DecodeRuneInString(
  s: string | $.Bytes,
  low: number = 0,
  high?: number,
): [number, number] {
  if (typeof s !== 'string') {
    return DecodeRune($.stringToBytes(s), low, high)
  }
  if (high === undefined && low >= 0 && low <= s.length) {
    return $.decodeRuneInString(s, low)
  }
  return $.decodeRuneInString($.sliceString(s, low, high))
}

// EncodeRune writes into p (which must be large enough) the UTF-8 encoding of the rune.
export function EncodeRune(
  p: Uint8Array | $.Slice<number>,
  r: number,
  low: number = 0,
  high?: number,
): number {
  if ($.holdsByteWindow(p, low, high)) {
    const n = runeSize(r)
    const room = (high ?? p.length) - low
    if (room < n) {
      $.outOfRangeIndex(n - 1, room)
    }
    return encodeRune(p, low, r)
  }

  // The bytes of any other slice are stored one by one, the last one first,
  // which panics before a store if the slice is too short.
  const dst = $.goSlice(p as $.Slice<number>, low, high)
  const encoded = new Uint8Array(UTFMax)
  const n = encodeRune(encoded, 0, r)
  if ($.len(dst) < n) {
    $.outOfRangeIndex(n - 1, $.len(dst))
  }
  $.copy(dst, encoded.subarray(0, n))
  return n
}

// runeSize returns the number of bytes that encodeRune writes for r.
function runeSize(r: number): number {
  if (r >= 0 && r < RuneSelf) return 1
  if (r >= 0 && r < 0x800) return 2
  return ValidRune(r) && r >= 0x10000 ? 4 : 3
}

// encodeRune writes the encoding of r, or of RuneError if r is not valid, at
// offset i of p and returns its size.
function encodeRune(p: Uint8Array, i: number, r: number): number {
  const size = runeSize(r)
  if (size === 1) {
    p[i] = r
    return 1
  }
  if (!ValidRune(r)) {
    r = RuneError
  }

  // The leading byte has a bit for each byte of the encoding, and each byte
  // after it holds six bits of the rune.
  for (let k = size - 1; k > 0; k--) {
    p[i + k] = 0x80 | (r & 0x3f)
    r >>= 6
  }
  p[i] = ((0xf00 >> size) & 0xff) | r
  return size
}

// FullRune reports whether the bytes in p begin with a full UTF-8 encoding of a rune.
// An invalid encoding is considered a full rune, since it converts to a
// width-1 error rune.
export function FullRune(p: $.Bytes, low: number = 0, high?: number): boolean {
  if ($.holdsByteWindow(p, low, high)) {
    return fullRune(p, low, high ?? p.length)
  }
  const bytes = $.readBytes($.goSlice(p, low, high))
  return fullRune(bytes, 0, bytes.length)
}

// fullRune implements FullRune for bytes[low:high] as in Go: only a prefix of
// a valid encoding that is shorter than the encoding's size is not a full rune.
function fullRune(bytes: Uint8Array, low: number, high: number): boolean {
  const n = high - low
  if (n === 0) {
    return false
  }
  const b0 = bytes[low]
  if (b0 < RuneSelf) {
    return true
  }
  const [size, lo, hi] = $.utf8SequenceShape(b0)
  if (n >= size) {
    return true
  }
  const b1 = bytes[low + 1]
  if (n > 1 && (b1 < lo || b1 > hi)) {
    return true
  }
  return n > 2 && RuneStart(bytes[low + 2])
}

// FullRuneInString is like FullRune but its input is a string.
export function FullRuneInString(s: string): boolean {
  return FullRune($.stringToBytes(s.slice(0, UTFMax)))
}

// RuneCount returns the number of runes in p.
export function RuneCount(p: $.Bytes, low: number = 0, high?: number): number {
  if ($.holdsByteWindow(p, low, high)) {
    return runeCount(p, low, high ?? p.length)
  }
  const bytes = $.readBytes($.goSlice(p, low, high))
  return runeCount(bytes, 0, bytes.length)
}

// runeCount counts the runes of bytes[low:high] as in Go, where each invalid
// byte is one rune.
function runeCount(bytes: Uint8Array, low: number, high: number): number {
  let n = 0
  for (let i = low; i < high; n++) {
    i += bytes[i] < RuneSelf ? 1 : $.decodeRune(bytes, i, high)[1]
  }
  return n
}

// RuneCountInString is like RuneCount but its input is a string.
export function RuneCountInString(s: string): number {
  let n = 0
  for (let i = 0; i < s.length; n++) {
    i += s.charCodeAt(i) < RuneSelf ? 1 : $.decodeRuneInString(s, i)[1]
  }
  return n
}

// RuneLen returns the number of bytes required to encode the rune.
export function RuneLen(r: number): number {
  return ValidRune(r) ? runeSize(r) : -1
}

// RuneStart reports whether the byte could be the first byte of an encoded, possibly invalid rune.
export function RuneStart(b: number): boolean {
  return (b & 0xc0) !== 0x80
}

// Valid reports whether p consists entirely of valid UTF-8-encoded runes.
export function Valid(p: $.Bytes, low: number = 0, high?: number): boolean {
  if ($.holdsByteWindow(p, low, high)) {
    return valid(p, low, high ?? p.length)
  }
  const bytes = $.readBytes($.goSlice(p, low, high))
  return valid(bytes, 0, bytes.length)
}

// valid reports whether every rune of bytes[low:high] decodes without error.
function valid(bytes: Uint8Array, low: number, high: number): boolean {
  for (let i = low; i < high; ) {
    if (bytes[i] < RuneSelf) {
      i++
      continue
    }
    const [r, size] = $.decodeRune(bytes, i, high)
    if (r === RuneError && size === 1) {
      return false
    }
    i += size
  }
  return true
}

// ValidRune reports whether r can be legally encoded as UTF-8.
export function ValidRune(r: number): boolean {
  return r >= 0 && r <= MaxRune && !(r >= 0xd800 && r <= 0xdfff)
}

// ValidString reports whether s consists entirely of valid UTF-8-encoded runes.
export function ValidString(s: string): boolean {
  for (let i = 0; i < s.length; ) {
    if (s.charCodeAt(i) < RuneSelf) {
      i++
      continue
    }
    const [r, size] = $.decodeRuneInString(s, i)
    if (r === RuneError && size === 1) {
      return false
    }
    i += size
  }
  return true
}
