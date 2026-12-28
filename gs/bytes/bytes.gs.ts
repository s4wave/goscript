import * as $ from '@goscript/builtin/index.js'
import * as unicode from '@goscript/unicode/index.js'
import * as utf8 from '@goscript/unicode/utf8/index.js'

// The functions of this package read the bytes of their arguments in place,
// from $.readBytes, and decode a rune at an index with utf8.DecodeRune's
// bounds. A slice is made only for a result, since the typed array view that
// holds one costs far more than reading a byte does.

type SyncCallbackResult<T> = T | globalThis.Promise<T>
type PredicateCallback = ((r: number) => SyncCallbackResult<boolean>) | null

// Equal reports whether a and b
// are the same length and contain the same bytes.
// A nil argument is equivalent to an empty slice.
export function Equal(a: $.Bytes, b: $.Bytes): boolean {
  return $.bytesEqual(a, b)
}

// Compare returns an integer comparing two byte slices lexicographically.
// The result will be 0 if a == b, -1 if a < b, and +1 if a > b.
// A nil argument is equivalent to an empty slice.
export function Compare(a: $.Bytes, b: $.Bytes): number {
  return $.bytesCompare(a, b)
}

// Count counts the number of non-overlapping instances of sep in s.
// If sep is an empty slice, Count returns 1 + the number of UTF-8-encoded code points in s.
export function Count(s: $.Bytes, sep: $.Bytes): number {
  return $.len(sep) === 0 ? utf8.RuneCount(s) + 1 : $.bytesCount(s, sep)
}

// Contains reports whether subslice is within b.
export function Contains(b: $.Bytes, subslice: $.Bytes): boolean {
  return Index(b, subslice) !== -1
}

// ContainsAny reports whether any of the UTF-8-encoded code points in chars are within b.
export function ContainsAny(b: $.Bytes, chars: string): boolean {
  return IndexAny(b, chars) >= 0
}

// ContainsRune reports whether the rune is contained in the UTF-8-encoded byte slice b.
export function ContainsRune(b: $.Bytes, r: number): boolean {
  return IndexRune(b, r) >= 0
}

// ContainsFunc reports whether any of the UTF-8-encoded code points r within b satisfy f(r).
export function ContainsFunc(b: $.Bytes, f: PredicateCallback): boolean {
  return IndexFunc(b, f) >= 0
}

// IndexByte returns the index of the first instance of c in b, or -1 if c is not present in b.
// The compiler passes the bounds of a slice of b instead of making the slice.
export function IndexByte(
  b: $.Bytes,
  c: number,
  low?: number,
  high?: number,
): number {
  return $.bytesIndexByte(b, c, low, high)
}

// Index returns the index of the first instance of sep in s, or -1 if sep is not present in s.
export function Index(s: $.Bytes, sep: $.Bytes): number {
  return $.bytesIndexOf(s, sep)
}

// LastIndex returns the index of the last instance of sep in s, or -1 if sep is not present in s.
export function LastIndex(s: $.Bytes, sep: $.Bytes): number {
  return $.len(sep) === 0 ? $.len(s) : $.bytesLastIndexOf(s, sep)
}

// LastIndexByte returns the index of the last instance of c in s, or -1 if c is not present in s.
export function LastIndexByte(s: $.Bytes, c: number): number {
  return $.bytesLastIndexByte(s, c)
}

// IndexRune interprets s as a sequence of UTF-8-encoded code points.
// It returns the byte index of the first occurrence in s of the given rune.
// It returns -1 if rune is not present in s.
// If r is [utf8.RuneError], it returns the first instance of any
// invalid UTF-8 byte sequence.
export function IndexRune(s: $.Bytes, r: number): number {
  if (r >= 0 && r < utf8.RuneSelf) {
    return IndexByte(s, r)
  }
  if (r === utf8.RuneError) {
    return indexRuneFunc($.readBytes(s), (c) => c === utf8.RuneError)
  }
  if (!utf8.ValidRune(r)) {
    return -1
  }
  return Index(s, utf8.AppendRune(null, r))
}

