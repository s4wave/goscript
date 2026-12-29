import * as $ from '@goscript/builtin/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import * as strconv from '@goscript/strconv/index.js'

import type { Request, Response } from './client.js'
import {
  CanonicalHeaderKey,
  ErrBodyReadAfterClose,
  ErrLineTooLong,
  Header,
  Header_Del,
  type HeaderMap,
  Header_Set,
  Header_Write,
  isToken,
  NoBody,
} from './wire.js'

// This file reads and writes requests and responses as HTTP/1.x has them on the
// wire: the header, and the body with the length or the chunks it is sent in.

type message = Request | Response

// A reader has the methods of *bufio.Reader that read messages. The package
// itself is compiled from Go, so that it is not among the overrides.
export type reader = {
  Buffered(): number
  Discard(n: number): io.Awaitable<[number, $.GoError]>
  Peek(n: number): io.Awaitable<[$.Bytes, $.GoError]>
  Read(p: $.Bytes): io.Awaitable<io.IOResult>
  ReadLine(): io.Awaitable<[$.Bytes, boolean, $.GoError]>
  ReadSlice(delim: number): io.Awaitable<[$.Bytes, $.GoError]>
}

// A connReader is a reader of a connection that http itself has made.
export class connReader implements reader {
  private buf = new Uint8Array(4096)
  private start = 0
  private end = 0
  private err: $.GoError = null

  constructor(private readonly conn: Exclude<io.Reader, null>) {}

  Buffered(): number {
    return this.end - this.start
  }

  // fill reads more, and reports whether there was any.
  private async fill(): Promise<boolean> {
    if (this.start > 0) {
      this.buf.copyWithin(0, this.start, this.end)
      this.end -= this.start
      this.start = 0
    }
    while (this.err === null && this.end < this.buf.length) {
      const [n, err] = await this.conn.Read(this.buf.subarray(this.end))
      this.end += n
      this.err = err
      if (n > 0) {
        return true
      }
    }
    return false
  }

  async Peek(n: number): Promise<[$.Bytes, $.GoError]> {
    while (this.Buffered() < n && (await this.fill())) {
      // fill has read more.
    }
    const bytes = this.buf.slice(this.start, Math.min(this.start + n, this.end))
    return [bytes, bytes.length < n ? (this.err ?? io.ErrShortBuffer) : null]
  }

  async Discard(n: number): Promise<[number, $.GoError]> {
    const [bytes, err] = await this.Peek(n)
    this.start += $.len(bytes)
    return [$.len(bytes), err]
  }

  async Read(p: $.Bytes): Promise<io.IOResult> {
    if ($.len(p) > 0 && this.Buffered() === 0 && !(await this.fill())) {
      return [0, this.err]
    }
    const n = $.copy(p, this.buf.slice(this.start, this.end))
    this.start += n
    return [n, null]
  }

  async ReadSlice(delim: number): Promise<[$.Bytes, $.GoError]> {
    for (;;) {
      const at = this.buf.subarray(this.start, this.end).indexOf(delim)
      if (at < 0 && (await this.fill())) {
        continue
      }
      const end = at < 0 ? this.end : this.start + at + 1
      const bytes = this.buf.slice(this.start, end)
      this.start = end
      return [bytes, at < 0 ? (this.err ?? ErrLineTooLong) : null]
    }
  }

  async ReadLine(): Promise<[$.Bytes, boolean, $.GoError]> {
    const [bytes, err] = await this.ReadSlice(10)
    const line = $.bytesToUint8Array(bytes)
    if (err !== null && (line.length === 0 || err !== ErrLineTooLong)) {
      return line.length === 0 ? [null, false, err] : [line, false, null]
    }
    if (err !== null) {
      return [line, true, null]
    }
    const cr = line.length > 1 && line[line.length - 2] === 13 ? 2 : 1
    return [line.subarray(0, line.length - cr), false, null]
  }
}

