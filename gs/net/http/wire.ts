import * as $ from '@goscript/builtin/index.js'
import * as bytes from '@goscript/bytes/index.js'
import * as errors from '@goscript/errors/index.js'
import * as io from '@goscript/io/index.js'
import * as url from '@goscript/net/url/index.js'
import * as strings from '@goscript/strings/index.js'
import * as time from '@goscript/time/index.js'

import { pathUnescape } from './pattern.js'


export const StatusContinue = 100
export const StatusSwitchingProtocols = 101
export const StatusProcessing = 102
export const StatusEarlyHints = 103
export const StatusOK = 200
export const StatusCreated = 201
export const StatusAccepted = 202
export const StatusNonAuthoritativeInfo = 203
export const StatusNoContent = 204
export const StatusResetContent = 205
export const StatusPartialContent = 206
export const StatusMultiStatus = 207
export const StatusAlreadyReported = 208
export const StatusIMUsed = 226
export const StatusMultipleChoices = 300
export const StatusMovedPermanently = 301
export const StatusFound = 302
export const StatusSeeOther = 303
export const StatusNotModified = 304
export const StatusUseProxy = 305
export const StatusTemporaryRedirect = 307
export const StatusPermanentRedirect = 308
export const StatusBadRequest = 400
export const StatusUnauthorized = 401
export const StatusPaymentRequired = 402
export const StatusForbidden = 403
export const StatusNotFound = 404
export const StatusMethodNotAllowed = 405
export const StatusNotAcceptable = 406
export const StatusProxyAuthRequired = 407
export const StatusRequestTimeout = 408
export const StatusConflict = 409
export const StatusGone = 410
export const StatusLengthRequired = 411
export const StatusPreconditionFailed = 412
export const StatusRequestEntityTooLarge = 413
export const StatusRequestURITooLong = 414
export const StatusUnsupportedMediaType = 415
export const StatusRequestedRangeNotSatisfiable = 416
export const StatusExpectationFailed = 417
export const StatusTeapot = 418
export const StatusMisdirectedRequest = 421
export const StatusUnprocessableEntity = 422
export const StatusLocked = 423
export const StatusFailedDependency = 424
export const StatusTooEarly = 425
export const StatusUpgradeRequired = 426
export const StatusPreconditionRequired = 428
export const StatusTooManyRequests = 429
export const StatusRequestHeaderFieldsTooLarge = 431
export const StatusUnavailableForLegalReasons = 451
export const StatusInternalServerError = 500
export const StatusNotImplemented = 501
export const StatusBadGateway = 502
export const StatusServiceUnavailable = 503
export const StatusGatewayTimeout = 504
export const StatusHTTPVersionNotSupported = 505
export const StatusVariantAlsoNegotiates = 506
export const StatusInsufficientStorage = 507
export const StatusLoopDetected = 508
export const StatusNotExtended = 510
export const StatusNetworkAuthenticationRequired = 511

export const MethodGet = 'GET'
export const MethodHead = 'HEAD'
export const MethodPost = 'POST'
export const MethodPut = 'PUT'
export const MethodPatch = 'PATCH'
export const MethodDelete = 'DELETE'
export const MethodConnect = 'CONNECT'
export const MethodOptions = 'OPTIONS'
export const MethodTrace = 'TRACE'

export const DefaultMaxHeaderBytes = 1 << 20
export const DefaultMaxIdleConnsPerHost = 2
export const TimeFormat = 'Mon, 02 Jan 2006 15:04:05 GMT'
export const TrailerPrefix = 'Trailer:'

export class ProtocolError {
  public ErrorString: string

  constructor(errorString: string) {
    this.ErrorString = errorString
  }

  public Error(): string {
    return this.ErrorString
  }
}

export class MaxBytesError {
  public Limit: number

  constructor(init?: Partial<MaxBytesError>) {
    this.Limit = init?.Limit ?? 0
  }

  public Error(): string {
    return 'http: request body too large'
  }
}

export const ErrNotSupported = new ProtocolError('feature not supported')
export const ErrUnexpectedTrailer = new ProtocolError(
  'trailer header without chunked transfer encoding',
)
export const ErrMissingBoundary = new ProtocolError(
  'no multipart boundary param in Content-Type',
)
export const ErrNotMultipart = new ProtocolError(
  "request Content-Type isn't multipart/form-data",
)
export const ErrHeaderTooLong = new ProtocolError('header too long')
export const ErrShortBody = new ProtocolError('entity body too short')
export const ErrMissingContentLength = new ProtocolError(
  'missing ContentLength in HEAD response',
)
export const ErrBodyNotAllowed = errors.New(
  'http: request method or response status code does not allow body',
)
export const ErrBodyReadAfterClose = errors.New(
  'http: invalid Read on closed Body',
)
export const ErrContentLength = errors.New(
  'http: wrote more than the declared Content-Length',
)
export const ErrHandlerTimeout = errors.New('http: Handler timeout')
export const ErrHijacked = errors.New('http: connection has been hijacked')
export const ErrLineTooLong = errors.New('header line too long')
export const ErrMissingFile = errors.New('http: no such file')
export const ErrNoCookie = errors.New('http: named cookie not present')
export const ErrNoLocation = errors.New('http: no Location header in response')
export const ErrSchemeMismatch = errors.New(
  'http: server gave HTTP response to HTTPS client',
)
export const ErrServerClosed = errors.New('http: Server closed')
export const ErrAbortHandler = errors.New('net/http: abort Handler')
export const ErrSkipAltProtocol = errors.New(
  'net/http: skip alternate protocol',
)
export const ErrUseLastResponse = errors.New('net/http: use last response')
export const ErrWriteAfterFlush = errors.New('unused')
export const errBlankCookie = errors.New('http: blank cookie')
export const errEqualNotFoundInCookie = errors.New("http: '=' not found in cookie")
export const errInvalidCookieName = errors.New('http: invalid cookie name')
export const errInvalidCookieValue = errors.New('http: invalid cookie value')
export const errCookieNumLimitExceeded = errors.New(
  'http: number of cookies exceeded limit',
)
export const errCrossOriginRequest = errors.New(
  'cross-origin request detected from Sec-Fetch-Site header',
)
export const errCrossOriginRequestFromOldBrowser = errors.New(
  'cross-origin request detected, and/or browser is out of date: Sec-Fetch-Site is missing, and Origin does not match Host',
)
export const ServerContextKey = Symbol('net/http ServerContextKey')
export const LocalAddrContextKey = Symbol('net/http LocalAddrContextKey')