// IndexAny interprets s as a sequence of UTF-8-encoded Unicode code points.
// It returns the byte index of the first occurrence in s of any of the Unicode
// code points in chars. It returns -1 if chars is empty or if there is no code
// point in common.
// Reusable 128-bit ASCII bitmask shared by synchronous byte search/trim helpers.
const asciiSet = new Int32Array(4)

function fillASCIISet(chars: string): boolean {
  asciiSet[0] = 0
  asciiSet[1] = 0
  asciiSet[2] = 0
  asciiSet[3] = 0
  for (let i = 0; i < chars.length; i++) {
    const c = chars.charCodeAt(i)
    if (c >= utf8.RuneSelf) {
      return false
    }
    asciiSet[c >>> 5] |= 1 << (c & 31)
  }
  return true
}

export function IndexAny(s: $.Bytes, chars: string): number {
  if (chars === '') {
    return -1
  }
  const bytes = $.readBytes(s)
  const len = bytes.length
  if (len === 0) {
    return -1
  }
  if (chars.length === 1) {
    const c = chars.charCodeAt(0)
    if (c < utf8.RuneSelf) {
      return $.bytesIndexByte(bytes, c)
    }
  }
  if (fillASCIISet(chars)) {
    for (let i = 0; i < len; i++) {
      const c = bytes[i]
      if (c < utf8.RuneSelf && (asciiSet[c >>> 5] & (1 << (c & 31))) !== 0) {
        return i
      }
    }
    return -1
  }
  return indexRuneFunc(bytes, runeIn(chars))
}

// LastIndexAny interprets s as a sequence of UTF-8-encoded Unicode code
// points. It returns the byte index of the last occurrence in s of any of
// the Unicode code points in chars. It returns -1 if chars is empty or if
// there is no code point in common.
export function LastIndexAny(s: $.Bytes, chars: string): number {
  if (chars === '') {
    return -1
  }
  const bytes = $.readBytes(s)
  const len = bytes.length
  if (len === 0) {
    return -1
  }
  if (chars.length === 1) {
    const c = chars.charCodeAt(0)
    if (c < utf8.RuneSelf) {
      return $.bytesLastIndexByte(bytes, c)
    }
  }
  if (fillASCIISet(chars)) {
    for (let i = len - 1; i >= 0; i--) {
      const c = bytes[i]
      if (c < utf8.RuneSelf && (asciiSet[c >>> 5] & (1 << (c & 31))) !== 0) {
        return i
      }
    }
    return -1
  }
  return lastIndexRuneFunc(bytes, runeIn(chars))
}

// IndexFunc interprets s as a sequence of UTF-8-encoded code points.
// It returns the byte index in s of the first Unicode
// code point satisfying f(c), or -1 if none do.
export function IndexFunc(s: $.Bytes, f: PredicateCallback): number {
  return indexRuneFunc($.readBytes(s), (r) => syncBoolean(f!(r)))
}

// LastIndexFunc interprets s as a sequence of UTF-8-encoded code points.
// It returns the byte index in s of the last Unicode
// code point satisfying f(c), or -1 if none do.
export function LastIndexFunc(s: $.Bytes, f: PredicateCallback): number {
  return lastIndexRuneFunc($.readBytes(s), (r) => syncBoolean(f!(r)))
}

// indexRuneFunc returns the index of the first rune of bytes that satisfies f,
// or -1.
function indexRuneFunc(bytes: Uint8Array, f: (r: number) => boolean): number {
  for (let i = 0; i < bytes.length; ) {
    let r = bytes[i]
    let size = 1
    if (r >= utf8.RuneSelf) {
      ;[r, size] = utf8.DecodeRune(bytes, i)
    }
    if (f(r)) {
      return i
    }
    i += size
  }
  return -1
}

// lastIndexRuneFunc returns the index of the last rune of bytes that satisfies
// f, or -1. It decodes the runes from the end, as Go does.
function lastIndexRuneFunc(
  bytes: Uint8Array,
  f: (r: number) => boolean,
): number {
  for (let end = bytes.length; end > 0; ) {
    let r = bytes[end - 1]
    let size = 1
    if (r >= utf8.RuneSelf) {
      ;[r, size] = utf8.DecodeLastRune(bytes, 0, end)
    }
    end -= size
    if (f(r)) {
      return end
    }
  }
  return -1
}