// A mimeError is a textproto.ProtocolError.
function mimeError(text: string): $.GoError {
  return $.namedValueInterfaceValue<$.GoError>(
    text,
    'textproto.ProtocolError',
    { Error: (e: string) => e },
    {
      kind: $.TypeKind.Basic,
      name: 'string',
      typeName: 'textproto.ProtocolError',
    },
  )
}

export function badStringError(what: string, value: string): $.GoError {
  return errors.New(`${what} ${strconv.Quote(value)}`)
}

function trim(s: string): string {
  return s.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '')
}

// An unsupportedTEError reports a Transfer-Encoding other than chunked.
class unsupportedTEError {
  constructor(private readonly text: string) {}

  Error(): string {
    return this.text
  }
}

function errUnsupportedTE(text: string): $.GoError {
  return $.interfaceValue<$.GoError>(
    new unsupportedTEError(text),
    '*http.unsupportedTEError',
    $.pointerType('http.unsupportedTEError'),
  )
}

// readLine reads a line without its end.
export async function readLine(r: reader): Promise<[string, $.GoError]> {
  let line = ''
  for (;;) {
    const [part, more, err] = await r.ReadLine()
    if (err !== null) {
      return ['', err]
    }
    line += $.bytesToString(part)
    if (!more) {
      return [line, null]
    }
  }
}

// startsWithSpace reports whether the next byte of r is a space or a tab.
async function startsWithSpace(r: reader): Promise<boolean> {
  const [next, err] = await r.Peek(1)
  const text = err === null ? $.bytesToString(next) : ''
  return text === ' ' || text === '\t'
}