export type SameSite = number
export const SameSiteDefaultMode = 1
export const SameSiteLaxMode = 2
export const SameSiteStrictMode = 3
export const SameSiteNoneMode = 4

export type ConnState = number
export const StateNew = 0
export const StateActive = 1
export const StateIdle = 2
export const StateHijacked = 3
export const StateClosed = 4

export const statusTexts = new Map<number, string>([
  [StatusContinue, 'Continue'],
  [StatusSwitchingProtocols, 'Switching Protocols'],
  [StatusProcessing, 'Processing'],
  [StatusEarlyHints, 'Early Hints'],
  [StatusOK, 'OK'],
  [StatusCreated, 'Created'],
  [StatusAccepted, 'Accepted'],
  [StatusNonAuthoritativeInfo, 'Non-Authoritative Information'],
  [StatusNoContent, 'No Content'],
  [StatusResetContent, 'Reset Content'],
  [StatusPartialContent, 'Partial Content'],
  [StatusMultiStatus, 'Multi-Status'],
  [StatusAlreadyReported, 'Already Reported'],
  [StatusIMUsed, 'IM Used'],
  [StatusMultipleChoices, 'Multiple Choices'],
  [StatusMovedPermanently, 'Moved Permanently'],
  [StatusFound, 'Found'],
  [StatusSeeOther, 'See Other'],
  [StatusNotModified, 'Not Modified'],
  [StatusUseProxy, 'Use Proxy'],
  [StatusTemporaryRedirect, 'Temporary Redirect'],
  [StatusPermanentRedirect, 'Permanent Redirect'],
  [StatusBadRequest, 'Bad Request'],
  [StatusUnauthorized, 'Unauthorized'],
  [StatusPaymentRequired, 'Payment Required'],
  [StatusForbidden, 'Forbidden'],
  [StatusNotFound, 'Not Found'],
  [StatusMethodNotAllowed, 'Method Not Allowed'],
  [StatusNotAcceptable, 'Not Acceptable'],
  [StatusProxyAuthRequired, 'Proxy Authentication Required'],
  [StatusRequestTimeout, 'Request Timeout'],
  [StatusConflict, 'Conflict'],
  [StatusGone, 'Gone'],
  [StatusLengthRequired, 'Length Required'],
  [StatusPreconditionFailed, 'Precondition Failed'],
  [StatusRequestEntityTooLarge, 'Request Entity Too Large'],
  [StatusRequestURITooLong, 'Request URI Too Long'],
  [StatusUnsupportedMediaType, 'Unsupported Media Type'],
  [StatusRequestedRangeNotSatisfiable, 'Requested Range Not Satisfiable'],
  [StatusExpectationFailed, 'Expectation Failed'],
  [StatusTeapot, "I'm a teapot"],
  [StatusMisdirectedRequest, 'Misdirected Request'],
  [StatusUnprocessableEntity, 'Unprocessable Entity'],
  [StatusLocked, 'Locked'],
  [StatusFailedDependency, 'Failed Dependency'],
  [StatusTooEarly, 'Too Early'],
  [StatusUpgradeRequired, 'Upgrade Required'],
  [StatusPreconditionRequired, 'Precondition Required'],
  [StatusTooManyRequests, 'Too Many Requests'],
  [StatusRequestHeaderFieldsTooLarge, 'Request Header Fields Too Large'],
  [StatusUnavailableForLegalReasons, 'Unavailable For Legal Reasons'],
  [StatusInternalServerError, 'Internal Server Error'],
  [StatusNotImplemented, 'Not Implemented'],
  [StatusBadGateway, 'Bad Gateway'],
  [StatusServiceUnavailable, 'Service Unavailable'],
  [StatusGatewayTimeout, 'Gateway Timeout'],
  [StatusHTTPVersionNotSupported, 'HTTP Version Not Supported'],
  [StatusVariantAlsoNegotiates, 'Variant Also Negotiates'],
  [StatusInsufficientStorage, 'Insufficient Storage'],
  [StatusLoopDetected, 'Loop Detected'],
  [StatusNotExtended, 'Not Extended'],
  [StatusNetworkAuthenticationRequired, 'Network Authentication Required'],
])

export function StatusText(code: number): string {
  return statusTexts.get(code) ?? ''
}

