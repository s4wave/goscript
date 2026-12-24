import { recovered, replacePanic, withRecoveringPanic } from './panic.js'

const disposeSymbol: typeof Symbol.dispose =
  Symbol.dispose ?? (Symbol.for('Symbol.dispose') as typeof Symbol.dispose)
const asyncDisposeSymbol: typeof Symbol.asyncDispose =
  Symbol.asyncDispose ??
  (Symbol.for('Symbol.asyncDispose') as typeof Symbol.asyncDispose)

/**
 * DisposableStack holds the deferred calls of a synchronous Go function, which
 * run last in, first out. A deferred call that panics does not stop the
 * others: they run as the new panic unwinds, and may recover it.
 *
 * A function whose deferred calls may recover disposes of the stack itself,
 * with dispose when it returns and disposePanic when it panics. Any other
 * function declares the stack with using.
 */
export class DisposableStack implements Disposable {
  private stack: (() => void)[] = []

  /** defer adds a call to run when the function ends. */
  defer(fn: () => void): void {
    this.stack.push(fn)
  }

  /** dispose runs the deferred calls of a function that returns. */
  dispose(): void {
    try {
      while (this.stack.length) {
        withRecoveringPanic(null, this.stack.pop()!)
      }
    } catch (err) {
      this.disposePanic(err)
      if (!recovered(err)) throw err
    }
  }

  /**
   * disposePanic runs the deferred calls of a function that err unwinds. It
   * throws the panic that replaced err, unless a call recovered that one.
   */
  disposePanic(err: unknown): void {
    let current = err
    while (this.stack.length) {
      try {
        withRecoveringPanic(current, this.stack.pop()!)
      } catch (next) {
        current = next
      }
    }
    replacePanic(err, current)
  }

  [disposeSymbol](): void {
    this.dispose()
  }
}

/**
 * AsyncDisposableStack holds the deferred calls of an async Go function, as
 * DisposableStack does those of a synchronous one. Each call is awaited before
 * the next one runs.
 */
export class AsyncDisposableStack implements AsyncDisposable {
  private stack: (() => Promise<void> | void)[] = []

  /** defer adds a call to run when the function ends. */
  defer(fn: () => Promise<void> | void): void {
    this.stack.push(fn)
  }

  /** dispose runs the deferred calls of a function that returns. */
  async dispose(): Promise<void> {
    try {
      while (this.stack.length) {
        await withRecoveringPanic(null, this.stack.pop()!)
      }
    } catch (err) {
      await this.disposePanic(err)
      if (!recovered(err)) throw err
    }
  }

  /** disposePanic is DisposableStack.disposePanic for async calls. */
  async disposePanic(err: unknown): Promise<void> {
    let current = err
    while (this.stack.length) {
      try {
        await withRecoveringPanic(current, this.stack.pop()!)
      } catch (next) {
        current = next
      }
    }
    replacePanic(err, current)
  }

  async [asyncDisposeSymbol](): Promise<void> {
    await this.dispose()
  }
}
