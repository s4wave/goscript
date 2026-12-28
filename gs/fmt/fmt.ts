// Handwritten TypeScript implementation of Go's fmt package
// Optimized for JavaScript runtime and simplified for common use cases

import * as $ from '@goscript/builtin/index.js'
import { writeHostStdoutText } from '@goscript/builtin/hostio.js'
import { isPromiseLike, Printer, type MaybeString } from './print.js'

// Stringer Basic interfaces.
export interface Stringer {
  String(): string
}

export interface GoStringer {
  GoString(): string
}

export interface Formatter {
  Format(f: State, verb: number): void
}

export interface State {
  Flag(c: number): boolean
  Precision(): [number, boolean]
  Width(): [number, boolean]
  Write(b: $.Bytes): [number, $.GoError | null]
}

// The fmt interfaces are registered with the runtime type system, so that
// type assertions and reflect.TypeFor know them by name.
$.registerInterfaceType('fmt.Stringer', null, [
  $.methodSignature('String', [], [$.basicType('string')]),
])
$.registerInterfaceType('fmt.GoStringer', null, [
  $.methodSignature('GoString', [], [$.basicType('string')]),
])
$.registerInterfaceType('fmt.State', null, [
  $.methodSignature('Flag', [['c', $.basicType('int')]], [$.basicType('bool')]),
  $.methodSignature('Precision', [], [$.basicType('int'), $.basicType('bool')]),
  $.methodSignature('Width', [], [$.basicType('int'), $.basicType('bool')]),
  $.methodSignature(
    'Write',
    [['b', $.sliceType($.basicType('uint8'))]],
    [$.basicType('int'), 'error'],
  ),
])
$.registerInterfaceType('fmt.Formatter', null, [
  $.methodSignature('Format', [
    ['f', 'fmt.State'],
    ['verb', $.basicType('int32')],
  ]),
])
$.registerInterfaceType('fmt.ScanState', null, [
  $.methodSignature(
    'Read',
    [['buf', $.sliceType($.basicType('uint8'))]],
    [$.basicType('int'), 'error'],
  ),
  $.methodSignature(
    'ReadRune',
    [],
    [$.basicType('int32'), $.basicType('int'), 'error'],
  ),
  $.methodSignature('SkipSpace'),
  $.methodSignature(
    'Token',
    [
      ['skipSpace', $.basicType('bool')],
      [
        'f',
        {
          kind: $.TypeKind.Function,
          params: [$.basicType('int32')],
          results: [$.basicType('bool')],
        },
      ],
    ],
    [$.sliceType($.basicType('uint8')), 'error'],
  ),
  $.methodSignature('UnreadRune', [], ['error']),
  $.methodSignature('Width', [], [$.basicType('int'), $.basicType('bool')]),
])
$.registerInterfaceType('fmt.Scanner', null, [
  $.methodSignature(
    'Scan',
    [
      ['state', 'fmt.ScanState'],
      ['verb', $.basicType('int32')],
    ],
    ['error'],
  ),
])

// Global stdout simulation for Print functions
let stdout = {
  write: (data: string) => {
    writeHostStdoutText(data)
  },
}

// Print functions.
//
// Operands may implement Error/String/Format/GoString asynchronously (a
// transpiled Go method that awaits), so every operand renders through the
// Maybe pipeline. A function returns plain values when every operand renders
// synchronously, and a Promise only when one does not: the compiler treats
// these functions as async only in a program with an async method of one of
// those names, so a synchronous call must not see a Promise.

// settle returns a promise-like result as a Promise, which callers can test
// for, and any other result as it is.
function settle<T>(value: T | PromiseLike<T>): T | Promise<T> {
  return isPromiseLike<T>(value) ? Promise.resolve(value) : value
}

