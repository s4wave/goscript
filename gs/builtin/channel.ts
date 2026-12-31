import { GoPanic, RuntimeError, runtimePanic } from './panic.js'
import {
  associateBubble,
  bubbleOf,
  bubblesInstalled,
  currentBubble,
} from './runtime/bubble.js'
import { queueTask } from './runtime/scheduler.js'

/**
 * ChannelReceiveResult Represents the result of a channel receive operation with 'ok' value.
 */
export interface ChannelReceiveResult<T> {
  value: T // Should be T | ZeroValue<T>
  ok: boolean
}

/**
 * SelectResult Represents a result from a select operation.
 */
export interface SelectResult<T> {
  value: T // Should be T | ZeroValue<T>
  ok: boolean
  id: number
}

function scheduleClosedChannelWake(wake: () => void): void {
  // Closed-channel wakeups represent goroutine scheduling, not an immediate
  // Promise continuation. Keep them on a task boundary so goroutine work queued
  // around the close can observe state published before the blocked receiver
  // resumes. queueTask (not setTimeout) so close-heavy paths that wake many
  // blocked goroutines in sequence never hit setTimeout's 4ms nesting clamp.
  if (currentBubble()) queueMicrotask(wake)
  else queueTask(wake)
}

/**
 * SelectWait is one blocked wait of a goroutine on one or more channel cases.
 * The first case that can proceed claims it, which withdraws the others from
 * their channels at once, so that no channel hands a value to a wait that is
 * over.
 */
export class SelectWait {
  private withdrawals: Array<() => void> | undefined = []

  /** onClaim runs synchronously when a case claims the wait. */
  constructor(private readonly onClaim?: () => void) {}

  /** done reports whether the wait was claimed or canceled. */
  get done(): boolean {
    return this.withdrawals === undefined
  }

  /** claim ends the wait for one case, or reports false if it was over. */
  claim(): boolean {
    if (this.done) return false
    this.cancel()
    this.onClaim?.()
    return true
  }

  /** cancel ends the wait and withdraws its cases from their channels. */
  cancel(): void {
    const withdrawals = this.withdrawals
    this.withdrawals = undefined
    withdrawals?.forEach((withdraw) => withdraw())
  }

  /** enqueue adds a waiter to a channel queue until the wait is over. */
  enqueue<W>(queue: W[], waiter: W): void {
    queue.push(waiter)
    this.withdrawals?.push(() => {
      const index = queue.indexOf(waiter)
      if (index >= 0) queue.splice(index, 1)
    })
  }
}

/**
 * Channel Represents a Go channel in TypeScript.
 * Supports asynchronous sending and receiving of values.
 */
export interface Channel<T> {
  /**
   * Sends a value to the channel.
   * Returns a promise that resolves when the value is accepted by the channel.
   * @param value The value to send.
   */
  send(value: T): Promise<void>

  /**
   * Receives a value from the channel.
   * Returns a promise that resolves with the received value.
   * If the channel is closed, it throws an error.
   */
  receive(): Promise<T>

  /**
   * Receives a value from the channel along with a boolean indicating
   * whether the channel is still open.
   * Returns a promise that resolves with {value, ok}.
   * - If channel is open and has data: {value: <data>, ok: true}
   * - If channel is closed and empty: {value: <zero value>, ok: false}
   * - If channel is closed but has remaining buffered data: {value: <data>, ok: true}
   */
  receiveWithOk(): Promise<ChannelReceiveResult<T>>

  /**
   * Closes the channel.
   * No more values can be sent to a closed channel.
   * Receive operations on a closed channel return the zero value and ok=false.
   */
  close(): void

  /**
   * Receives a value as one case of a wait, which it claims when selected.
   * @param id An identifier for this case in the select statement
   * @param wait The wait that the case belongs to
   * @returns Promise that resolves if this case is selected
   */
  selectReceive(id: number, wait?: SelectWait): Promise<SelectResult<T>>

