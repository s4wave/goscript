import * as $ from '@goscript/builtin/index.js'
import {
  Array,
  Bool,
  Chan,
  Complex128,
  Complex64,
  Float32,
  Float64,
  Func,
  Int,
  Int64,
  Interface,
  Map as MapKind,
  Ptr,
  Slice,
  String as StringKind,
  Struct,
  StructType,
  TypeOf,
  Uint8,
  Uintptr,
  UnsafePointer,
  Value,
  ValueOf,
  type ReflectValue,
  type Type,
} from '@goscript/reflect/type.js'
import {
  CanBackquote,
  FormatFloat,
  IsPrint,
  Quote,
  QuoteRune,
  QuoteRuneToASCII,
  QuoteToASCII,
} from '@goscript/strconv/index.js'
import {
  MaxRune,
  RuneCountInString,
  RuneError,
} from '@goscript/unicode/utf8/index.js'

// This file is a port of Go's fmt/print.go and fmt/format.go. Go text is a
// string of one character per byte, as elsewhere in the runtime.

// MaybeString is formatted text, or a promise of it when a method of an
// operand is async.
export type MaybeString = string | PromiseLike<string>

// isPromiseLike reports whether an async method or writer returned value.
export function isPromiseLike<T = unknown>(
  value: unknown,
): value is PromiseLike<T> {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as { then?: unknown }).then === 'function'
  )
}

// Flags are the flags, width and precision of a verb.
class Flags {
  public wid = 0
  public prec = 0
  public widPresent = false
  public precPresent = false
  public minus = false
  public plus = false
  public sharp = false
  public space = false
  public zero = false
  // plusV and sharpV are set in place of plus and sharp for %+v and %#v.
  public plusV = false
  public sharpV = false
}

// Operand describes the operand that a verb formats, for the message that
// reports a verb it does not have.
interface Operand {
  value: ReflectValue
  type: Type
}

// Printer formats operands into text. It is also the State of a Formatter.
export class Printer {
  // buf is the text since the last async part.
  private buf = ''
  // parts holds the text and promises of text before buf, once a method of an
  // operand was async.
  private parts: MaybeString[] | null = null
  private f = new Flags()
  // erroring is set while printing an operand that has no such verb, which
  // must not call its methods, and panicking while printing a panic.
  private erroring = false
  private panicking = false
  private reordered = false
  // wrapped holds the indexes of the operands of %w, for Errorf.
  private wrapped: number[] = []

  constructor(private readonly wrapErrs = false) {}

  // finish returns the text, or a promise of it if a method was async.
  public finish(): string | Promise<string> {
    if (this.parts === null) {
      return this.buf
    }
    return Promise.all([...this.parts, this.buf]).then((parts) =>
      parts.join(''),
    )
  }

  // wrappedErrors returns the errors that %w verbs formatted, in the order of
  // the operands if the format reordered them.
  public wrappedErrors(args: any[]): Exclude<$.GoError, null>[] {
    if (this.reordered) {
      this.wrapped.sort((a, b) => a - b)
    }
    return this.wrapped
      .filter((n, i) => i === 0 || this.wrapped[i - 1] !== n)
      .map((n) => args[n])
      .filter((arg) => receiverOf(arg, 'Error') !== undefined)
  }

  // wrapsMany reports whether the format has more than one %w verb.
  public wrapsMany(): boolean {
    return this.wrapped.length > 1
  }

  public Width(): [number, boolean] {
    return [this.f.wid, this.f.widPresent]
  }

  public Precision(): [number, boolean] {
    return [this.f.prec, this.f.precPresent]
  }

  public Flag(c: number): boolean {
    switch (String.fromCharCode(c)) {
      case '-':
        return this.f.minus
      case '+':
        return this.f.plus || this.f.plusV
      case '#':
        return this.f.sharp || this.f.sharpV
      case ' ':
        return this.f.space
      case '0':
        return this.f.zero
    }
    return false
  }

  public Write(b: $.Bytes): [number, $.GoError] {
    return this.WriteString($.bytesToString(b))
  }

  public WriteString(s: string): [number, $.GoError] {
    this.buf += s
    return [s.length, null]
  }

  // append adds text that may be a promise.
  private append(text: MaybeString): void {
    if (typeof text === 'string') {
      this.buf += text
      return
    }
    this.parts ??= []
    this.parts.push(this.buf, text)
    this.buf = ''
  }

  // fork returns a printer with the state of this one and no text.
  private fork(): Printer {
    const p = new Printer(this.wrapErrs)
    Object.assign(p.f, this.f)
    p.panicking = this.panicking
    return p
  }

