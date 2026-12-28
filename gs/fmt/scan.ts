// The scanning functions of fmt, ported from Go's fmt/scan.go.
//
// A Go string is a string of one character per byte in this runtime, so the
// scanner reads runes with decodeRuneInString and writes them back with
// runeToString. Errors leave the scanner as Go's do: it panics with a
// scanError or io.EOF, and the entry function recovers them.

import * as $ from '@goscript/builtin/index.js'
import { EOF, ErrUnexpectedEOF } from '@goscript/internal/ioerr/index.js'
import {
  Atoi,
  NumError,
  ParseFloat,
  ParseInt,
  ParseUint,
  Unquote,
} from '@goscript/strconv/index.js'

const eof = -1
const hugeWid = 1 << 30

// space holds the ranges of the Unicode White_Space property, as Go keeps a
// copy of them in fmt to scan without the unicode package.
const space: [number, number][] = [
  [0x0009, 0x000d],
  [0x0020, 0x0020],
  [0x0085, 0x0085],
  [0x00a0, 0x00a0],
  [0x1680, 0x1680],
  [0x2000, 0x200a],
  [0x2028, 0x2029],
  [0x202f, 0x202f],
  [0x205f, 0x205f],
  [0x3000, 0x3000],
]

// isSpace reports whether the rune r is Unicode white space.
function isSpace(r: number): boolean {
  if (r >= 1 << 16) {
    return false
  }
  for (const range of space) {
    if (r < range[0]) {
      return false
    }
    if (r <= range[1]) {
      return true
    }
  }
  return false
}

// notSpace is the default scanning function, as Go's notSpace is.
function notSpace(r: number): boolean {
  return !isSpace(r)
}

// scanError carries a Go error out of the scanner, as Go's scanError panics.
class scanError {
  constructor(readonly err: $.GoError) {}
}

const errComplex = $.newError('syntax error scanning complex number')
const errBool = $.newError('syntax error scanning boolean')

const floatVerbs = 'beEfFgGv'
const decimalDigits = '0123456789'
const hexadecimalDigits = '0123456789aAbBcCdDeEfF'
const binaryDigits = '01'
const octalDigits = '01234567'
const sign_ = '+-'
const period = '.'
const exponent = 'eEpP'

// readResult is what a ReadRune or Read call of a reader returns.
type readResult = [number, number, $.GoError] | [number, $.GoError]

// starved is thrown when the input that a reader has given so far runs out
// and the reader suspends. The step in hand runs again once ready settles.
class starved {
  constructor(
    readonly feed: runeFeed,
    readonly ready: globalThis.Promise<unknown>,
  ) {}
}

// runeFeed reads the runes of a reader one by one, as Go's ss does, so that
// a scan takes no more of the input than it needs.
class runeFeed {
  // text holds the runes read so far, as a Go string.
  public text = ''
  // ended is set at the end of the input or by an error, which err holds.
  public ended = false
  public err: $.GoError = null
  // unreads is set when the reader can take the last rune back.
  private readonly unreads: boolean

  constructor(private readonly reader: any) {
    this.unreads =
      typeof reader?.ReadRune === 'function' &&
      typeof reader?.UnreadRune === 'function'
  }

  // fill reads one rune, and throws starved if the reader suspends. By then
  // the runes that follow and that wanted accepts are read as well, at most
  // limit of them, which saves running the step again for each.
  public fill(wanted: ((r: number) => boolean) | null, limit: number): void {
    const read: unknown = $.runCallbacks(this.readRune())
    if (read instanceof Promise) {
      throw new starved(this, this.fillRun(read, wanted, limit))
    }
  }

  private async fillRun(
    read: globalThis.Promise<number>,
    wanted: ((r: number) => boolean) | null,
    limit: number,
  ): globalThis.Promise<void> {
    let r = await read
    while (--limit > 0 && r !== eof && wanted !== null && wanted(r)) {
      r = await $.runCallbacks(this.readRune())
    }
  }

  // readRune appends the next rune to text and returns it, or eof.
  private *readRune(): Generator<unknown, number, any> {
    if (this.unreads) {
      const [r, , err]: [number, number, $.GoError] =
        yield this.reader.ReadRune()
      if (err !== null) {
        return this.end(err)
      }
      this.text += $.runeToString(r)
      return r
    }

    // A reader without ReadRune gives single bytes up to a whole rune.
    let bytes = ''
    do {
      const b = new Uint8Array(1)
      let n = 0
      while (n === 0) {
        let err: $.GoError
        ;[n, err] = yield this.reader.Read(b)
        if (n === 0 && err !== null) {
          if (bytes === '' || err !== EOF) {
            return this.end(err)
          }
          break
        }
      }
      if (n === 0) {
        break
      }
      bytes += String.fromCharCode(b[0])
    } while (!fullRune(bytes))
    this.text += bytes
    return $.decodeRuneInString(bytes, 0)[0]
  }

  private end(err: $.GoError): number {
    this.ended = true
    this.err = err === EOF ? null : err
    return eof
  }

  // release gives the rune at pos, which the scan has not used, back to a
  // reader that takes it. Any other reader loses it, as in Go.
  public release(pos: number): unknown {
    return this.unreads && pos < this.text.length ?
        this.reader.UnreadRune()
      : undefined
  }
}

