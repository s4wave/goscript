import * as $ from '@goscript/builtin/index.js'
import * as time from '@goscript/time/index.js'

export const Canceled = $.newError('context canceled')

// deadlineExceededError is the type of DeadlineExceeded, which is a timeout.
class deadlineExceededError {
  static __typeInfo = $.registerStructType(
    'context.deadlineExceededError',
    () => new deadlineExceededError(),
    [
      { name: 'Error', args: [], returns: [{ type: $.basicType('string') }] },
      { name: 'Temporary', args: [], returns: [{ type: $.basicType('bool') }] },
      { name: 'Timeout', args: [], returns: [{ type: $.basicType('bool') }] },
    ],
    deadlineExceededError,
  )

  Error(): string {
    return 'context deadline exceeded'
  }

  Temporary(): boolean {
    return true
  }

  Timeout(): boolean {
    return true
  }
}

export const DeadlineExceeded: $.GoError = $.markAsStructValue(
  new deadlineExceededError(),
)

// CancelFunc Function types.
export type CancelFunc = (() => void) | null
export type CancelCauseFunc = (cause: $.GoError) => void

// Context interface matching Go's context.Context.
export type Context = null | {
  // Deadline returns the time when work done on behalf of this context should be canceled
  Deadline(): [time.Time, boolean]

  // Done returns a channel that's closed when work done on behalf of this
  // context should be canceled, or null if this context can never be canceled.
  Done(): $.Channel<{}> | null

  // Err returns a non-nil error value after Done is closed
  Err(): $.GoError

  // Value returns the value associated with this context for key, or null
  Value(key: any): any
}

// Register the interface under the name the compiler emits for it, so a type
// assertion such as v.(context.Context) checks the method set.
$.registerInterfaceType('context.Context', null, [
  $.methodSignature('Deadline', [], ['time.Time', $.basicType('bool')]),
  $.methodSignature(
    'Done',
    [],
    [
      $.channelType(
        { kind: $.TypeKind.Struct, methods: [], fields: [] },
        'receive',
      ),
    ],
  ),
  $.methodSignature('Err', [], ['error']),
  $.methodSignature(
    'Value',
    [['key', { kind: $.TypeKind.Interface, methods: [] }]],
    [{ kind: $.TypeKind.Interface, methods: [] }],
  ),
])

// ContextNonNil is a non-nil context.
export type ContextNonNil = Exclude<Context, null>

// cancelCtxKey is the key for which a cancelContext returns itself, so that a
// context finds the one it derives from, also through contexts of other types.
const cancelCtxKey = $.varRef(0)

// text returns the String of v, a string itself, or the name of its type.
function text(v: any): string {
  if (typeof v?.String === 'function') {
    return v.String()
  }
  if (typeof v === 'string') {
    return v
  }
  return v === null ? '<nil>' : $.goTypeString($.dynamicTypeString(v))
}

// emptyContext is never canceled, and has no values and no deadline.
class emptyContext implements ContextNonNil {
  constructor(private name: string) {}

  Deadline(): [time.Time, boolean] {
    return [new time.Time(), false]
  }

  Done(): $.Channel<{}> | null {
    return null
  }

  Err(): $.GoError {
    return null
  }

  Value(_key: any): any {
    return null
  }

  String(): string {
    return this.name
  }
}

// valueContext wraps a parent and adds a key-value pair.
class valueContext implements ContextNonNil {
  constructor(
    private parent: ContextNonNil,
    private key: any,
    private val: any,
  ) {}

  Deadline(): [time.Time, boolean] {
    return this.parent.Deadline()
  }

  Done(): $.Channel<{}> | null {
    return this.parent.Done()
  }

  Err(): $.GoError {
    return this.parent.Err()
  }

  Value(key: any): any {
    if (this.key === key || $.comparableEqual(this.key, key)) {
      return this.val
    }
    return this.parent.Value(key)
  }

  String(): string {
    return (
      text(this.parent) +
      '.WithValue(' +
      text(this.key) +
      ', ' +
      text(this.val) +
      ')'
    )
  }
}

// afterFuncer is a context that runs functions once it is done.
type afterFuncer = ContextNonNil & {
  AfterFunc(f: () => void): () => boolean
}

// settled calls fn with value, once it is settled if it is a promise: a method
// of a context of another type that locks a mutex, say, returns one.
function settled<T>(value: T, fn: (value: Awaited<T>) => void): void {
  if (value instanceof Promise) {
    void value.then(fn)
  } else {
    fn(value as Awaited<T>)
  }
}

function hasAfterFunc(ctx: ContextNonNil): ctx is afterFuncer {
  return typeof (ctx as Partial<afterFuncer>).AfterFunc === 'function'
}

// Cancel context that can be canceled
class cancelContext implements ContextNonNil {
  protected doneChannel: $.Channel<{}>
  protected err: $.GoError = null
  protected cause: $.GoError = null
  protected children: Set<cancelContext> = new Set()
  protected parent: ContextNonNil
  protected removeFromParent: (() => unknown) | null = null

