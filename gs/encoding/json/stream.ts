import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as io from '@goscript/io/index.js'

import { type DecodeOptions, unmarshal } from './decode.js'
import { marshal } from './encode.js'
import { SyntaxError, goError } from './errors.js'
import { type Token, delimToken } from './number.js'
import {
  indent,
  invalidCharacter,
  scanString,
  scanValue,
  skipSpace,
  unquote,
} from './scan.js'

// decoderReadSize is the size of each read from a Decoder's reader.
const decoderReadSize = 32 * 1024

// needMore is returned by a Decoder step that needs more input.
const needMore = Symbol('needMore')

// TokenState is what the input of a Decoder can go on with.
enum TokenState {
  TopValue,
  ArrayStart,
  ArrayValue,
  ArrayComma,
  ObjectStart,
  ObjectKey,
  ObjectColon,
  ObjectValue,
  ObjectComma,
}

// tokenContexts say where a character that does not fit a state is.
const tokenContexts: Record<TokenState, string> = {
  [TokenState.TopValue]: 'looking for beginning of value',
  [TokenState.ArrayStart]: 'looking for beginning of value',
  [TokenState.ArrayValue]: 'looking for beginning of value',
  [TokenState.ArrayComma]: 'after array element',
  [TokenState.ObjectStart]: 'looking for beginning of object key string',
  [TokenState.ObjectKey]: 'looking for beginning of object key string',
  [TokenState.ObjectColon]: 'after object key',
  [TokenState.ObjectValue]: 'looking for beginning of value',
  [TokenState.ObjectComma]: 'after object key:value pair',
}

export class Decoder {
  private readonly opts: DecodeOptions = {}

  // buf holds the input read so far and pos is the index of what is next in
  // it, so that each call takes one value and leaves the rest, as in Go.
  private buf = ''
  // tokenEnd is where the last token or value that it returned ends.
  private pos = 0
  private tokenEnd = 0
  private eof = false
  private err: $.GoError = null
  // failed is set when More found an error, peeked when it was called after the
  // last token, and ended when Token found the end of the input.
  private failed = false
  private peeked = false
  private ended = false
  private chunk = $.makeSlice<number>(decoderReadSize, undefined, 'byte')
  private state = TokenState.TopValue
  private readonly outer: TokenState[] = []

  // end searches each read for the end of the composite value or string at
  // pos, so that the value is not scanned again after each read.
  private readonly end = new ValueEnd()

  public constructor(private readonly reader: io.Reader) {}

  // readChunk reads the next chunk of input into buf. It returns a Promise
  // when the reader is asynchronous.
  private readChunk(): io.Awaitable<void> {
    return io.mapResult(this.reader.Read(this.chunk), ([n, err]) => {
      if (n > 0) {
        const text = $.bytesToString($.goSlice(this.chunk, 0, n))
        this.buf += text
        this.end.feed(text)
      }

      // Any error ends the input; only io.EOF is not reported.
      if (err !== null) {
        this.eof = true
        if (err !== io.EOF) {
          this.err = err
        }
      }
    })
  }

  // run calls step, reading more input while it returns needMore, so the
  // result is synchronous for a synchronous reader. While the value at pos
  // has not ended, run reads more without calling step, which would make the
  // buffer one string again.
  private run<T>(step: () => T | typeof needMore): io.Awaitable<T> {
    while (true) {
      if (this.eof || !this.end.waiting()) {
        const result = step()
        if (result !== needMore) {
          return result
        }
      }
      const read = this.readChunk()
      if (io.isAsync(read)) {
        return Promise.resolve(read).then(() => this.run(step))
      }
    }
  }

  // next moves to the next character after any space, and returns it.
  private next(): string | typeof needMore | null {
    this.pos = skipSpace(this.buf, this.pos)
    if (this.pos < this.buf.length) {
      return this.buf[this.pos]
    }
    return this.eof ? null : needMore
  }

  // literal returns the text that scan finds at pos and moves past it. It
  // throws a SyntaxError, which ends the Decoder, if it is malformed.
  private literal(
    scan: (text: string, i: number) => number,
  ): string | typeof needMore {
    this.end.scan(this.buf, this.pos)
    let end: number
    try {
      end = scan(this.buf, this.pos)
      // A number that reaches the end of the input so far may continue.
      if (!this.eof && end === this.buf.length && /\d$/.test(this.buf)) {
        return needMore
      }
    } catch (err) {
      if (!(err instanceof SyntaxError)) {
        throw err
      }
      if (err.truncated && !this.eof) {
        return needMore
      }
      this.end.stop()
      this.err ??= err.truncated ? io.ErrUnexpectedEOF : goError(err)
      throw this.err
    }
    const text = this.buf.slice(this.pos, end)
    this.end.stop()
    this.pos = end
    return text
  }

  // unexpected reports the character at pos, which does not fit the state.
  private unexpected(): never {
    return invalidCharacter(this.buf, this.pos, tokenContexts[this.state])
  }