// thenMaybe applies f to a result that may be a Promise.
function thenMaybe<T, R>(
  value: T | PromiseLike<T>,
  f: (value: T) => R,
): R | Promise<R> {
  return isPromiseLike<T>(value) ? Promise.resolve(value).then(f) : f(value)
}

// writeStdout writes rendered text to standard output.
function writeStdout(
  out: MaybeString,
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  return thenMaybe(out, (text): [number, $.GoError | null] => {
    stdout.write(text)
    return [text.length, null]
  })
}

export function Print(
  ...a: any[]
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  return writeStdout(new Printer().print(a).finish())
}

export function Printf(
  format: string,
  ...a: any[]
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  return writeStdout(new Printer().printf(format, a).finish())
}

export function Println(
  ...a: any[]
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  return writeStdout(new Printer().println(a).finish())
}

// Sprint functions (return strings)
export function Sprint(...a: any[]): string | Promise<string> {
  return new Printer().print(a).finish()
}

export function Sprintf(format: string, ...a: any[]): string | Promise<string> {
  return new Printer().printf(format, a).finish()
}

export function Sprintln(...a: any[]): string | Promise<string> {
  return new Printer().println(a).finish()
}

// writeToWriter writes the rendered text to w. It returns a promise only
// when the text or w's Write does, so a call with sync operands and a sync
// writer returns its result directly.
function writeToWriter(
  w: any,
  out: MaybeString,
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  return settle(
    thenMaybe(
      out,
      (
        text,
      ):
        | [number, $.GoError | null]
        | PromiseLike<[number, $.GoError | null]> => {
        if (w && w.Write) {
          return w.Write($.stringToBytes(text))
        }
        return [0, $.newError('Writer does not implement Write method')]
      },
    ),
  ) as [number, $.GoError | null] | Promise<[number, $.GoError | null]>
}

// Fprint functions (write to Writer). They suspend only when an operand's
// formatting method or the Writer's Write does.
export function Fprint(
  w: any,
  ...a: any[]
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  // Same spacing as Print
  return writeToWriter(w, new Printer().print(a).finish())
}

export function Fprintf(
  w: any,
  format: string,
  ...a: any[]
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  return writeToWriter(w, new Printer().printf(format, a).finish())
}

export function Fprintln(
  w: any,
  ...a: any[]
): [number, $.GoError | null] | Promise<[number, $.GoError | null]> {
  // Same behavior as Println
  return writeToWriter(w, new Printer().println(a).finish())
}

// Append functions (append to byte slice)
export function Append(b: $.Bytes, ...a: any[]): $.Bytes | Promise<$.Bytes> {
  return thenMaybe(new Printer().print(a).finish(), (result) =>
    appendText(b, result),
  )
}

export function Appendf(
  b: $.Bytes,
  format: string,
  ...a: any[]
): $.Bytes | Promise<$.Bytes> {
  return thenMaybe(new Printer().printf(format, a).finish(), (result) =>
    appendText(b, result),
  )
}

export function Appendln(b: $.Bytes, ...a: any[]): $.Bytes | Promise<$.Bytes> {
  return thenMaybe(new Printer().println(a).finish(), (result) =>
    appendText(b, result),
  )
}

function appendText(b: $.Bytes, result: string): $.Bytes {
  const encoded = $.stringToBytes(result)
  const base = $.bytesToUint8Array(b)
  const newArray = new Uint8Array(base.length + encoded.length)
  newArray.set(base)
  newArray.set(encoded, base.length)
  return newArray
}

// Errorf returns an error with the formatted text, which wraps the operands of
// %w verbs. It is synchronous, so the Error method of the error is async
// instead if a method of an operand was.
export function Errorf(format: string, ...a: any[]): any {
  const p = new Printer(true).printf(format, a)
  const text = p.finish() as string
  const wrapped = p.wrappedErrors(a)
  if (p.wrapsMany()) {
    return new WrapErrors(text, $.arrayToSlice(wrapped))
  }
  return wrapped.length === 1 ?
      new WrapError(text, wrapped[0])
    : $.newError(text)
}