  /**
   * Sends a value as one case of a wait, which it claims when selected.
   * @param value The value to send
   * @param id An identifier for this case in the select statement
   * @param wait The wait that the case belongs to
   * @returns Promise that resolves if this case is selected
   */
  selectSend(
    value: T,
    id: number,
    wait?: SelectWait,
  ): Promise<SelectResult<boolean>>

  /**
   * Attempts a ready select receive without allocating a promise.
   * Returns undefined when the operation would block.
   */
  trySelectReceive(id: number): SelectResult<T> | undefined

  /**
   * Attempts a ready select send without allocating a promise.
   * Returns undefined when the operation would block.
   */
  trySelectSend(value: T, id: number): SelectResult<boolean> | undefined

  /**
   * Checks if the channel has data ready to be received without blocking.
   * Used for non-blocking select operations.
   */
  canReceiveNonBlocking(): boolean

  /**
   * Checks if the channel can accept a send operation without blocking.
   * Used for non-blocking select operations.
   */
  canSendNonBlocking(): boolean

  /**
   * Reports the number of buffered values currently queued in the channel.
   */
  len(): number

  /**
   * Reports the channel buffer capacity.
   */
  cap(): number
}

// SelectCase is a case of a select statement: a channel to receive from, or
// one to send to and the value to send.
export type SelectCase = readonly [
  channel: Channel<any> | null,
  ...value: [] | [any],
]

// channelBubble returns the synctest bubble that channel belongs to, and
// panics if that is not the current one. An operation on a nil channel never
// proceeds, so it counts as one of the current bubble.
function channelBubble(channel: Channel<any> | null) {
  if (channel === null) return currentBubble()
  while (channel instanceof ChannelRef) channel = channel.channel
  const owner = bubbleOf(channel)
  if (owner && owner !== currentBubble()) {
    runtimePanic('synctest: channel operation from outside bubble')
  }
  return owner
}

// channelWait returns wait, and parks the goroutine for it when channel belongs
// to a bubble. Code outside the bubble can end a wait on any other channel.
function channelWait<T>(
  channel: Channel<any> | null,
  wait: Promise<T>,
): Promise<T> {
  if (!bubblesInstalled) return wait
  const owner = channelBubble(channel)
  return owner ? owner.park(wait) : wait
}

// blockForever returns the promise of an operation that never proceeds, such
// as one on a nil channel.
function blockForever<T>(): Promise<T> {
  return new Promise<T>(() => {})
}

// defaultSelected is the result of a select statement that ran its default.
const defaultSelected: SelectResult<any> = {
  value: undefined,
  ok: false,
  id: -1,
}

/**
 * selectStatement selects a case of a select statement, following Go's rules,
 * and communicates.
 *
 * @param cases The cases other than the default one. A nil channel never proceeds.
 * @param hasDefault Whether there is a default case, selected if no other is ready
 * @returns The value received and the index of the selected case, or -1 for the
 * default one: a promise of it unless a case is ready
 */
export function selectStatement(
  cases: readonly SelectCase[],
  hasDefault = false,
): SelectResult<any> | Promise<SelectResult<any>> {
  // The select parks the goroutine once, whatever its number of cases, and
  // only if every channel belongs to the current bubble.
  let durable = currentBubble()

  // Choose pseudo-randomly among the cases that are ready.
  let selected = -1
  let ready = 0
  for (let id = 0; id < cases.length; id++) {
    const c = cases[id]
    const channel = c[0]
    if (bubblesInstalled && channelBubble(channel) !== durable) {
      durable = undefined
    }
    if (
      channel !== null &&
      (c.length === 2 ?
        channel.canSendNonBlocking()
      : channel.canReceiveNonBlocking()) &&
      Math.random() * ++ready < 1
    ) {
      selected = id
    }
  }
  if (selected >= 0) {
    const [channel, value] = cases[selected]
    const result: SelectResult<any> =
      cases[selected].length === 2 ?
        channel!.trySelectSend(value, selected)!
      : channel!.trySelectReceive(selected)!
    return result.ok ? result : (
        new Promise((resolve) =>
          scheduleClosedChannelWake(() => resolve(result)),
        )
      )
  }
  if (hasDefault) return defaultSelected

  // Block until one case claims the wait.
  const wait = new SelectWait()
  const waits: Promise<SelectResult<any>>[] = []
  cases.forEach(([channel, ...value], id) => {
    if (channel !== null) {
      waits.push(
        value.length === 1 ?
          channel.selectSend(value[0], id, wait)
        : channel.selectReceive(id, wait),
      )
    }
  })
  const result =
    waits.length === 0 ? blockForever<SelectResult<any>>() : Promise.race(waits)
  return durable ? durable.park(result) : result
}