  private padding(n: number): string {
    return n <= 0 ? '' : (this.f.zero && !this.f.minus ? '0' : ' ').repeat(n)
  }

  // pad appends s, padded to the width on the side that the flags ask for.
  private pad(s: string): void {
    if (this.f.widPresent) {
      const padding = this.padding(this.f.wid - RuneCountInString(s))
      s = this.f.minus ? s + padding : padding + s
    }
    this.buf += s
  }

  // padSpaces appends s padded with spaces whatever the flags.
  private padSpaces(s: string): void {
    const zero = this.f.zero
    this.f.zero = false
    this.pad(s)
    this.f.zero = zero
  }

  // fmtUnicode formats v as U+0078, or with # as U+0078 'x'.
  private fmtUnicode(v: number | bigint): void {
    const prec = this.f.precPresent ? Math.max(this.f.prec, 4) : 4
    let s = 'U+' + v.toString(16).toUpperCase().padStart(prec, '0')
    if (this.f.sharp && v <= MaxRune && IsPrint(Number(v))) {
      s += " '" + $.runeToString(v) + "'"
    }
    this.padSpaces(s)
  }

  private fmtDigits(v: number | bigint, base: number, verb: string): void {
    // A precision of 0 prints nothing for 0.
    const f = this.f
    if (f.precPresent && f.prec === 0 && !v) {
      this.padSpaces('')
      return
    }

    // The precision, or the width with the 0 flag, asks for leading zeros.
    const negative = v < 0
    let s = v.toString(base)
    if (negative) {
      s = s.slice(1)
    }
    if (verb === 'X') {
      s = s.toUpperCase()
    }
    if (f.precPresent) {
      s = s.padStart(f.prec, '0')
    } else if (f.zero && !f.minus && f.widPresent) {
      s = s.padStart(f.wid - (negative || f.plus || f.space ? 1 : 0), '0')
    }

    // Prefix the base and the sign.
    if (f.sharp) {
      if (base === 2) {
        s = '0b' + s
      } else if (base === 8 && s[0] !== '0') {
        s = '0' + s
      } else if (base === 16) {
        s = (verb === 'X' ? '0X' : '0x') + s
      }
    }
    if (verb === 'O') {
      s = '0o' + s
    }
    if (negative) {
      s = '-' + s
    } else if (f.plus) {
      s = '+' + s
    } else if (f.space) {
      s = ' ' + s
    }
    this.padSpaces(s)
  }

  // truncate returns the first runes of s, as many as the precision.
  private truncate(s: string): string {
    if (!this.f.precPresent) {
      return s
    }
    let end = 0
    for (let n = this.f.prec; n > 0 && end < s.length; n--) {
      end += $.decodeRuneInString(s, end)[1]
    }
    return s.slice(0, end)
  }

  // fmtHex formats the bytes of s as hexadecimal digits.
  private fmtHex(s: string, upper: boolean): void {
    const f = this.f
    const length = f.precPresent && f.prec < s.length ? f.prec : s.length
    const bytes: string[] = []
    for (let i = 0; i < length; i++) {
      bytes.push(s.charCodeAt(i).toString(16).padStart(2, '0'))
    }
    const prefix = f.sharp && length > 0 ? '0x' : ''
    const text = prefix + bytes.join(f.space ? ' ' + prefix : '')
    this.pad(upper ? text.toUpperCase() : text)
  }

  private fmtQ(s: string): void {
    s = this.truncate(s)
    if (this.f.sharp && CanBackquote(s)) {
      this.pad('`' + s + '`')
    } else {
      this.pad(this.f.plus ? QuoteToASCII(s) : Quote(s))
    }
  }

  // fmtFloatVerb formats v with the verb of strconv.FormatFloat.
  private fmtFloatVerb(
    v: number,
    size: number,
    verb: string,
    prec: number,
  ): void {
    // Split the sign, which is a space for + with the space flag.
    const f = this.f
    if (f.precPresent) {
      prec = f.prec
    }
    let num =
      'bxX'.includes(verb) ?
        FormatFloat(v, verb.charCodeAt(0), prec, size)
      : $.formatFloat(v, verb, prec, size)
    let sign = f.space && !f.plus ? ' ' : '+'
    if (num[0] === '-' || num[0] === '+') {
      sign = num[0] === '-' ? '-' : sign
      num = num.slice(1)
    }

    // An infinity or NaN is never padded with zeros.
    if (num[0] === 'I' || num[0] === 'N') {
      const signed = f.plus || f.space || num[0] === 'I'
      this.padSpaces(signed ? sign + num : num)
      return
    }

    // The # flag forces a decimal point and keeps the trailing zeros of %g.
    if (f.sharp && verb !== 'b') {
      num = this.sharpFloat(num, verb, prec)
    }

    // Zeros go between the sign and the digits.
    if (f.plus || sign !== '+') {
      if (f.zero && !f.minus && f.widPresent && f.wid > num.length + 1) {
        this.buf += sign + num.padStart(f.wid - 1, '0')
        return
      }
      num = sign + num
    }
    this.pad(num)
  }