// Header is a Go map type, so a nil Header is null. Reads treat nil as empty;
// writes to a nil Header panic like any Go nil map assignment.
export type Header = Map<string, $.Slice<string>> | null
export type HeaderMap = NonNullable<Header>
export type HeaderBox = { __goValue: HeaderValue }
export type HeaderValue = Header | $.VarRef<Header> | HeaderBox

export const Header = Map as {
  new (entries?: Iterable<readonly [string, $.Slice<string>]> | null): HeaderMap
}

export function CanonicalHeaderKey(s: string): string {
  return canonicalMIMEHeaderKey(s)
}

export function headerMap(h: HeaderValue): Header {
  if (h === null) {
    return null
  }
  let value: unknown = $.pointerValue(h as Header | $.VarRef<Header>)
  while (
    value !== null &&
    value !== undefined &&
    typeof value === 'object' &&
    '__goValue' in value
  ) {
    value = $.pointerValue((value as HeaderBox).__goValue)
  }
  return value as Header
}

// headerEntries iterates a Header's entries; a nil Header has none.
export function headerEntries(h: HeaderValue): Iterable<[string, $.Slice<string>]> {
  return headerMap(h)?.entries() ?? []
}

export function Header_Add(h: HeaderValue, key: string, value: string): void {
  const headers = headerMap(h)
  key = canonicalMIMEHeaderKey(key)
  const values = Array.from(headers?.get(key) ?? [])
  values.push(value)
  $.mapSet(headers, key, $.arrayToSlice(values))
}

export function Header_Del(h: HeaderValue, key: string): void {
  headerMap(h)?.delete(canonicalMIMEHeaderKey(key))
}

export function Header_Get(h: HeaderValue, key: string): string {
  return Header__get(h, canonicalMIMEHeaderKey(key))
}

export function Header_Set(h: HeaderValue, key: string, value: string): void {
  $.mapSet(headerMap(h), canonicalMIMEHeaderKey(key), $.arrayToSlice([value]))
}

export function Header_Values(h: HeaderValue, key: string): $.Slice<string> {
  return headerMap(h)?.get(canonicalMIMEHeaderKey(key)) ?? null
}

export function Header_Clone(h: HeaderValue): Header {
  const headers = headerMap(h)
  if (headers === null) {
    return null
  }
  const cloned = new Header()
  for (const [key, values] of headers.entries()) {
    cloned.set(key, $.arrayToSlice(Array.from(values ?? [])))
  }
  return cloned
}

export function Header_Write(
  h: HeaderValue,
  w: io.Writer,
): io.Awaitable<$.GoError> {
  return Header_WriteSubset(h, w, null)
}

export function Header_WriteSubset(
  h: HeaderValue,
  w: io.Writer,
  exclude: Map<string, boolean> | null,
): io.Awaitable<$.GoError> {
  return io.runIO(
    (function* (): Generator<
      io.Awaitable<io.IOResult>,
      $.GoError,
      io.IOResult
    > {
      for (const [key, values] of headerEntries(h)) {
        if (exclude?.get(key) === true) {
          continue
        }
        for (const value of Array.from(values ?? [])) {
          const [, err] = yield w.Write($.stringToBytes(`${key}: ${value}\r\n`))
          if (err != null) {
            return err
          }
        }
      }
      return null
    })(),
  )
}

export function Header__get(h: HeaderValue, key: string): string {
  const values = headerMap(h)?.get(key)
  return values == null || values.length === 0 ?
      ''
    : String($.arrayIndex(values, 0))
}

export function Header_has(h: HeaderValue, key: string): boolean {
  return headerMap(h)?.has(key) ?? false
}

export function Header_sortedKeyValues(
  h: HeaderValue,
  exclude: Map<string, boolean> | null,
): [Array<{ key: string; values: $.Slice<string> }>, null] {
  const values: Array<{ key: string; values: $.Slice<string> }> = []
  for (const [key, headerValues] of headerEntries(h)) {
    if (exclude?.get(key) === true) continue
    values.push({ key, values: headerValues })
  }
  values.sort((a, b) => $.stringCompare(a.key, b.key))
  return [values, null]
}

export function Header_write(
  h: HeaderValue,
  w: io.Writer,
  _trace: unknown,
): io.Awaitable<$.GoError> {
  return Header_WriteSubset(h, w, null)
}

export function Header_writeSubset(
  h: HeaderValue,
  w: io.Writer,
  exclude: Map<string, boolean> | null,
  _trace: unknown,
): io.Awaitable<$.GoError> {
  return Header_WriteSubset(h, w, exclude)
}

export type Dir = string

export interface ResponseWriter {
  Header(): Header | Promise<Header>
  Write(p: $.Slice<number>): [number, $.GoError] | Promise<[number, $.GoError]>
  WriteHeader(statusCode: number): void | Promise<void>
}

export interface CookieJar {
  SetCookies(u: any, cookies: $.Slice<Cookie | $.VarRef<Cookie> | null>): void
  Cookies(u: any): $.Slice<Cookie | $.VarRef<Cookie> | null>
}

export interface CloseNotifier {
  CloseNotify(): any
}

export function canonicalMIMEHeaderKey(key: string): string {
  let upper = true
  let out = ''
  for (let i = 0; i < key.length; i++) {
    const ch = key[i]
    if (ch === '-') {
      upper = true
      out += ch
      continue
    }
    out += upper ? ch.toUpperCase() : ch.toLowerCase()
    upper = false
  }
  return out
}

