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

const scratchRune = new Uint8Array(UTFMax)

// AppendRune appends the UTF-8 encoding of r to the end of p and returns the extended buffer.
export function AppendRune(p: $.Bytes, r: number): $.Bytes {
  if (r >= 0 && r < RuneSelf) {
    return $.append(p as $.Slice<number>, r, $.byteSliceHint)
  }
  const n = encodeRune(scratchRune, 0, r)
  return $.appendSlice(
    p as $.Slice<number>,
    scratchRune.subarray(0, n),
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
  if (end === low) {
    return [RuneError, 0]
  }
  let start = end - 1
  const last = s.charCodeAt(start)
  if (last < RuneSelf) {
    return [last, 1]
  }
  if (last > 0xff) {
    const winStart = Math.max(low, end - UTFMax)
    return DecodeLastRune($.stringToBytes(s.substring(winStart, end)))
  }

  // The first byte of the rune is at most UTFMax bytes back.
  const lim = Math.max(end - UTFMax, low)
  for (start--; start >= lim; start--) {
    const b = s.charCodeAt(start)
    if (b > 0xff) {
      const winStart = Math.max(low, end - UTFMax)
      return DecodeLastRune($.stringToBytes(s.substring(winStart, end)))
    }
    if ((b & 0xc0) !== 0x80) {
      break
    }
  }
  if (start < low) {
    start = low
  }
  const decoded =
    end === s.length ?
      $.decodeRuneInString(s, start)
    : $.decodeRuneInString(s.substring(start, end), 0)
  return start + decoded[1] === end ? decoded : [RuneError, 1]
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
  const n = s.length
  if (n === 0) {
    return false
  }
  const b0 = s.charCodeAt(0)
  if (b0 < RuneSelf) {
    return true
  }
  if (b0 > 0xff) {
    return FullRune($.stringToBytes(s.slice(0, UTFMax)))
  }
  let size: number
  let lo = 0x80
  let hi = 0xbf
  if (b0 >= 0xc2 && b0 <= 0xdf) {
    size = 2
  } else if (b0 >= 0xe0 && b0 <= 0xef) {
    size = 3
    if (b0 === 0xe0) lo = 0xa0
    else if (b0 === 0xed) hi = 0x9f
  } else if (b0 >= 0xf0 && b0 <= 0xf4) {
    size = 4
    if (b0 === 0xf0) lo = 0x90
    else if (b0 === 0xf4) hi = 0x8f
  } else {
    return true
  }
  if (n >= size) {
    return true
  }
  if (n > 1) {
    const b1 = s.charCodeAt(1)
    if (b1 < lo || b1 > hi) {
      return true
    }
  }
  return n > 2 && (s.charCodeAt(2) & 0xc0) !== 0x80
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
  let i = low
  while (i < high) {
    const b0 = bytes[i]
    n++
    if (b0 < RuneSelf) {
      i++
      continue
    }
    if (b0 >= 0xc2 && b0 <= 0xdf) {
      if (i + 1 < high && (bytes[i + 1] & 0xc0) === 0x80) {
        i += 2
        continue
      }
    } else if (b0 >= 0xe0 && b0 <= 0xef) {
      if (i + 2 < high) {
        const b1 = bytes[i + 1]
        const lo = b0 === 0xe0 ? 0xa0 : 0x80
        const hi = b0 === 0xed ? 0x9f : 0xbf
        if (b1 >= lo && b1 <= hi && (bytes[i + 2] & 0xc0) === 0x80) {
          i += 3
          continue
        }
      }
    } else if (b0 >= 0xf0 && b0 <= 0xf4) {
      if (i + 3 < high) {
        const b1 = bytes[i + 1]
        const lo = b0 === 0xf0 ? 0x90 : 0x80
        const hi = b0 === 0xf4 ? 0x8f : 0xbf
        if (
          b1 >= lo &&
          b1 <= hi &&
          (bytes[i + 2] & 0xc0) === 0x80 &&
          (bytes[i + 3] & 0xc0) === 0x80
        ) {
          i += 4
          continue
        }
      }
    }
    i++
  }
  return n
}

// RuneCountInString is like RuneCount but its input is a string.
export function RuneCountInString(s: string): number {
  const len = s.length
  let n = 0
  let i = 0
  while (i < len) {
    const b0 = s.charCodeAt(i)
    n++
    if (b0 < RuneSelf) {
      i++
      continue
    }
    if (b0 >= 0xc2 && b0 <= 0xdf) {
      if (i + 1 < len && (s.charCodeAt(i + 1) & 0xc0) === 0x80) {
        i += 2
        continue
      }
    } else if (b0 >= 0xe0 && b0 <= 0xef) {
      if (i + 2 < len) {
        const b1 = s.charCodeAt(i + 1)
        const lo = b0 === 0xe0 ? 0xa0 : 0x80
        const hi = b0 === 0xed ? 0x9f : 0xbf
        if (b1 >= lo && b1 <= hi && (s.charCodeAt(i + 2) & 0xc0) === 0x80) {
          i += 3
          continue
        }
      }
    } else if (b0 >= 0xf0 && b0 <= 0xf4) {
      if (i + 3 < len) {
        const b1 = s.charCodeAt(i + 1)
        const lo = b0 === 0xf0 ? 0x90 : 0x80
        const hi = b0 === 0xf4 ? 0x8f : 0xbf
        if (
          b1 >= lo &&
          b1 <= hi &&
          (s.charCodeAt(i + 2) & 0xc0) === 0x80 &&
          (s.charCodeAt(i + 3) & 0xc0) === 0x80
        ) {
          i += 4
          continue
        }
      }
    }
    i++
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
  let i = low
  while (i < high) {
    const b0 = bytes[i]
    if (b0 < RuneSelf) {
      i++
      continue
    }
    if (b0 >= 0xc2 && b0 <= 0xdf) {
      if (i + 1 >= high || (bytes[i + 1] & 0xc0) !== 0x80) return false
      i += 2
    } else if (b0 >= 0xe0 && b0 <= 0xef) {
      if (i + 2 >= high) return false
      const b1 = bytes[i + 1]
      const lo = b0 === 0xe0 ? 0xa0 : 0x80
      const hi = b0 === 0xed ? 0x9f : 0xbf
      if (b1 < lo || b1 > hi || (bytes[i + 2] & 0xc0) !== 0x80) return false
      i += 3
    } else if (b0 >= 0xf0 && b0 <= 0xf4) {
      if (i + 3 >= high) return false
      const b1 = bytes[i + 1]
      const lo = b0 === 0xf0 ? 0x90 : 0x80
      const hi = b0 === 0xf4 ? 0x8f : 0xbf
      if (
        b1 < lo ||
        b1 > hi ||
        (bytes[i + 2] & 0xc0) !== 0x80 ||
        (bytes[i + 3] & 0xc0) !== 0x80
      ) {
        return false
      }
      i += 4
    } else {
      return false
    }
  }
  return true
}

// ValidRune reports whether r can be legally encoded as UTF-8.
export function ValidRune(r: number): boolean {
  return r >= 0 && r <= MaxRune && !(r >= 0xd800 && r <= 0xdfff)
}

// ValidString reports whether s consists entirely of valid UTF-8-encoded runes.
export function ValidString(s: string): boolean {
  const len = s.length
  let i = 0
  while (i < len) {
    const b0 = s.charCodeAt(i)
    if (b0 < RuneSelf) {
      i++
      continue
    }
    if (b0 >= 0xc2 && b0 <= 0xdf) {
      if (i + 1 >= len || (s.charCodeAt(i + 1) & 0xc0) !== 0x80) return false
      i += 2
    } else if (b0 >= 0xe0 && b0 <= 0xef) {
      if (i + 2 >= len) return false
      const b1 = s.charCodeAt(i + 1)
      const lo = b0 === 0xe0 ? 0xa0 : 0x80
      const hi = b0 === 0xed ? 0x9f : 0xbf
      if (b1 < lo || b1 > hi || (s.charCodeAt(i + 2) & 0xc0) !== 0x80) {
        return false
      }
      i += 3
    } else if (b0 >= 0xf0 && b0 <= 0xf4) {
      if (i + 3 >= len) return false
      const b1 = s.charCodeAt(i + 1)
      const lo = b0 === 0xf0 ? 0x90 : 0x80
      const hi = b0 === 0xf4 ? 0x8f : 0xbf
      if (
        b1 < lo ||
        b1 > hi ||
        (s.charCodeAt(i + 2) & 0xc0) !== 0x80 ||
        (s.charCodeAt(i + 3) & 0xc0) !== 0x80
      ) {
        return false
      }
      i += 4
    } else {
      return false
    }
  }
  return true
}
