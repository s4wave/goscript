import type { TypeInfo } from './type/type-registry.js'

// GoPanic carries a Go panic value as it unwinds the JavaScript call stack. A
// deferred recover() reads its value and sets recovered; an unrecovered GoPanic
// surfaces as a thrown error whose message is "panic: <value>", matching Go's
// crash output.
//
// The value's Error() method may be async (a transpiled Go method that
// awaits), so the constructor renders what it can synchronously and replaces
// the message as soon as the microtask queue delivers the resolved text.
// Observers that read .message after an await boundary see the final text.
export class GoPanic extends Error {
  recovered = false

  constructor(public readonly value: unknown) {
    const text = formatPanicValue(value)
    super(typeof text === 'string' ? `panic: ${text}` : 'panic:')
    if (typeof text !== 'string') {
      void Promise.resolve(text).then((resolved) => {
        ;(this as { message: string }).message = `panic: ${resolved}`
      })
    }
  }
}

// activeRecoverPanic is set only while a defer stack is disposing the exact
// GoPanic caught by that frame; recover() outside that dynamic scope returns
// nil, so unrelated async panics cannot be recovered by another task. No other
// runtime state refers to a GoPanic, so a panic that JavaScript code catches
// without a Go recover is collected with everything its stack trace retains.
let activeRecoverPanic: GoPanic | null = null

// withRecoveringPanic runs a deferred call of a function that err unwinds, or
// that returns if err is null, so that recover() in the call sees that panic.
export function withRecoveringPanic<T>(err: unknown, fn: () => T): T {
  const previous = activeRecoverPanic
  activeRecoverPanic = err === null ? null : asGoPanic(err)
  try {
    return fn()
  } finally {
    activeRecoverPanic = previous
  }
}

// errorPanics holds the GoPanic that stands for a JavaScript error thrown
// without panic, such as a reflect.ValueError of the reflect package or a
// TypeError, which Go code recovers as it does a panic. It is keyed by the
// error, which the generated catch block passes to recovered.
const errorPanics = new WeakMap<Error, GoPanic>()

// nullUseMessage matches the message of the TypeError that JavaScript throws
// for a use of null, which is how nil is represented. V8 does not name null in
// the message for a call of it.
const nullUseMessage = /\bnull\b|^[\w$.]+ is not a function/

// asGoPanic returns the GoPanic that err unwinds as, or null if err is not
// a panic: runtime.Goexit and os.Exit throw errors that recover does not
// stop. A use of null is a nil dereference, and the value of a panic from any
// other error without an Error method is the error's message.
function asGoPanic(err: unknown): GoPanic | null {
  if (err instanceof GoPanic) {
    return err
  }
  if (err instanceof Error && err.name === 'SuppressedError') {
    // A deferred call panicked while another panic ended the scope of a using
    // declaration, and Go goes on with the later one.
    return asGoPanic((err as { error?: unknown }).error)
  }
  if (
    !(err instanceof Error) ||
    err.name === 'GoexitError' ||
    err.name === 'ProcessExitError'
  ) {
    return null
  }
  let goPanic = errorPanics.get(err)
  if (goPanic === undefined) {
    let value: unknown = err.message
    if (typeof (err as { Error?: unknown }).Error === 'function') {
      value = err
    } else if (err instanceof TypeError && nullUseMessage.test(err.message)) {
      value = new RuntimeError(nilDereference)
    }
    goPanic = new GoPanic(value)
    errorPanics.set(err, goPanic)
  }
  return goPanic
}

// RuntimeError is the value carried by a panic from a Go runtime fault: index
// out of range, slice bounds out of range, integer divide by zero, or nil
// pointer dereference. It implements the Go error interface (Error()), so a
// recovered runtime panic exposes the same shape as Go's runtime.Error.
export class RuntimeError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'RuntimeError'
  }

  Error(): string {
    return this.message
  }

  // RuntimeError marks the value as a runtime.Error, as in Go.
  RuntimeError(): void {}
}

const nilDereference =
  'runtime error: invalid memory address or nil pointer dereference'

// TypeAssertionError is the value of the panic of a failed type assertion.
// The runtime package registers its Go type and that of PanicNilError.
export class TypeAssertionError extends RuntimeError {
  static __typeInfo?: TypeInfo
}

// PanicNilError is the value of a panic called with a nil argument.
export class PanicNilError extends RuntimeError {
  static __typeInfo?: TypeInfo

  constructor() {
    super('runtime error: panic called with nil argument')
  }
}

// panic is Go's built-in panic function.
export function panic(value: unknown): never {
  throw new GoPanic(value ?? new PanicNilError())
}

// notImplemented panics for a Go export that its override package does not
// implement. The compiler declares each such export as a stub that calls it,
// so a program that refers to one loads, and fails only when it calls it.
export function notImplemented(name: string): never {
  panic(`goscript: ${name} is not implemented`)
}

// runtimePanic raises a Go runtime panic carrying a RuntimeError with the given
// Go-formatted message (for example "runtime error: index out of range [5] with
// length 3"). Every runtime fault routes through here so recover() observes a
// GoPanic whose value is a runtime.Error, matching Go.
export function runtimePanic(message: string): never {
  throw new GoPanic(new RuntimeError(message))
}

export function panicValue(value: unknown): unknown {
  if (value instanceof GoPanic) {
    return value.value
  }
  return value
}

// panicMessage formats a thrown value as Go reports an unrecovered panic. A
// JavaScript error reports its message, not its empty field list.
export async function panicMessage(err: unknown): Promise<string> {
  const value = err instanceof GoPanic ? err.value : err
  return 'panic: ' + (await formatPanicValue(value))
}

function formatPanicValue(value: unknown): string | PromiseLike<string> {
  if (isThenableText(value)) {
    return value
  }
  if (value instanceof Error) {
    return value.message
  }
  if (
    value !== null &&
    typeof value === 'object' &&
    'Error' in value &&
    typeof (value as { Error?: unknown }).Error === 'function'
  ) {
    return (value as { Error(): string | PromiseLike<string> }).Error()
  }
  return String(value)
}

function isThenableText(value: unknown): value is PromiseLike<string> {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as { then?: unknown }).then === 'function'
  )
}

// recovering returns the panic that a deferred call may recover. An async
// function that calls recover reads it when it starts, since the panic is no
// longer the active one after an await.
export function recovering(): GoPanic | null {
  return activeRecoverPanic
}

// recover stops the panic currently unwinding this defer stack and returns its
// value. It returns nil when no defer stack is unwinding a panic, so unrelated
// async panics cannot be recovered by a normal-return defer in another task.
export function recover(goPanic: GoPanic | null = activeRecoverPanic): any {
  if (goPanic === null || goPanic.recovered) {
    return null
  }
  goPanic.recovered = true
  return goPanic.value
}

// recovered reports whether err is a panic that a deferred recover() consumed.
// The catch block generated for a
// defer+recover function calls this: true means swallow the panic and return the
// function's named results; false means rethrow so an outer frame can recover or
// the program crashes with the Go panic message.
export function recovered(err: unknown): boolean {
  return asGoPanic(err)?.recovered === true
}

// replacePanic ends the deferred calls of a function that caught unwound, where
// current is caught or the later panic that replaced it. Unless a call
// recovered the later panic, replacePanic throws it.
export function replacePanic(caught: unknown, current: unknown): void {
  if (current === caught) return
  if (!recovered(current)) throw current
  const replaced = asGoPanic(caught)
  if (replaced !== null) replaced.recovered = true
}