// fullRune reports whether bytes, the start of a string, hold a whole rune or
// can never become one.
function fullRune(bytes: string): boolean {
  const c = bytes.charCodeAt(0)
  const size =
    c < 0xc2 || c > 0xf4 ? 1
    : c < 0xe0 ? 2
    : c < 0xf0 ? 3
    : 4
  if (bytes.length >= size) {
    return true
  }

  // Bytes that continue no rune decode as single ones. The second byte has
  // the narrower range that rules out surrogates and overlong forms.
  for (let i = 1; i < bytes.length; i++) {
    const b = bytes.charCodeAt(i)
    const low = i > 1 ? 0x80 : ({ 0xe0: 0xa0, 0xf0: 0x90 }[c] ?? 0x80)
    const high = i > 1 ? 0xbf : ({ 0xed: 0x9f, 0xf4: 0x8f }[c] ?? 0xbf)
    if (b < low || b > high) {
      return true
    }
  }
  return false
}

// scanner scans values from a string or a reader, as Go's ss does. It
// implements ScanState, so a value with a Scan method reads the same input.
class scanner {
  // pos is the byte offset of the next rune of str.
  private pos = 0
  // unreadPos is the offset that UnreadRune steps back to.
  private unreadPos = 0
  // count is the number of runes consumed so far.
  private count = 0
  private atEOF = false
  // argLimit and maxWid bound the runes that the current argument reads;
  // width sets them. limit bounds the whole scan.
  private argLimit = hugeWid
  private limit = hugeWid
  private maxWid = hugeWid
  // buf accumulates the token of the item in hand, as a Go string.
  private buf = ''
  // wanted accepts the runes of the run being read, if one is.
  private wanted: ((r: number) => boolean) | null = null

  constructor(
    private str: string,
    private readonly nlIsSpace: boolean,
    private readonly nlIsEnd: boolean,
    private readonly feed: runeFeed | null = null,
  ) {}

  // error panics with the Go error err.
  private error(err: $.GoError): never {
    throw new scanError(err)
  }

  // errorString panics with a new Go error of the given text.
  private errorString(text: string): never {
    throw new scanError($.newError(text))
  }

  // readRune reads the next rune and its width, or reports the end of the
  // input. Reading past the width of the argument is the end of the input,
  // as it is for ReadRune of ScanState.
  private readRune(): [number, number] | null {
    if (this.atEOF || this.count >= this.argLimit) {
      return null
    }
    if (this.feed !== null && this.pos === this.str.length) {
      this.fill(this.feed)
    }
    const [r, size] = $.decodeRuneInString(this.str, this.pos)
    if (size === 0) {
      this.atEOF = true
      return null
    }
    this.unreadPos = this.pos
    this.pos += size
    this.count++
    if (this.nlIsEnd && r === 0x0a) {
      this.atEOF = true
    }
    return [r, size]
  }

  // fill reads the next rune of the feed into str, unless it is at its end.
  private fill(feed: runeFeed): void {
    if (this.pos === feed.text.length && !feed.ended) {
      feed.fill(this.wanted, this.argLimit - this.count)
    }
    this.str = feed.text
    if (this.pos === this.str.length && feed.err !== null) {
      this.error(feed.err)
    }
  }

  // step runs f, a part of the scan. When the reader suspends within it, f
  // runs again from the same place once there is more input.
  private *step<T>(f: () => T): Generator<unknown, T, unknown> {
    if (this.feed === null) {
      return f()
    }
    const { pos, unreadPos, count, atEOF, argLimit, maxWid, buf } = this
    const start = { pos, unreadPos, count, atEOF, argLimit, maxWid, buf }
    for (;;) {
      this.wanted = null
      try {
        return f()
      } catch (err) {
        if (!(err instanceof starved) || err.feed !== this.feed) {
          throw err
        }
        Object.assign(this, start)
        yield err.ready
      }
    }
  }

  // getRune reads the next rune, or returns eof at the end of the input.
  private getRune(): number {
    const rune = this.readRune()
    return rune === null ? eof : rune[0]
  }

  // unreadRune puts the rune that getRune returned back into the input.
  private unreadRune(): void {
    this.pos = this.unreadPos
    this.atEOF = false
    this.count--
  }

  // mustReadRune turns the end of the input into an error, as Go does for
  // the cases where an early end is a syntax error.
  private mustReadRune(): number {
    const r = this.getRune()
    if (r === eof) {
      this.error(ErrUnexpectedEOF)
    }
    return r
  }

  // notEOF panics with io.EOF when the input is at its end.
  private notEOF(): void {
    if (this.getRune() === eof) {
      throw EOF
    }
    this.unreadRune()
  }

  // accept reads the next rune and keeps it in the token when it is one of
  // the characters of ok.
  private accept(ok: string): boolean {
    return this.consume(ok, true)
  }

  // consume reads the next rune and reports whether it is in ok. When it is,
  // accept decides whether it joins the token. A rune that is not in ok is
  // unread only when accept is true, as Go's consume leaves it read for a
  // false accept.
  private consume(ok: string, accept: boolean): boolean {
    const r = this.getRune()
    if (r === eof) {
      return false
    }
    if (r < 0x80 && ok.includes(String.fromCharCode(r))) {
      if (accept) {
        this.buf += String.fromCharCode(r)
      }
      return true
    }
    if (accept) {
      this.unreadRune()
    }
    return false
  }

  // peek reports whether the next rune is in ok, without consuming it.
  private peek(ok: string): boolean {
    const r = this.getRune()
    if (r !== eof) {
      this.unreadRune()
    }
    return r !== eof && r < 0x80 && ok.includes(String.fromCharCode(r))
  }