// syncBoolean returns the result of a predicate, which must not suspend.
function syncBoolean(value: SyncCallbackResult<boolean>): boolean {
  if (value instanceof Promise) {
    throw new Error('bytes: asynchronous callback result is not supported')
  }
  return value
}

// runeIn returns the predicate that reports whether a rune is one of chars.
function runeIn(chars: string): (r: number) => boolean {
  // Most sets are a few ASCII characters. Invalid UTF-8 is RuneError.
  const runes: number[] = []
  for (let i = 0; i < chars.length; ) {
    const [r, size] = $.decodeRuneInString(chars, i)
    runes.push(r)
    i += size
  }
  if (runes.length === 1) {
    const only = runes[0]
    return (r) => r === only
  }
  return (r) => runes.includes(r)
}

// genSplit splits s after each instance of sep, including sepSave bytes of sep
// in the subslices, into at most n subslices if n is not negative. Each but
// the last has no spare capacity, so that appending to it leaves s as it is.
function genSplit(
  s: $.Bytes,
  sep: $.Bytes,
  sepSave: number,
  n: number,
): $.Slice<$.Bytes> {
  if (n === 0) {
    return null
  }

  // An empty separator splits after each rune.
  const bytes = $.readBytes(s)
  const sepLen = $.len(sep)
  const result: $.Bytes[] = []
  let start = 0
  if (sepLen === 0) {
    while (start < bytes.length && result.length !== n - 1) {
      const end = start + utf8.DecodeRune(bytes, start)[1]
      result.push($.goSlice(s, start, end, end))
      start = end
    }
    if (start < bytes.length) {
      result.push($.goSlice(s, start))
    }
    return $.arrayToSlice(result)
  }

  // The rest of s follows the last separator.
  while (result.length !== n - 1) {
    const m = $.bytesIndexOf(bytes, sep, start)
    if (m < 0) {
      break
    }
    result.push($.goSlice(s, start, m + sepSave, m + sepSave))
    start = m + sepLen
  }
  result.push($.goSlice(s, start))
  return $.arrayToSlice(result)
}

// SplitN slices s into subslices separated by sep and returns a slice of
// the subslices between those separators.
// If sep is empty, SplitN splits after each UTF-8 sequence.
// The count determines the number of subslices to return:
//   - n > 0: at most n subslices; the last subslice will be the unsplit remainder;
//   - n == 0: the result is nil (zero subslices);
//   - n < 0: all subslices.
//
// To split around the first instance of a separator, see [Cut].
export function SplitN(s: $.Bytes, sep: $.Bytes, n: number): $.Slice<$.Bytes> {
  return genSplit(s, sep, 0, n)
}

// SplitAfterN slices s into subslices after each instance of sep and
// returns a slice of those subslices.
// If sep is empty, SplitAfterN splits after each UTF-8 sequence.
// The count determines the number of subslices to return:
//   - n > 0: at most n subslices; the last subslice will be the unsplit remainder;
//   - n == 0: the result is nil (zero subslices);
//   - n < 0: all subslices.
export function SplitAfterN(
  s: $.Bytes,
  sep: $.Bytes,
  n: number,
): $.Slice<$.Bytes> {
  return genSplit(s, sep, $.len(sep), n)
}

// Split slices s into all subslices separated by sep and returns a slice of
// the subslices between those separators.
// If sep is empty, Split splits after each UTF-8 sequence.
// It is equivalent to SplitN with a count of -1.
//
// To split around the first instance of a separator, see [Cut].
export function Split(s: $.Bytes, sep: $.Bytes): $.Slice<$.Bytes> {
  return genSplit(s, sep, 0, -1)
}

// SplitAfter slices s into all subslices after each instance of sep and
// returns a slice of those subslices.
// If sep is empty, SplitAfter splits after each UTF-8 sequence.
// It is equivalent to SplitAfterN with a count of -1.
export function SplitAfter(s: $.Bytes, sep: $.Bytes): $.Slice<$.Bytes> {
  return genSplit(s, sep, $.len(sep), -1)
}

// Fields interprets s as a sequence of UTF-8-encoded code points.
// It splits the slice s around each instance of one or more consecutive white space
// characters, as defined by [unicode.IsSpace], returning a slice of subslices of s or an
// empty slice if s contains only white space.
export function Fields(s: $.Bytes): $.Slice<$.Bytes> {
  return FieldsFunc(s, unicode.IsSpace)
}

