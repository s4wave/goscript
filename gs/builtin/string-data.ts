import { indexRef, stringToBytes } from './slice.js'
import type { OwnedPointerHandle, VarRef } from './varRef.js'

/**
 * StringDataRef is the pointer to the first of the bytes of a string, which are
 * encoded once a use other than reading the text back needs them.
 */
export class StringDataRef implements VarRef<number> {
  readonly __isVarRef = true
  readonly __goIndex = 0
  private first?: VarRef<number>

  constructor(readonly text: string) {}

  // element is the pointer to the first element of the encoded bytes.
  private get element(): VarRef<number> {
    return (this.first ??= indexRef(stringToBytes(this.text) as Uint8Array, 0))
  }

  get value(): number {
    return this.element.value
  }

  set value(value: number) {
    this.element.value = value
  }

  get __goCollection(): unknown {
    return this.element.__goCollection
  }

  get __goElementBacking(): object {
    return (this.element.__goCollection as Uint8Array).buffer
  }

  get __goElementIndex(): number {
    return (this.element.__goCollection as Uint8Array).byteOffset
  }

  get __goPointer(): OwnedPointerHandle<number> | undefined {
    return this.element.__goPointer
  }

  get __goAddress(): (() => number) | undefined {
    return this.element.__goAddress
  }
}

// lastStringData is the last pointer returned by stringDataRef, so that asking
// for the data of the same string again gives the same pointer.
let lastStringData: StringDataRef | undefined

/**
 * stringDataRef returns the pointer to the bytes of a string, or null for the
 * empty string. The bytes must not be written, as in Go.
 */
export function stringDataRef(str: string): StringDataRef | null {
  if (str === '') return null
  if (lastStringData?.text !== str) lastStringData = new StringDataRef(str)
  return lastStringData
}