  // token reads the run of runes that f accepts, skipping space first when
  // skipSpace is true.
  private token(skipSpace: boolean, f: (r: number) => boolean): string {
    if (skipSpace) {
      this.SkipSpace()
    }
    this.wanted = f
    for (;;) {
      const r = this.getRune()
      if (r === eof) {
        break
      }
      if (!f(r)) {
        this.unreadRune()
        break
      }
      this.buf += $.runeToString(r)
    }
    this.wanted = null
    return this.buf
  }

  // SkipSpace skips white space in the input, in the way the scan function
  // in use treats newlines.
  public SkipSpace(): void {
    for (;;) {
      const r = this.getRune()
      if (r === eof) {
        return
      }
      if (r === 0x0d && this.peek('\n')) {
        continue
      }
      if (r === 0x0a) {
        if (this.nlIsSpace) {
          continue
        }
        this.errorString('unexpected newline')
      }
      if (!isSpace(r)) {
        this.unreadRune()
        break
      }
    }
  }

  // okVerb reports whether the verb is in the list, and reports the bad verb
  // error when it is not.
  private okVerb(verb: number, okVerbs: string, typ: string): true {
    if (verb < 0x80 && okVerbs.includes(String.fromCharCode(verb))) {
      return true
    }
    this.errorString("bad verb '%" + $.runeToString(verb) + "' for " + typ)
  }

  // scanBool reads the next token as a boolean.
  private scanBool(verb: number): boolean {
    this.SkipSpace()
    this.notEOF()
    this.okVerb(verb, 'tv', 'boolean')
    // Syntax-checking a boolean is annoying, so it is not fastidious about
    // case, as Go says.
    switch (this.getRune()) {
      case 0x30: // '0'
        return false
      case 0x31: // '1'
        return true
      case 0x74: // 't'
      case 0x54: // 'T'
        if (this.accept('rR') && (!this.accept('uU') || !this.accept('eE'))) {
          this.error(errBool)
        }
        return true
      case 0x66: // 'f'
      case 0x46: // 'F'
        if (
          this.accept('aA') &&
          (!this.accept('lL') || !this.accept('sS') || !this.accept('eE'))
        ) {
          this.error(errBool)
        }
        return false
    }
    return false
  }

  // getBase returns the base and its digits for the verb.
  private getBase(verb: number): [number, string] {
    this.okVerb(verb, 'bdoUxXv', 'integer')
    switch (verb) {
      case 0x62: // 'b'
        return [2, binaryDigits]
      case 0x6f: // 'o'
        return [8, octalDigits]
      case 0x78: // 'x'
      case 0x58: // 'X'
      case 0x55: // 'U'
        return [16, hexadecimalDigits]
    }
    return [10, decimalDigits]
  }

  // scanNumber reads a number with the given digits into the token.
  private scanNumber(digits: string, haveDigits: boolean): string {
    if (!haveDigits) {
      this.notEOF()
      if (!this.accept(digits)) {
        this.errorString('expected integer')
      }
    }
    this.wanted = (r) => r < 0x80 && digits.includes(String.fromCharCode(r))
    while (this.accept(digits)) {
      // Read the digits.
    }
    this.wanted = null
    return this.buf
  }

  // scanRune reads the next rune, which must fit the given bit size.
  private scanRune(bitSize: number): bigint {
    this.notEOF()
    const r = this.getRune()
    // The rune of an unsigned 8- or 16-bit value has no room for a negative
    // value or one past its width.
    const limit = 1 << (bitSize - 1)
    if (bitSize < 32 && (r >= limit || r < -limit)) {
      this.errorString('overflow on character value ' + $.runeToString(r))
    }
    return BigInt(r)
  }

  // scanBasePrefix reads the base prefix of a %v integer, returning the base
  // the digits mean: zero lets ParseInt read the prefix itself.
  private scanBasePrefix(): [number, string, boolean] {
    if (!this.peek('0')) {
      return [0, decimalDigits + '_', false]
    }
    this.accept('0')
    // Special cases for 0, 0b, 0o, 0x.
    if (this.peek('bB')) {
      this.consume('bB', true)
      return [0, binaryDigits + '_', true]
    }
    if (this.peek('oO')) {
      this.consume('oO', true)
      return [0, octalDigits + '_', true]
    }
    if (this.peek('xX')) {
      this.consume('xX', true)
      return [0, hexadecimalDigits + '_', true]
    }
    return [0, octalDigits + '_', true]
  }

  // scanInt reads the next token as a signed integer of the given bit size.
  private scanInt(verb: number, bitSize: number): bigint {
    if (verb === 0x63) {
      // 'c'
      return this.scanRune(bitSize)
    }
    this.SkipSpace()
    this.notEOF()
    let [base, digits] = this.getBase(verb)
    let haveDigits = false
    if (verb === 0x55) {
      // 'U'
      if (!this.consume('U', false) || !this.consume('+', false)) {
        this.errorString('bad unicode format ')
      }
    } else {
      this.accept(sign_) // A sign is left in the token.
      if (verb === 0x76) {
        // 'v'
        ;[base, digits, haveDigits] = this.scanBasePrefix()
      }
    }
    const tok = this.scanNumber(digits, haveDigits)
    const [i, err] = ParseInt(tok, base, 64)
    if (err !== null) {
      this.error(err)
    }
    // The value must fit the bit size of the target.
    const limit = 1n << BigInt(bitSize - 1)
    if (i >= limit || i < -limit) {
      this.errorString('integer overflow on token ' + tok)
    }
    return i
  }