// readHeader reads the lines of a header up to the empty line after it.
export async function readHeader(r: reader): Promise<[HeaderMap, $.GoError]> {
  const header: HeaderMap = new Header()
  if (await startsWithSpace(r)) {
    const [line, err] = await readLine(r)
    return [
      header,
      err ??
        mimeError('malformed MIME header initial line: ' + strconv.Quote(line)),
    ]
  }
  for (;;) {
    const [first, err] = await readLine(r)
    if (err !== null || first === '') {
      return [header, err]
    }
    if (!first.includes(':')) {
      return [
        header,
        mimeError(
          'malformed MIME header: missing colon: ' + strconv.Quote(first),
        ),
      ]
    }

    // A line that starts with a space continues the one before it.
    let line = trim(first)
    while (await startsWithSpace(r)) {
      const [next, err] = await readLine(r)
      line += ' ' + (err === null ? trim(next) : '')
    }

    const colon = line.indexOf(':')
    const name = line.slice(0, colon)
    const value = line.slice(colon + 1)
    if (!/^[!#$%&'*+\-.^_`|~0-9A-Za-z ]+$/.test(name) || !validValue(value)) {
      return [
        header,
        mimeError('malformed MIME header line: ' + strconv.Quote(line)),
      ]
    }
    const key = CanonicalHeaderKey(name)
    header.set(
      key,
      $.append(header.get(key) ?? null, value.replace(/^[ \t]+/, '')),
    )
  }
}

// validValue reports whether value has no control character but a tab.
function validValue(value: string): boolean {
  // eslint-disable-next-line no-control-regex
  return !/[\x00-\x08\x0a-\x1f\x7f]/.test(value)
}

// ParseHTTPVersion parses an HTTP version of one digit each, such as HTTP/1.1.
export function ParseHTTPVersion(vers: string): [number, number, boolean] {
  const match = /^HTTP\/(\d)\.(\d)$/.exec(vers)
  return match === null ?
      [0, 0, false]
    : [Number(match[1]), Number(match[2]), true]
}

function headerValues(header: Header, key: string): string[] {
  return $.asArray(header?.get(key) ?? null)
}

// hasToken reports whether one of the comma separated values of the header key
// is token.
function hasToken(header: Header, key: string, token: string): boolean {
  return headerValues(header, key).some((value) =>
    value.split(',').some((part) => trim(part).toLowerCase() === token),
  )
}

// shouldClose reports whether the connection ends after the message.
export function shouldClose(
  major: number,
  minor: number,
  header: Header,
  removeCloseHeader = false,
): boolean {
  if (major < 1) {
    return true
  }
  const close = hasToken(header, 'Connection', 'close')
  if (major === 1 && minor === 0) {
    return close || !hasToken(header, 'Connection', 'keep-alive')
  }
  if (close && removeCloseHeader) {
    Header_Del(header, 'Connection')
  }
  return close
}

// fixPragmaCacheControl gives a header of HTTP/1.0 the one of HTTP/1.1.
export function fixPragmaCacheControl(header: HeaderMap): void {
  if (
    headerValues(header, 'Pragma')[0] === 'no-cache' &&
    !header.has('Cache-Control')
  ) {
    Header_Set(header, 'Cache-Control', 'no-cache')
  }
}

// bodyAllowedForStatus reports whether a response with status can have a body.
export function bodyAllowedForStatus(status: number): boolean {
  return !((status >= 100 && status <= 199) || status === 204 || status === 304)
}

function isChunked(encoding: $.Slice<string>): boolean {
  return $.len(encoding) > 0 && $.asArray(encoding)[0] === 'chunked'
}

// parseContentLength returns the length that the header gives, or -1.
function parseContentLength(header: Header): [bigint, $.GoError] {
  const values = headerValues(header, 'Content-Length')
  if (values.length === 0) {
    return [-1n, null]
  }
  const text = trim(values[0])
  if (text === '') {
    return [0n, badStringError('invalid empty Content-Length', text)]
  }
  const length = /^[0-9]+$/.test(text) ? BigInt(text) : -1n
  if (length < 0n || length >= 1n << 63n) {
    return [0n, badStringError('bad Content-Length', text)]
  }
  return [length, null]
}

// bodyLength returns the length of the body that follows the header, or -1 if
// it goes on to its last chunk or to the end of the connection. It refuses a
// message with two lengths, which two servers could split at different places.
function bodyLength(
  isResponse: boolean,
  status: number,
  method: string,
  header: Header,
  chunked: boolean,
): [bigint, $.GoError] {
  const values = headerValues(header, 'Content-Length')
  if (values.length > 1) {
    if (values.some((value) => trim(value) !== trim(values[0]))) {
      const quoted = values.map((value) => strconv.Quote(value)).join(' ')
      return [
        0n,
        errors.New(
          `http: message cannot contain multiple Content-Length headers; got [${quoted}]`,
        ),
      ]
    }
    Header_Set(header, 'Content-Length', trim(values[0]))
  }
  const [length, err] = parseContentLength(header)
  if (err !== null) {
    return [-1n, err]
  }

  // The status or the method of a response can tell that it has no body.
  if (isResponse && (method === 'HEAD' || !bodyAllowedForStatus(status))) {
    return [0n, null]
  }
  if (chunked) {
    Header_Del(header, 'Content-Length')
    return [-1n, null]
  }
  return [length < 0n && !isResponse ? 0n : length, null]
}

// announcedTrailer returns the keys of the trailer that the header announces.
function announcedTrailer(
  header: Header,
  chunked: boolean,
): [Header, $.GoError] {
  if (!chunked || !header?.has('Trailer')) {
    return [null, null]
  }
  const values = headerValues(header, 'Trailer')
  Header_Del(header, 'Trailer')
  const trailer: HeaderMap = new Header()
  for (const value of values) {
    for (const part of value.split(',')) {
      const key = CanonicalHeaderKey(trim(part))
      if (isFramingKey(key)) {
        return [null, badStringError('bad trailer key', key)]
      }
      if (key !== '') {
        trailer.set(key, null)
      }
    }
  }
  return [trailer.size === 0 ? null : trailer, null]
}

function isFramingKey(key: string): boolean {
  return (
    key === 'Transfer-Encoding' || key === 'Trailer' || key === 'Content-Length'
  )
}

// readTransfer sets the body of msg, whose header was read from r, and the
// fields that describe how it is sent.
export function readTransfer(msg: message, r: reader): $.GoError {
  const header = msg.Header
  const isResponse = 'StatusCode' in msg
  const status = isResponse ? msg.StatusCode : 200
  const method =
    isResponse ?
      ($.pointerValueOrNil(msg.Request)?.Method ?? 'GET')
    : msg.Method
  const close =
    isResponse ?
      shouldClose(msg.ProtoMajor, msg.ProtoMinor, header, true)
    : msg.Close

  // The only encoding is chunked, which HTTP/1.0 does not have.
  const encodings = headerValues(header, 'Transfer-Encoding')
  Header_Del(header, 'Transfer-Encoding')
  const chunked = encodings.length > 0 && msg.ProtoAtLeast(1, 1)
  if (chunked && encodings.length > 1) {
    const quoted = encodings.map((value) => strconv.Quote(value)).join(' ')
    return errUnsupportedTE(`too many transfer encodings: [${quoted}]`)
  }
  if (chunked && encodings[0].toLowerCase() !== 'chunked') {
    return errUnsupportedTE(
      `unsupported transfer encoding: ${strconv.Quote(encodings[0])}`,
    )
  }

  const [length, err] = bodyLength(isResponse, status, method, header, chunked)
  if (err !== null) {
    return err
  }
  const [trailer, trailerErr] = announcedTrailer(header, chunked)
  if (trailerErr !== null) {
    return trailerErr
  }
  msg.Trailer = trailer
  msg.ContentLength =
    isResponse && method === 'HEAD' ? parseContentLength(header)[0] : length
  msg.TransferEncoding = chunked ? $.arrayToSlice(['chunked']) : null
  msg.Close =
    close ||
    (isResponse && length === -1n && !chunked && bodyAllowedForStatus(status))

  // A response to HEAD tells about a body that it does not have.
  if (chunked) {
    const none =
      isResponse && (method === 'HEAD' || !bodyAllowedForStatus(status))
    msg.Body = none ? NoBody : new messageBody(new chunkedReader(r), msg, r)
  } else if (length > 0n) {
    msg.Body = new messageBody(new lengthReader(r, length))
  } else if (length < 0n && msg.Close) {
    msg.Body = new messageBody(r)
  } else {
    msg.Body = NoBody
  }
  return null
}

// lengthReader reads a body of a known length, and reports one that ends early.
class lengthReader implements io.Reader {
  constructor(
    private readonly r: reader,
    private left: bigint,
  ) {}

  async Read(p: $.Bytes): Promise<io.IOResult> {
    if (this.left === 0n) {
      return [0, io.EOF]
    }
    const count = BigInt($.len(p))
    const target = count > this.left ? $.goSlice(p, 0, Number(this.left)) : p
    const [n, err] = await this.r.Read(target)
    this.left -= BigInt(n)
    if (err === io.EOF && this.left > 0n) {
      return [n, io.ErrUnexpectedEOF]
    }
    return [n, err === null && this.left === 0n ? io.EOF : err]
  }
}

// chunkedReader reads the chunks of a body, up to the empty one.
class chunkedReader implements io.Reader {
  private left = 0
  private inChunk = false
  private err: $.GoError = null

  // excess counts the bytes that carry no data, of which a sender may not send
  // many times more than data.
  private excess = 0

  constructor(private readonly r: reader) {}

  async Read(p: $.Bytes): Promise<io.IOResult> {
    let n = 0
    while (this.err === null) {
      if (this.left === 0) {
        // Return what there is rather than wait for the next chunk.
        if (n > 0 && this.r.Buffered() < 3) {
          break
        }
        this.err = await this.nextChunk()
        continue
      }
      if (n === $.len(p)) {
        break
      }
      const target = $.goSlice(p, n, Math.min($.len(p), n + this.left))
      const [count, err] = await this.r.Read(target)
      n += count
      this.left -= count
      this.err = err === io.EOF ? io.ErrUnexpectedEOF : err
    }
    return [n, this.err]
  }

  // nextChunk reads the end of a chunk and the line that starts the next one.
  // It returns io.EOF for the empty chunk, which is the last.
  private async nextChunk(): Promise<$.GoError> {
    if (this.inChunk) {
      const end = new Uint8Array(2)
      const [, err] = await io.ReadFull(this.r, end)
      if (err !== null) {
        return err === io.EOF ? io.ErrUnexpectedEOF : err
      }
      if (end[0] !== 13 || end[1] !== 10) {
        return errors.New('malformed chunked encoding')
      }
      this.inChunk = false
    }

    const [bytes, err] = await this.r.ReadSlice(10)
    if (err !== null) {
      return (
        err === io.EOF ? io.ErrUnexpectedEOF
        : err.Error() === 'bufio: buffer full' ? ErrLineTooLong
        : err
      )
    }
    const line = $.bytesToString(bytes)
    const cr = line.indexOf('\r')
    if (cr === -1) {
      return errors.New('chunked line ends with bare LF')
    }
    if (cr !== line.length - 2) {
      return errors.New('invalid CR in chunked line')
    }
    if (cr >= 4096) {
      return ErrLineTooLong
    }

    // The length can have extensions after it, which are left out.
    const digits = line
      .slice(0, cr)
      .replace(/[ \t]+$/, '')
      .split(';', 1)[0]
    if (digits === '') {
      return errors.New('empty hex number for chunk length')
    }
    if (!/^[0-9a-fA-F]+$/.test(digits.slice(0, 16))) {
      return errors.New('invalid byte in chunk length')
    }
    if (digits.length > 16) {
      return errors.New(
        /[0-9a-fA-F]/.test(digits[16]) ?
          'http chunk length too large'
        : 'invalid byte in chunk length',
      )
    }
    this.left = Number.parseInt(digits, 16)
    this.excess = Math.max(this.excess + cr + 2 - 16 - 2 * this.left, 0)
    if (this.excess > 16 * 1024) {
      return errors.New('chunked encoding contains too much non-data')
    }
    this.inChunk = this.left > 0
    return this.left === 0 ? io.EOF : null
  }
}

// messageBody is the body of a message that was read. Close reads what is left
// of it, so that the next message on the connection can be read.
class messageBody implements io.ReadCloser {
  private ended = false
  private closed = false

  constructor(
    private readonly src: io.Reader,
    private readonly msg?: message,
    private readonly r?: reader,
  ) {}

  async Read(p: $.Bytes): Promise<io.IOResult> {
    if (this.closed) {
      return [0, ErrBodyReadAfterClose]
    }
    if (this.ended) {
      return [0, io.EOF]
    }
    let [n, err] = await this.src!.Read(p)
    if (err === io.EOF) {
      this.ended = true
      const trailerErr = await this.readTrailer()
      if (trailerErr !== null) {
        this.ended = false
        this.closed = true
        err = trailerErr
      }
    }
    return [n, err]
  }

  async Close(): Promise<$.GoError> {
    if (this.closed) {
      return null
    }
    let err: $.GoError = null
    if (!this.ended && !(this.r === undefined && this.isLast())) {
      ;[, err] = await io.Copy(io.Discard, {
        Read: (p: $.Bytes) => this.Read(p),
      })
    }
    this.closed = true
    return err
  }

  // isLast reports whether the connection ends with this body.
  private isLast(): boolean {
    return !(this.src instanceof lengthReader)
  }

  // readTrailer reads the header lines after the last chunk.
  private async readTrailer(): Promise<$.GoError> {
    const { msg, r } = this
    if (msg === undefined || r === undefined) {
      return null
    }
    const [next, err] = await r.Peek(2)
    if ($.bytesToString(next) === '\r\n') {
      await r.Discard(2)
      return null
    }
    const errTrailerEOF = errors.New('http: unexpected EOF reading trailer')
    if ($.len(next) < 2) {
      return errTrailerEOF
    }
    if (err !== null) {
      return err
    }

    // Find the end first, so that reading cannot stop in the middle.
    for (let size = 4; ; size++) {
      const [bytes, err] = await r.Peek(size)
      if ($.bytesToString(bytes).endsWith('\r\n\r\n')) {
        break
      }
      if (err !== null) {
        return errors.New('http: suspiciously long trailer after chunked body')
      }
    }
    const [trailer, headerErr] = await readHeader(r)
    if (headerErr !== null) {
      return headerErr === io.EOF ? errTrailerEOF : headerErr
    }
    if (msg.Trailer === null) {
      msg.Trailer = trailer
    } else {
      for (const [key, values] of trailer) {
        msg.Trailer.set(key, values)
      }
    }
    return null
  }
}

// writeString writes text, and returns the error of w or of a short write.
export async function writeString(
  w: Exclude<io.Writer, null>,
  text: string,
): Promise<$.GoError> {
  const [, err] = await w.Write($.stringToBytes(text))
  return err
}

// invalidHeader names the first field of header that cannot be sent, or ''.
export function invalidHeader(header: Header): string {
  for (const [key, values] of header ?? []) {
    if (!isToken(key)) {
      return 'field name ' + strconv.Quote(key)
    }
    if (!$.asArray(values).every(validValue)) {
      return 'field value for ' + strconv.Quote(key)
    }
  }
  return ''
}

// transferWriter writes the framing header of a message and its body.
export class transferWriter {
  private readonly isResponse: boolean
  private readonly toHead: boolean
  private readonly method: string
  private readonly header: Header
  private readonly close: boolean
  private readonly closer: io.Closer | null
  private body: io.Reader | null
  private length: bigint
  private encoding: $.Slice<string>
  private trailer: Header

  private constructor(msg: message) {
    this.isResponse = 'StatusCode' in msg
    this.method =
      'StatusCode' in msg ?
        ($.pointerValueOrNil(msg.Request)?.Method ?? '')
      : msg.Method || 'GET'
    this.toHead = this.isResponse && this.method === 'HEAD'
    this.header = msg.Header
    this.close = msg.Close
    this.body = msg.Body
    this.closer = msg.Body
    this.length = msg.ContentLength
    this.encoding = msg.TransferEncoding
    this.trailer = msg.Trailer
  }

  static async create(
    msg: message,
  ): Promise<[transferWriter | null, $.GoError]> {
    const t = new transferWriter(msg)
    if (!t.isResponse) {
      if (t.length !== 0n && msg.Body === null) {
        return [
          null,
          errors.New(`http: Request.ContentLength=${t.length} with nil Body`),
        ]
      }

      // A length of 0 with a body means that it is not known.
      if (msg.Body === null || msg.Body === NoBody) {
        t.length = 0n
      } else if (t.length === 0n) {
        t.length = -1n
      }
      if (t.length < 0n && $.len(t.encoding) === 0) {
        await t.chooseEncoding()
      }
    }
    if (t.toHead) {
      t.body = null
    } else if ((t.isResponse && !msg.ProtoAtLeast(1, 1)) || t.body === null) {
      t.encoding = null
    }
    if (isChunked(t.encoding)) {
      t.length = -1n
    } else {
      t.trailer = null
      if (t.body === null && !t.toHead) {
        t.length = 0n
      }
    }
    const invalid = invalidHeader(t.trailer)
    return invalid === '' ?
        [t, null]
      : [null, errors.New('net/http: invalid trailer ' + invalid)]
  }

  // chooseEncoding sends a body of unknown length in chunks. For a method that
  // usually has none, it first reads a byte to see whether there is one.
  private async chooseEncoding(): Promise<void> {
    if (this.method === 'CONNECT') {
      return
    }
    if (
      ['GET', 'HEAD', 'DELETE', 'OPTIONS', 'PROPFIND', 'SEARCH'].includes(
        this.method,
      )
    ) {
      const first = new Uint8Array(1)
      const [n, err] = await this.body!.Read(first)
      if (n === 0 && err === io.EOF) {
        this.body = null
        this.length = 0n
        return
      }
      this.body = new restReader(first.subarray(0, n), err, this.body)
    }
    this.encoding = $.arrayToSlice(['chunked'])
  }

  // sendsLength reports whether the header has a Content-Length.
  sendsLength(): boolean {
    if (isChunked(this.encoding) || this.length < 0n) {
      return false
    }
    if (this.length > 0n || ['POST', 'PUT', 'PATCH'].includes(this.method)) {
      return true
    }
    const identity =
      $.len(this.encoding) === 1 && $.asArray(this.encoding)[0] === 'identity'
    return identity && this.method !== 'GET' && this.method !== 'HEAD'
  }

  async writeHeader(w: Exclude<io.Writer, null>): Promise<$.GoError> {
    let text = ''
    if (this.close && !hasToken(this.header, 'Connection', 'close')) {
      text += 'Connection: close\r\n'
    }
    if (this.sendsLength()) {
      text += `Content-Length: ${this.length}\r\n`
    } else if (isChunked(this.encoding)) {
      text += 'Transfer-Encoding: chunked\r\n'
    }
    if (this.trailer !== null) {
      const keys = [...this.trailer.keys()].map(CanonicalHeaderKey)
      const bad = keys.find(isFramingKey)
      if (bad !== undefined) {
        return badStringError('invalid Trailer key', bad)
      }
      if (keys.length > 0) {
        text += `Trailer: ${keys.sort().join(',')}\r\n`
      }
    }
    return text === '' ? null : await writeString(w, text)
  }

  async writeBody(w: Exclude<io.Writer, null>): Promise<$.GoError> {
    let written = 0n
    let err: $.GoError = null
    if (this.body !== null) {
      if (isChunked(this.encoding)) {
        ;[written, err] = await io.Copy(new chunkedWriter(w), this.body)
        err ??= await writeString(w, '0\r\n')
      } else if (this.length === -1n) {
        ;[written, err] = await io.Copy(w, this.body)
      } else {
        ;[written, err] = await io.Copy(
          w,
          io.LimitReader(this.body, this.length),
        )
        if (err === null) {
          const [extra, extraErr] = await io.Copy(io.Discard, this.body)
          written += extra
          err = extraErr
        }
      }
    }
    const closeErr = (await this.closer?.Close()) ?? null
    err ??= closeErr
    if (err !== null || this.toHead) {
      return err
    }
    if (this.length !== -1n && this.length !== written) {
      return errors.New(
        `http: ContentLength=${this.length} with Body length ${written}`,
      )
    }
    if (!isChunked(this.encoding)) {
      return null
    }
    return (
      (await Header_Write(this.trailer, w)) ?? (await writeString(w, '\r\n'))
    )
  }
}

// chunkedWriter writes each slice of bytes as a chunk.
class chunkedWriter implements io.Writer {
  constructor(private readonly w: Exclude<io.Writer, null>) {}

  async Write(p: $.Bytes): Promise<io.IOResult> {
    const size = $.len(p)
    if (size === 0) {
      return [0, null]
    }
    let err = await writeString(this.w, size.toString(16) + '\r\n')
    if (err !== null) {
      return [0, err]
    }
    let n: number
    ;[n, err] = await this.w.Write(p)
    if (err === null && n !== size) {
      err = io.ErrShortWrite
    }
    return [n, err ?? (await writeString(this.w, '\r\n'))]
  }
}

// restReader reads bytes that were read already, and then the rest of r.
export class restReader implements io.Reader {
  constructor(
    private first: Uint8Array,
    private readonly err: $.GoError,
    private readonly r: io.Reader | null,
  ) {}

  Read(p: $.Bytes): io.Awaitable<io.IOResult> {
    if (this.first.length > 0) {
      const n = $.copy(p, this.first)
      this.first = this.first.subarray(n)
      return [n, null]
    }
    return this.err !== null ? [0, this.err] : this.r!.Read(p)
  }
}