/**
 * chanSend sends a value to a channel. A send to a nil channel blocks forever.
 * @param channel The channel to send to (can be null)
 * @param value The value to send
 */
export function chanSend<T>(
  channel: Channel<T> | ChannelRef<T> | null,
  value: T,
): Promise<void> {
  if (channel === null) return channelWait(null, blockForever<void>())
  return channel.send(value)
}

/**
 * chanRecv receives a value from a channel. A receive from a nil channel
 * blocks forever.
 * @param channel The channel to receive from (can be null)
 */
export function chanRecv<T>(
  channel: Channel<T> | ChannelRef<T> | null,
): Promise<T> {
  return channel === null ?
      channelWait(null, blockForever<T>())
    : channel.receive()
}

/**
 * chanRecvWithOk receives a value from a channel and whether it was sent
 * rather than the zero value of a closed channel. A receive from a nil channel
 * blocks forever.
 * @param channel The channel to receive from (can be null)
 */
export function chanRecvWithOk<T>(
  channel: Channel<T> | ChannelRef<T> | null,
): Promise<ChannelReceiveResult<T>> {
  return channel === null ?
      channelWait(null, blockForever<ChannelReceiveResult<T>>())
    : channel.receiveWithOk()
}

// closeChannel closes a channel, as Go's built-in close does.
export function closeChannel(channel: Channel<any> | null): void {
  if (channel === null) runtimePanic('close of nil channel')
  channel.close()
}

// closedSendPanic returns the Go runtime panic of a send on a closed channel,
// to throw or to reject a waiting send with.
function closedSendPanic(): GoPanic {
  return new GoPanic(new RuntimeError('send on closed channel'))
}

/**
 * makeChannel Creates a new channel with the specified buffer size and zero value.
 * @param bufferSize The size of the channel buffer. If 0, creates an unbuffered channel.
 * @param zeroValue The zero value for the channel's element type.
 * @param direction Optional direction for the channel. Default is 'both' (bidirectional).
 * @returns A new channel instance or channel reference.
 */
export function makeChannel<T>(
  bufferSize: number,
  zeroValue: T,
  direction: 'send',
): ChannelRef<T>
export function makeChannel<T>(
  bufferSize: number,
  zeroValue: T,
  direction: 'receive',
): ChannelRef<T>
export function makeChannel<T>(
  bufferSize: number,
  zeroValue: T,
  direction?: 'both',
): Channel<T>
export function makeChannel<T>(
  bufferSize: number,
  zeroValue: T,
  direction: 'send' | 'receive' | 'both' = 'both',
): Channel<T> | ChannelRef<T> {
  // A negative size panics as in Go, so recover sees a runtime.Error.
  if (bufferSize < 0) {
    runtimePanic('makechan: size out of range')
  }
  const channel = new BufferedChannel<T>(bufferSize, zeroValue)
  associateBubble(channel)

  return direction === 'both' ? channel : makeChannelRef(channel, direction)
}

// Receiver is a goroutine waiting to receive from a channel.
interface Receiver<T> {
  wait?: SelectWait
  resolve: (result: ChannelReceiveResult<T>) => void
}

// Sender is a goroutine waiting to send a value to a channel.
interface Sender<T> {
  value: T
  wait?: SelectWait
  resolve: () => void
  reject: (e: Error) => void
}

// takeWaiter removes and returns the first waiter of a queue. A select
// statement never pairs its own cases, so the waiters of wait are passed over.
function takeWaiter<W extends { wait?: SelectWait }>(
  queue: W[],
  wait?: SelectWait,
): W | undefined {
  if (wait === undefined || queue[0]?.wait !== wait) return queue.shift()
  const index = queue.findIndex((waiter) => waiter.wait !== wait)
  return index < 0 ? undefined : queue.splice(index, 1)[0]
}

