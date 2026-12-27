import * as $ from '@goscript/builtin/index.js'

type JoinElement = string | $.Slice<string>

// Clean returns the shortest path name equivalent to path
// by purely lexical processing. It applies the following rules
// iteratively until no further processing can be done:
//
//  1. Replace multiple slashes with a single slash.
//  2. Eliminate each . path name element (the current directory).
//  3. Eliminate each inner .. path name element (the parent directory)
//     along with the non-.. element that precedes it.
//  4. Eliminate .. elements that begin a rooted path:
//     that is, replace "/.." by "/" at the beginning of a path.
//
// The returned path ends in a slash only if it is the root "/".
//
// If the result of this process is an empty string, Clean
// returns the string ".".
//
// See also Rob Pike, "Lexical File Names in Plan 9 or
// Getting Dot-Dot Right,"
// https://9p.io/sys/doc/lexnames.html.
export function Clean(path: string): string {
  if (isClean(path)) return path

  // out is the cleaned path so far. A .. element removes nothing before
  // dotdot, which is the end of the leading slash or of leading .. elements.
  let out = path.startsWith('/') ? '/' : ''
  let dotdot = out.length
  for (let start = 0; start < path.length; ) {
    let end = path.indexOf('/', start)
    if (end < 0) end = path.length
    const elem = path.slice(start, end)
    start = end + 1

    if (elem === '' || elem === '.') continue
    if (elem !== '..') {
      out += out === '' || out === '/' ? elem : '/' + elem
    } else if (out.length > dotdot) {
      out = out.slice(0, Math.max(out.lastIndexOf('/'), dotdot))
    } else if (out !== '/') {
      out += out === '' ? '..' : '/..'
      dotdot = out.length
    }
  }
  return out === '' ? '.' : out
}

// isClean reports whether path has no element that is empty or starts with a
// dot, and no slash at its end. Clean has nothing to change then.
function isClean(path: string): boolean {
  let previous = 0
  for (let i = 0; i < path.length; i++) {
    const c = path.charCodeAt(i)
    if (previous === 47 && (c === 47 || c === 46)) {
      return false
    }
    previous = c
  }
  return previous !== 47 && previous !== 0 && path.charCodeAt(0) !== 46
}

// Split splits path immediately following the final slash,
// separating it into a directory and file name component.
// If there is no slash in path, Split returns an empty dir and
// file set to path.
// The returned values have the property that path = dir+file.
export function Split(path: string): [string, string] {
  const i = path.lastIndexOf('/') + 1
  return [path.slice(0, i), path.slice(i)]
}

// Join joins any number of path elements into a single path,
// separating them with slashes. Empty elements are ignored.
// The result is Cleaned. However, if the argument list is
// empty or all its elements are empty, Join returns
// an empty string.
export function Join(...elem: JoinElement[]): string {
  let joined = ''
  for (const part of elem) {
    if (typeof part === 'string') {
      joined = joinTwo(joined, part)
    } else {
      for (const name of $.asArray(part)) joined = joinTwo(joined, name)
    }
  }
  return joined === '' ? '' : Clean(joined)
}

// joinTwo joins two paths with a slash unless one of them is empty.
function joinTwo(path: string, elem: string): string {
  if (path === '') return elem
  return elem === '' ? path : path + '/' + elem
}

// Ext returns the file name extension used by path.
// The extension is the suffix beginning at the final dot
// in the final slash-separated element of path;
// it is empty if there is no dot.
export function Ext(path: string): string {
  const dot = path.lastIndexOf('.')
  return dot > path.lastIndexOf('/') ? path.slice(dot) : ''
}

// Base returns the last element of path.
// Trailing slashes are removed before extracting the last element.
// If the path is empty, Base returns ".".
// If the path consists entirely of slashes, Base returns "/".
export function Base(path: string): string {
  if (path === '') return '.'
  let end = path.length
  while (end > 0 && path.charCodeAt(end - 1) === 47) end--
  if (end === 0) return '/'
  return path.slice(path.lastIndexOf('/', end - 1) + 1, end)
}

// IsAbs reports whether the path is absolute.
export function IsAbs(path: string): boolean {
  return path.startsWith('/')
}

// Dir returns all but the last element of path, typically the path's directory.
// After dropping the final element using [Split], the path is Cleaned and trailing
// slashes are removed.
// If the path is empty, Dir returns ".".
// If the path consists entirely of slashes followed by non-slash bytes, Dir
// returns a single slash. In any other case, the returned path does not end in a
// slash.
export function Dir(path: string): string {
  return Clean(path.slice(0, path.lastIndexOf('/') + 1))
}
