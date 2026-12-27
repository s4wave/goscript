import * as $ from '@goscript/builtin/index.js'
import { getHostRuntime } from '@goscript/builtin/hostio.js'
import * as utf8 from '@goscript/unicode/utf8/index.js'
import { Join, Split } from './path.js'

export const ErrBadPattern = $.newError('syntax error in pattern')

// Match reports whether name matches the shell file name pattern.
// The pattern syntax is:
//
//	pattern:
//		{ term }
//	term:
//		'*'         matches any sequence of non-Separator characters
//		'?'         matches any single non-Separator character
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
// The only possible returned error is ErrBadPattern, when pattern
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

// hasMeta reports whether path contains any of the magic characters
// recognized by Match.
function hasMeta(path: string): boolean {
  for (let i = 0; i < path.length; i++) {
    const c = path.charCodeAt(i)
    if (c === star || c === question || c === open || c === backslash) {
      return true
    }
  }
  return false
}

// globEntry is the name and type of one directory entry that Glob reads.
type globEntry = { name: string; isDir: boolean }

// readDirNames returns the names of the entries of dir in lexical order, or
// null when the host cannot read the directory. Glob ignores read errors.
function readDirNames(dir: string): string[] | null {
  const entries = readDirEntries(dir)
  if (entries === null) {
    return null
  }
  const names = entries.map((entry) => entry.name)
  names.sort(compareBytes)
  return names
}

// compareBytes orders two Go strings by their bytes, one code unit each, as
// Go's string comparison does.
function compareBytes(a: string, b: string): number {
  return (
    a < b ? -1
    : a > b ? 1
    : 0
  )
}

// readDirEntries returns the entries of dir, sorted by name, or null when the
// host cannot read the directory.
function readDirEntries(dir: string): globEntry[] | null {
  const runtime = getHostRuntime()
  const deno = runtime.deno
  if (deno?.readDirSync) {
    try {
      const entries: globEntry[] = []
      for (const entry of deno.readDirSync($.jsString(dir))) {
        entries.push({
          name: $.goString(entry.name),
          isDir: !!entry.isDirectory,
        })
      }
      return entries
    } catch {
      return null
    }
  }

  const nodeFS = runtime.nodeFS
  if (nodeFS?.readdirSync) {
    try {
      const entries = nodeFS
        .readdirSync($.jsString(dir), { withFileTypes: true })
        .map((entry: any) => ({
          name: $.goString(String(entry.name)),
          isDir:
            typeof entry.isDirectory === 'function' ?
              entry.isDirectory()
            : false,
        }))
      return entries
    } catch {
      return null
    }
  }
  return null
}

// statFollow follows symbolic links, as os.Stat does, and reports whether
// path exists and whether it is a directory.
function statFollow(path: string): [boolean, boolean] {
  const runtime = getHostRuntime()
  if (runtime.deno?.statSync) {
    try {
      const info = runtime.deno.statSync($.jsString(path))
      return [true, !!info.isDirectory]
    } catch {
      return [false, false]
    }
  }
  const nodeFS = runtime.nodeFS
  if (nodeFS?.statSync) {
    try {
      const info = nodeFS.statSync($.jsString(path))
      return [
        true,
        typeof info.isDirectory === 'function' ? info.isDirectory() : false,
      ]
    } catch {
      return [false, false]
    }
  }
  return [false, false]
}

// lstatExists reports whether path exists without following symbolic links,
// as os.Lstat does.
function lstatExists(path: string): boolean {
  const runtime = getHostRuntime()
  if (runtime.deno?.lstatSync) {
    try {
      runtime.deno.lstatSync($.jsString(path))
      return true
    } catch {
      return false
    }
  }
  const nodeFS = runtime.nodeFS
  if (nodeFS?.lstatSync) {
    try {
      nodeFS.lstatSync($.jsString(path))
      return true
    } catch {
      return false
    }
  }
  return statFollow(path)[0]
}

// cleanGlobPath prepares the directory part of a pattern for glob matching.
function cleanGlobPath(path: string): string {
  if (path === '') {
    return '.'
  }
  if (path === '/') {
    return path
  }
  return path.slice(0, path.length - 1)
}

// Glob returns the names of all files matching pattern or null
// if there is no matching file. The syntax of patterns is the same
// as in Match. The pattern may describe hierarchical names such as
// /usr/*/bin/ed (assuming the Separator is '/').
//
// Glob ignores file system errors such as I/O errors reading directories.
// The only possible returned error is ErrBadPattern, when pattern is malformed.
export function Glob(pattern: string): [string[] | null, $.GoError] {
  return globWithLimit(pattern, 0)
}

// globWithLimit is Glob with the recursion depth of the pattern so far.
function globWithLimit(
  pattern: string,
  depth: number,
): [string[] | null, $.GoError] {
  // This limit prevents stack exhaustion; see CVE-2022-30632.
  const pathSeparatorsLimit = 10000
  if (depth === pathSeparatorsLimit) {
    return [null, ErrBadPattern]
  }

  // Check that the pattern is well formed.
  const [, matchErr] = Match(pattern, '')
  if (matchErr !== null) {
    return [null, matchErr]
  }
  if (!hasMeta(pattern)) {
    if (!lstatExists(pattern)) {
      return [null, null]
    }
    return [[pattern], null]
  }

  const [dirPart, file] = Split(pattern)
  const dir = cleanGlobPath(dirPart)

  if (!hasMeta(dir)) {
    return glob(dir, file, null)
  }

  // Prevent infinite recursion; see issue 15879.
  if (dir === pattern) {
    return [null, ErrBadPattern]
  }

  const [matches, err] = globWithLimit(dir, depth + 1)
  if (err !== null) {
    return [null, err]
  }
  let out: string[] | null = null
  for (const d of matches ?? []) {
    const [found, globErr] = glob(d, file, out)
    if (globErr !== null) {
      return [null, globErr]
    }
    out = found
  }
  return [out, null]
}

// glob searches for files matching pattern in the directory dir and appends
// them to matches. If the directory cannot be opened, it returns the existing
// matches. Matches are added in lexical order.
function glob(
  dir: string,
  pattern: string,
  matches: string[] | null,
): [string[] | null, $.GoError] {
  let out = matches
  const [exists, isDir] = statFollow(dir)
  if (!exists || !isDir) {
    return [out, null]
  }
  const names = readDirNames(dir)
  if (names === null) {
    return [out, null]
  }
  for (const name of names) {
    const [matched, err] = Match(pattern, name)
    if (err !== null) {
      return [out, err]
    }
    if (matched) {
      out = (out ?? []).concat([Join(dir, name)])
    }
  }
  return [out, null]
}
