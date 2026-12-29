import * as $ from '@goscript/builtin/index.js'

// weakReferences holds the canonical weak reference made for each object, so
// that weak pointers made from equal pointers are equal.
const weakReferences = new WeakMap<object, WeakRef<object>>()

// Pointer is a weak pointer to a value of type T, or nil when it is zero.
//
// Only a pointer that is the struct itself, as &T{} makes, is held weakly. A
// pointer to a variable, a field or an element is an object of its own here,
// which can be collected while the variable it points to is still in use, so
// it is held strongly rather than turning nil too early.
export class Pointer<T = any> {
  private u: unknown

  constructor(init?: Partial<{ u: unknown }>) {
    this.u = init?.u ?? null
  }

  // Value returns the pointer, or nil once the value it points to is gone.
  public Value(): any {
    if (this.u instanceof WeakRef) {
      return this.u.deref() ?? null
    }
    return this.u as T | $.VarRef<T> | null
  }

  public clone(): Pointer<T> {
    return new Pointer<T>({ u: this.u })
  }

  public __goscriptAssign(source: Pointer<T>): this {
    this.u = source.u
    return this
  }

  static __typeInfo = $.registerStructType(
    'weak.Pointer',
    new Pointer(),
    [
      $.methodSignature(
        'Value',
        [],
        [$.pointerType({ kind: $.TypeKind.Interface, methods: [] })],
      ),
    ],
    Pointer,
    [
      {
        name: 'u',
        key: 'u',
        type: $.pointerType({ kind: $.TypeKind.Interface, methods: [] }),
      },
    ],
  )
}

// Make returns a weak pointer to the value that ptr points to.
export function Make<T>(
  _typeArgs: $.GenericTypeArgs | undefined,
  ptr: T | $.VarRef<T> | null,
): Pointer<T> {
  if (typeof ptr !== 'object' || ptr === null || $.isVarRef(ptr)) {
    return new Pointer<T>({ u: ptr })
  }
  let reference = weakReferences.get(ptr)
  if (reference === undefined) {
    reference = new WeakRef<object>(ptr)
    weakReferences.set(ptr, reference)
  }
  return new Pointer<T>({ u: reference })
}