  private sharpFloat(num: string, verb: string, prec: number): string {
    // Split the exponent.
    const hex = verb === 'x' || verb === 'X'
    const at = num.search(hex ? /p/i : /e/i)
    const tail = at < 0 ? '' : num.slice(at)
    num = at < 0 ? num : num.slice(0, at)

    // Count the significant digits that are missing.
    let digits = 0
    if ('gGx'.includes(verb)) {
      digits = prec === -1 ? 6 : prec
    }
    digits -= num.replace('.', '').replace(/^0+/, '').length
    if (!num.includes('.')) {
      if (num === '0') {
        digits--
      }
      num += '.'
    }
    return num + '0'.repeat(Math.max(digits, 0)) + tail
  }

  // badVerb reports that operand has no such verb.
  private badVerb(verb: string, operand: Operand | null): void {
    this.erroring = true
    this.buf += '%!' + verb + '('
    if (operand === null) {
      this.buf += '<nil>'
    } else {
      this.buf += operand.type.String() + '='
      this.printKind(operand.value, operand.type, 'v', 0, true)
    }
    this.buf += ')'
    this.erroring = false
  }

  // fmt0x64 formats v in hexadecimal, with a leading 0x if asked.
  private fmt0x64(v: number | bigint, leading0x: boolean): void {
    const sharp = this.f.sharp
    this.f.sharp = leading0x
    this.fmtDigits(v, 16, 'v')
    this.f.sharp = sharp
  }

  // fmtInteger formats v, and reports whether integers have the verb.
  private fmtInteger(
    v: number | bigint,
    signed: boolean,
    verb: string,
  ): boolean {
    switch (verb) {
      case 'v':
        if (this.f.sharpV && !signed) {
          this.fmt0x64(v, true)
          return true
        }
        this.fmtDigits(v, 10, verb)
        return true
      case 'd':
        this.fmtDigits(v, 10, verb)
        return true
      case 'b':
        this.fmtDigits(v, 2, verb)
        return true
      case 'o':
      case 'O':
        this.fmtDigits(v, 8, verb)
        return true
      case 'x':
      case 'X':
        this.fmtDigits(v, 16, verb)
        return true
      case 'c':
      case 'q': {
        const rune = v < 0 || v > MaxRune ? RuneError : Number(v)
        if (verb === 'c') {
          this.pad($.runeToString(rune))
        } else {
          this.pad(this.f.plus ? QuoteRuneToASCII(rune) : QuoteRune(rune))
        }
        return true
      }
      case 'U':
        this.fmtUnicode(v < 0 ? BigInt.asUintN(64, BigInt(v)) : v)
        return true
    }
    return false
  }

  // fmtFloat formats v, and reports whether floats have the verb.
  private fmtFloat(v: number, size: number, verb: string): boolean {
    switch (verb) {
      case 'v':
        this.fmtFloatVerb(v, size, 'g', -1)
        return true
      case 'b':
      case 'g':
      case 'G':
      case 'x':
      case 'X':
        this.fmtFloatVerb(v, size, verb, -1)
        return true
      case 'f':
      case 'e':
      case 'E':
        this.fmtFloatVerb(v, size, verb, 6)
        return true
      case 'F':
        this.fmtFloatVerb(v, size, 'f', 6)
        return true
    }
    return false
  }

  // fmtComplex formats v, and reports whether complex numbers have the verb.
  private fmtComplex(v: $.Complex, size: number, verb: string): boolean {
    if (!'vbgGxXfFeE'.includes(verb)) {
      return false
    }
    const plus = this.f.plus
    this.buf += '('
    this.fmtFloat(v.real, size / 2, verb)
    this.f.plus = true
    this.fmtFloat(v.imag, size / 2, verb)
    this.buf += 'i)'
    this.f.plus = plus
    return true
  }