// urlFromEscaped returns the URL for an escaped path and raw query, keeping
// the escaped form in RawPath so that encoded slashes survive.
export function urlFromEscaped(escaped: string, rawQuery: string): url.URL {
  const u = new url.URL()
  u.Path = pathUnescape(escaped)
  u.RawPath = escaped
  u.RawQuery = rawQuery
  return u
}

export class responseBody implements io.ReadCloser {
  private reader: bytes.Reader

  constructor(data: $.Bytes) {
    this.reader = bytes.NewReader(Uint8Array.from(data ?? []))
  }

  public Read(p: $.Bytes): [number, $.GoError] {
    return this.reader.Read(p)
  }

  public Close(): $.GoError {
    return null
  }
}


export class noBody implements io.ReadCloser {
  public Read(_p: $.Bytes): [number, $.GoError] {
    return [0, io.EOF]
  }

  public Close(): $.GoError {
    return null
  }

  public clone(): noBody {
    return this
  }
}

export const NoBody: io.ReadCloser = new noBody()

export class Cookie {
  public Name: string
  public Value: string
  public Quoted: boolean
  public Path: string
  public Domain: string
  public Expires: time.Time
  public RawExpires: string
  public MaxAge: number
  public Secure: boolean
  public HttpOnly: boolean
  public SameSite: number
  public Partitioned: boolean
  public Raw: string
  public Unparsed: $.Slice<string>

  constructor(init?: Partial<Cookie>) {
    this.Name = init?.Name ?? ''
    this.Value = init?.Value ?? ''
    this.Quoted = init?.Quoted ?? false
    this.Path = init?.Path ?? ''
    this.Domain = init?.Domain ?? ''
    this.Expires = init?.Expires ?? new time.Time()
    this.RawExpires = init?.RawExpires ?? ''
    this.MaxAge = init?.MaxAge ?? 0
    this.Secure = init?.Secure ?? false
    this.HttpOnly = init?.HttpOnly ?? false
    this.SameSite = init?.SameSite ?? 0
    this.Partitioned = init?.Partitioned ?? false
    this.Raw = init?.Raw ?? ''
    this.Unparsed = init?.Unparsed ?? null
  }

  public String(): string {
    const parts = [
      `${this.Name}=${this.Quoted ? quoteCookieValue(this.Value) : this.Value}`,
    ]
    if (this.Path !== '') {
      parts.push(`Path=${this.Path}`)
    }
    if (this.Domain !== '') {
      parts.push(`Domain=${this.Domain}`)
    }
    if (this.MaxAge > 0) {
      parts.push(`Max-Age=${this.MaxAge}`)
    } else if (this.MaxAge < 0) {
      parts.push('Max-Age=0')
    }
    if (this.HttpOnly) {
      parts.push('HttpOnly')
    }
    if (this.Secure) {
      parts.push('Secure')
    }
    switch (this.SameSite) {
      case SameSiteLaxMode:
        parts.push('SameSite=Lax')
        break
      case SameSiteStrictMode:
        parts.push('SameSite=Strict')
        break
      case SameSiteNoneMode:
        parts.push('SameSite=None')
        break
    }
    if (this.Partitioned) {
      parts.push('Partitioned')
    }
    return parts.join('; ')
  }
}

export function quoteCookieValue(value: string): string {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
}

export function isToken(value: string): boolean {
  return /^[!#$%&'*+\-.^_`{}|~0-9A-Za-z]+$/.test(value)
}

export function validCookieValueByte(code: number): boolean {
  return (
    code >= 0x20 &&
    code < 0x7f &&
    code !== 0x22 &&
    code !== 0x3b &&
    code !== 0x5c
  )
}

export function parseCookieValue(
  raw: string,
  allowDoubleQuote: boolean,
): [string, boolean, boolean] {
  let value = raw
  let quoted = false
  if (
    allowDoubleQuote &&
    value.length > 1 &&
    value[0] === '"' &&
    value[value.length - 1] === '"'
  ) {
    value = value.slice(1, -1)
    quoted = true
  }
  for (let i = 0; i < value.length; i++) {
    if (!validCookieValueByte(value.charCodeAt(i))) {
      return ['', quoted, false]
    }
  }
  return [value, quoted, true]
}

export function asciiLower(value: string): [string, boolean] {
  for (let i = 0; i < value.length; i++) {
    if (value.charCodeAt(i) > 0x7f) {
      return ['', false]
    }
  }
  return [value.toLowerCase(), true]
}

export async function SetCookie(
  w: ResponseWriter | null,
  cookie: Cookie | $.VarRef<Cookie> | null,
): Promise<void> {
  const c = $.pointerValue<Cookie | null>(cookie)
  if (w == null || c == null) {
    return
  }
  Header_Add(await w.Header(), 'Set-Cookie', c.String())
}


export function ParseTime(text: string): [time.Time, $.GoError] {
  const date = new globalThis.Date(text)
  if (isNaN(date.getTime())) {
    return [
      new time.Time(),
      $.newError(`parsing time "${text}" as HTTP-date: cannot parse`),
    ]
  }
  return [time.UnixMilli(BigInt(date.getTime())), null]
}

const sigUTF16BE = new Uint8Array([0xfe, 0xff])
const sigUTF16LE = new Uint8Array([0xff, 0xfe])
const sigUTF8BOM = new Uint8Array([0xef, 0xbb, 0xbf])
const sigICO = new Uint8Array([0x00, 0x00, 0x01, 0x00])
const sigCUR = new Uint8Array([0x00, 0x00, 0x02, 0x00])
const sigPNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
const sigJPEG = new Uint8Array([0xff, 0xd8, 0xff])
const sigOGG = new Uint8Array([0x4f, 0x67, 0x67, 0x53, 0x00])
const sigMIDI = new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0x00, 0x00, 0x00, 0x06])
const sigWEBM = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3])
const sigTTF = new Uint8Array([0x00, 0x01, 0x00, 0x00])
const sigGZIP = new Uint8Array([0x1f, 0x8b, 0x08])
const sigZIP = new Uint8Array([0x50, 0x4b, 0x03, 0x04])
const sigRAR4 = new Uint8Array([0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x00])
const sigRAR5 = new Uint8Array([0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x01, 0x00])
const sigWASM = new Uint8Array([0x00, 0x61, 0x73, 0x6d])