  // separator moves past a comma or colon before the next key or value, if
  // there is one, and returns the character after it.
  private separator(): string | typeof needMore | null {
    for (;;) {
      const c = this.next()
      if (c === ',' && this.state === TokenState.ArrayComma) {
        this.state = TokenState.ArrayValue
      } else if (c === ',' && this.state === TokenState.ObjectComma) {
        this.state = TokenState.ObjectKey
      } else if (c === ':' && this.state === TokenState.ObjectColon) {
        this.state = TokenState.ObjectValue
      } else {
        return c
      }
      this.pos++
    }
  }

  private valueAllowed(): boolean {
    return (
      this.state === TokenState.TopValue ||
      this.state === TokenState.ArrayStart ||
      this.state === TokenState.ArrayValue ||
      this.state === TokenState.ObjectValue
    )
  }

  // returned records the end of a token or value that is returned.
  private returned(): void {
    this.tokenEnd = this.pos
    this.peeked = this.ended = false
  }

  // valueEnded sets the state after a value.
  private valueEnded(): void {
    if (this.state === TokenState.ObjectValue) {
      this.state = TokenState.ObjectComma
    } else if (this.state !== TokenState.TopValue) {
      this.state = TokenState.ArrayComma
    }
  }

  public Decode(v: unknown): io.Awaitable<$.GoError> {
    return this.run(() => {
      if (this.err !== null && (this.failed || !this.eof)) {
        return this.err
      }
      try {
        const c = this.separator()
        if (c === needMore) {
          return needMore
        }
        if (c === null) {
          return this.err ?? io.EOF
        }
        if (!this.valueAllowed()) {
          this.unexpected()
        }
        const text = this.literal(scanValue)
        if (text === needMore) {
          return needMore
        }
        this.valueEnded()
        this.returned()
        return unmarshal(text, v, this.opts, true)
      } catch (err) {
        return goError(err)
      }
    })
  }

  // Buffered returns the data remaining in the Decoder's buffer, without
  // reading more input, as in Go.
  public Buffered(): io.Reader {
    return bytes.NewBufferString(this.buf.slice(this.pos))!
  }

  public DisallowUnknownFields(): void {
    this.opts.disallowUnknownFields = true
  }

  public UseNumber(): void {
    this.opts.useNumber = true
  }

  // InputOffset returns the end of the last token, or the start of the next one
  // after a call of More or at the end of the input.
  public InputOffset(): bigint {
    const i = skipSpace(this.buf, this.tokenEnd)
    if ((!this.peeked && !this.ended) || i === this.buf.length) {
      return BigInt(this.tokenEnd)
    }
    const isSeparator = this.buf[i] === ',' || this.buf[i] === ':'
    return BigInt(this.ended && isSeparator ? i + 1 : i)
  }

  public More(): io.Awaitable<boolean> {
    return this.run(() => {
      const c = this.separatedNext()
      if (c === needMore) {
        return needMore
      }
      this.peeked = true
      if (c === null && this.err === null && this.outer.length > 0) {
        // The input ends in an array or object, which Go reports next.
        this.err = new SyntaxError({
          Offset: BigInt(this.buf.length),
          msg: 'unexpected end of JSON input',
        })
        this.failed = true
      }
      return this.failed || (c !== null && c !== ']' && c !== '}')
    })
  }

  // nextTokenPos returns the index after any space and separator at pos.
  private nextTokenPos(): number {
    const i = skipSpace(this.buf, this.pos)
    return this.buf[i] === ',' || this.buf[i] === ':' ?
        skipSpace(this.buf, i + 1)
      : i
  }

  // separatedNext returns the next character after any space and separator,
  // without moving past them.
  private separatedNext(): string | typeof needMore | null {
    const i = this.nextTokenPos()
    if (i < this.buf.length) {
      return this.buf[i]
    }
    return this.eof ? null : needMore
  }

  public Token(): io.Awaitable<[Token, $.GoError]> {
    return this.run((): [Token, $.GoError] | typeof needMore => {
      try {
        const token = this.token()
        if (token === needMore) {
          return needMore
        }
        this.returned()
        return [token, null]
      } catch (err) {
        this.ended ||= err === io.EOF
        return [null, goError(err)]
      }
    })
  }

  // token returns the next token and moves past it.
  private token(): Token | typeof needMore {
    if (this.err !== null && (this.failed || !this.eof)) {
      throw this.err
    }
    const c = this.separator()
    switch (c) {
      case needMore:
        return needMore
      case null:
        throw this.err ?? io.EOF
      case '[':
      case '{':
        if (!this.valueAllowed()) {
          this.unexpected()
        }
        this.outer.push(this.state)
        this.state = c === '[' ? TokenState.ArrayStart : TokenState.ObjectStart
        break
      case ']':
        if (
          this.state !== TokenState.ArrayStart &&
          this.state !== TokenState.ArrayComma
        ) {
          this.unexpected()
        }
        this.state = this.outer.pop()!
        this.valueEnded()
        break
      case '}':
        if (
          this.state !== TokenState.ObjectStart &&
          this.state !== TokenState.ObjectComma
        ) {
          this.unexpected()
        }
        this.state = this.outer.pop()!
        this.valueEnded()
        break
      default:
        return this.literalToken(c)
    }
    this.pos++
    return delimToken(c.charCodeAt(0))
  }