  // fmtString formats v, and reports whether strings have the verb.
  private fmtString(v: string, verb: string): boolean {
    switch (verb) {
      case 'v':
        if (this.f.sharpV) {
          this.fmtQ(v)
          return true
        }
        this.pad(this.truncate(v))
        return true
      case 's':
        this.pad(this.truncate(v))
        return true
      case 'x':
      case 'X':
        this.fmtHex(v, verb === 'X')
        return true
      case 'q':
        this.fmtQ(v)
        return true
    }
    return false
  }

  // fmtPointer formats the address that value, a pointer or another reference,
  // holds.
  private fmtPointer(value: ReflectValue, type: Type, verb: string): void {
    const address = new Value(value, type).Pointer()
    if (verb === 'v') {
      if (this.f.sharpV) {
        this.buf += '(' + type.String() + ')('
        if (address === 0) {
          this.buf += 'nil'
        } else {
          this.fmt0x64(address, true)
        }
        this.buf += ')'
      } else if (address === 0) {
        this.pad('<nil>')
      } else {
        this.fmt0x64(address, !this.f.sharp)
      }
    } else if (verb === 'p') {
      this.fmt0x64(address, !this.f.sharp)
    } else if (!'bodxX'.includes(verb)) {
      this.badVerb(verb, { value, type })
    } else {
      this.fmtInteger(address, false, verb)
    }
  }

  // callMethod formats receiver by its method called name: write formats the string
  // it returns, or what Format wrote to state. A panic of the method is part of
  // the text.
  private callMethod(
    receiver: any,
    verb: string,
    name: string,
    write: (p: Printer, result: string) => void,
    state: Printer | null = null,
  ): void {
    const caught = (p: Printer, err: unknown) => {
      if (state !== null) {
        p.append(state.finish())
      }
      p.caught(err, receiver, verb, name)
    }
    try {
      const args = state === null ? [] : [state, verb.codePointAt(0)]
      const result = receiver[name](...args)
      if (!isPromiseLike<string>(result)) {
        write(this, result)
        return
      }
      const p = this.fork()
      this.append(
        Promise.resolve(result)
          .then((resolved) => write(p, resolved))
          .catch((err) => caught(p, err))
          .then(() => p.finish()),
      )
    } catch (err) {
      caught(this, err)
    }
  }

  // caught prints the panic of a method of arg.
  private caught(
    err: unknown,
    arg: unknown,
    verb: string,
    method: string,
  ): void {
    // Goexit and the exit of the program go on, as does a panic of the value
    // of a panic. A method of a nil pointer that panics prints nil.
    const value = $.withRecoveringPanic(err, () => $.recover())
    if (value === null) {
      throw err
    }
    if ($.isTypedNilValue(arg)) {
      this.buf += '<nil>'
      return
    }
    if (this.panicking) {
      throw err
    }

    const flags = this.f
    this.f = new Flags()
    this.buf += '%!' + verb + '(PANIC=' + method + ' method: '
    this.panicking = true
    this.printArg(value, 'v')
    this.panicking = false
    this.buf += ')'
    this.f = flags
  }

  // handleMethods formats arg by a method that fmt calls, if it has one for
  // the verb, and reports whether it did.
  private handleMethods(arg: any, verb: string): boolean {
    if (this.erroring) {
      return false
    }
    if (verb === 'w') {
      // It is invalid to use %w other than with Errorf or an error.
      if (!this.wrapErrs || receiverOf(arg, 'Error') === undefined) {
        this.badVerb(verb, operandOf(arg))
        return true
      }
      verb = 'v'
    }
    if (arg === null || typeof arg !== 'object') {
      return false
    }

    const formatter = receiverOf(arg, 'Format', 2)
    if (formatter !== undefined) {
      const state = this.fork()
      const write = (p: Printer) => p.append(state.finish())
      this.callMethod(formatter, verb, 'Format', write, state)
      return true
    }
    if (this.f.sharpV) {
      const goStringer = receiverOf(arg, 'GoString')
      if (goStringer === undefined) {
        return false
      }
      this.callMethod(goStringer, verb, 'GoString', (p, s) =>
        p.pad(p.truncate(s)),
      )
      return true
    }
    if (!'vsxXq'.includes(verb)) {
      return false
    }
    for (const name of ['Error', 'String']) {
      const receiver = receiverOf(arg, name)
      if (receiver !== undefined) {
        this.callMethod(receiver, verb, name, (p, s) => p.fmtString(s, verb))
        return true
      }
    }
    return false
  }

