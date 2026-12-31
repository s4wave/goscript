import * as $ from '@goscript/builtin/index.js'
import * as testing from '@goscript/testing/index.js'
import * as time from '@goscript/time/index.js'

// AsyncHooks is the part of the async_hooks module of Node and Bun used here.
type AsyncHooks = { AsyncLocalStorage?: new () => $.BubbleContext }

// storage is the async context that carries the current bubble, once created.
let storage: $.BubbleContext | undefined

// getStorage returns the async context, or undefined on a host without one.
function getStorage(): $.BubbleContext | undefined {
  if (storage === undefined) {
    const host = globalThis as {
      process?: { getBuiltinModule?: (name: string) => unknown }
    }
    const hooks = host.process?.getBuiltinModule?.('async_hooks') as
      | AsyncHooks
      | undefined
    if (hooks?.AsyncLocalStorage) {
      storage = new hooks.AsyncLocalStorage()
      $.installBubbleContext(storage)
    }
  }
  return storage
}

// Timer is a call that a bubble makes at a time on its clock.
type Timer = { at: bigint; fire: () => void; ready?: () => boolean }

// Bubble advances its clock when no goroutine in it can run. It counts the
// runnable goroutines, including ones which have only been queued. A host promise, I/O or a mutex is not a durable block. A wakeup may
// already be queued as a promise reaction when the last goroutine parks.
// Recheck at a task boundary, after those reactions have run.
class Bubble implements $.Bubble {
  elapsed = 0n
  private live = 0
  private runnable = 0
  private queued = false
  private rootDone = false
  private closed = false
  private waiter?: () => void
  private readonly timers = new Set<Timer>()
  private resolve!: () => void
  private reject!: (error: unknown) => void

  run(root: () => Promise<void>): Promise<void> {
    const done = new Promise<void>((resolve, reject) => {
      this.resolve = resolve
      this.reject = reject
    })
    const finish = this.start()
    root().then(
      () => {
        this.rootDone = true
        finish()
      },
      (error) => this.fail(error),
    )
    return done
  }

  start(): () => void {
    if (this.closed) $.panic('synctest: goroutine started in finished bubble')
    this.live++
    this.runnable++
    return () => {
      this.live--
      this.runnable--
      this.check()
    }
  }

  park<T>(operation: Promise<T>): Promise<T> {
    this.runnable--
    this.check()
    return operation.finally(() => {
      this.runnable++
    })
  }

  wait(): Promise<void> {
    if (this.waiter) $.panic('synctest: Wait already in progress')
    return this.park(
      new Promise<void>((resolve) => {
        this.waiter = resolve
      }),
    )
  }

  timer(delay: bigint, fire: () => void, ready?: () => boolean): () => void {
    const event = { at: this.elapsed + (delay > 0n ? delay : 0n), fire, ready }
    this.timers.add(event)
    return () => this.timers.delete(event)
  }

  private check(): void {
    if (this.queued || this.closed || this.runnable !== 0) return
    this.queued = true
    $.queueTask(() => {
      this.queued = false
      if (this.closed || this.runnable !== 0) return
      try {
        this.advance()
      } catch (err) {
        this.fail(err)
      }
    })
  }

  // advance runs when no goroutine can: it ends the bubble, wakes a goroutine
  // that waits, or moves the clock to the next timer.
  private advance(): void {
    // End with the last goroutine.
    if (this.live === 0) {
      this.closed = true
      this.timers.clear()
      this.resolve()
      return
    }

    // Fire the timers already due, then return from Wait.
    if (!this.rootDone && this.fireDue()) {
      this.check()
      return
    }
    if (this.waiter) {
      const wake = this.waiter
      this.waiter = undefined
      wake()
      return
    }

    // The root must stay alive to drive the clock. Wake all timers at
    // the same instant before considering a later deadline.
    let next: bigint | undefined
    for (const { at, ready } of this.timers) {
      if (ready && !ready()) continue
      if (next === undefined || at < next) next = at
    }
    if (this.rootDone || next === undefined) {
      $.panic('deadlock: all goroutines in bubble are blocked')
    }
    this.elapsed = next
    this.fireDue()
    this.check()
  }

  private fireDue(): boolean {
    let fired = false
    for (const event of [...this.timers]) {
      if (event.at > this.elapsed) continue
      if (this.timers.delete(event)) {
        fired = true
        event.fire()
      }
    }
    return fired
  }

  private fail(error: unknown): void {
    this.closed = true
    this.timers.clear()
    this.reject(error)
  }
}

// Test runs f with its own clock and test lifetime. A host without async
// context cannot isolate a bubble across awaits and must report a skip.
export async function Test(
  t: testing.T | $.VarRef<testing.T> | null,
  f: testing.TestFunc | null,
): Promise<void> {
  // Find the async context, and refuse a nested bubble as Go does.
  const parent = $.pointerValue(t)
  const store = getStorage()
  if (!store) return parent.Skip('testing/synctest: host lacks async context')
  if ($.currentBubble()) $.panic('synctest.Test called inside a bubble')

  // Run f to completion on a test of its own, then report its failure on the
  // ambient clock.
  const bubble = new Bubble()
  const child = new testing.T(parent.Name())
  try {
    await store.run(bubble, () => bubble.run(() => child.runInBubble(f!)))
  } finally {
    await child.flushLogs()
  }
  if (child.Failed()) parent.FailNow()
}

// Wait blocks until every other goroutine in the bubble is durably blocked.
export function Wait(): Promise<void> {
  const bubble = $.currentBubble() ?? $.panic('goroutine is not in a bubble')
  return bubble.wait()
}

// Sleep sleeps for d and then waits for the other goroutines in the bubble.
export async function Sleep(d: time.Duration): Promise<void> {
  await time.Sleep(d)
  await Wait()
}
