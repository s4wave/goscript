import {
  basicType,
  methodSignature,
  pointerType,
  registerStructType,
  structField,
  type MethodSignature,
  type StructFieldInfo,
} from '../type/type-registry.js'

/**
 * GoError Represents the Go error type (interface).
 *
 * Error may be async: a Go Error() method that awaits transpiles to an async
 * method, so callers must await the result before using it as a string.
 */
export type GoError = {
  Error(): string | PromiseLike<string>
} | null

// registerErrorType registers the class ctor as the struct type name, a
// pointer to which is an error, and makes an instance the pointer that it is
// in Go wherever an interface holds it. The methods besides Error are given.
export function registerErrorType(
  name: string,
  ctor: new (...args: any[]) => Exclude<GoError, null>,
  fields: StructFieldInfo[],
  methods: MethodSignature[] = [],
): void {
  const error = methodSignature('Error', [], [basicType('string')], true)
  registerStructType(name, undefined, [error, ...methods], ctor, fields)
  Object.defineProperties(ctor.prototype, {
    __goType: { value: '*' + name, writable: true },
    __goTypeInfo: { value: pointerType(name), writable: true },
    clone: {
      value(this: object) {
        return Object.assign(Object.create(ctor.prototype), this)
      },
    },
  })
}

// ErrorString is the errorString of Go's errors package.
class ErrorString {
  constructor(public readonly s: string) {}

  public Error(): string {
    return this.s
  }
}

registerErrorType('errors.errorString', ErrorString, [
  structField('s', basicType('string'), [0], 0, false, { pkgPath: 'errors' }),
])

// newError creates a new Go error with the given message.
export function newError(text: string): GoError {
  return new ErrorString(text)
}

// toGoError converts a JavaScript Error to a Go error
// if the error is already a Go error, it returns it unchanged.
export function toGoError(err: Error): GoError {
  if ('Error' in err) {
    return err as GoError
  }
  return {
    JsError: err,
    Error: () => err.message,
  } as GoError
}