// FieldsFunc interprets s as a sequence of UTF-8-encoded code points.
// It splits the slice s at each run of code points c satisfying f(c) and
// returns a slice of subslices of s. If all code points in s satisfy f(c), or
// len(s) == 0, an empty slice is returned.
//
// FieldsFunc makes no guarantees about the order in which it calls f(c)
// and assumes that f always returns the same value for a given c.
export function FieldsFunc(
  s: $.Bytes,
  f: ((p0: number) => boolean) | null,
): $.Slice<$.Bytes> {
  // start is that of the current field, or -1 between fields.
  const bytes = $.readBytes(s)
  const result: $.Bytes[] = []
  let start = -1
  for (let i = 0; i < bytes.length; ) {
    let r = bytes[i]
    let size = 1
    if (r >= utf8.RuneSelf) {
      ;[r, size] = utf8.DecodeRune(bytes, i)
    }
    if (f!(r)) {
      if (start >= 0) {
        result.push($.goSlice(s, start, i, i))
        start = -1
      }
    } else if (start < 0) {
      start = i
    }
    i += size
  }

  // The last field can end with s.
  if (start >= 0) {
    result.push($.goSlice(s, start, bytes.length, bytes.length))
  }
  return $.arrayToSlice(result)
}

// Join concatenates the elements of s to create a new byte slice. The separator
// sep is placed between elements in the resulting slice.
export function Join(s: $.Slice<$.Bytes>, sep: $.Bytes): $.Bytes {
  // A single element is copied as append does, which keeps a nil one.
  if ($.len(s) === 1) {
    const elem = $.arrayIndex(s!, 0)
    return $.len(elem) === 0 ? null : Clone(elem)
  }

  // The length of the result is known.
  const elems = $.asArray(s).map((elem) => $.readBytes(elem as $.Bytes))
  const sepBytes = $.readBytes(sep)
  let length = sepBytes.length * Math.max(elems.length - 1, 0)
  for (const elem of elems) {
    length += elem.length
  }

  // Copy each element after the separator before it.
  const result = new Uint8Array(length)
  let pos = 0
  for (let i = 0; i < elems.length; i++) {
    if (i > 0) {
      result.set(sepBytes, pos)
      pos += sepBytes.length
    }
    result.set(elems[i], pos)
    pos += elems[i].length
  }
  return result
}

// HasPrefix reports whether the byte slice s begins with prefix.
export function HasPrefix(s: $.Bytes, prefix: $.Bytes): boolean {
  return $.bytesHasPrefix(s, prefix)
}

// HasSuffix reports whether the byte slice s ends with suffix.
export function HasSuffix(s: $.Bytes, suffix: $.Bytes): boolean {
  return $.bytesHasSuffix(s, suffix)
}

// Map returns a copy of the byte slice s with all its characters modified
// according to the mapping function. If mapping returns a negative value, the character is
// dropped from the byte slice with no replacement. The characters in s and the
// output are interpreted as UTF-8-encoded code points.
export function Map(
  mapping: ((r: number) => number) | null,
  s: $.Bytes,
): $.Bytes {
  const bytes = $.readBytes(s)
  let out = new Uint8Array(bytes.length)
  let n = 0
  for (let i = 0; i < bytes.length; ) {
    let r = bytes[i]
    let size = 1
    if (r >= utf8.RuneSelf) {
      ;[r, size] = utf8.DecodeRune(bytes, i)
    }
    i += size
    r = mapping!(r)
    if (r < 0) {
      continue
    }

    // Only a rune with a longer encoding than its source needs more room.
    if (n + (r < utf8.RuneSelf ? 1 : utf8.UTFMax) > out.length) {
      const grown = new Uint8Array(2 * n + bytes.length - i + utf8.UTFMax)
      grown.set(out.subarray(0, n))
      out = grown
    }
    if (r < utf8.RuneSelf) {
      out[n++] = r
    } else {
      n += utf8.EncodeRune(out, r, n)
    }
  }
  return n === out.length ? out : out.slice(0, n)
}

