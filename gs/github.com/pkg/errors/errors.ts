import * as $ from '@goscript/builtin/index.js'

import * as fmt from '@goscript/fmt/index.js'

import type { StackTrace } from './stack.js'

// Text is an error message. fmt.Sprintf returns a Promise only when an
// operand's Error, String, Format or GoString method is async, so a message is
// a string unless such an operand formatted it.
type Text = string | PromiseLike<string>

// annotate joins msg to the cause text inner as "msg: inner", resolving
// whichever of the two is async.
function annotate(msg: Text, inner: Text): Text {
  if (typeof msg === 'string' && typeof inner === 'string') {
    return msg + ': ' + inner
  }
  return Promise.all([msg, inner]).then(([m, i]) => m + ': ' + i)
}

// New returns an error with the supplied message.
// JavaScript errors do not expose Go program-counter stacks.
export function New(message: string): $.GoError {
  return new fundamental({ msg: message })
}

// Errorf formats according to a format specifier and returns the string
// as a value that satisfies error.
// JavaScript errors do not expose Go program-counter stacks.
export function Errorf(format: string, ...args: any[]): $.GoError {
  return new fundamental({
    msg: fmt.Sprintf(format, ...args),
  })
}

class fundamental {
  declare public msg: Text

  constructor(init?: Partial<{ msg?: Text }>) {
    this.msg = init?.msg ?? ''
  }

  public clone(): fundamental {
    const cloned = new fundamental()
    cloned.msg = this.msg
    return cloned
  }

  public Error(): Text {
    return this.msg
  }

  // StackTrace returns nil because Go program counters are unavailable.
  public StackTrace(): StackTrace {
    return null
  }

  static __typeInfo = $.registerStructType(
    'errors.fundamental',
    new fundamental(),
    [
      {
        name: 'Error',
        args: [],
        returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
      },
    ],
    fundamental,
    [
      {
        name: 'msg',
        key: 'msg',
        type: { kind: $.TypeKind.Basic, name: 'string' },
      },
    ],
  )
}

// WithStack wraps err while retaining its cause and message.
// Go program-counter stacks are unavailable in the JavaScript target.
// If err is nil, WithStack returns nil.
export function WithStack(err: $.GoError): $.GoError {
  if (err == null) {
    return null
  }
  return new withStack({ error: err })
}

class withStack {
  declare public error: $.GoError

  constructor(init?: Partial<{ error?: $.GoError }>) {
    this.error = init?.error ?? null
  }

  public clone(): withStack {
    const cloned = new withStack()
    cloned.error = this.error
    return cloned
  }

  public Cause(): $.GoError {
    return this.error
  }

  // Unwrap returns the next error in the chain.
  public Unwrap(): $.GoError {
    return this.error
  }

  public Error(): string | PromiseLike<string> {
    const inner = this.error?.Error()
    if (inner == null) {
      return ''
    }
    // A synchronous cause keeps the whole WithStack chain synchronous; only
    // an async transpiled Error() resolves through a Promise.
    if (typeof inner === 'string') {
      return inner
    }
    return Promise.resolve(inner)
  }

  // StackTrace returns nil because Go program counters are unavailable.
  public StackTrace(): StackTrace {
    return null
  }

