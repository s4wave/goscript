import * as $ from '@goscript/builtin/index.js'

// handles holds the canonical pointer made for each value of each type
// argument, named by its Go type string, in a map with the Go equality of its
// values.
const handles = new Map<string, Map<unknown, $.VarRef<unknown>>>()

// Handle is a struct with a pointer to the canonical value, as in Go. Its
// copies share that pointer, so that they are equal, and assigning to one of
// them changes no other.
export class Handle<T = any> {
  private value: $.VarRef<T> | null

  constructor(init?: Partial<{ value: $.VarRef<T> | null }>) {
    this.value = init?.value ?? null
  }

  public Value(): T {
    return ownCopy($.pointerValue<T>(this.value))
  }

  public clone(): Handle<T> {
    return new Handle<T>({ value: this.value })
  }

  public __goscriptAssign(source: Handle<T>): this {
    this.value = source.value
    return this
  }

  static __typeInfo = $.registerStructType(
    'unique.Handle',
    new Handle(),
    [
      $.methodSignature(
        'Value',
        [],
        [{ kind: $.TypeKind.Interface, methods: [] }],
      ),
    ],
    Handle,
    [
      {
        name: 'value',
        key: 'value',
        type: $.pointerType({ kind: $.TypeKind.Interface, methods: [] }),
      },
    ],
  )
}

// ownCopy copies a value. What an interface holds never changes, and stays as
// it is, with its type.
function ownCopy<T>(value: T): T {
  const type = (value as { __goType?: unknown } | null)?.__goType
  return typeof type === 'string' && !type.startsWith('*') ?
      value
    : $.copyElement(value)
}

// Make returns the handle of value. The handles of equal values are equal.
export function Make<T>(
  typeArgs: $.GenericTypeArgs | undefined,
  value: T,
): Handle<T> {
  const type = typeArgs?.T?.type
  const name = $.typeInfoGoString(type) ?? ''
  let made = handles.get(name)
  if (made === undefined) {
    made = $.makeMap<unknown, $.VarRef<unknown>>([], type)
    handles.set(name, made)
  }
  let [pointer, found] = $.mapGet(made, value, null)
  if (!found) {
    const own = ownCopy(value)
    pointer = $.varRef<unknown>(own)
    $.mapSet(made, own, pointer)
  }
  return new Handle<T>({ value: pointer as $.VarRef<T> })
}