// Repeat returns a new byte slice consisting of count copies of b.
//
// It panics if count is negative or if the result of (len(b) * count)
// overflows.
export function Repeat(b: $.Bytes, count: number): $.Bytes {
  if (count < 0) {
    $.panic('bytes: negative Repeat count')
  }
  const bytes = $.readBytes(b)
  const length = bytes.length * count
  if (length > 2 ** 63) {
    $.panic('bytes: Repeat output length overflow')
  }
  if (length > 2 ** 48) {
    $.runtimePanic('runtime error: makeslice: len out of range')
  }

  // Each pass doubles the copies.
  const result = new Uint8Array(length)
  if (length !== 0) {
    result.set(bytes)
    for (let n = bytes.length; n < length; n *= 2) {
      result.copyWithin(n, 0, n)
    }
  }
  return result
}

// mapCase returns a copy of s with each ASCII letter from first to first+25
// in the other case and any other rune mapped by mapping.
function mapCase(
  s: $.Bytes,
  first: number,
  mapping: (r: number) => number,
): $.Bytes {
  // An ASCII letter differs from the other case in one bit.
  const out = $.readBytes(s).slice()
  for (let i = 0; i < out.length; i++) {
    const c = out[i]
    if (c >= utf8.RuneSelf) {
      return Map(mapping, s)
    }
    if (c >= first && c < first + 26) {
      out[i] = c ^ 0x20
    }
  }
  return out
}

// ToUpper returns a copy of the byte slice s with all Unicode letters mapped to
// their upper case.
export function ToUpper(s: $.Bytes): $.Bytes {
  return mapCase(s, 0x61, unicode.ToUpper)
}

// ToLower returns a copy of the byte slice s with all Unicode letters mapped to
// their lower case.
export function ToLower(s: $.Bytes): $.Bytes {
  return mapCase(s, 0x41, unicode.ToLower)
}

// ToTitle treats s as UTF-8-encoded bytes and returns a copy with all the Unicode letters mapped to their title case.
export function ToTitle(s: $.Bytes): $.Bytes {
  return Map(unicode.ToTitle, s)
}

// ToUpperSpecial treats s as UTF-8-encoded bytes and returns a copy with all the Unicode letters mapped to their
// upper case, giving priority to the special casing rules.
export function ToUpperSpecial(c: unicode.SpecialCase, s: $.Bytes): $.Bytes {
  return Map((r) => c.ToUpper(r), s)
}

// ToLowerSpecial treats s as UTF-8-encoded bytes and returns a copy with all the Unicode letters mapped to their
// lower case, giving priority to the special casing rules.
export function ToLowerSpecial(c: unicode.SpecialCase, s: $.Bytes): $.Bytes {
  return Map((r) => c.ToLower(r), s)
}

// ToTitleSpecial treats s as UTF-8-encoded bytes and returns a copy with all the Unicode letters mapped to their
// title case, giving priority to the special casing rules.
export function ToTitleSpecial(c: unicode.SpecialCase, s: $.Bytes): $.Bytes {
  return Map((r) => c.ToTitle(r), s)
}

// ToValidUTF8 treats s as UTF-8-encoded bytes and returns a copy with each run of bytes
// representing invalid UTF-8 replaced with the bytes in replacement, which may be empty.
export function ToValidUTF8(s: $.Bytes, replacement: $.Bytes): $.Bytes {
  // Each run of valid bytes is a part, and so is each replacement.
  const bytes = $.readBytes(s)
  const parts: $.Bytes[] = []
  let start = 0
  for (let i = 0; i < bytes.length; ) {
    const [r, size] = utf8.DecodeRune(bytes, i)
    if (r !== utf8.RuneError || size !== 1) {
      i += size
      continue
    }
    if (start < i || i === 0) {
      parts.push(bytes.subarray(start, i), replacement)
    }
    start = ++i
  }
  parts.push(bytes.subarray(start))
  return Join($.arrayToSlice(parts), null) ?? new Uint8Array(0)
}