  static __typeInfo = $.registerStructType(
    'errors.withStack',
    new withStack(),
    [
      {
        name: 'Cause',
        args: [],
        returns: [
          {
            type: {
              kind: $.TypeKind.Interface,
              name: 'GoError',
              methods: [
                {
                  name: 'Error',
                  args: [],
                  returns: [
                    { type: { kind: $.TypeKind.Basic, name: 'string' } },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        name: 'Unwrap',
        args: [],
        returns: [
          {
            type: {
              kind: $.TypeKind.Interface,
              name: 'GoError',
              methods: [
                {
                  name: 'Error',
                  args: [],
                  returns: [
                    { type: { kind: $.TypeKind.Basic, name: 'string' } },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    withStack,
    [
      {
        name: 'error',
        key: 'error',
        type: {
          kind: $.TypeKind.Interface,
          name: 'GoError',
          methods: [
            {
              name: 'Error',
              args: [],
              returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
            },
          ],
        },
      },
    ],
  )
}

// Wrap annotates err with the supplied message and retains its cause.
// If err is nil, Wrap returns nil.
export function Wrap(err: $.GoError, message: string): $.GoError {
  if (err == null) {
    return null
  }
  const wrappedErr = new withMessage({ cause: err, msg: message })
  return new withStack({ error: wrappedErr })
}

// Wrapf annotates err with a formatted message and retains its cause.
// If err is nil, Wrapf returns nil.
export function Wrapf(
  err: $.GoError,
  format: string,
  ...args: any[]
): $.GoError {
  if (err == null) {
    return null
  }
  const wrappedErr = new withMessage({
    cause: err,
    msg: fmt.Sprintf(format, ...args),
  })
  return new withStack({ error: wrappedErr })
}

// WithMessage annotates err with a new message.
// If err is nil, WithMessage returns nil.
export function WithMessage(err: $.GoError, message: string): $.GoError {
  if (err == null) {
    return null
  }
  return new withMessage({ cause: err, msg: message })
}

// WithMessagef annotates err with the format specifier.
// If err is nil, WithMessagef returns nil.
export function WithMessagef(
  err: $.GoError,
  format: string,
  ...args: any[]
): $.GoError {
  if (err == null) {
    return null
  }
  return new withMessage({ cause: err, msg: fmt.Sprintf(format, ...args) })
}

class withMessage {
  declare public cause: $.GoError

  declare public msg: Text

  constructor(init?: Partial<{ cause?: $.GoError; msg?: Text }>) {
    this.cause = init?.cause ?? null
    this.msg = init?.msg ?? ''
  }

  public clone(): withMessage {
    const cloned = new withMessage()
    cloned.cause = this.cause
    cloned.msg = this.msg
    return cloned
  }

  // Error is synchronous unless the message or the cause's Error is async.
  public Error(): Text {
    return annotate(this.msg, this.cause!.Error())
  }

  public Cause(): $.GoError {
    return this.cause
  }

  // Unwrap returns the next error in the chain.
  public Unwrap(): $.GoError {
    return this.cause
  }

  static __typeInfo = $.registerStructType(
    'errors.withMessage',
    new withMessage(),
    [
      {
        name: 'Error',
        args: [],
        returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
      },
      {
        name: 'Cause',
        args: [],
        returns: [
          {
            type: {
              kind: $.TypeKind.Interface,
              name: 'GoError',
              methods: [
                {
                  name: 'Error',
                  args: [],
                  returns: [
                    { type: { kind: $.TypeKind.Basic, name: 'string' } },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        name: 'Unwrap',
        args: [],
        returns: [
          {
            type: {
              kind: $.TypeKind.Interface,
              name: 'GoError',
              methods: [
                {
                  name: 'Error',
                  args: [],
                  returns: [
                    { type: { kind: $.TypeKind.Basic, name: 'string' } },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    withMessage,
    [
      {
        name: 'cause',
        key: 'cause',
        type: {
          kind: $.TypeKind.Interface,
          name: 'GoError',
          methods: [
            {
              name: 'Error',
              args: [],
              returns: [{ type: { kind: $.TypeKind.Basic, name: 'string' } }],
            },
          ],
        },
      },
      {
        name: 'msg',
        key: 'msg',
        type: { kind: $.TypeKind.Basic, name: 'string' },
      },
    ],
  )
}

// Cause follows Cause methods to the underlying error, or returns nil for nil.
export function Cause(err: $.GoError): $.GoError {
  type causer = null | {
    Cause(): $.GoError
  }

  $.registerInterfaceType(
    'causer',
    null, // Zero value for interface is null
    [
      {
        name: 'Cause',
        args: [],
        returns: [
          {
            type: {
              kind: $.TypeKind.Interface,
              name: 'GoError',
              methods: [
                {
                  name: 'Error',
                  args: [],
                  returns: [
                    { type: { kind: $.TypeKind.Basic, name: 'string' } },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
  )

  for (; err != null; ) {
    const { value: cause, ok } = $.typeAssert<causer>(err, 'causer')
    if (!ok) {
      break
    }
    err = cause!.Cause()
  }
  return err
}
