// Bubble is the group of goroutines that one synctest.Test call runs on its
// own clock. The testing/synctest package implements it.
export interface Bubble {
  // elapsed is the time in nanoseconds since the bubble started.
  readonly elapsed: bigint
  // start counts a new goroutine and returns the function that ends it.
  start(): () => void
  // park counts the current goroutine as durably blocked until operation settles.
  park<T>(operation: Promise<T>): Promise<T>
  // timer calls fire once delay has passed and returns a function that cancels
  // it. The clock does not advance for a timer while ready returns false.
  timer(delay: bigint, fire: () => void, ready?: () => boolean): () => void
  // wait resolves once every other goroutine is durably blocked.
  wait(): Promise<void>
}

// BubbleContext finds the bubble of the running goroutine across awaits, as
// AsyncLocalStorage does. A process-wide bubble would count unrelated promises
// and move time for unrelated tests.
export interface BubbleContext {
  getStore(): Bubble | undefined
  run<T>(bubble: Bubble, f: () => T): T
}

// bubblesInstalled is false in a program that never calls synctest.Test, whose
// channel operations skip the bubble checks.
export let bubblesInstalled = false

let context: BubbleContext | undefined

// installBubbleContext makes store the source of the current bubble.
export function installBubbleContext(store: BubbleContext): void {
  context = store
  bubblesInstalled = true
}

// currentBubble returns the bubble of the running goroutine, if it has one.
export function currentBubble(): Bubble | undefined {
  return context?.getStore()
}

// owners holds the bubble of each channel, timer and wait group made in one. It
// is not a property of them, which reflection would see and a copy would keep.
let owners: WeakMap<object, Bubble> | undefined

// associateBubble makes resource belong to the current bubble, if there is one.
export function associateBubble(resource: object): void {
  const owner = currentBubble()
  if (owner !== undefined) {
    owners ??= new WeakMap()
    owners.set(resource, owner)
  }
}

// bubbleOf returns the bubble that resource belongs to, if any.
export function bubbleOf(resource: object): Bubble | undefined {
  return owners?.get(resource)
}

// releaseBubble removes resource from its bubble.
export function releaseBubble(resource: object): void {
  owners?.delete(resource)
}
