import * as $ from '../builtin/index.js'
import {
  type Channel,
  makeChannel,
  makeChannelRef,
} from '../builtin/channel.js'
import { type Duration, Now, Time } from './time.js'

const maxTimerDelayMilliseconds = 0x7fffffff

// startTimer calls f once d has elapsed on the monotonic clock and returns a
// function that cancels the call. Hosts may run a setTimeout callback a
// fraction of a millisecond early and bound its delay, so an early callback
// waits out the rest: a Go timer never fires before its duration.
function startTimer(d: Duration, f: () => void): () => void {
  const bubble = $.currentBubble()
  if (bubble) return bubble.timer(d, f)
  let handle: ReturnType<typeof setTimeout>
  const wait = (ms: number) => {
    handle = setTimeout(fire, Math.min(ms, maxTimerDelayMilliseconds))
  }
  const deadline = performance.now() + Number(d) / 1000000
  const fire = () => {
    const remaining = deadline - performance.now()
    if (remaining > 0) {
      wait(remaining)
      return
    }
    f()
  }
  wait(Math.max(Number(d) / 1000000, 0))
  return () => clearTimeout(handle)
}

// TimeChannel is the channel of a Timer or Ticker. It holds one time, and
// drops others until a receiver takes it.
class TimeChannel {
  private readonly channel = makeChannel(1, new Time(), 'both')
  public readonly ref = makeChannelRef(this.channel, 'receive')

  public pending(): boolean {
    return this.channel.len() !== 0
  }

  public send(): void {
    this.channel.trySelectSend(Now(), 0)
  }

  // drain removes a time not yet received and reports whether there was one.
  public drain(): boolean {
    return this.channel.trySelectReceive(0) !== undefined
  }
}

// Sleep pauses the current goroutine for at least the duration d. A d of zero
// or less returns at once in a bubble, as in Go. Elsewhere it still crosses a
// task boundary, so that a loop polling with Sleep(0) lets timers and I/O run.
export async function Sleep(d: Duration): Promise<void> {
  const bubble = $.currentBubble()
  if (bubble && d <= 0n) return
  const wait = new Promise<void>((resolve) => startTimer(d, resolve))
  return bubble?.park(wait) ?? wait
}

// checkTimer panics if timer belongs to a bubble other than the current one.
function checkTimer(timer: Timer | Ticker): void {
  const owner = $.bubbleOf(timer)
  if (owner && owner !== $.currentBubble())
    $.panic('synctest: timer from outside bubble')
}

// Timer represents a single event. A Timer made without a duration is the
// zero Timer, which panics when stopped or reset.
export class Timer {
  public C: Channel<Time> | null = null
  private channel?: TimeChannel
  private fire?: () => void
  // cancel stops the running timer, and is undefined while none runs.
  private cancel?: () => void

  // A program that builds its own Timer, as a fake clock does, gives its C.
  constructor(
    duration?: Duration | { C?: Channel<Time> | null },
    callback?: () => void,
  ) {
    if (typeof duration !== 'bigint') {
      this.C = duration?.C ?? null
      return
    }
    if (callback === undefined) {
      const channel = new TimeChannel()
      this.channel = channel
      this.C = channel.ref
      callback = () => channel.send()
    }
    $.associateBubble(this)
    this.fire = callback
    this.start(duration, callback)
  }

  // Stop prevents the Timer from firing. It reports whether the call stops
  // the timer: neither its function ran nor its time was received.
  public Stop(): boolean {
    this.initialized('Stop')
    return this.halt()
  }

  // Reset changes the timer to expire after duration d. It reports whether
  // the timer had been active.
  public Reset(d: Duration): boolean {
    const fire = this.initialized('Reset')
    const active = this.halt()
    this.start(d, fire)
    return active
  }

  private initialized(method: string): () => void {
    checkTimer(this)
    return (
      this.fire ?? $.panic('time: ' + method + ' called on uninitialized Timer')
    )
  }

  // halt stops the timer and takes back a time not yet received.
  private halt(): boolean {
    const running = this.cancel !== undefined
    this.cancel?.()
    this.cancel = undefined
    return this.channel?.drain() === true || running
  }

  private start(d: Duration, fire: () => void): void {
    this.cancel = startTimer(d, () => {
      this.cancel = undefined
      fire()
    })
  }
}

// Ticker holds a channel that delivers ticks at intervals. A Ticker made
// without a duration is the zero Ticker, which does not tick.
export class Ticker {
  public C: Channel<Time> | null = null
  private channel?: TimeChannel
  private interval?: ReturnType<typeof setInterval>
  private cancelTick?: () => void

  constructor(duration?: Duration | { C?: Channel<Time> | null }) {
    if (typeof duration !== 'bigint') {
      this.C = duration?.C ?? null
    } else {
      this.channel = new TimeChannel()
      this.C = this.channel.ref
      $.associateBubble(this)
      this.Reset(duration)
    }
  }

  // Stop turns off a ticker. It does not close the channel.
  public Stop(): void {
    checkTimer(this)
    this.cancelTick?.()
    this.cancelTick = undefined
    clearInterval(this.interval)
    this.channel?.drain()
  }

  // Reset stops a ticker and resets its period to the specified duration.
  public Reset(d: Duration): void {
    if (d <= 0) {
      $.panic('non-positive interval for Ticker.Reset')
    }
    const channel =
      this.channel ?? $.panic('time: Reset called on uninitialized Ticker')
    this.Stop()
    const bubble = $.currentBubble()
    if (bubble) {
      // A ticker with an unread tick cannot wake anyone, so it does not
      // advance the clock. Ticks that pass meanwhile are dropped, and the
      // next one keeps to the period.
      let due = bubble.elapsed + d
      const tick = () => {
        channel.send()
        due += ((bubble.elapsed - due) / d + 1n) * d
        this.cancelTick = bubble.timer(
          due - bubble.elapsed,
          tick,
          () => !channel.pending(),
        )
      }
      this.cancelTick = bubble.timer(d, tick)
      return
    }
    this.interval = setInterval(
      () => channel.send(),
      Math.min(Number(d) / 1000000, maxTimerDelayMilliseconds),
    )
  }
}

// After waits for the duration to elapse and then sends the current time on
// the returned channel.
export function After(d: Duration): Channel<Time> | null {
  return new Timer(d).C
}

// AfterFunc waits for the duration to elapse and then calls f. A nil f
// panics when the timer fires, as calling it would in Go.
export function AfterFunc(d: Duration, f: (() => void) | null): Timer {
  const fire =
    f ??
    (() =>
      $.runtimePanic(
        'runtime error: invalid memory address or nil pointer dereference',
      ))
  return new Timer(d, $.currentBubble() ? () => $.go(fire) : fire)
}

// NewTimer creates a Timer that sends the current time on its channel after
// at least duration d.
export function NewTimer(d: Duration): Timer {
  return new Timer(d)
}

// NewTicker returns a Ticker with a channel that sends the current time every
// d, dropping ticks for a slow receiver. A d of zero or less panics.
export function NewTicker(d: Duration): Ticker {
  if (d <= 0) {
    $.panic('non-positive interval for NewTicker')
  }
  return new Ticker(d)
}

// Tick returns the channel of a new Ticker, or nil for a d of zero or less.
export function Tick(d: Duration): Channel<Time> | null {
  return d <= 0 ? null : new Ticker(d).C
}
