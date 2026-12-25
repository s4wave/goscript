// Handwritten TypeScript implementation of Go's fmt package
// Optimized for JavaScript runtime and simplified for common use cases

import * as $ from '@goscript/builtin/index.js'
import { writeHostStdoutText } from '@goscript/builtin/hostio.js'
import { Quote } from '@goscript/strconv/index.js'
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

// Scanning functions - stubbed for now.
export function Scan(..._a: any[]): [number, $.GoError | null] {
  // TODO: Implement scanning from stdin
  return [0, $.newError('Scan not implemented')]
}

export function Scanf(
  _format: string,
  ..._a: any[]
): [number, $.GoError | null] {
  // TODO: Implement formatted scanning from stdin
  return [0, $.newError('Scanf not implemented')]
}

export function Scanln(..._a: any[]): [number, $.GoError | null] {
  // TODO: Implement line scanning from stdin
  return [0, $.newError('Scanln not implemented')]
}

export function Sscan(str: string, ...a: any[]): [number, $.GoError | null] {
  const sc = new stringScanner(str)
  let n = 0
  for (const target of a) {
    sc.skipSpace(true)
    const err = sc.scanOne(target, 'v', 0, true)
    if (err !== null) {
      return [n, err]
    }
    n++
  }
  return [n, null]
}

export function Sscanf(
  str: string,
  format: string,
  ...a: any[]
): [number, $.GoError | null] {
  const sc = new stringScanner(str)
  let n = 0
  let arg = 0
  for (let i = 0; i < format.length; ) {
    const ch = format[i]
    if (ch !== '%') {
      if (isScanSpace(ch)) {
        // A run of spaces in the format matches zero or more spaces in the
        // input, and a newline in the format must match one in the input.
        let newlines = 0
        while (i < format.length && isScanSpace(format[i])) {
          if (format[i] === '\n') newlines++
          i++
        }
        sc.skipSpace(false)
        for (; newlines > 0; newlines--) {
          if (sc.peek() !== '\n') {
            return [n, $.newError('newline in format does not match input')]
          }
          sc.pos++
          sc.skipSpace(false)
        }
        continue
      }
      if (sc.peek() !== ch) {
        return [n, $.newError('input does not match format')]
      }
      sc.pos++
      i++
      continue
    }
    i++
    let width = 0
    while (i < format.length && format[i] >= '0' && format[i] <= '9') {
      width = width * 10 + (format.charCodeAt(i) - 48)
      i++
    }
    const verb = format[i++]
    if (verb === undefined) {
      return [n, $.newError('too few operands for format')]
    }
    if (verb === '%') {
      sc.skipSpace(false)
      if (sc.peek() !== '%') {
        return [n, $.newError('missing literal %')]
      }
      sc.pos++
      continue
    }
    if (arg >= a.length) {
      return [n, $.newError(`too few operands for format '%${verb}'`)]
    }
    if (verb !== 'c') {
      sc.skipSpace(false)
    }
    const err = sc.scanOne(a[arg++], verb, width, false)
    if (err !== null) {
      return [n, err]
    }
    n++
  }
  if (arg < a.length) {
    return [n, $.newError('too many operands')]
  }
  return [n, null]
}

function isScanSpace(ch: string | undefined): boolean {
  return ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n'
}

// scanIntKinds maps the integer kinds to their bit sizes and signedness.
const scanIntKinds: Record<string, [number, boolean]> = {
  int: [64, true],
  int8: [8, true],
  int16: [16, true],
  int32: [32, true],
  rune: [32, true],
  int64: [64, true],
  uint: [64, false],
  uint8: [8, false],
  byte: [8, false],
  uint16: [16, false],
  uint32: [32, false],
  uint64: [64, false],
  uintptr: [64, false],
}

// stringScanner scans values from a string, as for Sscan and Sscanf.
class stringScanner {
  public pos = 0

  constructor(private readonly str: string) {}

  peek(): string | undefined {
    return this.str[this.pos]
  }