// WrapError is the error of an Errorf with one %w.
class WrapError {
  constructor(
    public readonly msg: string,
    public readonly err: $.GoError,
  ) {}

  public Error(): string {
    return this.msg
  }

  public Unwrap(): $.GoError {
    return this.err
  }
}

// WrapErrors is the error of an Errorf with more than one %w.
class WrapErrors {
  constructor(
    public readonly msg: string,
    public readonly errs: $.Slice<$.GoError>,
  ) {}

  public Error(): string {
    return this.msg
  }

  public Unwrap(): $.Slice<$.GoError> {
    return this.errs
  }
}

$.withUnwrapSignature(WrapError.prototype.Unwrap, false)
$.withUnwrapSignature(WrapErrors.prototype.Unwrap, true)

const unexported = { pkgPath: 'fmt' }
const msgField = $.structField(
  'msg',
  $.basicType('string'),
  [0],
  0,
  false,
  unexported,
)
$.registerErrorType(
  'fmt.wrapError',
  WrapError,
  [msgField, $.structField('err', 'error', [1], 16, false, unexported)],
  [$.methodSignature('Unwrap', [], ['error'], true)],
)
$.registerErrorType(
  'fmt.wrapErrors',
  WrapErrors,
  [
    msgField,
    $.structField('errs', $.sliceType('error'), [1], 16, false, unexported),
  ],
  [$.methodSignature('Unwrap', [], [$.sliceType('error')], true)],
)

// FormatString - simplified implementation.
export function FormatString(state: State, verb: number): string {
  let result = '%'

  // Add flags
  if (state.Flag(32)) result += ' ' // space
  if (state.Flag(43)) result += '+' // plus
  if (state.Flag(45)) result += '-' // minus
  if (state.Flag(35)) result += '#' // hash
  if (state.Flag(48)) result += '0' // zero

  // Add width
  const [width, hasWidth] = state.Width()
  if (hasWidth) {
    result += width.toString()
  }

  // Add precision
  const [precision, hasPrecision] = state.Precision()
  if (hasPrecision) {
    result += '.' + precision.toString()
  }

  // Add verb
  result += String.fromCharCode(verb)

  return result
}

// The scanning functions read from standard input through the host, which
// this runtime does not give the package. The string scans of scan.ts are
// the ones a program uses.
export function Scan(..._a: any[]): [number, $.GoError | null] {
  return [0, $.newError('Scan not implemented')]
}

export function Scanf(
  _format: string,
  ..._a: any[]
): [number, $.GoError | null] {
  return [0, $.newError('Scanf not implemented')]
}

export function Scanln(..._a: any[]): [number, $.GoError | null] {
  return [0, $.newError('Scanln not implemented')]
}

export function Fscan(_r: any, ..._a: any[]): [number, $.GoError | null] {
  return [0, $.newError('Fscan not implemented')]
}

export function Fscanf(
  _r: any,
  _format: string,
  ..._a: any[]
): [number, $.GoError | null] {
  return [0, $.newError('Fscanf not implemented')]
}

export function Fscanln(_r: any, ..._a: any[]): [number, $.GoError | null] {
  return [0, $.newError('Fscanln not implemented')]
}

export { Sscan, Sscanln, Sscanf } from './scan.js'

// Scanner and ScanState are the interfaces a scanned value implements and
// reads, registered above so that reflect knows them by name.
export interface Scanner {
  Scan(state: ScanState, verb: number): $.GoError | null
}

export interface ScanState {
  ReadRune(): [number, number, $.GoError | null]
  UnreadRune(): $.GoError | null
  SkipSpace(): void
  Token(
    skipSpace: boolean,
    f: (r: number) => boolean,
  ): [Uint8Array, $.GoError | null]
  Width(): [number, boolean]
  Read(buf: $.Bytes): [number, $.GoError | null]
}