// BufferedChannel is a Go channel. Waiting receivers and senders are each
// served in the order they arrived, whatever kind of statement they wait in.
class BufferedChannel<T> implements Channel<T> {
  private buffer: T[] = []
  private closed: boolean = false
  private readonly senders: Sender<T>[] = []
  private readonly receivers: Receiver<T>[] = []

  constructor(
    private readonly capacity: number,
    public readonly zeroValue: T, // Read by matchesChannelType.
  ) {}

  // takeValue removes the next value that needs no waiting, from the buffer
  // or a waiting sender, or returns undefined if there is none.
  private takeValue(wait?: SelectWait): ChannelReceiveResult<T> | undefined {
    if (bubblesInstalled) channelBubble(this)
    if (this.buffer.length > 0) {
      const value = this.buffer.shift()!
      // The buffer was full if a sender waits, and now has room for its value.
      const sender = takeWaiter(this.senders, wait)
      if (sender !== undefined) {
        this.buffer.push(sender.value)
        sender.resolve()
      }
      return { value, ok: true }
    }
    const sender = takeWaiter(this.senders, wait)
    if (sender === undefined) return undefined
    sender.resolve()
    return { value: sender.value, ok: true }
  }

  // handOff gives a value to the first waiting receiver, or returns undefined
  // if there is none. The promise resolves after the receiver resumes.
  private handOff(value: T, wait?: SelectWait): Promise<void> | undefined {
    const receiver = takeWaiter(this.receivers, wait)
    if (receiver === undefined) return undefined
    return new Promise<void>((resolve) => {
      receiver.resolve({ value, ok: true })
      queueMicrotask(resolve)
    })
  }

  // bufferValue adds a value to the buffer if it has room.
  private bufferValue(value: T): boolean {
    if (this.buffer.length >= this.capacity) return false
    this.buffer.push(value)
    return true
  }

  // closedResult returns the result of a receive from the closed channel.
  private async closedResult(): Promise<ChannelReceiveResult<T>> {
    await new Promise<void>(scheduleClosedChannelWake)
    return { value: this.zeroValue, ok: false }
  }

  send(value: T): Promise<void> {
    if (bubblesInstalled) channelBubble(this)
    if (this.closed) return Promise.reject(closedSendPanic())
    const handedOff = this.handOff(value)
    if (handedOff !== undefined) return handedOff
    if (this.bufferValue(value)) return Promise.resolve()
    return channelWait(
      this,
      new Promise<void>((resolve, reject) => {
        this.senders.push({ value, resolve, reject })
      }),
    )
  }

  async receive(): Promise<T> {
    const taken = this.takeValue()
    if (taken !== undefined) return taken.value
    return (await this.waitForValue()).value
  }

  async receiveWithOk(): Promise<ChannelReceiveResult<T>> {
    return this.takeValue() ?? (await this.waitForValue())
  }

  // waitForValue receives from a channel that has no value to take.
  private waitForValue(): Promise<ChannelReceiveResult<T>> {
    if (this.closed) return this.closedResult()
    return channelWait(
      this,
      new Promise<ChannelReceiveResult<T>>((resolve) => {
        this.receivers.push({ resolve })
      }),
    )
  }

  trySelectReceive(id: number): SelectResult<T> | undefined {
    const taken = this.takeValue()
    if (taken !== undefined) return { value: taken.value, ok: true, id }
    return this.closed ? { value: this.zeroValue, ok: false, id } : undefined
  }

  async selectReceive(
    id: number,
    wait: SelectWait = new SelectWait(),
  ): Promise<SelectResult<T>> {
    if (wait.done) return blockForever()
    const taken = this.takeValue(wait)
    if (taken !== undefined || this.closed) {
      wait.claim()
      return { ...(taken ?? (await this.closedResult())), id }
    }
    return new Promise((resolve) => {
      wait.enqueue(this.receivers, {
        wait,
        resolve: (result) => {
          if (wait.claim()) resolve({ ...result, id })
        },
      })
    })
  }