export function DetectContentType(data: $.Slice<number>): string {
  const raw = $.readBytes(data as $.Bytes)
  const bytes = raw.length > 512 ? raw.subarray(0, 512) : raw
  const firstNonWS = firstNonWhitespace(bytes)
  const afterWS = firstNonWS === 0 ? bytes : bytes.subarray(firstNonWS)
  if (afterWS.length > 0 && afterWS[0] === 0x3c) {
    if (
      htmlSig(afterWS, '<!DOCTYPE HTML') ||
      htmlSig(afterWS, '<HTML') ||
      htmlSig(afterWS, '<HEAD') ||
      htmlSig(afterWS, '<SCRIPT') ||
      htmlSig(afterWS, '<IFRAME') ||
      htmlSig(afterWS, '<H1') ||
      htmlSig(afterWS, '<DIV') ||
      htmlSig(afterWS, '<FONT') ||
      htmlSig(afterWS, '<TABLE') ||
      htmlSig(afterWS, '<A') ||
      htmlSig(afterWS, '<STYLE') ||
      htmlSig(afterWS, '<TITLE') ||
      htmlSig(afterWS, '<B') ||
      htmlSig(afterWS, '<BODY') ||
      htmlSig(afterWS, '<BR') ||
      htmlSig(afterWS, '<P') ||
      startsWithASCII(afterWS, '<!--')
    ) {
      return 'text/html; charset=utf-8'
    }
    if (startsWithASCII(afterWS, '<?xml')) {
      return 'text/xml; charset=utf-8'
    }
  }
  if (startsWithASCII(bytes, '%PDF-')) {
    return 'application/pdf'
  }
  if (startsWithASCII(bytes, '%!PS-Adobe-')) {
    return 'application/postscript'
  }
  if (startsWithBytes(bytes, sigUTF16BE)) {
    return 'text/plain; charset=utf-16be'
  }
  if (startsWithBytes(bytes, sigUTF16LE)) {
    return 'text/plain; charset=utf-16le'
  }
  if (startsWithBytes(bytes, sigUTF8BOM)) {
    return 'text/plain; charset=utf-8'
  }
  if (startsWithBytes(bytes, sigICO) || startsWithBytes(bytes, sigCUR)) {
    return 'image/x-icon'
  }
  if (startsWithASCII(bytes, 'BM')) {
    return 'image/bmp'
  }
  if (startsWithASCII(bytes, 'GIF87a') || startsWithASCII(bytes, 'GIF89a')) {
    return 'image/gif'
  }
  if (isRIFFSignature(bytes, 'WEBPVP')) {
    return 'image/webp'
  }
  if (startsWithBytes(bytes, sigPNG)) {
    return 'image/png'
  }
  if (startsWithBytes(bytes, sigJPEG)) {
    return 'image/jpeg'
  }
  if (isFORMSignature(bytes, 'AIFF')) {
    return 'audio/aiff'
  }
  if (startsWithASCII(bytes, 'ID3')) {
    return 'audio/mpeg'
  }
  if (startsWithBytes(bytes, sigOGG)) {
    return 'application/ogg'
  }
  if (startsWithBytes(bytes, sigMIDI)) {
    return 'audio/midi'
  }
  if (isRIFFSignature(bytes, 'AVI ')) {
    return 'video/avi'
  }
  if (isRIFFSignature(bytes, 'WAVE')) {
    return 'audio/wave'
  }
  if (isMP4Signature(bytes)) {
    return 'video/mp4'
  }
  if (startsWithBytes(bytes, sigWEBM)) {
    return 'video/webm'
  }
  if (isEOTSignature(bytes)) {
    return 'application/vnd.ms-fontobject'
  }
  if (startsWithBytes(bytes, sigTTF)) {
    return 'font/ttf'
  }
  if (startsWithASCII(bytes, 'OTTO')) {
    return 'font/otf'
  }
  if (startsWithASCII(bytes, 'ttcf')) {
    return 'font/collection'
  }
  if (startsWithASCII(bytes, 'wOFF')) {
    return 'font/woff'
  }
  if (startsWithASCII(bytes, 'wOF2')) {
    return 'font/woff2'
  }
  if (startsWithBytes(bytes, sigGZIP)) {
    return 'application/x-gzip'
  }
  if (startsWithBytes(bytes, sigZIP)) {
    return 'application/zip'
  }
  if (startsWithBytes(bytes, sigRAR4) || startsWithBytes(bytes, sigRAR5)) {
    return 'application/x-rar-compressed'
  }
  if (startsWithBytes(bytes, sigWASM)) {
    return 'application/wasm'
  }
  for (let i = 0; i < afterWS.length; i++) {
    const byte = afterWS[i]
    if (
      byte <= 0x08 ||
      byte === 0x0b ||
      (byte >= 0x0e && byte <= 0x1a) ||
      (byte >= 0x1c && byte <= 0x1f)
    ) {
      return 'application/octet-stream'
    }
  }
  return 'text/plain; charset=utf-8'
}