// isSeparator reports whether the rune could mark a word boundary.
// TODO: update when package unicode captures more of the properties.
function isSeparator(r: number): boolean {
  // ASCII alphanumerics and underscore are not separators
  if (r <= 0x7f) {
    if (
      (48 <= r && r <= 57) || // 0-9
      (97 <= r && r <= 122) || // a-z
      (65 <= r && r <= 90) || // A-Z
      r === 95 // _
    ) {
      return false
    }
    return true
  }
  // Letters and digits are not separators
  if (unicode.IsLetter(r) || unicode.IsDigit(r)) {
    return false
  }
  // Otherwise, all we can do for now is treat spaces as separators.
  return unicode.IsSpace(r)
}

// Title treats s as UTF-8-encoded bytes and returns a copy with all Unicode letters that begin
// words mapped to their title case.
//
// Deprecated: The rule Title uses for word boundaries does not handle Unicode
// punctuation properly. Use golang.org/x/text/cases instead.
export function Title(s: $.Bytes): $.Bytes {
  // The start of s counts as a separator.
  let prev = 0x20
  return Map((r) => {
    const mapped = isSeparator(prev) ? unicode.ToTitle(r) : r
    prev = r
    return mapped
  }, s)
}

// trimLeft returns s from its first rune that does not satisfy f, or nil if
// there is none.
function trimLeft(s: $.Bytes, f: (r: number) => boolean): $.Bytes {
  const i = indexRuneFunc($.readBytes(s), (r) => !f(r))
  return i < 0 ? null : $.goSlice(s, i)
}

// trimRight returns s up to its last rune that does not satisfy f.
function trimRight(s: $.Bytes, f: (r: number) => boolean): $.Bytes {
  const bytes = $.readBytes(s)
  const i = lastIndexRuneFunc(bytes, (r) => !f(r))
  return $.goSlice(s, 0, i < 0 ? 0 : i + utf8.DecodeRune(bytes, i)[1])
}

// TrimLeftFunc treats s as UTF-8-encoded bytes and returns a subslice of s by slicing off
// all leading UTF-8-encoded code points c that satisfy f(c).
export function TrimLeftFunc(
  s: $.Bytes,
  f: ((r: number) => boolean) | null,
): $.Bytes {
  return trimLeft(s, f!)
}

// TrimRightFunc returns a subslice of s by slicing off all trailing
// UTF-8-encoded code points c that satisfy f(c).
export function TrimRightFunc(
  s: $.Bytes,
  f: ((r: number) => boolean) | null,
): $.Bytes {
  return trimRight(s, f!)
}

// TrimFunc returns a subslice of s by slicing off all leading and trailing
// UTF-8-encoded code points c that satisfy f(c).
export function TrimFunc(
  s: $.Bytes,
  f: ((r: number) => boolean) | null,
): $.Bytes {
  return trimRight(trimLeft(s, f!), f!)
}

// TrimPrefix returns s without the provided leading prefix string.
// If s doesn't start with prefix, s is returned unchanged.
export function TrimPrefix(s: $.Bytes, prefix: $.Bytes): $.Bytes {
  if (HasPrefix(s, prefix)) {
    return $.goSlice(s, $.len(prefix), undefined)
  }
  return s
}

// TrimSuffix returns s without the provided trailing suffix string.
// If s doesn't end with suffix, s is returned unchanged.
export function TrimSuffix(s: $.Bytes, suffix: $.Bytes): $.Bytes {
  if (HasSuffix(s, suffix)) {
    return $.goSlice(s, undefined, $.len(s) - $.len(suffix))
  }
  return s
}

// Trim returns a subslice of s by slicing off all leading and
// trailing UTF-8-encoded code points contained in cutset.
export function Trim(s: $.Bytes, cutset: string): $.Bytes {
  if ($.len(s) === 0) {
    return null
  }
  if (cutset === '') {
    return s
  }
  if (fillASCIISet(cutset)) {
    const bytes = $.readBytes(s)
    const len = bytes.length
    let start = 0
    while (start < len) {
      const c = bytes[start]
      if (c >= utf8.RuneSelf || (asciiSet[c >>> 5] & (1 << (c & 31))) === 0) {
        break
      }
      start++
    }
    if (start === len) {
      return null
    }
    let end = len
    while (end > start) {
      const c = bytes[end - 1]
      if (c >= utf8.RuneSelf || (asciiSet[c >>> 5] & (1 << (c & 31))) === 0) {
        break
      }
      end--
    }
    return $.goSlice(s, start, end)
  }
  return TrimFunc(s, runeIn(cutset))
}