  // scanUint reads the next token as an unsigned integer of the given bit
  // size.
  private scanUint(verb: number, bitSize: number): bigint {
    if (verb === 0x63) {
      // 'c'
      return this.scanRune(bitSize)
    }
    this.SkipSpace()
    this.notEOF()
    let [base, digits] = this.getBase(verb)
    let haveDigits = false
    if (verb === 0x55) {
      // 'U'
      if (!this.consume('U', false) || !this.consume('+', false)) {
        this.errorString('bad unicode format ')
      }
    } else if (verb === 0x76) {
      // 'v'
      ;[base, digits, haveDigits] = this.scanBasePrefix()
    }
    const tok = this.scanNumber(digits, haveDigits)
    const [i, err] = ParseUint(tok, base, 64)
    if (err !== null) {
      this.error(err)
    }
    const limit = 1n << BigInt(bitSize)
    if (i >= limit) {
      this.errorString('unsigned integer overflow on token ' + tok)
    }
    return i
  }

  // floatToken reads the text of a float into the token.
  private floatToken(): string {
    this.buf = ''
    // NaN?
    if (this.accept('nN') && this.accept('aA') && this.accept('nN')) {
      return this.buf
    }
    // A leading sign?
    this.accept(sign_)
    // Inf?
    if (this.accept('iI') && this.accept('nN') && this.accept('fF')) {
      return this.buf
    }
    let digits = decimalDigits + '_'
    let exp = exponent
    if (this.accept('0') && this.accept('xX')) {
      digits = hexadecimalDigits + '_'
      exp = 'pP'
    }
    // Digits?
    while (this.accept(digits)) {
      // Read the digits.
    }
    // A decimal point?
    if (this.accept(period)) {
      // A fraction?
      while (this.accept(digits)) {
        // Read the digits.
      }
    }
    // An exponent?
    if (this.accept(exp)) {
      // A leading sign?
      this.accept(sign_)
      // Digits?
      while (this.accept(decimalDigits + '_')) {
        // Read the digits.
      }
    }
    return this.buf
  }

  // complexTokens reads the real and imaginary parts of a complex number of
  // the form (N+Ni), which holds no spaces.
  private complexTokens(): [string, string] {
    const parens = this.accept('(')
    const real = this.floatToken()
    this.buf = ''
    // There must be a sign here.
    if (!this.accept('+-')) {
      this.error(errComplex)
    }
    const imagSign = this.buf
    const imag = this.floatToken()
    if (!this.accept('i')) {
      this.error(errComplex)
    }
    if (parens && !this.accept(')')) {
      this.error(errComplex)
    }
    return [real, imagSign + imag]
  }

  // convertFloat converts the scanned text to the float of the given size.
  private convertFloat(str: string, n: number): number {
    // ParseFloat reads "+0x1.fp+2" but not the power-of-two exponent of a
    // decimal number that fmt takes as an extension of Go's syntax, which
    // is evaluated here.
    const p = str.indexOf('p')
    if (p >= 0 && !str.includes('x') && !str.includes('X')) {
      const [f, fErr] = ParseFloat(str.slice(0, p), n)
      if (fErr !== null) {
        renumber(fErr, str)
        this.error(fErr)
      }
      const [m, mErr] = Atoi(str.slice(p + 1))
      if (mErr !== null) {
        renumber(mErr, str)
        this.error(mErr)
      }
      return ldexp(f, m)
    }
    const [f, err] = ParseFloat(str, n)
    if (err !== null) {
      this.error(err)
    }
    return f
  }

  // scanComplex reads the next token as a complex number of the given size.
  private scanComplex(verb: number, n: number): $.Complex {
    this.okVerb(verb, floatVerbs, 'complex')
    this.SkipSpace()
    this.notEOF()
    const [sreal, simag] = this.complexTokens()
    const real = this.convertFloat(sreal, n / 2)
    const imag = this.convertFloat(simag, n / 2)
    return $.complex(real, imag)
  }

  // convertString reads the next token as a string, in the form the verb
  // asks for.
  private convertString(verb: number): string {
    this.okVerb(verb, 'svqxX', 'string')
    this.SkipSpace()
    this.notEOF()
    switch (verb) {
      case 0x71: // 'q'
        return this.quotedString()
      case 0x78: // 'x'
      case 0x58: // 'X'
        return this.hexString()
    }
    // %s and %v return the next word.
    return this.token(true, notSpace)
  }

  // quotedString reads a double- or back-quoted string.
  private quotedString(): string {
    this.notEOF()
    const quote = this.getRune()
    switch (quote) {
      case 0x60: // A back quote takes anything up to the next one.
        for (;;) {
          const r = this.mustReadRune()
          if (r === quote) {
            break
          }
          this.buf += $.runeToString(r)
        }
        return this.buf
      case 0x22: {
        // A double-quoted string keeps its quotes for Unquote to read the
        // backslash escapes.
        this.buf += '"'
        for (;;) {
          const r = this.mustReadRune()
          this.buf += $.runeToString(r)
          if (r === 0x5c) {
            // In a legal backslash escape only the character after the
            // backslash can itself be a backslash or a quote, so only that
            // one is protected here.
            this.buf += $.runeToString(this.mustReadRune())
          } else if (r === 0x22) {
            break
          }
        }
        const [result, err] = Unquote(this.buf)
        if (err !== null) {
          this.error(err)
        }
        return result
      }
    }
    this.errorString('expected quoted string')
  }