export function firstNonWhitespace(data: Uint8Array): number {
  for (let i = 0; i < data.length; i++) {
    const byte = data[i]
    if (
      byte !== 0x09 &&
      byte !== 0x0a &&
      byte !== 0x0c &&
      byte !== 0x0d &&
      byte !== 0x20
    ) {
      return i
    }
  }
  return data.length
}

export function startsWithBytes(data: Uint8Array, prefix: Uint8Array): boolean {
  if (data.length < prefix.length) {
    return false
  }
  for (let i = 0; i < prefix.length; i++) {
    if (data[i] !== prefix[i]) {
      return false
    }
  }
  return true
}

export function startsWithASCII(data: Uint8Array, prefix: string): boolean {
  return asciiMatchesAt(data, 0, prefix)
}

export function asciiMatchesAt(
  data: Uint8Array,
  offset: number,
  text: string,
): boolean {
  if (data.length < offset + text.length) {
    return false
  }
  for (let i = 0; i < text.length; i++) {
    if (data[offset + i] !== text.charCodeAt(i)) {
      return false
    }
  }
  return true
}

export function isRIFFSignature(data: Uint8Array, form: string): boolean {
  return asciiMatchesAt(data, 0, 'RIFF') && asciiMatchesAt(data, 8, form)
}

export function isFORMSignature(data: Uint8Array, form: string): boolean {
  return asciiMatchesAt(data, 0, 'FORM') && asciiMatchesAt(data, 8, form)
}

export function isMP4Signature(data: Uint8Array): boolean {
  if (data.length < 12 || !asciiMatchesAt(data, 4, 'ftyp')) {
    return false
  }
  const boxSize =
    data[0] * 0x1000000 + data[1] * 0x10000 + data[2] * 0x100 + data[3]
  if (boxSize < 12 || data.length < boxSize || boxSize % 4 !== 0) {
    return false
  }
  for (let offset = 8; offset + 3 <= boxSize; offset += 4) {
    if (offset === 12) {
      continue
    }
    if (asciiMatchesAt(data, offset, 'mp4')) {
      return true
    }
  }
  return false
}

export function isEOTSignature(data: Uint8Array): boolean {
  return data.length >= 36 && data[34] === 0x4c && data[35] === 0x50
}

export function htmlSig(data: Uint8Array, sig: string): boolean {
  if (data.length < sig.length + 1) {
    return false
  }
  for (let i = 0; i < sig.length; i++) {
    const got = data[i] >= 0x61 && data[i] <= 0x7a ? data[i] & 0xdf : data[i]
    if (got !== sig.charCodeAt(i)) {
      return false
    }
  }
  const term = data[sig.length]
  return term === 0x20 || term === 0x3e
}

export function ParseHTTPVersion(vers: string): [number, number, boolean] {
  const match = /^HTTP\/(\d+)\.(\d+)$/.exec(vers)
  if (match == null) {
    return [0, 0, false]
  }
  return [Number(match[1]), Number(match[2]), true]
}

export function ParseCookie(line: string): [$.Slice<Cookie | null>, $.GoError] {
  const parts = line.trim().split(';')
  if (parts.length > 3000) {
    return [null, errCookieNumLimitExceeded]
  }
  if (parts.length === 1 && parts[0] === '') {
    return [null, errBlankCookie]
  }
  const cookies: Array<Cookie | null> = []
  for (const raw of parts) {
    const part = raw.trim()
    const eq = part.indexOf('=')
    if (eq < 0) {
      return [null, errEqualNotFoundInCookie]
    }
    const name = part.slice(0, eq)
    if (!isToken(name)) {
      return [null, errInvalidCookieName]
    }
    const [value, quoted, ok] = parseCookieValue(part.slice(eq + 1), true)
    if (!ok) {
      return [null, errInvalidCookieValue]
    }
    cookies.push(new Cookie({ Name: name, Value: value, Quoted: quoted }))
  }
  return [$.arrayToSlice(cookies), null]
}