// TrimLeft returns a subslice of s by slicing off all leading
// UTF-8-encoded code points contained in cutset.
export function TrimLeft(s: $.Bytes, cutset: string): $.Bytes {
  if ($.len(s) === 0) {
    return null
  }
  if (cutset === '') {
    return s
  }
  if (fillASCIISet(cutset)) {
    const bytes = $.readBytes(s)
    const len = bytes.length
    let start = 0
    while (start < len) {
      const c = bytes[start]
      if (c >= utf8.RuneSelf || (asciiSet[c >>> 5] & (1 << (c & 31))) === 0) {
        break
      }
      start++
    }
    return start === len ? null : $.goSlice(s, start)
  }
  return trimLeft(s, runeIn(cutset))
}

// TrimRight returns a subslice of s by slicing off all trailing
// UTF-8-encoded code points that are contained in cutset.
export function TrimRight(s: $.Bytes, cutset: string): $.Bytes {
  if (cutset === '') {
    return s
  }
  if (fillASCIISet(cutset)) {
    const bytes = $.readBytes(s)
    let end = bytes.length
    while (end > 0) {
      const c = bytes[end - 1]
      if (c >= utf8.RuneSelf || (asciiSet[c >>> 5] & (1 << (c & 31))) === 0) {
        break
      }
      end--
    }
    return $.goSlice(s, 0, end)
  }
  return trimRight(s, runeIn(cutset))
}

// TrimSpace returns a subslice of s by slicing off all leading and
// trailing white space, as defined by Unicode.
export function TrimSpace(s: $.Bytes): $.Bytes {
  const bytes = $.readBytes(s)
  const len = bytes.length
  let start = 0
  while (start < len) {
    const c = bytes[start]
    if (c >= utf8.RuneSelf) {
      return TrimFunc($.goSlice(s, start), unicode.IsSpace)
    }
    if (c !== 32 && (c < 9 || c > 13)) {
      break
    }
    start++
  }
  if (start === len) {
    return null
  }
  let end = len
  while (end > start) {
    const c = bytes[end - 1]
    if (c >= utf8.RuneSelf) {
      return trimRight($.goSlice(s, start, end), unicode.IsSpace)
    }
    if (c !== 32 && (c < 9 || c > 13)) {
      break
    }
    end--
  }
  return $.goSlice(s, start, end)
}

// Runes interprets s as a sequence of UTF-8-encoded code points.
// It returns a slice of runes (Unicode code points) equivalent to s.
export function Runes(s: $.Bytes): $.Slice<number> {
  const bytes = $.readBytes(s)
  const result: number[] = []
  for (let i = 0; i < bytes.length; ) {
    const [r, size] = utf8.DecodeRune(bytes, i)
    result.push(r)
    i += size
  }
  return $.arrayToSlice(result)
}

// Replace returns a copy of the slice s with the first n
// non-overlapping instances of old replaced by new.
// If old is empty, it matches at the beginning of the slice
// and after each UTF-8 sequence, yielding up to k+1 replacements
// for a k-rune slice.
// If n < 0, there is no limit on the number of replacements.
export function Replace(
  s: $.Bytes,
  old: $.Bytes,
  _new: $.Bytes,
  n: number,
): $.Bytes {
  const bytes = $.readBytes(s)
  if (n === 0 || (bytes.length === 0 && $.len(old) !== 0)) {
    // Go returns a copy of s, which is nil for an empty s that nothing
    // replaced.
    return bytes.length === 0 ? null : bytes.slice()
  }

  // The replacements go between the parts of s that old separates.
  if ($.len(old) !== 0) {
    return Join(genSplit(bytes, old, 0, n < 0 ? -1 : n + 1), _new)
  }

  // An empty old also matches before the first rune and after the last, unless
  // the limit is reached before.
  const parts = $.asArray(genSplit(bytes, null, 0, n)) as $.Bytes[]
  parts.unshift(null)
  if (n < 0 || parts.length <= n) {
    parts.push(null)
  }
  return Join($.arrayToSlice(parts), _new)
}

