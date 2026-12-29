import * as $ from '@goscript/builtin/index.js'

// A byteView is the storage of a Go byte slice: its byte i is arr[base + i].
export interface byteView {
  arr: Uint8Array | number[]
  base: number

  // The slices of one array share its storage, and offset is their place in it.
  storage: object
  offset: number
}

// viewBytes returns the storage of b, which is shared, not copied.
export function viewBytes(b: $.Bytes): byteView {
  if (b instanceof Uint8Array) {
    return { arr: b, base: 0, storage: b.buffer, offset: b.byteOffset }
  }
  if (typeof b === 'string') {
    return viewBytes($.bytesToUint8Array(b))
  }
  if ($.isSliceProxy(b)) {
    const { backing, offset } = b.__meta__
    const arr = backing as Uint8Array | number[]
    if (arr instanceof Uint8Array) {
      return {
        arr,
        base: offset,
        storage: arr.buffer,
        offset: arr.byteOffset + offset,
      }
    }
    return { arr, base: offset, storage: arr, offset }
  }
  const arr = (b ?? []) as number[]
  return { arr, base: 0, storage: arr, offset: 0 }
}

// anyOverlap reports whether the first xn bytes of x and the first yn bytes of
// y share memory, at any index.
export function anyOverlap(
  x: byteView,
  xn: number,
  y: byteView,
  yn: number,
): boolean {
  return (
    xn > 0 &&
    yn > 0 &&
    x.storage === y.storage &&
    x.offset < y.offset + yn &&
    y.offset < x.offset + xn
  )
}

// inexactOverlap reports whether they share memory at another index than their
// own, which an encryption in place does not allow.
export function inexactOverlap(
  x: byteView,
  xn: number,
  y: byteView,
  yn: number,
): boolean {
  return x.offset !== y.offset && anyOverlap(x, xn, y, yn)
}

// readView copies n bytes of v that begin at start into dst.
export function readView(
  v: byteView,
  start: number,
  n: number,
  dst: Uint8Array,
): void {
  for (let i = 0, j = v.base + start; i < n; i++, j++) {
    dst[i] = v.arr[j]
  }
}

// writeView copies the first n bytes of src to those of v that begin at start.
export function writeView(
  v: byteView,
  start: number,
  n: number,
  src: Uint8Array,
): void {
  for (let i = 0, j = v.base + start; i < n; i++, j++) {
    v.arr[j] = src[i]
  }
}
