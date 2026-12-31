// The testing/synctest package supplies the clock and a host async context.
// A process-wide current test would also count unrelated promises, or move
// time for an unrelated test. Ordinary Go programs never install a context.
export interface Bubble {
  readonly elapsed: bigint
  start(): () => void
  park<T>(operation: Promise<T>): Promise<T>
  timer(delay: bigint, fire: () => void, ready?: () => boolean): () => void
  wait(): Promise<void>
}

export interface BubbleContext {
  getStore(): Bubble | undefined
  run<T>(bubble: Bubble, f: () => T): T
}

let context: BubbleContext | undefined

export function installBubbleContext(store: BubbleContext): void {
  context = store
}

export function currentBubble(): Bubble | undefined {
  return context?.getStore()
}

// Associations must not be visible to reflection or copied by value.
let owners: WeakMap<object, Bubble> | undefined

export function associateBubble(resource: object): void {
  const owner = currentBubble()
  if (owner !== undefined) {
    owners ??= new WeakMap()
    owners.set(resource, owner)
  }
}

export function bubbleOf(resource: object): Bubble | undefined {
  return owners?.get(resource)
}

export function releaseBubble(resource: object): void {
  owners?.delete(resource)
}