  // hexByte reads the next hex-encoded byte, reporting ok false when the
  // next rune is not a hex digit.
  private hexByte(): [number, boolean] {
    const rune1 = this.getRune()
    if (rune1 === eof) {
      return [0, false]
    }
    const value1 = hexDigit(rune1)
    if (value1 < 0) {
      this.unreadRune()
      return [0, false]
    }
    const value2 = hexDigit(this.mustReadRune())
    if (value2 < 0) {
      this.errorString('illegal hex digit')
    }
    return [(value1 << 4) | value2, true]
  }

  // hexString reads a run of hex pairs, which must hold at least one.
  private hexString(): string {
    this.notEOF()
    for (;;) {
      const [b, ok] = this.hexByte()
      if (!ok) {
        break
      }
      this.buf += String.fromCharCode(b)
    }
    if (this.buf.length === 0) {
      this.errorString('no hex data for %x string')
    }
    return this.buf
  }

  // scanPercent reads a literal percent sign.
  private scanPercent(): void {
    this.SkipSpace()
    this.notEOF()
    if (!this.accept('%')) {
      this.errorString('missing literal %')
    }
  }

  // Token implements ScanState by reading a run of runes that f accepts. A
  // nil f takes every rune that is not space, as Go's notSpace does.
  public Token(
    skipSpace: boolean,
    f: ((r: number) => boolean) | null,
  ): [Uint8Array, $.GoError] {
    try {
      this.buf = ''
      const accept = f ?? notSpace
      return [$.stringToBytes(this.token(skipSpace, accept)), null]
    } catch (err) {
      if (err instanceof scanError) {
        return [new Uint8Array(0), err.err]
      }
      throw err
    }
  }

  // ReadRune implements ScanState.
  public ReadRune(): [number, number, $.GoError] {
    try {
      const rune = this.readRune()
      return rune === null ? [0, 0, EOF] : [rune[0], rune[1], null]
    } catch (err) {
      if (err instanceof scanError) {
        return [0, 0, err.err]
      }
      throw err
    }
  }

  // UnreadRune implements ScanState.
  public UnreadRune(): $.GoError {
    this.unreadRune()
    return null
  }

  // Read implements ScanState, which Go never calls: a Scan method reads
  // runes or tokens.
  public Read(_buf: $.Bytes): [number, $.GoError] {
    return [
      0,
      $.newError("ScanState's Read should not be called. Use ReadRune"),
    ]
  }

  // Width implements ScanState, reporting the width of the item in hand.
  public Width(): [number, boolean] {
    if (this.maxWid === hugeWid) {
      return [0, false]
    }
    return [this.maxWid, true]
  }

  // scanOne scans one value for the verb into the argument arg.
  private scanOne(verb: number, arg: any): void {
    this.buf = ''
    // A value with its own Scan method scans itself.
    const custom = scannerOf(arg)
    if (custom !== null) {
      const err = custom.scan.call(custom.target, this, verb)
      if (isPromiseLike(err)) {
        // A scan cannot await a Scan method that suspends.
        this.errorString(
          'fmt.Scan: Scan method of ' + typeNameOf(arg) + ' suspended',
        )
      }
      if (err !== null) {
        // An end of the input inside a Scan method is an error, as Go
        // turns io.EOF into io.ErrUnexpectedEOF.
        this.error(err === EOF ? ErrUnexpectedEOF : err)
      }
      return
    }
    const dest = scanDestination(arg)
    if (typeof dest === 'string') {
      this.errorString(dest)
    }
    if (dest === null) {
      // Go names the type of the value that is not a pointer.
      this.errorString('type not a pointer: ' + typeNameOf(arg))
    }
    const { ref, kind, typeName } = dest
    switch (kind) {
      case 'bool':
        ref.value = this.scanBool(verb)
        return
      case 'complex128':
        ref.value = this.scanComplex(verb, 128)
        return
      case 'complex64':
        ref.value = $.complex64(this.scanComplex(verb, 64))
        return
      case 'int':
        ref.value = intValue(this.scanInt(verb, 64), ref)
        return
      case 'int8':
        ref.value = intValue(this.scanInt(verb, 8), ref)
        return
      case 'int16':
        ref.value = intValue(this.scanInt(verb, 16), ref)
        return
      case 'int32':
        ref.value = intValue(this.scanInt(verb, 32), ref)
        return
      case 'int64':
        ref.value = intValue(this.scanInt(verb, 64), ref)
        return
      case 'uint':
        ref.value = uintValue(this.scanUint(verb, 64), ref)
        return
      case 'uint8':
        ref.value = uintValue(this.scanUint(verb, 8), ref)
        return
      case 'uint16':
        ref.value = uintValue(this.scanUint(verb, 16), ref)
        return
      case 'uint32':
        ref.value = uintValue(this.scanUint(verb, 32), ref)
        return
      case 'uint64':
        ref.value = uintValue(this.scanUint(verb, 64), ref)
        return
      case 'uintptr':
        ref.value = uintValue(this.scanUint(verb, 64), ref)
        return
      case 'float32':
        this.okVerb(verb, floatVerbs, 'float32')
        this.SkipSpace()
        this.notEOF()
        ref.value = Math.fround(this.convertFloat(this.floatToken(), 32))
        return
      case 'float64':
        this.okVerb(verb, floatVerbs, 'float64')
        this.SkipSpace()
        this.notEOF()
        ref.value = this.convertFloat(this.floatToken(), 64)
        return
      case 'string':
        ref.value = this.convertString(verb)
        return
      case '[]byte': {
        // The string is scanned first so that the slice is its own copy.
        const text = this.convertString(verb)
        ref.value = $.stringToBytes(text)
        return
      }
    }
    this.errorString("can't scan type: " + typeName)
  }