  // skipSpace skips spaces, and newlines too when newlines is true.
  skipSpace(newlines: boolean): void {
    while (this.pos < this.str.length) {
      const ch = this.str[this.pos]
      if (ch === '\n' && !newlines) {
        return
      }
      if (!isScanSpace(ch)) {
        return
      }
      this.pos++
    }
  }

  // token returns the longest prefix of at most width characters (or of any
  // length when width is 0) whose characters satisfy accept.
  token(width: number, accept: (ch: string, index: number) => boolean): string {
    const start = this.pos
    while (
      this.pos < this.str.length &&
      (width === 0 || this.pos - start < width) &&
      accept(this.str[this.pos], this.pos - start)
    ) {
      this.pos++
    }
    return this.str.slice(start, this.pos)
  }

  // scanOne scans a value for the verb into target, which is a pointer.
  scanOne(
    target: any,
    verb: string,
    width: number,
    newlineIsSpace: boolean,
  ): $.GoError | null {
    const dest = scanDestination(target)
    if (dest === null) {
      return $.newError("can't scan type: not a pointer")
    }
    if (this.pos >= this.str.length) {
      return $.newError('unexpected EOF')
    }
    if (!newlineIsSpace && this.peek() === '\n' && verb !== 'c') {
      return $.newError('unexpected newline')
    }
    const kind = dest.kind
    if (kind !== undefined && kind in scanIntKinds) {
      return this.scanInt(dest.ref, verb, width, scanIntKinds[kind])
    }
    if (kind === 'float32' || kind === 'float64') {
      const tok = this.token(
        width,
        (ch, i) =>
          /[0-9.eEpP_xX]/.test(ch) ||
          ((ch === '+' || ch === '-') &&
            (i === 0 || /[eEpP]/.test(this.str[this.pos - 1]))),
      )
      const value = Number(tok.replace(/_/g, ''))
      if (tok === '' || Number.isNaN(value)) {
        return $.newError(
          'strconv.ParseFloat: parsing ' + Quote(tok) + ': invalid syntax',
        )
      }
      dest.ref.value = kind === 'float32' ? Math.fround(value) : value
      return null
    }
    if (kind === 'bool') {
      const tok = this.token(width, (ch) => /[a-zA-Z0-9]/.test(ch))
      const value =
        /^(1|t|T|true|TRUE|True)$/.test(tok) ? true
        : /^(0|f|F|false|FALSE|False)$/.test(tok) ? false
        : undefined
      if (value === undefined) {
        return $.newError('syntax error scanning boolean')
      }
      dest.ref.value = value
      return null
    }
    if (kind === 'string') {
      const tok =
        verb === 'c' ?
          this.token(1, () => true)
        : this.token(width, (ch) => !isScanSpace(ch))
      dest.ref.value = tok
      return null
    }
    return $.newError(`can't scan type: ${dest.typeName}`)
  }

