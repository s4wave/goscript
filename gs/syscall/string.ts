import * as $ from '@goscript/builtin/index.js'

import { EINVAL, errnoError } from './errors.js'

// ByteSliceFromString makes a fresh NUL-terminated byte slice. Go strings
// already contain bytes, including any invalid UTF-8 in the original text.
export function ByteSliceFromString(s: string): [Uint8Array | null, $.GoError] {
  if (s.includes('\x00')) {
    return [null, errnoError(EINVAL)]
  }
  const bytes = new Uint8Array(s.length + 1)
  $.copy(bytes, s)
  return [bytes, null]
}

// BytePtrFromString returns &bytes[0], keeping the whole allocation available
// to unsafe.Slice even when the string is empty.
export function BytePtrFromString(
  s: string,
): [$.VarRef<number> | null, $.GoError] {
  const [bytes, err] = ByteSliceFromString(s)
  if (bytes === null) {
    return [null, err]
  }
  return [$.indexRef(bytes, 0), null]
}