  // finish gives an unused rune back to the reader after a scan.
  private *finish(
    scan: Generator<unknown, [number, $.GoError], any>,
  ): Generator<unknown, [number, $.GoError], any> {
    const result = yield* scan
    yield this.feed?.release(this.pos)
    return result
  }

  // run drives a scan and returns a promise only if the reader suspends.
  private run(
    scan: Generator<unknown, [number, $.GoError], any>,
  ): [number, $.GoError] {
    return $.runCallbacks(this.feed === null ? scan : this.finish(scan))
  }

  // doScan does the work of Scan and Scanln, without a format.
  public doScan(args: any[]): [number, $.GoError] {
    return this.run(this.scanAll(args))
  }

  private *scanAll(args: any[]): Generator<unknown, [number, $.GoError], any> {
    let numProcessed = 0
    try {
      for (const arg of args) {
        yield* this.step(() => this.scanOne(0x76, arg)) // 'v'
        numProcessed++
      }
      // Scanln wants a newline or the end of the input after the last item.
      if (this.nlIsEnd) {
        yield* this.step(() => this.endOfLine())
      }
      return [numProcessed, null]
    } catch (err) {
      return [numProcessed, recovered(err)]
    }
  }

  // endOfLine reads up to a newline or the end of the input, past spaces.
  private endOfLine(): void {
    for (;;) {
      const r = this.getRune()
      if (r === 0x0a || r === eof) {
        return
      }
      if (!isSpace(r)) {
        this.errorString('expected newline')
      }
    }
  }

  // advance matches the input against the format, returning the number of
  // bytes (sic) of format that matched. A zero says the format starts with a
  // verb or the input is at its end, and a negative that they differ. The
  // format is decoded rune by rune, as utf8.DecodeRuneInString decodes it, so
  // a literal outside ASCII matches the same rune of the input.
  private advance(format: string, at: number): number {
    let i = at
    const end = format.length
    while (i < end) {
      let [fmtc, w] = $.decodeRuneInString(format, i)

      // Space in the format matches a run of space in the input. A newline
      // in the format matches zero or more spaces and then a newline or the
      // end of the input; spaces before it collapse into it.
      if (isSpace(fmtc)) {
        let newlines = 0
        let trailingSpace = false
        while (isSpace(fmtc) && i < end) {
          if (fmtc === 0x0a) {
            newlines++
            trailingSpace = false
          } else {
            trailingSpace = true
          }
          i += w
          ;[fmtc, w] = $.decodeRuneInString(format, i)
        }
        for (let j = 0; j < newlines; j++) {
          let inputc = this.getRune()
          while (isSpace(inputc) && inputc !== 0x0a) {
            inputc = this.getRune()
          }
          if (inputc !== 0x0a && inputc !== eof) {
            this.errorString('newline in format does not match input')
          }
        }
        if (trailingSpace) {
          let inputc = this.getRune()
          if (newlines === 0) {
            // A space that did not follow a newline must match at least one
            // space or the end of the input.
            if (!isSpace(inputc) && inputc !== eof) {
              this.errorString('expected space in input to match format')
            }
            if (inputc === 0x0a) {
              this.errorString('newline in input does not match format')
            }
          }
          while (isSpace(inputc) && inputc !== 0x0a) {
            inputc = this.getRune()
          }
          if (inputc !== eof) {
            this.unreadRune()
          }
        }
        continue
      }

      // Verbs.
      if (fmtc === 0x25) {
        // '%' at the end of the format is an error.
        if (i + w === end) {
          this.errorString('missing verb: % at end of format string')
        }
        // %% acts as a real percent sign.
        if ($.decodeRuneInString(format, i + w)[0] !== 0x25) {
          return i - at
        }
        i += w
      }

      // Literals.
      const inputc = this.mustReadRune()
      if (fmtc !== inputc) {
        this.unreadRune()
        return -1
      }
      i += w
    }
    return i - at
  }

  // doScanf does the work of Scanf.
  public doScanf(format: string, args: any[]): [number, $.GoError] {
    return this.run(this.scanFormat(format, args))
  }

  private *scanFormat(
    format: string,
    args: any[],
  ): Generator<unknown, [number, $.GoError], any> {
    let numProcessed = 0
    try {
      const end = format.length - 1
      // One item per non-trivial part of the format.
      for (let i = 0; i <= end; ) {
        const at = i
        const w = yield* this.step(() => this.advance(format, at))
        if (w > 0) {
          i += w
          continue
        }
        // Either the format and input differ, a verb is next, or the input
        // is at its end.
        if (format.charCodeAt(i) !== 0x25) {
          if (w < 0) {
            this.errorString('input does not match format')
          }
          // Otherwise the input ended; too many operands is reported below.
          break
        }
        i++ // '%' is one byte.

        // A width, as in %20s.
        const [width, widPresent, nexti] = parseNum(format, i, end)
        i = nexti
        this.maxWid = widPresent ? width : hugeWid

        // The verb is a rune of the format, which may be outside ASCII.
        const [verb, verbWidth] = $.decodeRuneInString(format, i)
        i += verbWidth

        if (verb !== 0x63) {
          yield* this.step(() => this.SkipSpace())
        }
        if (verb === 0x25) {
          yield* this.step(() => this.scanPercent())
          continue // No argument is consumed.
        }
        this.argLimit = this.limit
        const limitOfArg = this.count + this.maxWid
        if (limitOfArg < this.argLimit) {
          this.argLimit = limitOfArg
        }

        if (numProcessed >= args.length) {
          this.errorString(
            "too few operands for format '%" +
              format.slice(i - verbWidth) +
              "'",
          )
        }
        const arg = args[numProcessed]
        yield* this.step(() => this.scanOne(verb, arg))
        numProcessed++
        this.argLimit = this.limit
      }
      if (numProcessed < args.length) {
        this.errorString('too many operands')
      }
      return [numProcessed, null]
    } catch (err) {
      return [numProcessed, recovered(err)]
    }
  }
}

