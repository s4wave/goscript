import * as $ from '@goscript/builtin/index.js'
import type { State } from '@goscript/fmt/index.js'
import { Base } from '@goscript/path/index.js'

// uintptr represents a Go program counter; JavaScript cannot resolve its location.
export type uintptr = number
export type Frame = uintptr
export type StackTrace = $.Slice<Frame>

export function Frame_pc(receiver: Frame): uintptr {
  return receiver - 1
}

export function Frame_file(_receiver: Frame): string {
  return 'unknown'
}

export function Frame_line(_receiver: Frame): number {
  return 0
}

export function Frame_name(_receiver: Frame): string {
  return 'unknown'
}

// Like io.WriteString, use the printer's string writer when it has one.
// The fmt.State write methods are synchronous.
function writeString(state: State, text: string): void {
  if ('WriteString' in state && typeof state.WriteString === 'function') {
    state.WriteString(text)
  } else {
    state.Write($.stringToBytes(text))
  }
}

// Frame_Format implements fmt.Formatter. Unresolvable PCs still have a
// printable file, function and line, just as a nil runtime.Func does in Go.
export function Frame_Format(
  receiver: Frame,
  state: State,
  verb: number,
): void {
  switch (verb) {
    case 115: // 's'
      if (state.Flag(43 /* '+' */)) {
        writeString(state, Frame_name(receiver))
        writeString(state, '\n\t')
        writeString(state, Frame_file(receiver))
      } else {
        writeString(state, Base(Frame_file(receiver)))
      }
      break
    case 100: // 'd'
      writeString(state, String(Frame_line(receiver)))
      break
    case 110: // 'n'
      writeString(state, funcname(Frame_name(receiver)))
      break
    case 118: // 'v'
      Frame_Format(receiver, state, 115)
      writeString(state, ':')
      Frame_Format(receiver, state, 100)
      break
  }
}

export function Frame_MarshalText(receiver: Frame): [$.Bytes, $.GoError] {
  const name = Frame_name(receiver)
  if (name == 'unknown') {
    return [new TextEncoder().encode(name), null]
  }
  return [
    new TextEncoder().encode(
      `${name} ${Frame_file(receiver)}:${Frame_line(receiver)}`,
    ),
    null,
  ]
}

// StackTrace_Format formats explicit frames in innermost-first order.
// %+v prints each frame on its own line. %#v uses the syntax of []Frame,
// preserving the distinction between nil and an empty non-nil slice.
export function StackTrace_Format(
  receiver: StackTrace,
  state: State,
  verb: number,
): void {
  if (verb !== 118 /* 'v' */ && verb !== 115 /* 's' */) return

  const count = $.sliceLen(receiver)
  if (verb === 118 && state.Flag(43 /* '+' */)) {
    for (let i = 0; i < count; i++) {
      writeString(state, '\n')
      Frame_Format($.arrayIndex(receiver, i), state, verb)
    }
    return
  }

  const sharp = verb === 118 && state.Flag(35 /* '#' */)
  if (sharp && receiver === null) {
    writeString(state, '[]errors.Frame(nil)')
    return
  }
  writeString(state, sharp ? '[]errors.Frame{' : '[')
  for (let i = 0; i < count; i++) {
    if (i > 0) writeString(state, sharp ? ', ' : ' ')
    Frame_Format($.arrayIndex(receiver, i), state, verb)
  }
  writeString(state, sharp ? '}' : ']')
}

// Strip the import path and package, retaining any method receiver.
export function funcname(name: string): string {
  const local = name.slice(name.lastIndexOf('/') + 1)
  return local.slice(local.indexOf('.') + 1)
}