  scanInt(
    ref: $.VarRef<any>,
    verb: string,
    width: number,
    [bits, signed]: [number, boolean],
  ): $.GoError | null {
    if (verb === 'c') {
      // %c reads one rune, of one to four bytes.
      const [r, size] = $.decodeRuneInString(this.str, this.pos)
      this.pos += size
      ref.value = bits === 64 && !isNumberBacked(ref) ? BigInt(r) : r
      return null
    }
    let base =
      verb === 'x' || verb === 'X' ? 16
      : verb === 'o' ? 8
      : verb === 'b' ? 2
      : 10
    const start = this.pos
    let sign = ''
    if (this.peek() === '+' || this.peek() === '-') {
      sign = this.str[this.pos++]
    }
    if (verb === 'v' && this.peek() === '0') {
      const prefix = this.str[this.pos + 1]?.toLowerCase()
      if (prefix === 'x' || prefix === 'b' || prefix === 'o') {
        base =
          prefix === 'x' ? 16
          : prefix === 'b' ? 2
          : 8
        this.pos += 2
      }
    }
    const remaining = width === 0 ? 0 : Math.max(width - (this.pos - start), 0)
    if (width !== 0 && remaining === 0) {
      return $.newError('expected integer')
    }
    const digits = this.token(remaining, (ch) => {
      const d = parseInt(ch, 36)
      return ch !== '_' && !Number.isNaN(d) && d < base
    })
    if (digits === '') {
      this.pos = start
      return $.newError('expected integer')
    }
    let value: bigint
    try {
      value = BigInt(
        (base === 16 ? '0x'
        : base === 8 ? '0o'
        : base === 2 ? '0b'
        : '') + digits,
      )
    } catch {
      return $.newError('expected integer')
    }
    if (sign === '-') {
      if (!signed) {
        return $.newError('expected integer')
      }
      value = -value
    }
    const limit = 1n << BigInt(signed ? bits - 1 : bits)
    if (
      (signed && (value >= limit || value < -limit)) ||
      (!signed && value >= limit)
    ) {
      return $.newError(
        'integer overflow on token ' + this.str.slice(start, this.pos),
      )
    }
    ref.value = bits === 64 && !isNumberBacked(ref) ? value : Number(value)
    return null
  }
}

// isNumberBacked reports whether the 64-bit integer variable ref holds a
// number, as int and uint do, rather than a bigint.
function isNumberBacked(ref: $.VarRef<any>): boolean {
  return typeof ref.value === 'number'
}

// scanDestination returns the variable that a scan argument points to and
// the name of its basic type, when known.
function scanDestination(
  target: any,
): { ref: $.VarRef<any>; kind: string | undefined; typeName: string } | null {
  const ref =
    $.isVarRef(target) ? target
    : (
      target != null &&
      typeof target === 'object' &&
      $.isVarRef(target.__goValue)
    ) ?
      target.__goValue
    : null
  if (ref == null) {
    return null
  }
  const typeName: string = target.__goType ?? ''
  const info = target.__goTypeInfo
  const elem = info && typeof info === 'object' ? info.elemType : undefined
  let kind: string | undefined =
    elem && typeof elem === 'object' && elem.kind === $.TypeKind.Basic ?
      elem.name
    : undefined
  if (kind === undefined && typeName.startsWith('*')) {
    const name = typeName.slice(1)
    if (name in scanIntKinds || /^(float32|float64|bool|string)$/.test(name)) {
      kind = name
    }
  }
  if (kind === undefined) {
    // Infer the kind from the current value of the variable.
    switch (typeof ref.value) {
      case 'number':
        kind = Number.isInteger(ref.value) ? 'int' : 'float64'
        break
      case 'bigint':
        kind = 'int64'
        break
      case 'string':
        kind = 'string'
        break
      case 'boolean':
        kind = 'bool'
        break
    }
  }
  return { ref, kind, typeName }
}

export function Sscanln(str: string, ...a: any[]): [number, $.GoError | null] {
  const sc = new stringScanner(str)
  let n = 0
  for (const target of a) {
    sc.skipSpace(false)
    const err = sc.scanOne(target, 'v', 0, false)
    if (err !== null) {
      return [n, err]
    }
    n++
  }
  sc.skipSpace(false)
  if (sc.pos < str.length && sc.peek() !== '\n') {
    return [n, $.newError('expected newline')]
  }
  return [n, null]
}

export function Fscan(_r: any, ..._a: any[]): [number, $.GoError | null] {
  // TODO: Implement scanning from Reader
  return [0, $.newError('Fscan not implemented')]
}

export function Fscanf(
  _r: any,
  _format: string,
  ..._a: any[]
): [number, $.GoError | null] {
  // TODO: Implement formatted scanning from Reader
  return [0, $.newError('Fscanf not implemented')]
}

export function Fscanln(_r: any, ..._a: any[]): [number, $.GoError | null] {
  // TODO: Implement line scanning from Reader
  return [0, $.newError('Fscanln not implemented')]
}

// Scanner and ScanState interfaces - stubbed.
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