// recovered returns the Go error that a panic of the scanner carries, as
// Go's errorHandler does. Any other panic is thrown again.
function recovered(err: unknown): $.GoError {
  if (err instanceof scanError) {
    return err.err
  }
  if (err === EOF) {
    return EOF
  }
  throw err
}

// renumber stores the full text of the number in a conversion error, as Go
// replaces the part that was parsed.
function renumber(err: $.GoError, text: string): void {
  if (err instanceof NumError) {
    err.Num = text
  }
}

// hexDigit returns the value of a hexadecimal digit rune, or -1 when r is
// not one.
function hexDigit(r: number): number {
  if (r >= 0x30 && r <= 0x39) {
    return r - 0x30
  }
  if (r >= 0x61 && r <= 0x66) {
    return r - 0x61 + 10
  }
  if (r >= 0x41 && r <= 0x46) {
    return r - 0x41 + 10
  }
  return -1
}

// ldexp returns frac times 2 to the exp, as math.Ldexp does. It is here so
// that a program that scans a number with a power-of-two exponent does not
// ship the whole math package.
function ldexp(frac: number, exp: number): number {
  if (frac === 0 || !Number.isFinite(frac)) {
    return frac
  }
  // A subnormal frac is scaled to a normal one first, so that the product
  // rounds once.
  if (Math.abs(frac) < 2 ** -1022) {
    frac *= 2 ** 52
    exp -= 52
  }
  if (exp > 1023) {
    return frac < 0 ? -Infinity : Infinity
  }
  if (exp < -1074) {
    return frac < 0 ? -0 : 0
  }
  // Every power of two from the smallest subnormal to the largest float is
  // exact, so the one product rounds the result once, as Go's Ldexp does.
  return frac * 2 ** exp
}

// parseNum reads the width of a verb, as Go's parsenum does: the value, or 0
// when there is no number or it is too large, whether there was one, and the
// offset after it.
function parseNum(
  s: string,
  start: number,
  end: number,
): [number, boolean, number] {
  if (start >= end) {
    return [0, false, end]
  }
  let num = 0
  let isnum = false
  let i = start
  for (; i < end; i++) {
    const digits = s.charCodeAt(i) - 0x30
    if (digits < 0 || digits > 9) {
      break
    }
    if (num > 1e6) {
      // A crazy long number overflows.
      return [0, false, end]
    }
    num = num * 10 + digits
    isnum = true
  }
  return [num, isnum, i]
}

// The types the scanner fills, by the name of their kind.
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

type destination = {
  ref: $.VarRef<any>
  kind: string
  typeName: string
}

// scanDestination returns the variable that a scan argument points to and
// the kind of its element type, or the error text Go reports for an argument
// it cannot scan, or null for a value that is not a pointer at all.
function scanDestination(target: any): destination | string | null {
  const ref = refOf(target)
  if (ref === null) {
    return null
  }
  const typeName: string =
    typeof target.__goType === 'string' ? target.__goType : ''
  const info = target.__goTypeInfo
  const pointer =
    typeof info === 'string' || info === undefined ?
      $.resolveTypeInfo(info)
    : info
  // Go reads the element of a pointer argument.
  const elem =
    pointer !== undefined && pointer.kind === $.TypeKind.Pointer ?
      $.resolveTypeInfo(pointer.elemType)
    : undefined
  const elemName = $.typeInfoGoString(elem)
  if (elem === undefined && !typeName.startsWith('*')) {
    return null
  }

  // The kinds the scanner fills write through a pointer or a byte slice.
  let kind: string | undefined
  if (elem !== undefined) {
    switch (elem.kind) {
      case $.TypeKind.Basic:
        kind = elem.name
        break
      case $.TypeKind.Slice:
        if (isByteType($.resolveTypeInfo(elem.elemType))) {
          kind = '[]byte'
        }
        break
    }
  }
  if (kind === undefined) {
    // Without type information the shape of the name says the kind.
    const bare = typeName.startsWith('*') ? typeName.slice(1) : typeName
    if (bare in scanIntKinds || /^(float32|float64|bool|string)$/.test(bare)) {
      kind = bare
    } else if (bare === '[]byte' || bare === '[]uint8') {
      kind = '[]byte'
    } else if (bare === 'complex64' || bare === 'complex128') {
      kind = bare
    }
  }
  if (kind === undefined) {
    // A named type is known by the value it holds.
    switch (typeof ref.value) {
      case 'number':
        kind = 'float64'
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
  if (kind === undefined) {
    return "can't scan type: " + (typeName || goTypeName(pointer))
  }
  return {
    ref,
    kind,
    typeName: typeName || goTypeName(pointer) || elemName || '',
  }
}

// typeNameOf returns the Go type of a value that a scan argument holds
// without a pointer to write through.
function typeNameOf(arg: any): string {
  if (arg === null || arg === undefined) {
    return '<nil>'
  }
  if (typeof arg === 'object' && typeof arg.__goType === 'string') {
    return arg.__goType
  }
  switch (typeof arg) {
    case 'number':
      return 'int'
    case 'bigint':
      return 'int64'
    case 'string':
      return 'string'
    case 'boolean':
      return 'bool'
  }
  return 'interface {}'
}

// refOf returns the variable that a scan argument points to, or null for a
// value that is not a pointer.
function refOf(target: any): $.VarRef<any> | null {
  if ($.isVarRef(target)) {
    return target
  }
  if (
    target !== null &&
    typeof target === 'object' &&
    $.isVarRef(target.__goValue)
  ) {
    return target.__goValue
  }
  return null
}

// isPromiseLike reports whether a result is a promise, as a Scan method of
// a compiled type returns when it awaits.
function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as { then?: unknown }).then === 'function'
  )
}

