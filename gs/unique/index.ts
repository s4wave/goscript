import * as $ from '@goscript/builtin/index.js'

// handles holds the handles made for each type argument, named by its Go type
// string, in a map with the Go equality of its values.
const handles = new Map<string, Map<unknown, Handle>>()

export class Handle<T = any> {
  private readonly value: T | undefined

  constructor(init?: Partial<{ value?: T }> | T) {
    if (init && typeof init === 'object' && 'value' in init) {
      this.value = init.value
    } else {
      this.value = init as T | undefined
    }
  }

  public Value(): T {
    return this.value as T
  }

  public clone(): Handle<T> {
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
        type: { kind: $.TypeKind.Interface, methods: [] },
      },
    ],
  )
}

// Make returns the handle of value, which is the same for equal values of a
// type and a new one for a value that is not equal to itself.
export function Make<T = any>(
  typeArgs: $.GenericTypeArgs | undefined,
  value: T,
): Handle<T> {
  const type = typeArgs?.T?.type
  const name = $.typeInfoGoString(type) ?? ''
  let made = handles.get(name)
  if (made === undefined) {
    made = $.makeMap<unknown, Handle>([], type)
    handles.set(name, made)
  }
  const [existing, found] = $.mapGet(made, value, null)
  if (found) {
    return existing
  }
  const handle = new Handle<T>({ value })
  $.mapSet(made, value, handle)
  return handle
}