  constructor(parent: ContextNonNil) {
    this.parent = parent
    this.doneChannel = $.makeChannel<{}>(0, {}, 'both')
  }

  Deadline(): [time.Time, boolean] {
    return this.parent.Deadline()
  }

  Done(): $.Channel<{}> {
    return this.doneChannel
  }

  Err(): $.GoError {
    return this.err
  }

  Value(key: any): any {
    return key === cancelCtxKey ? this : this.parent.Value(key)
  }

  String(): string {
    return text(this.parent) + '.WithCancel'
  }

  getCause(): $.GoError {
    return this.cause ?? this.err
  }

  cancel(removeFromParent: boolean, err: $.GoError, cause: $.GoError): void {
    if (this.err !== null) {
      return // Already canceled
    }

    this.err = err
    this.cause = cause
    this.doneChannel.close()

    // Cancel all children
    for (const child of this.children) {
      child.cancel(false, err, cause)
    }
    this.children.clear()

    // Remove from parent's children if requested
    if (removeFromParent && this.removeFromParent) {
      this.removeFromParent()
      this.removeFromParent = null
    }
  }

  // propagateCancel arranges for the parent's cancellation to cancel this
  // context. A parent that can never be canceled needs nothing.
  propagateCancel(): void {
    settled(this.parent.Done(), (parentDone) => {
      if (parentDone !== null && this.err === null) {
        this.follow(parentDone)
      }
    })
  }

  // follow cancels this context when parentDone, the parent's channel, closes.
  private follow(parentDone: $.Channel<{}>): void {
    // A parent that is already done cancels this context at once.
    if (parentDone.trySelectReceive(0) !== undefined) {
      this.cancelByParent()
      return
    }

    // A parent that derives from a cancelContext, whose channel it still
    // returns, has this one as a child.
    const ancestor = this.parent.Value(cancelCtxKey)
    if (ancestor instanceof cancelContext && ancestor.Done() === parentDone) {
      ancestor.children.add(this)
      this.removeFromParent = () => ancestor.children.delete(this)
      return
    }

    // A parent of another type can have an AfterFunc method of its own.
    if (hasAfterFunc(this.parent)) {
      const stop = this.parent.AfterFunc(() => this.cancelByParent())
      this.removeFromParent = () => settled(stop, (stop) => stop())
      return
    }
    this.watchParentDone(parentDone)
  }

  // cancelByParent cancels this context for the reason of its parent.
  private cancelByParent(): void {
    settled(this.parent.Err(), (err) => {
      if (err !== null) {
        this.cancel(false, err, causeOf(this.parent, err))
      }
    })
  }

  // watchParentDone cancels this context when parentDone closes. The wait is
  // withdrawn when this context is canceled first, so a canceled child is not
  // retained by a long-lived parent.
  private watchParentDone(parentDone: $.Channel<{}>): void {
    const wait = new $.SelectWait()
    this.removeFromParent = () => wait.cancel()
    void parentDone.selectReceive(0, wait).then(() => this.cancelByParent())
  }
}

// Timer context with deadline
class timerContext extends cancelContext {
  private deadline: time.Time
  private timer: time.Timer | null = null

  constructor(parent: ContextNonNil, deadline: time.Time) {
    super(parent)
    this.deadline = deadline.clone()
  }

  Deadline(): [time.Time, boolean] {
    return [this.deadline.clone(), true]
  }

  String(): string {
    return (
      text(this.parent) +
      '.WithDeadline(' +
      this.deadline.String() +
      ' [' +
      time.Duration_String(time.Until(this.deadline)) +
      '])'
    )
  }

  startTimer(cause: $.GoError): void {
    // Keep an already canceled parent from leaving a deadline timer behind.
    if (this.Err() !== null) {
      return
    }

    // An elapsed deadline cancels the returned context immediately.
    const duration = this.deadline.Sub(time.Now())
    if (duration <= 0n) {
      this.cancel(true, DeadlineExceeded, cause)
      return
    }

    // Go timers wait out an early host callback before reporting expiry.
    this.timer = time.AfterFunc(duration, () => {
      this.cancel(true, DeadlineExceeded, cause)
    })
  }

  cancel(removeFromParent: boolean, err: $.GoError, cause: $.GoError): void {
    super.cancel(removeFromParent, err, cause)
    this.timer?.Stop()
    this.timer = null
  }
}

// withoutCancelContext inherits values but not cancellation.
class withoutCancelContext extends emptyContext {
  constructor(private parent: ContextNonNil) {
    super('')
  }

  Value(key: any): any {
    return key === cancelCtxKey ? null : this.parent.Value(key)
  }

  String(): string {
    return text(this.parent) + '.WithoutCancel'
  }
}

const background = new emptyContext('context.Background')
const todo = new emptyContext('context.TODO')

