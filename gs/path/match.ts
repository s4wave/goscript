import * as $ from '@goscript/builtin/index.js'

import * as errors from '@goscript/errors/index.js'

import * as utf8 from '@goscript/unicode/utf8/index.js'

export let ErrBadPattern: $.GoError = errors.New('syntax error in pattern')

// Match reports whether name matches the shell pattern.
// The pattern syntax is:
//
//	pattern:
//		{ term }
//	term:
//		'*'         matches any sequence of non-/ characters
//		'?'         matches any single non-/ character
//		'[' [ '^' ] { character-range } ']'
//		            character class (must be non-empty)
//		c           matches character c (c != '*', '?', '\\', '[')
//		'\\' c      matches character c
//
//	character-range:
//		c           matches character c (c != '\\', '-', ']')
//		'\\' c      matches character c
//		lo '-' hi   matches character c for lo <= c <= hi
//
// Match requires pattern to match all of name, not just a substring.
// The only possible returned error is [ErrBadPattern], when pattern
// is malformed.
export function Match(pattern: string, name: string): [boolean, $.GoError] {
  let at = 0
  let start = 0
  next: while (at < pattern.length) {
    // The next chunk of the pattern is a non-star string possibly preceded by
    // a star.
    const first = at
    while (pattern.charCodeAt(at) === star) at++
    const starred = at > first
    const chunk = pattern.slice(at, chunkEnd(pattern, at))
    at += chunk.length
    const last = at === pattern.length

    // A trailing star matches the rest of name unless it has a slash.
    if (starred && chunk === '') {
      return [name.indexOf('/', start) < 0, null]
    }

    // Look for a match at the current position. The last chunk must match all
    // of name, but if it does not, a star could still make it match.
    const end = matchChunk(chunk, name, start)
    if (end === badPattern) return [false, ErrBadPattern]
    if (end >= 0 && (end === name.length || !last)) {
      start = end
      continue
    }

    // Look for a match after each byte that the star can skip.
    if (starred) {
      for (let i = start; i < name.length && !isSlash(name, i); i++) {
        const end = matchChunk(chunk, name, i + 1)
        if (end >= 0 && (end === name.length || !last)) {
          start = end
          continue next
        }
      }
    }

    // Check that the rest of the pattern is well formed.
    while (at < pattern.length) {
      while (pattern.charCodeAt(at) === star) at++
      const chunk = pattern.slice(at, chunkEnd(pattern, at))
      if (matchChunk(chunk, '', 0) === badPattern) return [false, ErrBadPattern]
      at += chunk.length
    }
    return [false, null]
  }
  return [start === name.length, null]
}

// The characters with a meaning in a pattern.
const star = 0x2a
const minus = 0x2d
const slash = 0x2f
const question = 0x3f
const open = 0x5b
const backslash = 0x5c
const close = 0x5d
const caret = 0x5e

// noMatch and badPattern are the results of matchChunk without a match.
const noMatch = -1
const badPattern = -2

// isSlash reports whether the byte of s at index i is a slash.
function isSlash(s: string, i: number): boolean {
  return s.charCodeAt(i) === slash
}

// chunkEnd returns the index in pattern of the first star from index i on that
// is neither escaped nor in a character class, or the length of pattern.
function chunkEnd(pattern: string, i: number): number {
  let inClass = false
  for (; i < pattern.length; i++) {
    const c = pattern.charCodeAt(i)
    if (c === backslash) i++
    else if (c === open) inClass = true
    else if (c === close) inClass = false
    else if (c === star && !inClass) return i
  }
  return pattern.length
}

// matchChunk returns the end of the match of chunk in s from index i on. The
// chunk is all single-character operators: literals, character classes and ?.
// After the match fails, the loop goes on to check that the chunk is well
// formed, but no longer reads s.
function matchChunk(chunk: string, s: string, i: number): number {
  let failed = false
  let at = 0
  while (at < chunk.length) {
    failed ||= i >= s.length
    let c = chunk.charCodeAt(at++)
    if (c === open) {
      let r = 0
      if (!failed) {
        const [rune, size] = decodeRune(s, i)
        r = rune
        i += size
      }
      const negated = chunk.charCodeAt(at) === caret
      if (negated) at++

      // Read the ranges, of which there must be one.
      let match = false
      for (let n = 0; n === 0 || chunk.charCodeAt(at) !== close; n++) {
        let bound = classRune(chunk, at)
        if (bound === null) return badPattern
        const lo = bound[0]
        at = bound[1]
        if (chunk.charCodeAt(at) === minus) {
          bound = classRune(chunk, at + 1)
          if (bound === null) return badPattern
          at = bound[1]
        }
        match ||= lo <= r && r <= bound[0]
      }
      at++
      failed ||= match === negated
      continue
    }
    if (c === question) {
      if (!failed) {
        failed = isSlash(s, i)
        i += decodeRune(s, i)[1]
      }
      continue
    }
    if (c === backslash) {
      if (at === chunk.length) return badPattern
      c = chunk.charCodeAt(at++)
    }
    if (!failed) failed = c !== s.charCodeAt(i++)
  }
  return failed ? noMatch : i
}

// decodeRune returns the rune of s at index i and its size in bytes.
function decodeRune(s: string, i: number): [number, number] {
  const c = s.charCodeAt(i)
  return c < utf8.RuneSelf ? [c, 1] : utf8.DecodeRuneInString(s.slice(i))
}

// classRune returns the possibly escaped rune of a character class in chunk at
// index at and the index after it, or null if there is none or it ends the
// chunk, as a class must be closed.
function classRune(chunk: string, at: number): [number, number] | null {
  const c = chunk.charCodeAt(at)
  if (c === minus || c === close) return null
  if (c === backslash) at++
  if (at >= chunk.length) return null
  const [r, size] = decodeRune(chunk, at)
  if (r === utf8.RuneError && size === 1) return null
  at += size
  return at < chunk.length ? [r, at] : null
}