  // literalToken returns the key or value that starts with c.
  private literalToken(c: string): Token | typeof needMore {
    const isKey =
      this.state === TokenState.ObjectStart ||
      this.state === TokenState.ObjectKey
    if (isKey && /[-0-9tfn]/.test(c)) {
      const msg = 'object member name must be a string'
      throw new SyntaxError({ Offset: BigInt(this.pos), msg })
    }
    if (isKey ? c !== '"' : !this.valueAllowed()) {
      this.unexpected()
    }
    const text = this.literal(isKey ? scanString : scanValue)
    if (text === needMore) {
      return needMore
    }
    if (isKey) {
      this.state = TokenState.ObjectColon
      return unquote(text)
    }
    this.valueEnded()
    const value = $.varRef<unknown>(null)
    const err = unmarshal(text, value, this.opts, true)
    if (err !== null) {
      throw err
    }
    return value.value
  }
}

// ValueEnd searches the input that a Decoder reads for the end of the
// composite value or string it is decoding, so that the value is scanned only
// once it ends, or once the input read for it has doubled since it was last
// scanned, which reports a syntax error in it before its end. The value is
// then scanned in time linear in its size.
class ValueEnd {
  private start = -1
  private searching = false
  private depth = 0
  private inString = false
  private escaped = false
  private scannedLength = 0
  private unscanned = 0

  // scan records a scan of the value at start in text, starting the search
  // for its end at its first scan. A number or literal is short, so it is
  // scanned again after each read.
  public scan(text: string, start: number): void {
    // A scan of the same value only counts the input read since the last.
    if (start === this.start) {
      this.scannedLength += this.unscanned
      this.unscanned = 0
      return
    }

    // The first scan of a composite value or string starts the search.
    const c = text[start]
    this.start = start
    this.searching = c === '{' || c === '[' || c === '"'
    this.depth = 0
    this.inString = false
    this.escaped = false
    this.feed(text.slice(start))
    this.scannedLength = text.length - start
    this.unscanned = 0
  }

  // stop ends the search, once the value is consumed or malformed.
  public stop(): void {
    this.start = -1
    this.searching = false
  }

  // waiting reports whether the value has not ended and the input read
  // since its last scan is shorter than the input it had then.
  public waiting(): boolean {
    return this.searching && this.unscanned < this.scannedLength
  }

  // feed continues the search through text read for the value.
  public feed(text: string): void {
    this.unscanned += text.length
    for (let i = 0; this.searching && i < text.length; i++) {
      this.next(text.charCodeAt(i))
    }
  }

  // next continues the search with the next character code c, which ends
  // the value when it closes its string or balances its brackets.
  private next(c: number): void {
    // In a string, an escape skips the next character, and an unescaped
    // quote ends the string.
    if (this.inString) {
      if (this.escaped) {
        this.escaped = false
      } else if (c === 0x5c) {
        this.escaped = true
      } else if (c === 0x22) {
        this.inString = false
        this.searching = this.depth > 0
      }
      return
    }

    // Outside strings, the brackets nest.
    if (c === 0x22) {
      this.inString = true
    } else if (c === 0x7b || c === 0x5b) {
      this.depth++
    } else if (c === 0x7d || c === 0x5d) {
      this.searching = --this.depth > 0
    }
  }
}

export class Encoder {
  private escapeHTML = true
  private unit = ''
  private prefix = ''

  public constructor(private readonly writer: io.Writer) {}

  // Encode awaits the methods that suspend, as it is async itself (see
  // meta.json).
  public Encode(v: unknown): io.Awaitable<$.GoError> {
    return io.mapResult(marshal(v, this.escapeHTML), ([text, err]) => {
      if (err !== null) {
        return err
      }
      if (this.prefix !== '' || this.unit !== '') {
        text = indent(text, this.prefix, this.unit)
      }
      const data = $.stringToBytes(text + '\n')
      return io.mapResult(this.writer.Write(data), ([n, writeErr]) =>
        writeErr === null && n !== $.len(data) ? io.ErrShortWrite : writeErr,
      )
    })
  }

  public SetEscapeHTML(on: boolean): void {
    this.escapeHTML = on
  }

  public SetIndent(prefix: string, indent: string): void {
    this.prefix = prefix
    this.unit = indent
  }
}

export function NewDecoder(r: io.Reader): Decoder {
  return new Decoder(r)
}

export function NewEncoder(w: io.Writer): Encoder {
  return new Encoder(w)
}