// mustParent returns parent, and panics for a nil one.
function mustParent(parent: Context): ContextNonNil {
  return parent ?? $.panic('cannot create context from nil parent')
}

// Background returns a non-nil, empty Context that is never canceled.
export function Background(): Context {
  return background
}

// TODO returns a non-nil, empty Context.
export function TODO(): Context {
  return todo
}

// WithCancel returns a copy of parent with a new Done channel.
export function WithCancel(parent: Context): [Context, CancelFunc] {
  const [ctx, cancel] = WithCancelCause(parent)
  return [ctx, () => cancel(null)]
}

// WithCancelCause returns a copy of parent with a new Done channel and cause recording.
export function WithCancelCause(parent: Context): [Context, CancelCauseFunc] {
  const ctx = new cancelContext(mustParent(parent))
  ctx.propagateCancel()
  return [ctx, (cause) => ctx.cancel(true, Canceled, cause)]
}

// WithDeadline returns a copy of parent with the deadline adjusted to be no later than d.
export function WithDeadline(
  parent: Context,
  d: time.Time,
): [Context, CancelFunc] {
  return WithDeadlineCause(parent, d, null)
}

// WithDeadlineCause is like WithDeadline but also sets the cause.
export function WithDeadlineCause(
  parent: Context,
  d: time.Time,
  cause: $.GoError,
): [Context, CancelFunc] {
  // The deadline of the parent may already be sooner.
  const from = mustParent(parent)
  const [parentDeadline, ok] = from.Deadline()
  if (ok && parentDeadline.Before(d)) {
    return WithCancel(parent)
  }

  const ctx = new timerContext(from, d)
  ctx.propagateCancel()
  ctx.startTimer(cause)

  return [
    ctx,
    () => {
      ctx.cancel(true, Canceled, null)
    },
  ]
}

// WithTimeout returns WithDeadline(parent, Date.now() + timeout).
export function WithTimeout(
  parent: Context,
  timeout: time.Duration,
): [Context, CancelFunc] {
  return WithDeadline(parent, time.Now().Add(timeout))
}

// WithTimeoutCause is like WithTimeout but also sets the cause.
export function WithTimeoutCause(
  parent: Context,
  timeout: time.Duration,
  cause: $.GoError,
): [Context, CancelFunc] {
  return WithDeadlineCause(parent, time.Now().Add(timeout), cause)
}

// WithValue returns a copy of parent with the value associated with key, which
// must be comparable and not nil.
export function WithValue(parent: Context, key: any, val: any): Context {
  const from = mustParent(parent)
  if (key === null) {
    $.panic('nil key')
  }
  const info =
    key.__goTypeInfo ??
    ($.isMarkedAsStructValue(key) ? key.constructor.__typeInfo : undefined)
  if (
    typeof key === 'function' ||
    (info !== undefined && !$.isTypeInfoComparable(info))
  ) {
    $.panic('key is not comparable')
  }
  return new valueContext(from, key, val)
}

// WithoutCancel returns a context that inherits values but not cancellation.
export function WithoutCancel(parent: Context): Context {
  return new withoutCancelContext(mustParent(parent))
}

// Cause returns why ctx was canceled: the cause of the cancelContext it
// derives from, or else its Err.
export function Cause(ctx: Context): $.GoError {
  const err = ctx!.Err()
  return err === null ? null : causeOf(ctx!, err)
}

// causeOf returns the cause of ctx, which was canceled with err.
function causeOf(ctx: ContextNonNil, err: $.GoError): $.GoError {
  const ancestor = ctx.Value(cancelCtxKey)
  return (ancestor instanceof cancelContext ? ancestor.getCause() : null) ?? err
}

// AfterFunc runs f in a separate goroutine after ctx is done. Stop withdraws
// the wait from the done channel, so a stopped AfterFunc on a long-lived ctx
// retains neither f nor its captures.
export function AfterFunc(ctx: Context, f: (() => void) | null): () => boolean {
  // The first of the end of ctx and a call of stop takes effect.
  let ended = false
  const run = () => {
    ended = true
    queueMicrotask(() => {
      if (f === null) {
        throw new Error('context: nil AfterFunc callback')
      }
      f()
    })
  }
  let withdraw = () => {}

  settled(ctx!.Done(), (done) => {
    // A context that can never be done never runs f.
    if (done === null || ended) {
      return
    }

    // One of another type can have an AfterFunc method of its own.
    if (hasAfterFunc(ctx!) && done.trySelectReceive(0) === undefined) {
      const stop = ctx.AfterFunc(() => {
        if (!ended) {
          run()
        }
      })
      withdraw = () => settled(stop, (stop) => stop())
      return
    }

    // The wait is claimed synchronously when ctx is done, before f runs.
    const wait = new $.SelectWait(() => {
      ended = true
    })
    void done.selectReceive(0, wait).then(run)
    withdraw = () => wait.cancel()
  })

  return () => {
    if (ended) {
      return false
    }
    ended = true
    withdraw()
    return true
  }
}