export function ParseSetCookie(line: string): [Cookie | null, $.GoError] {
  const parts = line.trim().split(';')
  if (parts.length === 1 && parts[0] === '') {
    return [null, errBlankCookie]
  }
  const first = parts[0].trim()
  const eq = first.indexOf('=')
  if (eq < 0) {
    return [null, errEqualNotFoundInCookie]
  }
  const name = first.slice(0, eq).trim()
  if (!isToken(name)) {
    return [null, errInvalidCookieName]
  }
  const [value, quoted, ok] = parseCookieValue(first.slice(eq + 1), true)
  if (!ok) {
    return [null, errInvalidCookieValue]
  }
  const cookie = new Cookie({
    Name: name,
    Value: value,
    Quoted: quoted,
    Raw: line,
  })
  const unparsed: string[] = []
  for (const raw of parts.slice(1)) {
    const part = raw.trim()
    if (part === '') {
      continue
    }
    const attrEq = part.indexOf('=')
    const attr = attrEq < 0 ? part : part.slice(0, attrEq)
    const rawValue = attrEq < 0 ? '' : part.slice(attrEq + 1)
    const [lowerAttr, ascii] = asciiLower(attr)
    if (!ascii) {
      continue
    }
    const [attrValue, , attrOK] = parseCookieValue(rawValue, false)
    if (!attrOK) {
      unparsed.push(part)
      continue
    }
    switch (lowerAttr) {
      case 'samesite': {
        const [lowerValue, valueASCII] = asciiLower(attrValue)
        if (!valueASCII) {
          cookie.SameSite = SameSiteDefaultMode
          continue
        }
        switch (lowerValue) {
          case 'lax':
            cookie.SameSite = SameSiteLaxMode
            break
          case 'strict':
            cookie.SameSite = SameSiteStrictMode
            break
          case 'none':
            cookie.SameSite = SameSiteNoneMode
            break
          default:
            cookie.SameSite = SameSiteDefaultMode
            break
        }
        continue
      }
      case 'secure':
        cookie.Secure = true
        continue
      case 'httponly':
        cookie.HttpOnly = true
        continue
      case 'domain':
        cookie.Domain = attrValue
        continue
      case 'max-age': {
        if (!/^[+-]?\d+$/.test(attrValue)) {
          break
        }
        let secs = Number.parseInt(attrValue, 10)
        if (
          (secs !== 0 && attrValue[0] === '0') ||
          !Number.isSafeInteger(secs)
        ) {
          break
        }
        if (secs <= 0) {
          secs = -1
        }
        cookie.MaxAge = secs
        continue
      }
      case 'expires': {
        cookie.RawExpires = attrValue
        const parsed = new globalThis.Date(attrValue)
        if (Number.isNaN(parsed.getTime())) {
          break
        }
        cookie.Expires = time.UnixMilli(BigInt(parsed.getTime()))
        continue
      }
      case 'path':
        cookie.Path = attrValue
        continue
      case 'partitioned':
        cookie.Partitioned = true
        continue
    }
    unparsed.push(part)
  }
  cookie.Unparsed = unparsed.length === 0 ? null : $.arrayToSlice(unparsed)
  return [cookie, null]
}


export function splitRequestLine(line: string): [string, string, string] {
  const first = line.indexOf(' ')
  const last = line.lastIndexOf(' ')
  if (first <= 0 || last <= first) {
    return ['', '', '']
  }
  return [
    line.slice(0, first),
    line.slice(first + 1, last),
    line.slice(last + 1),
  ]
}

export function parseHTTPWire(wire: string): {
  startLine: string
  header: Header
  body: string
  error: $.GoError
} {
  const headerEnd = wire.indexOf('\r\n\r\n')
  const separatorLength = headerEnd >= 0 ? 4 : 2
  const fallbackHeaderEnd = headerEnd >= 0 ? headerEnd : wire.indexOf('\n\n')
  if (fallbackHeaderEnd < 0) {
    return {
      startLine: '',
      header: new Header(),
      body: '',
      error: badHTTPMessageError('malformed HTTP message'),
    }
  }
  const head = wire.slice(0, fallbackHeaderEnd).replace(/\r\n/g, '\n')
  const lines = head.split('\n')
  const startLine = lines.shift() ?? ''
  const header = new Header()
  let lastKey = ''
  for (const rawLine of lines) {
    if (rawLine === '') {
      continue
    }
    if ((rawLine[0] === ' ' || rawLine[0] === '\t') && lastKey !== '') {
      const values = Array.from(header.get(lastKey) ?? [])
      values[values.length - 1] =
        `${values[values.length - 1]} ${rawLine.trim()}`
      header.set(lastKey, $.arrayToSlice(values))
      continue
    }
    const colon = rawLine.indexOf(':')
    if (colon <= 0) {
      return {
        startLine: '',
        header: new Header(),
        body: '',
        error: badHTTPMessageError('malformed MIME header line'),
      }
    }
    lastKey = canonicalMIMEHeaderKey(rawLine.slice(0, colon).trim())
    Header_Add(header, lastKey, rawLine.slice(colon + 1).trim())
  }
  return {
    startLine,
    header,
    body: wire.slice(fallbackHeaderEnd + separatorLength),
    error: null,
  }
}

export function parseHTTPBody(
  header: Header,
  rawBody: string,
): {
  body: io.ReadCloser
  contentLength: bigint
  transferEncoding: $.Slice<string>
  error: $.GoError
} {
  const transferEncoding = Header_Get(header, 'Transfer-Encoding')
  if (transferEncoding.toLowerCase() === 'chunked') {
    const chunked = decodeChunkedBody(rawBody)
    if (chunked.error != null) {
      return {
        body: NoBody,
        contentLength: -1n,
        transferEncoding: $.arrayToSlice(['chunked']),
        error: chunked.error,
      }
    }
    return {
      body: bodyFromString(chunked.body),
      contentLength: -1n,
      transferEncoding: $.arrayToSlice(['chunked']),
      error: null,
    }
  }
  const contentLength = Header_Get(header, 'Content-Length')
  if (contentLength !== '') {
    const parsedLength = Number.parseInt(contentLength, 10)
    if (
      !/^[0-9]+$/.test(contentLength) ||
      !Number.isSafeInteger(parsedLength)
    ) {
      return {
        body: NoBody,
        contentLength: 0n,
        transferEncoding: null,
        error: badHTTPMessageError(`bad Content-Length ${contentLength}`),
      }
    }
    return {
      body: bodyFromString(rawBody.slice(0, parsedLength)),
      contentLength: BigInt(parsedLength),
      transferEncoding: null,
      error: null,
    }
  }
  if (rawBody === '') {
    return {
      body: NoBody,
      contentLength: 0n,
      transferEncoding: null,
      error: null,
    }
  }
  return {
    body: bodyFromString(rawBody),
    contentLength: -1n,
    transferEncoding: null,
    error: null,
  }
}