  // printArg formats the operand arg, an interface value, for the verb.
  public printArg(arg: any, verb: string): void {
    // A plain JavaScript value is a Go value of a basic type.
    if (arg === null || arg === undefined) {
      if (verb === 'T' || verb === 'v') {
        this.pad('<nil>')
      } else {
        this.badVerb(verb, null)
      }
      return
    }
    if (typeof arg === 'string' && this.fmtString(arg, verb)) {
      return
    }
    if (
      (Number.isInteger(arg) || typeof arg === 'bigint') &&
      this.fmtInteger(arg, true, verb)
    ) {
      return
    }

    // The box of a basic type has no methods. A named type, such as
    // time.Duration, is boxed under its own name.
    const boxed = arg.__goType
    if (boxed === 'float64' && this.fmtFloat(arg.__goValue, 64, verb)) {
      return
    }
    if (
      (boxed === 'int' || boxed === 'int64') &&
      this.fmtInteger(arg.__goValue, true, verb)
    ) {
      return
    }

    // %T and %p are special, and need no method.
    if (verb === 'T') {
      this.pad(this.truncate(TypeOf(arg)!.String()))
      return
    }
    if (verb === 'p') {
      const { value, type } = operandOf(arg)
      if (isReference(type.Kind())) {
        this.fmtPointer(value, type, verb)
      } else {
        this.badVerb(verb, { value, type })
      }
      return
    }

    // A reflect.Value formats as the value it holds.
    if (arg instanceof Value) {
      if (!arg.IsValid()) {
        this.buf += '<invalid reflect.Value>'
      } else if (
        !arg.CanInterface() ||
        !this.handleMethods(arg.Interface(), verb)
      ) {
        const { value } = arg
        this.printKind(value, arg.Type(), verb, 0, arg.CanInterface())
      }
      return
    }
    if (!this.handleMethods(arg, verb)) {
      const operand = operandOf(arg)
      this.printKind(operand.value, operand.type, verb, 0, true)
    }
  }

  // printValue formats the value of the type at the given depth in an operand,
  // by its methods if methods is set. The methods of the value of a field that
  // is not exported, or of its parts, are never called.
  private printValue(
    value: any,
    type: Type,
    verb: string,
    depth: number,
    methods: boolean,
  ): void {
    const operand =
      methods && !this.erroring ? methodOperand(value, type) : null
    if (operand === null || !this.handleMethods(operand, verb)) {
      this.printKind(value, type, verb, depth, methods)
    }
  }

  // printKind formats a value by its kind, and its parts as printValue does.
  private printKind(
    value: any,
    type: Type,
    verb: string,
    depth: number,
    methods: boolean,
  ): void {
    const kind = type.Kind()
    let known: boolean
    switch (kind) {
      case Bool:
        known = verb === 't' || verb === 'v'
        if (known) {
          this.pad(value ? 'true' : 'false')
        }
        break
      case Float32:
        known = this.fmtFloat(value, 32, verb)
        break
      case Float64:
        known = this.fmtFloat(value, 64, verb)
        break
      case Complex64:
        known = this.fmtComplex(value, 64, verb)
        break
      case Complex128:
        known = this.fmtComplex(value, 128, verb)
        break
      case StringKind:
        known = this.fmtString(value, verb)
        break
      case MapKind:
        this.printMap(value, type, verb, depth, methods)
        return
      case Struct:
        this.printStruct(value, type as StructType, verb, depth, methods)
        return
      case Interface:
        if (value !== null && value !== undefined) {
          const elem = operandOf(value)
          this.printKind(elem.value, elem.type, verb, depth + 1, methods)
        } else if (this.f.sharpV) {
          this.buf += type.String() + '(nil)'
        } else {
          this.buf += '<nil>'
        }
        return
      case Array:
      case Slice:
        this.printList(value, type, verb, depth, methods)
        return
      case Ptr: {
        // A pointer at the top level formats as & and what it points to.
        const elemKind = type.Elem().Kind()
        if (
          depth === 0 &&
          !isNil(value) &&
          [Array, Slice, Struct, MapKind].includes(elemKind)
        ) {
          const elem = new Value(value, type).Elem()
          this.buf += '&'
          this.printValue(elem.currentValue(), elem.Type(), verb, 1, true)
          return
        }
        this.fmtPointer(value, type, verb)
        return
      }
      case Chan:
      case Func:
      case UnsafePointer:
        this.fmtPointer(value, type, verb)
        return
      default:
        if (kind < Int || kind > Uintptr) {
          this.buf += '?' + type.String() + '?'
          return
        }
        known = this.fmtInteger(value, kind <= Int64, verb)
    }
    if (!known) {
      this.badVerb(verb, { value, type })
    }
  }