  trySelectSend(value: T, id: number): SelectResult<boolean> | undefined {
    if (bubblesInstalled) channelBubble(this)
    if (this.closed) {
      throw closedSendPanic()
    }
    // Sends must hand off to already waiting receivers before using spare
    // buffer capacity, including through the select fast path.
    return this.handOff(value) !== undefined || this.bufferValue(value) ?
        { value: true, ok: true, id }
      : undefined
  }

  async selectSend(
    value: T,
    id: number,
    wait: SelectWait = new SelectWait(),
  ): Promise<SelectResult<boolean>> {
    if (wait.done) return blockForever()
    const result = { value: true, ok: true, id }
    if (this.closed) {
      wait.claim()
      throw closedSendPanic()
    }
    const handedOff = this.handOff(value, wait)
    if (handedOff !== undefined || this.bufferValue(value)) {
      wait.claim()
      await handedOff
      return result
    }
    return new Promise((resolve, reject) => {
      wait.enqueue(this.senders, {
        value,
        wait,
        resolve: () => {
          if (wait.claim()) resolve(result)
        },
        reject: (e) => {
          if (wait.claim()) reject(e)
        },
      })
    })
  }

  close(): void {
    if (bubblesInstalled) channelBubble(this)
    if (this.closed) {
      runtimePanic('close of closed channel')
    }
    this.closed = true
    for (const sender of this.senders.splice(0)) {
      scheduleClosedChannelWake(() => sender.reject(closedSendPanic()))
    }
    for (const receiver of this.receivers.splice(0)) {
      scheduleClosedChannelWake(() =>
        receiver.resolve({ value: this.zeroValue, ok: false }),
      )
    }
  }

  canReceiveNonBlocking(): boolean {
    return this.buffer.length > 0 || this.senders.length > 0 || this.closed
  }

  canSendNonBlocking(): boolean {
    // A send on a closed channel is ready to panic.
    return (
      this.closed ||
      this.buffer.length < this.capacity ||
      this.receivers.length > 0
    )
  }

  len(): number {
    return this.buffer.length
  }

  cap(): number {
    return this.capacity
  }
}

/**
 * ChannelRef is a channel converted to a channel type with a direction. The
 * Go type checker rejects operations against the direction, so it only
 * matters to type assertions and reflection.
 */
export class ChannelRef<T> implements Channel<T> {
  constructor(
    public readonly channel: Channel<T>,
    public readonly direction: 'send' | 'receive' | 'both',
  ) {}

  send(value: T): Promise<void> {
    return this.channel.send(value)
  }

  receive(): Promise<T> {
    return this.channel.receive()
  }

  receiveWithOk(): Promise<ChannelReceiveResult<T>> {
    return this.channel.receiveWithOk()
  }

  close(): void {
    this.channel.close()
  }

  canSendNonBlocking(): boolean {
    return this.channel.canSendNonBlocking()
  }

  canReceiveNonBlocking(): boolean {
    return this.channel.canReceiveNonBlocking()
  }

  selectSend(
    value: T,
    id: number,
    wait?: SelectWait,
  ): Promise<SelectResult<boolean>> {
    return this.channel.selectSend(value, id, wait)
  }

  selectReceive(id: number, wait?: SelectWait): Promise<SelectResult<T>> {
    return this.channel.selectReceive(id, wait)
  }

  trySelectReceive(id: number): SelectResult<T> | undefined {
    return this.channel.trySelectReceive(id)
  }

  trySelectSend(value: T, id: number): SelectResult<boolean> | undefined {
    return this.channel.trySelectSend(value, id)
  }

  len(): number {
    return this.channel.len()
  }

  cap(): number {
    return this.channel.cap()
  }
}

/**
 * makeChannelRef Creates a new channel reference with the specified direction.
 */
export function makeChannelRef<T>(
  channel: Channel<T>,
  direction: 'send' | 'receive' | 'both',
): ChannelRef<T> {
  return new ChannelRef<T>(channel, direction)
}