export function decodeChunkedBody(rawBody: string): {
  body: string
  error: $.GoError
} {
  let offset = 0
  let body = ''
  while (true) {
    const lineEnd = rawBody.indexOf('\r\n', offset)
    if (lineEnd < 0) {
      return { body: '', error: io.ErrUnexpectedEOF }
    }
    const sizeText = rawBody.slice(offset, lineEnd).split(';', 1)[0].trim()
    const size = Number.parseInt(sizeText, 16)
    if (!/^[0-9A-Fa-f]+$/.test(sizeText) || !Number.isSafeInteger(size)) {
      return { body: '', error: badHTTPMessageError('invalid chunk length') }
    }
    offset = lineEnd + 2
    if (size === 0) {
      return { body, error: null }
    }
    if (offset + size + 2 > rawBody.length) {
      return { body: '', error: io.ErrUnexpectedEOF }
    }
    body += rawBody.slice(offset, offset + size)
    offset += size
    if (rawBody.slice(offset, offset + 2) !== '\r\n') {
      return { body: '', error: badHTTPMessageError('malformed chunk') }
    }
    offset += 2
  }
}

export function bodyFromString(body: string): io.ReadCloser {
  return body === '' ? NoBody : new responseBody($.stringToBytes(body))
}

export function shouldClose(
  protoMajor: number,
  protoMinor: number,
  header: Header,
): boolean {
  const connection = Header_Get(header, 'Connection').toLowerCase()
  if (
    connection
      .split(',')
      .map((part) => part.trim())
      .includes('close')
  ) {
    return true
  }
  if (protoMajor < 1 || (protoMajor === 1 && protoMinor === 0)) {
    return !connection
      .split(',')
      .map((part) => part.trim())
      .includes('keep-alive')
  }
  return false
}

export function badHTTPMessageError(message: string): $.GoError {
  return errors.New(message)
}


export type httpRange = { start: number; length: number }

export function parseHTTPRange(
  header: string,
  size: number,
): { range: httpRange | null; error: boolean } {
  if (!header.startsWith('bytes=') || header.includes(',')) {
    return { range: null, error: true }
  }
  const spec = header.slice('bytes='.length).trim()
  const dash = spec.indexOf('-')
  if (dash < 0) {
    return { range: null, error: true }
  }
  const startText = spec.slice(0, dash).trim()
  const endText = spec.slice(dash + 1).trim()
  if (startText === '' && endText === '') {
    return { range: null, error: true }
  }
  if (size < 0) {
    return { range: null, error: true }
  }
  if (startText === '') {
    const suffixLength = parseHTTPRangeNumber(endText)
    if (suffixLength == null || suffixLength <= 0) {
      return { range: null, error: true }
    }
    if (size === 0) {
      return { range: null, error: true }
    }
    const length = Math.min(suffixLength, size)
    return { range: { start: size - length, length }, error: false }
  }

  const start = parseHTTPRangeNumber(startText)
  if (start == null || start >= size) {
    return { range: null, error: true }
  }
  let end = size - 1
  if (endText !== '') {
    const parsedEnd = parseHTTPRangeNumber(endText)
    if (parsedEnd == null || parsedEnd < start) {
      return { range: null, error: true }
    }
    end = Math.min(parsedEnd, size - 1)
  }
  return { range: { start, length: end - start + 1 }, error: false }
}

export function parseHTTPRangeNumber(value: string): number | null {
  if (!/^[0-9]+$/.test(value)) {
    return null
  }
  const parsed = Number(value)
  if (!Number.isSafeInteger(parsed)) {
    return null
  }
  return parsed
}

export function readCloserForBody(body: io.Reader | null): io.ReadCloser | null {
  if (body == null) {
    return null
  }
  const closer = body as io.Reader & Partial<io.Closer>
  if (typeof closer.Close === 'function') {
    return closer as io.ReadCloser
  }
  return io.NopCloser(body)
}

export function requestBodyInfo(
  body: io.Reader | null,
  unknownLength: bigint,
): { Body: io.ReadCloser | null; ContentLength: bigint } {
  if (body == null) {
    return { Body: null, ContentLength: 0n }
  }
  const value = $.pointerValueOrNil<io.Reader>(body)
  if (value === NoBody) {
    return { Body: NoBody, ContentLength: 0n }
  }
  if (
    value instanceof bytes.Buffer ||
    value instanceof bytes.Reader ||
    value instanceof strings.Reader
  ) {
    const length = value.Len()
    return {
      Body: length === 0 ? NoBody : readCloserForBody(body),
      ContentLength: BigInt(length),
    }
  }
  return { Body: readCloserForBody(body), ContentLength: unknownLength }
}

export * from './stubs.gs.js'