  // open writes the opening of a composite value: in Go syntax its type and a
  // brace, or else plain. It reports whether the value is nil, and complete.
  private open(
    type: Type,
    depth: number,
    nil: boolean,
    plain: string,
  ): boolean {
    if (!this.f.sharpV) {
      this.buf += plain
      return false
    }
    // Go names the type of an operand of bytes as []byte.
    const name = type.String()
    this.buf += depth === 0 && name === '[]uint8' ? '[]byte' : name
    this.buf += nil ? '(nil)' : '{'
    return nil
  }

  // separate writes the separator before the i'th part of a composite value.
  private separate(i: number): void {
    if (i > 0) {
      this.buf += this.f.sharpV ? ', ' : ' '
    }
  }

  private printMap(
    value: any,
    type: Type,
    verb: string,
    depth: number,
    methods: boolean,
  ): void {
    const nil = isNil(value)
    if (this.open(type, depth, nil, 'map[')) {
      return
    }
    const key = type.Key()
    const elem = type.Elem()
    const entries: [any, any][] = nil ? [] : [...value.entries()]
    entries.sort(([a], [b]) => compareKeys(a, b, key))
    entries.forEach(([k, v], i) => {
      this.separate(i)
      this.printValue(k, key, verb, depth + 1, methods)
      this.buf += ':'
      this.printValue(v, elem, verb, depth + 1, methods)
    })
    this.buf += this.f.sharpV ? '}' : ']'
  }

  private printStruct(
    value: any,
    type: StructType,
    verb: string,
    depth: number,
    methods: boolean,
  ): void {
    this.open(type, depth, false, '{')
    type.fields.forEach((field, i) => {
      this.separate(i)
      if (this.f.plusV || this.f.sharpV) {
        this.buf += field.name + ':'
      }

      // A field of an interface type formats as the value it holds.
      const exported = methods && field.exported
      const v = value[field.key] ?? null
      if (v !== null && field.type.Kind() === Interface) {
        const elem = operandOf(v)
        if (!exported || !this.handleMethods(v, verb)) {
          this.printKind(elem.value, elem.type, verb, depth + 1, exported)
        }
        return
      }
      this.printValue(v, field.type, verb, depth + 1, exported)
    })
    this.buf += '}'
  }

  // printList formats an array or slice.
  private printList(
    value: any,
    type: Type,
    verb: string,
    depth: number,
    methods: boolean,
  ): void {
    // The verbs of strings take bytes as a string.
    const elem = type.Elem()
    const nil = isNil(value)
    if ('sqxX'.includes(verb) && elem.Kind() === Uint8) {
      const bytes = nil ? null : globalThis.Array.from(listItems(value))
      this.fmtString($.bytesToString(new Uint8Array(bytes ?? [])), verb)
      return
    }
    if (this.open(type, depth, nil && type.Kind() === Slice, '[')) {
      return
    }
    let i = 0
    for (const item of nil ? [] : listItems(value)) {
      this.separate(i++)
      this.printValue(item, elem, verb, depth + 1, methods)
    }
    this.buf += this.f.sharpV ? '}' : ']'
  }