// ReplaceAll returns a copy of the slice s with all
// non-overlapping instances of old replaced by new.
// If old is empty, it matches at the beginning of the slice
// and after each UTF-8 sequence, yielding up to k+1 replacements
// for a k-rune slice.
export function ReplaceAll(s: $.Bytes, old: $.Bytes, _new: $.Bytes): $.Bytes {
  return Replace(s, old, _new, -1)
}

// EqualFold reports whether s and t, interpreted as UTF-8 strings,
// are equal under simple Unicode case-folding, which is a more general
// form of case-insensitivity.
export function EqualFold(s: $.Bytes, t: $.Bytes): boolean {
  const a = $.readBytes(s)
  const b = $.readBytes(t)
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    // Decode the next rune of each, an ASCII byte as it is.
    let lo = a[i]
    let hi = b[j]
    let size = 1
    if (lo >= utf8.RuneSelf) {
      ;[lo, size] = utf8.DecodeRune(a, i)
    }
    i += size
    size = 1
    if (hi >= utf8.RuneSelf) {
      ;[hi, size] = utf8.DecodeRune(b, j)
    }
    j += size
    if (lo === hi) {
      continue
    }

    // Two ASCII runes match only as the same letter in opposite case.
    if (hi < lo) {
      ;[lo, hi] = [hi, lo]
    }
    if (hi < utf8.RuneSelf) {
      if (lo >= 0x41 && lo <= 0x5a && hi === lo + 0x20) {
        continue
      }
      return false
    }

    // Walk the simple-fold orbit of the smaller rune toward the larger.
    let r = unicode.SimpleFold(lo)
    while (r !== lo && r < hi) {
      r = unicode.SimpleFold(r)
    }
    if (r !== hi) {
      return false
    }
  }
  return i === a.length && j === b.length
}

// Cut slices s around the first instance of sep,
// returning the text before and after sep.
// The found result reports whether sep appears in s.
// If sep does not appear in s, cut returns s, nil, false.
//
// Cut returns slices of the original slice s, not copies.
export function Cut(s: $.Bytes, sep: $.Bytes): [$.Bytes, $.Bytes, boolean] {
  const i = Index(s, sep)
  if (i >= 0) {
    return [$.goSlice(s, undefined, i), $.goSlice(s, i + $.len(sep)), true]
  }
  return [s, null, false]
}

// CutLast slices s around the last instance of sep,
// returning the text before and after sep.
// The found result reports whether sep appears in s.
// If sep does not appear in s, CutLast returns s, nil, false.
//
// CutLast returns slices of the original slice s, not copies.
export function CutLast(s: $.Bytes, sep: $.Bytes): [$.Bytes, $.Bytes, boolean] {
  const i = LastIndex(s, sep)
  if (i >= 0) {
    return [$.goSlice(s, undefined, i), $.goSlice(s, i + $.len(sep)), true]
  }
  return [s, null, false]
}

// Clone returns a copy of b[:len(b)].
// The result may have additional unused capacity.
// Clone(nil) returns nil.
export function Clone(b: $.Bytes): $.Bytes {
  return b === null ? null : $.readBytes(b).slice()
}

// CutPrefix returns s without the provided leading prefix byte slice
// and reports whether it found the prefix.
// If s doesn't start with prefix, CutPrefix returns s, false.
// If prefix is the empty byte slice, CutPrefix returns s, true.
//
// CutPrefix returns slices of the original slice s, not copies.
export function CutPrefix(s: $.Bytes, prefix: $.Bytes): [$.Bytes, boolean] {
  if (!HasPrefix(s, prefix)) {
    return [s, false]
  }
  return [$.goSlice(s, $.len(prefix), undefined), true]
}

// CutSuffix returns s without the provided ending suffix byte slice
// and reports whether it found the suffix.
// If s doesn't end with suffix, CutSuffix returns s, false.
// If suffix is the empty byte slice, CutSuffix returns s, true.
//
// CutSuffix returns slices of the original slice s, not copies.
export function CutSuffix(s: $.Bytes, suffix: $.Bytes): [$.Bytes, boolean] {
  if (!HasSuffix(s, suffix)) {
    return [s, false]
  }
  return [$.goSlice(s, undefined, $.len(s) - $.len(suffix)), true]
}