// scannerOf returns the Scan method of a scan argument whose type has one,
// with the value it is called on.
function scannerOf(target: any): {
  target: any
  scan: (state: unknown, verb: number) => $.GoError
} | null {
  if (target === null || typeof target !== 'object') {
    return null
  }
  const value = refOf(target)
  // A pointer to the value scans it, as a value receiver does.
  const receiver = value === null ? target : value.value
  if (receiver === null || typeof receiver !== 'object') {
    return null
  }
  const scan = (receiver as any).Scan
  if (typeof scan !== 'function') {
    return null
  }
  // A struct's field of the name is not a method, and a value does not have
  // the methods of a pointer receiver.
  const info = $.resolveTypeInfo(receiver.constructor?.__typeInfo)
  if (info !== undefined && info.kind === $.TypeKind.Struct) {
    if (info.fields.some((field) => field.name === 'Scan')) {
      return null
    }
    const valueReceiver =
      typeof target.__goType === 'string' &&
      !target.__goType.startsWith('*') &&
      $.isMarkedAsStructValue(receiver)
    if (
      info.methods.some((m) => m.name === 'Scan' && m.pointerReceiver) &&
      valueReceiver
    ) {
      return null
    }
  }
  return { target: receiver, scan }
}

// isByteType reports whether the type is uint8, the element type of []byte.
function isByteType(info: $.TypeInfo | undefined): boolean {
  return (
    info !== undefined &&
    info.kind === $.TypeKind.Basic &&
    info.name === 'uint8'
  )
}

// goTypeName returns the Go type of a type info, or the name of its type.
function goTypeName(info: $.TypeInfo | undefined): string {
  return $.typeInfoGoString(info) ?? ''
}

// intValue returns a scanned integer as the variable holds it: a bigint for
// a variable that holds a wide 64-bit value, and a number for the rest, whose
// width a number carries.
function intValue(value: bigint, ref: $.VarRef<any>): number | bigint {
  return typeof ref.value === 'bigint' ?
      BigInt.asIntN(64, value)
    : Number(BigInt.asIntN(64, value))
}

// uintValue returns a scanned unsigned integer as the variable holds it.
function uintValue(value: bigint, ref: $.VarRef<any>): number | bigint {
  return typeof ref.value === 'bigint' ?
      BigInt.asUintN(64, value)
    : Number(BigInt.asUintN(64, value))
}

// Sscan scans the argument string, storing successive space-separated values
// into successive arguments. Newlines count as space.
export function Sscan(str: string, ...a: any[]): [number, $.GoError] {
  return new scanner(str, true, false).doScan(a)
}

// Sscanln is like Sscan, but stops scanning at a newline and after the final
// item there must be a newline or the end of the input.
export function Sscanln(str: string, ...a: any[]): [number, $.GoError] {
  return new scanner(str, false, true).doScan(a)
}

// Sscanf scans the argument string, storing successive space-separated values
// into successive arguments as the format determines. Newlines in the input
// must match newlines in the format.
export function Sscanf(
  str: string,
  format: string,
  ...a: any[]
): [number, $.GoError] {
  return new scanner(str, false, false).doScanf(format, a)
}

// newFeed returns the feed of the reader r.
function newFeed(r: any): runeFeed {
  return new runeFeed($.pointerValueOrNil(r))
}

// stdin reads the standard input of the host.
const stdin = {
  Read(b: Uint8Array): readResult {
    try {
      const n = $.getHostRuntime().readFD(0, b)
      return n === null || n === 0 ? [0, EOF] : [n, null]
    } catch (err) {
      return [0, $.newError('read /dev/stdin: ' + (err as Error).message)]
    }
  },
}

// Fscan scans text read from r, storing successive space-separated values
// into successive arguments. Newlines count as space. It returns a promise
// if a call of the reader does.
export function Fscan(r: any, ...a: any[]): [number, $.GoError] {
  return new scanner('', true, false, newFeed(r)).doScan(a)
}

// Fscanln is like Fscan, but stops scanning at a newline and after the final
// item there must be a newline or the end of the input.
export function Fscanln(r: any, ...a: any[]): [number, $.GoError] {
  return new scanner('', false, true, newFeed(r)).doScan(a)
}

// Fscanf scans text read from r, storing successive space-separated values
// into successive arguments as the format determines.
export function Fscanf(
  r: any,
  format: string,
  ...a: any[]
): [number, $.GoError] {
  return new scanner('', false, false, newFeed(r)).doScanf(format, a)
}

// Scan scans text read from standard input as Fscan does.
export function Scan(...a: any[]): [number, $.GoError] {
  return Fscan(stdin, ...a)
}

// Scanln scans text read from standard input as Fscanln does.
export function Scanln(...a: any[]): [number, $.GoError] {
  return Fscanln(stdin, ...a)
}

// Scanf scans text read from standard input as Fscanf does.
export function Scanf(format: string, ...a: any[]): [number, $.GoError] {
  return Fscanf(stdin, format, ...a)
}