  // printf formats args as format directs.
  public printf(format: string, args: any[]): this {
    const end = format.length
    let argNum = 0
    let afterIndex = false
    let goodArgNum: boolean
    let i = 0

    // number parses a decimal number at i.
    const number = (): [number, boolean] => {
      const start = i
      let n = 0
      for (; i < end && format[i] >= '0' && format[i] <= '9'; i++) {
        if (n > maxNumber) {
          i = end
          return [0, false]
        }
        n = n * 10 + format.charCodeAt(i) - 48
      }
      return [n, i > start]
    }

    // index parses an explicit argument index such as [3] at i.
    const index = (): void => {
      afterIndex = false
      if (format[i] !== '[') {
        return
      }
      this.reordered = true
      const close = format.indexOf(']', i)
      if (close < 0) {
        goodArgNum = false
        i++
        return
      }
      const text = format.slice(i + 1, close)
      i = close + 1
      afterIndex = /^\d+$/.test(text)
      if (afterIndex && Number(text) >= 1 && Number(text) <= args.length) {
        argNum = Number(text) - 1
      } else {
        goodArgNum = false
      }
    }

    // star takes the operand of a *.
    const star = (): [number, boolean] => {
      i++
      afterIndex = false
      const n = argNum < args.length ? intOperand(args[argNum++]) : null
      return n === null ? [0, false] : [n, true]
    }

    while (i < end) {
      // Copy the text to the next verb.
      const next = format.indexOf('%', i)
      if (next < 0) {
        this.buf += format.slice(i)
        break
      }
      this.buf += format.slice(i, next)
      i = next + 1
      goodArgNum = true
      afterIndex = false

      // Read the flags.
      const f = (this.f = new Flags())
      flags: for (; i < end; i++) {
        switch (format[i]) {
          case '#':
            f.sharp = true
            break
          case '0':
            f.zero = true
            break
          case '+':
            f.plus = true
            break
          case '-':
            f.minus = true
            break
          case ' ':
            f.space = true
            break
          default:
            break flags
        }
      }

      // Read the width.
      index()
      if (format[i] === '*') {
        ;[f.wid, f.widPresent] = star()
        if (!f.widPresent) {
          this.buf += '%!(BADWIDTH)'
        }
        if (f.wid < 0) {
          f.wid = -f.wid
          f.minus = true
          f.zero = false
        }
      } else {
        ;[f.wid, f.widPresent] = number()
        if (afterIndex && f.widPresent) {
          goodArgNum = false
        }
      }

      // Read the precision, which is 0 if only its dot is present.
      if (i + 1 < end && format[i] === '.') {
        i++
        if (afterIndex) {
          goodArgNum = false
        }
        index()
        if (format[i] === '*') {
          ;[f.prec, f.precPresent] = star()
          if (f.prec < 0) {
            f.prec = 0
            f.precPresent = false
          }
          if (!f.precPresent) {
            this.buf += '%!(BADPREC)'
          }
        } else {
          f.prec = number()[0]
          f.precPresent = true
        }
      }
      if (!afterIndex) {
        index()
      }
      if (i >= end) {
        this.buf += '%!(NOVERB)'
        break
      }

      // Format the operand of the verb.
      let verb = format[i]
      if (verb >= '\x80') {
        verb = $.runeToString($.decodeRuneInString(format, i)[0])
      }
      i += verb.length
      if (verb === '%') {
        this.buf += '%'
      } else if (!goodArgNum) {
        this.buf += '%!' + verb + '(BADINDEX)'
      } else if (argNum >= args.length) {
        this.buf += '%!' + verb + '(MISSING)'
      } else {
        if (verb === 'w') {
          this.wrapped.push(argNum)
        }
        if (verb === 'v' || verb === 'w') {
          f.sharpV = f.sharp
          f.sharp = false
          f.plusV = f.plus
          f.plus = false
        }
        this.printArg(args[argNum++], verb)
      }
    }

    // Report the operands without a verb.
    if (!this.reordered && argNum < args.length) {
      this.f = new Flags()
      this.buf += '%!(EXTRA '
      args.slice(argNum).forEach((arg, n) => {
        this.buf += n > 0 ? ', ' : ''
        if (arg !== null && arg !== undefined) {
          this.printArg(arg, 'T')
          this.buf += '='
        }
        this.printArg(arg, 'v')
      })
      this.buf += ')'
    }
    return this
  }

  // print formats args with a space between two that are not strings.
  public print(args: any[]): this {
    let prevString = true
    for (const arg of args) {
      const isString =
        typeof arg === 'string' ||
        (typeof arg === 'object' && TypeOf(arg)?.Kind() === StringKind)
      if (!isString && !prevString) {
        this.buf += ' '
      }
      this.printArg(arg, 'v')
      prevString = isString
    }
    return this
  }

  // println formats args with spaces between them and a newline at the end.
  public println(args: any[]): this {
    args.forEach((arg, i) => {
      this.buf += i > 0 ? ' ' : ''
      this.printArg(arg, 'v')
    })
    this.buf += '\n'
    return this
  }
}

// maxNumber is the greatest width, precision or argument index.
const maxNumber = 1e6

// intOperand returns the integer that arg holds for a *, or null if it holds
// none or one that is too large.
function intOperand(arg: any): number | null {
  if (arg === null || arg === undefined) {
    return null
  }
  const { value, type } = operandOf(arg)
  const kind = type.Kind()
  if (kind < Int || kind > Uintptr) {
    return null
  }
  const n = Number(value)
  return Math.abs(n) > maxNumber ? null : n
}

// operandOf returns the dynamic value and type of the interface value arg.
function operandOf(arg: any): Operand {
  const value = ValueOf(arg)
  return { value: value.currentValue(), type: value.Type() }
}

// isNil reports whether value, a reference, is nil.
function isNil(value: unknown): boolean {
  return value === null || value === undefined || $.isTypedNilValue(value)
}

// isReference reports whether %p formats values of the kind.
function isReference(kind: number): boolean {
  return [Chan, Func, MapKind, Ptr, Slice, UnsafePointer].includes(kind)
}

// listItems returns the elements of a slice or array.
function listItems(value: any): Iterable<any> {
  return globalThis.Array.isArray(value) || $.isTypedSlice(value) ?
      value
    : $.asArray(value)
}

// receiverOf returns the object that has the method called name of the
// interface value arg, or undefined if its method set has none that takes arity
// arguments. A time.Time has a Format method of one argument, for example.
function receiverOf(arg: any, name: string, arity = 0): any {
  if (arg === null || typeof arg !== 'object') {
    return undefined
  }

  // A pointer to a struct can be a reference to its variable.
  const pointer = $.isVarRef(arg)
  const receiver = pointer ? (arg.value as any) : arg
  const method = receiver?.[name]
  if (
    typeof method !== 'function' ||
    (method.__goscriptMethodSignature?.args.length ?? method.length) !==
      arity ||
    (pointer && TypeOf(arg)!.Elem().Kind() !== Struct)
  ) {
    return undefined
  }

  // A struct has a field of the name rather than a method, or is a value and
  // the method one of its pointer.
  const info = $.resolveTypeInfo(receiver.constructor?.__typeInfo)
  if (info?.kind !== $.TypeKind.Struct) {
    return receiver
  }
  const tag = receiver.__goType
  const isValue =
    !pointer &&
    typeof tag === 'string' &&
    !tag.startsWith('*') &&
    $.isMarkedAsStructValue(receiver)
  if (
    info.fields.some((field) => field.name === name) ||
    (isValue && info.methods.some((m) => m.name === name && m.pointerReceiver))
  ) {
    return undefined
  }
  return receiver
}

// methodOperand returns the interface value to call the methods of value on,
// a value of the type, or null if the type has none that fmt calls.
function methodOperand(value: any, type: Type): any {
  switch (type.Kind()) {
    case Interface:
      return value ?? null
    case Struct:
      break
    case Ptr: {
      const elem = type.Elem()
      if (elem.Kind() !== Struct) {
        return elem.PkgPath() === '' ? null : new Value(value, type).Interface()
      }
      if (isNil(value)) {
        return new Value(value, type).Interface()
      }
      break
    }
    default:
      return type.PkgPath() === '' ? null : new Value(value, type).Interface()
  }

  // Interface copies a struct, so look for the methods first.
  const target = $.isVarRef(value) ? (value.value as any) : value
  return (
      target !== null &&
        (target.Error !== undefined ||
          target.String !== undefined ||
          target.Format !== undefined ||
          target.GoString !== undefined)
    ) ?
      new Value(value, type).Interface()
    : null
}

// compareKeys orders two keys of a map as Go's internal/fmtsort does: numbers
// by value with NaN first, strings by their bytes, false before true, arrays
// and structs by their parts in order and pointers by their addresses.
function compareKeys(a: any, b: any, type: Type): number {
  const kind = type.Kind()
  switch (kind) {
    case Interface: {
      if (a === null || b === null) {
        return Number(a !== null) - Number(b !== null)
      }
      const x = operandOf(a)
      const y = operandOf(b)
      if (x.type !== y.type) {
        return x.type.String() < y.type.String() ? -1 : 1
      }
      return compareKeys(x.value, y.value, x.type)
    }
    case Struct:
      for (const { key, type: fieldType } of (type as StructType).fields) {
        const c = compareKeys(a[key], b[key], fieldType)
        if (c !== 0) {
          return c
        }
      }
      return 0
    case Array: {
      const ys = [...listItems(b)]
      let i = 0
      for (const x of listItems(a)) {
        const c = compareKeys(x, ys[i++], type.Elem())
        if (c !== 0) {
          return c
        }
      }
      return 0
    }
    case Complex64:
    case Complex128:
      return compareOrdered(a.real, b.real) || compareOrdered(a.imag, b.imag)
  }
  if (isReference(kind)) {
    a = new Value(a, type).Pointer()
    b = new Value(b, type).Pointer()
  }
  return compareOrdered(a, b)
}

function compareOrdered(a: any, b: any): number {
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return Number(Number.isNaN(b)) - Number(Number.isNaN(a))
  }
  return (
    a < b ? -1
    : a > b ? 1
    : 0
  )
}
